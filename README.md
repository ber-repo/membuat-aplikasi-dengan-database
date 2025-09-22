# Sistem Manajemen Keuangan

Aplikasi full-stack sederhana untuk mengelola catatan keuangan. Dibangun dengan backend FastAPI dan frontend React, menggunakan database PostgreSQL.

## Fitur

- ✅ **Operasi CRUD**: Buat, Baca, Perbarui, Hapus catatan keuangan
- ✅ **Kategori Transaksi**: Kategori yang telah ditentukan untuk pemasukan dan pengeluaran
- ✅ **Filter**: Filter catatan berdasarkan jenis transaksi dan kategori
- ✅ **UI Responsif**: Komponen Material-UI dengan desain modern
- ✅ **REST API**: Endpoint API yang terdokumentasi dengan baik
- ✅ **Validasi Data**: Validasi input di frontend dan backend
- ✅ **Format Rupiah**: Menampilkan mata uang dalam format Rupiah Indonesia

## Stack

### Backend
- **FastAPI**: Framework web Python modern
- **SQLAlchemy**: SQL toolkit dan ORM
- **PostgreSQL**: Database relasional
- **Pydantic**: Validasi data menggunakan type annotations Python
- **Uvicorn**: Implementasi server ASGI

### Frontend
- **React 18**: Library JavaScript untuk membangun user interface
- **TypeScript**: Superset JavaScript dengan typing
- **Material-UI (MUI)**: Framework UI React
- **Axios**: HTTP client untuk request API
- **Date-fns**: Library utilitas tanggal

## Endpoint API

### Catatan Keuangan
- `GET /api/v1/records` - Ambil semua catatan keuangan (dengan filter opsional)
- `POST /api/v1/records` - Buat catatan keuangan baru
- `GET /api/v1/records/{record_id}` - Ambil catatan keuangan spesifik
- `PUT /api/v1/records/{record_id}` - Perbarui catatan keuangan
- `DELETE /api/v1/records/{record_id}` - Hapus catatan keuangan

## Kategori Tersedia

### Kategori Pemasukan
- Gaji
- Freelance
- Investasi
- Bisnis
- Bonus
- Dividen
- Pendapatan Lainnya

### Kategori Pengeluaran
- Makanan
- Minuman
- Transportasi
- Hiburan
- Kesehatan
- Belanja
- Pendidikan
- Pengeluaran Lainnya

## Instalasi & Setup

### Prasyarat
- Python 3.8+
- Node.js 16+
- PostgreSQL 12+

### Setup Database

1. Install PostgreSQL dan buat database:
```sql
CREATE DATABASE financial_db;
CREATE USER financial_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE financial_db TO financial_user;
```

### Setup Backend

1. Navigasi ke direktori backend:
```bash
cd backend
```

2. Buat virtual environment:
```bash
python -m venv venv
source venv/bin/activate 
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Buat file environment:
```bash
cp .env.example .env
```

5. Update file `.env` dengan kredensial database Anda:
```
DATABASE_URL=postgresql://postgres:your_password@localhost/financial_db
API_HOST=0.0.0.0
API_PORT=8000
```

6. Jalankan aplikasi:
```bash
uvicorn main:app --reload
```

Backend API akan tersedia di `http://localhost:8000`
- Dokumentasi API: `http://localhost:8000/docs`

### Setup Frontend

1. Navigasi ke direktori frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Jalankan development server:
```bash
npm start
```

Frontend aplikasi akan tersedia di `http://localhost:3000`

## Panduan Penggunaan

### Menambah Catatan Keuangan
1. Navigasi ke tab "Tambah Catatan"
2. Isi formulir dengan:
   - Judul (wajib)
   - Deskripsi (opsional)
   - Jumlah (wajib, angka positif dalam Rupiah)
   - Jenis Transaksi (Pemasukan/Pengeluaran)
   - Kategori (kategori yang telah ditentukan berdasarkan jenis transaksi)
   - Tanggal (wajib)
3. Klik "Tambah Catatan" untuk menyimpan

### Melihat Catatan
1. Navigasi ke tab "Lihat Catatan"
2. Gunakan filter untuk mempersempit hasil:
   - Filter berdasarkan jenis transaksi (Pemasukan/Pengeluaran/Semua)
   - Filter berdasarkan nama kategori
3. Gunakan aksi pada tabel:
   - Edit: Klik ikon edit untuk mengubah catatan
   - Hapus: Klik ikon hapus untuk menghapus catatan

## Contoh Data

### Contoh Catatan Pemasukan
- Judul: "Gaji Bulanan"
- Kategori: "Gaji"
- Jumlah: Rp 5.000.000

### Contoh Catatan Pengeluaran
- Judul: "Makan Siang"
- Kategori: "Makanan"
- Jumlah: Rp 25.000

## Contoh API

### Membuat Catatan Keuangan
```bash
curl -X POST "http://localhost:8000/api/v1/records" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Makan Siang",
    "description": "Beli makan di luar",
    "amount": 25000,
    "transaction_type": "expense",
    "category": "Makanan",
    "date": "2025-09-22T12:00:00+07:00"
  }'
```
