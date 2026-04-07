import express from 'express';
import multer from 'multer';
import path from 'path';
import {
  getComplaints,
  getComplaint,
  createComplaint,
  updateComplaintStatus
} from '../controllers/complaintController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  }
});

// File filter to allow only images
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only images are allowed'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 } // 5MB limit
});

// Apply protection to all routes
router.use(protect);

router
  .route('/')
  .get(getComplaints)
  .post(upload.single('evidence'), createComplaint);

router.route('/:id').get(getComplaint);

// Only admins can update status
router.route('/:id/status').put(authorize('admin'), updateComplaintStatus);

export default router;
