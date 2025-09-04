const express = require('express');
const router = express.Router();
const { addDonation } = require('../controllers/donationController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, addDonation);

module.exports = router;
