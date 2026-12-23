# Blueprint Optimasi Performa WMS Material

**Project:** `ezpickupwms/wmsmaterial`  
**Branch kerja:** `perf/p0-stability-baseline`  
**Baseline referensi:** `feat/inventory-usage-averages`  
**Lingkup:** frontend only. Google Apps Script, Google Sheets, kontrak API, struktur data, dan aturan bisnis tidak diubah.

## 1. Tujuan akhir

Membuat WMS Material tetap responsif saat jumlah SKU, transaksi, packing log, dan Purchase Order bertambah, tanpa menghilangkan fungsi yang sudah dipakai tim.

Hasil akhir yang dituju:
- Login dan dashboard terasa lebih ringan.
- Perpindahan menu tidak memicu pembacaan data yang sama berulang kali.
- Tabel besar tetap responsif saat difilter, dicari, dan digulir.
- Kalkulasi dashboard/laporan tidak menghitung ulang agregasi yang sama tanpa kebutuhan.
- Modul yang jarang dipakai tidak membebani pemuatan awal.
- Error jaringan, error data, dan error tampilan terdiagnosis dengan benar.
- Hak akses, alur PO, outbound, inventory, dan audit trail tetap sama.

## 2. Baseline audit statis

Angka di bawah adalah ukuran source code sebelum perubahan P0, bukan hasil pengukuran waktu di browser.

| Area | Baseline source |
|---|---:|
| `index.html` | 647.854 byte / 8.357 baris |
| `reporting.js` | 68.700 byte / 901 baris |
| Fungsi bernama di `index.html` | sekitar 325 |
| Fungsi async di `index.html` | sekitar 42 |
| Penugasan `.innerHTML` di `index.html` | sekitar 119 |
| Pemanggilan `.filter()` di `index.html` | sekitar 103 |
| Library eksternal | Lucide dan Chart.js |

Temuan utama:
1. Lazy loading per menu sudah tersedia melalui `CORE_KEYS`, `TAB_DATA_KEYS`, `ensureTabData()`, dan `loadedKeys`. Ini dipertahankan.
2. Ada risiko dua perpindahan menu/refresh yang berdekatan meminta key Google Sheets yang sama sebelum request pertama selesai.
3. Penarikan data dan render tampilan sebelumnya berada dalam satu blok `try/catch`. Error render dapat keliru dilaporkan sebagai masalah koneksi, walaupun data sudah berhasil diterima.
4. `reporting.js` masih dimuat melalui tag script halaman utama. Modul ini menjadi kandidat pemuatan saat menu laporan dibuka pada P2.
5. URL library menggunakan versi yang tidak dipatok (Lucide `latest` dan Chart.js tanpa versi eksplisit). Versi perlu dipatok setelah kompatibilitas versi saat ini diverifikasi.
6. Dashboard, tabel, dan laporan melakukan beberapa operasi array berulang. Optimasi perlu dilakukan dengan indeks/cache terukur, bukan mengubah rumus bisnis secara serampangan.

**Catatan keterbatasan baseline:** belum ada pengukuran nyata Chrome DevTools pada sesi login dengan data live. Karena itu belum ada klaim angka waktu muat, ukuran transfer jaringan, atau skor performa.

## 3. Tahapan implementasi

### P0 — Stabilitas dan baseline (sedang dikerjakan)

**Fokus:** mencegah request tumpang tindih, memisahkan jenis error, dan membuat acuan pengujian.

Implementasi P0 pada branch ini:
- Menghapus duplikasi key di dalam satu permintaan.
- Menyimpan promise request yang sedang berjalan per data key. Permintaan berikutnya menunggu request yang sama daripada membaca sheet yang sama lagi.
- Memeriksa HTTP response sebelum parsing JSON.
- Memisahkan kegagalan fetch/API dari kegagalan fungsi render.
- Menandai data sebagai loaded setelah fetch berhasil, sehingga error tampilan tidak memicu pembacaan data ulang.
- Mencatat error render di console dan memberi peringatan yang berbeda dari error jaringan.

Kriteria keluar P0:
- Tidak ada error sintaks JavaScript.
- Request beririsan untuk key yang sama terkoalesensi.
- HTTP/API error tetap menghasilkan status gagal yang jelas.
- Error render tidak disamarkan sebagai error koneksi.
- Alur login, refresh, pemulihan sesi, akses role, dan perpindahan menu lolos uji manual.

### P1 — Optimasi rendering dan kalkulasi

