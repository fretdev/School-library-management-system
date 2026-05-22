const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/attendantController');
const validateObjectId = require('../middleware/validateObjectId');

router.post('/', ctrl.createAttendant);
router.get('/', ctrl.getAttendants);

module.exports = router;
