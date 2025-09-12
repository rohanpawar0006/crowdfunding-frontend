const { validationResult } = require('express-validator');
const Campaign = require('../models/campaignModel');

// @desc    Fetch all campaigns
// @route   GET /api/campaigns
// @access  Public
const getCampaigns = async (req, res) => {
    const campaigns = await Campaign.find({});
    res.json(campaigns);
};

// @desc    Fetch single campaign
// @route   GET /api/campaigns/:id
// @access  Public
const getCampaignById = async (req, res) => {
    const campaign = await Campaign.findById(req.params.id);

    if (campaign) {
        res.json(campaign);
    } else {
        res.status(404);
        throw new Error('Campaign not found');
    }
};

// @desc    Create a campaign
// @route   POST /api/campaigns
// @access  Private
const createCampaign = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, image, goal_amount, category, deadline } = req.body;

    const campaign = new Campaign({
        title,
        description,
        image,
        goal_amount,
        category,
        deadline,
        created_by: req.user._id,
    });

    const createdCampaign = await campaign.save();
    res.status(201).json(createdCampaign);
};

// @desc    Update a campaign
// @route   PUT /api/campaigns/:id
// @access  Private
const updateCampaign = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, image, goal_amount, category, deadline } = req.body;

    const campaign = await Campaign.findById(req.params.id);

    if (campaign) {
        if (campaign.created_by.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to update this campaign');
        }

        campaign.title = title || campaign.title;
        campaign.description = description || campaign.description;
        campaign.image = image || campaign.image;
        campaign.goal_amount = goal_amount || campaign.goal_amount;
        campaign.category = category || campaign.category;
        campaign.deadline = deadline || campaign.deadline;

        const updatedCampaign = await campaign.save();
        res.json(updatedCampaign);
    } else {
        res.status(404);
        throw new Error('Campaign not found');
    }
};

// @desc    Delete a campaign
// @route   DELETE /api/campaigns/:id
// @access  Private
const deleteCampaign = async (req, res) => {
    const campaign = await Campaign.findById(req.params.id);

    if (campaign) {
        if (campaign.created_by.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to delete this campaign');
        }

        await campaign.remove();
        res.json({ message: 'Campaign removed' });
    } else {
        res.status(404);
        throw new Error('Campaign not found');
    }
};

module.exports = { getCampaigns, getCampaignById, createCampaign, updateCampaign, deleteCampaign };
