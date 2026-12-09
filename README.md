# RafzSnap

Website downloader video TikTok tanpa watermark (MP4, MP4 HD, MP3) memakai API NexaDev.
Tema glassmorphism biru dan hitam.

## Struktur
- index.html          halaman utama
- css/style.css       tampilan
- js/app.js           logika downloader, riwayat, menu
- assets/favicon.svg  ikon
- api/proxy.js        proxy opsional untuk mengatasi CORS (Vercel)

## Cara pakai
1. Buka index.html langsung di browser, atau upload folder ini ke hosting
   statis (Netlify, Vercel, GitHub Pages, Cloudflare Pages).
2. Jika browser memblokir request ke API (CORS), deploy ke Vercel agar
   /api/proxy.js aktif. Aplikasi otomatis memakainya sebagai cadangan.

## Alur request
Langsung ke API -> /api/proxy -> proxy publik (allorigins).

## Catatan
Gunakan hanya untuk keperluan pribadi dan hargai hak cipta kreator.
