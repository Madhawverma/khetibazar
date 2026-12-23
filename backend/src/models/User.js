const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, default: 'Kisan' },
    phone: { type: String, required: true, unique: true },
    email: { type: String, trim: true, lowercase: true, sparse: true, unique: true },
    initials: { type: String, default: 'KB' },
    role: { type: String, default: 'सत्यापित किसान' },
    location: { type: String, default: 'इंदौर, मध्य प्रदेश' },
    pincode: { type: String, default: '' },
    language: { type: String, default: 'hi' },
    privacySettings: {
      showPhone: { type: Boolean, default: true },
      allowWhatsapp: { type: Boolean, default: true },
      mandiAlerts: { type: Boolean, default: true },
    },
    deletionScheduledAt: { type: Date, default: null },
    deletionReason: { type: String, default: '' },
    walletPoints: { type: Number, default: 50 },
    verified: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
