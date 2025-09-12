const express = require('express');
const router = express.Router();
const { registerUser, authUser, getUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { registerUserValidation, authUserValidation } = require('../validators/userValidator');

router.route('/').post(registerUserValidation, registerUser);
router.post('/login', authUserValidation, authUser);
router.route('/profile').get(protect, getUserProfile);

module.exports = router;
