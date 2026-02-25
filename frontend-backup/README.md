# Astrology App - React Native Frontend

React Native mobile app built with Expo for AI-driven Astrology Consultation.

## 🚀 Features

- User authentication (Login/Register)
- Profile management
- Kundli (birth chart) display
- AI-powered chat with voice responses
- Voice playback functionality
- Beautiful, modern UI
- Cross-platform (iOS & Android)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator
- Expo Go app on your mobile device (optional)

## 🛠️ Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure API endpoint:

Edit `src/constants/config.js` and update the `API_URL`:

```javascript
// For local development:
// Android Emulator: http://10.0.2.2:5000/api
// iOS Simulator: http://localhost:5000/api
// Physical Device: http://YOUR_IP_ADDRESS:5000/api

export const API_URL = 'http://10.0.2.2:5000/api'; // Update this
```

## 📱 Running the App

### Start the development server:
```bash
npm start
# or
expo start
```

### Run on specific platform:

**iOS Simulator (Mac only):**
```bash
npm run ios
# or
expo start --ios
```

**Android Emulator:**
```bash
npm run android
# or
expo start --android
```

**Web Browser:**
```bash
npm run web
# or
expo start --web
```

### Run on physical device:

1. Install **Expo Go** app from App Store (iOS) or Play Store (Android)
2. Run `expo start`
3. Scan the QR code with:
   - iOS: Camera app
   - Android: Expo Go app

## 📁 Project Structure

```
frontend/
├── src/
│   ├── screens/
│   │   ├── SplashScreen.js      # Loading screen
│   │   ├── LoginScreen.js       # User login
│   │   ├── RegisterScreen.js    # User registration
│   │   ├── HomeScreen.js        # Dashboard
│   │   ├── ProfileScreen.js     # User profile
│   │   ├── KundliScreen.js      # Birth chart display
│   │   └── ChatScreen.js        # AI chat with voice
│   ├── context/
│   │   └── AuthContext.js       # Authentication state
│   ├── services/
│   │   └── api.js               # API service layer
│   ├── constants/
│   │   └── config.js            # App configuration
│   └── components/              # Reusable components
├── assets/                      # Images, fonts, icons
├── App.js                       # Root component
├── app.json                     # Expo configuration
├── package.json
└── README.md
```

## 🔧 Configuration

### API Configuration

Update `src/constants/config.js`:

```javascript
export const API_URL = 'YOUR_BACKEND_URL';
```

### Colors & Theme

Customize colors in `src/constants/config.js`:

```javascript
export const COLORS = {
  primary: '#6B46C1',
  secondary: '#9F7AEA',
  // ... more colors
};
```

## 📱 App Screens

### 1. **Splash Screen**
- Initial loading screen with app logo

### 2. **Login Screen**
- Login with email/mobile and password
- Navigate to register screen

### 3. **Register Screen**
- Complete registration form
- Birth details for kundli generation
- Auto-login after registration

### 4. **Home Screen**
- Dashboard with quick actions
- Generate/View Kundli
- Start AI consultation
- Access profile

### 5. **Profile Screen**
- View personal information
- Birth details
- Account status

### 6. **Kundli Screen**
- Display birth chart
- Planetary positions
- Current dasha periods
- Special yogas

### 7. **Chat Screen**
- AI-powered consultation
- Real-time chat interface
- Voice playback for responses
- Chat history

## 🎨 UI Components

### Key Features:
- **Gradient backgrounds** - Beautiful purple gradients
- **Card layouts** - Clean, modern card designs
- **Smooth animations** - Loading indicators and transitions
- **Voice controls** - Play/pause voice responses
- **Responsive design** - Works on all screen sizes

## 🔊 Audio Features

The app uses **Expo AV** for audio playback:

- Text-to-speech responses from Eleven Labs
- Play/pause controls
- Audio in base64 format
- Background playback disabled

## 🐛 Troubleshooting

### Common Issues:

**1. Can't connect to backend:**
- Ensure backend is running
- Check API_URL in config.js
- For Android Emulator, use `10.0.2.2` instead of `localhost`
- For physical device, use your computer's IP address

**2. Audio not playing:**
- Check device volume
- Ensure app has audio permissions
- Try restarting the app

**3. Expo cache issues:**
```bash
expo start -c
# Clear cache and restart
```

**4. Module not found errors:**
```bash
rm -rf node_modules
npm install
```

**5. Can't find Picker:**
If you see picker-related errors, install:
```bash
npm install @react-native-picker/picker
```

## 📦 Building for Production

### Android APK:
```bash
expo build:android
```

### iOS IPA:
```bash
expo build:ios
```

### Using EAS Build (Recommended):
```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

## 🔐 Security Notes

- Never commit API keys or secrets
- Store sensitive data securely using AsyncStorage
- Validate all user inputs
- Use HTTPS in production

## 📚 Dependencies

- **expo** - Development platform
- **react-navigation** - Navigation
- **axios** - HTTP client
- **expo-av** - Audio/video
- **expo-linear-gradient** - Gradients
- **@react-native-async-storage** - Local storage

## 🎯 Performance Tips

1. Use `useMemo` and `useCallback` for optimization
2. Implement virtualized lists for long content
3. Lazy load images
4. Cache API responses
5. Minimize re-renders

## 🧪 Testing

```bash
npm test
```

## 📄 License

This project is proprietary and confidential.

## 👥 Support

For issues and questions, contact the development team.

---

**Happy Coding! 🚀**

