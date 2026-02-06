const { v2: cloudinary } = require('cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
require('dotenv').config();

cloudinary.config({
  cloud_name: "dbl6d7jfr",
  api_key: "653394171832591",
  api_secret: "l_AO0CPxDvNg-iipM3_wfiZDoTw",
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'social_media_uploads',
    allowed_formats: ['jpg', 'jpeg', 'png'],
  },
});

module.exports = { cloudinary, storage };