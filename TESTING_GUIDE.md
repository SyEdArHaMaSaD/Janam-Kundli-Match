# 🧪 Testing Guide - AI Astrology Consultation App

Complete guide for testing both backend and frontend.

---

## 📋 Testing Checklist

### Backend Testing
- [ ] API endpoints
- [ ] Authentication flow
- [ ] Database operations
- [ ] Error handling
- [ ] Third-party API integrations

### Frontend Testing
- [ ] User interface
- [ ] Navigation
- [ ] API integration
- [ ] Voice playback
- [ ] Error states

---

## 🔧 Backend Testing

### 1. Manual API Testing with Postman

#### Setup Postman:

1. Create new collection: "Astrology API Tests"
2. Add environment:
   - `base_url`: `http://localhost:5000`
   - `token`: Leave empty (will be populated)

#### Test Scenarios:

**Test 1: Health Check**
```
GET {{base_url}}/health
Expected: 200 OK
```

**Test 2: Register New User**
```
POST {{base_url}}/api/auth/register
Body (JSON):
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "test123456",
  "dateOfBirth": "1990-05-15",
  "timeOfBirth": "14:30",
  "placeOfBirth": "Mumbai",
  "gender": "Male"
}

Expected: 201 Created
Save token to environment variable
```

**Test 3: Login**
```
POST {{base_url}}/api/auth/login
Body:
{
  "email": "testuser@example.com",
  "password": "test123456"
}

Expected: 200 OK with token
```

**Test 4: Get Current User**
```
GET {{base_url}}/api/auth/me
Headers:
  Authorization: Bearer {{token}}

Expected: 200 OK with user data
```

**Test 5: Get Profile**
```
GET {{base_url}}/api/profile
Headers:
  Authorization: Bearer {{token}}

Expected: 200 OK with profile data
```

**Test 6: Generate Kundli**
```
POST {{base_url}}/api/kundli/generate
Headers:
  Authorization: Bearer {{token}}

Expected: 200 OK with kundli data
```

**Test 7: Get Kundli**
```
GET {{base_url}}/api/kundli
Headers:
  Authorization: Bearer {{token}}

Expected: 200 OK with kundli
```

**Test 8: Send Chat Message**
```
POST {{base_url}}/api/chat/message
Headers:
  Authorization: Bearer {{token}}
Body:
{
  "message": "What does my birth chart say about my career?",
  "sessionId": "test-session-123"
}

Expected: 200 OK with AI response and voice data
```

**Test 9: Get Chat History**
```
GET {{base_url}}/api/chat/history?sessionId=test-session-123
Headers:
  Authorization: Bearer {{token}}

Expected: 200 OK with chat messages
```

---

### 2. Testing with cURL

Create a test script `test-api.sh`:

```bash
#!/bin/bash

BASE_URL="http://localhost:5000"
TOKEN=""

echo "🧪 Testing Astrology API..."

# Test 1: Health Check
echo "\n1️⃣ Testing Health Check..."
curl -s "$BASE_URL/health" | jq

# Test 2: Register User
echo "\n2️⃣ Testing User Registration..."
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test'$(date +%s)'@example.com",
    "password": "test123456",
    "dateOfBirth": "1990-05-15",
    "timeOfBirth": "14:30",
    "placeOfBirth": "Mumbai",
    "gender": "Male"
  }')

echo $REGISTER_RESPONSE | jq
TOKEN=$(echo $REGISTER_RESPONSE | jq -r '.token')

# Test 3: Get Current User
echo "\n3️⃣ Testing Get Current User..."
curl -s "$BASE_URL/api/auth/me" \
  -H "Authorization: Bearer $TOKEN" | jq

# Test 4: Generate Kundli
echo "\n4️⃣ Testing Kundli Generation..."
curl -s -X POST "$BASE_URL/api/kundli/generate" \
  -H "Authorization: Bearer $TOKEN" | jq

# Test 5: Send Chat Message
echo "\n5️⃣ Testing Chat Message..."
curl -s -X POST "$BASE_URL/api/chat/message" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Tell me about my career prospects",
    "sessionId": "test-'$(date +%s)'"
  }' | jq

echo "\n✅ All tests completed!"
```

