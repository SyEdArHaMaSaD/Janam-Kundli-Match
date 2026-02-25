# Astrology App Backend

Node.js + Express backend for AI-driven Astrology Consultation App.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the backend directory by copying from `ENV_TEMPLATE.txt`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=30d
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4
ELEVENLABS_API_KEY=your_elevenlabs_api_key
ELEVENLABS_VOICE_ID=21m00Tcm4TlvDq8ikWAM
KUNDLI_API_URL=your_kundli_api_url
KUNDLI_API_KEY=your_kundli_api_key
ALLOWED_ORIGINS=http://localhost:19006,http://localhost:8081
```

### 3. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (Protected)

### Profile
- `GET /api/profile` - Get user profile (Protected)
- `PUT /api/profile` - Update profile (Protected)

### Kundli
- `POST /api/kundli/generate` - Generate kundli (Protected)
- `GET /api/kundli` - Get user's kundli (Protected)

### Chat
- `POST /api/chat/message` - Send message and get AI response (Protected)
- `GET /api/chat/history` - Get chat history (Protected)
- `DELETE /api/chat/:sessionId` - Delete chat session (Protected)

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── profileController.js # Profile management
│   │   ├── kundliController.js  # Kundli generation
│   │   └── chatController.js    # Chat & AI integration
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Kundli.js           # Kundli schema
│   │   └── Chat.js             # Chat schema
│   ├── routes/
│   │   ├── authRoutes.js       # Auth routes
│   │   ├── profileRoutes.js    # Profile routes
│   │   ├── kundliRoutes.js     # Kundli routes
│   │   └── chatRoutes.js       # Chat routes
│   ├── middleware/
│   │   ├── auth.js             # JWT authentication
│   │   ├── errorHandler.js     # Error handling
│   │   └── validator.js        # Input validation
│   └── services/
│       ├── kundliService.js    # Kundli API integration
│       ├── openaiService.js    # OpenAI integration
│       └── elevenlabsService.js # ElevenLabs integration
├── .gitignore
├── ENV_TEMPLATE.txt
├── package.json
├── server.js                    # Entry point
└── README.md
```

## Technologies Used

- **Express.js** - Web framework
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **axios** - HTTP client
- **helmet** - Security headers
- **cors** - CORS handling
- **morgan** - Request logging

## Testing the API

You can test the API using tools like Postman or curl.

### Example: Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "dateOfBirth": "1990-01-15",
    "timeOfBirth": "10:30",
    "placeOfBirth": "New Delhi",
    "gender": "Male"
  }'
```

### Example: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Example: Send Chat Message (with token)
```bash
curl -X POST http://localhost:5000/api/chat/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "message": "When will I get married?",
    "sessionId": "session123"
  }'
```

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Input validation
- CORS configuration
- Helmet security headers
- Environment variable protection

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (only in development)"
}
```

## Notes

- The Kundli API integration includes mock data for demo purposes
- OpenAI and ElevenLabs integrations require valid API keys
- MongoDB Atlas is recommended for cloud database
- Ensure proper CORS configuration for frontend access

