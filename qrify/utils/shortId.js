const { nanoid } = require('nanoid');
const QRCode = require('../models/QRCode');

/**
 * Generates a unique short ID that doesn't already exist in the DB
 * @param {number} size - Length of the short ID (default: 8)
 * @returns {Promise<string>}
 */
const generateShortId = async (size = 8) => {
  let id;
  let exists = true;

  while (exists) {
    id = nanoid(size);
    const found = await QRCode.findOne({ shortId: id });
    exists = !!found;
  }

  return id;
};

module.exports = generateShortId;