Run:
```bash
chmod +x test-api.sh
./test-api.sh
```

---

### 3. Error Scenario Testing

Test error handling:

**Test 1: Invalid Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"wrong@example.com","password":"wrong"}'

Expected: 401 Unauthorized
```

**Test 2: Missing Token**
```bash
curl http://localhost:5000/api/profile

Expected: 401 Not authorized
```

**Test 3: Invalid Token**
```bash
curl http://localhost:5000/api/profile \
  -H "Authorization: Bearer invalid_token"

Expected: 401 Not authorized
```

**Test 4: Generate Kundli Without Profile**
```bash
# Register user without complete profile
curl -X POST http://localhost:5000/api/kundli/generate \
  -H "Authorization: Bearer $TOKEN"

Expected: 400 Complete profile first
```

**Test 5: Chat Without Kundli**
```bash
# Try chat before generating kundli
curl -X POST http://localhost:5000/api/chat/message \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message":"test"}'

Expected: 400 Generate kundli first
```

---

## 📱 Frontend Testing

### 1. Manual UI Testing

#### Test Flow 1: Complete User Journey

1. **Launch App**
   - [ ] Splash screen appears
   - [ ] Transitions to login screen

2. **Registration**
   - [ ] Navigate to register screen
   - [ ] Fill all required fields
   - [ ] Submit registration
   - [ ] Should redirect to home

3. **Home Screen**
   - [ ] User name displays correctly
   - [ ] All cards visible
   - [ ] Generate Kundli button enabled

4. **Generate Kundli**
   - [ ] Click Generate Kundli
   - [ ] Loading indicator appears
   - [ ] Success message shown
   - [ ] Redirects to Kundli screen

5. **View Kundli**
   - [ ] Planetary positions display
   - [ ] Dasha information shows
   - [ ] Yogas listed
   - [ ] Summary readable

6. **Chat Feature**
   - [ ] Navigate to chat
   - [ ] Send a message
   - [ ] Loading indicator appears
   - [ ] AI response received
   - [ ] Voice button appears
   - [ ] Voice plays correctly

7. **Profile**
   - [ ] View profile
   - [ ] All data displays correctly

8. **Logout**
   - [ ] Logout confirmation
   - [ ] Returns to login screen

---

### 2. Input Validation Testing

**Registration Form:**

Test invalid inputs:
- [ ] Empty name → Error
- [ ] Empty email/mobile → Error
- [ ] Invalid email format → Error
- [ ] Short password (<6 chars) → Error
- [ ] Invalid date format → Error
- [ ] Empty time → Error
- [ ] Empty place → Error

**Login Form:**

- [ ] Empty email → Error
- [ ] Empty password → Error
- [ ] Wrong credentials → Error message

**Chat Input:**

- [ ] Empty message → Send button disabled
- [ ] Very long message → Character limit

---

### 3. Error State Testing

**Network Errors:**
1. Stop backend server
2. Try any API operation
3. Should show error message

**Authentication Errors:**
1. Login with wrong credentials
2. Should show "Invalid credentials"

**Token Expiry:**
1. Manually expire token
2. Try protected operation
3. Should redirect to login

---

### 4. Voice Playback Testing

**Test Scenarios:**

1. **Normal Playback**
   - [ ] Voice plays automatically
   - [ ] Play button changes to stop
   - [ ] Audio plays completely
   - [ ] Button resets after playback

2. **Multiple Messages**
   - [ ] Previous audio stops when new plays
   - [ ] Each message has independent control

3. **Error Handling**
   - [ ] No voice data → Button doesn't appear
   - [ ] Failed playback → Error message

4. **Background Behavior**
   - [ ] Audio stops when app backgrounded
   - [ ] Proper cleanup on unmount

---

### 5. Performance Testing

**App Performance:**

1. **Launch Time**
   - [ ] App launches within 3 seconds

2. **Navigation**
   - [ ] Smooth transitions
   - [ ] No lag between screens

3. **API Calls**
   - [ ] Loading indicators visible
   - [ ] Responses within 5 seconds

4. **Memory**
   - [ ] No memory leaks
   - [ ] Audio properly cleaned up

**Load Testing:**

1. Send 10+ chat messages rapidly
2. Check for:
   - [ ] No crashes
   - [ ] Proper queue handling
   - [ ] UI remains responsive

---

### 6. Cross-Platform Testing

**iOS Testing:**
- [ ] Test on iOS simulator
- [ ] Test on physical iPhone
- [ ] Check different iOS versions

**Android Testing:**
- [ ] Test on Android emulator
- [ ] Test on physical device
- [ ] Test different Android versions

**Platform-Specific:**
- [ ] Keyboard behavior
- [ ] Safe area handling
- [ ] Status bar styling
- [ ] Back button (Android)

---

## 🔍 Integration Testing

### Test Complete Flow:

**Scenario: New User Complete Journey**

```javascript
// Pseudo test script
describe('Complete User Journey', () => {
  
  it('should register new user', async () => {
    // Register
    const registerData = {...}
    const response = await api.register(registerData)
    expect(response.success).toBe(true)
    expect(response.token).toBeDefined()
  })
  
  it('should login user', async () => {
    const loginData = {...}
    const response = await api.login(loginData)
    expect(response.success).toBe(true)
  })
  
  it('should generate kundli', async () => {
    const response = await api.generateKundli()
    expect(response.success).toBe(true)
    expect(response.kundli).toBeDefined()
  })
  
  it('should chat and get AI response', async () => {
    const message = "Test question"
    const response = await api.sendMessage(message)
    expect(response.success).toBe(true)
    expect(response.response.text).toBeDefined()
  })
})
```

---

## 🐛 Bug Report Template

When you find a bug, document it:

```markdown
**Bug Title:** [Concise description]

