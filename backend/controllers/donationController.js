const Donation = require('../models/donationModel');
const Campaign = require('../models/campaignModel');

// @desc    Create new donation
// @route   POST /api/donations
// @access  Private
const addDonation = async (req, res) => {
    const { campaign_id, amount, payment_id } = req.body;

    const donation = new Donation({
        campaign_id,
        amount,
        payment_id,
        user_id: req.user._id,
    });

    const createdDonation = await donation.save();

    const campaign = await Campaign.findById(campaign_id);
    if (campaign) {
        campaign.raised_amount += amount;
        await campaign.save();
    }

    res.status(201).json(createdDonation);
};

module.exports = { addDonation };
