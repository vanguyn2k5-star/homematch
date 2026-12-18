const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Ensure upload directories exist
const uploadDir = path.join(__dirname, '../../../public/uploads');
const propDir = path.join(uploadDir, 'properties');
const landDir = path.join(uploadDir, 'lands');

[uploadDir, propDir, landDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const type = req.query.type === 'land' ? landDir : propDir;
    cb(null, type);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    cb(null, `${req.query.type === 'land' ? 'land' : 'prop'}-${uniqueSuffix}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Chỉ chấp nhận file ảnh định dạng JPG, JPEG, PNG, WEBP!'));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB limit per image
  fileFilter
});

// POST /api/v1/upload/single
router.post('/single', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Vui lòng chọn file ảnh để tải lên' });
    }
    const subfolder = req.query.type === 'land' ? 'lands' : 'properties';
    const relativeUrl = `/uploads/${subfolder}/${req.file.filename}`;
    const fullUrl = `http://localhost:5000${relativeUrl}`;

    return res.json({
      success: true,
      message: 'Tải ảnh lên thành công',
      data: {
        url: fullUrl,
        relativeUrl,
        filename: req.file.filename,
        size: req.file.size
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/v1/upload/multiple
router.post('/multiple', upload.array('images', 20), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'Vui lòng chọn ít nhất 1 file ảnh' });
    }
    const subfolder = req.query.type === 'land' ? 'lands' : 'properties';
    const uploadedImages = req.files.map(f => {
      const relativeUrl = `/uploads/${subfolder}/${f.filename}`;
      return {
        url: `http://localhost:5000${relativeUrl}`,
        relativeUrl,
        filename: f.filename,
        size: f.size
      };
    });

    return res.json({
      success: true,
      message: `Tải thành công ${uploadedImages.length} ảnh`,
      data: uploadedImages
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