Rencana:
- Audit render tabel Inventory, Transaction, PO, Material, Case, dan Productivity.
- Gunakan indeks lookup terpusat untuk relasi material/gudang/SKU yang sering dicari.
- Cache agregasi dashboard dan laporan berdasarkan referensi data yang berubah.
- Kurangi pemindaian array berulang dalam satu render.
- Kurangi pembuatan ulang ikon dan DOM pada elemen yang tidak berubah.
- Pertahankan pagination/infinite scroll dan perilaku filter yang sudah ada.

Kriteria keluar P1:
- Filter/search tidak mengubah angka bisnis.
- Render ulang hanya terjadi untuk data/menu yang terdampak.
- Perbandingan waktu render sebelum/sesudah dilakukan pada dataset dan perangkat yang sama.

### P2 — Optimasi pemuatan modul dan aset

Rencana:
- Pindahkan kode modul yang tidak diperlukan saat login ke pemuatan sesuai kebutuhan, dimulai dari Reporting.
- Evaluasi pemakaian `defer` dan urutan library agar tidak mengganggu inisialisasi.
- Pin versi Lucide dan Chart.js setelah uji kompatibilitas.
- Audit aset/font dan hindari mengunduh komponen yang tidak dipakai pada halaman awal.
- Pertahankan fallback ketika modul gagal dimuat.

Kriteria keluar P2:
- Login/dashboard tidak menunggu modul laporan yang belum dibuka.
- Semua menu tetap bisa dimuat pertama kali dan sesudah refresh.
- Tidak ada regresi export XLSX/PPTX, chart, ikon, atau akses menu.

### P3 — Validasi produksi dan rilis

Rencana pengujian:
- Login dan pemulihan sesi.
- Role Super Admin, Admin, Supervisor, dan akses gudang terbatas.
- Inventory, SKU filter, rata-rata penggunaan, Request PO, dan prediksi stok.
- PO: ajukan, approve, receive, cancel, nilai nominal, rentang tanggal, dan SKU filter.
- Outbound/BOM dan pengurangan stok.
- Laporan, Performance WH, export, dan hak akses financial.
- Refresh data, perpindahan menu cepat, dan skenario request bersamaan.
- Uji data besar dengan fixture/salinan anonim; jangan membuat transaksi uji di data production.

Rilis hanya setelah Preview lolos, angka bisnis dicocokkan, serta pemilik sistem menyetujui.

## 4. Arsitektur akhir yang dituju

```text
WMS Material
│
├── App Shell
│   ├── Login / Session
│   ├── Role & Permission
│   └── Navigation
│
├── Frontend Data Layer
│   ├── API Request Coordinator
│   │   ├── Deduplicate in-flight reads
│   │   ├── Track loaded keys
│   │   └── Handle network/API errors
│   ├── In-memory Data Cache
│   └── Lookup / Aggregate Indexes
│
├── Feature Modules (load when needed)
│   ├── Dashboard
│   ├── Inventory & Transactions
│   ├── Outbound / BOM
│   ├── Purchase Order
│   ├── Material / Supplier / Warehouse
│   ├── Productivity / Cases / Assets
│   └── Reporting / Performance
│
└── Existing Backend Contract (unchanged)
    └── Google Apps Script → Google Sheets
```

Alur pemuatan akhir:
1. Login memuat app shell, data inti, dan dataset dashboard yang memang dibutuhkan.
2. Saat pengguna membuka menu, hanya key data menu itu yang belum termuat yang diminta.
3. Jika beberapa aksi meminta key yang sama ketika request masih berjalan, semua aksi menunggu request tersebut.
4. Filter memakai data yang telah tersedia di memori; perubahan filter tidak memanggil backend.
5. Modul berat seperti Reporting dimuat ketika benar-benar dibuka.
6. Refresh hanya memperbarui dataset yang telah dipakai pada sesi tersebut.

## 5. Guardrail dan hal yang tidak diubah

- Tidak mengubah Apps Script atau Google Sheets.
- Tidak menambah/mengubah kolom, sheet, atau struktur database.
- Tidak mengubah endpoint/kontrak API.
- Tidak mengubah rumus pemakaian, biaya, nominal PO, stok, dan HPP.
- Tidak menghapus concurrency lock, audit trail, atau pemeriksaan hak akses.
- Tidak mengubah production selama P0–P3 masih diuji di branch/Preview.

## 6. Ukuran keberhasilan

Sebelum dan sesudah optimasi akan dibandingkan pada browser/perangkat, akun role, jaringan, dan dataset yang sama:

| Metrik | Cara verifikasi |
|---|---|
| Waktu login sampai dashboard siap | Chrome DevTools Performance |
| Jumlah request per pembukaan menu | Network tab |
| Request duplikat pada key yang sama | Network tab + instrumentasi sementara |
| Waktu render/filter tabel | Performance recording |
| Ukuran JavaScript awal | Network transfer size |
| Error runtime | Console |
| Akurasi data | Cocokkan KPI/tabel dengan sumber data yang sama |

