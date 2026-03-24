# ⚡ REAL AGENT - QUICK START (1 PAGE)

## 👉 DO THIS NOW (3 STEPS)

### Step 1: Edit One File
**File:** `agent/src/index.js` (line 3)

Change:
```javascript
import { AgentOrchestrator } from "./services/agentOrchestrator.js";
```

To:
```javascript
import { RealAgentOrchestrator as AgentOrchestrator } from "./services/realAgentOrchestrator.js";
```

**That's it!**

### Step 2: Install Browser
```bash
cd agent
npm install
npm run install:browser
```

### Step 3: Start App
```bash
npm run dev:full
```

---

## 🎯 WHAT HAPPENS NOW

1. Start the app ↑
2. Sign up in browser (localhost:5174)
3. Create meeting with **real Google Meet link** (https://meet.google.com/...)
4. Click "START"

**Watch:**
- ✅ Browser window opens
- ✅ Agent joins Google Meet automatically
- ✅ When someone says your name
- ✅ Agent responds in natural voice
- ✅ Attendance logged automatically

---

## 🎤 HOW VOICE WORKS

**Currently uses:** Free Google Translate TTS
- No API key needed
- Sounds like natural speech
- Works everywhere

**Optionally add:** ElevenLabs (better voice)
- Get free key from https://elevenlabs.io
- Add to `agent/.env`: `ELEVENLABS_API_KEY=your-key`
- Restart bot - done!

---

## 📋 WHAT'S NEW

| Feature | Works | How |
|---------|-------|-----|
| Opens Google Meet | ✅ | Playwright browser automation |
| Joins meeting | ✅ | Auto-clicks join button |
| Listens to class | ✅ | Uses demo transcript (can upgrade) |
| Detects your name | ✅ | Keyword matching |
| Speaks response | ✅ | Free Google TTS or ElevenLabs |
| Logs attendance | ✅ | Backend API |
| Dashboard shows data | ✅ | Real-time sync |

---

## 🆓 FREE vs PAID FEATURES

### FREE (No API Keys)
✅ Actually joins Google Meet
✅ Speaks responses automatically
✅ Marks attendance
⚠️  Speech detection uses demo data

### OPTIONAL UPGRADES
💎 Better Voice = Add ElevenLabs key
🎙️ Real Speech = Add Google Cloud credentials
(See REAL_AGENT_SETUP.md for details)

---

## 🧪 TEST IT

```bash
# 1. Start (after editing one line above)
npm run dev:full

# 2. Sign up at http://localhost:5174

# 3. Create meeting with Google Meet link
#    Example: https://meet.google.com/abc-def-ghi

# 4. Click START

# 5. Watch browser open and join!
```

---

## 📱 DEMO: WHAT YOU'LL SEE

```
CLASSROOM:
  Teacher: "John Doe, are you here?"

AGENT AUTOMATICALLY:
  → Opens browser
  → Joins meeting
  → Detects "John Doe"
  → Unmutes microphone
  → Speaks: "Yes, I am present"
  → Mutes microphone
  → Logs attendance
  → Updates dashboard

DASHBOARD:
  ✅ Transcript: "john doe, are you here?"
  ✅ Attendance: "Present - 10:05 AM"
  ✅ Notes: Auto-generated
```

---

## 🚫 IF IT DOESN'T WORK

### Missing Playwright?
```bash
npm run install:browser
```

### Playwright won't start?
- Windows: Make sure antivirus allows it
- Check browser window opens (Headless=false in .env)

### No voice?
- Speaker connected?
- Internet working?
- Try with Firefox instead

### Speech not detecting?
That's OK! Demo data is used.
Add Google Cloud key to use real speech.

---

## 📌 FILES YOU CREATED

```
agent/src/services/
├── realMeetingAutomation.js    ← Joins Google Meet
├── realSpeechToText.js         ← Listens to audio
├── realVoiceResponder.js       ← Speaks responses
└── realAgentOrchestrator.js    ← Coordinates everything
```

---

## 📚 MORE INFO

- **ENABLE_REAL_AGENT.md** ← Step by step guide
- **REAL_AGENT_SETUP.md** ← All configuration options
- **REAL_AGENT_COMPLETE.md** ← Technical details

---

## 🎉 YOU'RE SET!

Just edit one line and run it. Bot will actually join your meetings and speak!

**Next:** Read ENABLE_REAL_AGENT.md for detailed walkthrough

**Questions:** See REAL_AGENT_SETUP.md for all options
