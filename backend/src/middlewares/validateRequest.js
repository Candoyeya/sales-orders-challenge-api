const { validationResult } = require("express-validator");

/**
 * Stops the request with a 400 response listing validation errors,
 * or calls next() when the request body is valid.
 */
function validateRequest(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  next();
}

module.exports = validateRequest;