Target optimasi ditetapkan setelah baseline runtime tercatat. Tidak akan mengarang persentase peningkatan tanpa pengukuran yang bisa dibandingkan.

## 7. Status saat dokumen dibuat

- P0: request deduplication dan pemisahan error fetch/render sudah diterapkan pada branch `perf/p0-stability-baseline`.
- P0: syntax check dan pengujian terisolasi untuk request duplikat, request beririsan, error render, dan HTTP 503 telah lulus.
- Belum diuji dengan browser login serta data live.
- P1–P3: blueprint/rencana, belum diimplementasikan.
- Production: tidak diubah.


## 8. P1 implementation log

**Branch:** `perf/p1-render-aggregation`  
**Status:** implementation + isolated logic checks completed; browser/live-data benchmark still pending.

### Changes implemented
1. **Stock forecast cache**
   - Forecast index is reused while transaction, material, and warehouse array references remain unchanged and the local calendar day is the same.
   - A new API-loaded array or a new day rebuilds the index.
   - Warehouse-name to warehouse-ID mapping is built in one pass. The previous implementation scanned the full warehouse array for each material.
   - Forecast windows, quantity aggregation, trend thresholds, and lead-time behavior are unchanged.

2. **Dashboard KPI aggregation**
   - Inventory valuation, CRITICAL/REORDER counts, and valuation by warehouse are built in one inventory pass.
   - Pending PO count, today's packed quantity, today's IN/OUT values, and active-case count each use one pass over their respective dataset.
   - IN/OUT unit-price lookup and date criteria remain the same as the previous calculation.
   - Dashboard charts and downstream presentation continue to use the same resulting variables.

### P1 verification completed
- Inline JavaScript syntax check: passed.
- `reporting.js` syntax check: passed.
- Forecast index output compared against the previous implementation on fixture data, including multiple warehouses and materials: identical.
- Forecast cache reuse for unchanged array references: passed.
- Forecast cache invalidation after transaction dataset replacement: passed.
- Dashboard KPI calculations compared against prior filter/reduce logic on fixture data: identical.
- Static scan found no direct in-place `.push()`, `.pop()`, `.splice()`, `.sort()`, `.unshift()`, or `.shift()` mutations of the four cached source arrays in `index.html`; data refresh uses replacement arrays from the API.

### Remaining validation
- Test in a real browser with the authenticated WMS account.
- Compare dashboard and inventory render timings on the same device and dataset before/after.
- Confirm values after inventory/transaction refresh and a local date rollover.
- P1 is not a claim of a measured speed-up until browser timings are collected.


## 9. P2 implementation log — static resource loading (no module splitting)

**Branch:** `perf/p2-static-loading`  
**Status:** source change and syntax checks completed; browser/network waterfall validation remains pending.

### Explicit scope
- No JavaScript modules were split or reorganized.
- `index.html` remains the single main application file.
- Existing `reporting.js` remains in its current position and load sequence.
- No `async`/`defer` was added to the critical classic scripts because the inline application code calls Lucide and Chart.js globals immediately after those script tags.

### Changes implemented
1. Add early `preconnect` and `dns-prefetch` hints for `unpkg.com` and `cdn.jsdelivr.net`.
2. Add preload hints for Lucide and Chart.js so the browser can start fetching the scripts before parsing reaches their script tags.
3. Pin Lucide to `1.95.0` and Chart.js to `4.6.3`, matching the package versions resolved by the existing unpinned CDN aliases at the time this change was prepared.
4. Add matching `crossorigin="anonymous"` to preload and script tags so the browser can reuse the preload response.
5. Keep Google Fonts configuration and its existing `display=swap` behavior unchanged.

### P2 verification completed
- Inline JavaScript syntax check: passed.
- Existing classic script order (Lucide → Chart.js → main inline script): preserved.
- No `async` or `defer` added to the critical library scripts.
- Preload URL and script URL match exactly for each library.
- No `@latest` aliases remain for Lucide or Chart.js.

### Remaining validation
- Confirm the CDN requests are served successfully in the target browser.
- Confirm the preload responses are reused by the matching script requests (no duplicate transfer).
- Compare Network waterfall / first dashboard paint before and after using the same browser/device/network.
- Regression test icons, dashboard charts, reports, export, and the session restore flow.

### Scope boundary
P2 deliberately improves resource discovery and version stability only. It does **not** split modules, reduce the total application source size, or change backend data read volume. Those are separate decisions and are not part of this P2 change.
