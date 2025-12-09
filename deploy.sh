#!/bin/bash

# 🚀 Script Deploy DFA Nasi Ayam Simulator

echo "🔍 Checking Git status..."
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: DFA Nasi Ayam Simulator"
    echo "✅ Git initialized!"
else
    echo "✅ Git already initialized"
fi

echo ""
echo "📝 Next steps:"
echo "1. Create GitHub repository: https://github.com/new"
echo "2. Run these commands:"
echo ""
echo "   git remote add origin https://github.com/[YOUR-USERNAME]/dfa-nasi-ayam-simulator.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Deploy to Vercel:"
echo "   - Visit: https://vercel.com"
echo "   - Login with GitHub"
echo "   - Import your repository"
echo "   - Click Deploy"
echo ""
echo "✨ Done! Your app will be live in 2-3 minutes!"
