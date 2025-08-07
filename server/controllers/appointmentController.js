const Appointment = require('../models/Appointment');

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Private (Patient)
const createAppointment = async (req, res) => {
    const { doctorId, date, time } = req.body;
    
    try {
        const appointment = new Appointment({
            patient: req.user._id, // from protect middleware
            doctor: doctorId,
            date,
            time
        });

        const createdAppointment = await appointment.save();
        res.status(201).json(createdAppointment);

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get appointments for a logged-in user (patient or doctor)
// @route   GET /api/appointments/my
// @access  Private
const getMyAppointments = async (req, res) => {
    try {
        let appointments;
        if (req.user.role === 'doctor') {
            appointments = await Appointment.find({ doctor: req.user._id }).populate('patient', 'name email');
        } else {
            appointments = await Appointment.find({ patient: req.user._id }).populate('doctor', 'name department');
        }
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Update an appointment (reschedule)
// @route   PUT /api/appointments/:id
// @access  Private (Doctor)
const updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Check if the logged-in user is the doctor for this appointment
        if (appointment.doctor.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        appointment.date = req.body.date || appointment.date;
        appointment.time = req.body.time || appointment.time;
        appointment.status = req.body.status || appointment.status;

        const updatedAppointment = await appointment.save();
        res.json(updatedAppointment);

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};


// @desc    Delete an appointment
// @route   DELETE /api/appointments/:id
// @access  Private (Doctor)
const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        if (appointment.doctor.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await appointment.deleteOne(); // Mongoose v6+ uses deleteOne()
        res.json({ message: 'Appointment removed' });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = { createAppointment, getMyAppointments, updateAppointment, deleteAppointment };