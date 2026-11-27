import "./App.css"; 
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router';
import UserLayout from './layout/UserLayout.jsx';
import Home from './pages/user/Home.jsx';
import UmkmMarket from "./pages/user/UmkmMarket";
// isi Feature
import MarketingAcquisitionGrowth from "./pages/user/feature/MarketingAcquisitionGrowth";
import SalesCRM from "./pages/user/feature/SalesCRM";
import OperationProductivity from "./pages/user/feature/OperationProductivity";
import FinanceAccounting from "./pages/user/feature/FinanceAccounting";
import HumanResourceInformationSystem from "./pages/user/feature/HumanResourceInformationSystem";
import BusinessIntelligeceAI from "./pages/user/feature/BusinessIntelligenceAI";
import CusomAndEnterpriseService from "./pages/user/feature/CustomAndService";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<UserLayout/>}>
          <Route 
          path="/"
          element={<Home />}
          />

          <Route 
          path="/umkmMarket"
          element={<UmkmMarket />}
          />

            <Route
            path="/feature/marketing-acquisition-growth"
            element={<MarketingAcquisitionGrowth />}
            />
            {/* 
            Marketing Automation: Pengiriman pesan otomatis berdasarkan perilaku pengguna (trigger-based), seperti keranjang belanja yang ditinggalkan (abandoned cart) atau pengingat langganan.
            Omnichannel Messaging: Integrasi pengiriman pesan massal dan terpersonalisasi melalui WhatsApp Business API, SMS, dan Push Notification.
            Landing Page & Form Builder: Pembuat halaman penawaran dan formulir pendaftaran drag-and-drop yang langsung terhubung ke sales funnel.
            Social Media Management: Penjadwalan konten media sosial, pemantauan interaksi, dan analisis performa kampanye dalam satu dasbor.
            Loyalty & Referral Program: Sistem poin, voucher, kode promo, dan manajemen afiliasi untuk retensi pelanggan.
            */}

            <Route
            path="/feature/sales-CRM"
            element={<SalesCRM />}
            />
            {/* 
            Customer Relationship Management (CRM): Database terpusat untuk menyimpan riwayat interaksi, preferensi, dan data kontak pelanggan.   Sales Pipeline Management: Tampilan visual (Kanban board) untuk melacak posisi setiap prospek dari tahap negosiasi hingga closing.Lead Scoring & Assignment: Penilaian kualitas prospek secara otomatis dan pembagian tugas (routing) ke tim sales yang tepat.   Quotation & Invoicing Generator: Pembuatan surat penawaran harga, kontrak digital (e-signature), dan tagihan otomatis.Customer Support & Ticketing (Helpdesk): Sistem penanganan keluhan pelanggan multi-saluran (Live Chat, WhatsApp, Email) lengkap dengan pelacakan SLA dan AI Chatbot.
            */}

            <Route
            path="/feature/operation-productivity"
            element={<OperationProductivity />}
            />
            {/* 
            Project & Task Management: Pengelolaan alur kerja tim, pembagian tugas, tenggat waktu (deadline), dan pelacakan progres proyek.Inventory & Warehouse Management: Pemantauan stok barang secara real-time, manajemen multi-gudang, pelacakan barcode, dan peringatan stok menipis.   Procurement & Vendor Management: Pengelolaan proses pembelian bahan baku, Purchase Order (PO), dan evaluasi kinerja pemasok.Point of Sale (POS): Sistem kasir terintegrasi untuk bisnis yang memiliki gerai fisik maupun toko daring (online).
            */}

            <Route
            path="/feature/finance-accounting"
            element={<FinanceAccounting />}
            />
            {/* 
            Automated Bookkeeping & Invoicing: Pencatatan pemasukan, pengeluaran, pembuatan faktur, serta pengingat jatuh tempo pembayaran.
            Payment Gateway Integration: Integrasi pembayaran digital (Virtual Account, QRIS, Kartu Kredit, E-Wallet) untuk mempercepat pelunasan.
            Expense & Budget Management: Pengajuan reimbursement karyawan, persetujuan pengeluaran berjenjang, dan pengawasan anggaran divisi.
            Financial Reporting & Tax: Pembuatan laporan laba rugi, neraca, arus kas (cash flow), serta perhitungan pajak otomatis secara real-time.
            */}

            <Route
            path="/feature/human-resource-information-system"
            element={<HumanResourceInformationSystem />}
            />
            {/* 
            Attendance & Shift Management: Pencatatan kehadiran berbasis GPS/biometrik, pengaturan jadwal kerja, dan pengajuan cuti/lembur.
            Automated Pyroll: Perhitungan gaji, tunjangan, potongan BPJS, dan pajak penghasilan (PPh 21) beserta distribusi slip gaji digital.
            Recruitment& Onboarding (ATS): Pelacakan pelamar kerja, penjadwalan wawancara, hingga manajemen dokumen karyawan baru.
            KPI & Performance Appraisal: Penilaian kinerja karyawan berbasis target dan evaluasi berkala.  
            */}

            <Route
            path="/feature/business-intelligence-ai"
            element={<BusinessIntelligeceAI />}
            />
            {/* 
            Executive Analytics Dashboard: Visualisasi data terpadu yang menggabungkan metrik pemasaran, penjualan, stok, dan keuangan dalam satu layar.
            Sales & Cashflow Forecasting: Prediksi tren penjualan dan proyeksi arus kas masa depan menggunakan data historis.
            AI Assistant & Automation: Pemanfaatan AI untuk membuat draf copywriting email, merangkum interaksi pelanggan, hingga memberikan rekomendasi produk (upselling/cross-selling).
            */}

            <Route 
            path="/feature/custom-and-enterprise-service"
            element={<CusomAndEnterpriseService />}
            />
            {/* 
            Custom Software Development: Pembuatan aplikasi web atau mobile (iOS/Android) yang dirancang khusus mengikuti alur kerja unik perusahaan.   API & Third-Party Integration: Menghubungkan sistem Anda dengan perangkat lunak lain yang sudah dipakai klien (misalnya SAP, marketplace, atau sistem perbankan).Data Migration & Cloud Hosting: Pemindahan data dari sistem lama ke sistem baru dengan aman serta pengelolaan server berbasis cloud.Role-Based Access & Security: Pengaturan hak akses bertingkat per jabatan, enkripsi data, dan pencadangan (backup) otomatis untuk keamanan informasi perusahaan.
            */}

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
