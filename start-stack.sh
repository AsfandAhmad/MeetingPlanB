#!/bin/bash

# 🚀 Start Backend + Frontend Only (without Agent)
# Use this if you're not testing Agent functionality yet

set -e

if [ ! -d "server" ] || [ ! -d "client" ]; then
    echo "❌ Error: Please run from project root directory"
    exit 1
fi

echo "📦 Installing dependencies..."
npm install --prefix server > /dev/null 2>&1 &
npm install --prefix client > /dev/null 2>&1 &
wait
echo "✅ Dependencies installed"
echo ""

echo "🚀 Starting Backend + Frontend..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📌 Your application will be available at:"
echo "   http://localhost:5174 (or 5175)"
echo ""
echo "🔵 Backend:  http://localhost:5000"
echo "🎨 Frontend: http://localhost:5174"
echo ""
echo "⚠️  NOTE: Agent is NOT running"
echo "   Start the agent in another terminal with: npm run dev:agent"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

exec npm run dev:stack
