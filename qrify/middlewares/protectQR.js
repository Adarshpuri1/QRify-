const QRCode = require('../models/QRCode');

// Ensure the QR code belongs to the logged-in user
const protectQR = async (req, res, next) => {
  try {
    const qr = await QRCode.findById(req.params.id);

    if (!qr) {
      return res.status(404).json({ message: 'QR code not found' });
    }

    if (qr.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to access this QR code' });
    }

    req.qr = qr;
    next();
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = protectQR;
