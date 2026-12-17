
const ACTIVE_STATUSES = ['holding', 'confirmed', 'waiting', 'in_progress', 'completed'];
const INDEX_NAME = 'unique_active_doctor_slot';


const normalizeSlot = (slot) => (typeof slot === 'string' ? slot.replace(/\s+/g, '') : '');


const validSlot = (slot) =>
  /^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/.test(slot) &&
  slot.slice(0, 5) < slot.slice(6);


const validDate = (date) =>
  typeof date === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  !Number.isNaN(Date.parse(`${date}T00:00:00Z`)) &&
  new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;

const indexOptions = {
  name: INDEX_NAME,
  unique: true,
  partialFilterExpression: { status: { $in: ACTIVE_STATUSES } }
};

const isSafeIndex = (index) =>
  index.name === INDEX_NAME &&
  index.unique === true &&
  JSON.stringify(index.key) === JSON.stringify({ doctorId: 1, date: 1, timeSlot: 1 }) &&
  JSON.stringify(index.partialFilterExpression?.status?.$in) === JSON.stringify(ACTIVE_STATUSES);

const ensureSafeAppointmentIndex = async (AppointmentModel) => {
  let indexes = [];
  try {
    indexes = await AppointmentModel.collection.indexes();
  } catch (error) {
    if (error?.code !== 26 && error?.codeName !== 'NamespaceNotFound') {
      throw error;
    }
  }

  if (indexes.some(isSafeIndex)) {
    return false;
  }

  const sameNameIndex = indexes.find((idx) => idx.name === INDEX_NAME);
  if (sameNameIndex) {
    await AppointmentModel.collection.dropIndex(INDEX_NAME);
  }

  await AppointmentModel.collection.createIndex(
    { doctorId: 1, date: 1, timeSlot: 1 },
    indexOptions
  );
  return true;
};

module.exports = {
  ACTIVE_STATUSES,
  INDEX_NAME,
  normalizeSlot,
  validSlot,
  validDate,
  indexOptions,
  isSafeIndex,
  ensureSafeAppointmentIndex
};
