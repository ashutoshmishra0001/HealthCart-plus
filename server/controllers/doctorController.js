const User = require('../models/User');

// @desc    Get all doctors or by department
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
    try {
        const { department } = req.query;
        const query = { role: 'doctor' };
        if (department) {
            query.department = department;
        }
        const doctors = await User.find(query).select('-password');
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get unique departments
// @route   GET /api/doctors/departments
// @access  Public
const getDepartments = async (req, res) => {
    try {
        const departments = await User.find({ role: 'doctor' }).distinct('department');
        res.json(departments);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};


module.exports = { getDoctors, getDepartments };