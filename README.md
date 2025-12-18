# Backend API – Public API Sync & Dashboard

Backend API ini dibuat menggunakan **Node.js, Express, dan Sequelize** untuk mengonsumsi **API publik**, menyimpan data ke database, menyediakan **CRUD**, fitur **sinkronisasi data**, serta **dashboard analitik sederhana**.

---

## Teknologi yang Digunakan

- Node.js
- Express.js
- Sequelize ORM
- Axios (HTTP Client)
- Database Relational (MySQL)

## Tujuan
- Mengonsumsi API publik
- Menyimpan data ke database secara terstruktur
- Menyediakan manajemen data (CRUD)
- Menyediakan fitur sinkronisasi data
- Menampilkan data analitik sederhana

---

## API Publik
Sumber data:
```
https://dummyjson.com/products
```
Data utama yang digunakan:
- ID produk
- Nama produk
- Kategori
- Harga

---

## Struktur Data Item
Field utama pada data item:
- `external_id` : ID dari API publik / input manual (anti-duplikasi)
- `name` : Nama item
- `category` : Kategori item
- `value` : Nilai / harga
- `date` : Tanggal representatif data
- `createdAt`, `updatedAt`

---

## Fitur API

### 1. Manajemen Data (CRUD)
- `GET /api/items` → Ambil semua data (default sorting `updatedAt DESC`)
- `POST /api/items` → Tambah data manual
- `PUT /api/items/:id` → Update data
- `DELETE /api/items/:id` → Hapus data

---

### 2. Sinkronisasi Data (Sync)
- `POST /api/sync`

Fungsi sync:
- Mengambil data terbaru dari API publik
- Update data jika sudah ada
- Mencegah duplikasi data
- Mencatat waktu sinkronisasi terakhir

- `GET /api/sync/status` → Ambil waktu sync terakhir

---

### 3. Dashboard Analitik
- `GET /api/dashboard/stats`

Menyediakan:
- Distribusi data per kategori
- Total nilai per tanggal
- Ringkasan statistik (total data, total nilai, kategori terbanyak, data terakhir)

Mendukung filter tanggal:
```
?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
```

---