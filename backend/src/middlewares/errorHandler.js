/**
 * Centralized error-handling middleware. Hides internal error details from
 * the client and responds with a single consistent error shape.
 */
function errorHandler(error, req, res, next) {
  console.error(error);
  res.status(500).json({ message: "Internal server error" });
}

module.exports = errorHandler;
