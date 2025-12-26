#!/bin/bash

# Web Security Workshop - Start Script
# This script starts both the main app and attacker site simultaneously

echo "🔐 Web Security Workshop - Starting Services..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Docker is available
if command -v docker &> /dev/null && command -v docker-compose &> /dev/null; then
    echo -e "${BLUE}Docker detected. Would you like to use Docker? (recommended)${NC}"
    echo "1) Yes - Use Docker (easier setup)"
    echo "2) No - Run locally with npm"
    read -p "Enter choice (1 or 2): " choice
    
    if [ "$choice" = "1" ]; then
        echo ""
        echo -e "${GREEN}Starting with Docker...${NC}"
        echo ""
        
        # Ask for production or development
        echo "Choose mode:"
        echo "1) Development (with hot-reload)"
        echo "2) Production (optimized build)"
        read -p "Enter choice (1 or 2): " mode
        
        if [ "$mode" = "1" ]; then
            echo ""
            echo -e "${YELLOW}Starting in DEVELOPMENT mode...${NC}"
            docker-compose -f docker-compose.dev.yml up --build
        else
            echo ""
            echo -e "${YELLOW}Starting in PRODUCTION mode...${NC}"
            docker-compose up --build
        fi
        
        exit 0
    fi
fi

# Run locally without Docker
echo ""
echo -e "${GREEN}Starting locally without Docker...${NC}"
echo ""

# Check if node_modules exists in main app
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing main app dependencies...${NC}"
    npm install
fi

# Check if node_modules exists in attacker site
if [ ! -d "attacker-site/node_modules" ]; then
    echo -e "${YELLOW}Installing attacker site dependencies...${NC}"
    cd attacker-site
    npm install
    cd ..
fi

echo ""
echo -e "${GREEN}Starting services...${NC}"
echo ""
echo -e "${BLUE}Main App:${NC} http://localhost:3000"
echo -e "${BLUE}Attacker Site:${NC} http://localhost:3002"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop all services${NC}"
echo ""

# Start both services in background
npm run dev &
MAIN_PID=$!

cd attacker-site
npm run dev &
ATTACKER_PID=$!
cd ..

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}Stopping services...${NC}"
    kill $MAIN_PID 2>/dev/null
    kill $ATTACKER_PID 2>/dev/null
    echo -e "${GREEN}Services stopped.${NC}"
    exit 0
}

# Trap Ctrl+C and call cleanup
trap cleanup INT

# Wait for both processes
wait
