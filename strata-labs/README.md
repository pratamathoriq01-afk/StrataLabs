# Strata Labs — Founder-Led Portfolio & AI Systems Studio

Website resmi **Strata Labs** (arsitektur Hub & Spoke dengan Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, dan Lucide React).

## Konfigurasi Cepat Sebelum Deploy ke Vercel

1. **Pasang Foto Founder:** Taruh foto portrait editorial Anda di `public/images/founder.jpg`. Otomatis tampil di `/` dan `/site` (jika belum ada, fallback monogram `"SL"` tetap tampil rapi).
2. **Ganti Nomor WhatsApp & Sosial Media:** Edit satu file saja di `src/data/config.ts` (`WHATSAPP_NUMBER` & `SOCIAL_LINKS`).
3. **Update Data 4 Proyek Live:** Seluruh konten studi kasus, URL Vercel, & fitur terpusat di `src/data/projects.ts`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` (Link-in-Bio Studio Hub) atau `http://localhost:3000/site` (Halaman Utama Studio).
