import Complaint from '../models/Complaint.js';

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private
export const getComplaints = async (req, res) => {
  try {
    let query;

    // If user is admin, show all complaints. If citizen, show only their own.
    if (req.user.role === 'admin') {
      query = Complaint.find().populate({
        path: 'user',
        select: 'name email'
      });
    } else {
      query = Complaint.find({ user: req.user.id });
    }

    const complaints = await query;

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get single complaint
// @route   GET /api/complaints/:id
// @access  Private
export const getComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate({
      path: 'user',
      select: 'name email'
    });

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Make sure user is complaint owner or admin
    if (complaint.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to view this complaint' });
    }

    res.status(200).json({
      success: true,
      data: complaint
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Create new complaint
// @route   POST /api/complaints
// @access  Private (Citizen)
export const createComplaint = async (req, res) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    // If file uploaded, add path to body
    if (req.file) {
      req.body.evidence = req.file.path;
    }

    const complaint = await Complaint.create(req.body);

    res.status(201).json({
      success: true,
      data: complaint
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Update complaint status/comment
// @route   PUT /api/complaints/:id
// @access  Private (Admin)
export const updateComplaintStatus = async (req, res) => {
  try {
    let complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Make sure user is admin
    if (req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Only admins can update status' });
    }

    complaint = await Complaint.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: complaint
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
