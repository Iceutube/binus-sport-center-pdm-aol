# BINUS Sport Center @Malang — Facility Reservation Prototype

Prototype interaktif reservasi fasilitas olahraga BINUS University @Malang (Next.js + React, tanpa database — seluruh state berjalan di memori browser).

## Live Website
Langsung buka dan coba prototype-nya di browser tanpa perlu install apa pun:

👉 **[Buka BINUS Sport Center @Malang](https://binus-sport-center.vercel.app)** (`https://binus-sport-center.vercel.app`)

## Jalankan Secara Lokal (Opsional)

### Opsi 1 — Paling Cepat (Windows)
Double-click **`start.bat`** di folder ini. Script otomatis install dependency (jika belum ada), menjalankan server Next.js, dan membuka **http://localhost:3000** di browser.

### Opsi 2 — Lewat Terminal
```bash
npm install
npm run dev
```
Lalu buka **http://localhost:3000**.

## Automated Check
```bash
npm test       # Cek logic conflict engine (FR-03.3, maintenance, slot count, booking ID)
npm run check  # Jalankan npm test + production build Next.js
```

## Akun Demo (BINUS SSO)
Klik pill profil di pojok kanan atas (`FF Fadillah [STUDENT]`) untuk ganti persona. Password semua akun: **`binus123`**

| User ID | Nama | Role | Status |
| --- | --- | --- | --- |
| `2702210481` | Fadillah Fahri Putra | `STUDENT` | `ACTIVE` |
| `LEC-012` | Dr. Milkha Taufiq | `LECTURER` | `ACTIVE` |
| `ADM-001` | Admin Sport Center | `ADMIN` | `ACTIVE` |
| `2702299999` | Test Inactive User | `STUDENT` | `INACTIVE` |

## Checklist Skenario Testing Manual
1. **Home & Filter Arena**: Coba filter `All 5 Sports` / `Indoor Courts` / `Outdoor Fields` dan Quick Search `Check Slots →`.
2. **Deteksi Bentrok (FR-03.3)**: Sebagai Fadillah (`STUDENT`), pilih **Basketball Arena** tanggal **Tomorrow** lalu klik slot **`08:00 - 09:00`** → sistem menolak karena Fadillah sudah punya booking Badminton di jam yang sama.
3. **Booking & QR Pass**: Pilih slot **`09:00 - 10:00`** → klik **Confirm & Generate QR Pass** → modal **BINUS Arena Pass** muncul dengan Booking ID baru.
4. **My Bookings & Cancel (FR-04.3)**: Buka tab **My Bookings**, klik **View QR Pass**, lalu coba **Cancel Booking** → slot otomatis kembali `AVAILABLE`.
5. **Admin RBAC & Console (FR-05 & FR-06)**: Buka tab **Admin & Reports** sebagai Student (terkunci RBAC) → klik **Switch to Admin Demo (ADM-001)** → coba toggle `Set Maintenance` / `Reopen Arena`, blokir slot di `Slot Maintenance Blocker`, dan buka tab **Utilization Report** (`Daily Report` / `All Active Period`, `Export CSV`, `Print PDF`).
6. **SSO Inactive & Lockout (FR-01)**: Klik pill akun → coba login `Test Inactive User` atau salah password 3x → cek error & tombol `Reset Lock`.
