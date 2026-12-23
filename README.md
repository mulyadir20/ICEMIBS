# ICEMIBS 2027

Landing page resmi **The 1st International Conference on Educational Management and Islamic Boarding School Studies (ICEMIBS) 2027** yang diselenggarakan oleh STIT Al Wafi Bogor.

> Transforming Educational Management and Islamic Boarding Schools: Leadership, Innovation, and Governance for Global Excellence
>
> 21–22 Juli 2027 · Bogor, Indonesia · Hibrida (Offline & Online)

## Stack

- **Laravel 13** (PHP 8.4)
- **Inertia.js v3** + **React 19**
- **Tailwind CSS v4** + **Vite 8**

## Struktur Penting

| Path | Keterangan |
| --- | --- |
| `config/icemibs.php` | **Semua konten landing page** (nama, tema, pembicara, topik, tanggal, biaya, kontak) — ubah di sini |
| `resources/js/Pages/Landing.jsx` | Halaman utama (menyusun semua section) |
| `resources/js/components/` | Section UI: Hero, Speakers, Topics, Timeline, Fees, dll. |
| `resources/css/app.css` | Tema Tailwind (`@theme`): warna krem–emas–coklat, font Inter + Poppins |
| `public/stit.png`, `public/photos/` | Logo & foto kampus |

## Menjalankan Secara Lokal

```sh
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
npm install
npm run dev        # atau: npm run build
php artisan serve
```

Buka http://localhost:8000.

## Catatan

- Sistem admin, pendaftaran peserta, dan sertifikat otomatis **belum dibangun** pada tahap ini (rencana tahap berikutnya).
- `register_url` pada `config/icemibs.php` masih mengarah ke section kontak. Ganti dengan URL sistem pendaftaran setelah tersedia.
