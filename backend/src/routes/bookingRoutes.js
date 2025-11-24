const express = require('express');
const router = express.Router();
const { authRequired } = require('../middleware/authMiddleware');
const { createBooking, getUserBookings } = require('../controllers/bookingController');

router.post('/', authRequired, createBooking);
router.get('/me', authRequired, getUserBookings);

module.exports = router;
