const Book = require('../models/Book');
const Student = require('../models/Student');
const LibraryAttendant = require('../models/LibraryAttendant');
const Author = require('../models/Author');

exports.createBook = async (req, res, next) => {
  try {
    const { authors } = req.body;
    if (!authors || !Array.isArray(authors) || authors.length === 0) {
      return res.status(400).json({ message: 'Book must include author IDs' });
    }
    // Optional: ensure authors exist
    const found = await Author.find({ _id: { $in: authors } }).select('_id');
    if (found.length !== authors.length) return res.status(400).json({ message: 'One or more authors not found' });

    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
};

exports.getBooks = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const skip = (page - 1) * limit;
    let filter = {};
    if (search) {
      const authors = await Author.find({ name: new RegExp(search, 'i') }).select('_id');
      const authorIds = authors.map((a) => a._id);
      filter = {
        $or: [
          { title: new RegExp(search, 'i') },
          { authors: { $in: authorIds } },
        ],
      };
    }
    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter).skip(Number(skip)).limit(Number(limit)).populate('authors');
    res.json({ total, page: Number(page), limit: Number(limit), data: books });
  } catch (err) {
    next(err);
  }
};

exports.getBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('authors')
      .populate('borrowedBy')
      .populate('issuedBy');
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    next(err);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    next(err);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted' });
  } catch (err) {
    next(err);
  }
};

// Borrow book: POST /books/:id/borrow
exports.borrowBook = async (req, res, next) => {
  try {
    const { studentId, attendantId, returnDate } = req.body;
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.status !== 'IN') return res.status(400).json({ message: 'Book must be IN to borrow' });

    const student = await Student.findById(studentId);
    if (!student) return res.status(400).json({ message: 'Student not found' });
    const attendant = await LibraryAttendant.findById(attendantId);
    if (!attendant) return res.status(400).json({ message: 'Attendant not found' });

    book.status = 'OUT';
    book.borrowedBy = student._id;
    book.issuedBy = attendant._id;
    book.returnDate = returnDate ? new Date(returnDate) : null;
    await book.save();

    const populated = await Book.findById(book._id).populate('authors').populate('borrowedBy').populate('issuedBy');
    res.json(populated);
  } catch (err) {
    next(err);
  }
};

// Return book: POST /books/:id/return
exports.returnBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.status !== 'OUT') return res.status(400).json({ message: 'Book must be OUT to return' });

    book.status = 'IN';
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;
    await book.save();

    const populated = await Book.findById(book._id).populate('authors');
    res.json(populated);
  } catch (err) {
    next(err);
  }
};
