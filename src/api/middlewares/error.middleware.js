const errorHandler = (err, req, res, next) => {
  // Log the error for debugging purposes. In a real-world app, you might
  // use a logging library like Winston or pino.
  console.error(err);

  // Set a default status code and message.
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Handle specific types of errors.
  // This is a good place to add custom logic for different error types.
  // For example, if you're using a database, you might handle validation errors.
  
  // If the error is a specific type (e.g., custom API error), use its properties.
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map(val => val.message).join(', ');
  }

  // Respond to the client with the error details.
  res.status(statusCode).json({
    message: message,
    // In a development environment, you might want to send the stack trace
    // to help with debugging. In a production environment, you should
    // not send the stack trace to avoid leaking sensitive information.
    stack: process.env.NODE_ENV === 'development' ? err.stack : null,
  });
};

module.exports = errorHandler;