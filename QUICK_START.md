# ⚡ ONE COMMAND STARTUP GUIDE

Your project now supports running everything from **ONE TERMINAL** using npm scripts!

---

## 🚀 OPTION 1: One Command - Run Everything (Recommended)

Open **ONE terminal** at the project root and run:

```bash
npm run dev:full
```

This starts:
- ✅ Backend (Port 5000)
- ✅ Frontend (Port 5174/5175)
- ✅ Agent (via Socket.io)

Then open: **http://localhost:5174** in your browser

---

## 🚀 OPTION 2: One Command - Backend + Frontend (No Agent)

```bash
npm run dev:stack
```

This starts:
- ✅ Backend (Port 5000)
- ✅ Frontend (Port 5174/5175)
- ❌ Agent NOT running

Then in **another terminal** run:
```bash
npm run dev:agent
```

---

## 🚀 OPTION 3: Individual Commands (Original Way)

Start each in a separate terminal:

```bash
# Terminal 1
npm run dev:server

# Terminal 2
npm run dev:client

# Terminal 3
npm run dev:agent
```

---

## 🚀 OPTION 4: Shell Scripts (Easy Click-to-Run)

### Run Everything at Once:
```bash
./start-all.sh
```

### Run Backend + Frontend Only:
```bash
./start-stack.sh
```

### Run Agent Only (in another terminal):
```bash
./start-agent.sh
```

---

## 📋 All Available Commands

| Command | What it does |
|---------|------------|
| `npm run dev:full` | Runs all 3 services (Backend, Frontend, Agent) |
| `npm run dev:stack` | Runs Backend + Frontend only |
| `npm run dev:server` | Runs Backend only |
| `npm run dev:client` | Runs Frontend only |
| `npm run dev:agent` | Runs Agent only |
| `npm run install:all` | Reinstall all dependencies |
| `npm run build` | Build frontend for production |

---

## ✅ Quick Checklist

After running `npm run dev:full`:

- [ ] See "✔ Server listening on http://localhost:5000"
- [ ] See "✔ Local: http://localhost:5174"
- [ ] Open http://localhost:5174 in browser
- [ ] See system status shows "Agent: ✓ 1 online"
- [ ] Try creating a meeting and starting it

---

## 🎯 Recommended: Use `npm run dev:full`

This is the simplest method:

```bash
# From project root directory
npm run dev:full
```

Everything starts automatically in one terminal! ✨

---

## 💡 Tips

1. **First time?** Run `npm run install:all` first to ensure all dependencies are installed
2. **Port issues?** Kill existing processes: `lsof -i :5000` and `kill -9 <PID>`
3. **Want logs?** Watch terminal output - it shows everything happening
4. **Need to stop?** Press `Ctrl+C` to stop all services

---

**You're all set! Use `npm run dev:full` to get started.** 🚀
