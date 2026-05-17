const express = require('express');
const router = express.Router();
const { applyForJob, getMyApplications, getEmployerApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/:jobId', protect, authorize('job_seeker'), applyForJob);
router.get('/my', protect, authorize('job_seeker'), getMyApplications);
router.get('/employer', protect, authorize('employer', 'admin'), getEmployerApplications);
router.put('/:id/status', protect, authorize('employer', 'admin'), updateApplicationStatus);

module.exports = router;
