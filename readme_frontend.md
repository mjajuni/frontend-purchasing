# Frontend – Procurement App

Frontend ini merupakan bagian **client-side** dari aplikasi _Procurement / Purchasing_ yang digunakan untuk mencatat pembelian barang dari supplier.

Aplikasi frontend dibuat **sesuai ketentuan coding test**, tanpa menggunakan framework JavaScript modern.

---

## 🛠 Tech Stack

- **JavaScript (Vanilla)**
- **jQuery**
  - DOM Manipulation
  - AJAX Request
- **TailwindCSS (CDN)** – Styling UI
- **SweetAlert2** – Alert, Error & Success Notification
- **LocalStorage** – Penyimpanan JWT Token

❌ Tidak menggunakan React, Vue, Svelte, atau framework modern lainnya.

---

## 📂 Struktur Folder

```
frontend/
├── index.html          # Login page
├── dashboard.html      # Inventory, cart, dan purchasing
└── js/
    ├── api.js          # Reusable AJAX wrapper
    ├── auth.js         # Login logic
    ├── items.js        # Load inventory
    └── purchasing.js  # Cart & purchasing logic
```

---

## 🔐 Authentication Flow

1. User login melalui halaman **Login** (`index.html`)
2. Frontend mengirim request ke API:
   ```http
   POST /auth/login
   ```
3. Backend mengembalikan JWT Token
4. Token disimpan di `localStorage`
5. User diarahkan ke halaman **Dashboard**
6. Jika token tidak tersedia, user otomatis diarahkan kembali ke halaman login

---

## 📦 Inventory & Cart Flow

### Inventory

- Frontend memanggil API:
  ```http
  GET /api/items
  ```
- Data inventory (nama barang, stok, harga) ditampilkan ke dalam tabel

### Cart (Keranjang)

1. User mengisi:
   - Supplier ID
   - Item ID
   - Quantity
2. Klik tombol **Tambah Item**
3. Item dimasukkan ke cart (client-side / belum dikirim ke server)
4. User dapat:
   - Menambahkan lebih dari satu item
   - Menghapus item dari cart (menggunakan event delegation)

---

## 🧾 Submit Purchase Order

- Saat tombol **Submit Order** ditekan, seluruh isi cart dikirim ke backend dalam **satu request JSON**:

```json
{
  "supplier_id": 1,
  "details": [
    { "item_id": 1, "qty": 2 },
    { "item_id": 2, "qty": 1 }
  ]
}
```

- Backend memproses transaksi menggunakan database transaction (ACID)
- Frontend menampilkan hasil response menggunakan SweetAlert2

---

## ✨ Frontend Bonus Implementation

✔ Client-side Cart (multi item sebelum submit)
✔ Event Delegation (hapus item pada cart yang dibuat secara dinamis)
✔ Reusable AJAX Wrapper (`api.js`)
✔ JWT Authorization otomatis di setiap request
✔ UX Feedback menggunakan SweetAlert2
✔ Basic Form Validation
✔ Auth Guard & Logout

---

## ▶️ Cara Menjalankan Frontend

### 1. Jalankan Backend terlebih dahulu

```bash
go run cmd/main.go
```

Pastikan backend berjalan di:

```
http://localhost:3000
```

---

### 2. Jalankan Frontend (Static HTML)

**Rekomendasi (VS Code Live Server):**

- Klik kanan `index.html`
- Pilih **Open with Live Server**

Atau menggunakan Python:

```bash
python -m http.server 5500
```

Buka browser:

```
http://localhost:5500/index.html
```

---

## 📝 Catatan

- Frontend dibuat sederhana dan fokus pada fungsionalitas sesuai scope coding test
- Fokus utama pada integrasi API, alur data, dan UX dasar
- Untuk kebutuhan production, frontend dapat dikembangkan lebih lanjut menggunakan framework modern

---

**Author:** Muhamad Jajuni
