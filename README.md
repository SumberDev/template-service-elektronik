# Hasan Elektronik: template website dan panel admin service elektronik

Template **website usaha service elektronik** (TV, rice cooker, setrika, speaker, kipas angin) lengkap dengan **panel admin**, berbasis **React 19**, **Vite**, **React Router**, **Tailwind CSS v4**, dan **Three.js**.
Seluruhnya statis (Single Page Application): tanpa server backend dan tanpa database. Semua data adalah **data contoh (dummy)** yang bisa diganti dengan data dari API Anda sendiri.

Isi template:

- **Website untuk pelanggan** (`/`): hero dengan rice cooker 3D, etalase layanan bertab dengan daftar harga dan "rencana kunjungan", grafik lama servis, jam ramai, dan wilayah panggilan, galeri foto dengan efek jejak foto, ulasan bergulir, lokasi dan jam buka, tanya jawab, dan form booking (demo).
- **Panel admin** (`/login`, `/dashboard`): papan antrean (kanban) dengan grafik ringkas, serta lima halaman manajemen: barang masuk, status perbaikan, stok komponen, servis panggilan, nota dan garansi. Setiap halaman punya pencarian, filter, urut, paginasi, form tambah/ubah di modal, dan konfirmasi hapus.
- Mode **terang / gelap / ikuti sistem**, dua bahasa (**Indonesia** dan **Inggris**), format Rupiah dan tanggal Indonesia.
- Font dan ikon tersimpan lokal (tanpa CDN), Content Security Policy ketat.
- Warna utama giok dan aksen vermilion, mudah diganti lewat token di `src/app.css`.

## Kebutuhan

- Node.js **20.19 atau lebih baru** (disarankan versi LTS terbaru) dan npm.

## Memulai

```bash
npm ci            # pasang dependency persis sesuai package-lock.json
npm run dev       # jalankan server pengembangan, alamatnya tampil di terminal (port 5173)
```

Perintah lain:

| Perintah | Kegunaan |
| --- | --- |
| `npm run build` | Membuat situs statis siap unggah di folder `build/` |
| `npm run preview` | Mencoba hasil build secara lokal |

## Struktur singkat

```
index.html                  kerangka HTML + Content Security Policy
src/app.css                 warna, font, radius (token desain)
src/main.jsx                titik masuk React
src/App.jsx                 daftar rute (React Router)
src/lib/i18n/id.json        teks Bahasa Indonesia
src/lib/i18n/en.json        teks Bahasa Inggris
src/lib/components/         Button, Card, Badge, Stat, Input, Select, Modal, DataTable, dll.
src/lib/charts/Viz.jsx      grafik SVG: sparkline, batang, cincin, heatmap, donat
src/lib/layout/             sidebar, navbar, breadcrumb, tombol tema & bahasa
src/lib/three/scenes/       adegan 3D pada landing page
src/lib/data/shop.js        data contoh bengkel (seeded)
src/lib/config/nav.js       menu sidebar
src/routes/                 halaman (Landing + landing/, auth/, dashboard/)
static/                     file statis (favicon, skrip tema)
```

## Kustomisasi

### Warna

Semua warna ada di `src/app.css`:

- `--color-primary-50` sampai `950` dan `--color-accent-50` sampai `950` di blok `@theme`: skala warna utama dan aksen (format `oklch`).
- Blok `:root` (mode terang) dan `.dark` (mode gelap): warna latar, permukaan, garis, teks, dan warna utama yang dipakai komponen.

Komponen memakai kelas seperti `bg-surface`, `text-fg`, `text-muted`, `bg-primary`, sehingga mengganti token cukup untuk mengubah seluruh tampilan, termasuk mode gelap.

### Font

Font dipasang dari paket `@fontsource-variable/*` dan diimpor di `src/app.css`. Untuk mengganti, pasang font lain
(`npm i -E @fontsource-variable/nama-font`), ganti baris `@import`, lalu ubah `--font-sans` / `--font-display`.

### Bahasa & teks

Semua teks antarmuka ada di `src/lib/i18n/id.json` dan `en.json` (struktur kuncinya harus sama). Di komponen, teks dipanggil dengan
`t('kunci.bertitik')` dari `src/lib/i18n/index.js`. Bahasa bawaan diatur oleh `DEFAULT_LOCALE` di file yang sama.

### Menu & halaman

- Tambah halaman dasbor: buat komponen baru di `src/routes/dashboard/NamaHalaman.jsx`, lalu daftarkan di `src/App.jsx`
  dengan `<Route path="/dashboard/nama-halaman" element={<NamaHalaman />} />` (tulis path lengkap).
- Tambahkan ke menu di `src/lib/config/nav.js`, lalu tambahkan teks menunya di kedua file bahasa.
- Untuk link internal gunakan `link('/dashboard/nama-halaman')` dari `src/lib/utils/paths.js` bersama komponen `AppLink` atau `Button href`,
  agar tetap benar bila situs dipasang di sub-folder.

### Data

Data contoh dibuat oleh `src/lib/data/shop.js` dan `src/lib/data/dummy.js`. Ganti dengan data dari API Anda (mis. `fetch` di dalam `useEffect`, atau pustaka pengambil data pilihan Anda).
Jika memanggil API di domain lain, tambahkan domain tersebut ke `connect-src` pada meta Content Security Policy di `index.html`.

### Visual 3D

Adegan 3D (rice cooker di atas podium) ada di `src/lib/three/scenes/cooker.js` dan dipasang lewat komponen `ThreeCanvas`. Komponen ini memuat Three.js hanya setelah halaman siap,
membatasi resolusi, berhenti saat tidak terlihat, menghormati pengaturan "kurangi animasi", dan menampilkan gambar pengganti bila perangkat tidak mendukung WebGL.

## Build & deploy

```bash
npm run build
```

Isi folder `build/` bisa diunggah ke hosting statis apa pun (Nginx, Apache, Netlify, Vercel, Cloudflare Pages, GitHub Pages, dll.).

- Situs dipasang di **sub-folder** (mis. `domain-anda.com/aplikasi/`)? Build dengan `BASE_PATH=/aplikasi npm run build`.
- Setiap rute di `src/App.jsx` ikut dibuatkan `nama-halaman/index.html`. Untuk alamat lain, arahkan server ke `200.html` (salinan `index.html`) supaya React Router yang menanganinya.

Contoh Nginx:

```nginx
location / {
    try_files $uri $uri/ /200.html;
}
```

## Catatan keamanan

Template ini menyertakan Content Security Policy lewat meta tag di `index.html` (tanpa skrip inline). Jika Anda menambahkan skrip, font, gambar, atau API dari domain lain,
tambahkan domain tersebut ke direktif yang sesuai. Jangan menyimpan kunci API rahasia di kode frontend.
Saat `npm run dev`, meta CSP dilepas otomatis karena fitur muat ulang cepat React membutuhkan skrip inline; hasil build tetap memakai CSP.

## Lisensi

Lihat `LICENSE.txt`. Singkatnya: boleh dipakai untuk proyek pribadi maupun proyek klien, **tidak boleh** dijual ulang atau dibagikan ulang sebagai template.

© SumberDev
