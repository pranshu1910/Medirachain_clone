const express = require("express");
const {
  createNote,
  getAllNotes,
  getNoteDetails,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");
const {
  validateNoteId,
  validateNoteBody,
  validatePagination,
} = require("../middlewares/validator/note");

const router = express.Router();

// Express will pipe the request to the appropriate controller method based on HTTP method

router
  .route("/notes")
  .post(validateNoteBody, createNote)
  .get(validatePagination, getAllNotes);

router
  .route("/notes/:id")
  .get(validateNoteId, getNoteDetails)
  .put(validateNoteId, validateNoteBody, updateNote)
  .delete(validateNoteId, deleteNote);

module.exports = router;
