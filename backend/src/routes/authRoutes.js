const express = require('express');
const router = express.Router();

const DEMO_OTP = process.env.DEMO_OTP || '123456';

router.post('/send-otp', (req, res) => {
  const { phone } = req.body || {};
  if (!phone || !/^[6-9]\d{9}$/.test(String(phone))) {
    return res.status(400).json({ success: false, message: 'Valid 10-digit mobile number required' });
  }
  return res.json({ success: true, message: 'OTP sent successfully', phone, demoOtp: DEMO_OTP });
});

router.post('/verify-otp', (req, res) => {
  const { phone, code } = req.body || {};
  if (String(code) !== DEMO_OTP) {
    return res.status(401).json({ success: false, message: 'Wrong OTP / गलत OTP' });
  }
  return res.json({
    success: true,
    token: 'demo-jwt-token',
    user: {
      phone: String(phone || '8770152422'),
      name: 'Madhaw Verma',
      initials: 'MV',
      verified: true,
    },
  });
});

module.exports = router;
