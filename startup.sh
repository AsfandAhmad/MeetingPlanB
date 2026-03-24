#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}AI Meeting Attendance Assistant STARTUP${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Check if node is installed
if ! command -v node &> /dev/null
then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found${NC}"
echo ""

# Function to check if directory exists
check_dir() {
    if [ ! -d "$1" ]; then
        echo -e "${RED}❌ Directory not found: $1${NC}"
        exit 1
    fi
}

# Check all directories
echo -e "${YELLOW}Checking project structure...${NC}"
check_dir "/home/asfandahmed/Desktop/Meeting B/server"
check_dir "/home/asfandahmed/Desktop/Meeting B/client"
check_dir "/home/asfandahmed/Desktop/Meeting B/agent"
echo -e "${GREEN}✓ All directories found${NC}"
echo ""

# Print instructions
echo -e "${BLUE}========================================${NC}"
echo -e "${YELLOW}📌 IMPORTANT: Open 3 SEPARATE TERMINALS${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

echo -e "${BLUE}TERMINAL 1 - Backend Server${NC}"
echo -e "${YELLOW}Copy and paste this command:${NC}"
echo ""
echo -e "cd \"/home/asfandahmed/Desktop/Meeting B/server\" && npm install && npm run dev"
echo ""
echo -e "${BLUE}TERMINAL 2 - Frontend Application${NC}"
echo -e "${YELLOW}Copy and paste this command:${NC}"
echo ""
echo -e "cd \"/home/asfandahmed/Desktop/Meeting B/client\" && npm install && npm run dev"
echo ""
echo -e "${BLUE}TERMINAL 3 - AI Agent Service${NC}"
echo -e "${YELLOW}Copy and paste this command:${NC}"
echo ""
echo -e "cd \"/home/asfandahmed/Desktop/Meeting B/agent\" && npm install && npm run dev"
echo ""

echo -e "${YELLOW}⏳ After all 3 terminals are running...${NC}"
echo -e "${GREEN}→ Open your browser to: http://localhost:5174${NC}"
echo ""
echo -e "${BLUE}Wait for this output in each terminal:${NC}"
echo -e "${GREEN}  Terminal 1: 'Server listening on http://localhost:5000'${NC}"
echo -e "${GREEN}  Terminal 2: 'Local: http://localhost:5174'${NC}"
echo -e "${GREEN}  Terminal 3: '[AGENT][INFO] Connected to server socket'${NC}"
echo ""

read -p "Press Enter to continue..."
