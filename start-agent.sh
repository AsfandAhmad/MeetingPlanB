#!/bin/bash

# ⚙️  Start Agent Only
# Use this after Backend + Frontend are already running
# Run this in a separate terminal

set -e

if [ ! -d "agent" ]; then
    echo "❌ Error: Please run from project root directory"
    exit 1
fi

echo "📦 Installing agent dependencies..."
npm install --prefix agent > /dev/null 2>&1
echo "✅ Dependencies installed"
echo ""

echo "⚙️  Starting AI Agent Service..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📌 Agent will connect to:"
echo "   Backend: http://localhost:5000"
echo ""
echo "✅ Status: Agent connecting..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

exec npm run dev:agent
