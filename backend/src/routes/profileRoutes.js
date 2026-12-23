const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/User');

const router = express.Router();

router.get('/', async (req, res) => {
  const phone = String(req.query.phone || '').replace(/\D/g, '');
  try {
    if (mongoose.connection.readyState === 1 && phone) {
      const user = await User.findOne({ phone });
      if (user) return res.json({ success: true, data: user });
    }
    return res.json({
      success: true,
      data: {
        name: 'Madhaw Verma',
        phone: phone || '+91 87701 52422',
        initials: 'MV',
        role: 'सत्यापित किसान',
        location: 'इंदौर, मध्य प्रदेश',
        pincode: '',
        language: 'hi',
        walletPoints: 50,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/', async (req, res) => {
  const { phone, name, email, location, pincode, language, privacySettings } = req.body || {};
  const cleanPhone = String(phone || '').replace(/\D/g, '');
  if (!cleanPhone) {
    return res.status(400).json({ success: false, message: 'Phone number is required' });
  }

  try {
    if (mongoose.connection.readyState === 1) {
      const updates = {};
      if (name) {
        updates.name = String(name).trim();
        updates.initials = updates.name
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
      }
      if (email !== undefined) updates.email = String(email).trim().toLowerCase();
      if (location !== undefined) updates.location = String(location).trim();
      if (pincode !== undefined) updates.pincode = String(pincode).trim();
      if (language !== undefined) updates.language = String(language).trim();
      if (privacySettings && typeof privacySettings === 'object') {
        updates.privacySettings = {
          showPhone: Boolean(privacySettings.showPhone),
          allowWhatsapp: Boolean(privacySettings.allowWhatsapp),
          mandiAlerts: Boolean(privacySettings.mandiAlerts),
        };
      }

      const user = await User.findOneAndUpdate(
        { phone: cleanPhone },
        { $set: updates },
        { new: true, upsert: true }
      );
      return res.json({ success: true, data: user });
    }
    return res.json({ success: true, data: { phone: cleanPhone, name, email, location, pincode } });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/delete-request', async (req, res) => {
  const { phone, reason, password } = req.body || {};
  const cleanPhone = String(phone || '').replace(/\D/g, '');
  if (!cleanPhone) {
    return res.status(400).json({ success: false, message: 'Phone number is required' });
  }
  if (!password || String(password).trim().length < 4) {
    return res.status(400).json({ success: false, message: 'Valid password is required' });
  }

  const deletionScheduledAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  try {
    if (mongoose.connection.readyState === 1) {
      await User.findOneAndUpdate(
        { phone: cleanPhone },
        { $set: { deletionScheduledAt, deletionReason: String(reason || '').trim() } },
        { new: true, upsert: true }
      );
    }
    return res.json({
      success: true,
      deletionScheduledAt,
      message: 'Your account will be deleted in the next 30 days. Logging in within 30 days will cancel deletion.',
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
