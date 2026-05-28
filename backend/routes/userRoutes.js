const express = require('express');
const router = express.Router();
const { updateProfile, getUserStats, getAllUsers, updateUserRole } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.put('/profile', updateProfile);
router.get('/stats', getUserStats);
router.get('/', authorize('admin'), getAllUsers);
router.patch('/:id/role', authorize('admin'), updateUserRole);

module.exports = router;
