const express = require('express');
const router = express.Router();
const Subscriber = require('../MODELS/Subscriber');

// @route   POST /api/subscribe
// @desc    Subscribe to newsletter
router.post('/', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required' });
  }

  try {
    // Check if user already subscribed
    let subscriber = await Subscriber.findOne({ email });
    if (subscriber) {
      return res.status(400).json({ success: false, message: 'You are already subscribed!' });
    }

    subscriber = new Subscriber({ email });
    await subscriber.save();

    res.status(201).json({ success: true, message: 'Subscribed successfully! 🎉' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
