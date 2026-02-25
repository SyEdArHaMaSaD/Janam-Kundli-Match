# 📡 API Documentation

Complete API reference for the Astrology Consultation App backend.

**Base URL:** `http://localhost:5000/api` (Development)

---

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 📋 Endpoints Overview

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | ❌ | Health check |
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | User login |
| GET | `/api/auth/me` | ✅ | Get current user |
| GET | `/api/profile` | ✅ | Get user profile |
| PUT | `/api/profile` | ✅ | Update profile |
| POST | `/api/kundli/generate` | ✅ | Generate kundli |
| GET | `/api/kundli` | ✅ | Get user's kundli |
| POST | `/api/chat/message` | ✅ | Send chat message |
| GET | `/api/chat/history` | ✅ | Get chat history |
| DELETE | `/api/chat/:sessionId` | ✅ | Delete chat session |

---

## 🔓 Public Endpoints

### Health Check

Check if server is running.

**Endpoint:** `GET /health`

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### Register User

Register a new user account.

**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "mobile": "9876543210",
  "password": "password123",
  "dateOfBirth": "1990-01-15",
  "timeOfBirth": "10:30",
  "placeOfBirth": "New Delhi",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "gender": "Male"
}
```

**Validation Rules:**
- `name`: Required, max 50 characters
- `email` OR `mobile`: At least one required
- `password`: Required, min 6 characters
- `dateOfBirth`: Required, valid date
- `timeOfBirth`: Required, format HH:MM
- `placeOfBirth`: Required
- `gender`: Required, one of: Male, Female, Other

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "mobile": "9876543210",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "timeOfBirth": "10:30",
    "placeOfBirth": "New Delhi",
    "gender": "Male",
    "profileComplete": true
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "User already exists with this email or mobile number"
}
```

---

### Login User

Authenticate and get access token.

**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

OR

```json
{
  "mobile": "9876543210",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "timeOfBirth": "10:30",
    "placeOfBirth": "New Delhi",
    "gender": "Male",
    "profileComplete": true
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

## 🔒 Protected Endpoints

### Get Current User

Get currently logged-in user details.

**Endpoint:** `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "mobile": "9876543210",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "timeOfBirth": "10:30",
    "placeOfBirth": "New Delhi",
    "gender": "Male",
    "profileComplete": true
  }
}
```

---

### Get User Profile

Get detailed user profile.

**Endpoint:** `GET /api/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "profile": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "mobile": "9876543210",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "timeOfBirth": "10:30",
    "placeOfBirth": "New Delhi",
    "latitude": 28.6139,
    "longitude": 77.2090,
    "gender": "Male",
    "profileComplete": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Update User Profile

Update user profile information.

**Endpoint:** `PUT /api/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "placeOfBirth": "Mumbai"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "profile": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Updated",
    "placeOfBirth": "Mumbai",
    ...
  }
}
```

---

### Generate Kundli

Generate or regenerate user's birth chart.

**Endpoint:** `POST /api/kundli/generate`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Kundli generated successfully",
  "kundli": {
    "id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "kundliData": {
      "personalInfo": {
        "name": "John Doe",
        "dateOfBirth": "1990-01-15T00:00:00.000Z",
        "timeOfBirth": "10:30",
        "placeOfBirth": "New Delhi"
      },
      "planetaryPositions": {
        "Sun": {
          "sign": "Aries",
          "house": 1,
          "degree": "15°30'"
        },
        "Moon": {
          "sign": "Taurus",
          "house": 2,
          "degree": "22°45'"
        },
        ...
      },
      "houses": {
        "first": "Aries",
        "second": "Taurus",
        ...
      },
      "dashas": {
        "mahadasha": "Jupiter",
        "antardasha": "Saturn",
        "pratyantardasha": "Mercury",
        "remaining": "5 years 3 months"
      },
      "yogas": [
        "Gaja Kesari Yoga - Prosperity and wisdom",
        "Raja Yoga - Success in career"
      ],
      "summary": "Strong planetary positions indicate..."
    },
    "generatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Please complete your profile before generating kundli"
}
```

---

### Get User's Kundli

Retrieve user's existing kundli.

**Endpoint:** `GET /api/kundli`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "kundli": {
    "id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "kundliData": { ... },
    "generatedAt": "2024-01-15T10:30:00.000Z",
    "lastUpdated": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Kundli not found. Please generate your kundli first."
}
```

---

### Send Chat Message

Send a message and get AI response with voice.

**Endpoint:** `POST /api/chat/message`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "message": "When will I get married?",
  "sessionId": "1234567890"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Response generated successfully",
  "response": {
    "text": "Based on your birth chart, Jupiter is positioned favorably in your 7th house...",
    "voiceData": "base64_encoded_audio_data...",
    "timestamp": "2024-01-15T10:35:00.000Z"
  },
  "sessionId": "1234567890"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Please generate your kundli before starting a chat"
}
```

---

### Get Chat History

Retrieve chat history for a session or all sessions.

**Endpoint:** `GET /api/chat/history?sessionId=1234567890`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `sessionId` (optional): Specific session ID

**Success Response (200):**
```json
{
  "success": true,
  "chats": [
    {
      "sessionId": "1234567890",
      "messages": [
        {
          "role": "user",
          "content": "When will I get married?",
          "timestamp": "2024-01-15T10:35:00.000Z"
        },
        {
          "role": "assistant",
          "content": "Based on your birth chart...",
          "voiceData": "base64_encoded_audio...",
          "timestamp": "2024-01-15T10:35:05.000Z"
        }
      ],
      "createdAt": "2024-01-15T10:35:00.000Z",
      "updatedAt": "2024-01-15T10:35:05.000Z"
    }
  ]
}
```

---

### Delete Chat Session

Delete a specific chat session.

**Endpoint:** `DELETE /api/chat/:sessionId`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Chat session deleted successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Chat session not found"
}
```

---

## ❌ Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (only in development mode)"
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `404` - Not Found
- `500` - Internal Server Error

---

## 🔧 Rate Limiting

Default rate limits:
- Public endpoints: 100 requests per 15 minutes
- Authenticated endpoints: 200 requests per 15 minutes

When rate limit exceeded:
```json
{
  "success": false,
  "message": "Too many requests, please try again later"
}
```

---

## 📝 Testing with cURL

### Register:
```bash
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

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Profile (with token):
```bash
curl -X GET http://localhost:5000/api/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Generate Kundli:
```bash
curl -X POST http://localhost:5000/api/kundli/generate \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Send Chat Message:
```bash
curl -X POST http://localhost:5000/api/chat/message \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "When will I get married?",
    "sessionId": "test123"
  }'
```

---

## 🧪 Postman Collection

Import these endpoints into Postman:

1. Create new collection: "Astrology API"
2. Add environment variables:
   - `base_url`: http://localhost:5000
   - `token`: (will be set after login)
3. Import all endpoints from above

---

## 📚 Additional Notes

- All timestamps are in ISO 8601 format
- Voice data is returned in base64-encoded MP3 format
- Session IDs should be unique per chat session
- Kundli data structure may vary based on custom API response

---

**For support or questions, contact the development team.**

