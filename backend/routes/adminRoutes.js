const express = require('express');
const router = express.Router();
const {
    getPendingCampaigns,
    approveCampaign,
    rejectCampaign,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/campaigns').get(protect, admin, getPendingCampaigns);
router.route('/campaigns/:id/approve').put(protect, admin, approveCampaign);
router.route('/campaigns/:id/reject').put(protect, admin, rejectCampaign);

module.exports = router;