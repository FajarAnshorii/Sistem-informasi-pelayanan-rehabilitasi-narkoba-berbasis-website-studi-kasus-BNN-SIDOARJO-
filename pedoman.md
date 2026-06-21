# Pedoman Menjalankan Aplikasi Sistem Informasi Pelayanan BNN Sidoarjo

Panduan ini ditujukan bagi client/customer untuk menginstal dan menjalankan aplikasi ini secara lokal di laptop/komputer dari awal.

---

## 1. Prasyarat Sistem (Prerequisites)
Sebelum menjalankan aplikasi, pastikan komputer Anda sudah terinstal software berikut:

1. **Node.js (Versi 18 atau lebih baru)**
   - Download dan instal melalui link resmi: [https://nodejs.org](https://nodejs.org) (Disarankan memilih versi **LTS**).
   - Untuk memverifikasi instalasi, buka Terminal (Mac/Linux) atau Command Prompt (Windows) lalu ketik:
     ```bash
     node -v
     npm -v
     ```
2. **Git (Opsional)**
   - Digunakan untuk melakukan kloning kode sumber jika diperlukan.
   - Download melalui: [https://git-scm.com](https://git-scm.com).

---

## 2. Langkah-Langkah Menjalankan Aplikasi

Ikuti langkah-langkah di bawah ini secara berurutan:

### Langkah 1: Buka Folder Project di Terminal
1. Buka aplikasi **Terminal** (Mac/Linux) atau **Command Prompt / Git Bash** (Windows).
2. Arahkan ke folder project ini. Contoh (ganti path sesuai lokasi folder Anda):
   ```bash
   cd "C:\Users\NamaKomputer\Documents\Sistem-informasi-pelayanan-rehabilitasi-narkoba"
   ```
   *Atau Anda bisa membuka folder project menggunakan VS Code, lalu buka terminal terintegrasi (`Ctrl + ~`).*

### Langkah 2: Install Dependensi
Jalankan perintah berikut untuk menginstal semua library/paket yang diperlukan oleh aplikasi:
```bash
npm install
```
*Tunggu hingga proses instalasi selesai (folder `node_modules` akan otomatis terbuat).*

### Langkah 3: Konfigurasi Environment Variables (`.env`)
1. Buat file baru bernama **`.env`** langsung di dalam root folder project (sejajar dengan `package.json`).
2. Masukkan kode konfigurasi berikut ke dalam file `.env` tersebut:
   ```env
   # Koneksi Database SQLite Lokal
   DATABASE_URL="file:./dev.db"

   # Kunci Rahasia untuk Keamanan Sesi/Token JWT (isi bebas)
   JWT_SECRET="kunci-rahasia-enkripsi-sesi-jwt-bnn-sidoarjo"

   # Kredensial Google OAuth (Kosongkan/biarkan seperti ini untuk memakai Mode Simulasi)
   GOOGLE_CLIENT_ID=""
   GOOGLE_CLIENT_SECRET=""
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```
3. Simpan file `.env`.

### Langkah 4: Setup Database (Prisma ORM)
Aplikasi ini menggunakan database SQLite lokal yang dikelola oleh Prisma. Jalankan perintah berikut untuk menyiapkan database Anda:

1. **Generate Prisma Client:**
   ```bash
   npx prisma generate
   ```
2. **Sinkronisasi Skema Database:**
   ```bash
   npx prisma db push
   ```
   *Perintah ini akan otomatis membuat file database baru bernama `dev.db` di dalam folder `prisma/`.*

### Langkah 5: Membuat Akun Admin Default (Database Seeding)
Aplikasi memerlukan data awal (seperti akun administrator default). Jalankan perintah berikut untuk menginput data tersebut secara otomatis ke database:
```bash
npm run db:seed
```

### Langkah 6: Jalankan Aplikasi
Sekarang, jalankan server pengembangan lokal dengan perintah:
```bash
npm run dev
```

---

## 3. Cara Mengakses Aplikasi di Browser

Setelah menjalankan perintah `npm run dev`, buka browser Anda (Chrome/Edge/Safari) dan akses link berikut:

### Portal Publik (Halaman User)
*   **Link**: [http://localhost:3000](http://localhost:3000)
*   Menu **Pendaftaran** dan **Berkas** mengharuskan Anda melakukan pendaftaran akun / login terlebih dahulu.
*   *Catatan: Tombol login Google akan masuk ke "Mode Simulasi" (developer-friendly mockup) selama kredensial Google di `.env` dikosongkan.*

### Panel Admin (Admin Dashboard)
*   **Link**: [http://localhost:3000/login](http://localhost:3000/login)
*   **Kredensial Default Admin:**
    - **Email**: `admin@bnn-sidoarjo.test`
    - **Password**: `admin123`
*   Setelah login dengan akun di atas, Anda akan otomatis diarahkan ke Dashboard Admin untuk mengelola data pendaftar dan mengatur jadwal asesmen.
