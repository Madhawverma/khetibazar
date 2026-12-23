const express = require('express');
const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Madhaw Verma',
      phone: '+91 87701 52422',
      initials: 'MV',
      role: 'सत्यापित किसान',
      location: 'इंदौर, मध्य प्रदेश',
      walletPoints: 50,
    },
  });
});

module.exports = router;
