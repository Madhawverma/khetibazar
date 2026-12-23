const express = require('express');
const mongoose = require('mongoose');
const Notification = require('../models/Notification');

const router = express.Router();

// In-memory fallback when MongoDB is not connected
let memoryNotifications = [];

router.get('/', async (req, res) => {
  const phone = String(req.query.phone || '').replace(/\D/g, '');
  try {
    if (mongoose.connection.readyState === 1) {
      const filter = phone ? { userPhone: phone } : {};
      const items = await Notification.find(filter).sort({ createdAt: -1 }).limit(50);
      return res.json({ success: true, data: items });
    }
    const items = phone
      ? memoryNotifications.filter((n) => n.userPhone === phone)
      : memoryNotifications;
    return res.json({ success: true, data: items });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', async (req, res) => {
  const { userPhone, title, desc, type } = req.body || {};
  const cleanPhone = String(userPhone || '').replace(/\D/g, '') || 'guest';
  if (!title) {
    return res.status(400).json({ success: false, message: 'Notification title is required' });
  }
  try {
    if (mongoose.connection.readyState === 1) {
      const item = await Notification.create({
        userPhone: cleanPhone,
        title,
        desc: desc || '',
        type: type || 'info',
      });
      return res.status(201).json({ success: true, data: item });
    }
    const item = {
      id: String(Date.now()),
      userPhone: cleanPhone,
      title,
      desc: desc || '',
      type: type || 'info',
      read: false,
      createdAt: new Date().toISOString(),
    };
    memoryNotifications = [item, ...memoryNotifications].slice(0, 50);
    return res.status(201).json({ success: true, data: item });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/', async (req, res) => {
  const phone = String(req.query.phone || '').replace(/\D/g, '');
  try {
    if (mongoose.connection.readyState === 1) {
      const filter = phone ? { userPhone: phone } : {};
      await Notification.deleteMany(filter);
      return res.json({ success: true, message: 'Notifications cleared' });
    }
    memoryNotifications = phone
      ? memoryNotifications.filter((n) => n.userPhone !== phone)
      : [];
    return res.json({ success: true, message: 'Notifications cleared' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
