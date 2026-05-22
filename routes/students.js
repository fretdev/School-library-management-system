const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/studentController');
const validateObjectId = require('../middleware/validateObjectId');

router.post('/', ctrl.createStudent);
router.get('/', ctrl.getStudents);
router.get('/:id', validateObjectId, ctrl.getStudent);

module.exports = router;
