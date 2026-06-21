# Panduan Cara Mengonlinekan Website Pelayanan BNN Sidoarjo

Panduan ini berisi langkah-langkah untuk memindahkan database lokal (SQLite) ke database cloud (Supabase) dan men-deploy aplikasi secara gratis ke Vercel.

---

## Langkah 1: Setup Database Cloud (Supabase)
Karena Vercel tidak bisa menyimpan database file lokal (`dev.db`), kita harus memindahkannya ke server database cloud:

1. Buka dan buat akun gratis di **[Supabase](https://supabase.com)**.
2. Buat project baru (misal nama: *bnn-sidoarjo-db*).
3. Setelah database selesai dibuat:
   - Pergi ke menu **Project Settings** (ikon gerigi di kiri bawah) > **Database**.
   - Cari bagian **Connection string**, pilih tab **URI** (atau **Transaction Connection Pooler** jika menggunakan pgbouncer).
   - Salin URI tersebut, bentuknya akan seperti ini:
     `postgresql://postgres.[username]:[password]@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true`
   - *Catatan: Ganti `[password]` dengan password database yang Anda buat saat membuat project.*

---

## Langkah 2: Ubah Konfigurasi Prisma di Kodingan Anda
Sebelum di-push ke Vercel, ubah kodingan Prisma agar membaca PostgreSQL, bukan SQLite:

1. Buka file **`prisma/schema.prisma`**.
2. Ubah block `datasource db` menjadi PostgreSQL:
   ```prisma
   datasource db {
     provider = "postgresql" // Ganti dari "sqlite" menjadi "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Ubah tipe data `String? @unique` untuk ID/field jika diperlukan, namun untuk skema Anda, semua tipe data di `schema.prisma` sudah sepenuhnya kompatibel dengan PostgreSQL secara default!

---

## Langkah 3: Migrasi Skema ke Database Baru
Setelah Anda memiliki link database dari Supabase:
1. Perbarui file `.env` lokal Anda untuk sementara dengan `DATABASE_URL` Supabase Anda:
   ```env
   DATABASE_URL="postgresql://postgres.xxx:xxx@aws-0-ap-southeast-1..."
   ```
2. Jalankan perintah berikut di terminal untuk membuat tabel-tabel database di Supabase:
   ```bash
   npx prisma db push
   ```
3. Setelah berhasil, Anda bisa mengembalikan `DATABASE_URL` di file `.env` lokal ke SQLite kembali (`file:./dev.db`) jika masih ingin melakukan pengembangan secara offline.

---

## Langkah 4: Hubungkan ke Vercel
1. Buka **[Vercel](https://vercel.com)** dan buat akun (hubungkan dengan GitHub Anda).
2. Klik **Add New** > **Project**.
3. Import repositori GitHub Anda: **`Sistem-informasi-pelayanan-rehabilitasi-narkoba-berbasis-website-studi-kasus-BNN-SIDOARJO-`**.
4. Di bagian **Environment Variables**, tambahkan variabel-variabel berikut:
   *   `DATABASE_URL` = *[Link Connection String Supabase Anda dari Langkah 1]*
   *   `JWT_SECRET` = *[Isi dengan string acak rahasia untuk enkripsi token JWT]*
   *   `GOOGLE_CLIENT_ID` = *[Client ID Google OAuth dari Google Cloud Console]*
   *   `GOOGLE_CLIENT_SECRET` = *[Client Secret Google OAuth dari Google Cloud Console]*
   *   `NEXT_PUBLIC_APP_URL` = *[URL website Vercel Anda, contoh: `https://bnn-sidoarjo.vercel.app`]*
5. Klik **Deploy**.

---

## Langkah 5: Sesuaikan Redirect URI di Google Cloud Console
Setelah website Vercel Anda berhasil terbit (online):
1. Buka kembali **Google Cloud Console** Anda.
2. Buka menu **Google Auth Platform** > **Clients** > Edit Client ID Anda.
3. Di bagian **Authorized redirect URIs**, tambahkan URL domain Vercel Anda yang baru:
   `https://[NAMA_DOMAIN_VERCEL_ANDA].vercel.app/api/auth/callback/google`
4. Di bagian **Authorized JavaScript origins**, tambahkan:
   `https://[NAMA_DOMAIN_VERCEL_ANDA].vercel.app`
5. Simpan perubahan.

Sekarang website pelayanan BNN Anda sudah sepenuhnya online, aman, dan siap digunakan oleh publik!
