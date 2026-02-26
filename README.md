# Undangan Pernikahan (Wedding Invitation)

Sebuah website undangan pernikahan *single-page* yang dibuat menggunakan **Next.js App Router**, **TypeScript**, dan **Tailwind CSS**. Website ini didesain secara elegan, cepat diakses melalui mobile, responsif, dan mudah disesuaikan untuk kebutuhan Anda. 

## ✨ Fitur Utama
- **Desain Elegan & Mobile First:** Animasi *amplop (cover overlay)* dengan musik latar yang mulai setelah undangan dibuka.
- **Konfigurasi Tersentralisasi:** Seluruh data teks, tanggal, lokasi, hingga konfigurasi RSVP diubah hanya melalui satu file `src/lib/config.ts`.
- **Backend-less RSVP:** Tidak memerlukan *database* atau server tambahan. Default menggunakan **Google Apps Script & Google Sheets**, dengan opsi fallback ke **Google Forms**.
- **Performa Tinggi:** Menggunakan komponen Next.js Image (optimalisasi gambar otomaris) & metadata yang *SEO-friendly* (mudah untuk *share* via WhatsApp).

## 🚀 Persiapan & Menjalankan Website (Lokal)

1. Pastikan Anda telah menginstal `Node.js` (versi 18+ disarankan).
2. Clone repository dan instal dependensi:
   ```bash
   npm install
   ```
3. Tambahkan aset:
   - Ganti `public/og.jpg` untuk preview WhatsApp.
   - Tambahkan file musik `public/audio/elegant.mp3` untuk musik latar.
   - (Opsional) Sesuaikan `public/hero-bg.jpg` sesuai keinginan Anda.
4. Jalankan *development server*:
   ```bash
   npm run dev
   ```
5. Akses website melalui `http://localhost:3000`.

## ⚙️ Cara Customisasi Data

Semua data tersimpan di dalam file [`src/lib/config.ts`](./src/lib/config.ts). Anda cukup merubah teks di dalam obyek `siteConfig` untuk menyesuaikan:
- Nama & Tanggal Pernikahan
- Jadwal & Lokasi Acara Lengkap dengan Google Maps URL
- Nomor *Virtual Account* & Alamat Pengiriman (Bila *Gift* aktif)
- Pesan *Footer* dan FAQ
- *Contact Person* WhatsApp

## 💌 Setup RSVP dengan Google Sheets (Tanpa Backend)

Website ini diformat untuk menyimpan data RSVP dari form ke Google Sheets melalui URL **Google Apps Script (*Web App*)**.

**Langkah-langkah Setup GAS:**
1. Buka [Google Sheets](https://sheets.google.com) dan buat *Spreadsheet* baru.
2. Namai Sheet aktignya sebagai **Sheet1**, kemudian buat *header* (Baris 1): `Timestamp`, `Nama`, `Kehadiran`, `Jumlah`, `Ucapan`.
3. Buka menu **Extensions > Apps Script** (Ekstensi > Apps Script).
4. Hapus script default, kemudian **Copy + Paste** seluruh kode pada file [`apps-script.gs`](./apps-script.gs) ke file tersebut.
5. Klik **Deploy > New Deployment** (Terapkan > Deployment Baru).
6. Pada "Select type", ubah menjadi **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Klik Deploy dan berikan ijin otorisasi jika diminta.
8. **Copy URL Web App** yang dihasilkan.
9. Buka file `src/lib/config.ts`. Pada bagian `rsvp.appsScriptUrl`, *paste* URL tersebut. Pastikan `rsvp.mode = "appsScript"`.

> **Catatan (Fallback Opsi Form):**
> Jika Anda memilih untuk memakai fitur Embed Link Google Forms (*iframe*), ubah konfigurasi di file `src/lib/config.ts`:
> - `rsvp.mode = "googleForm"`
> - Isi form URL pada `rsvp.googleFormEmbedUrl` lengkap dengan parameter `?embedded=true`.

## 🌐 Menerapkan Perubahan (Deploy ke Vercel)

Karena kode ini dikembangkan murni menggunakan framework Next.js, opsi deploy paling mudah adalah melalui Vercel:

1. Buat akun di [Vercel](https://vercel.com/) dan sinkronkan dengan *GitHub/GitLab* Anda.
2. Buat *Project* baru dan pilih repository ini.
3. Biarkan opsi *Build Command* default (`npm run build`).
4. Klik **Deploy** dan website akan *live* dengan domain otomatis Vercel.

---

Dibuat dengan ❤️ untuk acara spesial Anda.
