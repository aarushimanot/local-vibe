const express = require('express');
const router = express.Router();
const RSVP = require('../models/RSVP');
const Event = require('../models/Event');
const { protect } = require('../middleware/auth');

// @POST /api/rsvp/:eventId - Toggle RSVP
router.post('/:eventId', protect, async (req, res) => {
  try {
    const { eventId } = req.params;
    const userId = req.user._id;

    const existing = await RSVP.findOne({ event: eventId, user: userId });

    if (existing) {
      await existing.deleteOne();
      await Event.findByIdAndUpdate(eventId, { $inc: { rsvpCount: -1 } });
      return res.json({ success: true, rsvped: false, message: 'RSVP cancelled' });
    }

    await RSVP.create({ event: eventId, user: userId });
    await Event.findByIdAndUpdate(eventId, { $inc: { rsvpCount: 1 } });
    res.json({ success: true, rsvped: true, message: 'RSVP confirmed!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @GET /api/rsvp/:eventId/status - Check RSVP status
router.get('/:eventId/status', protect, async (req, res) => {
  try {
    const rsvp = await RSVP.findOne({ event: req.params.eventId, user: req.user._id });
    res.json({ success: true, rsvped: !!rsvp });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @GET /api/rsvp/my - Get user's RSVPs
router.get('/my/events', protect, async (req, res) => {
  try {
    const rsvps = await RSVP.find({ user: req.user._id }).populate('event');
    res.json({ success: true, rsvps });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
