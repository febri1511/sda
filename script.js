/**
 * ============================================================
 * SCRIPT.JS - Sistem Manajemen Antrean Layanan
 * ============================================================
 * 
 * STRUKTUR DATA YANG DIGUNAKAN: QUEUE (Antrean)
 * PRINSIP: FIFO (First In First Out)
 * 
 * Penjelasan:
 * Queue adalah struktur data linear yang mengikuti prinsip FIFO,
 * artinya elemen yang pertama kali masuk (enqueue) akan menjadi
 * elemen yang pertama kali keluar (dequeue).
 * 
 * Analogi: Seperti antrean di loket, orang yang datang lebih dulu
 * akan dilayani lebih dulu.
 * 
 * ANALISIS KOMPLEKSITAS WAKTU:
 * - Enqueue (tambah antrean)  : O(1) - menambah di akhir array
 * - Dequeue (panggil antrean) : O(n) - shift elemen, elemen lain bergeser
 * - Lihat daftar antrean      : O(n) - iterasi seluruh elemen
 * - Hapus antrean tertentu    : O(n) - cari + splice
 * - Reset antrean             : O(1) - set array kosong
 * 
 * ============================================================
 */

// ==================== CLASS QUEUE ====================
/**
 * Class Queue - Implementasi struktur data Queue menggunakan Array
 * Mengikuti prinsip FIFO (First In First Out)
 */
class Queue {
    constructor() {
        // Array utama sebagai penyimpan elemen antrean
        this.items = [];
    }

    /**
     * ENQUEUE - Menambahkan elemen ke belakang antrean
     * Kompleksitas Waktu: O(1) - Amortized
     * Karena Array.push() menambahkan elemen di akhir array
     * tanpa perlu menggeser elemen lain
     * 
     * @param {Object} item - Objek pelanggan yang akan ditambahkan
     */
    enqueue(item) {
        this.items.push(item);
    }

    /**
     * DEQUEUE - Mengambil dan menghapus elemen terdepan dari antrean
     * Kompleksitas Waktu: O(n)
     * Karena Array.shift() menghapus elemen pertama dan menggeser
     * seluruh elemen yang tersisa ke indeks yang lebih rendah
     * 
     * @returns {Object|null} Elemen terdepan atau null jika kosong
     */
    dequeue() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items.shift();
    }

    /**
     * PEEK/FRONT - Melihat elemen terdepan tanpa menghapusnya
     * Kompleksitas Waktu: O(1)
     * Hanya mengakses indeks ke-0 dari array
     * 
     * @returns {Object|null} Elemen terdepan atau null jika kosong
     */
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items[0];
    }

    /**
     * IS EMPTY - Mengecek apakah antrean kosong
     * Kompleksitas Waktu: O(1)
     * 
     * @returns {boolean} true jika kosong, false jika tidak
     */
    isEmpty() {
        return this.items.length === 0;
    }

    /**
     * SIZE - Mengembalikan jumlah elemen dalam antrean
     * Kompleksitas Waktu: O(1)
     * 
     * @returns {number} Jumlah elemen
     */
    size() {
        return this.items.length;
    }

    /**
     * REMOVE BY ID - Menghapus elemen tertentu berdasarkan ID
     * Kompleksitas Waktu: O(n)
     * Karena perlu mencari posisi elemen (linear search)
     * kemudian splice() untuk menghapus dan menggeser elemen
     * 
     * @param {string} id - ID elemen yang akan dihapus
     * @returns {Object|null} Elemen yang dihapus atau null
     */
    removeById(id) {
        // Linear search untuk menemukan indeks elemen - O(n)
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            // Splice menghapus elemen dan menggeser elemen lain - O(n)
            return this.items.splice(index, 1)[0];
        }
        return null;
    }

    /**
     * GET ALL - Mendapatkan seluruh elemen (untuk display)
     * Kompleksitas Waktu: O(n) - membuat salinan array
     * 
     * @returns {Array} Salinan array antrean
     */
    getAll() {
        return [...this.items];
    }

    /**
     * CLEAR - Menghapus semua elemen dari antrean
     * Kompleksitas Waktu: O(1) - set array baru kosong
     */
    clear() {
        this.items = [];
    }
}

// ==================== INISIALISASI SISTEM ====================

// Instansiasi Queue untuk antrean aktif
const antreanAktif = new Queue();

// Array untuk menyimpan riwayat antrean yang sudah dipanggil
let riwayatAntrean = [];

// Counter untuk nomor antrean (auto-increment)
let nomorAntrean = 1;

// Variabel untuk menyimpan data yang sedang dilayani
let sedangDilayani = null;

// ==================== LOCAL STORAGE ====================
/**
 * Menyimpan seluruh state ke localStorage
 * Agar data tidak hilang saat halaman di-refresh
 */
function simpanKeStorage() {
    const data = {
        antrean: antreanAktif.getAll(),
        riwayat: riwayatAntrean,
        nomor: nomorAntrean,
        dilayani: sedangDilayani
    };
    localStorage.setItem('sistemAntrean', JSON.stringify(data));
}

/**
 * Memuat data dari localStorage saat halaman dimuat
 */
