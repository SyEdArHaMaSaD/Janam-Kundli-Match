const express = require('express');
const router = express.Router();
const { sendMessage, getChatHistory, deleteChat } = require('../controllers/chatController');
const { protect } = require('../middleware/auth');
const { chatValidation, validate } = require('../middleware/validator');

// All routes are protected
router.use(protect);

router.post('/message', chatValidation, validate, sendMessage);
router.get('/history', getChatHistory);
router.delete('/:sessionId', deleteChat);

module.exports = router;

