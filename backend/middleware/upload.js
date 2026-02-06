const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

// Cloudinary config
cloudinary.config({
 cloud_name: "dbl6d7jfr",
  api_key: "653394171832591",
  api_secret: "l_AO0CPxDvNg-iipM3_wfiZDoTw",
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'social_posts', // optional folder in Cloudinary
    allowed_formats: ['jpg', 'jpeg', 'png', 'gif'],
    transformation: [{ width: 800, crop: 'limit' }], // optional
  },
});

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith('image/')) return cb(new Error('Only images allowed'), false);
  cb(null, true);
};

module.exports = multer({ storage, fileFilter });