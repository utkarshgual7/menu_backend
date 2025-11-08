// This file contains our global error handling middleware.
// It catches errors from our routes and sends a user-friendly response.

const errorHandler = (err, req, res, next) => {
  // Log the error for debugging purposes (we don't want to expose sensitive error details to the client)
  console.error('Error:', err.message);

  // Handle Mongoose validation errors (e.g., missing required fields, invalid data types)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: messages });
  }

  // Handle Mongoose CastError, which typically occurs when an invalid ID is provided
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' });
  }

  // Handle Mongoose duplicate key errors (e.g., trying to create a category with an existing name)
  if (err.code === 11000) {
    return res.status(400).json({ error: 'Duplicate field value' });
  }

  // For any other unexpected errors send 500 Internal Server Error
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
};

export default errorHandler;
