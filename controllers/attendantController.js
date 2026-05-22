const LibraryAttendant = require('../models/LibraryAttendant');

exports.createAttendant = async (req, res, next) => {
  try {
    const att = await LibraryAttendant.create(req.body);
    res.status(201).json(att);
  } catch (err) {
    next(err);
  }
};

exports.getAttendants = async (req, res, next) => {
  try {
    const atts = await LibraryAttendant.find();
    res.json(atts);
  } catch (err) {
    next(err);
  }
};
