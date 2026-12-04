# Portofolio Naufal Izzuddin Taufik

Situs portofolio dua bahasa (Indonesia dan Inggris) dengan halaman studi kasus untuk
setiap proyek: Dekstra, Arsipal, dan Perpusku. Dibangun dengan Vite, JavaScript, dan
Tailwind CSS. Semua halaman berupa HTML statis, jadi tetap terbaca tanpa JavaScript dan
mudah diindeks mesin pencari.

| Halaman | Indonesia | Inggris |
| --- | --- | --- |
| Beranda | `/` | `/en/` |
| Studi kasus | `/proyek/<slug>/` | `/en/projects/<slug>/` |

## Menjalankan secara lokal

Gunakan Node.js 24 LTS (atau versi yang memenuhi `engines` di `package.json`).

```sh
npm ci
npm run dev
```

## Build produksi

```sh
npm run build
npm run preview
```

Hasil build ada di `dist/`.

## Cara kerja

Teks tidak ditulis langsung di HTML. Saat `npm run dev` atau `npm run build` berjalan,
`scripts/build-pages.mjs` membuat delapan halaman HTML (beranda dan tiga studi kasus,
masing-masing dalam dua bahasa), lalu `sitemap.xml` dan `robots.txt`. File hasilnya
(`index.html`, `en/`, `proyek/`, `public/sitemap.xml`, `public/robots.txt`) tidak
disimpan di git. Saat `npm run dev`, perubahan di `src/content` dan `src/render` langsung
membuat ulang halaman.

```text
src/content/
  site.js            alamat situs (SITE_URL), data diri, teks navigasi, meta SEO
  profile.js         isi beranda: hero, tentang, keahlian, pengalaman, pendidikan, kontak
  projects.js        isi studi kasus: ringkasan, kontribusi, tur halaman, cara kerja
  certificates.json  daftar sertifikat
  images.json        ukuran setiap screenshot (mencegah layout bergeser saat gambar dimuat)
src/render/          template HTML (layout, beranda, studi kasus, ikon)
src/main.js          tema, menu, animasi hero, filter sertifikat, salin email, lightbox
src/style.css        token warna (tema gelap dan terang) dan komponen
public/projects/     screenshot proyek dalam WebP (ukuran penuh dan -sm untuk thumbnail)
public/certificates/ dokumen sertifikat asli
```

Setiap teks ditulis sebagai `{ id: '...', en: '...' }`, atau string biasa jika sama di
kedua bahasa.

### Menambah screenshot proyek

1. Simpan gambar sebagai `public/projects/<slug>/<nama>.webp` (lebar maks. 1440 px) dan
   thumbnail `<nama>-sm.webp` (lebar 800 px, atau 420 px untuk gambar potret).
2. Tambahkan ukurannya di `src/content/images.json`.
3. Tambahkan `[nama, judul, keterangan]` ke `gallery` proyek di `src/content/projects.js`.

### Mengganti domain

Ubah `SITE_URL` di `src/content/site.js`. Nilai ini dipakai untuk canonical, hreflang,
Open Graph, dan sitemap.

## Deploy ke Vercel

1. Push repository ini ke GitHub, lalu import di Vercel.
2. Konfigurasi sudah ada di `vercel.json`: preset Vite, `npm ci`, `npm run build`, output
   `dist`, URL berakhiran `/`, header keamanan, dan cache untuk aset.
3. Tidak memerlukan environment variable, database, atau layanan email.

## Catatan

- Huruf Inter, JetBrains Mono, dan Space Grotesk disajikan sendiri lewat
  `@fontsource-variable`, tanpa Google Fonts.
- Formulir kontak membuka aplikasi email pengunjung (`mailto:`). Tombol **Salin email**
  tersedia untuk pengunjung yang tidak memakai aplikasi email.
- Screenshot Perpusku dan Arsipal berasal dari README masing-masing proyek. Screenshot
  Dekstra berasal dari README DEKSTRA Web.
