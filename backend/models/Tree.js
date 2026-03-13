import mongoose from 'mongoose';

const treeSchema = new mongoose.Schema(
  {
    species: {
      type: String,
      required: true,
    },
    plantationDate: {
      type: Date,
      required: true,
    },
    locationCoords: {
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },
    },
    locationType: {
      type: String,
      enum: ['roadside', 'government land', 'forest', 'private'],
      required: true,
    },
    status: {
      type: String,
      enum: ['Healthy', 'Needs Water', 'Damaged', 'Dead'],
      default: 'Healthy',
    },
    qrCodeId: {
      type: String,
      required: true,
      unique: true,
    },
    photoUrl: {
      type: String, // URL from storage
      required: true,
    },
    plantedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    maintenanceHistory: [
      {
        action: String, // e.g. "Watered", "Weeded"
        performedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        date: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Tree = mongoose.model('Tree', treeSchema);
export default Tree;
