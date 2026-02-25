const axios = require('axios');

class KundliService {
  constructor() {
    this.apiUrl = process.env.KUNDLI_API_URL;
    this.apiKey = process.env.KUNDLI_API_KEY;
  }

  /**
   * Generate Kundli from custom API
   * @param {Object} userData - User's birth details
   * @returns {Promise<Object>} Kundli data
   */
  async generateKundli(userData) {
    try {
      const { dateOfBirth, timeOfBirth, placeOfBirth, latitude, longitude } = userData;

      // Parse date and time
      const date = new Date(dateOfBirth);
      const day = date.getDate();
      const month = date.getMonth() + 1;
      const year = date.getFullYear();
      
      // Parse time (assuming format HH:MM)
      const [hour, minute] = timeOfBirth.split(':');

      const requestData = {
        day,
        month,
        year,
        hour: parseInt(hour),
        minute: parseInt(minute),
        latitude: latitude || 28.6139, // Default to Delhi if not provided
        longitude: longitude || 77.2090,
        timezone: 5.5, // IST
        place: placeOfBirth
      };

      // Call your custom Kundli API
      const response = await axios.post(
        `${this.apiUrl}/generate-kundli`,
        requestData,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Kundli API Error:', error.message);
      
      // Return mock data for demo purposes
      return this.getMockKundliData(userData);
    }
  }

  /**
   * Mock Kundli data for demo
   */
  getMockKundliData(userData) {
    return {
      success: true,
      data: {
        personalInfo: {
          name: userData.name,
          dateOfBirth: userData.dateOfBirth,
          timeOfBirth: userData.timeOfBirth,
          placeOfBirth: userData.placeOfBirth
        },
        planetaryPositions: {
          Sun: { sign: 'Aries', house: 1, degree: '15°30\'' },
          Moon: { sign: 'Taurus', house: 2, degree: '22°45\'' },
          Mars: { sign: 'Gemini', house: 3, degree: '8°15\'' },
          Mercury: { sign: 'Pisces', house: 12, degree: '28°50\'' },
          Jupiter: { sign: 'Sagittarius', house: 9, degree: '12°20\'' },
          Venus: { sign: 'Aquarius', house: 11, degree: '5°10\'' },
          Saturn: { sign: 'Capricorn', house: 10, degree: '18°35\'' },
          Rahu: { sign: 'Cancer', house: 4, degree: '3°25\'' },
          Ketu: { sign: 'Capricorn', house: 10, degree: '3°25\'' }
        },
        houses: {
          first: 'Aries',
          second: 'Taurus',
          third: 'Gemini',
          fourth: 'Cancer',
          fifth: 'Leo',
          sixth: 'Virgo',
          seventh: 'Libra',
          eighth: 'Scorpio',
          ninth: 'Sagittarius',
          tenth: 'Capricorn',
          eleventh: 'Aquarius',
          twelfth: 'Pisces'
        },
        dashas: {
          mahadasha: 'Jupiter',
          antardasha: 'Saturn',
          pratyantardasha: 'Mercury',
          remaining: '5 years 3 months'
        },
        yogas: [
          'Gaja Kesari Yoga - Prosperity and wisdom',
          'Raja Yoga - Success in career',
          'Budh Aditya Yoga - Intelligence and communication skills'
        ],
        summary: `Strong planetary positions indicate a person with good communication skills and intelligence. Jupiter in 9th house brings fortune and wisdom. Career prospects are strong with potential for leadership roles. Marriage timing favorable between age 25-30.`
      }
    };
  }

  /**
   * Generate AI-friendly summary of Kundli
   */
  generateKundliSummary(kundliData) {
    const { planetaryPositions, dashas, yogas, summary } = kundliData;
    
    let kundliContext = `Birth Chart Analysis:\n\n`;
    kundliContext += `Planetary Positions:\n`;
    
    for (const [planet, position] of Object.entries(planetaryPositions)) {
      kundliContext += `${planet}: ${position.sign} in ${position.house} house\n`;
    }
    
    kundliContext += `\nCurrent Dasha Period: ${dashas.mahadasha} Mahadasha, ${dashas.antardasha} Antardasha\n`;
    kundliContext += `\nSpecial Yogas: ${yogas.join(', ')}\n`;
    kundliContext += `\nOverall Summary: ${summary}`;
    
    return kundliContext;
  }
}

module.exports = new KundliService();

