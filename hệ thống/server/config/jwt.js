const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) {
    const error = new Error('Thiếu cấu hình biến môi trường JWT_SECRET trên máy chủ.');
    error.statusCode = 500;
    throw error;
  }
  return secret;
};

module.exports = { getJwtSecret };
