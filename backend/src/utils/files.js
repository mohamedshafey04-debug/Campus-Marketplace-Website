const fs = require('fs');
const path = require('path');
const { uploadDir } = require('../middleware/upload');
const { deletePhoto } = require('./photos');

exports.deleteLocalImages = (urls = []) => {
  new Set(urls).forEach((url) => {
    if (typeof url !== 'string' || !url.startsWith('/uploads/')) return;
    const name = path.basename(url);
    deletePhoto(name).catch((err) => console.error('Could not delete photo:', err.message));
    fs.unlink(path.join(uploadDir, name), () => {});
  });
};