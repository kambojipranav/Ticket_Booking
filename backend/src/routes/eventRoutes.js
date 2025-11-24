const express = require('express');
const router = express.Router();
const { authRequired, requireRole } = require('../middleware/authMiddleware');
const {
  getAllEvents,
  getEventById,
  getSeatsForEvent,
  createEvent
} = require('../controllers/eventController');

router.get('/', getAllEvents);
router.get('/:id', getEventById);
router.get('/:id/seats', getSeatsForEvent);

router.post('/', authRequired, requireRole(['ORGANIZER', 'ADMIN']), createEvent);

module.exports = router;
