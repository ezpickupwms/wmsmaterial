# Penjualan Material — Implementasi & QA

## Ruang lingkup
Modul penjualan material untuk AKA Store dan buyer lain, memakai stok gudang yang sudah ada.

UI Penjualan Material menggunakan React 18.3.1 yang terisolasi di tab ini. Menu, dashboard, inventory, PO, Outbound Packing, dan modul WMS lain tetap menggunakan arsitektur yang sudah ada; tidak ada migrasi seluruh aplikasi ke React. Perubahan ini berada di branch `feat/material-sales` dan belum dirilis ke production.

## Alur
1. Buat draft dari buyer, gudang sumber, dan satu atau lebih SKU. Draft tidak memengaruhi stok.
2. Konfirmasi memvalidasi ulang Qty Available untuk seluruh SKU, termasuk agregasi bila SKU yang sama muncul beberapa kali.
3. Setiap SKU yang dikonfirmasi membuat transaksi `OUT` dengan `Transaction Category = PENJUALAN`, `Buyer`, dan `Reference No = Invoice No`.
4. Pembayaran dapat dicatat sebagian atau lunas. Setiap pembayaran punya ID unik, request ID untuk mencegah submit ulang, serta snapshot kumulatif pembayaran dan saldo saat pembayaran.
5. Draft dapat dibatalkan tanpa mutasi stok. Penjualan confirmed yang belum dibayar dapat dibatalkan dan stok dipulihkan melalui transaksi `IN` kategori `RETUR_PENJUALAN`. Pembatalan dengan pembayaran yang sudah tercatat ditolak; refund perlu proses tersendiri agar audit kas tidak hilang.

## Data
Backend menyiapkan sheet berikut (dibuat otomatis oleh `getSheet()` saat pertama kali diakses):
- `sales header`
- `sales detail`
- `sales buyer`
- `sales payment`

Kolom `Transaction Category` dan `Buyer` ditambahkan di akhir header `transaction log`. Baris lama yang belum punya kategori ditafsirkan sebagai OUT operasional agar data historis tidak berubah.

## Pemisahan analisa
- Avg/Hari, Est./Bulan dan forecast pemakaian mengabaikan OUT kategori PENJUALAN.
- Nilai OUT operasional yang menjadi dasar HPP/perbandingan gudang mengabaikan kategori PENJUALAN.
- Laporan menampilkan OUT operasional dan OUT penjualan secara terpisah; total OUT tetap menunjukkan seluruh pergerakan stok.
- Top konsumsi material hanya menghitung OUT operasional.
- Cost Outbound tetap dihitung dari Total Packing Cost pada Pack Log; omzet penjualan tidak ditambahkan ke biaya packing.
- Omzet menghitung invoice CONFIRMED saja; draft dan cancelled dikecualikan. Diskon invoice dialokasikan proporsional ke material untuk tabel nilai material terjual.

## Dokumen
Invoice memakai nomor otomatis `INV/WM/YYYY/######`. Bukti pembayaran memakai ID `PAY-YYYY-######`. Keduanya dapat dicetak dari riwayat penjualan. Snapshot saldo pembayaran memastikan cetak ulang kwitansi historis tidak berubah ketika ada pembayaran berikutnya.

## File dan API
- Front end: `index.html` — React UI terisolasi, responsive, ringkasan transaksi, HPP/unit, harga jual/unit, margin, rincian HPP/harga jual per invoice.
- Reporting: `reporting.js`
- Backend source proposal: `apps-script/Code.gs`
- Actions: `CREATE_SALE`, `CONFIRM_SALE`, `ADD_SALE_PAYMENT`, `CANCEL_SALE`
- GET keys: `salesHeaders`, `salesDetails`, `salesBuyers`, `salesPayments`

## QA yang telah dijalankan
- Pemeriksaan sintaks JavaScript untuk Apps Script, inline script di `index.html`, dan `reporting.js`.
- Simulasi pemisahan OUT lama/kosong kategori, OUT operasional, dan OUT penjualan.
- Simulasi filter invoice: hanya CONFIRMED masuk omzet dan qty, DRAFT/CANCELLED dikecualikan.
- Simulasi alokasi diskon per SKU: jumlah net per material sama dengan total invoice setelah diskon.
- Simulasi komponen React dengan SKU berulang: qty gabungan di atas Available menonaktifkan simpan; qty sama dengan Available diizinkan; payload menyertakan buyer, SKU, qty, dan harga jual.
- HPP per unit pada UI dan snapshot backend memakai rumus konversi `Unit Price (Rp) × konversi qty 2 / konversi qty 1`.
- Laporan menampilkan total HPP penjualan dan margin kotor hanya dari invoice CONFIRMED.
- Pemeriksaan statis pemisahan forecast/HPP, sheet, action, receipt snapshot, dan ekspor laporan.

## Belum dijalankan / perlu verifikasi manual
- Uji browser visual desktop/mobile, termasuk pemuatan React UMD dari CDN, pengisian form, klik aksi, cetak invoice, dan dialog pembayaran.
1. Login dan transaksi sungguhan pada Preview dengan Apps Script terbaru.
2. Uji transaksi stok cukup/tidak cukup, dua baris SKU yang sama, konfirmasi berulang, pembatalan dan pemulihan stok, pembayaran parsial/lunas, serta cetak ulang invoice/kwitansi.
3. Uji hak akses tiap role dan pembatasan gudang.
4. Uji Excel, CSV, PDF, dan PowerPoint dari browser.
5. Cocokkan `apps-script/Code.gs` dengan source Apps Script live sebelum menerapkan. File backend di branch ini disusun dari source yang tersedia di Library; belum dipastikan identik dengan versi deployment live. Jangan overwrite/deploy ke production sebelum diff dengan source live dan pengujian tersebut selesai.

## Status rilis
Belum ada perubahan pada production WMS maupun deployment Apps Script. Pull request/Preview disediakan untuk pemeriksaan; rilis production membutuhkan persetujuan terpisah.
