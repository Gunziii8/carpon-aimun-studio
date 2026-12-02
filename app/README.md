# AIMUN Studio (kerangka aplikasi)

React + TypeScript + Vite, terhubung ke Supabase (login, database, RLS).

## Status
- Sudah ada: login/daftar, 5 tab geser, Buat Konten, Studio Produksi dengan 8 tahap
  (Riset, Naskah, Storyboard, Visual, Suara, Animasi, Editing, Render), versi naskah manual,
  persetujuan checkpoint yang tersimpan di database, tahap berikutnya terkunci sebelum
  tahap sebelumnya disetujui.
- Belum ada: pembuatan otomatis oleh AI (riset, naskah, gambar, suara, animasi), render video.
  Semua penyedia AI berstatus `not_configured`.
- Belum diuji: build dan jalan di browser (paket belum terpasang saat kode ditulis).

## Menjalankan
```bash
npm install
cp .env.example .env.local   # isi VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

## Deploy (Vercel / Netlify)
Build command: `npm run build`, output directory: `dist`.
Environment variables: `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`.

## Keamanan
- Hanya kunci publik (publishable) yang dipakai di frontend.
- Jangan pernah menaruh service-role key atau API key AI di repo ini.
- Semua tabel dilindungi Row Level Security; data hanya terlihat oleh pemiliknya.
