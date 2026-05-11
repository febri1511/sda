# 🏥 Sistem Manajemen Antrean Layanan

## Proyek Akhir Mata Kuliah Struktur Data dan Algoritma

---

## 📋 Deskripsi Sistem

Sistem Manajemen Antrean Layanan adalah aplikasi web yang digunakan untuk mengelola antrean pelanggan pada layanan publik seperti klinik, loket kampus, atau customer service. Sistem ini mengimplementasikan struktur data **Queue** dengan prinsip **FIFO (First In First Out)** sebagai konsep utama.

Aplikasi ini dibangun menggunakan HTML, CSS, dan JavaScript murni tanpa framework, sehingga mudah dijalankan langsung di browser tanpa perlu backend atau server.

---

## ✨ Fitur Sistem

| No | Fitur | Deskripsi |
|----|-------|-----------|
| 1 | Tambah Antrean | Menambahkan pelanggan baru ke belakang antrean (Enqueue) |
| 2 | Panggil Berikutnya | Memanggil pelanggan terdepan dari antrean (Dequeue) |
| 3 | Lihat Daftar Antrean | Menampilkan seluruh antrean aktif dalam tabel |
| 4 | Hapus/Batalkan Antrean | Menghapus pelanggan tertentu dari antrean |
| 5 | Riwayat Antrean | Menampilkan daftar pelanggan yang sudah dipanggil |
| 6 | Reset Antrean | Menghapus seluruh data antrean dan memulai dari awal |
| 7 | Kartu Sedang Dipanggil | Menampilkan nomor dan nama pelanggan yang sedang dilayani |
| 8 | Statistik | Menampilkan total antrean, sudah dilayani, dan menunggu |
| 9 | Penyimpanan Lokal | Data tersimpan di localStorage, tidak hilang saat refresh |
| 10 | Responsif | Tampilan menyesuaikan untuk laptop dan HP |

---

## 🗂️ Struktur Data yang Digunakan

### Queue (Antrean)

Queue adalah struktur data linear yang mengikuti prinsip **FIFO (First In First Out)**, yaitu elemen yang pertama kali masuk akan menjadi elemen yang pertama kali keluar.

```
ENQUEUE (masuk dari belakang)
    ↓
[Pelanggan 1] → [Pelanggan 2] → [Pelanggan 3] → [Pelanggan 4]
    ↑
DEQUEUE (keluar dari depan)
```

#### Operasi Queue yang Diimplementasikan:

| Operasi | Method | Deskripsi |
|---------|--------|-----------|
| Enqueue | `enqueue(item)` | Menambahkan elemen di belakang antrean |
| Dequeue | `dequeue()` | Mengambil dan menghapus elemen terdepan |
| Peek | `peek()` | Melihat elemen terdepan tanpa menghapus |
| isEmpty | `isEmpty()` | Mengecek apakah antrean kosong |
| Size | `size()` | Mengembalikan jumlah elemen |
| Remove | `removeById(id)` | Menghapus elemen berdasarkan ID |
| Clear | `clear()` | Menghapus semua elemen |
| Get All | `getAll()` | Mendapatkan seluruh elemen |

---

## ⚙️ Algoritma yang Digunakan

### 1. Algoritma FIFO (First In First Out)

Prinsip utama sistem antrean ini adalah FIFO:
- **Pelanggan yang datang lebih dulu** akan **dilayani lebih dulu**
- Penambahan antrean selalu di **belakang** (enqueue)
- Pemanggilan antrean selalu dari **depan** (dequeue)

### 2. Linear Search

Digunakan saat menghapus antrean tertentu berdasarkan ID:
- Melakukan pencarian dari elemen pertama hingga ditemukan
- Kompleksitas: O(n)

### 3. Algoritma Penyimpanan (Persistence)

Data disimpan ke `localStorage` setiap kali ada perubahan state, dan dimuat kembali saat halaman dibuka.

---

## 📐 Analisis Kompleksitas Waktu (Big O)

| Operasi | Kompleksitas | Penjelasan |
|---------|:------------:|------------|
| **Enqueue** (tambah antrean) | **O(1)** | `Array.push()` menambahkan elemen di akhir array tanpa menggeser elemen lain |
| **Dequeue** (panggil antrean) | **O(n)** | `Array.shift()` menghapus elemen pertama, elemen lain harus bergeser ke kiri |
| **Peek** (lihat depan) | **O(1)** | Hanya mengakses `array[0]` |
| **isEmpty** (cek kosong) | **O(1)** | Hanya mengecek `array.length` |
| **Size** (jumlah) | **O(1)** | Hanya membaca properti `length` |
| **Remove by ID** (hapus) | **O(n)** | Linear search + splice (pencarian + penghapusan) |
| **Get All** (lihat daftar) | **O(n)** | Iterasi/copy seluruh elemen untuk ditampilkan |
| **Clear** (reset) | **O(1)** | Set array baru kosong |

