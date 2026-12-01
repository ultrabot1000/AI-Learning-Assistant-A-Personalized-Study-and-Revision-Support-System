module.exports = (error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  res.status(status).json({
    error: status === 500 ? "Internal server error." : error.message,
    ...(process.env.NODE_ENV !== "production" && status === 500
      ? { detail: error.message }
      : {})
  });
};
