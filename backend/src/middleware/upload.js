const multer = require('multer');
const path = require('path');

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];

const fileFilter = (req, file, cb) => {
  if (ALLOWED.includes(file.mimetype)) return cb(null, true);
  cb(new Error('Only JPG, PNG or WebP images are allowed'));
};

module.exports = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
});
module.exports.uploadDir = path.join(__dirname, '..', '..', 'uploads');