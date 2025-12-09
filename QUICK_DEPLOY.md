# ⚡ Quick Deploy Guide

## 🎯 Cara Tercepat Deploy ke Vercel (5 Menit)

### Step 1: Persiapkan Git (Jalankan di terminal)
```bash
# Windows PowerShell
.\deploy.ps1

# Atau manual:
git init
git add .
git commit -m "Initial commit: DFA Nasi Ayam Simulator"
```

### Step 2: Push ke GitHub

**A. Buat Repository Baru:**
1. Buka: https://github.com/new
2. Repository name: `dfa-nasi-ayam-simulator`
3. Pilih: Public
4. **JANGAN** centang "Add README" (sudah ada)
5. Klik "Create repository"

**B. Push Code:**
```bash
# Ganti [USERNAME] dengan username GitHub Anda
git remote add origin https://github.com/[USERNAME]/dfa-nasi-ayam-simulator.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy ke Vercel

**Opsi 1: Via Dashboard (Recommended)**
1. Buka: https://vercel.com
2. Klik "Sign Up" atau "Login" dengan GitHub
3. Authorize Vercel untuk akses GitHub
4. Klik "Add New Project"
5. Pilih repository `dfa-nasi-ayam-simulator`
6. Vercel auto-detect Next.js → Klik "Deploy"
7. ✅ Tunggu 2-3 menit → LIVE!

**Opsi 2: Via CLI**
```bash
npm i -g vercel
vercel login
vercel --prod
```

## 🎉 Selesai!

Anda akan mendapat URL seperti:
```
https://dfa-nasi-ayam-simulator.vercel.app
```

## 🔄 Auto-Deploy

Setiap kali Anda push ke GitHub:
```bash
git add .
git commit -m "Update feature"
git push
```

Vercel otomatis deploy ulang! 🚀

## 📊 Monitoring

- Dashboard: https://vercel.com/dashboard
- Analytics: Built-in
- Logs: Real-time
- Performance: Edge network global

## 🆘 Butuh Bantuan?

Jika ada error, share screenshot error message-nya!
