const Chat = require('../models/Chat');
const Kundli = require('../models/Kundli');
const openaiService = require('../services/openaiService');
const elevenlabsService = require('../services/elevenlabsService');

/**
 * @desc    Send message and get AI response
 * @route   POST /api/chat/message
 * @access  Private
 */
exports.sendMessage = async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    const userId = req.user.id;

    // Get user's kundli
    const kundli = await Kundli.findOne({ userId });

    if (!kundli) {
      return res.status(400).json({
        success: false,
        message: 'Please generate your kundli before starting a chat'
      });
    }

    // Find or create chat session
    let chat = await Chat.findOne({ userId, sessionId });
    
    if (!chat) {
      chat = await Chat.create({
        userId,
        sessionId: sessionId || new Date().getTime().toString(),
        messages: []
      });
    }

    // Add user message to chat
    chat.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });

    // Get chat history for context
    const chatHistory = chat.messages.slice(-6, -1).map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    // Generate AI response using OpenAI
    let aiResponse;
    try {
      aiResponse = await openaiService.generateResponse(
        message,
        kundli,
        chatHistory
      );
    } catch (error) {
      console.error('OpenAI Error:', error);
      aiResponse = "I apologize, but I'm having trouble generating a response right now. Please try again.";
    }

    // Generate voice using ElevenLabs
    let voiceData = null;
    if (elevenlabsService.isConfigured()) {
      try {
        const voiceResult = await elevenlabsService.textToSpeech(aiResponse);
        if (voiceResult.success) {
          voiceData = voiceResult.audioData;
        }
      } catch (error) {
        console.error('Voice generation error:', error);
        // Continue without voice
      }
    }

    // Add assistant message to chat
    chat.messages.push({
      role: 'assistant',
      content: aiResponse,
      voiceData: voiceData,
      timestamp: new Date()
    });

    // Save chat
    await chat.save();

    res.status(200).json({
      success: true,
      message: 'Response generated successfully',
      response: {
        text: aiResponse,
        voiceData: voiceData,
        timestamp: new Date()
      },
      sessionId: chat.sessionId
    });
  } catch (error) {
    console.error('Chat Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing message',
      error: error.message
    });
  }
};

/**
 * @desc    Get chat history
 * @route   GET /api/chat/history
 * @access  Private
 */
exports.getChatHistory = async (req, res) => {
  try {
    const { sessionId } = req.query;
    const userId = req.user.id;

    let query = { userId };
    if (sessionId) {
      query.sessionId = sessionId;
    }

    const chats = await Chat.find(query)
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      chats: chats.map(chat => ({
        sessionId: chat.sessionId,
        messages: chat.messages,
        createdAt: chat.createdAt,
        updatedAt: chat.updatedAt
      }))
    });
  } catch (error) {
    console.error('Get Chat History Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching chat history',
      error: error.message
    });
  }
};

/**
 * @desc    Delete chat session
 * @route   DELETE /api/chat/:sessionId
 * @access  Private
 */
exports.deleteChat = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const userId = req.user.id;

    const chat = await Chat.findOneAndDelete({ userId, sessionId });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat session not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Chat session deleted successfully'
    });
  } catch (error) {
    console.error('Delete Chat Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting chat',
      error: error.message
    });
  }
};

