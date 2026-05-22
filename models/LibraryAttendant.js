const mongoose = require('mongoose');

const AttendantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  staffId: { type: String, unique: true, sparse: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('LibraryAttendant', AttendantSchema);
