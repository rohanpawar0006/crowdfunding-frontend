const express = require('express');
const router = express.Router();
const { registerUser, authUser, getUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.route('/')
    .post(
        [
            body('name').notEmpty().withMessage('Name is required'),
            body('email').isEmail().withMessage('Please include a valid email'),
            body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
        ],
        registerUser
    );
router.post('/login', authUser);
router.route('/profile').get(protect, getUserProfile);

module.exports = router;
