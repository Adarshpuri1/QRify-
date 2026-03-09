require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/qr', require('./routes/qr'));

// QR redirect route (public)
const QRCode = require('./models/QRCode');
app.get('/r/:shortId', async (req, res) => {
  try {
    const qr = await QRCode.findOne({ shortId: req.params.shortId });
    if (!qr) return res.status(404).json({ message: 'QR code not found' });

    // Increment scan count
    qr.scans += 1;
    qr.lastScanned = new Date();
    await qr.save();

    return res.redirect(qr.targetUrl);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Qrify API is running 🚀' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
