<div align="center">

<img src="./.github/banner.svg" alt="IRMAVerse banner" width="100%" />

**Platform digital Rohis IRMA Al-Hikmah SMKN 13 Bandung untuk kajian, materi, kuis, kegiatan, dan komunitas anggota dalam satu tempat.**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-20232A?style=flat&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)](https://www.mysql.com)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4-010101?style=flat&logo=socketdotio&logoColor=white)](https://socket.io)

[**irmaverse.rpl13bandung.id**](https://irmaverse.rpl13bandung.id) · Ekstrakurikuler **IRMA Al-Hikmah** · SMKN 13 Bandung

</div>

---

## Daftar Isi

- [Tentang Project](#tentang-project)
- [Preview](#preview)
- [Peran Pengguna](#peran-pengguna)
- [Fitur Utama](#fitur-utama)
- [Alur Inti](#alur-inti)
- [Tech Stack](#tech-stack)
- [Struktur Project](#struktur-project)
- [Memulai](#memulai)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [Tim Pengembang](#tim-pengembang)
- [Hak Cipta](#hak-cipta)

## Tentang Project

Kegiatan Rohis sekolah biasanya tersebar di banyak tempat: jadwal kajian di grup chat, materi di folder pribadi pemateri, presensi di kertas, dan pengumuman yang mudah tenggelam. **IRMAVerse** menyatukan semuanya menjadi satu platform yang dikelola pengurus IRMA Al-Hikmah.

- **Anggota** mengikuti jadwal kajian, membaca rekapan materi, mengerjakan kuis, dan berdiskusi dengan sesama anggota.
- **Instruktur** menyusun program dan materi, mengundang anggota ke kajian, serta memantau presensi dan hasil kuis.
- **Pengurus (admin)** mengelola akun, berita, kegiatan, perlombaan, dan masukan dari pengguna.

Keaktifan anggota dihargai lewat sistem **XP, level, dan badge**, sehingga belajar agama terasa seperti perjalanan yang bisa dipantau, bukan sekadar kewajiban.

## Preview

<div align="center">

<img src="./.github/preview.svg" alt="Preview: Beranda, Fitur, FAQ, Masuk, dan Tampilan Mobile" width="100%" />

</div>

## Peran Pengguna

| Peran | Nilai di database | Akses Utama |
|-------|-------------------|-------------|
| **Anggota** | `user` | Jadwal kajian, materi, kuis, program, forum, chat, teman, peringkat, dan profil. |
| **Instruktur** | `instruktur` | Dashboard *Academy*: kelola program dan materi, undang anggota, presensi, kuis, dan chat dengan anggota. |
| **Admin** | `admin` | Panel admin: kelola anggota, instruktur, berita, kegiatan, perlombaan, dan masukan pengguna. |
| **Super Admin** | `super_admin` | Seluruh akses admin, ditambah pengelolaan akun admin lain. |

## Fitur Utama

### Belajar

| Fitur | Deskripsi |
|-------|-----------|
| **Jadwal Kajian** | Jadwal kajian mingguan per kelas dengan status *segera hadir*, *berlangsung*, dan *selesai*. |
| **Rekapan Materi** | Rangkuman materi berformat Markdown per tingkat (X, XI, XII) dan kategori (Wajib, Extra, NextLevel, Susulan). |
| **Kuis** | Kuis per materi maupun kuis mandiri, lengkap dengan statistik pengerjaan untuk instruktur. |
| **Program Kurikulum** | Program belajar terstruktur yang dapat diikuti anggota, dengan pendaftaran dan daftar peserta. |
| **Undangan & Presensi** | Instruktur mengundang anggota ke materi tertentu; anggota menerima atau menolak, lalu presensi dicatat. |

### Kegiatan & Informasi

| Fitur | Deskripsi |
|-------|-----------|
| **Dashboard** | Ringkasan pengumuman, jadwal terdekat, materi, dan progres pribadi. |
| **Berita IRMA** | Artikel dan kabar kegiatan yang bisa disimpan untuk dibaca nanti. |
| **Info Perlombaan** | Lomba Tahfidz, Seni, Bahasa, dan lainnya yang bisa diikuti anggota. |
| **Galeri Kegiatan** | Dokumentasi kegiatan IRMA di halaman publik. |
| **Pencarian Global** | Cari berita dan jadwal langsung dari halaman utama. |

### Komunitas

| Fitur | Deskripsi |
|-------|-----------|
| **Forum Diskusi** | Ruang diskusi real-time dengan indikator mengetik. |
| **Chat Pribadi** | Chat antaranggota yang saling mengikuti dan chat dengan instruktur, dengan status dibaca, edit, dan hapus pesan. |
| **Teman** | Ikuti anggota lain dan lihat profil publiknya. |
| **Peringkat** | Papan peringkat anggota berdasarkan XP. |
| **Asisten AI "Ci Irma"** | Asisten Islami berbasis Google Gemini untuk bimbingan, pertanyaan agama, dan bantuan belajar. |

### Gamifikasi

| Sumber XP | Poin |
|-----------|-----:|
| Menyelesaikan kuis | 50 |
| Mendaftar program | 40 |
| Presensi kajian | 25 |
| Mendapat badge | 100 |

Badge terbagi dalam kategori *learning*, *social*, *achievement*, *streak*, dan *special*. Level dihitung secara kumulatif dari total XP (lihat [`lib/gamification.ts`](lib/gamification.ts)).

## Alur Inti

**Notifikasi real-time** menyimpan data ke database lebih dulu, baru mengirimkannya lewat socket:

```text
API route ──▶ lib/notifications.ts      simpan notifikasi ke MySQL
                    │
                    ▼
          lib/socket-emit.ts            POST ke server.ts
                    │
                    ▼
   /__internal/push-notification        Socket.IO mengirim ke room pengguna
                    │
                    ▼
    lib/notification-provider.tsx       toast + badge di klien
```

**Chat dan forum** memakai pola hibrida: pesan disimpan lewat REST (`app/api/chat/**`), sedangkan event langsung seperti pesan baru, status mengetik, dan *last seen* berjalan lewat Socket.IO (`server.ts`, `lib/socket.tsx`).

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Bahasa | TypeScript 5 |
| Styling | Tailwind CSS 4, Radix UI, Lucide Icons |
| Animasi | Lenis (smooth scroll) |
| Autentikasi | Auth.js / NextAuth v5 (Credentials + Google), bcryptjs |
| Database | MySQL + Prisma ORM 6 |
| Real-time | Socket.IO 4 di custom server (`server.ts`) |
| AI | Google Gemini (`@google/genai`, model `gemini-2.5-flash-lite`) |
| Konten | `@uiw/react-md-editor`, `react-markdown` |

## Struktur Project

```text
irma-verse/
├── app/
│   ├── page.tsx            # Landing page publik
│   ├── auth/               # Masuk & daftar
│   ├── overview/           # Dashboard anggota
│   ├── academy/            # Dashboard instruktur
│   ├── admin/              # Panel admin (users, instructors, admins, feedback)
│   ├── schedule/           # Jadwal kajian
│   ├── materials/          # Rekapan materi & undangan
│   ├── quiz/               # Kuis & statistik
│   ├── programs/           # Program kurikulum
│   ├── news/               # Berita IRMA
│   ├── competitions/       # Info perlombaan
│   ├── chat-rooms/         # Forum diskusi
│   ├── friends/            # Teman & chat pribadi
│   ├── leaderboard/        # Papan peringkat
│   ├── level/              # Level & badge
│   ├── ai-assistant/       # Asisten AI
│   ├── u/[id]/             # Profil publik anggota
│   └── api/                # Route handler REST
├── components/ui/          # Komponen UI bersama
├── lib/                    # Auth, Prisma, socket, notifikasi, gamifikasi
├── prisma/
│   ├── schema.prisma       # Skema database (29 model)
│   ├── migrations/         # Riwayat migrasi
│   └── seed.ts             # Reset & isi data development
├── public/                 # Aset statis & unggahan (public/uploads)
├── scripts/                # Skrip diagnosis & migrasi data
├── proxy.ts                # Penjaga rute halaman berbasis cookie sesi
└── server.ts               # Custom server Next.js + Socket.IO
```

## Memulai

### Prasyarat

- Node.js 20 atau lebih baru
- MySQL 8 (atau MariaDB yang kompatibel)

### Instalasi

1. **Clone repository**

   ```bash
   git clone https://github.com/Raditt10/irma-verse.git
   cd irma-verse
   ```

2. **Install dependensi**

   ```bash
   npm install
   ```

3. **Buat file `.env`** di root project dan isi variabel pada bagian [Environment Variables](#environment-variables).

4. **Siapkan database**

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

   > `npm run db:seed` mengosongkan banyak tabel sebelum mengisi data. Jalankan hanya di database development.

5. **Jalankan server development**

   ```bash
   npm run dev
   ```

   Buka [http://localhost:3000](http://localhost:3000).

> [!NOTE]
> `npm run dev` menjalankan `server.ts`, yang menyatukan Next.js dan Socket.IO. Fitur chat, forum, dan notifikasi real-time hanya berjalan lewat perintah ini. `npm run dev:next` menjalankan Next.js saja tanpa socket.

## Environment Variables

| Variabel | Wajib | Keterangan |
|----------|:-----:|------------|
| `DATABASE_URL` | Ya | Connection string MySQL, misalnya `mysql://user:pass@localhost:3306/irmaverse`. |
| `AUTH_SECRET` | Ya | Secret untuk menandatangani sesi Auth.js. Buat dengan `npx auth secret`. |
| `AUTH_URL` | Ya | URL dasar aplikasi, misalnya `http://localhost:3000`. |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Tidak | Login dengan akun Google. |
| `GEMINI_API_KEY` | Tidak | Asisten AI. Tanpa ini, halaman asisten AI tidak dapat menjawab. |
| `SHADOW_DATABASE_URL` | Tidak | Database bayangan untuk `prisma migrate dev` bila user MySQL tidak boleh membuat database. |
| `PORT` | Tidak | Port `server.ts`, bawaan `3000`. |

## Scripts

| Perintah | Fungsi |
|----------|--------|
| `npm run dev` | Server development (Next.js + Socket.IO) |
| `npm run dev:savemem` | Sama seperti `dev`, dengan batas memori Node 4 GB |
| `npm run dev:next` | Next.js saja, tanpa fitur real-time |
| `npm run build` | Build produksi |
| `npm start` | Jalankan server produksi lewat `server.ts` |
| `npm run lint` | Cek kode dengan ESLint |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Buat & jalankan migrasi (development) |
| `npm run db:push` | Sinkronkan skema tanpa migrasi |
| `npm run db:studio` | Buka Prisma Studio |
| `npm run db:seed` | Reset & isi data development (destruktif) |

## Deployment

Aplikasi berjalan sebagai satu proses Node melalui custom server `server.ts`, sehingga halaman, API, dan Socket.IO berbagi port yang sama.

```bash
npm ci
npm run db:generate
npx prisma migrate deploy
npm run build
PORT=3000 npm start
```

Untuk produksi, jalankan dengan process manager seperti PM2 dan letakkan di belakang reverse proxy (Nginx) yang meneruskan koneksi WebSocket (`Upgrade` dan `Connection` header) agar Socket.IO tetap berfungsi. File unggahan disimpan di `public/uploads`, jadi pastikan folder ini persisten antar-deploy.

## Tim Pengembang

| Pengembang | GitHub |
|------------|--------|
| Raditt10 | [@Raditt10](https://github.com/Raditt10) |
| Fauzaroo01 | [@Fauzaroo01](https://github.com/Fauzaroo01) |

Terima kasih juga kepada seluruh [kontributor](https://github.com/Raditt10/irma-verse/graphs/contributors) dan pengurus IRMA Al-Hikmah.

## Hak Cipta

_© 2026 IRMAVerse - Hak cipta milik pengembang [Raditt10](https://github.com/Raditt10) dan [Fauzaroo01](https://github.com/Fauzaroo01)_

<div align="center">
<sub>Dibuat untuk IRMA Al-Hikmah · SMKN 13 Bandung.</sub>
</div>
