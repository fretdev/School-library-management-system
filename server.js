require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const authorsRoute = require('./routes/authors');
const booksRoute = require('./routes/books');
const studentsRoute = require('./routes/students');
const attendantsRoute = require('./routes/attendants');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

app.use('/authors', authorsRoute);
app.use('/books', booksRoute);
app.use('/students', studentsRoute);
app.use('/attendants', attendantsRoute);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

connectDB(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Failed to start server', err);
    process.exit(1);
  });
