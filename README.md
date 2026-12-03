# SIPAKAR (frontend GitHub Pages)

Sistem Informasi Penilaian dan Analisis Ketercapaian Pembelajaran.
Tampilan di GitHub Pages, backend Google Apps Script (Web App).

## Isi
- `index.html` markup
- `style.css` gaya tampilan
- `app.js` logika aplikasi (di baris `const API_URL=...` isi alamat Web App Apps Script yang berakhiran `/exec`)

## Pasang
1. Backend Apps Script SUDAH punya `doPost` (di KODEGS). Jangan tambah berkas doPost lain. Buat deployment Web App baru (Execute as: Me, akses: Anyone) dan salin URL `/exec`.
2. Ganti `API_URL` di `app.js` dengan URL itu.
3. Unggah isi folder ini ke repo GitHub, lalu Settings > Pages > Deploy from a branch > `main` / root.

## Aturan
- Jangan commit data mahasiswa/nilai, rahasia SSO, atau ID spreadsheet.
- Rahasia tetap di Script Properties Apps Script.
