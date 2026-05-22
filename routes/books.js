const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/bookController');
const validateObjectId = require('../middleware/validateObjectId');

router.post('/', ctrl.createBook);
router.get('/', ctrl.getBooks);
router.get('/:id', validateObjectId, ctrl.getBook);
router.put('/:id', validateObjectId, ctrl.updateBook);
router.delete('/:id', validateObjectId, ctrl.deleteBook);

router.post('/:id/borrow', validateObjectId, ctrl.borrowBook);
router.post('/:id/return', validateObjectId, ctrl.returnBook);

module.exports = router;
