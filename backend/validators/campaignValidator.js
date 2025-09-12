const { check } = require('express-validator');

const createCampaignValidation = [
    check('title', 'Title is required').not().isEmpty(),
    check('description', 'Description is required').not().isEmpty(),
    check('goal_amount', 'Goal amount is required').isNumeric(),
    check('image', 'Image is required').not().isEmpty(),
    check('category', 'Category is required').not().isEmpty(),
    check('deadline', 'Deadline is required').isISO8601().toDate(),
];

const updateCampaignValidation = [
    check('title', 'Title is required').optional().not().isEmpty(),
    check('description', 'Description is required').optional().not().isEmpty(),
    check('goal_amount', 'Goal amount is required').optional().isNumeric(),
    check('image', 'Image is required').optional().not().isEmpty(),
    check('category', 'Category is required').optional().not().isEmpty(),
    check('deadline', 'Deadline is required').optional().isISO8601().toDate(),
];

module.exports = { createCampaignValidation, updateCampaignValidation };