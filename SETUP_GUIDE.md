# 🚀 Complete Setup Guide - AI Astrology Consultation App

This guide will walk you through the complete setup process for both backend and frontend.

## 📋 Prerequisites

Before starting, ensure you have:

- [ ] **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- [ ] **npm** or **yarn** package manager
- [ ] **MongoDB Atlas** account - [Sign up](https://www.mongodb.com/cloud/atlas)
- [ ] **OpenAI API Key** - [Get key](https://platform.openai.com/api-keys)
- [ ] **Eleven Labs API Key** - [Get key](https://elevenlabs.io/)
- [ ] **Expo CLI** - Install with `npm install -g expo-cli`
- [ ] **Git** (optional but recommended)

## 🗂️ Project Structure Overview

```
astrology-app/
├── backend/           # Node.js + Express backend
├── frontend/          # React Native + Expo app
├── README.md          # Main documentation
└── SETUP_GUIDE.md     # This file
```

---

## 🔧 Part 1: Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- Express.js
- MongoDB/Mongoose
- JWT & bcrypt
- OpenAI & Eleven Labs SDKs
- And more...

### Step 3: Configure MongoDB

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Click "Connect" → "Connect your application"
4. Copy your connection string

Example:
```
mongodb+srv://username:password@cluster.mongodb.net/astrology-app?retryWrites=true&w=majority
```

### Step 4: Get API Keys

#### OpenAI API Key:
1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Go to API Keys section
3. Create new secret key
4. Copy and save it securely

#### Eleven Labs API Key:
1. Visit [Eleven Labs](https://elevenlabs.io/)
2. Sign up/Login
3. Go to Profile → API Keys
4. Copy your API key

#### Voice ID (Eleven Labs):
1. In Eleven Labs dashboard
2. Go to Voice Library
3. Choose a voice
4. Copy the Voice ID (default: `21m00Tcm4TlvDq8ikWAM`)

### Step 5: Create Environment File

Create a `.env` file in the `backend` directory:

```bash
# Copy the template
cp ENV_TEMPLATE.txt .env
```

Or create manually with these contents:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/astrology-app?retryWrites=true&w=majority

# JWT Secret (generate a random string)
JWT_SECRET=your_super_secret_jwt_key_min_32_characters_long
JWT_EXPIRE=30d

# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key-here
OPENAI_MODEL=gpt-4

# Eleven Labs Configuration
ELEVENLABS_API_KEY=your-elevenlabs-api-key-here
ELEVENLABS_VOICE_ID=21m00Tcm4TlvDq8ikWAM

# Custom Kundli API (if you have one)
KUNDLI_API_URL=https://your-kundli-api.com/api/v1
KUNDLI_API_KEY=your-kundli-api-key-here

# CORS Origins
ALLOWED_ORIGINS=http://localhost:19006,http://localhost:8081,exp://192.168.1.100:19000
```

**Important Notes:**
- Replace all placeholder values with your actual credentials
- For JWT_SECRET, use a long random string (minimum 32 characters)
- Never commit the `.env` file to version control

### Step 6: Start the Backend

```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

You should see:
```
✅ MongoDB Connected: cluster.mongodb.net
🚀 Server running in development mode on port 5000
```

### Step 7: Test the Backend

Open browser and visit: `http://localhost:5000/health`

You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## 📱 Part 2: Frontend Setup

### Step 1: Navigate to Frontend Directory

```bash
cd ../frontend
# Or from root: cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- React Native
- Expo SDK
- React Navigation
- Axios
- And more...

### Step 3: Configure API Endpoint

Edit `src/constants/config.js`:

```javascript
// Choose the correct URL based on your setup:

// Option 1: iOS Simulator (Mac)
export const API_URL = 'http://localhost:5000/api';

// Option 2: Android Emulator
export const API_URL = 'http://10.0.2.2:5000/api';

// Option 3: Physical Device (replace with your computer's IP)
export const API_URL = 'http://192.168.1.100:5000/api';

// Option 4: Production
export const API_URL = 'https://your-backend-domain.com/api';
```

**Finding your IP address:**

- **Windows:** `ipconfig` in Command Prompt
- **Mac/Linux:** `ifconfig` or `ip addr` in Terminal
- Look for IPv4 address (e.g., 192.168.1.100)

### Step 4: Start the Frontend

```bash
npm start
# or
expo start
```

This will open Expo DevTools in your browser.

### Step 5: Run on Device/Emulator

#### Option A: Physical Device

1. Install **Expo Go** app:
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Scan the QR code:
   - **iOS:** Use Camera app
   - **Android:** Use Expo Go app

3. Make sure your phone and computer are on the same WiFi network

#### Option B: iOS Simulator (Mac only)

```bash
# Press 'i' in the terminal
# Or run:
npm run ios
```

#### Option C: Android Emulator

1. Install Android Studio
2. Create an Android Virtual Device (AVD)
3. Start the emulator
4. Press 'a' in the terminal or run:

```bash
npm run android
```

---

## ✅ Testing the Complete Setup

### 1. Test Backend API

Using curl or Postman:

```bash
# Health check
curl http://localhost:5000/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "dateOfBirth": "1990-01-15",
    "timeOfBirth": "10:30",
    "placeOfBirth": "New Delhi",
    "gender": "Male"
  }'
```

### 2. Test Frontend

1. Launch the app
2. You should see the login screen
3. Try registering a new user
4. Login with credentials
5. Generate Kundli
6. Test the AI chat

---

## 🎯 Complete User Flow Test

### Step-by-Step:

1. **Launch App** → See splash screen → Login screen appears

2. **Register New User:**
   - Click "Sign Up"
   - Fill in all details
   - Submit registration
   - Should auto-login

3. **Home Screen:**
   - Should show "Generate Kundli" card
   - Click "Generate Kundli"
   - Confirm generation

4. **View Kundli:**
   - Should display birth chart
   - See planetary positions
   - View dasha periods
   - See special yogas

5. **Start Chat:**
   - Go back to Home
   - Click "Start Chat"
   - Type a question (e.g., "When will I get married?")
   - Should receive text response
   - Voice should auto-play (if Eleven Labs is configured)

6. **View Profile:**
   - Navigate to Profile
   - Verify all details are correct

---

## 🐛 Troubleshooting

### Backend Issues

#### MongoDB Connection Failed
```
❌ MongoDB Connection Error
```

**Solution:**
- Check MONGODB_URI in .env
- Verify username/password
- Whitelist your IP in MongoDB Atlas
- Check internet connection

#### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
- Kill process on port 5000
- Or change PORT in .env

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

#### API Key Errors
```
OpenAI API Error / Eleven Labs Error
```

**Solution:**
- Verify API keys are correct
- Check API quotas/billing
- Ensure no extra spaces in .env

### Frontend Issues

#### Can't Connect to Backend
```
Network Error / Connection Refused
```

**Solution:**
- Ensure backend is running
- Check API_URL in config.js
- For Android: Use `10.0.2.2` instead of `localhost`
- For physical device: Use your computer's IP address
- Disable firewall temporarily

#### Expo Cache Issues

```bash
expo start -c
# Clear cache and restart
```

#### Module Not Found

```bash
rm -rf node_modules
npm install
expo start
```

#### Audio Not Playing

**Solution:**
- Check device volume
- Restart the app
- Verify Eleven Labs is configured
- Check if voiceData is received in response

---

## 🔒 Security Checklist

- [ ] Never commit `.env` file
- [ ] Use strong JWT_SECRET (minimum 32 characters)
- [ ] Keep API keys secure
- [ ] Use HTTPS in production
- [ ] Whitelist only necessary IPs in MongoDB
- [ ] Implement rate limiting
- [ ] Validate all user inputs
- [ ] Use environment variables for sensitive data

---

## 📦 Building for Production

### Backend Deployment (Example: Heroku)

```bash
# Install Heroku CLI
heroku login
heroku create your-app-name
heroku config:set MONGODB_URI=your_uri
heroku config:set JWT_SECRET=your_secret
heroku config:set OPENAI_API_KEY=your_key
# ... set all env variables
git push heroku main
```

### Frontend Build

```bash
# Using Expo EAS Build
npm install -g eas-cli
eas login
eas build --platform android
eas build --platform ios
```

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Eleven Labs Documentation](https://docs.elevenlabs.io/)

---

## 🆘 Getting Help

If you encounter issues:

1. Check error logs carefully
2. Review this guide
3. Check individual README files (backend/README.md, frontend/README.md)
4. Search for similar issues online
5. Contact the development team

---

## ✨ Next Steps

After successful setup:

1. **Customize the app:**
   - Update colors/theme
   - Add your branding
   - Modify features as needed

2. **Test thoroughly:**
   - Test all features
   - Try different scenarios
   - Check on multiple devices

3. **Prepare for deployment:**
   - Set up production database
   - Configure production API keys
   - Set up hosting/deployment
   - Test in production environment

---

**Congratulations! 🎉 Your AI Astrology Consultation App is ready!**

Happy coding! 🚀

