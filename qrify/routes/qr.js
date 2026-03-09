const express = require('express');
const router = express.Router();
const protect = require('../middlewares/auth');
const protectQR = require('../middlewares/protectQR');
const QRCode = require('../models/QRCode');
const generateQRImage = require('../utils/generateQR');
const generateShortId = require('../utils/shortId');

// @route   POST /api/qr
// @desc    Create a new QR code
// @access  Private
router.post('/', protect, async (req, res) => {
  const { targetUrl, label } = req.body;

  if (!targetUrl) {
    return res.status(400).json({ message: 'Target URL is required' });
  }

  try {
    const shortId = await generateShortId();
    const shortUrl = `${process.env.BASE_URL}/r/${shortId}`;
    const qrImage = await generateQRImage(shortUrl);

    const qr = await QRCode.create({
      owner: req.user._id,
      label: label || 'Untitled QR',
      targetUrl,
      shortId,
      shortUrl,
      qrImage,
    });

    res.status(201).json(qr);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/qr
// @desc    Get all QR codes for logged-in user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const qrCodes = await QRCode.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(qrCodes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/qr/:id
// @desc    Get a single QR code by ID
// @access  Private (owner only)
router.get('/:id', protect, protectQR, (req, res) => {
  res.json(req.qr);
});

// @route   PUT /api/qr/:id
// @desc    Update a QR code (label or targetUrl)
// @access  Private (owner only)
router.put('/:id', protect, protectQR, async (req, res) => {
  const { label, targetUrl, isActive } = req.body;

  try {
    const qr = req.qr;

    if (label !== undefined) qr.label = label;
    if (isActive !== undefined) qr.isActive = isActive;

    // If target URL changes, regenerate QR image
    if (targetUrl && targetUrl !== qr.targetUrl) {
      qr.targetUrl = targetUrl;
      qr.qrImage = await generateQRImage(qr.shortUrl);
    }

    await qr.save();
    res.json(qr);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   DELETE /api/qr/:id
// @desc    Delete a QR code
// @access  Private (owner only)
router.delete('/:id', protect, protectQR, async (req, res) => {
  try {
    await req.qr.deleteOne();
    res.json({ message: 'QR code deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/qr/:id/stats
// @desc    Get scan stats for a QR code
// @access  Private (owner only)
router.get('/:id/stats', protect, protectQR, (req, res) => {
  const { scans, lastScanned, createdAt, shortUrl, targetUrl, label } = req.qr;
  res.json({ label, shortUrl, targetUrl, scans, lastScanned, createdAt });
});

module.exports = router;
