const Kundli = require('../models/Kundli');
const User = require('../models/User');
const kundliService = require('../services/kundliService');

/**
 * @desc    Generate kundli for user
 * @route   POST /api/kundli/generate
 * @access  Private
 */
exports.generateKundli = async (req, res) => {
  console.log("✅ generateKundli route hit!");
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if user profile is complete
    if (!user.profileComplete) {
      return res.status(400).json({
        success: false,
        message: 'Please complete your profile before generating kundli'
      });
    }

    // Check if kundli already exists
    let kundli = await Kundli.findOne({ userId: user._id });

    // Generate kundli data
    const kundliResult = await kundliService.generateKundli({
      name: user.name,
      dateOfBirth: user.dateOfBirth,
      timeOfBirth: user.timeOfBirth,
      placeOfBirth: user.placeOfBirth,
      latitude: user.latitude,
      longitude: user.longitude
    });

    if (!kundliResult.success) {
      return res.status(500).json({
        success: false,
        message: 'Failed to generate kundli'
      });
    }

    const kundliData = kundliResult.data;

    // Create or update kundli
    if (kundli) {
      kundli.kundliData = kundliData;
      kundli.planetaryPositions = kundliData.planetaryPositions;
      kundli.houses = kundliData.houses;
      kundli.dashas = kundliData.dashas;
      kundli.yogas = kundliData.yogas;
      kundli.summary = kundliData.summary;
      kundli.lastUpdated = Date.now();
      await kundli.save();
    } else {
      kundli = await Kundli.create({
        userId: user._id,
        kundliData,
        planetaryPositions: kundliData.planetaryPositions,
        houses: kundliData.houses,
        dashas: kundliData.dashas,
        yogas: kundliData.yogas,
        summary: kundliData.summary
      });
    }

    res.status(200).json({
      success: true,
      message: 'Kundli generated successfully',
      kundli: {
        id: kundli._id,
        userId: kundli.userId,
        kundliData: kundli.kundliData,
        generatedAt: kundli.generatedAt
      }
    });
  } catch (error) {
    console.error('Generate Kundli Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating kundli',
      error: error.message
    });
  }
};

/**
 * @desc    Get user's kundli
 * @route   GET /api/kundli
 * @access  Private
 */
exports.getKundli = async (req, res) => {
  try {
    const kundli = await Kundli.findOne({ userId: req.user.id });

    if (!kundli) {
      return res.status(404).json({
        success: false,
        message: 'Kundli not found. Please generate your kundli first.'
      });
    }

    res.status(200).json({
      success: true,
      kundli: {
        id: kundli._id,
        userId: kundli.userId,
        kundliData: kundli.kundliData,
        generatedAt: kundli.generatedAt,
        lastUpdated: kundli.lastUpdated
      }
    });
  } catch (error) {
    console.error('Get Kundli Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching kundli',
      error: error.message
    });
  }
};

