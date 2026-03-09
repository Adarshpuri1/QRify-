const mongoose = require('mongoose');

const qrCodeSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    label: {
      type: String,
      trim: true,
      default: 'Untitled QR',
    },
    targetUrl: {
      type: String,
      required: [true, 'Target URL is required'],
    },
    shortId: {
      type: String,
      required: true,
      unique: true,
    },
    shortUrl: {
      type: String,
    },
    qrImage: {
      type: String, // base64 data URL or file path
    },
    scans: {
      type: Number,
      default: 0,
    },
    lastScanned: {
      type: Date,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('QRCode', qrCodeSchema);
