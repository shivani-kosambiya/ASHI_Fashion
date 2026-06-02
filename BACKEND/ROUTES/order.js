const express = require('express');
const router = express.Router();
const Order = require('../MODELS/Order');

// ========== PLACE NEW ORDER (CHECKOUT API) ==========
router.post('/', async (req, res) => {
  console.log("📦 Incoming Order Request:", req.body);
  try {
    const { fullName, email, address, city, pincode, phone, items, total } = req.body;

    if (!fullName || !address || !city || !pincode || !phone || !items || items.length === 0)
      return res.status(400).json({ success: false, message: 'All checkout fields are required' });

    const newOrder = new Order({ fullName, email, address, city, pincode, phone, items, total });
    await newOrder.save();

    res.status(201).json({ success: true, message: 'Order placed successfully!', orderId: newOrder._id });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to place order. Please try again.' });
  }
});

// ========== FETCH ALL ORDERS (ADMIN) ==========
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to fetch orders.' });
  }
});

module.exports = router;
