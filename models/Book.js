const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  isbn: { type: String, unique: true, sparse: true },
  authors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Author' }],
  status: { type: String, enum: ['IN', 'OUT'], default: 'IN' },
  borrowedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'LibraryAttendant', default: null },
  returnDate: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Book', BookSchema);
