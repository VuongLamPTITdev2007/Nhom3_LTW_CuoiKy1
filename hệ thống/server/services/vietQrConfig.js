const getVietQrSettings = () => ({
  bankId: (process.env.VIETQR_BANK_ID || 'MB').trim(),
  bankName: (process.env.VIETQR_BANK_NAME || 'MB Bank (Quân Đội)').trim(),
  accountNo: (process.env.VIETQR_ACCOUNT_NO || '0000000000').trim(),
  accountName: (process.env.VIETQR_ACCOUNT_NAME || 'MEDCARE CLINIC').trim()
});

const buildVietQrPayment = (bookingCode, depositAmount = 50000) => {
  const { bankId, bankName, accountNo, accountName } = getVietQrSettings();
  const amount = Number(depositAmount) || 50000;
  const transferContent = `MEDCARE ${bookingCode}`;
  const query = new URLSearchParams({
    amount: String(amount),
    addInfo: transferContent,
    accountName
  });
  const vietQrUrl = `https://img.vietqr.io/image/${encodeURIComponent(bankId)}-${encodeURIComponent(accountNo)}-compact2.png?${query.toString()}`;

  return {
    bankId,
    bankName,
    accountNo,
    accountName,
    depositAmount: amount,
    transferContent,
    vietQrUrl
  };
};

module.exports = { getVietQrSettings, buildVietQrPayment };
