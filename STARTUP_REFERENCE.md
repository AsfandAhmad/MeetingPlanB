# 🎯 COMPLETE STARTUP REFERENCE

Your project now supports **multiple ways** to start everything. Choose the one that works best for you!

---

## 📊 Startup Options Comparison

| Option | Command | How Many Terminals | Best For |
|--------|---------|-------------------|----------|
| **1. One Command** | `npm run dev:full` | 1 | ⭐ **Easiest** |
| **2. Shell Script** | `./start-all.sh` | 1 | Easy (click-to-run) |
| **3. Two Parts** | `npm run dev:stack` + `npm run dev:agent` | 2 | Testing agent separately |
| **4. Three Parts** | 3 separate `npm run` commands | 3 | Most control |

---

## 🚀 Option 1: ONE COMMAND (Recommended ✨)

The **simplest way** - everything in one terminal!

```bash
# From project root directory
npm run dev:full
```

**Output:**
```
[0] [Server] Server listening on http://localhost:5000 ✓
[1] [Client] Local: http://localhost:5174 ✓
[2] [Agent] Connected to server socket ✓
```

Then open browser: **http://localhost:5174**

**Pros:**
- ✅ One command
- ✅ One terminal
- ✅ All services together

**Cons:**
- Can't easily restart individual services
- All output in one terminal (might be noisy)

---

## 🚀 Option 2: SHELL SCRIPTS (Easy Click-to-Run)

Run shell scripts from project root:

### Start Everything:
```bash
./start-all.sh
```

### Start Backend + Frontend Only:
```bash
./start-stack.sh
```

### Start Agent Only (in another terminal):
```bash
./start-agent.sh
```

**Pros:**
- ✅ One click
- ✅ Organized output
- ✅ Easy to remember

**Cons:**
- Need to make scripts executable (already done!)

---

## 🚀 Option 3: TWO COMMANDS (Good Control)

Start Backend + Frontend together, then Agent separately:

### Terminal 1:
```bash
npm run dev:stack
```

### Terminal 2:
```bash
npm run dev:agent
```

**Pros:**
- ✅ Can restart Agent independently
- ✅ Separate terminal for Agent logs
- ✅ Easy to debug

**Cons:**
- Need 2 terminals

---

## 🚀 Option 4: THREE COMMANDS (Maximum Control)

Start each service separately with full control:

### Terminal 1 - Backend:
```bash
npm run dev:server
```

### Terminal 2 - Frontend:
```bash
npm run dev:client
```

### Terminal 3 - Agent:
```bash
npm run dev:agent
```

**Pros:**
- ✅ Restart each independently
- ✅ See each service's logs clearly
- ✅ Maximum flexibility

**Cons:**
- Need 3 terminals
- More to manage

---

## 📋 All Available Commands

```bash
# Multi-Service Commands
npm run dev:full       # All 3 services together
npm run dev:stack      # Backend + Frontend only
npm run dev:demo       # Development demo mode

# Single Service Commands
npm run dev:server     # Backend only
npm run dev:client     # Frontend only
npm run dev:agent      # Agent only

# Setup Commands
npm run install:all    # Install all dependencies
npm run build          # Build frontend for production
```

---

## ✅ Verification Checklist

**After starting, verify everything works:**

- [ ] Backend shows "Server listening on http://localhost:5000"
- [ ] Frontend shows "Local: http://localhost:5174"
- [ ] Agent shows "[AGENT][INFO] Connected to server socket"
- [ ] Browser opens: http://localhost:5174
- [ ] System status: "Database: ✓ Connected"
- [ ] System status: "Agent: ✓ 1 online"

---

## 🎯 My Recommendation

**Use`npm run dev:full`** ← This is the easiest!

```bash
npm run dev:full
```

Everything starts automatically. Open your browser to http://localhost:5174 and you're done!

---

## 🛠️ Troubleshooting by Startup Method

### Using `npm run dev:full`?
- **Can't see logs?** Press Ctrl+C and try again, logs should appear
- **Services not starting?** Make sure dependencies are installed: `npm run install:all`
- **Port in use?** Kill process: `lsof -i :5000 && kill -9 <PID>`

### Using shell scripts?
- **Scripts not running?** Make them executable: `chmod +x start-all.sh`
- **Permission denied?** Same issue as above
- **Dependencies missing?** Run: `npm run install:all` first

### Using separate terminals?
- **One service won't start?** Check if dependencies are installed in that folder
- **Services can't connect?** Check .env files for correct URLs/ports
- **CORS errors?** Make sure backend is running before frontend

---

## 🔧 If Something Doesn't Work

1. **Stop everything**: Press Ctrl+C in all terminals
2. **Clear dependencies**:
   ```bash
   rm -rf server/node_modules client/node_modules agent/node_modules
   npm run install:all
   ```
3. **Kill stuck processes**:
   ```bash
   lsof -i :5000
   lsof -i :5173
   lsof -i :5174
   kill -9 <PID>
   ```
4. **Try again**: `npm run dev:full`

---

## 💡 Pro Tips

1. **First install?** Run `npm run install:all` to be safe
2. **Want to see Agent logs separately?** Use Option 3 (npm run dev:stack + npm run dev:agent)
3. **Testing specific service?** Use individual commands (Option 4)
4. **Production ready?** Use Option 1 (simplest and most stable)

---

## 📖 For More Help

- **QUICK_START.md** - Ultra-simple getting started guide
- **STARTUP_GUIDE.md** - Detailed step-by-step guide
- **README.md** - Full project documentation

---

**Pick your favorite method and get started!** 🚀
