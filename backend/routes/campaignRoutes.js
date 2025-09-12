const express = require('express');
const router = express.Router();
const {
    getCampaigns,
    getCampaignById,
    createCampaign,
    updateCampaign,
    deleteCampaign,
} = require('../controllers/campaignController');
const { protect, admin } = require('../middleware/authMiddleware');
const { createCampaignValidation, updateCampaignValidation } = require('../validators/campaignValidator');

router.route('/').get(getCampaigns).post(protect, createCampaignValidation, createCampaign);
router
    .route('/:id')
    .get(getCampaignById)
    .put(protect, updateCampaignValidation, updateCampaign)
    .delete(protect, deleteCampaign);

module.exports = router;