### Catatan:
- **O(1)** = Waktu konstan, tidak terpengaruh jumlah data
- **O(n)** = Waktu linear, bertambah sebanding jumlah data
- Untuk implementasi yang lebih optimal, `dequeue` bisa menggunakan pendekatan Linked List agar menjadi O(1)

---

## 🚀 Cara Menjalankan Program

### Prasyarat
- Browser modern (Chrome, Firefox, Edge, Safari)
- Tidak memerlukan server atau instalasi apapun

### Langkah-langkah:
1. **Download** atau **clone** repository ini
   ```bash
   git clone https://github.com/febri1511/sda.git
   ```

2. **Buka folder** proyek
   ```bash
   cd sda
   ```

3. **Buka file `index.html`** di browser
   - Double-click file `index.html`, atau
   - Klik kanan → Open with → Browser, atau
   - Ketik di address bar: `file:///path/to/index.html`

4. **Mulai gunakan** sistem antrean!

### Struktur Folder:
```
sda/
├── index.html      # Halaman utama website
├── style.css       # Stylesheet / desain tampilan
├── script.js       # Logika program & implementasi Queue
└── README.md       # Dokumentasi proyek (file ini)
```

---

## 🧪 Skenario Pengujian

### Skenario 1: Tambah Antrean (Enqueue)
| Langkah | Aksi | Hasil yang Diharapkan |
|---------|------|----------------------|
| 1 | Isi nama "Budi" dan pilih layanan "Pendaftaran" | Form terisi |
| 2 | Klik tombol "Tambah ke Antrean" | Budi muncul di tabel antrean dengan No. 001 |
| 3 | Tambah "Ani" dengan layanan "Konsultasi" | Ani muncul di tabel dengan No. 002 |
| 4 | Tambah "Citra" dengan layanan "Pembayaran" | Citra muncul di tabel dengan No. 003 |

### Skenario 2: Panggil Antrean (Dequeue - FIFO)
| Langkah | Aksi | Hasil yang Diharapkan |
|---------|------|----------------------|
| 1 | Klik "Panggil Berikutnya" | Budi (No. 001) dipanggil karena masuk pertama (FIFO) |
| 2 | Kartu "Sedang Dipanggil" menampilkan No. 001 | ✅ |
| 3 | Klik "Panggil Berikutnya" lagi | Ani (No. 002) dipanggil |
| 4 | Budi masuk ke tabel riwayat | ✅ |

### Skenario 3: Hapus Antrean
| Langkah | Aksi | Hasil yang Diharapkan |
|---------|------|----------------------|
| 1 | Klik "Hapus" pada salah satu antrean | Muncul konfirmasi |
| 2 | Klik "OK" pada konfirmasi | Antrean terhapus dari tabel |

### Skenario 4: Reset Antrean
| Langkah | Aksi | Hasil yang Diharapkan |
|---------|------|----------------------|
| 1 | Klik "Reset Semua Antrean" | Muncul peringatan konfirmasi |
| 2 | Klik "OK" | Semua data terhapus, nomor kembali ke 001 |

### Skenario 5: Persistensi Data
| Langkah | Aksi | Hasil yang Diharapkan |
|---------|------|----------------------|
| 1 | Tambah beberapa antrean | Data tersimpan |
| 2 | Refresh halaman (F5) | Data masih ada (tersimpan di localStorage) |

---

## 📝 Format Logbook Anggota

| Tanggal | Nama Anggota | Aktivitas | Keterangan |
|---------|--------------|-----------|------------|
| DD/MM/YYYY | Nama | Membuat struktur HTML | Selesai |
| DD/MM/YYYY | Nama | Membuat desain CSS responsif | Selesai |
| DD/MM/YYYY | Nama | Implementasi Queue & FIFO | Selesai |
| DD/MM/YYYY | Nama | Implementasi localStorage | Selesai |
| DD/MM/YYYY | Nama | Testing & debugging | Selesai |
| DD/MM/YYYY | Nama | Membuat dokumentasi | Selesai |
| DD/MM/YYYY | Nama | Persiapan demo & presentasi | Selesai |

---

## 🎯 Kesimpulan

Proyek ini mendemonstrasikan penggunaan **struktur data Queue** dengan prinsip **FIFO (First In First Out)** dalam konteks nyata yaitu sistem manajemen antrean layanan. Implementasi menggunakan:

- **Class Queue** sebagai abstraksi struktur data
- **Array** sebagai underlying data structure
- **localStorage** untuk persistensi data di browser
- **HTML/CSS/JS** untuk antarmuka pengguna yang interaktif

Sistem ini membuktikan bahwa konsep struktur data dan algoritma dapat diterapkan secara langsung dalam pembuatan aplikasi yang bermanfaat di kehidupan sehari-hari.

---

## 📜 Lisensi

Proyek ini dibuat untuk keperluan akademis - Mata Kuliah Struktur Data dan Algoritma.

---

*Dibuat dengan ❤️ untuk Proyek Akhir SDA 2026*
