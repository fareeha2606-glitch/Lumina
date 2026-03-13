import asyncHandler from 'express-async-handler';
import Tree from '../models/Tree.js';
import crypto from 'crypto';

// @desc    Register a new tree
// @route   POST /api/trees
// @access  Private (Officer/Volunteer)
export const registerTree = asyncHandler(async (req, res) => {
  const { species, plantationDate, latitude, longitude, locationType, photoUrl } = req.body;

  // Ensure role is allowed
  if (req.user.role === 'citizen') {
    res.status(403);
    throw new Error('Citizens cannot register new trees');
  }

  // Generate a unique ID simulating a QR code string
  const qrCodeId = crypto.randomBytes(8).toString('hex');

  const tree = await Tree.create({
    species,
    plantationDate,
    locationCoords: { latitude, longitude },
    locationType,
    qrCodeId,
    photoUrl,
    plantedBy: req.user._id,
  });

  res.status(201).json(tree);
});

// @desc    Get all trees (Map Data)
// @route   GET /api/trees
// @access  Public
export const getTrees = asyncHandler(async (req, res) => {
  const trees = await Tree.find({}).populate('plantedBy', 'name');
  res.json(trees);
});

// @desc    Get tree by Tree/QR ID
// @route   GET /api/trees/:qrCodeId
// @access  Public
export const getTreeById = asyncHandler(async (req, res) => {
  const tree = await Tree.findOne({ qrCodeId: req.params.qrCodeId }).populate('plantedBy', 'name');

  if (tree) {
    res.json(tree);
  } else {
    res.status(404);
    throw new Error('Tree not found');
  }
});

// @desc    Update tree condition (Citizen Report)
// @route   PUT /api/trees/:qrCodeId/condition
// @access  Private (Any User)
export const updateTreeCondition = asyncHandler(async (req, res) => {
  const { status, photoUrl } = req.body;
  
  const tree = await Tree.findOne({ qrCodeId: req.params.qrCodeId });

  if (tree) {
    tree.status = status;
    if (photoUrl) {
      tree.photoUrl = photoUrl; // Update with latest photo as verification
    }
    
    // Add to maintenance history implying an inspection snapshot occurred
    tree.maintenanceHistory.push({
      action: `Status marked as ${status}`,
      performedBy: req.user._id,
    });

    const updatedTree = await tree.save();
    res.json(updatedTree);
  } else {
    res.status(404);
    throw new Error('Tree not found');
  }
});
