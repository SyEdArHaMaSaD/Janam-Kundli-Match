# ⚡ Quick Start Guide - 5 Minutes to Running App

Get the Astrology Consultation App running in just 5 minutes!

---

## 🎯 Prerequisites (2 minutes to install)

```bash
# 1. Check Node.js (need v16+)
node --version

# If not installed, download from: https://nodejs.org

# 2. Install Expo CLI globally
npm install -g expo-cli

# 3. Verify installation
expo --version
```

---

## 🚀 Backend Setup (1.5 minutes)

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Create .env file (copy from template)
cp ENV_TEMPLATE.txt .env

# 4. Edit .env with your details (or use demo mode with mock data)
# Minimum required:
# - MONGODB_URI (get free tier from mongodb.com/cloud/atlas)
# - JWT_SECRET (any random 32+ character string)

# 5. Start backend
npm run dev

# ✅ Should see: "Server running on port 5000"
```

**Quick MongoDB Setup** (if needed):
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster (2 clicks)
3. Click "Connect" → Get connection string
4. Paste in `.env` as `MONGODB_URI`

---

## 📱 Frontend Setup (1.5 minutes)

```bash
# 1. Navigate to frontend (new terminal window)
cd frontend

# 2. Install dependencies
npm install

# 3. Update API URL in src/constants/config.js
# For Android Emulator: http://10.0.2.2:5000/api
# For iOS Simulator: http://localhost:5000/api

# 4. Start Expo
npm start

# 5. Press 'i' for iOS or 'a' for Android
# Or scan QR code with Expo Go app on your phone
```

---

## ✨ First Run (Demo Flow)

### 1. **Register a Test User**
```
Name: John Doe
Email: john@test.com
Password: test123456
DOB: 1990-01-15
Time: 14:30
Place: Mumbai
Gender: Male
```

### 2. **Generate Kundli**
- Click "Generate Kundli" on home screen
- Wait 2-3 seconds
- View your birth chart

### 3. **Try AI Chat**
- Click "Start Chat"
- Ask: "What does my birth chart say about my career?"
- Get AI response (mock data if APIs not configured)
- Voice will play if Eleven Labs is configured

---

## 🎉 You're Done!

The app is now running. Explore:
- ✅ User authentication
- ✅ Profile management
- ✅ Kundli generation
- ✅ AI chat consultations
- ✅ Voice responses (if configured)

---

## 🐛 Quick Troubleshooting

**Backend won't start?**
```bash
# Check if port 5000 is in use
netstat -an | grep 5000

# Kill process if needed
# On Mac/Linux: lsof -ti:5000 | xargs kill -9
# On Windows: netstat -ano | findstr :5000, then taskkill /PID xxx /F
```

**Frontend can't connect?**
- Ensure backend is running
- Check API_URL in `frontend/src/constants/config.js`
- For Android: Use `10.0.2.2` not `localhost`

**Expo won't start?**
```bash
# Clear cache
expo start -c
```

**Missing dependencies?**
```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

---

## 🔧 Optional: Configure AI Features

### OpenAI (for intelligent responses):
1. Get API key: https://platform.openai.com/api-keys
2. Add to `.env`: `OPENAI_API_KEY=sk-...`
3. Restart backend

### Eleven Labs (for voice):
1. Get API key: https://elevenlabs.io/
2. Add to `.env`: `ELEVENLABS_API_KEY=...`
3. Restart backend

> **Note:** App works without these! It uses mock/fallback data for demo.

---

## 📖 Next Steps

- Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup
- Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API reference
- See [TESTING_GUIDE.md](TESTING_GUIDE.md) for testing
- Review [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for production

---

## 🆘 Need Help?

1. Check error messages in terminal
2. Review detailed guides in documentation
3. Ensure all prerequisites installed
4. Verify environment variables set

---

## 🎯 Quick Commands Reference

```bash
# Backend
cd backend
npm install          # Install dependencies
npm run dev          # Start development server
npm start            # Start production server

# Frontend
cd frontend
npm install          # Install dependencies
npm start            # Start Expo
npm run android      # Run on Android
npm run ios          # Run on iOS
expo start -c        # Clear cache and start

# Both
npm install          # Install dependencies (in respective folders)
```

---

**That's it! You're ready to demo! 🚀**

Happy coding! 😊

