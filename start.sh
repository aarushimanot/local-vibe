#!/bin/bash

# LocalVibe - Start Script
# Starts backend and frontend servers in separate Terminal tabs

export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

echo ""
echo "🚀 LocalVibe Startup Script"
echo "================================"

# Check MongoDB
if pgrep -x mongod > /dev/null; then
  echo "✅ MongoDB is already running."
else
  echo "⚠️  Starting MongoDB..."
  mongod --fork --logpath /tmp/mongod.log --dbpath /opt/homebrew/var/mongodb 2>/dev/null || \
    /opt/homebrew/bin/mongod --fork --logpath /tmp/mongod.log --dbpath /opt/homebrew/var/mongodb 2>/dev/null || \
    echo "❌ Could not start MongoDB automatically. Run: mongod manually"
fi

echo ""
echo "📦 Starting Backend (port 5000)..."
osascript -e 'tell application "Terminal" to do script "cd /Users/abhishek/Downloads/localvibe-main/localvibe/backend && export PATH=\"/opt/homebrew/bin:/usr/local/bin:$PATH\" && npm run dev"'

sleep 2

echo "🌐 Starting Frontend (port 3000)..."
osascript -e 'tell application "Terminal" to do script "cd /Users/abhishek/Downloads/localvibe-main/localvibe/frontend && export PATH=\"/opt/homebrew/bin:/usr/local/bin:$PATH\" && npm run dev"'

echo ""
echo "================================"
echo "✅ Servers starting in new Terminal tabs."
echo "   Backend:  http://localhost:5000"
echo "   Frontend: http://localhost:3000"
echo ""
