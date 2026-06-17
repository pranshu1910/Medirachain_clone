const Note = require("../models/noteModel");
const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");
const ErrorHandler = require("../utils/errorHandler");

// Create New Note
exports.createNote = asyncErrorHandler(async (req, res, next) => {
  const { title, content } = req.body;

  // Note: If needed can add a dupe check on title
  const note = await Note.create({ title, content });

  console.log("[Notes] Created note with title:", title);

  res.status(201).json({
    success: true,
    note,
  });
});

// Get All Notes
exports.getAllNotes = asyncErrorHandler(async (req, res, next) => {
  // Added to the request object by the validatePagination middleware
  const { page, pageSize } = req.pagination;

  // Note: If it was a DB call we would keep a check on max size of the page
  const start = (page - 1) * pageSize;
  const notes = await Note.find({ skip: start, limit: pageSize });
  const totalNotes = await Note.countDocuments();

  console.log(
    `[Notes] Retrieved notes ${start} to ${start + notes.length} of ${totalNotes}`
  );

  res.status(200).json({
    success: true,
    totalNotes,
    page,
    pageSize,
    notes,
  });
});

// Get Single Note Details
exports.getNoteDetails = asyncErrorHandler(async (req, res, next) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return next(new ErrorHandler("Note Not Found", 404));
  }

  console.log("[Notes] Retrieved note with id:", note._id);

  res.status(200).json({
    success: true,
    note,
  });
});

// Update Note
exports.updateNote = asyncErrorHandler(async (req, res, next) => {
  let note = await Note.findById(req.params.id);

  if (!note) {
    return next(new ErrorHandler("Note Not Found", 404));
  }

  const { title, content } = req.body;

  note = await Note.findByIdAndUpdate(
    req.params.id,
    { title, content },
    {
      new: true,
      runValidators: true,
    }
  );

  console.log("[Notes] Updated note with id:", note._id);

  res.status(200).json({
    success: true,
    note,
  });
});

// Delete Note
exports.deleteNote = asyncErrorHandler(async (req, res, next) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return next(new ErrorHandler("Note Not Found", 404));
  }

  await Note.findByIdAndDelete(req.params.id);

  console.log("[Notes] Deleted note with id:", note._id);

  res.status(200).json({
    success: true,
    message: "Note deleted successfully",
  });
});
