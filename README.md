# Sistem Informasi Layanan Rehabilitasi BNN Sidoarjo

Website informasi dan admin panel untuk layanan rehabilitasi narkoba BNN Kabupaten Sidoarjo.

## Deskripsi

Sistem Informasi Layanan Rehabilitasi adalah aplikasi web yang dibangun untuk memberikan informasi tentang layanan rehabilitasi narkoba dan memungkinkan pengelolaan data pendaftaran rehabilitasi di BNN Sidoarjo.

## Identitas Proyek

- **Nama**: Khusnur Faizah
- **NIM**: 230441100007
- **Dosen Pembimbing**: Dr. Wahyudi Setiawan, S.Kom., M.Kom.
- **NIP Dosen**: 197809262006041001

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Database**: SQLite (via Prisma ORM)
- **Styling**: Tailwind CSS
- **Authentication**: JWT (JSON Web Tokens)

## Fitur Sistem

### Fitur Publik
1. **Beranda** - Halaman utama dengan informasi singkat
2. **Profil BNN** - Informasi tentang BNN Sidoarjo
3. **Info Rehabilitasi** - Penjelasan tentang layanan rehabilitasi
4. **Alur Layanan** - Proses pendaftaran hingga penyelesaian
5. **Pendaftaran Online** - Formulir pendaftaran rehabilitasi
6. **Kontak** - Informasi kontak BNN Sidoarjo

### Fitur Admin
1. **Dashboard** - Statistik dan ringkasan data
2. **Kelola Pendaftaran** - CRUD data pendaftaran
3. **Laporan** - Cetak laporan data pendaftaran

## Status Pendaftaran

- **MENUNGGU** - Pendaftaran menunggu verifikasi
- **DITERIMA** - Pendaftaran diterima
- **DITOLAK** - Pendaftaran ditolak
- **SELESAI** - Layanan rehabilitasi selesai

## Jenis Layanan

- **Rawat Inap** - Program rehabilitasi dengan tinggal di fasilitas
- **Rawat Jalan** - Program rehabilitasi dengan kunjungan rutin
- **Konseling** - Sesi konseling individu/keluarga

## Instalasi

### Prasyarat

- Node.js 18.x atau lebih baru
- npm atau yarn

### Langkah Instalasi

1. **Clone/Download proyek**

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
File `.env` sudah tersedia dengan konfigurasi default:
```
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
```

4. **Generate Prisma Client dan buat database**
```bash
npm run db:push
```

5. **Seed admin user default**
```bash
npm run db:seed
```

6. **Jalankan development server**
```bash
npm run dev
```

7. **Buka browser**
- Website: http://localhost:3000
- Admin Panel: http://localhost:3000/admin
- Login Admin: http://localhost:3000/login

## Akun Admin Default

```
Email: admin@bnn-sidoarjo.test
Password: admin123
```

**PENTING**: Segera ubah password setelah pertama kali login!

## Struktur Menu

### Menu Publik
```
- Beranda
- Profil
- Info Rehabilitasi
- Alur Layanan
- Pendaftaran
- Kontak
- Admin Login
```

### Menu Admin
```
- Dashboard
- Data Pendaftaran
  - Lihat Daftar
  - Tambah Data
  - Edit Data
  - Hapus Data
- Laporan
- Logout
```

## Struktur Direktori

```
├── prisma/
│   ├── schema.prisma      # Schema database
│   └── seed.ts            # Admin seed
├── src/
│   ├── app/
│   │   ├── (public)/      # Halaman publik
│   │   │   ├── page.tsx           # Beranda
│   │   │   ├── profile/           # Profil BNN
│   │   │   ├── rehabilitation-information/  # Info Rehab
│   │   │   ├── service-flow/     # Alur Layanan
│   │   │   ├── registration/      # Form Pendaftaran
│   │   │   └── contact/          # Kontak
│   │   ├── admin/        # Halaman admin
│   │   │   ├── dashboard/         # Dashboard
│   │   │   ├── registrations/    # Kelola Pendaftaran
│   │   │   └── report/            # Laporan
│   │   ├── login/       # Halaman Login
│   │   └── api/         # API Routes
│   ├── components/       # Komponen reusable
│   ├── lib/             # Utilities
│   │   ├── prisma.ts    # Prisma client
│   │   └── auth.ts      # Authentication utilities
│   └── middleware.ts     # Route protection
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind config
├── package.json
├── tsconfig.json
└── README.md
```

## Keterbatasan Sistem

Sistem ini dirancang untuk proyek akademik dengan budget terbatas, sehingga **TIDAK** включа fitur berikut:

1. ❌ Login pasien/publik
2. ❌ Dashboard pasien
3. ❌ Upload dokumen
4. ❌ Notifikasi WhatsApp/Email
5. ❌ Chat konsultasi
6. ❌ Multi-role (konselor, kepala BNN, operator)
7. ❌ Statistik chart kompleks
8. ❌ Export PDF/Excel otomatis
9. ❌ Integrasi dengan sistem BNN pusat

## Keamanan

- Password admin di-hash menggunakan bcrypt
- JWT untuk authentication
- Middleware untuk proteksi route admin
- Environment variables untuk konfigurasi

## Troubleshooting

### Error: Prisma Client not found
```bash
npm run db:generate
```

### Error: Database file not found
Pastikan menjalankan:
```bash
npm run db:push
```

### Reset Database
```bash
# Hapus file dev.db jika ada
rm prisma/dev.db

# Buat ulang database
npm run db:push

# Seed admin
npm run db:seed
```

## License

MIT License - Untuk keperluan akademik

---

Dibuat oleh Khusnur Faizah | NIM: 230441100007
