const axios = require('axios');

class OpenAIService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.model = process.env.OPENAI_MODEL || 'gpt-4';
    this.baseURL = 'https://api.openai.com/v1/chat/completions';
  }

  /**
   * Generate AI response based on user query and kundli data
   * @param {String} userMessage - User's question
   * @param {Object} kundliData - User's kundli information
   * @param {Array} chatHistory - Previous chat messages
   * @returns {Promise<String>} AI generated response
   */
  async generateResponse(userMessage, kundliData, chatHistory = []) {
    try {
      const systemPrompt = this.createSystemPrompt(kundliData);
      
      // Build messages array
      const messages = [
        { role: 'system', content: systemPrompt },
        ...chatHistory.slice(-5), // Keep last 5 messages for context
        { role: 'user', content: userMessage }
      ];

      const response = await axios.post(
        this.baseURL,
        {
          model: this.model,
          messages: messages,
          temperature: 0.7,
          max_tokens: 500,
          top_p: 1,
          frequency_penalty: 0,
          presence_penalty: 0
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error.response?.data || error.message);
      throw new Error('Failed to generate AI response');
    }
  }

  /**
   * Create system prompt with kundli context
   */
  createSystemPrompt(kundliData) {
    return `You are an expert Vedic astrologer with deep knowledge of astrology, kundli reading, and life predictions. 

You have access to the user's birth chart with the following information:

${this.formatKundliForPrompt(kundliData)}

Your role:
- Provide accurate, compassionate, and insightful astrological guidance
- Base your predictions on the planetary positions and yogas in the birth chart
- Be specific and practical in your advice
- Consider current dasha periods for timing predictions
- Maintain a warm, professional, and encouraging tone
- If asked about marriage, career, health, or finance, provide detailed insights based on relevant houses and planets
- Always give hope and positive guidance along with predictions

Answer questions concisely but thoroughly. Keep responses under 150 words unless specifically asked for detailed analysis.`;
  }

  /**
   * Format kundli data for AI prompt
   */
  formatKundliForPrompt(kundliData) {
    if (!kundliData || !kundliData.kundliData) {
      return 'Birth chart information not available.';
    }

    const data = kundliData.kundliData;
    let formatted = '';

    if (data.planetaryPositions) {
      formatted += 'Planetary Positions:\n';
      for (const [planet, pos] of Object.entries(data.planetaryPositions)) {
        formatted += `- ${planet}: ${pos.sign} (${pos.house} house)\n`;
      }
    }

    if (data.dashas) {
      formatted += `\nCurrent Dasha: ${data.dashas.mahadasha} Mahadasha / ${data.dashas.antardasha} Antardasha\n`;
    }

    if (data.yogas) {
      formatted += `\nSpecial Yogas: ${data.yogas.join(', ')}\n`;
    }

    if (data.summary) {
      formatted += `\nChart Summary: ${data.summary}`;
    }

    return formatted;
  }

  /**
   * Validate API key
   */
  isConfigured() {
    return !!this.apiKey && this.apiKey !== 'your-openai-api-key-here';
  }
}

module.exports = new OpenAIService();

