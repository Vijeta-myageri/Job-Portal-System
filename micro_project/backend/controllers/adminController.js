const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalJobSeekers = await User.countDocuments({ role: 'job_seeker' });
        const totalEmployers = await User.countDocuments({ role: 'employer' });
        const totalJobs = await Job.countDocuments();
        const totalApplications = await Application.countDocuments();

        // Get recent jobs
        const recentJobs = await Job.find().sort({ createdAt: -1 }).limit(5).populate('employer', 'companyName');

        // Analytics for charts: jobs per category/type
        const jobsByType = await Job.aggregate([
            { $group: { _id: '$type', count: { $sum: 1 } } }
        ]);

        // Applications status stats
        const applicationsByStatus = await Application.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        res.json({
            overview: {
                totalUsers,
                totalJobSeekers,
                totalEmployers,
                totalJobs,
                totalApplications
            },
            recentJobs,
            charts: {
                jobsByType,
                applicationsByStatus
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAdminStats,
    getAllUsers
};
