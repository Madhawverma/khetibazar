const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    userPhone: { type: String, required: true, index: true },
    title: { type: String, required: true },
    desc: { type: String, default: '' },
    type: { type: String, enum: ['like', 'save', 'post', 'reply', 'info'], default: 'info' },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);
