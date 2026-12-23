const express = require('express');
const router = express.Router();

let posts = [
  {
    id: 'w1',
    author: 'Mahesh Nagar',
    location: 'सीहोर, मध्य प्रदेश',
    time: '1h ago',
    role: 'बिक्री के लिए / For Sale',
    text: 'शरबती गेहूं (ग्रेड A) — ₹2,450 / क्विंटल। सीधे खेत से ताज़ा और साफ़ माल उपलब्ध।',
    likes: 124,
    comments: 18,
    trending: true,
  },
  {
    id: 'w2',
    author: 'Harpreet Singh',
    location: 'लुधियाना, पंजाब',
    time: '2h ago',
    role: 'किराए के लिए / For Rent',
    text: 'महिंद्रा 575 DI ट्रैक्टर (45 HP) — ₹800 / घंटा। अनुभवी ड्राइवर के साथ समय पर उपलब्ध।',
    likes: 98,
    comments: 21,
    trending: true,
  },
  {
    id: 'w3',
    author: 'Suresh Deshmukh',
    location: 'नासिक, महाराष्ट्र',
    time: '3h ago',
    role: 'बिक्री के लिए / For Sale',
    text: 'ताज़े टमाटर और प्याज़ (थोक) — ₹1,800 / क्विंटल। मंडी से सीधा सौदा।',
    likes: 76,
    comments: 12,
    trending: true,
  },
  {
    id: 'w4',
    author: 'Rajesh Yadav',
    location: 'करनाल, हरियाणा',
    time: '4h ago',
    role: 'बिक्री के लिए / For Sale',
    text: 'शुद्ध A2 गाय का दूध व घी — ₹65 / लीटर। रोज़ाना ताज़ी डिलीवरी।',
    likes: 64,
    comments: 9,
    trending: false,
  },
  {
    id: 'w5',
    author: 'Vikram Jat',
    location: 'हिसार, हरियाणा',
    time: '5h ago',
    role: 'किराए के लिए / For Rent',
    text: 'कंबाइन हार्वेस्टर (मल्टी-क्रॉप) — ₹2,200 / एकड़। बुकिंग के लिए संपर्क करें।',
    likes: 112,
    comments: 16,
    trending: true,
  },
  {
    id: 'w6',
    author: 'Dinesh Patidar',
    location: 'इंदौर, मध्य प्रदेश',
    time: '6h ago',
    role: 'बिक्री के लिए / For Sale',
    text: 'जैविक कम्पोस्ट पैक (50kg) — ₹620 / बोरी। मिट्टी की उपजाऊ शक्ति बढ़ाए।',
    likes: 53,
    comments: 7,
    trending: false,
  },
];

router.get('/', (req, res) => {
  const { trending, q } = req.query;
  const result = posts.filter((p) => {
    if (trending === 'true' && !p.trending) return false;
    if (q && !`${p.author} ${p.text} ${p.location}`.toLowerCase().includes(String(q).toLowerCase())) return false;
    return true;
  });
  res.json({ success: true, data: result });
});

router.post('/', (req, res) => {
  const { author, location, role, text } = req.body || {};
  if (!text) {
    return res.status(400).json({ success: false, message: 'Post content is required' });
  }
  const newPost = {
    id: String(Date.now()),
    author: author || 'Kisan',
    location: location || 'Indore, MP',
    time: 'अभी-अभी',
    role: role || 'बिक्री के लिए / For Sale',
    text,
    likes: 0,
    comments: 0,
    trending: true,
  };
  posts = [newPost, ...posts];
  return res.status(201).json({ success: true, data: newPost });
});

router.post('/:id/like', (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
  post.likes += 1;
  return res.json({ success: true, likes: post.likes });
});

module.exports = router;
