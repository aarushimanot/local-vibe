const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Event = require('../models/Event');
const { protect, restrictTo } = require('../middleware/auth');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/events';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `event-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const types = /jpeg|jpg|png|webp/;
    const valid = types.test(path.extname(file.originalname).toLowerCase()) && types.test(file.mimetype);
    valid ? cb(null, true) : cb(new Error('Only image files are allowed'));
  }
});

// @GET /api/events – public, only approved events
router.get('/', async (req, res) => {
  try {
    const { search, category, date, location, sort, page = 1, limit = 9 } = req.query;
    const query = { status: 'approved' };

    if (search) query.title = { $regex: search, $options: 'i' };
    if (category && category !== 'All') query.category = category;
    if (location) query.location = { $regex: location, $options: 'i' };
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'date-asc') sortOption = { date: 1 };
    if (sort === 'date-desc') sortOption = { date: -1 };
    if (sort === 'popular') sortOption = { rsvpCount: -1 };

    const total = await Event.countDocuments(query);
    const events = await Event.find(query)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('createdBy', 'name');

    res.json({
      success: true,
      events,
      pagination: { total, page: Number(page), pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @GET /api/events/featured – public, only approved
router.get('/featured', async (req, res) => {
  try {
    const events = await Event.find({ status: 'approved', date: { $gte: new Date() } })
      .sort({ rsvpCount: -1, date: 1 })
      .limit(6);
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @GET /api/events/mine – organiser: own events (all statuses)
router.get('/mine', protect, restrictTo('organiser', 'admin'), async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { createdBy: req.user._id };
    const events = await Event.find(query)
      .sort({ createdAt: -1 })
      .populate('createdBy', 'name email');
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @GET /api/events/admin/all – admin: all events with any status
router.get('/admin/all', protect, restrictTo('admin'), async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const events = await Event.find(query)
      .sort({ createdAt: -1 })
      .populate('createdBy', 'name email');
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @GET /api/events/:id – public (approved) or owner/admin
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('createdBy', 'name email');
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @POST /api/events – organiser only
router.post('/', protect, restrictTo('organiser'), upload.single('image'), async (req, res) => {
  try {
    const { title, category, date, time, location, description, organizerName, contactEmail, ticketPrice, totalSeats } = req.body;

    const event = await Event.create({
      title, category, date, time, location, description, organizerName, contactEmail,
      ticketPrice: ticketPrice || 0,
      totalSeats: totalSeats || 100,
      image: req.file ? `/uploads/events/${req.file.filename}` : '',
      createdBy: req.user._id,
      status: 'pending'
    });

    res.status(201).json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @PATCH /api/events/:id/approve – admin only
router.patch('/:id/approve', protect, restrictTo('admin'), async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { status: 'approved', rejectionReason: '' },
      { new: true }
    );
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @PATCH /api/events/:id/reject – admin only
router.patch('/:id/reject', protect, restrictTo('admin'), async (req, res) => {
  try {
    const { reason } = req.body;
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected', rejectionReason: reason || 'Does not meet guidelines' },
      { new: true }
    );
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @DELETE /api/events/:id – organiser (own) or admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const isOwner = event.createdBy && event.createdBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    await event.deleteOne();
    res.json({ success: true, message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
