#!/bin/bash
echo "========================================================"
echo " OpenLabs Ghana Foundation & SALDAN FOUNDATION Launch"
echo "========================================================"
echo ""

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

echo "Building standalone single-file dist/index.html..."
npm run build

echo ""
echo "========================================================"
echo " SUCCESS! Standalone bundle generated."
echo " Opening dist/index.html in your default browser..."
echo "========================================================"

if command -v open &> /dev/null; then
    open dist/index.html
    open http://localhost:3000
elif command -v xdg-open &> /dev/null; then
    xdg-open dist/index.html
    xdg-open http://localhost:3000
fi

npm run dev
