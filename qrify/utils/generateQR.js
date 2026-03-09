const QRCode = require('qrcode');

/**
 * Generates a QR code image as a base64 data URL
 * @param {string} url - The URL to encode in the QR code
 * @returns {Promise<string>} - base64 data URL string
 */
const generateQRImage = async (url) => {
  try {
    const dataUrl = await QRCode.toDataURL(url, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
      width: 300,
    });
    return dataUrl;
  } catch (err) {
    throw new Error(`QR generation failed: ${err.message}`);
  }
};

module.exports = generateQRImage;
