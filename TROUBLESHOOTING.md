# 🔧 Troubleshooting Guide

Common issues and their solutions for the Astrology Consultation App.

---

## 📋 Table of Contents

1. [Backend Issues](#backend-issues)
2. [Frontend Issues](#frontend-issues)
3. [Database Issues](#database-issues)
4. [API Integration Issues](#api-integration-issues)
5. [Deployment Issues](#deployment-issues)

---

## 🖥️ Backend Issues

### Issue: Server won't start

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Find process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
PORT=5001
```

---

### Issue: MongoDB connection failed

**Error:**
```
❌ MongoDB Connection Error: MongoServerError: bad auth
```

**Solutions:**

1. **Check credentials:**
```bash
# Verify MONGODB_URI in .env
# Format: mongodb+srv://username:password@cluster...
# Ensure no spaces or special characters breaking the URL
```

2. **Whitelist IP:**
- Go to MongoDB Atlas → Network Access
- Add your current IP or use `0.0.0.0/0` (for testing only)

3. **Check internet connection:**
```bash
ping google.com
```

4. **Test connection:**
```bash
mongosh "your_connection_string"
```

---

### Issue: JWT Token Error

**Error:**
```
JsonWebTokenError: invalid token
```

**Solutions:**

1. **Token expired:**
- User needs to login again
- Increase JWT_EXPIRE in .env

2. **Invalid secret:**
- Ensure JWT_SECRET is set correctly
- Must be same across deployments

3. **Token format:**
```bash
# Should be: Bearer <token>
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

### Issue: OpenAI API Error

**Error:**
```
Error: 401 Unauthorized / Invalid API Key
```

**Solutions:**

1. **Check API key:**
```bash
# Verify in .env
OPENAI_API_KEY=sk-...  # Must start with sk-

# Test directly:
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_KEY"
```

2. **Check quota:**
- Visit OpenAI dashboard
- Verify billing/credits

3. **Fallback mode:**
- App will use mock responses if API fails
- Check console for warnings

---

### Issue: Eleven Labs Voice Error

**Error:**
```
ElevenLabs API Error: 401 Unauthorized
```

**Solutions:**

1. **Verify API key:**
```bash
# In .env
ELEVENLABS_API_KEY=your_key_here

# Test:
curl https://api.elevenlabs.io/v1/voices \
  -H "xi-api-key: YOUR_KEY"
```

2. **Check quota:**
- Eleven Labs has character limits
- Upgrade plan if needed

3. **Fallback:**
- App works without voice
- Voice button won't appear if API fails

---

## 📱 Frontend Issues

### Issue: Can't connect to backend

**Error:**
```
Network Error / ECONNREFUSED
```

**Solutions:**

1. **Check backend is running:**
```bash
curl http://localhost:5000/health
```

2. **Update API_URL:**
```javascript
// src/constants/config.js

// iOS Simulator:
export const API_URL = 'http://localhost:5000/api';

// Android Emulator:
export const API_URL = 'http://10.0.2.2:5000/api';

// Physical Device (replace with your IP):
export const API_URL = 'http://192.168.1.100:5000/api';
```

3. **Find your IP:**
```bash
# Windows:
ipconfig

# Mac:
ifconfig | grep "inet "

# Linux:
ip addr show
```

4. **Check CORS:**
- Add your device IP to ALLOWED_ORIGINS in backend .env

---

### Issue: Expo won't start

**Error:**
```
Error: Unable to resolve module...
```

**Solutions:**

1. **Clear cache:**
```bash
expo start -c
```

2. **Reinstall dependencies:**
```bash
rm -rf node_modules
npm install
```

3. **Clear watchman (Mac):**
```bash
watchman watch-del-all
```

4. **Reset Metro bundler:**
```bash
rm -rf .expo
expo start -c
```

---

### Issue: Picker not found

**Error:**
```
Invariant Violation: requireNativeComponent: "RNCPicker" was not found
```

**Solution:**
```bash
npm install @react-native-picker/picker
expo start -c
```

---

### Issue: Audio won't play

**Problem:** Voice responses don't play

**Solutions:**

1. **Check device volume** (obvious but often overlooked!)

2. **Verify audio permissions:**
```javascript
// Should be set in audio setup
await Audio.setAudioModeAsync({
  allowsRecordingIOS: false,
  playsInSilentModeIOS: true,
});
```

3. **Check voice data received:**
```javascript
// In ChatScreen.js
console.log('Voice data:', response.response.voiceData ? 'Present' : 'Missing');
```

4. **Test with different audio:**
```javascript
// Try playing a test sound
const { sound } = await Audio.Sound.createAsync(
  require('./assets/test.mp3')
);
await sound.playAsync();
```

5. **Platform-specific:**
- **iOS:** Check silent mode switch
- **Android:** Check media volume (not ringer)

---

### Issue: App crashes on startup

**Solutions:**

1. **Check logs:**
```bash
# In Expo DevTools
# Or check device logs
adb logcat  # Android
# iOS logs in Console.app
```

2. **Common causes:**
- Missing dependencies
- Syntax errors
- Incorrect import paths

3. **Rebuild:**
```bash
rm -rf node_modules
npm install
expo start -c
```

---

## 💾 Database Issues

### Issue: Duplicate key error

**Error:**
```
E11000 duplicate key error collection
```

**Solution:**
```javascript
// User already exists
// Check email/mobile before registration
// Or handle in frontend with better error message
```

---

### Issue: Slow queries

**Problem:** API responses taking too long

**Solutions:**

1. **Add indexes:**
```javascript
// In models
userSchema.index({ email: 1 });
chatSchema.index({ userId: 1, createdAt: -1 });
```

2. **Optimize queries:**
```javascript
// Use select to limit fields
User.findById(id).select('name email');

// Use lean() for read-only
User.find().lean();
```

3. **Enable MongoDB profiling:**
- Check slow queries in Atlas dashboard

---

## 🔌 API Integration Issues

### Issue: Kundli API returns error

**Solutions:**

1. **Check API configuration:**
```bash
# In .env
KUNDLI_API_URL=https://correct-url.com/api
KUNDLI_API_KEY=valid_key
```

2. **Use mock data:**
- App includes mock kundli data for testing
- Check `kundliService.js` → `getMockKundliData()`

3. **Verify request format:**
```javascript
// Check logs for request data
console.log('Kundli request:', requestData);
```

---

### Issue: Rate limiting

**Error:**
```
429 Too Many Requests
```

**Solutions:**

1. **Implement caching:**
```javascript
// Cache kundli data
// Don't regenerate on every request
```

2. **Add delays:**
```javascript
// For testing, add delay between requests
await new Promise(resolve => setTimeout(resolve, 1000));
```

3. **Upgrade API plan**

---

## 🚀 Deployment Issues

### Issue: Heroku deployment failed

**Error:**
```
Error: Application error / H10
```

**Solutions:**

1. **Check logs:**
```bash
heroku logs --tail --app your-app-name
```

2. **Verify environment variables:**
```bash
heroku config --app your-app-name
```

3. **Ensure Procfile exists:**
```bash
echo "web: node server.js" > Procfile
git add Procfile
git commit -m "Add Procfile"
git push heroku main
```

4. **Check PORT configuration:**
```javascript
// server.js
const PORT = process.env.PORT || 5000;
```

---

### Issue: Build failed on EAS

**Error:**
```
Build failed: Gradle build failed
```

**Solutions:**

1. **Check eas.json:**
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {}
  }
}
```

2. **Clear cache:**
```bash
eas build --platform android --clear-cache
```

3. **Check logs:**
- View build logs in EAS dashboard
- Look for specific error messages

---

## 🔍 Debugging Tips

### Backend Debugging:

1. **Add console logs:**
```javascript
console.log('📍 Request received:', req.body);
console.log('📤 Sending response:', response);
```

2. **Use debugger:**
```javascript
debugger; // Add breakpoint
```

3. **Check request/response:**
```bash
# Use curl to test endpoints
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### Frontend Debugging:

1. **React Native Debugger:**
```bash
# Install
brew install --cask react-native-debugger

# Use in app
# Shake device → Debug JS Remotely
```

2. **Console logs:**
```javascript
console.log('Current state:', state);
console.log('API response:', response);
```

3. **Network inspection:**
- Use React Native Debugger
- Or Reactotron

---

## 📞 Getting Help

### Before asking for help:

1. ✅ Check error message carefully
2. ✅ Search this troubleshooting guide
3. ✅ Check relevant documentation
4. ✅ Try basic solutions (restart, clear cache)
5. ✅ Verify environment setup

### When reporting issues:

Include:
- Error message (full text)
- Steps to reproduce
- Environment (OS, Node version, etc.)
- What you've already tried
- Relevant code snippets
- Screenshots if applicable

### Useful commands for diagnostics:

```bash
# System info
node --version
npm --version
expo --version
react-native --version

# Backend health
curl http://localhost:5000/health

# Check processes
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Clean everything
rm -rf node_modules
npm install
expo start -c
```

---

## 🎯 Prevention Tips

1. **Keep dependencies updated:**
```bash
npm outdated
npm update
```

2. **Use consistent Node version:**
```bash
# Use nvm
nvm use 16
```

3. **Version control:**
```bash
# Always commit working code
git commit -m "Working version before changes"
```

4. **Test before deploying:**
- Test locally first
- Use staging environment
- Run test suite

5. **Monitor in production:**
- Set up error tracking (Sentry)
- Monitor logs regularly
- Set up alerts

---

## ✅ Checklist When Nothing Works

- [ ] Restart computer
- [ ] Check internet connection
- [ ] Clear all caches
- [ ] Reinstall dependencies
- [ ] Delete node_modules and reinstall
- [ ] Check for typos in .env
- [ ] Verify all services are running
- [ ] Check firewall/antivirus
- [ ] Try different network
- [ ] Create fresh project and test

---

**Still stuck? Don't worry! 💪**

Check the detailed guides:
- [SETUP_GUIDE.md](SETUP_GUIDE.md)
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

Or contact the development team with detailed error information.

**Happy debugging! 🐛→✨**

