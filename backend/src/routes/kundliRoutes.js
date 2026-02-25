const express = require('express');
const router = express.Router();
const { generateKundli, getKundli } = require('../controllers/kundliController');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

router.post('/generate', generateKundli);
router.get('/', getKundli);

module.exports = router;

