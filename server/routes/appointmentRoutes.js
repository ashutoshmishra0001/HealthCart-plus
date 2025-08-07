const express = require('express');
const router = express.Router();
const { 
    createAppointment, 
    getMyAppointments,
    updateAppointment,
    deleteAppointment
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

// All these routes are protected
router.route('/').post(protect, createAppointment);
router.route('/my').get(protect, getMyAppointments);
router.route('/:id')
    .put(protect, updateAppointment)
    .delete(protect, deleteAppointment);


module.exports = router;