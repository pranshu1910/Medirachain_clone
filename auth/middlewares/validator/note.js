const ErrorHandler = require("../../utils/errorHandler");

// Matches the 24-char alphanumeric ids
const ID_REGEX = /^[a-fA-F0-9]{24}$/;

// Validate the note id
exports.validateNoteId = (req, res, next) => {
  const { id } = req.params;

  if (!ID_REGEX.test(id)) {
    return next(new ErrorHandler("Invalid note id", 400));
  }
  next();
};

// Validates the request body for create/update.
exports.validateNoteBody = (req, res, next) => {
  const { title, content } = req.body || {};

  if (typeof title !== "string" || title.trim().length === 0) {
    return next(new ErrorHandler("Please enter note title", 400));
  }

  if (title.trim().length > 120) {
    return next(new ErrorHandler("Title cannot exceed 120 characters", 400));
  }

  if (typeof content !== "string" || content.trim().length === 0) {
    return next(new ErrorHandler("Please enter note content", 400));
  }

  if (content.trim().length > 5000) {
    return next(new ErrorHandler("Content cannot exceed 5000 characters", 400));
  }

  // Normalize string
  req.body.title = title.trim();
  req.body.content = content.trim();

  next();
};

// Validates optional query params and normalizes
exports.validatePagination = (req, res, next) => {
  // TODO: Can tighten the check to only all numeric values
  const page = req.query.page !== undefined ? Number(req.query.page) : 1;
  const pageSize =
    req.query.pageSize !== undefined ? Number(req.query.pageSize) : 10;

  if (!Number.isInteger(page) || page < 1) {
    return next(new ErrorHandler("page must be a valid number", 400));
  }

  if (!Number.isInteger(pageSize) || pageSize < 1) {
    return next(new ErrorHandler("pageSize must be a valid number", 400));
  }

  req.pagination = { page, pageSize };

  next();
};
