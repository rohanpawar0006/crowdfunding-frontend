const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    },
    campaign_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Campaign',
        required: true,
        index: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    payment_id: {
        type: String,
        required: true,
        index: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

const Donation = mongoose.model('Donation', donationSchema);

module.exports = Donation;