**Severity:** Critical / High / Medium / Low

**Environment:**
- OS: iOS 16 / Android 12
- Device: iPhone 14 / Samsung Galaxy S21
- App Version: 1.0.0

**Steps to Reproduce:**
1. Step 1
2. Step 2
3. Step 3

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens

**Screenshots:**
[Attach screenshots if applicable]

**Logs:**
[Paste relevant error logs]

**Additional Context:**
Any other relevant information
```

---

## ✅ Test Completion Checklist

### Before Demo:
- [ ] All backend endpoints tested
- [ ] All frontend screens working
- [ ] Complete user flow tested
- [ ] Error handling verified
- [ ] Voice playback working
- [ ] No console errors
- [ ] No network errors
- [ ] Smooth performance
- [ ] Professional appearance

### Before Production:
- [ ] Load testing completed
- [ ] Security testing done
- [ ] Cross-platform verified
- [ ] Edge cases handled
- [ ] Documentation updated
- [ ] Known issues documented
- [ ] Monitoring setup
- [ ] Backup tested

---

## 📊 Test Results Documentation

Create `TEST_RESULTS.md`:

```markdown
# Test Results

**Date:** 2024-01-15
**Tester:** Your Name
**Version:** 1.0.0

## Summary
- Total Tests: 50
- Passed: 48
- Failed: 2
- Skipped: 0

## Backend Tests
✅ Authentication: PASS
✅ Profile Management: PASS
✅ Kundli Generation: PASS
⚠️ Chat API: PARTIAL (Voice sometimes fails)

## Frontend Tests
✅ UI/UX: PASS
✅ Navigation: PASS
✅ API Integration: PASS
❌ Voice Playback: FAIL on Android 11

## Issues Found
1. Voice playback fails on Android 11 - investigating
2. Slow response on 3G networks - needs optimization

## Recommendations
- Add retry logic for voice generation
- Implement response caching
- Add offline mode indicators
```

---

**Happy Testing! 🧪**

Remember: Good testing ensures a great user experience!

