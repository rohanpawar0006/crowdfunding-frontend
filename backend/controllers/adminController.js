const Campaign = require('../models/campaignModel');

// @desc    Get all pending campaigns
// @route   GET /api/admin/campaigns
// @access  Private/Admin
const getPendingCampaigns = async (req, res) => {
    const campaigns = await Campaign.find({ status: 'pending' });
    res.json(campaigns);
};

// @desc    Approve a campaign
// @route   PUT /api/admin/campaigns/:id/approve
// @access  Private/Admin
const approveCampaign = async (req, res) => {
    const campaign = await Campaign.findById(req.params.id);

    if (campaign) {
        campaign.status = 'approved';
        const updatedCampaign = await campaign.save();
        res.json(updatedCampaign);
    } else {
        res.status(404);
        throw new Error('Campaign not found');
    }
};

// @desc    Reject a campaign
// @route   PUT /api/admin/campaigns/:id/reject
// @access  Private/Admin
const rejectCampaign = async (req, res) => {
    const campaign = await Campaign.findById(req.params.id);

    if (campaign) {
        campaign.status = 'rejected';
        const updatedCampaign = await campaign.save();
        res.json(updatedCampaign);
    } else {
        res.status(404);
        throw new Error('Campaign not found');
    }
};

module.exports = { getPendingCampaigns, approveCampaign, rejectCampaign };