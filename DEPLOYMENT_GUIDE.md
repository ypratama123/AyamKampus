# 🚀 Panduan Deploy ke Vercel

## Persiapan Git & GitHub

### 1. Inisialisasi Git Repository
```bash
git init
git add .
git commit -m "Initial commit: DFA Nasi Ayam Simulator"
```

### 2. Buat Repository di GitHub
1. Buka https://github.com/new
2. Beri nama: `dfa-nasi-ayam-simulator`
3. Jangan centang "Initialize with README" (sudah ada)
4. Klik "Create repository"

### 3. Push ke GitHub
```bash
# Ganti [username] dengan username GitHub Anda
git remote add origin https://github.com/[username]/dfa-nasi-ayam-simulator.git
git branch -M main
git push -u origin main
```

## Deploy ke Vercel

### Opsi A: Via Vercel Dashboard (Termudah)
1. Buka https://vercel.com
2. Login dengan akun GitHub Anda
3. Klik "Add New Project"
4. Pilih repository `dfa-nasi-ayam-simulator`
5. Vercel akan auto-detect Next.js
6. Klik "Deploy"
7. Tunggu 2-3 menit
8. ✅ Done! Dapat URL live

### Opsi B: Via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy production
vercel --prod
```

## ✅ Checklist Deployment Ready

- ✅ Build berhasil (npm run build)
- ✅ All tests passing
- ✅ Next.js 14 App Router
- ✅ Responsive design
- ✅ No external API dependencies
- ✅ Static generation ready
- ✅ vercel.json configured

## 🎯 Setelah Deploy

Vercel akan memberikan:
- 🌐 Production URL: `https://dfa-nasi-ayam-simulator.vercel.app`
- 🔄 Auto-deploy setiap push ke main branch
- 📊 Analytics dashboard
- 🔒 HTTPS otomatis
- ⚡ Edge network global

## 🆘 Troubleshooting

### Build Error di Vercel?
- Pastikan Node.js version di package.json:
```json
"engines": {
  "node": ">=18.0.0"
}
```

### Environment Variables?
Project ini tidak memerlukan env variables (pure client-side)

### Custom Domain?
1. Buka project di Vercel dashboard
2. Settings → Domains
3. Add custom domain
4. Update DNS records sesuai instruksi
