# Toko Kita

**Toko Kita** merupakan aplikasi frontend berbasis React.js yang dikembangkan sebagai bagian dari Mini Project Full Stack Web Development Bootcamp. Project ini mengimplementasikan integrasi API menggunakan studi kasus Marketplace dengan memanfaatkan [Fake Store API](https://fakestoreapi.com/docs).

Aplikasi ini menggabungkan halaman informasi layanan digital untuk UMKM dengan fitur marketplace yang memungkinkan pengguna melihat produk, mengeksplorasi kategori, melihat detail produk, serta melakukan simulasi pengelolaan produk melalui dashboard.

Project ini berfokus pada penerapan React Fundamentals, component-based architecture, API integration, state management, routing, authentication, dan responsive UI.

---

## 1. Project Objectives

Tujuan pengembangan project ini adalah:

- Membangun aplikasi frontend menggunakan React.js.
- Mengintegrasikan aplikasi dengan REST API.
- Mengimplementasikan pengambilan dan pengolahan data produk.
- Menerapkan React Hooks seperti `useState`, `useEffect`, `useCallback`, dan `useMemo`.
- Mengimplementasikan routing menggunakan React Router.
- Menerapkan autentikasi menggunakan token.
- Membuat protected route untuk membatasi akses halaman dashboard.
- Membangun reusable components dan component-based styling.
- Mengimplementasikan responsive design untuk desktop dan mobile.

## 2. Features

### A. Marketplace

Fitur marketplace menggunakan Fake Store API sebagai sumber data produk.

Fitur yang tersedia:

- **Product Listing:** Menampilkan daftar produk dari API.
- **Product Detail:** Menampilkan informasi detail produk melalui detail card.
- **Category Filtering:** Memfilter produk berdasarkan kategori.
- **Pagination:** Membagi daftar produk menjadi beberapa halaman.
- **Product Carousel:** Menampilkan produk melalui hero carousel dengan navigasi sebelumnya dan selanjutnya.
- **Auto Slide:** Mengubah produk pada carousel secara otomatis.
- **Shopping Cart:** Menambahkan produk ke keranjang dan menghitung total kuantitas produk.
- **Loading State:** Menampilkan kondisi ketika aplikasi sedang mengambil data.
- **Error Handling:** Menangani kesalahan ketika proses pengambilan data gagal.
- **Local Storage:** Menyimpan data produk secara lokal agar dapat digunakan kembali ketika halaman diakses.

### B. Authentication & Authorization

Implementasi autentikasi menggunakan endpoint login dari Fake Store API.

Fitur yang tersedia:

- Form login khusus UMKM Market.
- Validasi input username dan password.
- Integrasi endpoint `POST /auth/login`.
- Penanganan login berhasil dan gagal.
- Penyimpanan token autentikasi menggunakan Local Storage.
- Penyimpanan informasi username pengguna.
- Redirect setelah login berhasil.
- Protected Route untuk membatasi akses dashboard berdasarkan keberadaan token.

**Catatan implementasi autentikasi:**

Login UMKM Market merupakan implementasi autentikasi yang terhubung dengan API. Fitur ini berada pada halaman `/umkm-market/login`, bukan pada komponen Navbar.

Sementara itu, halaman Sign In dan Register merupakan form terpisah yang memiliki validasi input dan tampilan antarmuka sendiri. Keduanya belum terhubung dengan endpoint autentikasi Fake Store API.

### C. Dashboard

Dashboard merupakan halaman pengelolaan produk yang hanya dapat diakses setelah pengguna memiliki token autentikasi.

Fitur yang tersedia:

- Menampilkan daftar produk.
- Menambahkan produk melalui form.
- Menghapus produk.
- Menampilkan status proses pengelolaan produk.
- Menyimpan perubahan data produk ke Local Storage.
- Menampilkan informasi username pengguna.
- Logout dengan menghapus token dan informasi username dari Local Storage.

Operasi penambahan dan penghapusan produk menggunakan endpoint Fake Store API. Perubahan data untuk kebutuhan tampilan aplikasi juga dikelola melalui Local Storage.

**Catatan:** Fake Store API merupakan API simulasi. Operasi perubahan data yang dikirimkan melalui endpoint tidak menjamin perubahan permanen pada database server.

### D. User Interface & Navigation

Aplikasi memiliki beberapa halaman dan komponen navigasi, antara lain:

- Home
- UMKM Market
- Dashboard
- Sign In
- Register
- Feature Pages
- Not Found (404)

Website juga dilengkapi Navbar dan Footer sebagai komponen bersama yang digunakan pada layout utama aplikasi.

### E. Feature Pages

Selain marketplace, aplikasi memiliki beberapa halaman informasi fitur layanan untuk UMKM:

1. Marketing Acquisition & Growth
2. Sales CRM
3. Operation & Productivity
4. Finance & Accounting
5. Human Resource Information System
6. Business Intelligence & AI
7. Custom & Enterprise Service

---

## 3. API Integration

Project ini menggunakan Fake Store API.

**Base URL:**

`https://fakestoreapi.com`

**API Documentation:**

https://fakestoreapi.com/docs

Endpoint yang digunakan:

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/products` | Mengambil seluruh daftar produk |
| POST | `/auth/login` | Melakukan autentikasi pengguna |
| POST | `/products` | Simulasi penambahan produk |
| DELETE | `/products/{id}` | Simulasi penghapusan produk |

Data produk yang berhasil diperoleh dari API digunakan untuk kebutuhan product listing, category filtering, pagination, carousel, dan product detail.

---

## 4. Technology Stack

Teknologi dan library yang digunakan dalam project ini:

| Technology | Purpose |
|---|---|
| React.js 19 | Frontend library untuk membangun UI |
| JavaScript (ES6+) | Bahasa pemrograman utama |
| Vite | Development server dan build tool |
| React Router 8 | Client-side routing |
| Tailwind CSS 4 | Utility-first CSS framework |
| @tailwindcss/vite | Integrasi Tailwind CSS dengan Vite |
| Local Storage | Penyimpanan data lokal dan token autentikasi |
| Fetch API | HTTP request untuk integrasi REST API |
| Oxlint | JavaScript dan JSX linting |

### React Concepts Applied

Beberapa konsep React yang diterapkan:

- Functional Components
- Props & Parent-Child Communication
- State Management menggunakan `useState`
- Side Effects menggunakan `useEffect`
- Performance Optimization menggunakan `useMemo` dan `useCallback`
- Conditional Rendering
- List Rendering
- Event Handling
- Component-Based Architecture
- React Router
- Protected Routes

---

## 5. Project Structure

Struktur utama project:

```text
toko-kita/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   ├── NavbarIcons/
│   │   └── user/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   └── user/
│   │       ├── feature/
│   │       ├── home/
│   │       ├── register/
│   │       ├── signIn/
│   │       └── umkmmarket/
│   │           ├── DetailCard.jsx
│   │           ├── Hero.jsx
│   │           ├── LoginUmkmMarket.jsx
│   │           └── ProductCard.jsx
│   │
│   ├── layout/
│   │   └── UserLayout.jsx
│   │
│   ├── pages/
│   │   └── user/
│   │       ├── feature/
│   │       ├── Dashboard.jsx
│   │       ├── Home.jsx
│   │       ├── NotFound.jsx
│   │       ├── Register.jsx
│   │       ├── SignIn.jsx
│   │       └── UmkmMarket.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
├── jsconfig.json
└── README.md
```

Struktur di atas merupakan gambaran direktori utama aplikasi. File konfigurasi dan dependency project tidak ditampilkan seluruhnya.

---

## 6. Application Routes

| Route | Description | Access |
|---|---|---|
| `/` | Halaman utama | Public |
| `/umkmMarket` | Marketplace dan daftar produk | Public |
| `/umkm-market/login` | Login UMKM Market | Public |
| `/dashboard` | Dashboard pengelolaan produk | Protected |
| `/sign-in` | Form Sign In umum | Public |
| `/register` | Form Register umum | Public |
| `/feature/marketing-acquisition-growth` | Marketing & Growth | Public |
| `/feature/sales-CRM` | Sales & CRM | Public |
| `/feature/operation-productivity` | Operation & Productivity | Public |
| `/feature/finance-accounting` | Finance & Accounting | Public |
| `/feature/human-resource-information-system` | Human Resource Information System | Public |
| `/feature/business-intelligence-ai` | Business Intelligence & AI | Public |
| `/feature/custom-and-enterprise-service` | Custom & Enterprise Service | Public |

Route yang tidak ditemukan akan diarahkan ke halaman Not Found (404).

---

## 7. UI & Responsive Design

Project menggunakan pendekatan component-based UI dengan React dan Tailwind CSS.

Beberapa penerapan styling meliputi:

- Reusable components untuk elemen antarmuka.
- Dynamic styling berdasarkan state dan interaksi pengguna.
- Conditional rendering untuk menampilkan kondisi aplikasi.
- Responsive layout menggunakan breakpoint Tailwind CSS.
- Konsistensi warna, typography, spacing, dan komponen.

Desain visual menggunakan pendekatan retro-modern dengan kombinasi warna:

- Cream: `#EFE8DD`
- Charcoal: `#303841`
- Orange: `#FF5722`
- Teal: `#76ABAE`
- Mustard: `#E5A93B`
- Rust: `#A63D2F`

---

## 8. Installation & Setup

Pastikan perangkat telah memiliki:

- Node.js
- npm
- Visual Studio Code
- Koneksi internet

### Step 1: Clone Repository

```bash
git clone <repository-url>
```

### Step 2: Navigate to Project Directory

```bash
cd toko-kita
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Run Development Server

```bash
npm run dev
```

Aplikasi dapat diakses melalui alamat lokal yang ditampilkan oleh Vite, biasanya:

```text
http://localhost:5173
```

### Step 5: Build for Production

```bash
npm run build
```

### Step 6: Preview Production Build

```bash
npm run preview
```

### Step 7: Run Linter

```bash
npm run lint
```

---

## 9. Authentication Testing

Untuk mencoba fitur login UMKM Market, gunakan akun pengujian yang tersedia dari Fake Store API.

Referensi dokumentasi:

https://fakestoreapi.com/docs

Akun pengujian juga disediakan pada halaman login aplikasi untuk membantu proses pengujian.

Setelah login berhasil, aplikasi akan menyimpan token autentikasi dan mengarahkan pengguna menuju dashboard.

Untuk pengujian authorization, akses `/dashboard` tanpa token dan periksa apakah aplikasi mengarahkan pengguna kembali ke halaman login.

---

## 10. Repository

**GitHub Repository:**

[Insert GitHub Repository URL Here]

Repository ini berisi source code aplikasi, konfigurasi project, serta riwayat commit selama proses pengembangan.

---

## 11. Learning Outcomes

Melalui pengerjaan mini project ini, beberapa materi yang dipelajari dan diterapkan meliputi:

1. Memahami alur kerja React dalam membangun aplikasi frontend.
2. Memahami komunikasi data antar-component melalui props.
3. Mengelola state dan interaksi pengguna menggunakan React Hooks.
4. Mengintegrasikan REST API menggunakan Fetch API.
5. Mengelola data produk melalui filtering dan pagination.
6. Memahami konsep routing dan navigasi dalam React.
7. Mengimplementasikan autentikasi berbasis token.
8. Memahami penerapan protected routes.
9. Membangun reusable components dengan pendekatan component-based architecture.
10. Mengembangkan antarmuka yang responsif menggunakan Tailwind CSS.

---

**Project:** Toko Kita  
**Program:** Full Stack Web Development Bootcamp  
**Assignment:** Mini Project React  
**Case Study:** Marketplace  
**API:** Fake Store API  
**Frontend:** React.js + Vite + Tailwind CSS