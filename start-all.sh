#!/bin/bash

# 🚀 AI Meeting Attendance Assistant - One Command Startup
# This script runs everything needed to start the application

set -e

echo "🎓 AI Meeting Attendance Assistant"
echo "=================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js found"
echo ""

# Check directory
if [ ! -d "server" ] || [ ! -d "client" ] || [ ! -d "agent" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    echo "   (where server/, client/, and agent/ folders exist)"
    exit 1
fi

echo "📦 Installing dependencies (first time only)..."
npm install --prefix server > /dev/null 2>&1 &
npm install --prefix client > /dev/null 2>&1 &
npm install --prefix agent > /dev/null 2>&1 &
wait
echo "✅ Dependencies installed"
echo ""

echo "🚀 Starting all services..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📌 Your application will be available at:"
echo "   http://localhost:5174 (or 5175)"
echo ""
echo "🔵 Backend:  http://localhost:5000"
echo "🎨 Frontend: http://localhost:5174"
echo "⚙️  Agent:    Socket.io connected"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Run all three services concurrently
exec npm run dev:full
