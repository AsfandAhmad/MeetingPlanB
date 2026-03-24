# 🚀 AI Meeting Attendance Assistant - COMPLETE STARTUP GUIDE

## ⚡ EASIEST WAY: One Command (Run ALL Services)

Open **ONE terminal** in the project root and run:

```bash
npm run dev:full
```

**That's it!** Everything starts automatically:
- ✅ Backend (http://localhost:5000)
- ✅ Frontend (http://localhost:5174)
- ✅ Agent (via Socket.io)

Then open: **http://localhost:5174** in your browser

---

## 📋 Available NPM Commands

```bash
npm run dev:full      # Run all 3 (Backend + Frontend + Agent)
npm run dev:stack     # Run Backend + Frontend only
npm run dev:server    # Run Backend only
npm run dev:client    # Run Frontend only
npm run dev:agent     # Run Agent only
npm run install:all   # Install all dependencies
```

---

## 🚀 OR: Traditional Way (3 Terminals)

---

## **Terminal 1: Start Backend Server**

```bash
cd "/home/asfandahmed/Desktop/Meeting B/server"
npm install  # Only needed first time
npm run dev
```

✅ **Expected Output:**
```
Connected to MongoDB at: mongodb+srv://...
Socket.io server running...
Server listening on http://localhost:5000
```

---

## **Terminal 2: Start Frontend Application**

```bash
cd "/home/asfandahmed/Desktop/Meeting B/client"
npm install  # Only needed first time
npm run dev
```

✅ **Expected Output:**
```
  ➜  Local:   http://localhost:5174/
  ➜  press h to show help
```

Open your browser and go to: **http://localhost:5174**

---

## **Terminal 3: Start AI Agent Service** ⚠️ **IMPORTANT!**

```bash
cd "/home/asfandahmed/Desktop/Meeting B/agent"
npm install  # Only needed first time
npm run dev
```

✅ **Expected Output:**
```
[AGENT][INFO] Connected to server socket ...
[AGENT][INFO] Agent service started
```

**Without this terminal, the agent won't work!**

---

## Complete Workflow Example

### Step 1: Sign Up (in browser)
Go to http://localhost:5174/signup
- **Name**: Your Name
- **Email**: test@example.com
- **Password**: password123

### Step 2: Configure Student Profile
- **Full Name**: Your Name
- **Roll Number**: CS2105
- **Auto-response Message**: "Yes sir, present"
- Click "Save Configuration"

### Step 3: Check System Status
Look at the **System Status Bar** - you should see:
- 🟢 **Database**: Connected ✓
- 🟢 **Agent**: 1 online ✓ (if Terminal 3 is running)

### Step 4: Create a Meeting
In the **"New Meeting"** form:
- **Title**: Computer Architecture Class
- **Link**: https://meet.google.com/abc-xyz-def
- **Time**: Pick any future time
- Click "Schedule Meeting"

### Step 5: Start Meeting
- Find the meeting in the "Meetings" list
- Click **"START"** button
- Watch in Terminal 3 for agent logs:
  ```
  [AGENT][INFO] Agent session started
  ```

### Step 6: Watch Live Data
You'll see 3 panels updating in real-time:
- **📋 Transcript**: Speech being transcribed
- **✅ Attendance**: Your attendance marked when name is called
- **📝 Notes**: AI-generated notes with concepts

Example output:
```
Teacher: Computer Architecture teaches about processors...
Teacher: John Doe, are you present?
System: Attendance marked ✓

Generated Notes:
- Key Concepts: processors, architecture, memory
- Exam Topics: CPU design, instruction sets
```

### Step 7: Stop Meeting
- Click **"STOP"** button
- View all data and download summary

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| **"No agent connected"** error | Terminal 3 (Agent) is not running. Start it in a new terminal |
| **"Failed to connect to database"** | Check MongoDB URI in `server/.env`. Ensure Atlas cluster is active |
| **"CORS error"** | All three services might not be running. Check all terminals |
| **Blank white screen** | Refresh browser (Ctrl+R or Cmd+R) |
| **Port already in use** | Kill process using the port: `lsof -i :5000` and `kill -9 <PID>` |
| **Agent not responding** | Check Terminal 3 logs. Ensure `SERVER_SOCKET_URL` in `agent/.env` is correct |

---

## 📊 What Each Service Does

**Backend (Terminal 1 - Port 5000)**
- Manages user accounts and authentication
- Stores meetings, transcripts, notes, attendance
- Provides REST API endpoints
- Broadcasts real-time updates via Socket.io

**Frontend (Terminal 2 - Port 5174)**
- User interface for signup/login
- Dashboard to manage meetings
- Real-time display of transcripts, notes, attendance
- Download meeting summaries

**Agent (Terminal 3)**
- Monitors meetings when they start
- Simulates speech-to-text (currently demo data)
- Detects attendance keywords
- Generates lecture notes
- Sends all data to backend via API

---

## ✅ Verification Checklist

Before reporting issues, verify:

- [ ] All 3 terminals are running without errors
- [ ] Browser shows "Agent: ✓ 1 online" in system status
- [ ] Can create a meeting
- [ ] Can start a meeting (no "agent not available" error)
- [ ] See transcript/notes/attendance updating in real-time
- [ ] Can download meeting summary as JSON

---

## 🔌 Environment Configuration

All configurations are pre-set. If you need to change them:

**Backend** (`server/.env`):
```env
PORT=5000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=change_this_secret
CLIENT_ORIGIN=http://localhost
AGENT_API_KEY=local-dev-key
```

**Frontend** (`client/.env`):
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

**Agent** (`agent/.env`):
```env
SERVER_API_URL=http://localhost:5000/api
SERVER_SOCKET_URL=http://localhost:5000
AGENT_API_KEY=local-dev-key
```

---

## 📝 Features Working in this Version

✅ **Complete:**
- User authentication (signup/login)
- Meeting creation and scheduling
- Real-time transcript streaming
- Attendance marking by keyword detection
- AI-generated lecture notes
- Export meeting summaries
- System status monitoring
- Live data synchronization via Socket.io

⚠️ **Mocked (Demo Features):**
- Speech-to-Text: Uses pre-defined demo transcripts
- Voice Response: Logs responses, doesn't actually speak
- Browser Automation: Detects platform, doesn't open actual meeting

---

## 🎯 Next Steps for Production

To make this production-ready:

1. **Replace Speech-to-Text**: Integrate Whisper API or Google Cloud Speech-to-Text
2. **Replace Voice Response**: Integrate ElevenLabs TTS or Azure Speech Services
3. **Replace Browser Automation**: Use Playwright/Selenium to actually join meetings
4. **Add Database Backups**: Set up MongoDB Atlas backups
5. **Deploy to Cloud**: AWS, Heroku, or DigitalOcean
6. **Add Error Monitoring**: Integrate Sentry or LogRocket
7. **Add User Analytics**: Track feature usage

---

## 💬 Need Help?

Check these files for more details:
- `/tmp/project_workflow.md` - Complete technical workflow documentation
- Each service has logs in Terminal output

**Everything is ready to go! Just start all 3 terminals and enjoy!** 🚀
