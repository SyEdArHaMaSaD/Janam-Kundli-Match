# AI-Driven Astrology Consultation App

A comprehensive mobile application that delivers personalized kundli-based predictions with interactive AI chat and human-like voice replies.

## 🌟 Features

- **User Authentication**: Secure login/signup via mobile number or email
- **Profile Management**: Complete user profile with astrological details (DOB, Time, Place, Gender)
- **Kundli Generation**: Integration with custom Kundli API for personalized birth chart analysis
- **AI-Powered Chat**: Intelligent astrology consultations powered by OpenAI GPT
- **Voice Responses**: Natural voice replies using Eleven Labs Text-to-Speech
- **Real-time Chat UI**: Beautiful, responsive chat interface with typing indicators
- **Chat History**: Complete conversation history stored in MongoDB

## 🛠️ Tech Stack

### Frontend
- React Native with Expo
- React Navigation for routing
- Axios for API calls
- Expo AV for audio playback
- AsyncStorage for local data

### Backend
- Node.js + Express.js
- MongoDB with Mongoose ODM
- JWT-based authentication
- bcrypt for password hashing
- OpenAI API integration
- Eleven Labs API integration

### Database
- MongoDB Atlas (cloud database)
- Collections: Users, Kundlis, Chats

## 📁 Project Structure

```
astrology-app/
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── services/       # Business logic & API integrations
│   │   └── utils/          # Helper functions
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/               # React Native app
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── screens/       # App screens
│   │   ├── navigation/    # Navigation config
│   │   ├── services/      # API service layer
│   │   ├── context/       # React Context/State
│   │   ├── utils/         # Helper functions
│   │   └── constants/     # Constants & config
│   ├── assets/            # Images, fonts, etc.
│   ├── App.js
│   ├── app.json
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB Atlas account
- Expo CLI (`npm install -g expo-cli`)
- OpenAI API key
- Eleven Labs API key
- Custom Kundli API credentials

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
ELEVENLABS_API_KEY=your_elevenlabs_api_key
KUNDLI_API_URL=your_kundli_api_url
KUNDLI_API_KEY=your_kundli_api_key
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Update API base URL in `src/constants/config.js` with your backend URL

4. Start the Expo development server:
```bash
expo start
# or
npm start
```

5. Run on device:
   - Scan QR code with Expo Go app (Android)
   - Scan QR code with Camera app (iOS)
   - Or press `a` for Android emulator, `i` for iOS simulator

## 📱 App Flow

1. **Launch** → Splash screen
2. **Authentication** → Login/Signup screen
3. **Profile Setup** → Enter astrological details (DOB, Time, Place)
4. **Kundli Generation** → Automatic kundli creation
5. **Chat Interface** → Ask astrology questions
6. **AI Response** → Get text + voice replies

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update profile

### Kundli
- `POST /api/kundli/generate` - Generate kundli
- `GET /api/kundli/:userId` - Get user's kundli

### Chat
- `POST /api/chat/message` - Send message and get AI response
- `GET /api/chat/history/:userId` - Get chat history

## 🧪 Testing

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd frontend
npm test
```

## 🔧 Key Integrations

### OpenAI Integration
The app uses OpenAI's GPT model to generate intelligent, context-aware astrology responses based on user's kundli data.

### Eleven Labs Integration
Text responses are converted to natural-sounding voice using Eleven Labs' advanced TTS API.

### Custom Kundli API
Fetches detailed astrological data including planetary positions, houses, dashas, and predictions.

## 📊 MongoDB Schema

### User Schema
```javascript
{
  name: String,
  email: String,
  mobile: String,
  password: String (hashed),
  dateOfBirth: Date,
  timeOfBirth: String,
  placeOfBirth: String,
  gender: String,
  createdAt: Date
}
```

### Kundli Schema
```javascript
{
  userId: ObjectId,
  kundliData: Object,
  generatedAt: Date
}
```

### Chat Schema
```javascript
{
  userId: ObjectId,
  messages: [{
    role: String,
    content: String,
    voiceUrl: String,
    timestamp: Date
  }]
}
```

## 🎨 UI/UX Features

- Modern, clean interface
- Smooth animations
- Loading indicators
- Error handling with user-friendly messages
- Voice playback controls
- Chat bubbles with timestamps
- Typing indicators
- Pull-to-refresh functionality

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation
- API rate limiting
- CORS configuration
- Environment variable protection

## 📈 Performance Optimization

- API response caching
- Lazy loading
- Optimized MongoDB queries
- Image compression
- Audio streaming
- Error retry mechanisms

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check your MongoDB URI in .env
   - Ensure IP is whitelisted in MongoDB Atlas

2. **API Key Errors**
   - Verify all API keys are correctly set in .env
   - Check API key validity and quotas

3. **Expo Build Issues**
   - Clear cache: `expo start -c`
   - Reinstall dependencies: `rm -rf node_modules && npm install`

## 📄 License

This project is proprietary and confidential.

## 👥 Support

For support and queries, contact the development team.

## 🚦 Project Status

**Current Version**: 1.0.0
**Status**: Demo Ready
**Timeline**: 3-4 weeks for full production deployment

---

**Note**: This is a demo project. Please configure all API keys and credentials before deployment.

