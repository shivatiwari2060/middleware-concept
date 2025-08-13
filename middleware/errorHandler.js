// custom error class
class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = "APIError";
    // set the error type to the APIError
  }
}
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const globalErrorHandler = (err, req, res, next) => {
  console.error(err.stack); // Log the error stack trace for debugging

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      status: "Error",
      success: false,
      message: err.message,
      error: err.name,
    });
  }
  // handle mongoose validation errors
  else if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "Error",

      message: "Validation Error",
    });
  } else {
    return res.status(500).json({
      status: "Error",
      message: "An unexpected Error Occured",
    });
  }
};

module.exports = { asyncHandler, ApiError, globalErrorHandler };
