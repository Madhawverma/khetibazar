const express = require('express');
const router = express.Router();

let posts = [];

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
  const { author, location, role, text, image } = req.body || {};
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
    image: image || '',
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
