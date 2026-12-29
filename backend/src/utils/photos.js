const mongoose = require('mongoose');

const bucket = () => new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'photos' });

exports.savePhoto = (name, buffer, contentType) =>
  new Promise((resolve, reject) => {
    const stream = bucket().openUploadStream(name, { metadata: { contentType } });
    stream.once('error', reject);
    stream.once('finish', resolve);
    stream.end(buffer);
  });

exports.sendPhoto = async (req, res, next) => {
  try {
    const [file] = await bucket().find({ filename: req.params.name }).limit(1).toArray();
    if (!file) return next();
    res.set('Content-Type', file.metadata?.contentType || 'application/octet-stream');
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    bucket().openDownloadStreamByName(req.params.name).on('error', next).pipe(res);
  } catch (err) {
    next(err);
  }
};

exports.deletePhoto = async (name) => {
  const files = await bucket().find({ filename: name }).toArray();
  await Promise.all(files.map((file) => bucket().delete(file._id)));
};