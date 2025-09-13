const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // PostgreSQL error handling
  if (err.code === '23505') { // unique_violation
    return res.status(400).json({
      success: false,
      message: 'Duplicate entry found'
    });
  }

  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
};

module.exports = errorHandler;