const crypto = require("crypto");

// In-memory Note "model" array.
const notes = [];

const generateId = () => crypto.randomBytes(12).toString("hex");

const Note = {
  async create(data) {
    const now = new Date();
    const note = {
      // MongoDB document has a mandatory primary key _id, hence kept same
      _id: generateId(),
      title: data.title,
      content: data.content,
      createdAt: now,
      updatedAt: now,
    };
    notes.push(note);
    return note;
  },

  // Find notes, with optional skip/limit for pagination.
  // Since using in-memory array kept as index-based slice.
  async find({ skip = 0, limit } = {}) {
    const end = limit !== undefined ? skip + limit : undefined;
    return notes.slice(skip, end);
  },

  // Find a note by id
  async findById(id) {
    return notes.find((n) => n._id === id) || null;
  },

  // Update a note by id
  async findByIdAndUpdate(id, data) {
    const note = notes.find((n) => n._id === id);
    if (!note) return null;

    if (data.title !== undefined) note.title = data.title;
    if (data.content !== undefined) note.content = data.content;
    note.updatedAt = new Date();

    return note;
  },

  // Delete a note by id
  async findByIdAndDelete(id) {
    const index = notes.findIndex((n) => n._id === id);
    if (index === -1) return null;

    const [removed] = notes.splice(index, 1);
    return removed;
  },

  // Count all notes
  async countDocuments() {
    return notes.length;
  },

  // For Unit Tests
  async _reset() {
    notes.length = 0;
  },
};

module.exports = Note;
