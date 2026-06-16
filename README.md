# React Loading, Success, and Error State Lab

## Deskripsi Proyek

Proyek ini merupakan implementasi manajemen state pada React untuk mensimulasikan proses pengambilan data dari API. Aplikasi menampilkan tiga kondisi utama:

* Loading State (saat data sedang dimuat)
* Success State (saat data berhasil diterima)
* Error State (saat terjadi kegagalan pengambilan data)

Data diperoleh dari fungsi API tiruan (`fetchMockData`) yang menggunakan `Promise` dan `setTimeout` untuk mensimulasikan keterlambatan jaringan selama 2 detik.

---

## Fitur

* Menggunakan React Hooks (`useState`)
* Simulasi API menggunakan Promise
* Menampilkan spinner saat loading
* Menampilkan data profil saat berhasil
* Menampilkan pesan error saat gagal
* Tombol **Coba Lagi** untuk melakukan request ulang
* Conditional Rendering berdasarkan status aplikasi

---

## Struktur Proyek

```text
src/
│
├── components/
│   ├── Loader.jsx
│   ├── ErrorView.jsx
│   └── ProfileCard.jsx
│
├── UserProfile.jsx
├── App.jsx
├── main.jsx
└── index.css
```

---

## Teknologi yang Digunakan

* React
* Vite
* JavaScript (ES6+)
* CSS

---

## Cara Menjalankan Proyek

### 1. Clone Repository

```bash
git clone https://github.com/username/react-loading-lab.git
```

### 2. Masuk ke Folder Project

```bash
cd react-loading-lab
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan pada:

```text
http://localhost:5173
```

---

## Cara Penggunaan

1. Klik tombol **Ambil Data User**.
2. Aplikasi akan menampilkan spinner loading selama 2 detik.
3. Setelah proses selesai:

   * Data profil akan muncul jika request berhasil.
   * Pesan error akan muncul jika request gagal.
4. Jika terjadi error, klik tombol **Coba Lagi** untuk mengulangi proses.

---

## Implementasi State

| State     | Tipe        | Default |
| --------- | ----------- | ------- |
| isLoading | boolean     | false   |
| data      | object/null | null    |
| error     | string/null | null    |

---

## Simulasi API

Fungsi `fetchMockData()` menggunakan Promise dan menghasilkan keberhasilan atau kegagalan secara acak menggunakan:

```javascript
Math.random() > 0.5
```

Hal ini memungkinkan aplikasi menampilkan kedua kondisi (success dan error) untuk keperluan pembelajaran.

---

## Hasil yang Diharapkan

* Loading State tampil ketika request berjalan.
* Success State tampil ketika data berhasil diterima.
* Error State tampil ketika request gagal.
* Retry Button dapat digunakan untuk mencoba kembali request yang gagal.
