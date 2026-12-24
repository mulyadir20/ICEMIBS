# ICEMIBS 2027

Landing page resmi **The 1st International Conference on Educational Management and Islamic Boarding School Studies (ICEMIBS) 2027** yang diselenggarakan oleh STIT Al Wafi Bogor.

> Transforming Educational Management and Islamic Boarding Schools: Leadership, Innovation, and Governance for Global Excellence
>
> 21–22 Juli 2027 · Bogor, Indonesia · Hibrida (Offline & Online)

## Stack

- **Next.js 16** (App Router, JavaScript)
- **React 19**
- **Tailwind CSS v4** (via `@tailwindcss/postcss`)

## Struktur Penting

| Path | Keterangan |
| --- | --- |
| `lib/icemibs.js` | **Semua konten landing page** (nama, tema, pembicara, topik, tanggal, biaya, kontak) — ubah di sini. Teks dwibahasa ditulis `{ id: '...', en: '...' }` |
| `lib/i18n.js` | Kamus teks UI (label, tombol, judul section) untuk bahasa Indonesia & Inggris + helper `getDictionary()` |
| `components/LanguageSwitch.jsx` | Tombol pengalih bahasa `ID | EN` di header |
| `app/page.jsx` | Halaman utama (menyusun semua section; bahasa dibaca dari `?lang=id` / `?lang=en`) |
| `app/layout.jsx` | Layout root: metadata, font, dan script Ionicons |
| `app/globals.css` | Tema Tailwind (`@theme`): warna krem–emas–coklat, font Inter + Poppins |
| `components/` | Section UI: Hero, Speakers, Topics, Timeline, Fees, dll. |
| `public/speakers/` | Foto pembicara (saat ini ilustrasi AI sementara). Ganti file di sini lalu sesuaikan `photo` di `lib/icemibs.js`; jika `photo` dikosongkan, kartu otomatis menampilkan inisial nama. |
| `public/` | Aset statis (favicon, logo, foto) |

## Menjalankan Secara Lokal

```sh
npm install
npm run dev        # http://localhost:3000
```

Build produksi:

```sh
npm run build
npm run start
```

## Bahasa (ID / EN)

- Bahasa default adalah Indonesia. Pengalih bahasa di header memakai parameter URL, sama seperti IQ-WISE 2027: `?lang=id` dan `?lang=en` (contoh: `http://localhost:3000/?lang=en`).
- Semua teks UI diatur di `lib/i18n.js`, semua konten konferensi di `lib/icemibs.js`.
- Halaman di-render di server sesuai bahasa, sehingga URL `?lang=en` bisa langsung dibagikan.

## Catatan

- Sistem admin, pendaftaran peserta, dan sertifikat otomatis **belum dibangun** pada tahap ini (rencana tahap berikutnya).
- `register_url` pada `lib/icemibs.js` masih mengarah ke section kontak. Ganti dengan URL sistem pendaftaran setelah tersedia.
- `AGENTS.md` / `CLAUDE.md` di root masih berisi panduan Laravel dari setup sebelumnya dan bisa diperbarui sesuai stack Node.js.
