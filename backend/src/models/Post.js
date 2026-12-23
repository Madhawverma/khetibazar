const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    location: { type: String, default: 'Indore, MP' },
    time: { type: String, default: 'अभी-अभी' },
    role: { type: String, default: 'बिक्री के लिए / For Sale' },
    text: { type: String, required: true },
    image: { type: String, default: '' },
    likes: { type: Number, default: 0 },
    comments: { type: Number, default: 0 },
    trending: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', postSchema);
