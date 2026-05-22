const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authorController');
const validateObjectId = require('../middleware/validateObjectId');

router.post('/', ctrl.createAuthor);
router.get('/', ctrl.getAuthors);
router.get('/:id', validateObjectId, ctrl.getAuthor);
router.put('/:id', validateObjectId, ctrl.updateAuthor);
router.delete('/:id', validateObjectId, ctrl.deleteAuthor);

module.exports = router;
