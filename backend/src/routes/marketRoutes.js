const express = require('express');
const router = express.Router();
const { CATEGORIES_DATA } = require('../data/categoriesData');

const MANDI_RATES = [
  { crop: 'गेहूं (शरबती)', mandi: 'इंदौर, मध्य प्रदेश', price: '₹2,420 / क्विंटल', change: '+2.4%', up: true },
  { crop: 'बासमती चावल', mandi: 'करनाल, हरियाणा', price: '₹3,980 / क्विंटल', change: '+1.8%', up: true },
  { crop: 'सरसों', mandi: 'अलवर, राजस्थान', price: '₹5,450 / क्विंटल', change: '-0.6%', up: false },
  { crop: 'लाल प्याज़', mandi: 'नासिक, महाराष्ट्र', price: '₹1,850 / क्विंटल', change: '+4.1%', up: true },
  { crop: 'आलू', mandi: 'आगरा, उत्तर प्रदेश', price: '₹1,240 / क्विंटल', change: '+0.9%', up: true },
];

const CATEGORIES = [
  'कृषि मशीनरी व उपकरण',
  'अनाज',
  'दालें',
  'फसलें',
  'सब्ज़ियां',
  'फल',
  'बीज',
  'उर्वरक / खाद',
  'कीटनाशक',
  'सिंचाई और सोलर',
  'डेयरी, अंडे व पशुधन',
  'पशु और पक्षी',
  'वाहन',
  'ज़मीन और खेत',
];

router.get('/categories', (_req, res) => {
  res.json({ success: true, total: CATEGORIES_DATA.length, data: CATEGORIES_DATA });
});

router.get('/categories/:id', (req, res) => {
  const cat = CATEGORIES_DATA.find((c) => c.id === req.params.id);
  if (!cat) return res.status(404).json({ success: false, message: 'Category not found' });
  return res.json({ success: true, data: cat });
});

router.get('/mandi-rates', (req, res) => {
  const loc = String(req.query.location || '').trim().toLowerCase();
  let rates = [...MANDI_RATES];
  if (loc) {
    const tokens = loc.split(/[\s,]+/).filter((w) => w.length > 2);
    rates.sort((a, b) => {
      const aMatch = tokens.some((t) => a.mandi.toLowerCase().includes(t)) ? 1 : 0;
      const bMatch = tokens.some((t) => b.mandi.toLowerCase().includes(t)) ? 1 : 0;
      return bMatch - aMatch;
    });
  }
  res.json({ success: true, data: rates });
});

module.exports = router;