function muatDariStorage() {
    const data = localStorage.getItem('sistemAntrean');
    if (data) {
        const parsed = JSON.parse(data);

        // Restore antrean aktif
        if (parsed.antrean && Array.isArray(parsed.antrean)) {
            parsed.antrean.forEach(item => antreanAktif.enqueue(item));
        }

        // Restore riwayat
        if (parsed.riwayat && Array.isArray(parsed.riwayat)) {
            riwayatAntrean = parsed.riwayat;
        }

        // Restore counter nomor antrean
        if (parsed.nomor) {
            nomorAntrean = parsed.nomor;
        }

        // Restore data yang sedang dilayani
        if (parsed.dilayani) {
            sedangDilayani = parsed.dilayani;
        }
    }
}

// ==================== OPERASI ANTREAN ====================

/**
 * TAMBAH ANTREAN (ENQUEUE)
 * Menambahkan pelanggan baru ke belakang antrean
 * Implementasi prinsip FIFO: yang masuk duluan, dilayani duluan
 * 
 * @param {string} nama - Nama pelanggan
 * @param {string} layanan - Jenis layanan yang dipilih
 */
function tambahAntrean(nama, layanan) {
    // Buat objek pelanggan baru
    const pelanggan = {
        id: generateId(),
        nomor: nomorAntrean,
        nama: nama,
        layanan: layanan,
        waktuDaftar: new Date().toLocaleString('id-ID')
    };

    // ENQUEUE - Tambahkan ke belakang antrean (FIFO)
    antreanAktif.enqueue(pelanggan);

    // Increment counter nomor antrean
    nomorAntrean++;

    // Simpan ke localStorage dan perbarui tampilan
    simpanKeStorage();
    renderSemua();

    // Notifikasi
    tampilkanNotifikasi(`✅ ${nama} berhasil ditambahkan ke antrean (No. ${pelanggan.nomor})`);
}

/**
 * PANGGIL ANTREAN BERIKUTNYA (DEQUEUE)
 * Mengambil pelanggan terdepan dari antrean (FIFO)
 * Pelanggan yang PERTAMA masuk akan PERTAMA dipanggil
 */
function panggilBerikutnya() {
    if (antreanAktif.isEmpty()) {
        tampilkanNotifikasi('⚠️ Antrean kosong! Tidak ada yang bisa dipanggil.', 'warning');
        return;
    }

    // Jika ada yang sedang dilayani, pindahkan ke riwayat dulu
    if (sedangDilayani) {
        sedangDilayani.waktuSelesai = new Date().toLocaleString('id-ID');
        riwayatAntrean.push(sedangDilayani);
    }

    // DEQUEUE - Ambil elemen terdepan (FIFO: First In First Out)
    const dipanggil = antreanAktif.dequeue();
    dipanggil.waktuDipanggil = new Date().toLocaleString('id-ID');

    // Set sebagai yang sedang dilayani
    sedangDilayani = dipanggil;

    // Simpan dan render
    simpanKeStorage();
    renderSemua();

    tampilkanNotifikasi(`📣 Memanggil No. ${dipanggil.nomor} - ${dipanggil.nama}`);
}

/**
 * HAPUS/BATALKAN ANTREAN
 * Menghapus pelanggan tertentu dari antrean berdasarkan ID
 * Kompleksitas: O(n) karena perlu pencarian linear
 * 
 * @param {string} id - ID pelanggan yang akan dihapus
 */
function hapusAntrean(id) {
    const konfirmasi = confirm('Apakah Anda yakin ingin menghapus antrean ini?');
    if (!konfirmasi) return;

    // Hapus dari queue berdasarkan ID
    const dihapus = antreanAktif.removeById(id);

    if (dihapus) {
        simpanKeStorage();
        renderSemua();
        tampilkanNotifikasi(`🗑️ Antrean No. ${dihapus.nomor} - ${dihapus.nama} telah dihapus`);
    }
}

/**
 * RESET SEMUA ANTREAN
 * Menghapus seluruh data antrean, riwayat, dan counter
 * Kompleksitas: O(1)
 */
function resetAntrean() {
    const konfirmasi = confirm('⚠️ PERINGATAN: Semua data antrean akan dihapus!\nApakah Anda yakin?');
    if (!konfirmasi) return;

    // Clear semua data
    antreanAktif.clear();
    riwayatAntrean = [];
    nomorAntrean = 1;
    sedangDilayani = null;

    // Hapus dari localStorage
    localStorage.removeItem('sistemAntrean');

    // Render ulang
    renderSemua();
    tampilkanNotifikasi('🔄 Semua antrean telah direset');
}

// ==================== RENDER / TAMPILKAN DATA ====================

/**
 * Render semua komponen tampilan
 * Kompleksitas: O(n) - iterasi seluruh elemen
 */
function renderSemua() {
    renderAntreanAktif();
    renderRiwayat();
    renderSedangDilayani();
    renderStatistik();
}

/**
 * Render tabel antrean aktif
 * Kompleksitas: O(n) - iterasi seluruh elemen dalam queue
 */
