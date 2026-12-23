const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/User');

const router = express.Router();
const DEMO_OTP = process.env.DEMO_OTP || '123456';

router.post('/send-otp', (req, res) => {
  const { phone } = req.body || {};
  const cleanPhone = String(phone || '').replace(/\D/g, '');
  if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
    return res.status(400).json({ success: false, message: 'Valid 10-digit mobile number required' });
  }
  return res.json({ success: true, message: 'OTP sent successfully', phone: cleanPhone, demoOtp: DEMO_OTP });
});

router.post('/verify-otp', async (req, res) => {
  const { phone, code, name } = req.body || {};
  const cleanPhone = String(phone || '').replace(/\D/g, '');

  if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
    return res.status(400).json({ success: false, message: 'Valid 10-digit mobile number required' });
  }
  if (String(code) !== DEMO_OTP) {
    return res.status(401).json({ success: false, message: 'Wrong OTP / गलत OTP' });
  }

  try {
    let user;
    if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ phone: cleanPhone });
      if (!user) {
        const displayName = (name && String(name).trim()) || `Kisan ${cleanPhone.slice(-4)}`;
        const initials = displayName
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
        user = await User.create({
          name: displayName,
          phone: cleanPhone,
          initials,
          role: 'सत्यापित किसान',
          location: 'इंदौर, मध्य प्रदेश',
          walletPoints: 50,
          verified: true,
        });
      }
    } else {
      const displayName = (name && String(name).trim()) || `Kisan ${cleanPhone.slice(-4)}`;
      user = {
        name: displayName,
        phone: cleanPhone,
        initials: displayName.slice(0, 2).toUpperCase(),
        role: 'सत्यापित किसान',
        location: 'इंदौर, मध्य प्रदेश',
        walletPoints: 50,
        verified: true,
      };
    }

    return res.json({
      success: true,
      token: `kb-${cleanPhone}-${Date.now()}`,
      user,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
