const mongoose = require('mongoose');

const kundliSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  kundliData: {
    type: Object,
    required: true
  },
  // Storing key kundli information for quick access
  planetaryPositions: {
    type: Object
  },
  houses: {
    type: Object
  },
  dashas: {
    type: Object
  },
  yogas: {
    type: Array
  },
  // Summary for AI context
  summary: {
    type: String
  },
  generatedAt: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
kundliSchema.index({ userId: 1 });

module.exports = mongoose.model('Kundli', kundliSchema);