function renderAntreanAktif() {
    const tbody = document.getElementById('bodyAntrean');
    const items = antreanAktif.getAll();

    if (items.length === 0) {
        tbody.innerHTML = '<tr class="no-data-row"><td colspan="5">Belum ada antrean</td></tr>';
        return;
    }

    // Iterasi O(n) untuk menampilkan setiap elemen
    tbody.innerHTML = items.map(item => `
        <tr>
            <td><strong>${String(item.nomor).padStart(3, '0')}</strong></td>
            <td>${item.nama}</td>
            <td>${item.layanan}</td>
            <td>${item.waktuDaftar}</td>
            <td>
                <button class="btn btn-warning" onclick="hapusAntrean('${item.id}')">
                    ❌ Hapus
                </button>
            </td>
        </tr>
    `).join('');
}

/**
 * Render tabel riwayat antrean
 * Kompleksitas: O(n)
 */
function renderRiwayat() {
    const tbody = document.getElementById('bodyRiwayat');

    if (riwayatAntrean.length === 0) {
        tbody.innerHTML = '<tr class="no-data-row"><td colspan="5">Belum ada riwayat</td></tr>';
        return;
    }

    // Tampilkan riwayat dari yang terbaru
    tbody.innerHTML = [...riwayatAntrean].reverse().map(item => `
        <tr>
            <td><strong>${String(item.nomor).padStart(3, '0')}</strong></td>
            <td>${item.nama}</td>
            <td>${item.layanan}</td>
            <td>${item.waktuDaftar}</td>
            <td>${item.waktuDipanggil || item.waktuSelesai || '-'}</td>
        </tr>
    `).join('');
}

/**
 * Render kartu "Sedang Dipanggil"
 */
function renderSedangDilayani() {
    const container = document.getElementById('currentServing');

    if (!sedangDilayani) {
        container.innerHTML = '<p class="no-data">Belum ada antrean dipanggil</p>';
        return;
    }

    container.innerHTML = `
        <span class="serving-number">${String(sedangDilayani.nomor).padStart(3, '0')}</span>
        <span class="serving-name">${sedangDilayani.nama}</span>
        <span class="serving-service">${sedangDilayani.layanan}</span>
    `;
}

/**
 * Render statistik antrean
 */
function renderStatistik() {
    document.getElementById('totalAntrean').textContent = 
        antreanAktif.size() + riwayatAntrean.length + (sedangDilayani ? 1 : 0);
    document.getElementById('sudahDilayani').textContent = riwayatAntrean.length;
    document.getElementById('belumDilayani').textContent = antreanAktif.size();
}

// ==================== UTILITAS ====================

/**
 * Generate ID unik untuk setiap pelanggan
 * @returns {string} ID unik
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Tampilkan notifikasi sementara
 * @param {string} pesan - Pesan notifikasi
 * @param {string} tipe - Tipe notifikasi (success/warning/error)
 */
function tampilkanNotifikasi(pesan, tipe = 'success') {
    // Hapus notifikasi sebelumnya jika ada
    const existing = document.querySelector('.notifikasi');
    if (existing) existing.remove();

    // Buat elemen notifikasi
    const notif = document.createElement('div');
    notif.className = `notifikasi notifikasi-${tipe}`;
    notif.textContent = pesan;
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: fadeIn 0.3s ease-out;
        max-width: 350px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        background: ${tipe === 'warning' ? '#dd6b20' : tipe === 'error' ? '#e53e3e' : '#38a169'};
    `;

    document.body.appendChild(notif);

    // Hapus setelah 3 detik
    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transition = 'opacity 0.3s';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// ==================== EVENT LISTENERS ====================

// Event: Form submit untuk tambah antrean
document.getElementById('formAntrean').addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = document.getElementById('namaPelanggan').value.trim();
    const layanan = document.getElementById('jenisLayanan').value;

    if (!nama || !layanan) {
        tampilkanNotifikasi('⚠️ Mohon lengkapi semua field!', 'warning');
        return;
    }

    // Panggil fungsi enqueue
    tambahAntrean(nama, layanan);

    // Reset form
    this.reset();
    document.getElementById('namaPelanggan').focus();
});

// Event: Tombol panggil berikutnya (dequeue)
document.getElementById('btnPanggil').addEventListener('click', panggilBerikutnya);

// Event: Tombol reset
document.getElementById('btnReset').addEventListener('click', resetAntrean);

// ==================== INISIALISASI SAAT HALAMAN DIMUAT ====================
document.addEventListener('DOMContentLoaded', function() {
    // Muat data dari localStorage
    muatDariStorage();
    
    // Render seluruh tampilan
    renderSemua();

    console.log('===========================================');
    console.log('Sistem Manajemen Antrean Layanan');
    console.log('Struktur Data: Queue (FIFO)');
    console.log('===========================================');
    console.log('Operasi yang tersedia:');
    console.log('- Enqueue (Tambah)  : O(1)');
    console.log('- Dequeue (Panggil) : O(n)');
    console.log('- Peek (Lihat depan): O(1)');
    console.log('- Remove by ID      : O(n)');
    console.log('- Clear (Reset)     : O(1)');
    console.log('===========================================');
});
