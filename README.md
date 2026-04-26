# 🚀 Dockerized Flask-Redis App with Nginx Reverse Proxy

Proyek ini adalah implementasi sistem multi-container menggunakan **Docker Compose** untuk membangun aplikasi web yang memiliki fitur *visitor counter* (penghitung kunjungan).

## Author
- Name : Anisa Fitriyani
- NIM : 0110224145

## 📋 Komponen Sistem
- **Flask (Python)**: Web framework utama.
- **Redis**: Penyimpan data counter (In-memory database).
- **Nginx**: Reverse Proxy untuk meneruskan request ke aplikasi.

---

## 🚀 Cara Menjalankan (Usage Guide)

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di komputer Anda:

### 1. Persiapan
Pastikan Anda sudah menginstal **Docker** dan **Docker Compose** di perangkat Anda. Jika menggunakan Windows, pastikan Docker Desktop dalam keadaan *Running*.

### 2. Jalankan Aplikasi
Buka terminal atau CMD di dalam folder proyek ini, lalu ketik perintah berikut:

```bash
docker compose up -d
