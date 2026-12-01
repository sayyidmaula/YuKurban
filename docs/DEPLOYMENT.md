# Panduan Deployment Free Tier YuKurban (Render + Neon PostgreSQL)

Panduan langkah demi langkah untuk melakukan deploy aplikasi **YuKurban** secara live ke internet menggunakan akun gratis (**Free Tier**, tanpa kartu kredit / *zero cost*).

---

## Ringkasan Layanan yang Digunakan

| Layanan | Fungsi | Biaya | Batasan Free Tier |
| :--- | :--- | :--- | :--- |
| **Render** | Web Service (Docker Container: PHP 8.3 + Nginx) | $0 (Gratis) | 512 MB RAM, 0.1 vCPU, tanpa kartu kredit, lokasi Singapore/Oregon/Frankfurt |
| **Neon.tech** | Managed Serverless PostgreSQL Database | $0 (Gratis) | 0.5 GB storage, komputasi fleksibel, tidak kedaluwarsa (permanen) |
| **Cloudflare** | DNS, SSL Otomatis, CDN Cache, Edge Protection | $0 (Gratis) | Bandwidth & requests tak terbatas |
| **GitHub Actions** | Otomasi Scheduler / Cron & Keep-Alive | $0 (Gratis) | 2.000 menit build gratis per bulan |

---

## Langkah 1: Buat Database Gratis di Neon.tech

1. Buka [https://neon.tech](https://neon.tech) dan login dengan akun GitHub Anda.
2. Klik **Create Project**:
   - Project Name: `yukurban-db`
   - Region: Pilih **AWS Asia Pacific (Singapore)** untuk latensi terbaik.
3. Setelah database terbuat, salin **Postgres connection string**:
   ```text
   postgres://[user]:[password]@[endpoint].ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```
4. Salin juga nilai detailnya:
   - `DB_CONNECTION=pgsql`
   - `DB_HOST=[endpoint].ap-southeast-1.aws.neon.tech`
   - `DB_PORT=5432`
   - `DB_DATABASE=neondb`
   - `DB_USERNAME=[user]`
   - `DB_PASSWORD=[password]`

---

## Langkah 2: Deploy ke Render (Free Web Service)

1. Buka [https://dashboard.render.com](https://dashboard.render.com) dan login menggunakan akun GitHub Anda (**Tanpa Kartu Kredit**).
2. Klik tombol **New +** -> Pilih **Blueprint** (atau **Web Service**).
   - Sambungkan repositori: `sayyidmaula/YuKurban`.
   - Render akan otomatis membaca file `render.yaml` di root direktori.
3. Di bagian konfigurasi **Environment Variables**, pastikan variabel berikut terisi:
   - `APP_NAME`: `YuKurban`
   - `APP_ENV`: `production`
   - `APP_DEBUG`: `false`
   - `APP_KEY`: *[Bisa di-generate otomatis oleh Render atau salin dari .env lokal Anda]*
   - `DB_CONNECTION`: `pgsql`
   - `DB_HOST`: *[Host Neon Anda]*
   - `DB_PORT`: `5432`
   - `DB_DATABASE`: `neondb`
   - `DB_USERNAME`: *[Username Neon]*
   - `DB_PASSWORD`: *[Password Neon]*
   - `RUN_SEEDER`: `true` *(Menjalankan seeder akun demo & data hewan kurban saat container pertama kali aktif)*
   - `SESSION_DRIVER`: `database`
   - `CACHE_STORE`: `database`
   - `QUEUE_CONNECTION`: `database`
   - `LOG_CHANNEL`: `stderr`
4. Pilih **Instance Type**: **Free** (512MB RAM).
5. Klik **Apply** / **Deploy Web Service**.
6. Render akan menjalankan proses build multi-stage Docker (kompilasi aset Vite React PWA + PHP 8.3 FPM).

---

## Langkah 3: Menjaga Aplikasi Tetap Bangun & Menjalankan Cron (GitHub Actions)

Render Free Tier akan menonaktifkan container jika tidak ada pengunjung selama 15 menit (cold start ~40 detik). Untuk mengatasinya:

1. Buka repositori GitHub Anda -> **Settings** -> **Secrets and variables** -> **Actions**.
2. Buat repository secret baru dengan nama `APP_URL`.
3. Masukkan URL aplikasi Render Anda (contoh: `https://yukurban-app.onrender.com`).
4. File `.github/workflows/scheduler.yml` yang sudah ada akan otomatis melakukan ping setiap 15 menit, menjaga service tetap hangat dan aktif.

---

## Akun Demo Default (Dari DatabaseSeeder)

Setelah build dan seeding selesai, Anda dapat login menggunakan:

- **Admin (Filament Panel di `/admin`)**:
  - Email: `admin@yukurban.test`
  - Password: `password`
- **Peternak (Dashboard di `/peternak`)**:
  - Email: `peternak1@yukurban.test`
  - Password: `password`
- **Penabung**:
  - Email: `penabung1@yukurban.test`
  - Password: `password`
