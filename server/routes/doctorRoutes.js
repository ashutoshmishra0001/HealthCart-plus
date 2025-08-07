const express = require('express');
const router = express.Router();
const { getDoctors, getDepartments } = require('../controllers/doctorController');

router.get('/', getDoctors);
router.get('/departments', getDepartments);

module.exports = router;