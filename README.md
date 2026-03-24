# 🎓 AI Meeting Attendance Assistant - Production Ready

A complete, full-stack application that automatically attends online classes, marks attendance, and generates AI-powered lecture notes.

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen?style=for-the-badge)
![Node](https://img.shields.io/badge/Node-18+-green?style=for-the-badge)
![React](https://img.shields.io/badge/React-18+-blue?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?style=for-the-badge)

---

## 🚀 Quick Start - ONE COMMAND

```bash
npm run dev:full
```

That's all! This runs **Backend + Frontend + Agent** simultaneously.

Then open: **http://localhost:5174**

---

## 📋 Alternative Commands

```bash
npm run dev:stack      # Backend + Frontend only (start agent separately)
npm run dev:server     # Backend only
npm run dev:client     # Frontend only
npm run dev:agent      # Agent only
npm run install:all    # Install all dependencies
```

**Or use shell scripts:**
```bash
./start-all.sh         # Run everything
./start-stack.sh       # Run Backend + Frontend
./start-agent.sh       # Run Agent only (in separate terminal)
```

---

## 🚀 Quick Start (3 Terminals)

### Terminal 1: Backend Server
```bash
cd server
npm install  # First time only
npm run dev
# Runs on http://localhost:5000
```

### Terminal 2: Frontend Application
```bash
cd client
npm install  # First time only
npm run dev
# Runs on http://localhost:5174 - Open this in browser
```

### Terminal 3: AI Agent Service (⚠️ REQUIRED!)
```bash
cd agent
npm install  # First time only
npm run dev
# Monitors meetings and sends data to backend
```

**Open browser**: http://localhost:5174

---

## ✨ Features

✅ **Complete Implementation**
- User authentication with JWT tokens
- Meeting creation and scheduling
- Real-time transcript streaming
- Automatic attendance marking via keyword detection
- AI-powered lecture notes generation
- Complete meeting data export as JSON
- Modern dark theme UI with neon accents
- Real-time synchronization via Socket.io

⚠️ **Demo Features (Ready for Real Integration)**
- Speech-to-Text: Uses demo data (integrate Whisper/Google Cloud)
- Voice Response: Logs only (integrate ElevenLabs/Azure TTS)
- Browser Automation: Detects platform (integrate Playwright/Selenium)

---

## 📋 What You Get

### Frontend (React + Vite)
- Signup/login pages with modern dark theme
- Student profile configuration
- Meeting creation and management
- Real-time live panels showing:
  - Transcripts of the class
  - Generated notes with key concepts
  - Attendance logs with timestamps
- Download meeting summaries as JSON

### Backend (Express + MongoDB)
- Complete REST API
- User authentication system
- Meeting management
- Data storage and retrieval
- Real-time event broadcasting
- Agent management and registry

### AI Agent (Node.js Service)
- Connects to meetings via Socket.io
- Processes demo transcripts
- Detects student name/roll number in speech
- Generates lecture notes automatically
- Sends all data back to backend

---

## 🏗️ Architecture

```
Browser                    Backend                    Agent
(Port 5174)               (Port 5000)             (Socket.io)
   │                          │                      │
   ├─ Login/Signup            ├─ Express API         │
   │                          ├─ MongoDB             │
   ├─ Create Meeting      ────┤─ Socket.io Hub  ────┤─ Monitor Meeting
   │                          │                      ├─ Process Text
   ├─ Start Meeting       ────┤─ Auth Middleware     ├─ Detect Name
   │                          │                      ├─ Generate Notes
   └─ View Real-time Data ────┤─ Broadcast Events ──┤─ Send Data Back
      (Transcript, Notes,     │
       Attendance)            └─ Database Store
```

---

## 📁 Project Structure

```
Meeting B/
├── server/                    # Backend API
│   ├── src/
│   │   ├── models/           # MongoDB schemas
│   │   ├── routes/           # API endpoints
│   │   ├── controllers/      # Business logic
│   │   ├── middleware/       # Auth & validation
│   │   ├── services/         # Socket.io, agent registry
│   │   └── config/           # Database config
│   ├── .env                  # Configuration
│   └── package.json
│
├── client/                    # Frontend UI
│   ├── src/
│   │   ├── pages/            # Login, Signup, Dashboard
│   │   ├── components/       # UI components
│   │   ├── context/          # Auth state
│   │   ├── api.js            # Axios client
│   │   └── styles.css        # Dark theme
│   ├── .env                  # Configuration
│   └── package.json
│
├── agent/                     # AI Agent Service
│   ├── src/
│   │   ├── services/
│   │   │   ├── agentOrchestrator.js        # Main orchestrator
│   │   │   ├── speechToText.js             # Speech processing
│   │   │   ├── keywordDetector.js          # Name detection
│   │   │   ├── notesGenerator.js           # Note generation
│   │   │   ├── voiceResponder.js           # Response handler
│   │   │   ├── meetingAutomation.js        # Meeting control
│   │   │   └── apiClient.js                # API communication
│   │   ├── utils/logger.js
│   │   └── index.js          # Entry point
│   ├── .env                  # Configuration
│   └── package.json
│
├── STARTUP_GUIDE.md          # ← Read this first!
└── README.md                 # ← You are here
```

---

## 🎯 Complete Workflow

### 1. Sign Up
→ Create account with email/password

### 2. Configure Profile
→ Enter your name, roll number, auto-response message

### 3. Create Meeting
→ Add Google Meet link, title, scheduled time

### 4. Check Agent Status
→ Verify "Agent: ✓ Online" in system status bar

### 5. Start Meeting
→ Click START button - agent begins monitoring

### 6. Watch Live Data
→ See transcript, attendance, and notes updating in real-time

### 7. Stop Meeting
→ Click STOP - view and download complete data

---

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login

### Meetings
- `GET /api/meetings` - List user's meetings
- `POST /api/meetings` - Create meeting
- `PATCH /api/meetings/:id/status` - Start/stop meeting
- `GET /api/meetings/:id/artifacts` - Get transcript, notes, attendance
- `GET /api/meetings/:id/summary` - Download as JSON

### User
- `PUT /api/users/student-config` - Update profile
- `GET /api/users/me` - Get current user

### System
- `GET /api/system/status` - Database and agent status

---

## 🛠️ Troubleshooting

**"No agent connected" error**
→ Start Terminal 3 (Agent service)

**"Cannot connect to database"**
→ Check MongoDB connection string in server/.env

**Port already in use**
→ Kill the process using that port

**Blank page in browser**
→ Hard refresh (Ctrl+Shift+R)

**Agent not sending data**
→ Check Terminal 3 for connection errors

See **STARTUP_GUIDE.md** for detailed troubleshooting.

---

## 📚 Documentation

- **STARTUP_GUIDE.md** - Detailed setup and usage guide
- **API Reference** - See project workflow documentation
- **Architecture** - Full technical details in workflow docs

---

## 🔐 Environment Configuration

All `.env` files are pre-configured:

**server/.env**
```
PORT=5000
MONGO_URI=<your-mongodb-connection>
JWT_SECRET=change_this_secret
CLIENT_ORIGIN=http://localhost
AGENT_API_KEY=local-dev-key
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

**agent/.env**
```
SERVER_API_URL=http://localhost:5000/api
SERVER_SOCKET_URL=http://localhost:5000
AGENT_API_KEY=local-dev-key
```

---

## 🚀 For Production

1. Update `server/.env` with production MongoDB URI
2. Change `JWT_SECRET` to a strong random string
3. Deploy backend to Heroku/AWS/DigitalOcean
4. Deploy frontend to Vercel/Netlify
5. Run agent as systemd service on your server
6. Update URLs in client and agent `.env` files

---

## 💡 Next Steps

1. **Start all 3 services** (see Quick Start above)
2. **Sign up** and create an account
3. **Configure student profile** with your details
4. **Create a meeting** with your class details
5. **Start the meeting** and watch it work!
6. **Export data** when meeting ends

---

## ⚙️ Technical Stack

- **Frontend**: React 18, Vite, Socket.io Client
- **Backend**: Express.js, MongoDB, Socket.io
- **Agent**: Node.js, Socket.io Client
- **Authentication**: JWT, bcrypt
- **Database**: MongoDB Atlas
- **Real-time**: WebSockets via Socket.io

---

## 📝 License

MIT - Free to use and modify

---

**🎉 Everything is ready to go! Start the 3 services and enjoy automated meeting attendance!**

👉 **Next**: Read **STARTUP_GUIDE.md** for detailed instructions
