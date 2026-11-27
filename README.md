# MANGGALA LEGALITAS

Website profil dan konsultasi layanan legalitas usaha.

**Tagline:** SOLUSI LEGALITAS BISNIS ANDA  
**Tema:** Black Navy & Gold  
**Kontak WhatsApp:** 0852-8783-5130

## Halaman
- Beranda
- Layanan (termasuk PT PMA)
- Keunggulan
- Testimoni (tanpa ulasan fiktif)
- Artikel edukasi
- Tentang Kami
- Kontak dan formulir WhatsApp

## Deploy
Project menggunakan Cloudflare Workers Static Assets. Aset website berada di `public/`, konfigurasi pada `wrangler.toml`, dan entrypoint pada `src/worker.js`.

Deployment dikelola melalui Cloudflare Workers Builds dari branch `main`.
