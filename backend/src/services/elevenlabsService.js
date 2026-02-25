const axios = require('axios');

class ElevenLabsService {
  constructor() {
    this.apiKey = process.env.ELEVENLABS_API_KEY;
    this.voiceId = process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM'; // Default voice
    this.baseURL = 'https://api.elevenlabs.io/v1';
  }

  /**
   * Convert text to speech
   * @param {String} text - Text to convert
   * @returns {Promise<Object>} Audio data in base64 format
   */
  async textToSpeech(text) {
    try {
      const response = await axios.post(
        `${this.baseURL}/text-to-speech/${this.voiceId}`,
        {
          text: text,
          model_id: 'eleven_monolingual_v1',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.0,
            use_speaker_boost: true
          }
        },
        {
          headers: {
            'Accept': 'audio/mpeg',
            'xi-api-key': this.apiKey,
            'Content-Type': 'application/json'
          },
          responseType: 'arraybuffer'
        }
      );

      // Convert audio to base64
      const audioBase64 = Buffer.from(response.data, 'binary').toString('base64');
      
      return {
        success: true,
        audioData: audioBase64,
        mimeType: 'audio/mpeg'
      };
    } catch (error) {
      console.error('ElevenLabs API Error:', error.response?.data || error.message);
      
      // Return mock response for demo
      return {
        success: false,
        audioData: null,
        mimeType: 'audio/mpeg',
        message: 'Voice generation failed - using text only mode'
      };
    }
  }

  /**
   * Get available voices
   */
  async getVoices() {
    try {
      const response = await axios.get(`${this.baseURL}/voices`, {
        headers: {
          'xi-api-key': this.apiKey
        }
      });

      return response.data.voices;
    } catch (error) {
      console.error('Failed to fetch voices:', error.message);
      return [];
    }
  }

  /**
   * Check if service is configured
   */
  isConfigured() {
    return !!this.apiKey && this.apiKey !== 'your-elevenlabs-api-key-here';
  }

  /**
   * Get audio duration estimate
   */
  estimateAudioDuration(text) {
    // Rough estimate: 150 words per minute, 5 characters per word
    const words = text.length / 5;
    const minutes = words / 150;
    return Math.ceil(minutes * 60); // Return in seconds
  }
}

module.exports = new ElevenLabsService();

