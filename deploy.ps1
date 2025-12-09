# 🚀 Script Deploy DFA Nasi Ayam Simulator (Windows)

Write-Host "🔍 Checking Git status..." -ForegroundColor Cyan

if (-not (Test-Path .git)) {
    Write-Host "📦 Initializing Git repository..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "Initial commit: DFA Nasi Ayam Simulator"
    Write-Host "✅ Git initialized!" -ForegroundColor Green
} else {
    Write-Host "✅ Git already initialized" -ForegroundColor Green
}

Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "1. Create GitHub repository: https://github.com/new" -ForegroundColor White
Write-Host "2. Run these commands:" -ForegroundColor White
Write-Host ""
Write-Host "   git remote add origin https://github.com/[YOUR-USERNAME]/dfa-nasi-ayam-simulator.git" -ForegroundColor Yellow
Write-Host "   git branch -M main" -ForegroundColor Yellow
Write-Host "   git push -u origin main" -ForegroundColor Yellow
Write-Host ""
Write-Host "3. Deploy to Vercel:" -ForegroundColor White
Write-Host "   - Visit: https://vercel.com" -ForegroundColor White
Write-Host "   - Login with GitHub" -ForegroundColor White
Write-Host "   - Import your repository" -ForegroundColor White
Write-Host "   - Click Deploy" -ForegroundColor White
Write-Host ""
Write-Host "✨ Done! Your app will be live in 2-3 minutes!" -ForegroundColor Green
