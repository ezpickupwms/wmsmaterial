const SHEETS = {
  USERS: "users",
  WAREHOUSE: "master warehouse",
  MATERIAL: "master material",
  SUPPLIER: "master suplier",
  SUPPLIER_PRICELIST: "master supplier pricelist",
  INVENTORY_AREA: "master inventory area",
  INVENTORY: "master inventory",
  TRANSACTION: "transaction log",
  SALES_HEADER: "sales header",
  SALES_DETAIL: "sales detail",
  SALES_BUYER: "sales buyer",
  SALES_PAYMENT: "sales payment",
  PURCHASE_ORDER: "purchase order",
  PACK_CATEGORIES: "master pack categories",
  BOM_RECIPE: "pack BOM recipe",
  PACK_LOG: "pack log",
  OVERHEAD_COST: "master overhead cost",
  HPP_SETTINGS: "master hpp settings",
  HANDLING_FEE: "master handling fee",
  OPERATIONAL_CASE: "master case operasional",
  SLA_SETTINGS: "master sla settings",
  PRODUCTIVITY_LOG: "productivity log",
  PRODUCTIVITY_TARGET: "master target produktivitas",
  WAREHOUSE_ASSET: "master aset gudang",
  CLIENT_ORDER_LOG: "client order log",
  PRODUCTION_TARGET: "target produksi",
  ARCHIVE_TRANSACTION: "arsip log transaksi",
  ARCHIVE_PACK_LOG: "arsip pack log",
  ARCHIVE_PRODUCTIVITY_LOG: "arsip productivity log",
  ARCHIVE_CLIENT_ORDER_LOG: "arsip client order log",
  ROLE_PERMISSION: "master role permission",
  CUSTOM_ROLE: "master custom role",
  AUDIT_LOG: "audit log",
  ARCHIVE_AUDIT_LOG: "arsip audit log"
};

const HEADER_ROW = {
  [SHEETS.USERS]: 1,
  [SHEETS.WAREHOUSE]: 1,
  [SHEETS.MATERIAL]: 1,
  [SHEETS.SUPPLIER]: 1,
  [SHEETS.SUPPLIER_PRICELIST]: 1,
  [SHEETS.INVENTORY_AREA]: 1,
  [SHEETS.INVENTORY]: 1,
  [SHEETS.TRANSACTION]: 1,
  [SHEETS.SALES_HEADER]: 1,
  [SHEETS.SALES_DETAIL]: 1,
  [SHEETS.SALES_BUYER]: 1,
  [SHEETS.SALES_PAYMENT]: 1,
  [SHEETS.PURCHASE_ORDER]: 1,
  [SHEETS.PACK_CATEGORIES]: 1,
  [SHEETS.BOM_RECIPE]: 1,
  [SHEETS.PACK_LOG]: 1,
  [SHEETS.OVERHEAD_COST]: 1,
  [SHEETS.HPP_SETTINGS]: 1,
  [SHEETS.HANDLING_FEE]: 1,
  [SHEETS.OPERATIONAL_CASE]: 1,
  [SHEETS.SLA_SETTINGS]: 1,
  [SHEETS.PRODUCTIVITY_LOG]: 1,
  [SHEETS.CLIENT_ORDER_LOG]: 1,
  [SHEETS.PRODUCTIVITY_TARGET]: 1,
  [SHEETS.WAREHOUSE_ASSET]: 1,
  [SHEETS.PRODUCTION_TARGET]: 1,
  [SHEETS.ARCHIVE_TRANSACTION]: 1,
  [SHEETS.ARCHIVE_PACK_LOG]: 1,
  [SHEETS.ARCHIVE_PRODUCTIVITY_LOG]: 1,
  [SHEETS.ARCHIVE_CLIENT_ORDER_LOG]: 1,
  [SHEETS.ROLE_PERMISSION]: 1,
  [SHEETS.CUSTOM_ROLE]: 1,
  [SHEETS.AUDIT_LOG]: 1,
  [SHEETS.ARCHIVE_AUDIT_LOG]: 1
};

const ROLE_ADMIN = "Super Admin";
const ROLE_STAFF = "Staff Gudang";
const ROLE_ADMIN_PRINT = "Admin Print";
const ROLE_PICKER = "Picker";
const ROLE_PACKER = "Packer";
const ROLE_CHECKER = "Checker";
const PERMISSIONS = {
  ADD_USER: [ROLE_ADMIN],
  EDIT_USER: [ROLE_ADMIN],
  DELETE_USER: [ROLE_ADMIN],
  ADD_WAREHOUSE: [ROLE_ADMIN],
  EDIT_WAREHOUSE: [ROLE_ADMIN],
  DELETE_WAREHOUSE: [ROLE_ADMIN],
  ADD_INVENTORY_AREA: [ROLE_ADMIN],
  EDIT_INVENTORY_AREA: [ROLE_ADMIN],
  DELETE_INVENTORY_AREA: [ROLE_ADMIN],
  ADD_MATERIAL: [ROLE_ADMIN],
  EDIT_MATERIAL: [ROLE_ADMIN],
  DELETE_MATERIAL: [ROLE_ADMIN],
  ADD_SUPPLIER: [ROLE_ADMIN],
  EDIT_SUPPLIER: [ROLE_ADMIN],
  DELETE_SUPPLIER: [ROLE_ADMIN],
  ADD_SUPPLIER_PRICE: [ROLE_ADMIN],
  EDIT_SUPPLIER_PRICE: [ROLE_ADMIN],
  DELETE_SUPPLIER_PRICE: [ROLE_ADMIN],
  ADD_PACK_CATEGORY: [ROLE_ADMIN],
  ADD_BOM_ITEM: [ROLE_ADMIN],
  DELETE_BOM_ITEM: [ROLE_ADMIN],
  DELETE_PACK_CATEGORY: [ROLE_ADMIN],
  APPROVE_PO: [ROLE_ADMIN],
  CANCEL_PO: [ROLE_ADMIN],
  TRANSACTION: [ROLE_ADMIN, ROLE_STAFF],
  CREATE_SALE: [ROLE_ADMIN, ROLE_STAFF],
  CONFIRM_SALE: [ROLE_ADMIN, ROLE_STAFF],
  ADD_SALE_PAYMENT: [ROLE_ADMIN, ROLE_STAFF],
  CANCEL_SALE: [ROLE_ADMIN, ROLE_STAFF],
  CREATE_PACK_JOB: [ROLE_ADMIN, ROLE_STAFF, ROLE_ADMIN_PRINT, ROLE_PACKER],
  LOG_PRODUCTIVITY: [ROLE_ADMIN, ROLE_STAFF, ROLE_ADMIN_PRINT, ROLE_PICKER, ROLE_PACKER, ROLE_CHECKER],
  LOG_CLIENT_ORDERS: [ROLE_ADMIN, ROLE_STAFF],
  CREATE_RO: [ROLE_ADMIN, ROLE_STAFF],
  CREATE_RO_BULK: [ROLE_ADMIN, ROLE_STAFF],
  RECEIVE_PO: [ROLE_ADMIN, ROLE_STAFF],
  ADD_OVERHEAD_ITEM: [ROLE_ADMIN],
  EDIT_OVERHEAD_ITEM: [ROLE_ADMIN],
  DELETE_OVERHEAD_ITEM: [ROLE_ADMIN],
  SAVE_HPP_SETTINGS: [ROLE_ADMIN],
  SAVE_HANDLING_FEE: [ROLE_ADMIN],
  CREATE_CASE: [ROLE_ADMIN, ROLE_STAFF],
  UPDATE_CASE: [ROLE_ADMIN, ROLE_STAFF],
  SAVE_SLA_SETTINGS: [ROLE_ADMIN],
  SAVE_PRODUCTIVITY_TARGET: [ROLE_ADMIN],
  ADD_PRODUCTION_TARGET: [ROLE_ADMIN],
  EDIT_PRODUCTION_TARGET: [ROLE_ADMIN],
  DELETE_PRODUCTION_TARGET: [ROLE_ADMIN],
  ADD_ASSET: [ROLE_ADMIN],
  EDIT_ASSET: [ROLE_ADMIN],
  DELETE_ASSET: [ROLE_ADMIN],
  SAVE_ROLE_PERMISSIONS: [ROLE_ADMIN],
  ADD_ROLE: [ROLE_ADMIN],
  DELETE_ROLE: [ROLE_ADMIN],
  ARCHIVE_OLD_DATA: [ROLE_ADMIN],
  AI_CHAT: [ROLE_ADMIN]
};

// ===================== AI ASSISTANT (Gemini) =====================
// Model aktif. Kalau suatu saat Google men-deprecate model ini, ganti string
// di sini saja — cek daftar model terkini di https://ai.google.dev/gemini-api/docs/models
// gemini-2.5-flash sudah di-shutdown Google (404 NOT_FOUND). Diganti ke gemini-3.6-flash
// per Agustus 2026: GA (bukan preview), dan masih ada free tier (rate-limited) di AI Studio.
const GEMINI_MODEL = "gemini-3.6-flash";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent";

// ---- Fallback provider (opsional): Groq ----
// Dipakai OTOMATIS hanya kalau Gemini kena limit (429/kuota abis) DAN Script Property GROQ_API_KEY
// sudah diisi. Kalau GROQ_API_KEY kosong, sistem jalan persis seperti sebelumnya (Gemini saja).
// API key gratis, tanpa kartu kredit: https://console.groq.com/keys
// llama-3.3-70b-versatile sudah/segera di-deprecate Groq per Agustus 2026 — dipakai openai/gpt-oss-120b
// (model produksi, mendukung tool calling native). Cek daftar model terkini kalau ini di-deprecate lagi:
// https://console.groq.com/docs/models
// Catatan: model open-source Groq beda karakter dari Gemini — ini jaring pengaman pas kuota gratis
// Gemini abis, bukan pengganti permanen.
const GROQ_MODEL = "openai/gpt-oss-120b";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

// Aksi nyata yang boleh dieksekusi AI (lewat konfirmasi user) — dipetakan 1:1 ke action dispatcher yang sudah ada,
// supaya permission, lock, dan audit trail yang sudah ada otomatis berlaku. Sengaja tidak memasukkan aksi
// master data/role/user/HPP di sini dulu — itu tetap lewat form manual.
const AI_EXECUTABLE_ACTIONS = ["TRANSACTION", "CREATE_RO", "CREATE_RO_BULK", "APPROVE_PO", "RECEIVE_PO", "CREATE_CASE", "UPDATE_CASE", "LOG_PRODUCTIVITY"];

const WAREHOUSE_SCOPED_ACTIONS = ["TRANSACTION", "CREATE_SALE", "CONFIRM_SALE", "ADD_SALE_PAYMENT", "CANCEL_SALE", "CREATE_PACK_JOB", "CREATE_RO", "CREATE_RO_BULK", "APPROVE_PO", "CANCEL_PO", "RECEIVE_PO", "CREATE_CASE", "LOG_PRODUCTIVITY", "LOG_CLIENT_ORDERS", "SAVE_PRODUCTIVITY_TARGET", "ADD_ASSET", "EDIT_ASSET", "DELETE_ASSET", "ADD_PRODUCTION_TARGET", "EDIT_PRODUCTION_TARGET", "DELETE_PRODUCTION_TARGET", "SAVE_HPP_SETTINGS"];
// Sebagian action di atas (approve/cancel/terima PO, edit/hapus aset, edit/hapus target produksi)
// cuma bawa ID record di payload (poNumber/assetId/targetId), BUKAN warehouseId langsung - jadi
// cek scope generik di doPost tidak ada yang bisa dibandingkan. Peta ini dipakai buat nyari tahu
// gudang pemilik record itu dari sheet aslinya, supaya user yang terkunci ke 1 gudang tidak bisa
// approve/edit/hapus punya gudang lain hanya dengan tahu/nebak ID-nya.
const WAREHOUSE_LOOKUP_BY_ID = {
  APPROVE_PO: { sheet: SHEETS.PURCHASE_ORDER, idKey: "poNumber", idField: "PO Number", whField: "Destination WH ID" },
  CONFIRM_SALE: { sheet: SHEETS.SALES_HEADER, idKey: "salesNo", idField: "Sales No", whField: "Warehouse ID" },
  ADD_SALE_PAYMENT: { sheet: SHEETS.SALES_HEADER, idKey: "salesNo", idField: "Sales No", whField: "Warehouse ID" },
  CANCEL_SALE: { sheet: SHEETS.SALES_HEADER, idKey: "salesNo", idField: "Sales No", whField: "Warehouse ID" },
  CANCEL_PO: { sheet: SHEETS.PURCHASE_ORDER, idKey: "poNumber", idField: "PO Number", whField: "Destination WH ID" },
  RECEIVE_PO: { sheet: SHEETS.PURCHASE_ORDER, idKey: "poNumber", idField: "PO Number", whField: "Destination WH ID" },
  EDIT_ASSET: { sheet: SHEETS.WAREHOUSE_ASSET, idKey: "assetId", idField: "Asset ID", whField: "Warehouse ID" },
  DELETE_ASSET: { sheet: SHEETS.WAREHOUSE_ASSET, idKey: "assetId", idField: "Asset ID", whField: "Warehouse ID" },
  EDIT_PRODUCTION_TARGET: { sheet: SHEETS.PRODUCTION_TARGET, idKey: "targetId", idField: "Target ID", whField: "Warehouse ID" },
  DELETE_PRODUCTION_TARGET: { sheet: SHEETS.PRODUCTION_TARGET, idKey: "targetId", idField: "Target ID", whField: "Warehouse ID" }
};

const ALL_ROLES = [ROLE_ADMIN, ROLE_STAFF, "Viewer / Auditor", ROLE_ADMIN_PRINT, ROLE_PICKER, ROLE_PACKER, ROLE_CHECKER];

const PRODUCTIVITY_MAIN_CATEGORIES = ["Admin Print", "Picker", "Packer", "Checker"];
const PRODUCTIVITY_OTHER_CATEGORIES = ["Admin RTS", "Tim Inbound", "Tim Outbound", "Stock Opname Material", "Stock Opname Klien"];
const PRODUCTIVITY_ROLE_ACCESS = {
  "Admin Print": [ROLE_ADMIN, ROLE_STAFF, ROLE_ADMIN_PRINT],
  "Picker":      [ROLE_ADMIN, ROLE_STAFF, ROLE_PICKER],
  "Packer":      [ROLE_ADMIN, ROLE_STAFF, ROLE_PACKER],
  "Checker":     [ROLE_ADMIN, ROLE_STAFF, ROLE_CHECKER],

  "Admin RTS": [ROLE_ADMIN, ROLE_STAFF],
  "Tim Inbound": [ROLE_ADMIN, ROLE_STAFF],
  "Tim Outbound": [ROLE_ADMIN, ROLE_STAFF],
  "Stock Opname Material": [ROLE_ADMIN, ROLE_STAFF],
  "Stock Opname Klien": [ROLE_ADMIN, ROLE_STAFF]
};

function unionCategoryAccess_(categories) {
  const set = {};
  categories.forEach(cat => (PRODUCTIVITY_ROLE_ACCESS[cat] || []).forEach(r => { set[r] = true; }));
  return Object.keys(set);
}

const PERMISSION_MODULES = ["dashboard", "warehouse_compare", "inventory", "transaction", "sales", "outbound", "production_target", "po", "cases", "productivity", "productivity_other", "warehouse", "material", "supplier", "bom", "hpp", "hpp_settings", "assets", "users", "roles", "financial_visibility", "hpp_overhead_visibility"];

// financial_visibility & hpp_overhead_visibility bukan modul CRUD biasa (cuma dipakai flag "r" - lihat
// PERMISSION_MODULES front-end yg kasih ops:['r'] utk keduanya) - masing-masing ngontrol apakah role
// tsb boleh LIHAT nominal Rupiah (financial_visibility = umum di seluruh app, hpp_overhead_visibility =
// khusus nominal item overhead di Kalkulator HPP, independen dari yg umum). Default TRUE utk semua role
// bawaan (sama seperti perilaku sebelum fitur ini ada - tidak ada yang mendadak ke-sembunyikan sampai
// Super Admin sengaja mematikannya lewat tab Role & Permission).
const DEFAULT_READ_ACCESS = {
  [ROLE_ADMIN]: PERMISSION_MODULES.slice(),
  [ROLE_STAFF]: ["dashboard", "inventory", "transaction", "sales", "outbound", "po", "cases", "productivity", "productivity_other", "warehouse", "material", "bom", "hpp", "assets", "financial_visibility", "hpp_overhead_visibility"],
  "Viewer / Auditor": ["dashboard", "warehouse_compare", "inventory", "transaction", "sales", "outbound", "po", "cases", "productivity", "warehouse", "material", "supplier", "bom", "hpp", "assets", "financial_visibility", "hpp_overhead_visibility"],
  [ROLE_ADMIN_PRINT]: ["dashboard", "outbound", "productivity", "financial_visibility", "hpp_overhead_visibility"],
  [ROLE_PICKER]: ["dashboard", "outbound", "productivity", "financial_visibility", "hpp_overhead_visibility"],
  [ROLE_PACKER]: ["dashboard", "outbound", "productivity", "financial_visibility", "hpp_overhead_visibility"],
  [ROLE_CHECKER]: ["dashboard", "outbound", "productivity", "financial_visibility", "hpp_overhead_visibility"]
};

function uniqueRoles_() {
  // Variadic (bukan cuma 2 argumen) - dulu argumen ke-3+ diam-diam kepotong karena signature
  // cuma baca (a,b). Kebetulan tidak pernah salah hasil (semua pemanggil lama nilainya sama-sama
  // [ROLE_ADMIN]), tapi tetap dibenerin supaya aman kalau nanti nilainya beda-beda.
  const set = {};
  for (let i = 0; i < arguments.length; i++) {
    (arguments[i] || []).forEach(r => { set[r] = true; });
  }
  return Object.keys(set);
}

const MODULE_PERMISSION_CEILING = {
  transaction: { c: PERMISSIONS.TRANSACTION },
  sales: { r: [ROLE_ADMIN, ROLE_STAFF, "Viewer / Auditor"], c: [ROLE_ADMIN, ROLE_STAFF], u: [ROLE_ADMIN, ROLE_STAFF], d: [ROLE_ADMIN, ROLE_STAFF] },
  outbound: { c: PERMISSIONS.CREATE_PACK_JOB },

  po: { c: PERMISSIONS.CREATE_RO, u: PERMISSIONS.RECEIVE_PO },
  cases: { c: PERMISSIONS.CREATE_CASE, u: PERMISSIONS.UPDATE_CASE },

  productivity: { c: unionCategoryAccess_(PRODUCTIVITY_MAIN_CATEGORIES), u: PERMISSIONS.SAVE_PRODUCTIVITY_TARGET },
  productivity_other: { c: unionCategoryAccess_(PRODUCTIVITY_OTHER_CATEGORIES) },
  warehouse: { c: uniqueRoles_(PERMISSIONS.ADD_WAREHOUSE, PERMISSIONS.ADD_INVENTORY_AREA), u: uniqueRoles_(PERMISSIONS.EDIT_WAREHOUSE, PERMISSIONS.EDIT_INVENTORY_AREA), d: uniqueRoles_(PERMISSIONS.DELETE_WAREHOUSE, PERMISSIONS.DELETE_INVENTORY_AREA) },
  material: { c: PERMISSIONS.ADD_MATERIAL, u: PERMISSIONS.EDIT_MATERIAL, d: PERMISSIONS.DELETE_MATERIAL },
  supplier: { c: PERMISSIONS.ADD_SUPPLIER, u: PERMISSIONS.EDIT_SUPPLIER, d: uniqueRoles_(PERMISSIONS.DELETE_SUPPLIER, PERMISSIONS.DELETE_SUPPLIER_PRICE) },
  bom: { c: uniqueRoles_(PERMISSIONS.ADD_PACK_CATEGORY, PERMISSIONS.ADD_BOM_ITEM), d: uniqueRoles_(PERMISSIONS.DELETE_BOM_ITEM, PERMISSIONS.DELETE_PACK_CATEGORY) },
  production_target: { c: PERMISSIONS.ADD_PRODUCTION_TARGET, u: PERMISSIONS.EDIT_PRODUCTION_TARGET, d: PERMISSIONS.DELETE_PRODUCTION_TARGET },
  hpp: { c: PERMISSIONS.ADD_OVERHEAD_ITEM, u: uniqueRoles_(PERMISSIONS.SAVE_HANDLING_FEE, PERMISSIONS.EDIT_OVERHEAD_ITEM, PERMISSIONS.SAVE_SLA_SETTINGS), d: PERMISSIONS.DELETE_OVERHEAD_ITEM },
  hpp_settings: { u: PERMISSIONS.SAVE_HPP_SETTINGS },
  assets: { c: PERMISSIONS.ADD_ASSET, u: PERMISSIONS.EDIT_ASSET, d: PERMISSIONS.DELETE_ASSET },
  users: { c: PERMISSIONS.ADD_USER, u: PERMISSIONS.EDIT_USER, d: PERMISSIONS.DELETE_USER },
  roles: { u: [ROLE_ADMIN] }
};

const ACTION_MODULE_MAP = {
  READ_SALES: { module: "sales", op: "r" },
  CREATE_SALE: { module: "sales", op: "c" },
  CONFIRM_SALE: { module: "sales", op: "u" },
  ADD_SALE_PAYMENT: { module: "sales", op: "u" },
  CANCEL_SALE: { module: "sales", op: "d" },
  TRANSACTION: { module: "transaction", op: "c" },
  CREATE_PACK_JOB: { module: "outbound", op: "c" },
  CREATE_RO: { module: "po", op: "c" },
  CREATE_RO_BULK: { module: "po", op: "c" },
  RECEIVE_PO: { module: "po", op: "u" },
  CREATE_CASE: { module: "cases", op: "c" },
  UPDATE_CASE: { module: "cases", op: "u" },

  SAVE_PRODUCTIVITY_TARGET: { module: "productivity", op: "u" },

  LOG_CLIENT_ORDERS: { module: "productivity", op: "c" },
  ADD_PRODUCTION_TARGET: { module: "production_target", op: "c" },
  EDIT_PRODUCTION_TARGET: { module: "production_target", op: "u" },
  DELETE_PRODUCTION_TARGET: { module: "production_target", op: "d" },
  ADD_WAREHOUSE: { module: "warehouse", op: "c" },
  EDIT_WAREHOUSE: { module: "warehouse", op: "u" },
  DELETE_WAREHOUSE: { module: "warehouse", op: "d" },
  ADD_INVENTORY_AREA: { module: "warehouse", op: "c" },
  EDIT_INVENTORY_AREA: { module: "warehouse", op: "u" },
  DELETE_INVENTORY_AREA: { module: "warehouse", op: "d" },
  ADD_MATERIAL: { module: "material", op: "c" },
  EDIT_MATERIAL: { module: "material", op: "u" },
  DELETE_MATERIAL: { module: "material", op: "d" },
  ADD_SUPPLIER: { module: "supplier", op: "c" },
  EDIT_SUPPLIER: { module: "supplier", op: "u" },
  DELETE_SUPPLIER: { module: "supplier", op: "d" },
  ADD_SUPPLIER_PRICE: { module: "supplier", op: "c" },
  EDIT_SUPPLIER_PRICE: { module: "supplier", op: "u" },
  DELETE_SUPPLIER_PRICE: { module: "supplier", op: "d" },
  ADD_PACK_CATEGORY: { module: "bom", op: "c" },
  ADD_BOM_ITEM: { module: "bom", op: "c" },
  DELETE_BOM_ITEM: { module: "bom", op: "d" },
  DELETE_PACK_CATEGORY: { module: "bom", op: "d" },
  ADD_OVERHEAD_ITEM: { module: "hpp", op: "c" },
  EDIT_OVERHEAD_ITEM: { module: "hpp", op: "u" },
  SAVE_HPP_SETTINGS: { module: "hpp_settings", op: "u" },
  SAVE_HANDLING_FEE: { module: "hpp", op: "u" },
  SAVE_SLA_SETTINGS: { module: "hpp", op: "u" },
  DELETE_OVERHEAD_ITEM: { module: "hpp", op: "d" },
  ADD_ASSET: { module: "assets", op: "c" },
  EDIT_ASSET: { module: "assets", op: "u" },
  DELETE_ASSET: { module: "assets", op: "d" },
  ADD_USER: { module: "users", op: "c" },
  EDIT_USER: { module: "users", op: "u" },
  DELETE_USER: { module: "users", op: "d" }
};

const SHEET_HEADERS = {
  [SHEETS.USERS]: ["username", "password", "namaUser", "role", "assignedWarehouse"],
  [SHEETS.WAREHOUSE]: ["Warehouse ID", "Warehouse Name", "City / Region", "Address", "PIC Name", "Contact Number", "Status"],
  [SHEETS.MATERIAL]: ["Warehouse Name", "Material ID", "Material Name", "Category", "Pack Category Code", "UOM", "Min Safety Stock", "Reorder Point (ROP)", "Max Stock", "Unit Price (Rp)", "Lead Time (Days)", "konversi qty 1", "konversi qty 2", "konversi UOM", "konversi unit price", "Panjang per Unit (cm)", "Lebar per Unit (cm)", "Tinggi per Unit (cm)", "Volume per Unit (CBM)", "Berat per Unit (gram)", "Area ID"],
  [SHEETS.SUPPLIER]: ["Supplier ID", "Supplier Name", "Contact Person", "Phone / Email", "Category Focus", "Rating (1-5)"],
  [SHEETS.SUPPLIER_PRICELIST]: ["Supplier ID", "Material ID", "Material Name", "Harga Satuan (Rp)", "MOQ", "Status", "Catatan", "Updated Date", "Updated By"],
  [SHEETS.INVENTORY_AREA]: ["Area ID", "Warehouse ID", "Nama Area", "Panjang (m)", "Lebar (m)", "Tinggi (m)", "Kapasitas CBM", "Catatan"],
  [SHEETS.INVENTORY]: ["Stock ID", "Warehouse ID", "Material ID", "Material Name", "Bin Location", "Qty On Hand", "Qty Reserved", "Qty Available", "Unit Price (Rp)", "Total Valuation (Rp)", "Status Alert"],
  [SHEETS.TRANSACTION]: ["Trx ID", "Date", "Trx Type", "Origin WH ID", "Dest WH ID", "Material ID", "Material Name", "Qty", "Reference No", "Operator", "Transaction Category", "Buyer"],
  [SHEETS.SALES_HEADER]: ["Sales No", "Invoice No", "Date", "Warehouse ID", "Buyer ID", "Buyer Name", "Buyer Address", "Buyer Contact", "Status", "Payment Status", "Subtotal (Rp)", "Discount (Rp)", "Total (Rp)", "Paid (Rp)", "Balance (Rp)", "Notes", "Created By", "Created At", "Confirmed By", "Confirmed At", "Cancelled By", "Cancelled At", "Client Request ID"],
  [SHEETS.SALES_DETAIL]: ["Sales No", "Line No", "Material ID", "Material Name", "UOM", "Qty", "Selling Price (Rp)", "Subtotal (Rp)", "Unit Cost Snapshot (Rp)", "Total Cost Snapshot (Rp)"],
  [SHEETS.SALES_BUYER]: ["Buyer ID", "Buyer Name", "Address", "Contact", "Email", "Status", "Created At", "Created By"],
  [SHEETS.SALES_PAYMENT]: ["Payment ID", "Sales No", "Invoice No", "Payment Date", "Amount (Rp)", "Payment Method", "Reference", "Notes", "Recorded By", "Recorded At", "Payment Request ID", "Cumulative Paid (Rp)", "Balance After (Rp)"],
  [SHEETS.PURCHASE_ORDER]: ["PO Number", "Destination WH ID", "Supplier ID", "Supplier Name", "Material ID", "Order Date", "Expected Date", "Actual Date", "Waktu Diterima", "Qty Ordered", "Qty Approved", "Qty Received", "PO Status", "Delivery Performance", "Harga Satuan (Rp)", "Diskon (Rp)", "Ongkir (Rp)", "Landed Unit Cost (Rp)"],
  [SHEETS.PACK_CATEGORIES]: ["Warehouse ID", "Pack Category Code", "Pack Size Name", "Dimensions (L x W x H cm)", "Max Volumetric Weight (kg)", "Default Primary Material ID", "Material lainnya", "Target Merchant / Product Type", "Total Material Cost (Rp)"],
  [SHEETS.BOM_RECIPE]: ["Warehouse ID", "Pack Category Code", "Material ID", "Material Name", "qty", "konversi UOM", "konversi unit cost", "Usage Qty", "UOM", "Subtotal Cost"],
  [SHEETS.PACK_LOG]: ["Awb", "Date", "Warehouse ID", "Merchant Name", "Pack Category Code", "Primary Material ID", "Qty Material Used", "Unit Cost (Rp)", "Total Packing Cost (Rp)", "Packer Name","Qty Paket"],
  [SHEETS.OVERHEAD_COST]: ["Warehouse ID", "Item Name", "Monthly Cost (Rp)"],
  [SHEETS.HPP_SETTINGS]: ["Warehouse ID", "Estimasi Volume Paket per Bulan", "Margin Handling Fee (%)", "HF Standar (Rp)"],
  [SHEETS.HANDLING_FEE]: ["Warehouse ID", "Pack Category Code", "Material Cost (Rp)", "Overhead Cost per Paket (Rp)", "HPP per Paket (Rp)", "Margin (%)", "Handling Fee (Rp)", "Updated Date", "Updated By"],
  [SHEETS.OPERATIONAL_CASE]: ["Case ID", "Warehouse ID", "Tanggal Lapor", "Kategori", "Judul", "Deskripsi", "Prioritas", "PIC", "Status", "Tanggal Update", "Waktu Selesai", "Catatan Penyelesaian", "Dilaporkan Oleh"],
  [SHEETS.SLA_SETTINGS]: ["Prioritas", "SLA (Jam)"],
  [SHEETS.PRODUCTIVITY_LOG]: ["Date", "Warehouse ID", "Role", "Nama", "Qty Paket", "Qty Pcs", "Recorded At"],
  [SHEETS.CLIENT_ORDER_LOG]: ["Date", "Warehouse ID", "Nama Klien", "Qty Paket", "Catatan", "Recorded At", "Recorded By"],
  [SHEETS.PRODUCTIVITY_TARGET]: ["Warehouse ID", "Kategori", "Target Harian"],
  [SHEETS.WAREHOUSE_ASSET]: ["Asset ID", "Warehouse ID", "Nama Aset", "Kategori", "Jumlah", "Kondisi", "Tanggal Perolehan", "Nilai Perolehan (Rp)", "Lokasi", "Status", "Catatan"],
  [SHEETS.PRODUCTION_TARGET]: ["Target ID", "Warehouse ID", "Pack Category Code", "Periode Label", "Tanggal Mulai", "Tanggal Selesai", "Target Qty", "Catatan", "Dibuat Oleh", "Tanggal Dibuat"],
  [SHEETS.ARCHIVE_TRANSACTION]: ["Trx ID", "Date", "Trx Type", "Origin WH ID", "Dest WH ID", "Material ID", "Material Name", "Qty", "Reference No", "Operator", "Transaction Category", "Buyer"],
  [SHEETS.ARCHIVE_PACK_LOG]: ["Awb", "Date", "Warehouse ID", "Merchant Name", "Pack Category Code", "Primary Material ID", "Qty Material Used", "Unit Cost (Rp)", "Total Packing Cost (Rp)", "Packer Name","Qty Paket"],
  [SHEETS.ARCHIVE_PRODUCTIVITY_LOG]: ["Date", "Warehouse ID", "Role", "Nama", "Qty Paket", "Qty Pcs", "Recorded At"],
  [SHEETS.ARCHIVE_CLIENT_ORDER_LOG]: ["Date", "Warehouse ID", "Nama Klien", "Qty Paket", "Catatan", "Recorded At", "Recorded By"],
  [SHEETS.ROLE_PERMISSION]: ["Role", "Modul", "Read", "Create", "Update", "Delete"],
  [SHEETS.CUSTOM_ROLE]: ["Nama Role", "Deskripsi", "Dibuat Pada"],
  [SHEETS.AUDIT_LOG]: ["Timestamp", "Username", "Role", "Action", "Warehouse ID", "Status", "Detail"],
  [SHEETS.ARCHIVE_AUDIT_LOG]: ["Timestamp", "Username", "Role", "Action", "Warehouse ID", "Status", "Detail"]
};

function getSheet(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    initSheetHeaders(sheet, sheetName);
    _headerCheckedSheets[sheetName] = true;
  } else if (!_headerCheckedSheets[sheetName]) {
    ensureHeadersUpToDate_(sheet, sheetName);
    _headerCheckedSheets[sheetName] = true;
  }
  return sheet;
}
// OPTIMASI: getSheet() dipanggil sangat sering (berkali-kali per request lewat sheetToJson/
// appendRowByHeader/dll). Tanpa cache ini, ensureHeadersUpToDate_ di bawah akan baca ulang
// range header dari spreadsheet TIAP getSheet() dipanggil - padahal 1 kali per sheet per
// eksekusi sudah cukup (headernya tidak mungkin berubah di tengah 1 request). Baca spreadsheet
// adalah operasi paling mahal di Apps Script, jadi ini optimasi nyata bukan sekadar micro.
// _headerCheckedSheets di-reset otomatis tiap eksekusi baru (variabel global Apps Script tidak
// nyambung antar request), jadi tetap aman kalau header memang perlu diperbaiki di request berikutnya.
const _headerCheckedSheets = {};

// BUG FIX (v2 - diperketat): versi awal fungsi ini pernah menimpa LABEL header yang SUDAH ADA
// tapi urutannya beda dari SHEET_HEADERS (kasus nyata: sheet Purchase Order historisnya nambah
// kolom "Qty Approved/Harga Satuan/dst" pakai ensureColumn yang nempel di UJUNG, bukan di posisi
// "logis" yang diasumsikan SHEET_HEADERS - akibatnya label header ketimpa tapi data di bawahnya
// tetap di posisi lama, jadi label dan data jadi tidak sinkron/geser).
// Sekarang JAUH lebih aman: cuma isi sel header yang BENAR-BENAR KOSONG (string kosong), tidak
// pernah menimpa sel yang sudah ada isinya apapun itu - jadi tidak mungkin lagi menggeser
// pasangan label-data yang sudah benar, walau urutannya beda dari yang diasumsikan kode.
function ensureHeadersUpToDate_(sheet, sheetName) {
  const expected = SHEET_HEADERS[sheetName];
  if (!expected || !expected.length) return;
  const headerRow = HEADER_ROW[sheetName] || 1;
  const actual = sheet.getRange(headerRow, 1, 1, expected.length).getValues()[0].map(h => String(h).trim());
  let changed = false;
  for (let i = 0; i < expected.length; i++) {
    if (actual[i] === "") { actual[i] = String(expected[i]).trim(); changed = true; }
  }
  if (!changed) return;
  sheet.getRange(headerRow, 1, 1, expected.length).setValues([actual]);
}

function initSheetHeaders(sheet, sheetName) {
  if (SHEET_HEADERS[sheetName]) sheet.appendRow(SHEET_HEADERS[sheetName]);
}



function ensureColumn(sheetName, columnName) {
  const sheet = getSheet(sheetName);
  const headerRow = HEADER_ROW[sheetName] || 1;
  const lastCol = Math.max(sheet.getLastColumn(), 1);
  const headers = sheet.getRange(headerRow, 1, 1, lastCol).getValues()[0].map(h => String(h).trim());
  const idx = headers.indexOf(columnName);
  if (idx !== -1) return idx + 1;
  const newColPos = headers[0] === "" && headers.length === 1 ? 1 : lastCol + 1;
  sheet.getRange(headerRow, newColPos).setValue(columnName);
  return newColPos;
}

function getSheetHeaders(sheetName) {
  const sheet = getSheet(sheetName);
  const headerRow = HEADER_ROW[sheetName] || 1;
  const lastCol = Math.max(sheet.getLastColumn(), 1);
  return sheet.getRange(headerRow, 1, 1, lastCol).getValues()[0].map(h => String(h).trim());
}

function appendRowByHeader(sheetName, valuesByHeader) {
  const headers = getSheetHeaders(sheetName);
  const row = headers.map(h => (valuesByHeader[h] !== undefined ? valuesByHeader[h] : ""));
  getSheet(sheetName).appendRow(row);
}

// Versi bulk dari appendRowByHeader - nulis banyak baris sekaligus lewat 1 kali setValues(),
// jauh lebih cepat dibanding appendRow() dipanggil berkali-kali dalam loop (tiap appendRow = 1 call ke Sheets API).
// PENTING: dikunci penuh (LockService), bukan cuma per-gudang. CREATE_RO_BULK di level aksi cuma dikunci
// per-gudang (lihat WAREHOUSE_SCOPED_ACTIONS/acquireNamedLock_), tapi sheet Purchase Order dipakai bareng
// SEMUA gudang - kalau baca getLastRow() lalu tulis tidak dikunci penuh di sini, 2 bulk-PO dari gudang
// berbeda yang barengan bisa saling timpa baris (sama-sama dapat posisi baris yang sama).
function appendRowsByHeader(sheetName, rowsValuesByHeader) {
  if (!rowsValuesByHeader || !rowsValuesByHeader.length) return;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const headers = getSheetHeaders(sheetName);
    const sheet = getSheet(sheetName);
    const startRow = sheet.getLastRow() + 1;
    const rows = rowsValuesByHeader.map(valuesByHeader => headers.map(h => (valuesByHeader[h] !== undefined ? valuesByHeader[h] : "")));
    sheet.getRange(startRow, 1, rows.length, headers.length).setValues(rows);
  } finally {
    lock.releaseLock();
  }
}

// PERFORMA: sebelumnya 1 panggilan Sheets API (getRange().setValue()) PER KOLOM yang diupdate - update
// 5 kolom = 5 kali round-trip ke Sheets. Sekarang: kalau cuma 1 kolom, tetap 1 panggilan (sudah optimal,
// tidak berubah). Kalau 2+ kolom, digabung jadi PALING BANYAK 2 panggilan total (1x getValues buat baca
// rentang kolom yang kepakai, 1x setValues buat tulis balik) - kolom di antaranya yang TIDAK ikut diupdate
// tetap dibaca dulu lalu ditulis ulang apa adanya, jadi hasil akhirnya identik dgn versi lama, cuma lebih
// sedikit round-trip. Dipakai di banyak tempat (approval PO, update case, dst) jadi 1 perbaikan di sini
// otomatis mempercepat semua pemanggilnya.
function updateRowByHeader(sheetName, rowNum, valuesByHeader) {
  const headers = getSheetHeaders(sheetName);
  const sheet = getSheet(sheetName);
  const entries = Object.keys(valuesByHeader)
    .map(h => ({ h: h, idx: headers.indexOf(h) }))
    .filter(e => e.idx !== -1);
  if (entries.length === 0) return;
  if (entries.length === 1) {
    sheet.getRange(rowNum, entries[0].idx + 1).setValue(valuesByHeader[entries[0].h]);
    return;
  }
  const cols = entries.map(e => e.idx + 1);
  const minCol = Math.min.apply(null, cols), maxCol = Math.max.apply(null, cols);
  const span = maxCol - minCol + 1;
  const rowVals = sheet.getRange(rowNum, minCol, 1, span).getValues()[0];
  entries.forEach(e => { rowVals[(e.idx + 1) - minCol] = valuesByHeader[e.h]; });
  sheet.getRange(rowNum, minCol, 1, span).setValues([rowVals]);
}

function sheetToJson(sheetName) {
  const sheet = getSheet(sheetName);
  const data = sheet.getDataRange().getValues();
  const headerRow = HEADER_ROW[sheetName] || 1;
  const headerIdx = headerRow - 1;
  if (data.length <= headerIdx) return [];

  const headers = data[headerIdx].map(h => String(h).trim());
  const rows = data.slice(headerIdx + 1);

  const result = [];
  rows.forEach((row, i) => {
    if (!row.some(cell => cell !== "" && cell !== null)) return;
    const obj = { _row: headerRow + 1 + i };
    headers.forEach((h, idx) => { if (h) obj[h] = row[idx]; });
    result.push(obj);
  });
  return result;
}

function createJsonResponse(data) {
  if (data && typeof data.reply === "string") data.reply = stripMarkdownForChat_(data.reply);
  // UPGRADE: tambah Content-Type JSON yang eksplisit — Apps Script sudah setMimeType JSON tapi
  // tambahkan juga di body agar tidak ada ambiguitas di beberapa browser edge case.
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function appendAuditRow_(username, role, action, warehouseId, status, detail) {
  try {
    appendRowByHeader(SHEETS.AUDIT_LOG, {
      "Timestamp": new Date(),
      "Username": username || "-",
      "Role": role || "-",
      "Action": action || "-",
      "Warehouse ID": warehouseId || "-",
      "Status": status || "-",
      "Detail": String(detail == null ? "-" : detail).substring(0, 500)
    });
  } catch (err) {
    Logger.log("Audit log gagal dicatat: " + err);
  }
}

function logDoPostAudit_(action, contents, session, resultOutput) {
  let parsed = {};
  try { parsed = JSON.parse(resultOutput.getContent()); } catch (e) {  }
  const wh = contents.warehouseId || contents.destinationWhId || "-";
  appendAuditRow_(
    session && session.username, session && session.role, action, wh,
    parsed.success ? "SUCCESS" : "FAILED", parsed.message
  );
}

function requireFields(payload, fields) {
  const missing = fields.filter(f => payload[f] === undefined || payload[f] === null || payload[f] === "");
  return missing.length ? missing : null;
}

const SESSION_DURATION_MS = 21600 * 1000; // 6 jam - durasi sama seperti sebelumnya, cuma medianya diganti

function createSession(user) {
  const props = PropertiesService.getScriptProperties();
  cleanupExpiredSessions_(props);
  const token = Utilities.getUuid();
  const sessionData = Object.assign({}, user, { _expiresAt: Date.now() + SESSION_DURATION_MS });
  props.setProperty("SESSION_" + token, JSON.stringify(sessionData));
  return token;
}

function getSession(token) {
  if (!token) return null;
  const props = PropertiesService.getScriptProperties();
  const key = "SESSION_" + token;
  const raw = props.getProperty(key);
  if (!raw) return null;
  const session = JSON.parse(raw);
  if (!session._expiresAt || Date.now() > session._expiresAt) {
    props.deleteProperty(key);
    return null;
  }
  delete session._expiresAt;
  return session;
}

// Buang sesi yang sudah lewat masa berlaku supaya Script Properties tidak menumpuk sampah.
// Dipanggil tiap ada login baru (bukan tiap request) biar ringan.
function cleanupExpiredSessions_(props) {
  const all = props.getProperties();
  const now = Date.now();
  Object.keys(all).forEach(function(key) {
    if (key.indexOf("SESSION_") !== 0) return;
    try {
      const data = JSON.parse(all[key]);
      if (!data._expiresAt || now > data._expiresAt) props.deleteProperty(key);
    } catch (e) {
      props.deleteProperty(key);
    }
  });
}

function resolveWarehouseId(assignedWarehouse) {
  if (!assignedWarehouse) return null;
  const val = String(assignedWarehouse).trim().toLowerCase();
  if (val === "all" || val === "general" || val === "") return null;

  // PERFORMA: pakai cache 30-detik - konsisten dgn getWarehouseNameById di bawah.
  // resolveWarehouseId dipanggil tiap login; baca fresh sheet tiap kali tidak perlu karena
  // data warehouse sangat jarang berubah dan staleness 30 detik tidak masalah untuk login flow.
  const warehouses = sheetToJsonCached_(SHEETS.WAREHOUSE);
  const match = warehouses.find(w =>
    String(w["Warehouse ID"] || "").toLowerCase() === val ||
    String(w["Warehouse Name"] || "").toLowerCase().indexOf(val) !== -1 ||
    String(w["City / Region"] || "").toLowerCase().indexOf(val) !== -1
  );
  return match ? match["Warehouse ID"] : null;
}

// OPTIMASI: sebelumnya sheetToJson(SHEETS.WAREHOUSE)/(SHEETS.MATERIAL) - baca FRESH & PENUH tiap
// dipanggil. Kedua fungsi ini dipanggil berkali-kali per request (kadang di dalam loop per-baris,
// mis. AI query PO), jadi tiap panggilan = 1 kali baca penuh sheet Warehouse/Material via Sheets
// API - paling mahal di Apps Script. Sheet Warehouse & Material sama-sama sudah dipakai lewat
// sheetToJsonCached_ (cache 30 detik) di tempat lain (doGet dst) - konsisten dipakai di sini juga,
// aman karena staleness maksimal 30 detik tidak masalah untuk sekadar resolusi nama/lookup material.
function getWarehouseNameById(warehouseId) {
  const wh = sheetToJsonCached_(SHEETS.WAREHOUSE).find(w => w["Warehouse ID"] === warehouseId);
  return wh ? wh["Warehouse Name"] : warehouseId;
}

function findMaterialByWarehouseId(materialId, warehouseId) {
  const whName = getWarehouseNameById(warehouseId);
  return sheetToJsonCached_(SHEETS.MATERIAL).find(m => m["Material ID"] === materialId && (m["Warehouse Name"] === whName || m["Warehouse Name"] === warehouseId));
}

// UPGRADE: Naikkan iterasi PBKDF dari 2000 → 5000 untuk resistensi brute-force lebih baik.
// 5000 iterasi di Apps Script masih aman (<200ms), jauh di bawah batas timeout 30 detik.
// Password lama yang sudah di-hash dengan 2000 iterasi tetap valid karena verifyPassword
// membaca jumlah iterasi dari string hash ("v2$ITER$SALT$HASH"), bukan pakai konstanta ini.
const PBKDF_ITERATIONS = 5000;

function generateSalt_() {
  return Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "");
}

function pbkdfHash_(password, salt, iterations) {
  let result = String(password);
  for (let i = 0; i < iterations; i++) {
    const bytes = Utilities.computeHmacSha256Signature(result, salt);
    result = bytes.map(b => ((b < 0 ? b + 256 : b).toString(16)).padStart(2, "0")).join("");
  }
  return result;
}

function hashPasswordSalted_(pw) {
  const salt = generateSalt_();
  return "v2$" + PBKDF_ITERATIONS + "$" + salt + "$" + pbkdfHash_(pw, salt, PBKDF_ITERATIONS);
}

function hashPassword(pw) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(pw));
  return digest.map(b => ((b < 0 ? b + 256 : b).toString(16)).padStart(2, "0")).join("");
}

function verifyPassword(inputPw, storedPw) {
  const stored = String(storedPw);
  if (stored.indexOf("v2$") === 0) {
    const parts = stored.split("$");
    const iterations = Number(parts[1]) || PBKDF_ITERATIONS;
    const salt = parts[2], hash = parts[3];
    return pbkdfHash_(inputPw, salt, iterations) === hash;
  }
  const looksHashedLegacy = /^[a-f0-9]{64}$/i.test(stored);
  if (looksHashedLegacy) return hashPassword(inputPw) === stored.toLowerCase();
  return String(inputPw) === stored;
}

function migratePasswordsToHash() {
  const sheet = getSheet(SHEETS.USERS);
  const users = sheetToJson(SHEETS.USERS);
  let count = 0;
  users.forEach(u => {
    const isAlreadySecure = String(u.password).indexOf("v2$") === 0 || /^[a-f0-9]{64}$/i.test(String(u.password));
    if (!isAlreadySecure) {
      sheet.getRange(u._row, 2).setValue(hashPasswordSalted_(u.password));
      count++;
    }
  });
  Logger.log("Migrasi password (plaintext -> v2 bersalt) selesai. " + count + " password di-hash.");
}

// Cache baca-pendek (30 detik) KHUSUS untuk sheet master data yang jarang berubah (bukan sheet transaksional
// seperti inventory/transaction log/PO/case/productivity - itu tetap dibaca fresh tiap request supaya user
// selalu lihat data terkini). Tujuannya murni mengurangi baca-ulang Sheets saat banyak tab/user buka dashboard
// nyaris bersamaan. Staleness maksimal 30 detik pada data yang jarang berubah ini aman & tidak butuh
// invalidasi manual di tiap handler yang menulis - kalau baru saja diedit, hasilnya otomatis fresh lagi
// paling lambat 30 detik kemudian.
const MASTER_DATA_CACHE_TTL_SECONDS = 30;
function sheetToJsonCached_(sheetKey) {
  const cache = CacheService.getScriptCache();
  const cacheKey = "SHEETJSON_" + sheetKey;
  const cached = cache.get(cacheKey);
  if (cached) {
    try { return JSON.parse(cached); } catch (e) { /* fallback ke baca fresh di bawah kalau cache korup */ }
  }
  const data = sheetToJson(sheetKey);
  try {
    const json = JSON.stringify(data);
    if (json.length < 95000) cache.put(cacheKey, json, MASTER_DATA_CACHE_TTL_SECONDS); // guard batas ~100KB/key CacheService
  } catch (e) { /* gagal cache bukan error fatal - tetap kembalikan data fresh */ }
  return data;
}

function doGet(e) {
  try {
    const token = e && e.parameter ? e.parameter.token : null;
    const session = getSession(token);
    if (!session) {
      return createJsonResponse({ success: false, authError: true, message: "Sesi tidak valid atau sudah habis. Silakan login kembali." });
    }

    const onlyParam = e && e.parameter ? e.parameter.only : null;
    const only = onlyParam ? new Set(String(onlyParam).split(",").map(s => s.trim()).filter(Boolean)) : null;
    const want = key => !only || only.has(key);

    const scopedWh = session.resolvedWarehouseId;
    const filterWh = (arr, field) => scopedWh ? arr.filter(x => x[field] === scopedWh) : arr;

    const scopedWhName = scopedWh ? getWarehouseNameById(scopedWh) : null;
    const filterWhName = (arr, field) => scopedWhName ? arr.filter(x => x[field] === scopedWhName) : arr;

    const resp = { success: true, currentUser: session };

    if (want("salesHeaders") || want("salesDetails") || want("salesBuyers") || want("salesPayments")) {
      if (isActionAllowedByMatrix(session.role, "READ_SALES", {})) {
        const salesAll = sheetToJson(SHEETS.SALES_HEADER);
        const scopedSales = scopedWh ? salesAll.filter(x => x["Warehouse ID"] === scopedWh) : salesAll;
        const allowedSaleNos = new Set(scopedSales.map(x => String(x["Sales No"] || "")));
        if (want("salesHeaders")) resp.salesHeaders = scopedSales;
        if (want("salesDetails")) resp.salesDetails = sheetToJson(SHEETS.SALES_DETAIL).filter(x => allowedSaleNos.has(String(x["Sales No"] || "")));
        if (want("salesPayments")) resp.salesPayments = sheetToJson(SHEETS.SALES_PAYMENT).filter(x => allowedSaleNos.has(String(x["Sales No"] || "")));
        if (want("salesBuyers")) resp.salesBuyers = sheetToJson(SHEETS.SALES_BUYER).filter(x => String(x["Status"] || "ACTIVE").toUpperCase() !== "INACTIVE");
        if (!canSeeSalesFinancial_(session.role)) {
          (resp.salesHeaders || []).forEach(x => { ["Subtotal (Rp)", "Discount (Rp)", "Total (Rp)", "Paid (Rp)", "Balance (Rp)"].forEach(k => x[k] = null); });
          (resp.salesDetails || []).forEach(x => { ["Selling Price (Rp)", "Subtotal (Rp)", "Unit Cost Snapshot (Rp)", "Total Cost Snapshot (Rp)"].forEach(k => x[k] = null); });
          (resp.salesPayments || []).forEach(x => { ["Amount (Rp)", "Cumulative Paid (Rp)", "Balance After (Rp)"].forEach(k => x[k] = null); });
        }
      }
    }

    if (want("inventory")) resp.inventory = filterWh(sheetToJson(SHEETS.INVENTORY), "Warehouse ID");
    if (want("transactionLogs")) {
      const logs = sheetToJson(SHEETS.TRANSACTION);
      resp.transactionLogs = scopedWh ? logs.filter(x => x["Origin WH ID"] === scopedWh || x["Dest WH ID"] === scopedWh) : logs;
    }
    if (want("purchaseOrders")) resp.purchaseOrders = filterWh(sheetToJson(SHEETS.PURCHASE_ORDER), "Destination WH ID");
    if (want("packLogs")) resp.packLogs = filterWh(sheetToJson(SHEETS.PACK_LOG), "Warehouse ID");
    if (want("operationalCases")) resp.operationalCases = filterWh(sheetToJson(SHEETS.OPERATIONAL_CASE), "Warehouse ID");
    if (want("productivityLogs")) resp.productivityLogs = filterWh(sheetToJson(SHEETS.PRODUCTIVITY_LOG), "Warehouse ID");
    if (want("clientOrderLogs")) resp.clientOrderLogs = filterWh(sheetToJson(SHEETS.CLIENT_ORDER_LOG), "Warehouse ID");
    if (want("warehouseAssets")) resp.warehouseAssets = filterWh(sheetToJson(SHEETS.WAREHOUSE_ASSET), "Warehouse ID");
    if (want("productionTargets")) resp.productionTargets = filterWh(sheetToJson(SHEETS.PRODUCTION_TARGET), "Warehouse ID");

    if (want("warehouses")) resp.warehouses = sheetToJsonCached_(SHEETS.WAREHOUSE);
    if (want("inventoryAreas")) resp.inventoryAreas = filterWh(sheetToJsonCached_(SHEETS.INVENTORY_AREA), "Warehouse ID");

    if (want("materials")) resp.materials = filterWhName(sheetToJsonCached_(SHEETS.MATERIAL), "Warehouse Name");
    if (want("suppliers")) resp.suppliers = sheetToJsonCached_(SHEETS.SUPPLIER);
    if (want("supplierPricelist")) resp.supplierPricelist = sheetToJsonCached_(SHEETS.SUPPLIER_PRICELIST);
    if (want("packCategories")) resp.packCategories = filterWh(sheetToJsonCached_(SHEETS.PACK_CATEGORIES), "Warehouse ID");
    if (want("bomRecipes")) resp.bomRecipes = filterWh(sheetToJsonCached_(SHEETS.BOM_RECIPE), "Warehouse ID");
    if (want("overheadCosts")) resp.overheadCosts = filterWh(sheetToJsonCached_(SHEETS.OVERHEAD_COST), "Warehouse ID");
    if (want("hppSettings")) resp.hppSettings = filterWh(sheetToJsonCached_(SHEETS.HPP_SETTINGS), "Warehouse ID");
    if (want("handlingFees")) resp.handlingFees = filterWh(sheetToJsonCached_(SHEETS.HANDLING_FEE), "Warehouse ID");
    if (want("slaSettings")) resp.slaSettings = getSlaSettings();
    if (want("productivityTargets")) resp.productivityTargets = filterWh(sheetToJson(SHEETS.PRODUCTIVITY_TARGET), "Warehouse ID");
    if (want("users")) {
      resp.users = session.role === ROLE_ADMIN
        ? sheetToJson(SHEETS.USERS).map(u => ({ username: u.username, namaUser: u.namaUser, role: u.role, assignedWarehouse: u.assignedWarehouse }))
        : [];
    }

    if (want("rolePermissionMatrix")) resp.rolePermissionMatrix = getRolePermissionMatrix();

    if (want("rolePermissionCeiling")) resp.rolePermissionCeiling = MODULE_PERMISSION_CEILING;

    if (want("customRoles")) resp.customRoles = getCustomRoles();
    if (want("allRoleNames")) resp.allRoleNames = getAllRoleNames();

    // Audit Log hanya boleh dibaca Super Admin (bukan Staff/Viewer/dll) karena berisi detail sensitif
    // seluruh aksi di sistem termasuk perubahan user & permission.
    if (want("auditLogs") && session.role === ROLE_ADMIN) {
      const rawLogs = sheetToJson(SHEETS.AUDIT_LOG);
      // Kirim 3000 baris terakhir saja (terbaru) agar response tidak terlalu besar.
      // Arsip lama tetap bisa dilihat langsung di spreadsheet.
      resp.auditLogs = rawLogs.slice(-3000).reverse();
    }

    return createJsonResponse(resp);
  } catch (err) {
    return createJsonResponse({ success: false, error: err.toString() });
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({ success: false, message: "Payload kosong atau tidak valid." });
    }
    const contents = JSON.parse(e.postData.contents);
    const action = contents.action;

    if (action === "LOGIN") return handleLogin(contents);

    const session = getSession(contents.token);
    if (!session) {
      return createJsonResponse({ success: false, authError: true, message: "Sesi tidak valid atau sudah habis. Silakan login kembali." });
    }

    const isSystemRole = ALL_ROLES.indexOf(session.role) !== -1;
    const allowedRoles = PERMISSIONS[action];
    if (isSystemRole && allowedRoles && allowedRoles.indexOf(session.role) === -1) {
      return createJsonResponse({ success: false, message: "Akses ditolak untuk role '" + session.role + "'." });
    }

    if (!isActionAllowedByMatrix(session.role, action, contents)) {
      return createJsonResponse({ success: false, message: "Akses ditolak. Izin untuk aksi ini sedang dinonaktifkan untuk role '" + session.role + "' lewat menu Role & Permission." });
    }

    if (session.resolvedWarehouseId && WAREHOUSE_SCOPED_ACTIONS.indexOf(action) !== -1) {
      const rWh = session.resolvedWarehouseId;
      // Cek SEMUA field gudang langsung yang ada di payload (bukan cuma ambil yang pertama ketemu) -
      // supaya payload yang sengaja dibikin (mis. warehouseId cocok tapi originWhId beda) tetap kena tolak.
      const directFields = [contents.warehouseId, contents.destinationWhId, contents.originWhId].filter(function (w) { return w; });
      let blocked = directFields.some(function (w) { return w !== rWh; });
      if (!blocked && directFields.length === 0) {
        const lookup = WAREHOUSE_LOOKUP_BY_ID[action];
        if (lookup && contents[lookup.idKey]) {
          // Otorisasi gudang harus membaca record transaksi terkini, bukan cache 30 detik.
          const rec = sheetToJson(lookup.sheet).find(function (r) { return r[lookup.idField] === contents[lookup.idKey]; });
          const recWh = rec ? rec[lookup.whField] : null;
          blocked = !!(recWh && recWh !== rWh);
        }
      }
      if (blocked) {
        return createJsonResponse({ success: false, message: "Akses ditolak. Anda hanya bisa beroperasi di gudang " + rWh + "." });
      }
    }

    const lockHandles = acquireActionLocks_(action, contents);
    let result;
    try {
      result = dispatchAction_(action, contents, session);
    } finally {
      releaseActionLocks_(lockHandles);
    }
    logDoPostAudit_(action, contents, session, result);
    return result;
  } catch (err) {
    return createJsonResponse({ success: false, error: err.toString() });
  }
}

function dispatchAction_(action, contents, session) {
  switch (action) {
    case "ADD_USER": return handleAddUser(contents);
    case "EDIT_USER": return handleEditUser(contents);
    case "DELETE_USER": return handleDeleteUser(contents);

    case "ADD_WAREHOUSE": return handleAddWarehouse(contents);
    case "EDIT_WAREHOUSE": return handleEditWarehouse(contents);
    case "DELETE_WAREHOUSE": return handleDeleteWarehouse(contents);
    case "ADD_INVENTORY_AREA": return handleAddInventoryArea(contents);
    case "EDIT_INVENTORY_AREA": return handleEditInventoryArea(contents);
    case "DELETE_INVENTORY_AREA": return handleDeleteInventoryArea(contents);

    case "ADD_MATERIAL": return handleAddMaterial(contents);
    case "EDIT_MATERIAL": return handleEditMaterial(contents);
    case "DELETE_MATERIAL": return handleDeleteMaterial(contents);

    case "ADD_SUPPLIER": return handleAddSupplier(contents);
    case "EDIT_SUPPLIER": return handleEditSupplier(contents);
    case "DELETE_SUPPLIER": return handleDeleteSupplier(contents);
    case "ADD_SUPPLIER_PRICE": return handleAddSupplierPrice(contents, session);
    case "EDIT_SUPPLIER_PRICE": return handleEditSupplierPrice(contents, session);
    case "DELETE_SUPPLIER_PRICE": return handleDeleteSupplierPrice(contents);

    case "ADD_PACK_CATEGORY": return handleAddPackCategory(contents);
    case "DELETE_PACK_CATEGORY": return handleDeletePackCategory(contents);
    case "ADD_BOM_ITEM": return handleAddBomItem(contents);
    case "DELETE_BOM_ITEM": return handleDeleteBomItem(contents);

    case "TRANSACTION": return handleRecordTransaction(contents);
    case "CREATE_SALE": return handleCreateSale(contents, session);
    case "CONFIRM_SALE": return handleConfirmSale(contents, session);
    case "ADD_SALE_PAYMENT": return handleAddSalePayment(contents, session);
    case "CANCEL_SALE": return handleCancelSale(contents, session);
    case "CREATE_PACK_JOB": return handleCreatePackJob(contents);
    case "LOG_PRODUCTIVITY": return handleLogProductivity(contents, session);
    case "LOG_CLIENT_ORDERS": return handleLogClientOrders(contents, session);
    case "SAVE_PRODUCTIVITY_TARGET": return handleSaveProductivityTarget(contents);
    case "ADD_PRODUCTION_TARGET": return handleAddProductionTarget(contents, session);
    case "EDIT_PRODUCTION_TARGET": return handleEditProductionTarget(contents);
    case "DELETE_PRODUCTION_TARGET": return handleDeleteProductionTarget(contents);
    case "ADD_ASSET": return handleAddAsset(contents);
    case "EDIT_ASSET": return handleEditAsset(contents);
    case "DELETE_ASSET": return handleDeleteAsset(contents);

    case "CREATE_RO": return handleCreateRO(contents);
    case "CREATE_RO_BULK": return handleCreateROBulk(contents);
    case "APPROVE_PO": return handleApprovePO(contents);
    case "CANCEL_PO": return handleCancelPO(contents);
    case "RECEIVE_PO": return handleReceivePO(contents, session);

    case "ADD_OVERHEAD_ITEM": return handleAddOverheadItem(contents);
    case "EDIT_OVERHEAD_ITEM": return handleEditOverheadItem(contents);
    case "DELETE_OVERHEAD_ITEM": return handleDeleteOverheadItem(contents);
    case "SAVE_HPP_SETTINGS": return handleSaveHppSettings(contents);
    case "SAVE_HANDLING_FEE": return handleSaveHandlingFee(contents);

    case "CREATE_CASE": return handleCreateCase(contents);
    case "UPDATE_CASE": return handleUpdateCase(contents);
    case "SAVE_SLA_SETTINGS": return handleSaveSlaSettings(contents);

    case "SAVE_ROLE_PERMISSIONS": return handleSaveRolePermissions(contents);
    case "ADD_ROLE": return handleAddRole(contents);
    case "DELETE_ROLE": return handleDeleteRole(contents);

    case "ARCHIVE_OLD_DATA": return handleArchiveOldData(contents);

    case "AI_CHAT": return handleAiChat_(contents, session);

    default: return createJsonResponse({ success: false, message: "Action tidak dikenali: " + action });
  }
}

function resolveActionWarehouses_(action, contents) {
  if (action === "CONFIRM_SALE" || action === "ADD_SALE_PAYMENT" || action === "CANCEL_SALE") {
    const sale = sheetToJson(SHEETS.SALES_HEADER).find(x => String(x["Sales No"]) === String(contents.salesNo || ""));
    return sale && sale["Warehouse ID"] ? [sale["Warehouse ID"]] : [];
  }
  if (action === "TRANSACTION") {
    const trxType = String(contents.transType || "").toUpperCase();
    const whs = new Set();
    const primary = contents.warehouseId || contents.originWhId || contents.destWhId;
    if (primary) whs.add(primary);
    if ((trxType === "OUT" || trxType === "TRANSFER") && (contents.originWhId || contents.warehouseId)) {
      whs.add(contents.originWhId || contents.warehouseId);
    }
    if (trxType === "TRANSFER" && contents.destWhId) whs.add(contents.destWhId);
    return Array.from(whs);
  }
  if (action === "RECEIVE_PO" || action === "APPROVE_PO" || action === "CANCEL_PO") {

    const po = sheetToJson(SHEETS.PURCHASE_ORDER).find(p => p["PO Number"] === contents.poNumber);
    return po ? [po["Destination WH ID"]] : [];
  }
  const single = contents.warehouseId || contents.destinationWhId;
  return single ? [single] : [];
}

function acquireActionLocks_(action, contents) {
  // AI_CHAT tidak pernah menulis data secara langsung (query tool = baca saja, propose_* cuma
  // mengusulkan tanpa eksekusi) dan bisa makan waktu beberapa detik menunggu respons Gemini API -
  // kalau ikut kena global lock spt action lain, SEMUA user lain di semua gudang ikut ke-blok selama itu.
  // Aksi nyata hasil konfirmasi (mis. CREATE_RO) tetap lewat action aslinya di request TERPISAH,
  // jadi tetap kena lock warehouse-scoped seperti biasa - tidak ada celah keamanan di sini.
  if (action === "AI_CHAT") return null;
  if (WAREHOUSE_SCOPED_ACTIONS.indexOf(action) === -1) return acquireGlobalLock_();

  const whs = resolveActionWarehouses_(action, contents);
  if (whs.length === 0) return acquireGlobalLock_();

  const sorted = whs.slice().sort();
  const acquiredKeys = [], acquiredHandles = [];
  try {
    sorted.forEach(wh => {
      acquiredHandles.push(acquireNamedLock_("WH_" + wh, 10000));
      acquiredKeys.push(wh);
    });
  } catch (err) {

    for (let i = acquiredKeys.length - 1; i >= 0; i--) releaseNamedLock_(acquiredKeys[i], acquiredHandles[i]);
    throw err;
  }
  return { type: "named", keys: sorted, handles: acquiredHandles };
}

function releaseActionLocks_(lockInfo) {
  if (!lockInfo) return;
  if (lockInfo.type === "global") { lockInfo.lock.releaseLock(); return; }
  for (let i = lockInfo.keys.length - 1; i >= 0; i--) releaseNamedLock_(lockInfo.keys[i], lockInfo.handles[i]);
}

function acquireGlobalLock_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  return { type: "global", lock: lock };
}

function acquireNamedLock_(key, timeoutMs) {
  const cache = CacheService.getScriptCache();
  const flagKey = "LOCKFLAG_" + key;
  const myId = Utilities.getUuid();
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    const gate = LockService.getScriptLock();
    let acquired = false;
    try {
      gate.waitLock(3000);
      if (!cache.get(flagKey)) {
        cache.put(flagKey, myId, 30);
        acquired = true;
      }
    } finally {
      gate.releaseLock();
    }
    if (acquired) return myId;
    Utilities.sleep(100 + Math.floor(Math.random() * 100));
  }
  throw new Error("Gagal mengunci gudang '" + key + "' - sistem sedang sangat sibuk, coba lagi.");
}

function releaseNamedLock_(key, myId) {
  const cache = CacheService.getScriptCache();
  const flagKey = "LOCKFLAG_" + key;
  const gate = LockService.getScriptLock();
  try {
    gate.waitLock(3000);
    if (cache.get(flagKey) === myId) cache.remove(flagKey);
  } finally {
    gate.releaseLock();
  }
}

function withIdLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try { return fn(); } finally { lock.releaseLock(); }
}

const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_LOCKOUT_SECONDS = 900;

function checkLoginRateLimit_(username) {
  if (!username) return true;
  const raw = CacheService.getScriptCache().get("LOGINFAIL_" + username);
  return Number(raw || 0) < LOGIN_MAX_ATTEMPTS;
}
function recordLoginFailure_(username) {
  if (!username) return;
  const cache = CacheService.getScriptCache();
  const key = "LOGINFAIL_" + username;
  cache.put(key, String(Number(cache.get(key) || 0) + 1), LOGIN_LOCKOUT_SECONDS);
}
function clearLoginFailures_(username) {
  if (username) CacheService.getScriptCache().remove("LOGINFAIL_" + username);
}

function handleLogin(payload) {
  const username = String(payload.username || "").trim();

  if (!checkLoginRateLimit_(username)) {
    appendAuditRow_(username, "-", "LOGIN", "-", "BLOCKED", "Rate limit - terlalu banyak percobaan gagal beruntun");
    return createJsonResponse({ success: false, message: "Terlalu banyak percobaan login gagal. Coba lagi dalam " + Math.ceil(LOGIN_LOCKOUT_SECONDS / 60) + " menit." });
  }

  const users = sheetToJson(SHEETS.USERS);
  const user = users.find(u => u.username === username);

  if (user && verifyPassword(payload.password, user.password)) {

    if (String(user.password).indexOf("v2$") !== 0) {
      getSheet(SHEETS.USERS).getRange(user._row, 2).setValue(hashPasswordSalted_(payload.password));
    }
    clearLoginFailures_(username);
    const safeUser = {
      username: user.username,
      namaUser: user.namaUser,
      role: user.role,
      assignedWarehouse: user.assignedWarehouse,
      resolvedWarehouseId: resolveWarehouseId(user.assignedWarehouse)
    };
    const token = createSession(safeUser);
    appendAuditRow_(username, user.role, "LOGIN", "-", "SUCCESS", "Login berhasil");    return createJsonResponse({ success: true, user: safeUser, token: token });
  }

  recordLoginFailure_(username);
  appendAuditRow_(username, "-", "LOGIN", "-", "FAILED", "Username atau password salah");
  return createJsonResponse({ success: false, message: "Username atau password salah." });
}

function getCurrentStock(warehouseId, materialId, invRows) {
  const inv = (invRows || sheetToJson(SHEETS.INVENTORY)).find(x => x["Warehouse ID"] === warehouseId && x["Material ID"] === materialId);
  return {
    onHand: inv ? Number(inv["Qty On Hand"] || 0) : 0,
    available: inv ? Number(inv["Qty Available"] || 0) : 0
  };
}

function convertToBaseUnit(usageQty, material) {
  const k1 = Number(material["konversi qty 1"]) || 1;
  const k2 = Number(material["konversi qty 2"]) || 1;
  if (k1 <= 0) return usageQty;
  return usageQty * (k2 / k1);
}

function getUsageUnitCost(material) {
  const k1 = Number(material["konversi qty 1"]) || 1;
  const k2 = Number(material["konversi qty 2"]) || 1;
  const baseUnitPrice = Number(material["Unit Price (Rp)"] || 0);
  const price = k1 > 0 ? baseUnitPrice * (k2 / k1) : baseUnitPrice;
  return isFinite(price) ? price : 0;
}


// =============================================================================
// PENJUALAN MATERIAL — draft, konfirmasi stok, invoice, pembayaran, pembatalan
// =============================================================================
function nextSalesSequence_(prefix) {
  return withIdLock_(function () {
    const props = PropertiesService.getScriptProperties();
    const year = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy");
    const key = prefix + "_SEQ_" + year;
    const next = Number(props.getProperty(key) || 0) + 1;
    props.setProperty(key, String(next));
    return { year: year, sequence: next };
  });
}

function findSaleByNo_(salesNo) {
  return sheetToJson(SHEETS.SALES_HEADER).find(x => String(x["Sales No"]) === String(salesNo || "")) || null;
}

function findOrCreateSalesBuyer_(buyerName, address, contact, email, session) {
  const normalized = String(buyerName || "").trim().toLowerCase();
  if (!normalized) throw new Error("Nama buyer wajib diisi.");
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet(SHEETS.SALES_BUYER);
    const existing = sheetToJson(SHEETS.SALES_BUYER).find(x =>
      String(x["Buyer Name"] || "").trim().toLowerCase() === normalized &&
      String(x["Status"] || "ACTIVE").toUpperCase() !== "INACTIVE"
    );
    if (existing) {
      const updates = {};
      if (address && !existing["Address"]) updates["Address"] = address;
      if (contact && !existing["Contact"]) updates["Contact"] = contact;
      if (email && !existing["Email"]) updates["Email"] = email;
      if (Object.keys(updates).length) updateRowByHeader(SHEETS.SALES_BUYER, existing._row, updates);
      return { id: existing["Buyer ID"], name: existing["Buyer Name"], address: address || existing["Address"] || "", contact: contact || existing["Contact"] || "" };
    }
    const buyerId = "BUY-" + Utilities.getUuid().replace(/-/g, "").substring(0, 10).toUpperCase();
    const values = {
      "Buyer ID": buyerId, "Buyer Name": String(buyerName).trim(), "Address": address || "",
      "Contact": contact || "", "Email": email || "", "Status": "ACTIVE",
      "Created At": Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss"),
      "Created By": (session && session.namaUser) || "System"
    };
    const headers = getSheetHeaders(SHEETS.SALES_BUYER);
    sheet.appendRow(headers.map(h => values[h] !== undefined ? values[h] : ""));
    return { id: buyerId, name: values["Buyer Name"], address: values["Address"], contact: values["Contact"] };
  } finally {
    lock.releaseLock();
  }
}

function handleCreateSale(payload, session) {
  const missing = requireFields(payload, ["warehouseId", "buyerName", "items"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  const items = Array.isArray(payload.items) ? payload.items : [];
  if (!items.length || items.length > 50) return createJsonResponse({ success: false, message: "Penjualan harus berisi 1–50 baris material." });

  const warehouseId = String(payload.warehouseId).trim();
  const requestId = String(payload.clientRequestId || Utilities.getUuid()).trim();
  const existingRequest = sheetToJson(SHEETS.SALES_HEADER).find(x => String(x["Client Request ID"] || "") === requestId);
  if (existingRequest) {
    return createJsonResponse({ success: true, duplicate: true, salesNo: existingRequest["Sales No"], invoiceNo: existingRequest["Invoice No"], status: existingRequest["Status"], message: "Permintaan penjualan ini sudah tersimpan." });
  }

  const warehouseName = getWarehouseNameById(warehouseId);
  const materialRows = sheetToJsonCached_(SHEETS.MATERIAL).filter(x => x["Warehouse Name"] === warehouseName || x["Warehouse Name"] === warehouseId);
  const detailRows = [];
  let subtotal = 0;
  for (let i = 0; i < items.length; i++) {
    const item = items[i] || {};
    const materialId = String(item.materialId || "").trim();
    const qty = Number(item.qty);
    const price = Number(item.sellingPrice);
    if (!materialId || !isFinite(qty) || qty <= 0 || !isFinite(price) || price < 0) {
      return createJsonResponse({ success: false, message: "Baris " + (i + 1) + " tidak valid. SKU, qty (>0), dan harga jual (>=0) wajib benar." });
    }
    const material = materialRows.find(x => String(x["Material ID"]) === materialId);
    if (!material) return createJsonResponse({ success: false, message: "Material " + materialId + " tidak terdaftar pada gudang " + warehouseId + "." });
    const lineSubtotal = Math.round(qty * price);
    subtotal += lineSubtotal;
    // Penjualan memakai satuan stok Master Material secara langsung; jangan terapkan faktor konversi pemakaian.
    const unitCost = Math.max(0, Number(material["Unit Price (Rp)"] || 0));
    detailRows.push({
      "Sales No": "", "Line No": i + 1, "Material ID": materialId,
      "Material Name": material["Material Name"] || item.materialName || materialId,
      "UOM": material["UOM"] || item.uom || "",
      "Qty": qty, "Selling Price (Rp)": price, "Subtotal (Rp)": lineSubtotal,
      "Unit Cost Snapshot (Rp)": unitCost, "Total Cost Snapshot (Rp)": Math.round(qty * unitCost)
    });
  }
  const discount = Number(payload.discount || 0);
  if (!isFinite(discount) || discount < 0 || discount > subtotal) return createJsonResponse({ success: false, message: "Diskon harus antara Rp0 dan subtotal." });
  const total = subtotal - discount;
  const buyer = findOrCreateSalesBuyer_(payload.buyerName, payload.buyerAddress || "", payload.buyerContact || "", payload.buyerEmail || "", session);
  const seq = nextSalesSequence_("SALES");
  const salesNo = "SL-" + seq.year + "-" + String(seq.sequence).padStart(6, "0");
  const invoiceNo = "INV/WM/" + seq.year + "/" + String(seq.sequence).padStart(6, "0");
  const now = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");
  const saleDate = payload.date || Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");

  appendRowsByHeader(SHEETS.SALES_HEADER, [{
    "Sales No": salesNo, "Invoice No": invoiceNo, "Date": saleDate, "Warehouse ID": warehouseId,
    "Buyer ID": buyer.id, "Buyer Name": buyer.name, "Buyer Address": buyer.address, "Buyer Contact": buyer.contact,
    "Status": "DRAFT", "Payment Status": "UNPAID", "Subtotal (Rp)": subtotal, "Discount (Rp)": discount,
    "Total (Rp)": total, "Paid (Rp)": 0, "Balance (Rp)": total, "Notes": String(payload.notes || ""),
    "Created By": (session && session.namaUser) || "System", "Created At": now,
    "Client Request ID": requestId
  }]);
  detailRows.forEach(x => { x["Sales No"] = salesNo; });
  appendRowsByHeader(SHEETS.SALES_DETAIL, detailRows);

  return createJsonResponse({ success: true, salesNo: salesNo, invoiceNo: invoiceNo, status: "DRAFT", message: "Draft penjualan berhasil disimpan. Stok belum dikurangi." });
}

function handleConfirmSale(payload, session) {
  const sale = findSaleByNo_(payload.salesNo);
  if (!sale) return createJsonResponse({ success: false, message: "Nomor penjualan tidak ditemukan." });
  if (String(sale["Status"]).toUpperCase() !== "DRAFT") return createJsonResponse({ success: false, message: "Hanya draft yang dapat dikonfirmasi. Status saat ini: " + sale["Status"] + "." });
  const details = sheetToJson(SHEETS.SALES_DETAIL).filter(x => String(x["Sales No"]) === String(payload.salesNo));
  if (!details.length) return createJsonResponse({ success: false, message: "Detail material penjualan tidak ditemukan." });

  const cache = {
    matList: sheetToJson(SHEETS.MATERIAL),
    invRows: sheetToJson(SHEETS.INVENTORY),
    invSheet: getSheet(SHEETS.INVENTORY)
  };
  const grouped = {};
  details.forEach(d => {
    const id = String(d["Material ID"]);
    if (!grouped[id]) grouped[id] = { materialId: id, materialName: d["Material Name"], qty: 0 };
    grouped[id].qty += Number(d["Qty"] || 0);
  });
  const shortages = [];
  Object.keys(grouped).forEach(id => {
    const g = grouped[id];
    const stock = getCurrentStock(sale["Warehouse ID"], id, cache.invRows);
    if (stock.available < g.qty) shortages.push(id + ": tersedia " + stock.available + ", diperlukan " + g.qty);
  });
  if (shortages.length) return createJsonResponse({ success: false, message: "Stok tidak mencukupi. Draft tidak dikonfirmasi:\n- " + shortages.join("\n- ") });

  const operator = (session && session.namaUser) || "System";
  Object.keys(grouped).forEach(id => {
    const g = grouped[id];
    const output = handleRecordTransaction({
      warehouseId: sale["Warehouse ID"], materialId: g.materialId, materialName: g.materialName,
      transType: "OUT", qty: g.qty, referenceNo: sale["Invoice No"] || sale["Sales No"],
      transactionCategory: "PENJUALAN", buyerName: sale["Buyer Name"], operator: operator
    }, true, cache);
    const parsed = JSON.parse(output.getContent());
    if (!parsed.success) throw new Error(parsed.message || "Gagal mencatat OUT penjualan.");
  });
  updateRowByHeader(SHEETS.SALES_HEADER, sale._row, {
    "Status": "CONFIRMED", "Confirmed By": operator,
    "Confirmed At": Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss")
  });
  return createJsonResponse({ success: true, salesNo: sale["Sales No"], invoiceNo: sale["Invoice No"], status: "CONFIRMED", message: "Penjualan dikonfirmasi. Stok berhasil dikurangi dan OUT ditandai PENJUALAN." });
}

function handleAddSalePayment(payload, session) {
  const requestId = String(payload.clientRequestId || "").trim();
  if (requestId) {
    const prior = sheetToJson(SHEETS.SALES_PAYMENT).find(x => String(x["Payment Request ID"] || "") === requestId);
    if (prior) {
      const priorSale = findSaleByNo_(prior["Sales No"]);
      if (priorSale) {
        const priorPayments = sheetToJson(SHEETS.SALES_PAYMENT).filter(x => String(x["Sales No"]) === String(priorSale["Sales No"]));
        const paidTotal = priorPayments.reduce((sum, x) => sum + Number(x["Amount (Rp)"] || 0), 0);
        const balanceTotal = Math.max(0, Number(priorSale["Total (Rp)"] || 0) - paidTotal);
        updateRowByHeader(SHEETS.SALES_HEADER, priorSale._row, { "Paid (Rp)": paidTotal, "Balance (Rp)": balanceTotal, "Payment Status": balanceTotal <= 0 ? "PAID" : paidTotal > 0 ? "PARTIAL" : "UNPAID" });
      }
      return createJsonResponse({ success: true, duplicate: true, paymentId: prior["Payment ID"], paymentStatus: "RECORDED", message: "Pembayaran ini sudah tercatat sebelumnya." });
    }
  }
  const sale = findSaleByNo_(payload.salesNo);
  if (!sale) return createJsonResponse({ success: false, message: "Nomor penjualan tidak ditemukan." });
  if (String(sale["Status"]).toUpperCase() !== "CONFIRMED") return createJsonResponse({ success: false, message: "Pembayaran hanya dapat dicatat untuk penjualan yang sudah dikonfirmasi." });
  const amount = Number(payload.amount);
  const total = Number(sale["Total (Rp)"] || 0);
  const paymentRows = sheetToJson(SHEETS.SALES_PAYMENT).filter(x => String(x["Sales No"]) === String(sale["Sales No"]));
  const paid = paymentRows.reduce((sum, x) => sum + Number(x["Amount (Rp)"] || 0), 0);
  const balance = Math.max(0, total - paid);
  if (!isFinite(amount) || amount <= 0) return createJsonResponse({ success: false, message: "Nominal pembayaran harus lebih besar dari 0." });
  if (amount > balance) return createJsonResponse({ success: false, message: "Nominal melebihi sisa tagihan " + balance + "." });

  const newPaid = paid + amount;
  const newBalance = Math.max(0, total - newPaid);
  const payStatus = newBalance <= 0 ? "PAID" : "PARTIAL";
  const now = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");
  const paymentSeq = nextSalesSequence_("SALEPAY");
  const paymentId = "PAY-" + paymentSeq.year + "-" + String(paymentSeq.sequence).padStart(6, "0");
  const operator = (session && session.namaUser) || "System";
  appendRowsByHeader(SHEETS.SALES_PAYMENT, [{
    "Payment ID": paymentId, "Sales No": sale["Sales No"], "Invoice No": sale["Invoice No"],
    "Payment Date": payload.paymentDate || Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd"),
    "Amount (Rp)": amount, "Payment Method": payload.paymentMethod || "TRANSFER",
    "Reference": payload.reference || "", "Notes": payload.notes || "", "Recorded By": operator, "Recorded At": now, "Payment Request ID": requestId,
    "Cumulative Paid (Rp)": newPaid, "Balance After (Rp)": newBalance
  }]);
  updateRowByHeader(SHEETS.SALES_HEADER, sale._row, { "Paid (Rp)": newPaid, "Balance (Rp)": newBalance, "Payment Status": payStatus });
  return createJsonResponse({ success: true, paymentId: paymentId, paymentStatus: payStatus, balance: newBalance, message: "Pembayaran berhasil dicatat." });
}

function handleCancelSale(payload, session) {
  const sale = findSaleByNo_(payload.salesNo);
  if (!sale) return createJsonResponse({ success: false, message: "Nomor penjualan tidak ditemukan." });
  const status = String(sale["Status"] || "").toUpperCase();
  if (status === "CANCELLED") return createJsonResponse({ success: false, message: "Penjualan sudah dibatalkan." });
  const recordedPayments = sheetToJson(SHEETS.SALES_PAYMENT).filter(x => String(x["Sales No"]) === String(sale["Sales No"]));
  const recordedPaid = recordedPayments.reduce((sum, x) => sum + Number(x["Amount (Rp)"] || 0), 0);
  if (recordedPaid > 0) return createJsonResponse({ success: false, message: "Penjualan sudah memiliki pembayaran. Proses pembatalan/refund harus dicatat terpisah agar saldo kas tetap dapat diaudit." });

  if (status === "CONFIRMED") {
    const details = sheetToJson(SHEETS.SALES_DETAIL).filter(x => String(x["Sales No"]) === String(payload.salesNo));
    const cache = {
      matList: sheetToJson(SHEETS.MATERIAL),
      invRows: sheetToJson(SHEETS.INVENTORY),
      invSheet: getSheet(SHEETS.INVENTORY)
    };
    const grouped = {};
    details.forEach(d => {
      const id = String(d["Material ID"]);
      if (!grouped[id]) grouped[id] = { materialId: id, materialName: d["Material Name"], qty: 0 };
      grouped[id].qty += Number(d["Qty"] || 0);
    });
    const operator = (session && session.namaUser) || "System";
    Object.keys(grouped).forEach(id => {
      const g = grouped[id];
      const output = handleRecordTransaction({
        warehouseId: sale["Warehouse ID"], materialId: g.materialId, materialName: g.materialName,
        transType: "IN", qty: g.qty, referenceNo: "CANCEL-" + (sale["Invoice No"] || sale["Sales No"]),
        transactionCategory: "RETUR_PENJUALAN", buyerName: sale["Buyer Name"], operator: operator
      }, true, cache);
      const parsed = JSON.parse(output.getContent());
      if (!parsed.success) throw new Error(parsed.message || "Gagal memulihkan stok.");
    });
  } else if (status !== "DRAFT") {
    return createJsonResponse({ success: false, message: "Status penjualan tidak dapat dibatalkan: " + status + "." });
  }
  updateRowByHeader(SHEETS.SALES_HEADER, sale._row, {
    "Status": "CANCELLED", "Cancelled By": (session && session.namaUser) || "System",
    "Cancelled At": Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss")
  });
  return createJsonResponse({ success: true, message: status === "CONFIRMED" ? "Penjualan dibatalkan dan stok dipulihkan melalui transaksi IN." : "Draft penjualan dibatalkan." });
}

function handleRecordTransaction(payload, skipStockCheck, cache) {
  const trxType = String(payload.transType || "").toUpperCase();
  const qty = Number(payload.qty);

  if (trxType === "ADJUSTMENT") {
    if (!qty || qty === 0) return createJsonResponse({ success: false, message: "Qty koreksi tidak boleh 0." });
  } else if (!qty || qty <= 0) {
    return createJsonResponse({ success: false, message: "Qty harus lebih besar dari 0." });
  }

  const originWh = payload.originWhId || payload.warehouseId;
  if (trxType === "ADJUSTMENT" && qty < 0) {

    const stock = getCurrentStock(originWh, payload.materialId, (cache && cache.invRows));
    if (stock.onHand + qty < 0) {
      return createJsonResponse({ success: false, message: "Koreksi tidak valid - stok saat ini (" + stock.onHand + ") akan menjadi negatif." });
    }
  } else if (!skipStockCheck && (trxType === "OUT" || trxType === "TRANSFER")) {
    const stock = getCurrentStock(originWh, payload.materialId, (cache && cache.invRows));
    if (stock.available < qty) {
      return createJsonResponse({
        success: false,
        message: "Stok tidak mencukupi untuk " + payload.materialId + " di " + originWh + ". Tersedia: " + stock.available + ", diminta: " + qty + "."
      });
    }
  }

  const sheetLog = getSheet(SHEETS.TRANSACTION);
  // PERFORMA & KEAMANAN: gunakan sequence number + timestamp untuk TRX ID, bukan timestamp doang.
  // Timestamp murni bisa collide kalau 2 request masuk di milidetik yang sama (terutama saat bulk import).
  // withIdLock_ memastikan urutan angka unik walau request bersamaan.
  const trxId = withIdLock_(function() {
    const props = PropertiesService.getScriptProperties();
    const year = new Date().getFullYear();
    const key = "TRX_SEQ_" + year;
    const last = Number(props.getProperty(key) || 0) + 1;
    props.setProperty(key, String(last));
    return "TRX-" + year + "-" + String(last).padStart(6, "0");
  });
  const todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");

  const originWhVal = payload.originWhId || ((trxType === "OUT" || trxType === "ADJUSTMENT") ? payload.warehouseId : "-");
  const destWhVal = payload.destWhId || (trxType === "IN" ? payload.warehouseId : "-");

  appendRowByHeader(SHEETS.TRANSACTION, {
    "Trx ID": trxId, "Date": todayStr, "Trx Type": trxType, "Origin WH ID": originWhVal, "Dest WH ID": destWhVal,
    "Material ID": payload.materialId, "Material Name": payload.materialName || "", "Qty": qty,
    "Reference No": payload.referenceNo || "-", "Operator": payload.operator || "System",
    "Transaction Category": String(payload.transactionCategory || (trxType === "OUT" ? "OPERASIONAL" : trxType === "IN" ? "INBOUND" : trxType === "TRANSFER" ? "TRANSFER" : trxType === "ADJUSTMENT" ? "ADJUSTMENT" : "")).toUpperCase(),
    "Buyer": payload.buyerName || ""
  });

  if (trxType === "IN") {
    recalculateInventoryStock(destWhVal, payload.materialId, qty, cache);
  } else if (trxType === "OUT") {
    recalculateInventoryStock(originWhVal, payload.materialId, -qty, cache);
  } else if (trxType === "TRANSFER") {
    recalculateInventoryStock(originWhVal, payload.materialId, -qty, cache);
    recalculateInventoryStock(destWhVal, payload.materialId, qty, cache);
  } else if (trxType === "ADJUSTMENT") {
    recalculateInventoryStock(originWhVal, payload.materialId, qty, cache);
  }

  return createJsonResponse({ success: true, message: "Transaksi berhasil dicatat.", trxId: trxId });
}

function recalculateInventoryStock(warehouseId, materialId, deltaQty, cache) {
  const sheetInv = (cache && cache.invSheet) || getSheet(SHEETS.INVENTORY);
  const matList = (cache && cache.matList) || sheetToJson(SHEETS.MATERIAL);
  const invRows = (cache && cache.invRows) || sheetToJson(SHEETS.INVENTORY);

  const whName = getWarehouseNameById(warehouseId);
  const matInfo = matList.find(m => m["Material ID"] === materialId && m["Warehouse Name"] === whName) || {};
  const safetyStock = Number(matInfo["Min Safety Stock"] || 0);
  const rop = Number(matInfo["Reorder Point (ROP)"] || 0);
  const unitPrice = Number(matInfo["Unit Price (Rp)"] || 0);
  const materialName = matInfo["Material Name"] || "";

  const existing = invRows.find(r => r["Warehouse ID"] === warehouseId && r["Material ID"] === materialId);
  const prevQtyOnHand = existing ? Number(existing["Qty On Hand"] || 0) : 0;
  const qtyOnHand = prevQtyOnHand + deltaQty;
  const qtyReserved = existing ? Number(existing["Qty Reserved"] || 0) : 0;
  const qtyAvailable = qtyOnHand - qtyReserved;
  const totalValuation = qtyOnHand * unitPrice;

  let statusAlert = "SAFE";
  if (qtyAvailable <= safetyStock) statusAlert = "CRITICAL";
  else if (qtyAvailable <= rop) statusAlert = "REORDER";

  if (existing) {
    // PERFORMA: digabung jadi 1 panggilan setValues() buat kolom 6-11 (sebelumnya 5 panggilan setValue()
    // terpisah - fungsi ini dipanggil di TIAP transaksi stok, jalur paling sering dieksekusi di seluruh
    // app). Kolom 7 (Qty Reserved) ikut ditulis ulang tapi pakai nilai qtyReserved yang sudah dibaca di
    // atas (tidak berubah), jadi hasilnya identik dgn versi lama yang melewatkan kolom itu.
    sheetInv.getRange(existing._row, 6, 1, 6).setValues([[qtyOnHand, qtyReserved, qtyAvailable, unitPrice, totalValuation, statusAlert]]);

    existing["Qty On Hand"] = qtyOnHand; existing["Qty Available"] = qtyAvailable;
    existing["Total Valuation (Rp)"] = totalValuation; existing["Status Alert"] = statusAlert;
  } else {

    const stockId = "STK-" + warehouseId.replace(/^WH-/, "").replace(/-\d+$/, "") + "-" + materialId;
    sheetInv.appendRow([stockId, warehouseId, materialId, materialName, "-", qtyOnHand, 0, qtyAvailable, unitPrice, totalValuation, statusAlert]);

    if (cache && cache.invRows) {
      cache.invRows.push({
        "Stock ID": stockId, "Warehouse ID": warehouseId, "Material ID": materialId, "Material Name": materialName,
        "Bin Location": "-", "Qty On Hand": qtyOnHand, "Qty Reserved": 0, "Qty Available": qtyAvailable,
        "Unit Price (Rp)": unitPrice, "Total Valuation (Rp)": totalValuation, "Status Alert": statusAlert,
        _row: sheetInv.getLastRow()
      });
    }
  }
}

function findPackJob(awb, warehouseId) {
  return sheetToJson(SHEETS.PACK_LOG).find(r => String(r["Awb"]).trim() === String(awb).trim() && r["Warehouse ID"] === warehouseId) || null;
}

function validateBomAvailability(warehouseId, packCategoryCode, packQty) {
  const recipes = sheetToJson(SHEETS.BOM_RECIPE).filter(b => b["Pack Category Code"] === packCategoryCode && b["Warehouse ID"] === warehouseId);
  if (recipes.length === 0) {
    return { success: false, message: "Resep BOM untuk Pack Category " + packCategoryCode + " di gudang " + warehouseId + " tidak ditemukan." };
  }
  const whName = getWarehouseNameById(warehouseId);
  const materials = sheetToJson(SHEETS.MATERIAL).filter(m => m["Warehouse Name"] === whName);

  const invRows = sheetToJson(SHEETS.INVENTORY);

  const shortages = [];
  const plan = recipes.map(item => {
    const usageQty = Number(item["Usage Qty"] || item["qty"] || 1) * packQty;
    const material = materials.find(m => m["Material ID"] === item["Material ID"]);
    const baseUsage = material ? convertToBaseUnit(usageQty, material) : usageQty;

    const subtotalCost = material ? getUsageUnitCost(material) * usageQty : Number(item["Subtotal Cost"] || 0) * packQty;
    return { materialId: item["Material ID"], materialName: item["Material Name"], baseUsage: baseUsage, subtotalCost: subtotalCost };
  });
  const totalUsageByMaterial = {};
  plan.forEach(p => { totalUsageByMaterial[p.materialId] = (totalUsageByMaterial[p.materialId] || 0) + p.baseUsage; });
  Object.keys(totalUsageByMaterial).forEach(materialId => {
    const stock = getCurrentStock(warehouseId, materialId, invRows);
    const needed = totalUsageByMaterial[materialId];
    if (stock.available < needed) {
      const materialName = (plan.find(p => p.materialId === materialId) || {}).materialName || materialId;
      shortages.push(materialId + " (" + materialName + "): tersedia " + stock.available + ", butuh " + needed.toFixed(3));
    }
  });

  if (shortages.length > 0) {
    return { success: false, message: "Stok material tidak mencukupi untuk packing ini:\n- " + shortages.join("\n- ") };
  }

  const totalPackingCost = plan.reduce((s, p) => s + p.subtotalCost, 0);
  const totalQtyUsed = plan.reduce((s, p) => s + p.baseUsage, 0);
  const unitCostPerPaket = packQty > 0 ? totalPackingCost / packQty : totalPackingCost;
  return { success: true, plan: plan, totalQtyUsed: totalQtyUsed, unitCostPerPaket: unitCostPerPaket, totalPackingCost: totalPackingCost };
}

function handleCreatePackJob(payload) {
  const missing = requireFields(payload, ["warehouseId", "awb", "packCategoryCode", "packerName"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const existing = findPackJob(payload.awb, payload.warehouseId);
  if (existing) {
    return createJsonResponse({ success: false, message: "AWB " + payload.awb + " sudah pernah di-outbound di gudang ini pada " + existing["Date"] + "." });
  }

  const packQty = Number(payload.packQty || 1);
  const check = validateBomAvailability(payload.warehouseId, payload.packCategoryCode, packQty);
  if (!check.success) return createJsonResponse({ success: false, message: check.message });

  const todayStr = payload.date || Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  const packerName = String(payload.packerName).trim();

  getSheet(SHEETS.PACK_LOG).appendRow([
    payload.awb, todayStr, payload.warehouseId, payload.merchantName || "",
    payload.packCategoryCode, payload.primaryMaterialId || "",
    check.totalQtyUsed, check.unitCostPerPaket, check.totalPackingCost, packerName, packQty
  ]);

  const stockCache = {
    matList: sheetToJson(SHEETS.MATERIAL),
    invRows: sheetToJson(SHEETS.INVENTORY),
    invSheet: getSheet(SHEETS.INVENTORY)
  };

  check.plan.forEach(p => {
    handleRecordTransaction({
      warehouseId: payload.warehouseId, materialId: p.materialId, materialName: p.materialName,
      transType: "OUT", qty: p.baseUsage, referenceNo: "OUTBOUND-AWB: " + payload.awb, operator: packerName
    }, true, stockCache);
  });

  return createJsonResponse({ success: true, message: "AWB " + payload.awb + " berhasil di-outbound. Stok BOM sudah terpotong." });
}

function ensureProductivityLogSchema() {
  ensureColumn(SHEETS.PRODUCTIVITY_LOG, "Qty Pcs");
}

function handleLogProductivity(payload, session) {
  const missing = requireFields(payload, ["warehouseId", "role", "nama", "qtyPaket"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const role = String(payload.role).trim();
  const allowedRoles = PRODUCTIVITY_ROLE_ACCESS[role];
  if (!allowedRoles) return createJsonResponse({ success: false, message: "Peran '" + role + "' tidak dikenali." });

  const isSystemCaller = session && ALL_ROLES.indexOf(session.role) !== -1;
  if (isSystemCaller && allowedRoles.indexOf(session.role) === -1) {
    return createJsonResponse({ success: false, message: "Role '" + session.role + "' tidak boleh mencatat produktivitas peran " + role + "." });
  }

  const qty = Number(payload.qtyPaket);
  if (!qty || qty <= 0) return createJsonResponse({ success: false, message: "Qty Paket harus lebih besar dari 0." });

  const qtyPcs = (payload.qtyPcs === undefined || payload.qtyPcs === "") ? 0 : Number(payload.qtyPcs);
  if (isNaN(qtyPcs) || qtyPcs < 0) return createJsonResponse({ success: false, message: "Qty Pcs harus berupa angka >= 0." });

  const todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  ensureProductivityLogSchema();
  // appendRowsByHeader (lock penuh) - LOG_PRODUCTIVITY cuma dikunci per-gudang, sheet-nya dipakai bareng semua gudang
  appendRowsByHeader(SHEETS.PRODUCTIVITY_LOG, [{
    "Date": todayStr, "Warehouse ID": payload.warehouseId, "Role": role,
    "Nama": String(payload.nama).trim(), "Qty Paket": qty, "Qty Pcs": qtyPcs,
    "Recorded At": Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss")
  }]);

  const pcsMsg = qtyPcs > 0 ? (" / " + qtyPcs + " pcs") : "";
  return createJsonResponse({ success: true, message: qty + " pkt" + pcsMsg + " tercatat untuk " + String(payload.nama).trim() + " (" + role + ")." });
}

function handleLogClientOrders(payload, session) {
  const missing = requireFields(payload, ["warehouseId", "records"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const records = Array.isArray(payload.records) ? payload.records : [];
  const todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  const recordedBy = (session && session.namaUser) || "System";
  const recordedAt = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");

  const rows = [];
  records.forEach(function (r) {
    const namaKlien = r && r.namaKlien ? String(r.namaKlien).trim() : "";
    const qty = r ? Number(r.qtyPaket) : NaN;
    if (!namaKlien || !qty || qty <= 0) return;
    rows.push([todayStr, payload.warehouseId, namaKlien, qty, (r.catatan || "").toString().trim(), recordedAt, recordedBy]);
  });

  if (!rows.length) {
    return createJsonResponse({ success: false, message: "Tidak ada baris klien yang valid. Pastikan Nama Klien & Qty Paket (>0) terisi." });
  }

  // Dikunci penuh - LOG_CLIENT_ORDERS cuma dikunci per-gudang di level aksi, tapi sheet ini dipakai
  // bareng semua gudang; getLastRow()+setValues() tanpa lock penuh bisa saling timpa baris kalau 2
  // gudang berbeda submit input klien bersamaan (pola sama seperti appendRowsByHeader).
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet(SHEETS.CLIENT_ORDER_LOG);
    const startRow = sheet.getLastRow() + 1;
    sheet.getRange(startRow, 1, rows.length, rows[0].length).setValues(rows);
  } finally {
    lock.releaseLock();
  }

  const totalQty = rows.reduce(function (sum, r) { return sum + r[3]; }, 0);
  const klienWord = rows.length === 1 ? "klien" : "klien";
  return createJsonResponse({
    success: true,
    message: rows.length + " " + klienWord + " tercatat (total " + totalQty + " pkt).",
    savedCount: rows.length,
    totalQty: totalQty
  });
}

// Generate `count` PO Number sekaligus dalam SATU kali ambil lock + SATU baca/tulis Properties,
// dipakai oleh handleCreateROBulk supaya bikin banyak PO tidak perlu lock berkali-kali (lambat & rawan antri).
function generatePoNumbers_(count) {
  return withIdLock_(function() {
    const props = PropertiesService.getScriptProperties();
    const year = new Date().getFullYear();
    const key = "PO_SEQ_" + year;
    let last = Number(props.getProperty(key) || 0);
    const result = [];
    for (let i = 0; i < count; i++) {
      last += 1;
      result.push("PO-" + year + "-" + String(last).padStart(4, "0"));
    }
    props.setProperty(key, String(last));
    return result;
  });
}
function generatePoNumber() {
  return generatePoNumbers_(1)[0];
}

function ensurePoApprovalSchema() {
  ensureColumn(SHEETS.PURCHASE_ORDER, "Qty Approved");
  ensureColumn(SHEETS.PURCHASE_ORDER, "Approved Date");
  ensureColumn(SHEETS.PURCHASE_ORDER, "Harga Satuan (Rp)");
  ensureColumn(SHEETS.PURCHASE_ORDER, "Diskon (Rp)");
  ensureColumn(SHEETS.PURCHASE_ORDER, "Ongkir (Rp)");
  ensureColumn(SHEETS.PURCHASE_ORDER, "Landed Unit Cost (Rp)");
}

// Menghitung "landed unit cost" (biaya efektif per unit setelah dikurangi diskon & ditambah ongkir)
// dari satu baris PO. Basis qty yang dipakai adalah Qty Approved (qty resmi hasil approval), supaya
// nilainya konsisten walau barang diterima bertahap (partial receiving) beberapa kali.
// Sengaja mengembalikan null kalau PO tidak punya data harga yang valid (misalnya PO lama yang dibuat
// sebelum fitur nilai pembelian ini ada) - dalam kondisi itu valuasi stok TIDAK disentuh sama sekali,
// supaya data lama tetap aman dan tidak muncul bug berupa harga tiba-tiba jadi 0.
function computePoLandedCost_(po, qtyBasisOverride) {
  const qtyApprovedRaw = po["Qty Approved"];
  const qtyBasis = qtyBasisOverride !== undefined
    ? Number(qtyBasisOverride)
    : ((qtyApprovedRaw !== undefined && qtyApprovedRaw !== "") ? Number(qtyApprovedRaw) : Number(po["Qty Ordered"] || 0));
  const hargaSatuan = Number(po["Harga Satuan (Rp)"] || 0);
  if (!(qtyBasis > 0) || !(hargaSatuan > 0)) return null;

  const ongkir = Math.max(0, Number(po["Ongkir (Rp)"] || 0));
  const subtotal = qtyBasis * hargaSatuan;
  const diskon = Math.min(Math.max(0, Number(po["Diskon (Rp)"] || 0)), subtotal); // clamp jaga-jaga supaya total tidak negatif
  const grandTotal = subtotal - diskon + ongkir;
  return grandTotal / qtyBasis;
}

function handleCreateRO(payload) {
  const missing = requireFields(payload, ["destinationWhId", "supplierId", "materialId", "qtyOrdered", "hargaSatuan"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const material = findMaterialByWarehouseId(payload.materialId, payload.destinationWhId);
  if (!material) {
    return createJsonResponse({ success: false, message: "Material ID " + payload.materialId + " tidak terdaftar di gudang " + payload.destinationWhId + "." });
  }

  const qtyOrdered = Number(payload.qtyOrdered);
  if (!(qtyOrdered > 0)) {
    return createJsonResponse({ success: false, message: "Qty order harus lebih besar dari 0." });
  }

  const hargaSatuan = Number(payload.hargaSatuan);
  if (!isFinite(hargaSatuan) || hargaSatuan < 0) {
    return createJsonResponse({ success: false, message: "Harga satuan tidak valid." });
  }
  const diskon = Number(payload.diskon || 0);
  if (!isFinite(diskon) || diskon < 0) {
    return createJsonResponse({ success: false, message: "Diskon tidak valid." });
  }
  const ongkir = Number(payload.ongkir || 0);
  if (!isFinite(ongkir) || ongkir < 0) {
    return createJsonResponse({ success: false, message: "Biaya ongkir tidak valid." });
  }
  const subtotalCek = qtyOrdered * hargaSatuan;
  if (diskon > subtotalCek) {
    return createJsonResponse({ success: false, message: "Diskon (Rp " + diskon + ") tidak boleh lebih besar dari subtotal pembelian (Rp " + subtotalCek + ")." });
  }

  ensurePoApprovalSchema();
  const poNum = generatePoNumber();
  const todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");

  // Pakai appendRowsByHeader (bukan appendRowByHeader) walau cuma 1 baris - biar dapat lock penuh yang sama
  // dengan CREATE_RO_BULK. Sheet Purchase Order dipakai bareng semua gudang, dan CREATE_RO cuma dikunci
  // per-gudang di level aksi, jadi tanpa lock penuh di sini 1 PO single dari gudang A bisa timpa baris PO
  // dari gudang B yang dibuat bersamaan (appendRowByHeader biasa tidak dikunci sama sekali).
  appendRowsByHeader(SHEETS.PURCHASE_ORDER, [{
    "PO Number": poNum, "Destination WH ID": payload.destinationWhId, "Supplier ID": payload.supplierId,
    "Supplier Name": payload.supplierName || "", "Material ID": payload.materialId, "Order Date": todayStr,
    "Expected Date": payload.expectedDate || "-", "Actual Date": "-", "Qty Ordered": qtyOrdered,
    "Qty Approved": "", "Qty Received": 0, "PO Status": "OPEN", "Delivery Performance": "-",
    "Harga Satuan (Rp)": hargaSatuan, "Diskon (Rp)": diskon, "Ongkir (Rp)": ongkir, "Landed Unit Cost (Rp)": ""
  }]);

  return createJsonResponse({ success: true, message: "PO / Request Order berhasil dibuat.", poNumber: poNum });
}

const MAX_BULK_PO_ITEMS = 50; // batas wajar sekali submit - jaga performa Sheets & mencegah payload nyasar/kelewat besar

// Bikin banyak PO/RO sekaligus dari 1 form: header (gudang tujuan, supplier, estimasi tiba) dibagi rata
// ke semua item, tiap item (material, qty, harga, diskon, ongkir) tetap jadi 1 baris PO Number sendiri -
// jadi tidak mengubah struktur sheet "purchase order" yang sudah ada (1 baris = 1 material).
// Validasi SEMUA item dulu sebelum nulis apapun (all-or-nothing) - supaya tidak ada PO nyangkut separuh
// kalau ternyata item ke-5 dari 10 datanya salah.
function handleCreateROBulk(payload) {
  const missing = requireFields(payload, ["destinationWhId", "supplierId"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const items = Array.isArray(payload.items) ? payload.items : [];
  if (items.length === 0) return createJsonResponse({ success: false, message: "Minimal 1 item material harus diisi." });
  if (items.length > MAX_BULK_PO_ITEMS) {
    return createJsonResponse({ success: false, message: "Maksimal " + MAX_BULK_PO_ITEMS + " item per PO bulk dalam sekali submit." });
  }

  // Baca sheet Material & Warehouse SEKALI di sini (bukan lewat findMaterialByWarehouseId per item,
  // yang masing-masing baca ulang seluruh sheet) - penting supaya validasi bulk tidak lambat.
  const whName = getWarehouseNameById(payload.destinationWhId);
  const materials = sheetToJson(SHEETS.MATERIAL);
  const materialExists = matId => materials.some(m => m["Material ID"] === matId && (m["Warehouse Name"] === whName || m["Warehouse Name"] === payload.destinationWhId));

  const validated = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i] || {};
    const label = "Item #" + (i + 1) + (it.materialId ? " (" + it.materialId + ")" : "");

    if (!it.materialId) return createJsonResponse({ success: false, message: label + ": material belum dipilih." });
    if (!materialExists(it.materialId)) {
      return createJsonResponse({ success: false, message: label + ": Material ID " + it.materialId + " tidak terdaftar di gudang " + payload.destinationWhId + "." });
    }

    const qtyOrdered = Number(it.qtyOrdered);
    if (!(qtyOrdered > 0)) return createJsonResponse({ success: false, message: label + ": qty order harus lebih besar dari 0." });

    const hargaSatuan = Number(it.hargaSatuan);
    if (!isFinite(hargaSatuan) || hargaSatuan < 0) return createJsonResponse({ success: false, message: label + ": harga satuan tidak valid." });

    const diskon = Number(it.diskon || 0);
    if (!isFinite(diskon) || diskon < 0) return createJsonResponse({ success: false, message: label + ": diskon tidak valid." });

    const ongkir = Number(it.ongkir || 0);
    if (!isFinite(ongkir) || ongkir < 0) return createJsonResponse({ success: false, message: label + ": biaya ongkir tidak valid." });

    const subtotalCek = qtyOrdered * hargaSatuan;
    if (diskon > subtotalCek) {
      return createJsonResponse({ success: false, message: label + ": diskon (Rp " + diskon + ") tidak boleh lebih besar dari subtotal (Rp " + subtotalCek + ")." });
    }

    validated.push({ materialId: it.materialId, qtyOrdered, hargaSatuan, diskon, ongkir });
  }

  ensurePoApprovalSchema();
  const todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  const expectedDate = payload.expectedDate || "-";

  const poNumbers = generatePoNumbers_(validated.length); // 1 lock utk semua nomor, bukan 1 lock per item
  const rows = validated.map((it, idx) => ({
    "PO Number": poNumbers[idx], "Destination WH ID": payload.destinationWhId, "Supplier ID": payload.supplierId,
    "Supplier Name": payload.supplierName || "", "Material ID": it.materialId, "Order Date": todayStr,
    "Expected Date": expectedDate, "Actual Date": "-", "Qty Ordered": it.qtyOrdered,
    "Qty Approved": "", "Qty Received": 0, "PO Status": "OPEN", "Delivery Performance": "-",
    "Harga Satuan (Rp)": it.hargaSatuan, "Diskon (Rp)": it.diskon, "Ongkir (Rp)": it.ongkir, "Landed Unit Cost (Rp)": ""
  }));

  appendRowsByHeader(SHEETS.PURCHASE_ORDER, rows);

  return createJsonResponse({
    success: true,
    message: poNumbers.length + " PO / Request Order berhasil dibuat sekaligus (" + poNumbers.join(", ") + ").",
    poNumbers: poNumbers
  });
}

function handleApprovePO(payload) {
  const po = sheetToJson(SHEETS.PURCHASE_ORDER).find(p => p["PO Number"] === payload.poNumber);
  if (!po) return createJsonResponse({ success: false, message: "PO tidak ditemukan." });
  if (po["PO Status"] !== "OPEN") {
    return createJsonResponse({ success: false, message: "PO berstatus '" + po["PO Status"] + "', hanya PO OPEN yang bisa di-approve." });
  }

  const qtyOrdered = Number(po["Qty Ordered"]);

  const qtyApproved = payload.qtyApproved !== undefined && payload.qtyApproved !== ""
    ? Number(payload.qtyApproved) : qtyOrdered;
  if (!(qtyApproved > 0)) {
    return createJsonResponse({ success: false, message: "Qty yang di-approve harus lebih dari 0." });
  }

  // --- Harga satuan/diskon/ongkir FINAL - opsional, boleh disesuaikan saat approval (mis. beda dari saat
  // PO dibuat karena hasil nego/invoice terakhir dari supplier). Kalau tidak dikirim sama sekali, nilai PO
  // yang sudah ada dipakai apa adanya persis seperti perilaku lama - jadi tetap aman dipanggil dari AI
  // Assistant (propose_approve_po) yang mungkin tidak pernah kirim field ini.
  const pricingUpdate = {};
  const hasHargaInput = payload.hargaSatuan !== undefined && payload.hargaSatuan !== "";
  const hargaSatuanFinal = hasHargaInput ? Number(payload.hargaSatuan) : Number(po["Harga Satuan (Rp)"] || 0);
  if (hasHargaInput) {
    if (!isFinite(hargaSatuanFinal) || hargaSatuanFinal < 0) {
      return createJsonResponse({ success: false, message: "Harga satuan final tidak valid." });
    }
    pricingUpdate["Harga Satuan (Rp)"] = hargaSatuanFinal;
  }
  if (payload.diskon !== undefined && payload.diskon !== "") {
    const diskonFinal = Number(payload.diskon);
    if (!isFinite(diskonFinal) || diskonFinal < 0) {
      return createJsonResponse({ success: false, message: "Diskon final tidak valid." });
    }
    pricingUpdate["Diskon (Rp)"] = diskonFinal;
  }
  if (payload.ongkir !== undefined && payload.ongkir !== "") {
    const ongkirFinal = Number(payload.ongkir);
    if (!isFinite(ongkirFinal) || ongkirFinal < 0) {
      return createJsonResponse({ success: false, message: "Ongkir final tidak valid." });
    }
    pricingUpdate["Ongkir (Rp)"] = ongkirFinal;
  }
  // Validasi silang diskon vs subtotal - basis qty yang di-approve & harga final (gabungan input baru +
  // nilai lama kalau tidak diubah), sama persis dengan cara computePoLandedCost_ menghitung nanti saat
  // barang diterima, supaya tidak ada PO lolos approval dgn diskon yang bikin total jadi negatif.
  const diskonCheck = pricingUpdate["Diskon (Rp)"] !== undefined ? pricingUpdate["Diskon (Rp)"] : Number(po["Diskon (Rp)"] || 0);
  const subtotalCheck = qtyApproved * hargaSatuanFinal;
  if (diskonCheck > subtotalCheck) {
    return createJsonResponse({ success: false, message: "Diskon (Rp " + Math.round(diskonCheck).toLocaleString("id-ID") + ") tidak boleh lebih besar dari subtotal (Rp " + Math.round(subtotalCheck).toLocaleString("id-ID") + ")." });
  }

  const approvedDateStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  ensurePoApprovalSchema();
  updateRowByHeader(SHEETS.PURCHASE_ORDER, po._row, Object.assign({ "Qty Approved": qtyApproved, "Approved Date": approvedDateStr, "PO Status": "APPROVED" }, pricingUpdate));

  const note = qtyApproved === qtyOrdered ? "" : " (diajukan " + qtyOrdered + ", di-approve " + qtyApproved + ")";
  const pricingNote = Object.keys(pricingUpdate).length ? " Nilai pembelian final disesuaikan saat approval." : "";
  return createJsonResponse({ success: true, message: "PO " + payload.poNumber + " berhasil di-approve" + note + "." + pricingNote });
}

function handleCancelPO(payload) {
  const po = sheetToJson(SHEETS.PURCHASE_ORDER).find(p => p["PO Number"] === payload.poNumber);
  if (!po) return createJsonResponse({ success: false, message: "PO tidak ditemukan." });
  if (po["PO Status"] !== "OPEN" && po["PO Status"] !== "APPROVED") {
    return createJsonResponse({ success: false, message: "PO berstatus '" + po["PO Status"] + "' tidak bisa dibatalkan (barang sudah/sedang diterima)." });
  }
  updateRowByHeader(SHEETS.PURCHASE_ORDER, po._row, { "PO Status": "CANCELLED" });
  return createJsonResponse({ success: true, message: "PO " + payload.poNumber + " dibatalkan." });
}

function handleReceivePO(payload, session) {
  const po = sheetToJson(SHEETS.PURCHASE_ORDER).find(p => p["PO Number"] === payload.poNumber);
  if (!po) return createJsonResponse({ success: false, message: "PO tidak ditemukan." });
  if (po["PO Status"] !== "APPROVED" && po["PO Status"] !== "PARTIAL") {
    return createJsonResponse({ success: false, message: "PO harus APPROVED dulu sebelum bisa menerima barang. Status saat ini: " + po["PO Status"] + "." });
  }

  const qtyApprovedRaw = po["Qty Approved"];
  const qtyApproved = (qtyApprovedRaw !== undefined && qtyApprovedRaw !== "") ? Number(qtyApprovedRaw) : Number(po["Qty Ordered"]);
  const alreadyReceived = Number(po["Qty Received"] || 0);
  const sisaEstimasi = qtyApproved - alreadyReceived;
  const qtyReceivingNow = payload.qtyReceived !== undefined && payload.qtyReceived !== "" ? Number(payload.qtyReceived) : sisaEstimasi;
  const newTotalReceived = alreadyReceived + qtyReceivingNow;

  if (!(qtyReceivingNow > 0)) {
    return createJsonResponse({ success: false, message: "Qty diterima harus lebih dari 0." });
  }

  const closeAsComplete = payload.closeAsComplete === true || payload.closeAsComplete === "true";
  const actualDateStr = payload.actualDate || Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  // Jam diterima: dikirim dari form (field type="time", format "HH:mm"). Fallback ke jam WIB saat ini
  // kalau kosong (mis. dipanggil dari AI Assistant yang belum mengirim jam) - Utilities.formatDate dgn
  // timezone eksplisit dipakai di sini (bukan new Date().toISOString() spt field lain) supaya jamnya
  // akurat WIB, bukan UTC.
  const actualTimeStr = payload.actualTime || Utilities.formatDate(new Date(), "Asia/Jakarta", "HH:mm");
  const isFullyReceived = newTotalReceived >= qtyApproved || closeAsComplete;
  const newStatus = isFullyReceived ? "COMPLETED" : "PARTIAL";

  let deliveryPerf = po["Delivery Performance"] || "-";
  if (isFullyReceived) {
    const expected = po["Expected Date"];
    if (expected && expected !== "-") {
      const expectedDate = new Date(expected);
      const actualDate = new Date(actualDateStr);
      deliveryPerf = actualDate <= expectedDate ? "ON-TIME" : "DELAYED";
    }
  }

  ensurePoApprovalSchema();
  ensureColumn(SHEETS.PURCHASE_ORDER, "Waktu Diterima");

  // --- Valuasi stok dinamis (weighted-average cost) berdasarkan nilai pembelian PO ini ---
  // matList/invRows/invSheet dibaca sekali lalu dipakai bersama handleRecordTransaction di bawah
  // (lewat parameter cache) supaya sheet Material & Inventory tidak dibaca berulang-ulang - jaga performa.
  const stockCache = {
    matList: sheetToJson(SHEETS.MATERIAL),
    invRows: sheetToJson(SHEETS.INVENTORY),
    invSheet: getSheet(SHEETS.INVENTORY)
  };
  const poPriceUpdate = {};
  let valuationNote = "";
  try {
    const landedUnitCost = computePoLandedCost_(po, qtyApproved);
    if (landedUnitCost !== null) {
      const whName = getWarehouseNameById(po["Destination WH ID"]);
      const material = stockCache.matList.find(m => m["Material ID"] === po["Material ID"] && m["Warehouse Name"] === whName);
      if (material) {
        const invRow = stockCache.invRows.find(r => r["Warehouse ID"] === po["Destination WH ID"] && r["Material ID"] === po["Material ID"]);
        const qtyBefore = invRow ? Number(invRow["Qty On Hand"] || 0) : 0;
        const priceBefore = Number(material["Unit Price (Rp)"] || 0);
        const qtyAfter = qtyBefore + qtyReceivingNow;
        // Rumus weighted-average: (nilai stok lama + nilai pembelian baru) / total qty baru
        const newWac = qtyAfter > 0 ? ((qtyBefore * priceBefore) + (qtyReceivingNow * landedUnitCost)) / qtyAfter : landedUnitCost;

        updateRowByHeader(SHEETS.MATERIAL, material._row, { "Unit Price (Rp)": newWac });
        material["Unit Price (Rp)"] = newWac; // sinkronkan cache in-memory - dipakai recalculateInventoryStock via handleRecordTransaction persis di bawah ini

        poPriceUpdate["Landed Unit Cost (Rp)"] = landedUnitCost;
        if (Math.abs(newWac - priceBefore) >= 1) {
          valuationNote = " Harga rata-rata material " + po["Material ID"] + " diperbarui: Rp " + Math.round(priceBefore) + " -> Rp " + Math.round(newWac) + "/" + (material["UOM"] || "unit") + ".";
        }
      }
    }
  } catch (err) {
    Logger.log("Gagal memperbarui valuasi stok dari PO " + payload.poNumber + ": " + err);
  }

  updateRowByHeader(SHEETS.PURCHASE_ORDER, po._row, Object.assign({
    "Actual Date": actualDateStr, "Waktu Diterima": actualDateStr + " " + actualTimeStr,
    "Qty Received": newTotalReceived, "PO Status": newStatus, "Delivery Performance": deliveryPerf
  }, poPriceUpdate));

  handleRecordTransaction({
    warehouseId: po["Destination WH ID"],
    materialId: po["Material ID"],
    transType: "IN",
    qty: qtyReceivingNow,
    referenceNo: payload.poNumber,
    operator: (session && session.namaUser) || "Inbound Receiving"
  }, true, stockCache);

  const variance = newTotalReceived - qtyApproved;
  let varianceNote = "";
  if (newStatus === "COMPLETED" && variance < 0) varianceNote = " (PO ditutup dgn sisa " + Math.abs(variance) + " tidak diterima)";
  else if (variance > 0) varianceNote = " (lebih " + variance + " dari qty approved)";

  return createJsonResponse({ success: true, message: "Inbound receiving berhasil diproses (" + qtyReceivingNow + " diterima)." + varianceNote + valuationNote });
}

function handleAddUser(payload) {
  const missing = requireFields(payload, ["username", "password", "namaUser", "role"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  if (sheetToJson(SHEETS.USERS).find(u => u.username === payload.username)) {
    return createJsonResponse({ success: false, message: "Username sudah digunakan." });
  }

  getSheet(SHEETS.USERS).appendRow([payload.username, hashPasswordSalted_(payload.password), payload.namaUser, payload.role, payload.assignedWarehouse || "ALL"]);
  return createJsonResponse({ success: true, message: "User berhasil ditambahkan." });
}

function handleEditUser(payload) {
  const users = sheetToJson(SHEETS.USERS);
  const user = users.find(u => u.username === payload.username);
  if (!user) return createJsonResponse({ success: false, message: "User tidak ditemukan." });
  // UPGRADE: Cegah penghapusan Super Admin terakhir — kalau user ini satu-satunya Super Admin
  // dan role-nya mau diubah ke bukan Super Admin, tolak dulu.
  if (user.role === ROLE_ADMIN && payload.role && payload.role !== ROLE_ADMIN) {
    const adminCount = users.filter(u => u.role === ROLE_ADMIN).length;
    if (adminCount <= 1) {
      return createJsonResponse({ success: false, message: "Tidak bisa mengubah role user ini karena ia adalah satu-satunya Super Admin. Tambah Super Admin lain dulu sebelum mengubah role ini." });
    }
  }
  const sheet = getSheet(SHEETS.USERS);

  // PERFORMA: 1 panggilan setValues() per kasus (sebelumnya sampai 4 panggilan setValue() terpisah).
  // Kolom 2 (password) cuma ikut ditulis kalau memang diganti - persis perilaku lama yang tidak
  // menyentuh password kalau field-nya kosong.
  if (payload.password) {
    sheet.getRange(user._row, 2, 1, 4).setValues([[hashPasswordSalted_(payload.password), payload.namaUser, payload.role, payload.assignedWarehouse]]);
  } else {
    sheet.getRange(user._row, 3, 1, 3).setValues([[payload.namaUser, payload.role, payload.assignedWarehouse]]);
  }
  return createJsonResponse({ success: true, message: "Data user berhasil diubah." });
}

function handleDeleteUser(payload) {
  const users = sheetToJson(SHEETS.USERS);
  const user = users.find(u => u.username === payload.username);
  if (!user) return createJsonResponse({ success: false, message: "User tidak ditemukan." });
  // UPGRADE: Cegah hapus Super Admin terakhir
  if (user.role === ROLE_ADMIN) {
    const adminCount = users.filter(u => u.role === ROLE_ADMIN).length;
    if (adminCount <= 1) {
      return createJsonResponse({ success: false, message: "Tidak bisa menghapus user ini karena ia adalah satu-satunya Super Admin. Tambah Super Admin lain dulu sebelum menghapusnya." });
    }
  }
  getSheet(SHEETS.USERS).deleteRow(user._row);
  return createJsonResponse({ success: true, message: "User berhasil dihapus." });
}

function handleAddWarehouse(payload) {
  const missing = requireFields(payload, ["warehouseId", "warehouseName"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  if (sheetToJson(SHEETS.WAREHOUSE).find(w => w["Warehouse ID"] === payload.warehouseId)) {
    return createJsonResponse({ success: false, message: "Warehouse ID sudah dipakai." });
  }
  getSheet(SHEETS.WAREHOUSE).appendRow([
    payload.warehouseId, payload.warehouseName, payload.cityRegion || "", payload.address || "",
    payload.picName || "", payload.contactNumber || "", payload.status || "ACTIVE"
  ]);
  return createJsonResponse({ success: true, message: "Gudang baru berhasil ditambahkan." });
}

function handleEditWarehouse(payload) {
  const wh = sheetToJson(SHEETS.WAREHOUSE).find(w => w["Warehouse ID"] === payload.warehouseId);
  if (!wh) return createJsonResponse({ success: false, message: "Gudang tidak ditemukan." });
  const sheet = getSheet(SHEETS.WAREHOUSE);
  // PERFORMA: 1 panggilan setValues() (sebelumnya 6 panggilan setValue() terpisah).
  sheet.getRange(wh._row, 2, 1, 6).setValues([[
    payload.warehouseName, payload.cityRegion || "", payload.address || "",
    payload.picName || "", payload.contactNumber || "", payload.status || "ACTIVE"
  ]]);
  return createJsonResponse({ success: true, message: "Data gudang berhasil diperbarui." });
}

function handleDeleteWarehouse(payload) {
  const wh = sheetToJson(SHEETS.WAREHOUSE).find(w => w["Warehouse ID"] === payload.warehouseId);
  if (!wh) return createJsonResponse({ success: false, message: "Gudang tidak ditemukan." });
  const hasMaterial = sheetToJson(SHEETS.MATERIAL).some(m => m["Warehouse Name"] === wh["Warehouse Name"]);
  if (hasMaterial) {
    return createJsonResponse({ success: false, message: "Gudang ini masih punya data Material terdaftar. Hapus dulu semua material gudang ini sebelum menghapus gudangnya." });
  }
  getSheet(SHEETS.WAREHOUSE).deleteRow(wh._row);
  return createJsonResponse({ success: true, message: "Gudang berhasil dihapus." });
}

function handleAddInventoryArea(payload) {
  const missing = requireFields(payload, ["warehouseId", "areaName", "panjang", "lebar", "tinggi"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  const panjang = Number(payload.panjang), lebar = Number(payload.lebar), tinggi = Number(payload.tinggi);
  if (!isFinite(panjang) || panjang <= 0 || !isFinite(lebar) || lebar <= 0 || !isFinite(tinggi) || tinggi <= 0) {
    return createJsonResponse({ success: false, message: "Panjang, Lebar, dan Tinggi harus angka lebih dari 0." });
  }
  const areaId = "AREA-" + Date.now();
  appendRowByHeader(SHEETS.INVENTORY_AREA, {
    "Area ID": areaId, "Warehouse ID": payload.warehouseId, "Nama Area": payload.areaName,
    "Panjang (m)": panjang, "Lebar (m)": lebar, "Tinggi (m)": tinggi,
    "Kapasitas CBM": Math.round(panjang * lebar * tinggi * 1000) / 1000, "Catatan": payload.catatan || ""
  });
  return createJsonResponse({ success: true, message: "Area inventori baru berhasil ditambahkan." });
}

function handleEditInventoryArea(payload) {
  const area = sheetToJson(SHEETS.INVENTORY_AREA).find(a => a["Area ID"] === payload.areaId);
  if (!area) return createJsonResponse({ success: false, message: "Area tidak ditemukan." });
  const panjang = Number(payload.panjang), lebar = Number(payload.lebar), tinggi = Number(payload.tinggi);
  if (!isFinite(panjang) || panjang <= 0 || !isFinite(lebar) || lebar <= 0 || !isFinite(tinggi) || tinggi <= 0) {
    return createJsonResponse({ success: false, message: "Panjang, Lebar, dan Tinggi harus angka lebih dari 0." });
  }
  updateRowByHeader(SHEETS.INVENTORY_AREA, area._row, {
    "Nama Area": payload.areaName, "Panjang (m)": panjang, "Lebar (m)": lebar, "Tinggi (m)": tinggi,
    "Kapasitas CBM": Math.round(panjang * lebar * tinggi * 1000) / 1000, "Catatan": payload.catatan || ""
  });
  return createJsonResponse({ success: true, message: "Area inventori berhasil diperbarui." });
}

function handleDeleteInventoryArea(payload) {
  const area = sheetToJson(SHEETS.INVENTORY_AREA).find(a => a["Area ID"] === payload.areaId);
  if (!area) return createJsonResponse({ success: false, message: "Area tidak ditemukan." });
  const usedByMaterial = sheetToJson(SHEETS.MATERIAL).some(m => m["Area ID"] === payload.areaId);
  if (usedByMaterial) {
    return createJsonResponse({ success: false, message: "Area ini masih dipakai oleh salah satu Material. Pindahkan dulu material-nya ke area lain sebelum menghapus." });
  }
  getSheet(SHEETS.INVENTORY_AREA).deleteRow(area._row);
  return createJsonResponse({ success: true, message: "Area inventori berhasil dihapus." });
}

function computeMaterialVolumeCbm_(panjangCm, lebarCm, tinggiCm) {
  const p = Number(panjangCm || 0), l = Number(lebarCm || 0), t = Number(tinggiCm || 0);
  if (p <= 0 || l <= 0 || t <= 0) return 0;
  return Math.round((p * l * t / 1000000) * 1000000) / 1000000;
}

function handleAddMaterial(payload) {
  const missing = requireFields(payload, ["warehouseId", "materialId", "materialName", "uom"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  // UPGRADE: validasi tambahan - Material ID tidak boleh mengandung spasi atau karakter khusus
  // yang bisa menyebabkan mismatch saat lookup/filter di kemudian hari.
  if (!/^[A-Za-z0-9_\-\.]+$/.test(String(payload.materialId))) {
    return createJsonResponse({ success: false, message: "Material ID hanya boleh mengandung huruf, angka, tanda hubung (-), underscore (_), dan titik (.)." });
  }
  const warehouseName = getWarehouseNameById(payload.warehouseId);
  if (sheetToJson(SHEETS.MATERIAL).find(m => m["Material ID"] === payload.materialId && m["Warehouse Name"] === warehouseName)) {
    return createJsonResponse({ success: false, message: "Material ID ini sudah terdaftar di gudang tersebut." });
  }
  if (payload.areaId) {
    const area = sheetToJson(SHEETS.INVENTORY_AREA).find(a => a["Area ID"] === payload.areaId);
    if (!area || area["Warehouse ID"] !== payload.warehouseId) {
      return createJsonResponse({ success: false, message: "Area penyimpanan yang dipilih bukan milik gudang ini." });
    }
  }
  const volumeCbm = computeMaterialVolumeCbm_(payload.panjangCm, payload.lebarCm, payload.tinggiCm);
  getSheet(SHEETS.MATERIAL).appendRow([
    warehouseName, payload.materialId, payload.materialName, payload.category || "",
    payload.packCategoryCode || "", payload.uom, Number(payload.minSafetyStock || 0),
    Number(payload.rop || 0), Number(payload.maxStock || 0), Number(payload.unitPrice || 0),
    Number(payload.leadTime || 0), Number(payload.konversiQty1 || 1), Number(payload.konversiQty2 || 1),
    payload.konversiUOM || "", "", Number(payload.panjangCm || 0), Number(payload.lebarCm || 0),
    Number(payload.tinggiCm || 0), volumeCbm, Number(payload.beratGram || 0), payload.areaId || ""
  ]);
  // Sinkronkan ke Inventory: buat baris stok awal (qty 0) dengan harga yang baru diisi, supaya material
  // baru langsung muncul di menu Inventory dengan valuasi yang benar - bukan baru nongol pas ada transaksi
  // stok pertama (dan sebelum ini, kalau baru nongol pun, harganya kebawa 0 walau di sini sudah diisi).
  recalculateInventoryStock(payload.warehouseId, payload.materialId, 0);
  return createJsonResponse({ success: true, message: "Material baru berhasil ditambahkan." + (volumeCbm > 0 ? " Volume: " + volumeCbm + " CBM/unit." : "") });
}

function handleEditMaterial(payload) {
  const mat = findMaterialByWarehouseId(payload.materialId, payload.warehouseId);
  if (!mat) return createJsonResponse({ success: false, message: "Material tidak ditemukan." });
  if (payload.areaId) {
    const area = sheetToJson(SHEETS.INVENTORY_AREA).find(a => a["Area ID"] === payload.areaId);
    if (!area || area["Warehouse ID"] !== payload.warehouseId) {
      return createJsonResponse({ success: false, message: "Area penyimpanan yang dipilih bukan milik gudang ini." });
    }
  }
  const sheet = getSheet(SHEETS.MATERIAL);
  // PERFORMA: 1 panggilan setValues() (sebelumnya 12 panggilan setValue() terpisah).
  sheet.getRange(mat._row, 3, 1, 12).setValues([[
    payload.materialName, payload.category || "", payload.packCategoryCode || "", payload.uom,
    Number(payload.minSafetyStock || 0), Number(payload.rop || 0), Number(payload.maxStock || 0),
    Number(payload.unitPrice || 0), Number(payload.leadTime || 0), Number(payload.konversiQty1 || 1),
    Number(payload.konversiQty2 || 1), payload.konversiUOM || ""
  ]]);
  // Kolom 15 ("konversi unit price") sengaja dilewati - legacy, tidak pernah dipakai/diisi manapun.
  const volumeCbm = computeMaterialVolumeCbm_(payload.panjangCm, payload.lebarCm, payload.tinggiCm);
  sheet.getRange(mat._row, 16, 1, 6).setValues([[
    Number(payload.panjangCm || 0), Number(payload.lebarCm || 0), Number(payload.tinggiCm || 0),
    volumeCbm, Number(payload.beratGram || 0), payload.areaId || ""
  ]]);
  // Sinkronkan ke Inventory: harga/safety stock/ROP barusan berubah, resync baris stok yang sudah ada
  // (qty tidak berubah, deltaQty=0) supaya kolom Harga & Total Valuasi di menu Inventory tidak nyangkut
  // di nilai lama - sebelumnya cuma sheet Material yang ke-update, sheet Inventory (yang dipakai utk
  // tampilan menu Inventory) tidak ikut di-refresh sama sekali.
  recalculateInventoryStock(payload.warehouseId, payload.materialId, 0);
  return createJsonResponse({ success: true, message: "Material berhasil diperbarui." + (volumeCbm > 0 ? " Volume: " + volumeCbm + " CBM/unit." : "") });
}

function handleDeleteMaterial(payload) {
  const mat = findMaterialByWarehouseId(payload.materialId, payload.warehouseId);
  if (!mat) return createJsonResponse({ success: false, message: "Material tidak ditemukan." });
  const stock = sheetToJson(SHEETS.INVENTORY).find(i => i["Warehouse ID"] === payload.warehouseId && i["Material ID"] === payload.materialId);
  if (stock && Number(stock["Qty On Hand"] || 0) !== 0) {
    return createJsonResponse({ success: false, message: "Material ini masih punya stok (" + stock["Qty On Hand"] + " " + mat["UOM"] + "). Kosongkan dulu stoknya sebelum dihapus." });
  }
  const usedInBom = sheetToJson(SHEETS.BOM_RECIPE).some(b => b["Warehouse ID"] === payload.warehouseId && b["Material ID"] === payload.materialId);
  if (usedInBom) {
    return createJsonResponse({ success: false, message: "Material ini masih dipakai di salah satu resep BOM. Hapus dulu dari resep BOM sebelum menghapus material." });
  }
  getSheet(SHEETS.MATERIAL).deleteRow(mat._row);
  if (stock) getSheet(SHEETS.INVENTORY).deleteRow(stock._row);
  return createJsonResponse({ success: true, message: "Material berhasil dihapus." });
}

function handleAddSupplier(payload) {
  const missing = requireFields(payload, ["supplierId", "supplierName"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  if (sheetToJson(SHEETS.SUPPLIER).find(s => s["Supplier ID"] === payload.supplierId)) {
    return createJsonResponse({ success: false, message: "Supplier ID sudah dipakai." });
  }
  getSheet(SHEETS.SUPPLIER).appendRow([
    payload.supplierId, payload.supplierName, payload.contactPerson || "",
    payload.phoneEmail || "", payload.categoryFocus || "", Number(payload.rating || 0)
  ]);
  return createJsonResponse({ success: true, message: "Supplier baru berhasil ditambahkan." });
}

function handleEditSupplier(payload) {
  const sup = sheetToJson(SHEETS.SUPPLIER).find(s => s["Supplier ID"] === payload.supplierId);
  if (!sup) return createJsonResponse({ success: false, message: "Supplier tidak ditemukan." });
  const sheet = getSheet(SHEETS.SUPPLIER);
  // PERFORMA: 1 panggilan setValues() (sebelumnya 5 panggilan setValue() terpisah).
  sheet.getRange(sup._row, 2, 1, 5).setValues([[
    payload.supplierName, payload.contactPerson || "", payload.phoneEmail || "",
    payload.categoryFocus || "", Number(payload.rating || 0)
  ]]);
  return createJsonResponse({ success: true, message: "Data supplier berhasil diperbarui." });
}

function handleDeleteSupplier(payload) {
  const sup = sheetToJson(SHEETS.SUPPLIER).find(s => s["Supplier ID"] === payload.supplierId);
  if (!sup) return createJsonResponse({ success: false, message: "Supplier tidak ditemukan." });
  getSheet(SHEETS.SUPPLIER).deleteRow(sup._row);
  const priceSheet = getSheet(SHEETS.SUPPLIER_PRICELIST);
  const prices = sheetToJson(SHEETS.SUPPLIER_PRICELIST).filter(p => p["Supplier ID"] === payload.supplierId);
  prices.sort((a, b) => b._row - a._row).forEach(p => priceSheet.deleteRow(p._row));
  return createJsonResponse({ success: true, message: "Supplier berhasil dihapus" + (prices.length ? " beserta " + prices.length + " data pricelist-nya." : ".") });
}

function handleAddSupplierPrice(payload, session) {
  const missing = requireFields(payload, ["supplierId", "materialId", "hargaSatuan"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  if (!sheetToJson(SHEETS.SUPPLIER).find(s => s["Supplier ID"] === payload.supplierId)) {
    return createJsonResponse({ success: false, message: "Supplier tidak ditemukan." });
  }
  const material = sheetToJson(SHEETS.MATERIAL).find(m => m["Material ID"] === payload.materialId);
  if (!material) return createJsonResponse({ success: false, message: "Material ID tidak ditemukan di Master Material." });
  if (sheetToJson(SHEETS.SUPPLIER_PRICELIST).find(p => p["Supplier ID"] === payload.supplierId && p["Material ID"] === payload.materialId)) {
    return createJsonResponse({ success: false, message: "Material ini sudah ada di pricelist supplier ini. Edit harga yang sudah ada saja." });
  }
  const hargaSatuan = Number(payload.hargaSatuan);
  if (!isFinite(hargaSatuan) || hargaSatuan < 0) return createJsonResponse({ success: false, message: "Harga satuan tidak valid." });
  const moq = Number(payload.moq || 0);
  if (!isFinite(moq) || moq < 0) return createJsonResponse({ success: false, message: "MOQ tidak valid." });

  appendRowByHeader(SHEETS.SUPPLIER_PRICELIST, {
    "Supplier ID": payload.supplierId, "Material ID": payload.materialId, "Material Name": material["Material Name"],
    "Harga Satuan (Rp)": hargaSatuan, "MOQ": moq, "Status": payload.status || "Aktif", "Catatan": payload.catatan || "",
    "Updated Date": Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd"), "Updated By": (session && (session.namaUser || session.username)) || "-"
  });
  return createJsonResponse({ success: true, message: "Harga supplier berhasil ditambahkan." });
}

function handleEditSupplierPrice(payload, session) {
  const missing = requireFields(payload, ["supplierId", "materialId", "hargaSatuan"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  const entry = sheetToJson(SHEETS.SUPPLIER_PRICELIST).find(p => p["Supplier ID"] === payload.supplierId && p["Material ID"] === payload.materialId);
  if (!entry) return createJsonResponse({ success: false, message: "Data pricelist tidak ditemukan." });
  const hargaSatuan = Number(payload.hargaSatuan);
  if (!isFinite(hargaSatuan) || hargaSatuan < 0) return createJsonResponse({ success: false, message: "Harga satuan tidak valid." });
  const moq = Number(payload.moq || 0);
  if (!isFinite(moq) || moq < 0) return createJsonResponse({ success: false, message: "MOQ tidak valid." });

  updateRowByHeader(SHEETS.SUPPLIER_PRICELIST, entry._row, {
    "Harga Satuan (Rp)": hargaSatuan, "MOQ": moq, "Status": payload.status || "Aktif", "Catatan": payload.catatan || "",
    "Updated Date": Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd"), "Updated By": (session && (session.namaUser || session.username)) || "-"
  });
  return createJsonResponse({ success: true, message: "Harga supplier berhasil diperbarui." });
}

function handleDeleteSupplierPrice(payload) {
  const entry = sheetToJson(SHEETS.SUPPLIER_PRICELIST).find(p => p["Supplier ID"] === payload.supplierId && p["Material ID"] === payload.materialId);
  if (!entry) return createJsonResponse({ success: false, message: "Data pricelist tidak ditemukan." });
  getSheet(SHEETS.SUPPLIER_PRICELIST).deleteRow(entry._row);
  return createJsonResponse({ success: true, message: "Harga supplier berhasil dihapus." });
}

function handleAddPackCategory(payload) {
  const missing = requireFields(payload, ["warehouseId", "packCategoryCode", "packSizeName"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  if (sheetToJson(SHEETS.PACK_CATEGORIES).find(p => p["Pack Category Code"] === payload.packCategoryCode && p["Warehouse ID"] === payload.warehouseId)) {
    return createJsonResponse({ success: false, message: "Kode kategori ini sudah ada untuk gudang tersebut." });
  }
  getSheet(SHEETS.PACK_CATEGORIES).appendRow([
    payload.warehouseId, payload.packCategoryCode, payload.packSizeName, payload.dimensions || "",
    Number(payload.maxVolumetricWeight || 0), payload.defaultPrimaryMaterialId || "",
    payload.materialLainnya || "", payload.targetMerchant || "", 0
  ]);
  return createJsonResponse({ success: true, message: "Kategori kemasan baru berhasil ditambahkan." });
}

function handleDeletePackCategory(payload) {
  const cat = sheetToJson(SHEETS.PACK_CATEGORIES).find(c => c["Pack Category Code"] === payload.packCategoryCode && c["Warehouse ID"] === payload.warehouseId);
  if (!cat) return createJsonResponse({ success: false, message: "Kategori tidak ditemukan." });
  getSheet(SHEETS.PACK_CATEGORIES).deleteRow(cat._row);
  const bomSheet = getSheet(SHEETS.BOM_RECIPE);
  const items = sheetToJson(SHEETS.BOM_RECIPE).filter(b => b["Warehouse ID"] === payload.warehouseId && b["Pack Category Code"] === payload.packCategoryCode);
  items.sort((a, b) => b._row - a._row).forEach(it => bomSheet.deleteRow(it._row));
  return createJsonResponse({ success: true, message: "Kategori berhasil dihapus" + (items.length ? " beserta " + items.length + " item resep BOM-nya." : ".") });
}

function handleAddBomItem(payload) {
  const missing = requireFields(payload, ["packCategoryCode", "warehouseId", "materialId", "usageQty"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const material = findMaterialByWarehouseId(payload.materialId, payload.warehouseId);
  if (!material) return createJsonResponse({ success: false, message: "Material tidak ditemukan di gudang ini." });

  const alreadyInRecipe = sheetToJson(SHEETS.BOM_RECIPE).find(b =>
    b["Pack Category Code"] === payload.packCategoryCode && b["Warehouse ID"] === payload.warehouseId && b["Material ID"] === payload.materialId
  );
  if (alreadyInRecipe) {
    return createJsonResponse({ success: false, message: "Material ini sudah ada di resep BOM kategori ini. Hapus item lama dulu kalau mau ubah Usage Qty-nya." });
  }

  const usageQty = Number(payload.usageQty);
  const konversiUOM = material["konversi UOM"] || material["UOM"] || "";
  const konversiUnitCost = getUsageUnitCost(material);
  const subtotal = usageQty * konversiUnitCost;

  getSheet(SHEETS.BOM_RECIPE).appendRow([
    payload.warehouseId, payload.packCategoryCode, payload.materialId, material["Material Name"],
    1, konversiUOM, konversiUnitCost, usageQty, konversiUOM, subtotal
  ]);
  return createJsonResponse({ success: true, message: "Item BOM berhasil ditambahkan." });
}

function handleDeleteBomItem(payload) {
  const items = sheetToJson(SHEETS.BOM_RECIPE);  const item = items.find(b => b["Pack Category Code"] === payload.packCategoryCode && b["Warehouse ID"] === payload.warehouseId && b["Material ID"] === payload.materialId);
  if (!item) return createJsonResponse({ success: false, message: "Item BOM tidak ditemukan." });
  getSheet(SHEETS.BOM_RECIPE).deleteRow(item._row);
  return createJsonResponse({ success: true, message: "Item BOM berhasil dihapus." });
}

function generateTargetId() {
  return withIdLock_(function() {
    const props = PropertiesService.getScriptProperties();
    const year = new Date().getFullYear();
    const key = "TARGET_SEQ_" + year;
    const last = Number(props.getProperty(key) || 0) + 1;
    props.setProperty(key, String(last));
    return "TGT-" + year + "-" + String(last).padStart(4, "0");
  });
}

function handleAddProductionTarget(payload, session) {
  const missing = requireFields(payload, ["warehouseId", "packCategoryCode", "periodeLabel", "tanggalMulai", "targetQty"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  if (!sheetToJson(SHEETS.PACK_CATEGORIES).find(p => p["Pack Category Code"] === payload.packCategoryCode && p["Warehouse ID"] === payload.warehouseId)) {
    return createJsonResponse({ success: false, message: "Kategori kemasan " + payload.packCategoryCode + " tidak ditemukan di gudang ini." });
  }
  const targetQty = Number(payload.targetQty);
  if (!(targetQty > 0)) return createJsonResponse({ success: false, message: "Target Qty harus lebih dari 0." });
  if (payload.tanggalSelesai && String(payload.tanggalSelesai) < String(payload.tanggalMulai)) {
    return createJsonResponse({ success: false, message: "Tanggal Selesai tidak boleh sebelum Tanggal Mulai." });
  }

  const targetId = generateTargetId();
  getSheet(SHEETS.PRODUCTION_TARGET).appendRow([
    targetId, payload.warehouseId, payload.packCategoryCode, payload.periodeLabel,
    payload.tanggalMulai, payload.tanggalSelesai || "", targetQty,
    payload.catatan || "", (session && session.namaUser) || "-", Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss")
  ]);
  return createJsonResponse({ success: true, message: "Target produksi \"" + payload.periodeLabel + "\" berhasil disimpan.", targetId: targetId });
}

function handleEditProductionTarget(payload) {
  const missing = requireFields(payload, ["targetId", "periodeLabel", "tanggalMulai", "targetQty"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const item = sheetToJson(SHEETS.PRODUCTION_TARGET).find(t => t["Target ID"] === payload.targetId);
  if (!item) return createJsonResponse({ success: false, message: "Target produksi tidak ditemukan." });
  const targetQty = Number(payload.targetQty);
  if (!(targetQty > 0)) return createJsonResponse({ success: false, message: "Target Qty harus lebih dari 0." });
  if (payload.tanggalSelesai && String(payload.tanggalSelesai) < String(payload.tanggalMulai)) {
    return createJsonResponse({ success: false, message: "Tanggal Selesai tidak boleh sebelum Tanggal Mulai." });
  }

  updateRowByHeader(SHEETS.PRODUCTION_TARGET, item._row, {
    "Periode Label": payload.periodeLabel, "Tanggal Mulai": payload.tanggalMulai,
    "Tanggal Selesai": payload.tanggalSelesai || "", "Target Qty": targetQty,
    "Catatan": payload.catatan || ""
  });
  return createJsonResponse({ success: true, message: "Target produksi berhasil diperbarui." });
}

function handleDeleteProductionTarget(payload) {
  const item = sheetToJson(SHEETS.PRODUCTION_TARGET).find(t => t["Target ID"] === payload.targetId);
  if (!item) return createJsonResponse({ success: false, message: "Target produksi tidak ditemukan." });
  getSheet(SHEETS.PRODUCTION_TARGET).deleteRow(item._row);
  return createJsonResponse({ success: true, message: "Target produksi berhasil dihapus." });
}

function handleAddOverheadItem(payload) {
  const missing = requireFields(payload, ["warehouseId", "itemName", "monthlyCost"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  getSheet(SHEETS.OVERHEAD_COST).appendRow([payload.warehouseId, payload.itemName, Number(payload.monthlyCost || 0)]);
  return createJsonResponse({ success: true, message: "Biaya overhead berhasil ditambahkan." });
}

function handleEditOverheadItem(payload) {
  const missing = requireFields(payload, ["row", "itemName", "monthlyCost"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  const item = sheetToJson(SHEETS.OVERHEAD_COST).find(o => o._row === Number(payload.row));
  if (!item) return createJsonResponse({ success: false, message: "Item overhead tidak ditemukan." });
  updateRowByHeader(SHEETS.OVERHEAD_COST, item._row, { "Item Name": payload.itemName, "Monthly Cost (Rp)": Number(payload.monthlyCost || 0) });
  return createJsonResponse({ success: true, message: "Biaya overhead berhasil diperbarui." });
}

function handleDeleteOverheadItem(payload) {
  const missing = requireFields(payload, ["row"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  const item = sheetToJson(SHEETS.OVERHEAD_COST).find(o => o._row === Number(payload.row));
  if (!item) return createJsonResponse({ success: false, message: "Item overhead tidak ditemukan." });
  getSheet(SHEETS.OVERHEAD_COST).deleteRow(item._row);
  return createJsonResponse({ success: true, message: "Biaya overhead berhasil dihapus." });
}

function handleSaveHppSettings(payload) {
  const missing = requireFields(payload, ["warehouseId"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  ensureColumn(SHEETS.HPP_SETTINGS, "HF Standar (Rp)");
  const existing = sheetToJson(SHEETS.HPP_SETTINGS).find(s => s["Warehouse ID"] === payload.warehouseId);
  const volume = Number(payload.estimasiVolume || 0);
  const margin = Number(payload.marginPercent || 0);
  const hfStandar = Number(payload.hfStandar || 0);
  const values = { "Estimasi Volume Paket per Bulan": volume, "Margin Handling Fee (%)": margin, "HF Standar (Rp)": hfStandar };

  if (existing) {
    updateRowByHeader(SHEETS.HPP_SETTINGS, existing._row, values);
  } else {
    appendRowByHeader(SHEETS.HPP_SETTINGS, Object.assign({ "Warehouse ID": payload.warehouseId }, values));
  }
  return createJsonResponse({ success: true, message: "Pengaturan HPP gudang " + payload.warehouseId + " berhasil disimpan." });
}

function handleSaveHandlingFee(payload) {
  const missing = requireFields(payload, ["warehouseId", "records"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  if (!Array.isArray(payload.records) || payload.records.length === 0) {
    return createJsonResponse({ success: false, message: "Tidak ada data handling fee yang dikirim." });
  }

  const sheet = getSheet(SHEETS.HANDLING_FEE);
  const existingAll = sheetToJson(SHEETS.HANDLING_FEE);
  const todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");

  payload.records.forEach(function (r) {
    if (!r || !r.packCategoryCode) return;
    const rowValues = [
      Number(r.materialCost || 0), Number(r.overheadCost || 0), Number(r.hpp || 0),
      Number(r.marginPercent || 0), Number(r.handlingFee || 0), todayStr, payload.updatedBy || "System"
    ];
    const existing = existingAll.find(function (h) {
      return h["Warehouse ID"] === payload.warehouseId && h["Pack Category Code"] === r.packCategoryCode;
    });
    if (existing) {
      sheet.getRange(existing._row, 3, 1, rowValues.length).setValues([rowValues]);
    } else {
      sheet.appendRow([payload.warehouseId, r.packCategoryCode].concat(rowValues));
    }
  });

  return createJsonResponse({ success: true, message: "Handling fee " + payload.records.length + " kategori berhasil disimpan." });
}

function generateCaseId() {
  return withIdLock_(function() {
    const props = PropertiesService.getScriptProperties();
    const year = new Date().getFullYear();
    const key = "CASE_SEQ_" + year;
    const last = Number(props.getProperty(key) || 0) + 1;
    props.setProperty(key, String(last));
    return "CASE-" + year + "-" + String(last).padStart(4, "0");
  });
}

function ensureCaseClaimSchema() {
  ensureColumn(SHEETS.OPERATIONAL_CASE, "Awb");
  ensureColumn(SHEETS.OPERATIONAL_CASE, "Nominal Klaim (Rp)");
  ensureColumn(SHEETS.OPERATIONAL_CASE, "Personel Bertanggung Jawab");
  ensureColumn(SHEETS.OPERATIONAL_CASE, "Peran Bertanggung Jawab");
}

function handleCreateCase(payload) {
  const missing = requireFields(payload, ["warehouseId", "kategori", "judul", "deskripsi"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  // UPGRADE: validasi panjang judul & deskripsi — cegah input terlalu panjang yang bisa melambatkan rendering
  if (String(payload.judul || "").length > 200) {
    return createJsonResponse({ success: false, message: "Judul case maksimal 200 karakter." });
  }
  if (String(payload.deskripsi || "").length > 2000) {
    return createJsonResponse({ success: false, message: "Deskripsi case maksimal 2000 karakter." });
  }

  const caseId = generateCaseId();
  const nowForCase = new Date();
  // Tanggal Lapor disimpan presisi sampai menit (bukan tanggal doang) - dipakai buat hitung status
  // Over SLA per jam. Tanggal Update tetap tanggal doang, cukup buat tampilan "terakhir diedit".
  const laporTimestamp = Utilities.formatDate(nowForCase, "Asia/Jakarta", "yyyy-MM-dd HH:mm");
  const todayStr = Utilities.formatDate(nowForCase, "Asia/Jakarta", "yyyy-MM-dd");

  const wh = sheetToJson(SHEETS.WAREHOUSE).find(w => w["Warehouse ID"] === payload.warehouseId);
  const defaultPic = payload.pic || (wh ? wh["PIC Name"] : "") || "";

  // Ditulis berdasar NAMA kolom (bukan urutan posisi tetap) supaya kalau kolom di sheet Case
  // Operasional suatu saat berubah urutan/ditambah, data tetap masuk ke kolom yang benar. Ini
  // memperbaiki akar masalah bug lama: "Dilaporkan Oleh" pernah kegeser masuk ke "Catatan
  // Penyelesaian" karena appendRow posisional kekurangan 1 nilai.
  appendRowByHeader(SHEETS.OPERATIONAL_CASE, {
    "Case ID": caseId, "Warehouse ID": payload.warehouseId, "Tanggal Lapor": laporTimestamp,
    "Kategori": payload.kategori, "Judul": payload.judul, "Deskripsi": payload.deskripsi,
    "Prioritas": payload.prioritas || "Sedang", "PIC": defaultPic, "Status": "Terbuka",
    "Tanggal Update": todayStr, "Dilaporkan Oleh": payload.dilaporkanOleh || "System"
  });

  const awbVal = payload.awb ? String(payload.awb).trim() : "";
  const nominalVal = Number(payload.nominalKlaim) || 0;
  if (awbVal || nominalVal > 0) {
    ensureCaseClaimSchema();
    const sheet = getSheet(SHEETS.OPERATIONAL_CASE);
    const lastRow = sheet.getLastRow();
    if (awbVal) sheet.getRange(lastRow, ensureColumn(SHEETS.OPERATIONAL_CASE, "Awb")).setValue(awbVal);
    if (nominalVal > 0) sheet.getRange(lastRow, ensureColumn(SHEETS.OPERATIONAL_CASE, "Nominal Klaim (Rp)")).setValue(nominalVal);
  }

  return createJsonResponse({ success: true, message: "Case " + caseId + " berhasil dilaporkan.", caseId: caseId });
}

function handleUpdateCase(payload) {
  const missing = requireFields(payload, ["caseId", "status"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const item = sheetToJson(SHEETS.OPERATIONAL_CASE).find(c => c["Case ID"] === payload.caseId);
  if (!item) return createJsonResponse({ success: false, message: "Case tidak ditemukan." });

  // PERFORMA: field dasar digabung lewat updateRowByHeader (1-2 panggilan Sheets API, sebelumnya sampai
  // 5 panggilan setValue() terpisah) - konsisten dgn pola claimValues di bawah.
  const todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  const baseValues = { "Status": payload.status, "Tanggal Update": todayStr };
  if (payload.prioritas) baseValues["Prioritas"] = payload.prioritas;
  if (payload.pic !== undefined) baseValues["PIC"] = payload.pic;
  if (payload.catatanPenyelesaian !== undefined) baseValues["Catatan Penyelesaian"] = payload.catatanPenyelesaian;

  // Waktu Selesai (tgl+jam) - dipakai buat hitung KPI rata-rata waktu penyelesaian case, jadi harus
  // presisi ke SAAT case itu pertama kali selesai/ditutup, bukan ikut ke-update tiap kali baris ini
  // diedit (beda dari "Tanggal Update" yang memang berubah tiap edit apa pun). Diisi cuma pas transisi
  // MASUK ke status selesai/ditutup; dikosongkan lagi kalau case-nya dibuka ulang (jadi Terbuka/Diproses).
  ensureColumn(SHEETS.OPERATIONAL_CASE, "Waktu Selesai");
  const doneStatuses = ["Selesai", "Ditutup"];
  const wasDone = doneStatuses.indexOf(item["Status"]) !== -1;
  const isNowDone = doneStatuses.indexOf(payload.status) !== -1;
  if (isNowDone && !wasDone) {
    baseValues["Waktu Selesai"] = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm");
  } else if (!isNowDone && wasDone) {
    baseValues["Waktu Selesai"] = "";
  }
  updateRowByHeader(SHEETS.OPERATIONAL_CASE, item._row, baseValues);

  if (payload.awb !== undefined || payload.nominalKlaim !== undefined ||
      payload.personelBertanggungJawab !== undefined || payload.peranBertanggungJawab !== undefined) {
    ensureCaseClaimSchema();
    const claimValues = {};
    if (payload.awb !== undefined) claimValues["Awb"] = String(payload.awb).trim();
    if (payload.nominalKlaim !== undefined) claimValues["Nominal Klaim (Rp)"] = Number(payload.nominalKlaim) || 0;
    if (payload.personelBertanggungJawab !== undefined) claimValues["Personel Bertanggung Jawab"] = payload.personelBertanggungJawab;
    if (payload.peranBertanggungJawab !== undefined) claimValues["Peran Bertanggung Jawab"] = payload.peranBertanggungJawab;
    updateRowByHeader(SHEETS.OPERATIONAL_CASE, item._row, claimValues);
  }

  return createJsonResponse({ success: true, message: "Case " + payload.caseId + " berhasil diperbarui." });
}

// Setelan SLA per Prioritas (jam) - dipakai frontend buat nandain case yang belum Selesai/Ditutup
// sbg "Over SLA" kalau sudah lebih lama dari jam ini sejak Tanggal Lapor. Di-seed 4 baris default
// pas pertama kali dipanggil & sheetnya masih kosong, supaya form Setelan SLA langsung ada isinya.
function getSlaSettings() {
  const rows = sheetToJson(SHEETS.SLA_SETTINGS);
  if (rows.length) return rows;
  const defaults = [["Kritis", 4], ["Tinggi", 12], ["Sedang", 24], ["Rendah", 48]];
  const sheet = getSheet(SHEETS.SLA_SETTINGS);
  defaults.forEach(function (d) { sheet.appendRow(d); });
  return sheetToJson(SHEETS.SLA_SETTINGS);
}

function handleSaveSlaSettings(payload) {
  const missing = requireFields(payload, ["records"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });
  if (!Array.isArray(payload.records) || payload.records.length === 0) {
    return createJsonResponse({ success: false, message: "Tidak ada data SLA yang dikirim." });
  }

  const existingAll = getSlaSettings();
  payload.records.forEach(function (r) {
    if (!r || !r.prioritas) return;
    const slaJam = Math.max(1, Number(r.slaJam) || 24);
    const existing = existingAll.find(function (s) { return s["Prioritas"] === r.prioritas; });
    if (existing) {
      updateRowByHeader(SHEETS.SLA_SETTINGS, existing._row, { "SLA (Jam)": slaJam });
    } else {
      appendRowByHeader(SHEETS.SLA_SETTINGS, { "Prioritas": r.prioritas, "SLA (Jam)": slaJam });
    }
  });

  return createJsonResponse({ success: true, message: "Pengaturan SLA berhasil disimpan." });
}

function handleSaveProductivityTarget(payload) {
  const missing = requireFields(payload, ["warehouseId"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const records = Array.isArray(payload.records) && payload.records.length
    ? payload.records
    : (payload.kategori !== undefined ? [{ kategori: payload.kategori, targetHarian: payload.targetHarian }] : []);

  if (!records.length) return createJsonResponse({ success: false, message: "Tidak ada data target yang dikirim." });

  const sheet = getSheet(SHEETS.PRODUCTIVITY_TARGET);
  const existingAll = sheetToJson(SHEETS.PRODUCTIVITY_TARGET);
  let count = 0;

  records.forEach(function (r) {
    if (!r || !r.kategori) return;
    const target = Number(r.targetHarian);
    if (isNaN(target) || target < 0) return;

    const existing = existingAll.find(function (t) {
      return t["Warehouse ID"] === payload.warehouseId && t["Kategori"] === r.kategori;
    });
    if (existing) {
      sheet.getRange(existing._row, 3).setValue(target);
    } else {
      sheet.appendRow([payload.warehouseId, r.kategori, target]);
      existingAll.push({ _row: sheet.getLastRow(), "Warehouse ID": payload.warehouseId, "Kategori": r.kategori, "Target Harian": target });
    }
    count++;
  });

  if (!count) return createJsonResponse({ success: false, message: "Tidak ada target valid yang bisa disimpan." });
  return createJsonResponse({ success: true, message: "Target KPI gudang " + payload.warehouseId + " berhasil disimpan (" + count + " kategori)." });
}

function generateAssetId() {
  return withIdLock_(function() {
    const props = PropertiesService.getScriptProperties();
    const year = new Date().getFullYear();
    const key = "ASSET_SEQ_" + year;
    const last = Number(props.getProperty(key) || 0) + 1;
    props.setProperty(key, String(last));
    return "AST-" + year + "-" + String(last).padStart(4, "0");
  });
}

function handleAddAsset(payload) {
  const missing = requireFields(payload, ["warehouseId", "namaAset", "kategori", "jumlah"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const assetId = generateAssetId();
  getSheet(SHEETS.WAREHOUSE_ASSET).appendRow([
    assetId, payload.warehouseId, payload.namaAset, payload.kategori, Number(payload.jumlah || 1),
    payload.kondisi || "Baik", payload.tanggalPerolehan || "", Number(payload.nilaiPerolehan || 0),
    payload.lokasi || "", payload.status || "Aktif", payload.catatan || ""
  ]);
  return createJsonResponse({ success: true, message: "Aset " + assetId + " berhasil ditambahkan." });
}

function handleEditAsset(payload) {
  const missing = requireFields(payload, ["assetId"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const item = sheetToJson(SHEETS.WAREHOUSE_ASSET).find(a => a["Asset ID"] === payload.assetId);
  if (!item) return createJsonResponse({ success: false, message: "Aset tidak ditemukan." });

  const sheet = getSheet(SHEETS.WAREHOUSE_ASSET);
  sheet.getRange(item._row, 3, 1, 9).setValues([[
    payload.namaAset, payload.kategori, Number(payload.jumlah || 1), payload.kondisi || "Baik",
    payload.tanggalPerolehan || "", Number(payload.nilaiPerolehan || 0), payload.lokasi || "",
    payload.status || "Aktif", payload.catatan || ""
  ]]);
  return createJsonResponse({ success: true, message: "Aset " + payload.assetId + " berhasil diperbarui." });
}

function handleDeleteAsset(payload) {
  const missing = requireFields(payload, ["assetId"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const item = sheetToJson(SHEETS.WAREHOUSE_ASSET).find(a => a["Asset ID"] === payload.assetId);
  if (!item) return createJsonResponse({ success: false, message: "Aset tidak ditemukan." });

  getSheet(SHEETS.WAREHOUSE_ASSET).deleteRow(item._row);
  return createJsonResponse({ success: true, message: "Aset " + payload.assetId + " berhasil dihapus." });
}

function getCustomRoles() {
  return sheetToJson(SHEETS.CUSTOM_ROLE)
    .map(r => ({ name: r["Nama Role"], desc: r["Deskripsi"] || "" }))
    .filter(r => r.name);
}
function getCustomRoleNames() {
  return getCustomRoles().map(r => r.name);
}

function getAllRoleNames() {
  return ALL_ROLES.concat(getCustomRoleNames());
}

function getSavedPermissionMatrix() {
  const rows = sheetToJson(SHEETS.ROLE_PERMISSION);
  const asBool = v => v === true || v === "TRUE" || v === "true";
  const map = {};
  rows.forEach(row => {
    const role = row["Role"], mod = row["Modul"];
    if (!role || !mod) return;
    if (!map[role]) map[role] = {};
    map[role][mod] = { r: asBool(row["Read"]), c: asBool(row["Create"]), u: asBool(row["Update"]), d: asBool(row["Delete"]) };
  });
  return map;
}

const CUSTOM_ROLE_LOCKED_MODULES = ["users", "roles"];

function canSeeSalesFinancial_(role) {
  if (role === ROLE_ADMIN) return true;
  const matrix = getRolePermissionMatrix();
  return !!(matrix[role] && matrix[role].financial_visibility && matrix[role].financial_visibility.r);
}

function getRolePermissionMatrix() {
  const saved = getSavedPermissionMatrix();
  const customRoleNames = getCustomRoleNames();
  const matrix = {};

  ALL_ROLES.forEach(role => {
    matrix[role] = {};
    const defaultRead = DEFAULT_READ_ACCESS[role] || [];
    const savedForRole = saved[role] || {};
    PERMISSION_MODULES.forEach(mod => {
      const ceiling = MODULE_PERMISSION_CEILING[mod] || {};
      const canC = (ceiling.c || []).indexOf(role) !== -1;
      const canU = (ceiling.u || []).indexOf(role) !== -1;
      const canD = (ceiling.d || []).indexOf(role) !== -1;
      const savedRow = savedForRole[mod];

      matrix[role][mod] = {
        r: savedRow ? savedRow.r : defaultRead.indexOf(mod) !== -1,
        c: canC && (savedRow ? savedRow.c : true),
        u: canU && (savedRow ? savedRow.u : true),
        d: canD && (savedRow ? savedRow.d : true)
      };
    });
  });

  customRoleNames.forEach(role => {
    matrix[role] = {};
    const savedForRole = saved[role] || {};
    PERMISSION_MODULES.forEach(mod => {
      const locked = CUSTOM_ROLE_LOCKED_MODULES.indexOf(mod) !== -1;
      const savedRow = savedForRole[mod];
      matrix[role][mod] = savedRow
        ? { r:savedRow.r, c: !locked && savedRow.c, u: !locked && savedRow.u, d: !locked && savedRow.d }
        : { r:false, c:false, u:false, d:false };
    });
  });

  return matrix;
}

function resolveModuleForAction(action, payload) {
  if (action === "LOG_PRODUCTIVITY") {
    const cat = String((payload && payload.role) || "").trim();
    const isMain = PRODUCTIVITY_MAIN_CATEGORIES.indexOf(cat) !== -1;
    const isOther = PRODUCTIVITY_OTHER_CATEGORIES.indexOf(cat) !== -1;
    if (!isMain && !isOther) return null;
    return { module: isMain ? "productivity" : "productivity_other", op: "c" };
  }
  return ACTION_MODULE_MAP[action] || null;
}

function isActionAllowedByMatrix(role, action, payload) {
  if (role === ROLE_ADMIN) return true;
  if (["CREATE_SALE", "CONFIRM_SALE", "ADD_SALE_PAYMENT"].indexOf(action) !== -1 && !canSeeSalesFinancial_(role)) return false;
  if (action === "READ_SALES") {
    const matrix = getRolePermissionMatrix();
    return !!(matrix[role] && matrix[role].sales && matrix[role].sales.r);
  }
  const modOp = resolveModuleForAction(action, payload);
  const isSystemRole = ALL_ROLES.indexOf(role) !== -1;

  if (!isSystemRole) {
    if (!modOp) return false;
    if (CUSTOM_ROLE_LOCKED_MODULES.indexOf(modOp.module) !== -1) return false;
    const saved = getSavedPermissionMatrix();
    const row = saved[role] && saved[role][modOp.module];
    return row ? !!row[modOp.op] : false;
  }

  if (!modOp) return true;

  const ceiling = MODULE_PERMISSION_CEILING[modOp.module] || {};
  const ceilingList = ceiling[modOp.op] || [];
  if (ceilingList.indexOf(role) === -1) return true;

  const saved = getSavedPermissionMatrix();
  const row = saved[role] && saved[role][modOp.module];
  if (!row) return true;
  return !!row[modOp.op];
}

function handleSaveRolePermissions(payload) {
  const matrix = payload.matrix;
  if (!matrix || typeof matrix !== "object") {
    return createJsonResponse({ success: false, message: "Data konfigurasi tidak valid." });
  }

  const customRoleNames = getCustomRoleNames();
  const headers = SHEET_HEADERS[SHEETS.ROLE_PERMISSION];
  const outRows = [];

  getAllRoleNames().forEach(role => {
    const roleData = matrix[role];
    if (!roleData) return;
    const isAdminRole = role === ROLE_ADMIN;
    const isCustomRole = customRoleNames.indexOf(role) !== -1;

    PERMISSION_MODULES.forEach(mod => {
      const cell = roleData[mod];
      if (!cell) return;
      const ceiling = MODULE_PERMISSION_CEILING[mod] || {};

      const customLocked = isCustomRole && CUSTOM_ROLE_LOCKED_MODULES.indexOf(mod) !== -1;
      const values = {
        Role: role,
        Modul: mod,
        Read: !!cell.r,
        Create: isAdminRole || (isCustomRole && !customLocked) || (!!cell.c && (ceiling.c || []).indexOf(role) !== -1),
        Update: isAdminRole || (isCustomRole && !customLocked) || (!!cell.u && (ceiling.u || []).indexOf(role) !== -1),
        Delete: isAdminRole || (isCustomRole && !customLocked) || (!!cell.d && (ceiling.d || []).indexOf(role) !== -1)
      };
      if (isCustomRole && !customLocked) { values.Create = !!cell.c; values.Update = !!cell.u; values.Delete = !!cell.d; }
      if (customLocked) { values.Create = false; values.Update = false; values.Delete = false; }

      outRows.push(headers.map(h => values[h]));
    });
  });

  // BUG FIX (lama-proses + checkbox balik ke-uncheck): versi lama nulis TIAP kombinasi role x modul
  // satu-satu lewat updateRowByHeader/appendRowByHeader - kalau role+modul banyak (role kustom makin
  // nambah), ini gampang jadi 100-300+ panggilan Sheets API terpisah dalam 1 klik Simpan -> lambat,
  // dan kalau sampai kena limit waktu eksekusi Apps Script di tengah loop, sisa baris yang belum
  // kebagian giliran jadi TIDAK tersimpan (kelihatan seperti centang yang baru dicek "hilang lagi"
  // setelah simpan, padahal sebenarnya memang belum sempat ditulis). Sekarang seluruh matriks dihitung
  // dulu di memori lalu ditulis SEKALIGUS: clearContent + 1x setValues - hasilnya konsisten (tersimpan
  // semua atau tidak sama sekali) dan jauh lebih cepat, apa pun jumlah role/modulnya.
  const sheet = getSheet(SHEETS.ROLE_PERMISSION);
  const headerRow = HEADER_ROW[SHEETS.ROLE_PERMISSION] || 1;
  const lastRow = sheet.getLastRow();
  if (lastRow > headerRow) {
    sheet.getRange(headerRow + 1, 1, lastRow - headerRow, headers.length).clearContent();
  }
  if (outRows.length) {
    sheet.getRange(headerRow + 1, 1, outRows.length, headers.length).setValues(outRows);
  }

  return createJsonResponse({ success: true, message: "Konfigurasi Role & Permission berhasil disimpan." });
}

function handleAddRole(payload) {
  const missing = requireFields(payload, ["namaRole"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const name = String(payload.namaRole).trim();
  if (!name) return createJsonResponse({ success: false, message: "Nama role tidak boleh kosong." });
  if (name.length > 40) return createJsonResponse({ success: false, message: "Nama role maksimal 40 karakter." });

  const existing = getAllRoleNames().map(r => r.toLowerCase());
  if (existing.indexOf(name.toLowerCase()) !== -1) {
    return createJsonResponse({ success: false, message: "Nama role '" + name + "' sudah dipakai." });
  }

  appendRowByHeader(SHEETS.CUSTOM_ROLE, {
    "Nama Role": name,
    "Deskripsi": payload.deskripsi || "",
    "Dibuat Pada": new Date()
  });
  return createJsonResponse({ success: true, message: "Role '" + name + "' berhasil ditambahkan.", roleName: name });
}

function handleDeleteRole(payload) {
  const missing = requireFields(payload, ["namaRole"]);
  if (missing) return createJsonResponse({ success: false, message: "Data belum lengkap: " + missing.join(", ") });

  const name = payload.namaRole;
  if (ALL_ROLES.indexOf(name) !== -1) {
    return createJsonResponse({ success: false, message: "Role sistem bawaan tidak bisa dihapus." });
  }

  const stillUsed = sheetToJson(SHEETS.USERS).some(u => u.role === name);
  if (stillUsed) {
    return createJsonResponse({ success: false, message: "Masih ada User dengan role '" + name + "'. Pindahkan dulu sebelum menghapus role ini." });
  }

  const roleRow = sheetToJson(SHEETS.CUSTOM_ROLE).find(r => r["Nama Role"] === name);
  if (!roleRow) return createJsonResponse({ success: false, message: "Role tidak ditemukan." });
  getSheet(SHEETS.CUSTOM_ROLE).deleteRow(roleRow._row);

  const permSheet = getSheet(SHEETS.ROLE_PERMISSION);
  const permRows = sheetToJson(SHEETS.ROLE_PERMISSION).filter(r => r["Role"] === name);
  permRows.sort((a,b) => b._row - a._row).forEach(r => permSheet.deleteRow(r._row));

  return createJsonResponse({ success: true, message: "Role '" + name + "' berhasil dihapus." });
}

function archiveOldRows_(sourceSheetName, archiveSheetName, dateFieldName, cutoffDate) {
  const headers = getSheetHeaders(sourceSheetName);
  const dateIdx = headers.indexOf(dateFieldName);
  if (dateIdx === -1) throw new Error("Kolom '" + dateFieldName + "' tidak ditemukan di sheet " + sourceSheetName);

  const sourceSheet = getSheet(sourceSheetName);
  const headerRow = HEADER_ROW[sourceSheetName] || 1;
  const lastRow = sourceSheet.getLastRow();
  const lastCol = Math.max(sourceSheet.getLastColumn(), headers.length);
  if (lastRow <= headerRow) return { archived: 0, kept: 0 };

  const allData = sourceSheet.getRange(headerRow + 1, 1, lastRow - headerRow, lastCol).getValues();
  const keepRows = [], archiveRows = [];
  allData.forEach(row => {
    if (!row.some(cell => cell !== "" && cell !== null)) return;
    const raw = row[dateIdx];
    const d = raw instanceof Date ? raw : new Date(raw);
    if (!isNaN(d.getTime()) && d < cutoffDate) archiveRows.push(row); else keepRows.push(row);
  });

  if (archiveRows.length === 0) return { archived: 0, kept: keepRows.length };

  const archiveSheet = getSheet(archiveSheetName);
  const archiveLastRow = archiveSheet.getLastRow();
  archiveSheet.getRange(archiveLastRow + 1, 1, archiveRows.length, lastCol).setValues(archiveRows);

  sourceSheet.getRange(headerRow + 1, 1, lastRow - headerRow, lastCol).clearContent();
  if (keepRows.length > 0) sourceSheet.getRange(headerRow + 1, 1, keepRows.length, lastCol).setValues(keepRows);

  return { archived: archiveRows.length, kept: keepRows.length };
}

const ARCHIVE_JOBS = [
  { source: SHEETS.TRANSACTION, archive: SHEETS.ARCHIVE_TRANSACTION, label: "Log Transaksi", dateField: "Date" },
  { source: SHEETS.PACK_LOG, archive: SHEETS.ARCHIVE_PACK_LOG, label: "Pack Log", dateField: "Date" },
  { source: SHEETS.PRODUCTIVITY_LOG, archive: SHEETS.ARCHIVE_PRODUCTIVITY_LOG, label: "Productivity Log", dateField: "Date" },
  { source: SHEETS.CLIENT_ORDER_LOG, archive: SHEETS.ARCHIVE_CLIENT_ORDER_LOG, label: "Report Order Klien", dateField: "Date" },

  { source: SHEETS.AUDIT_LOG, archive: SHEETS.ARCHIVE_AUDIT_LOG, label: "Audit Log", dateField: "Timestamp" }
];

function runArchiveJobs_(cutoff) {
  let totalArchived = 0;
  const detail = ARCHIVE_JOBS.map(j => {
    const r = archiveOldRows_(j.source, j.archive, j.dateField, cutoff);
    totalArchived += r.archived;
    return j.label + ": " + r.archived + " baris diarsipkan (" + r.kept + " tetap aktif)";
  });
  return { totalArchived: totalArchived, detail: detail };
}

function handleArchiveOldData(payload) {
  const months = Number(payload.cutoffMonths || 6);
  if (!(months >= 1)) return createJsonResponse({ success: false, message: "Jangka waktu arsip minimal 1 bulan." });

  // BUG FIX: setMonth pada akhir bulan (mis. 31 Maret) bisa wrap ke bulan lain karena
  // bulan tujuan tidak selalu punya hari sebanyak bulan asal. Pakai metode yang robust:
  // set hari ke 1 dulu sebelum mundur bulan, lalu reset ke awal bulan cutoff.
  const cutoff = new Date();
  cutoff.setDate(1); // cegah day-overflow saat mundur bulan
  cutoff.setMonth(cutoff.getMonth() - months);
  cutoff.setHours(0, 0, 0, 0);

  const r = runArchiveJobs_(cutoff);
  const message = r.totalArchived === 0
    ? "Tidak ada data yang lebih tua dari " + months + " bulan - tidak ada yang diarsipkan."
    : "Arsip selesai. " + r.detail.join(" | ");
  return createJsonResponse({ success: true, message: message, totalArchived: r.totalArchived });
}

const SCHEDULED_ARCHIVE_CUTOFF_MONTHS = 6;

function runScheduledArchive() {
  const month = new Date().getMonth();
  if (month % 3 !== 0) {
    Logger.log("[Arsip Terjadwal] Dilewati - bulan berjalan (" + (month + 1) + ") bukan jadwal kuartal (Jan/Apr/Jul/Okt).");
    return;
  }

  // BUG FIX: sama seperti handleArchiveOldData - setDate(1) dulu cegah day-overflow
  const cutoff = new Date();
  cutoff.setDate(1);
  cutoff.setMonth(cutoff.getMonth() - SCHEDULED_ARCHIVE_CUTOFF_MONTHS);
  cutoff.setHours(0, 0, 0, 0);

  const r = runArchiveJobs_(cutoff);
  const summary = "Arsip terjadwal (kuartal) selesai - " + r.detail.join(" | ");
  Logger.log("[Arsip Terjadwal] " + summary);
  appendAuditRow_("SYSTEM (Trigger)", "-", "ARCHIVE_OLD_DATA", "-", "SUCCESS", summary);
}

// ===================== AI ASSISTANT (Gemini + fallback Groq) - chat, tanya-jawab data, & usul aksi =====================
// AKTIVASI: isi Script Property GEMINI_API_KEY (Apps Script editor > Project Settings > Script Properties).
// API key gratis: https://aistudio.google.com/apikey (akun Google apa saja, tanpa kartu kredit).
// OPSIONAL: GEMINI_RPM_LIMIT & GEMINI_RPD_LIMIT - isi sesuai angka rate limit ASLI punya kamu (cek di
// aistudio.google.com > project kamu > rate limits). Kalau tidak diisi, dipakai asumsi 10 RPM / 1000 RPD.
// Ini cuma dipakai buat estimasi "sisa kuota" di chat - bukan angka resmi dari Google.
// OPSIONAL: GROQ_API_KEY - kalau diisi, sistem otomatis fallback ke Groq (console.groq.com/keys, gratis
// tanpa kartu kredit) begitu Gemini kena limit (429/kuota abis), lalu balik pakai Gemini lagi mulai
// pesan berikutnya. Kalau kosong, perilaku sama persis seperti sebelum ada fallback ini (Gemini saja).
// Akses fitur ini dikunci ke role Super Admin lewat PERMISSIONS.AI_CHAT di atas + pengecekan ulang di bawah.
// Kalau Gemini men-deprecate GEMINI_MODEL suatu saat nanti, cukup ganti string konstanta itu di bagian atas
// file ini (begitu juga GROQ_MODEL kalau Groq suatu saat deprecate model itu).

function aiRateLimitOk_(key) {
  const cache = CacheService.getScriptCache();
  // UPGRADE: Tracking jumlah request per 60 detik per user (max 10 req/menit), SELAIN jeda 3 detik.
  // Ini lebih halus: bisa kirim beberapa pesan cepat asal tidak lebih 10/menit (tidak strict 3 detik
  // kalau user perlu balas cepat beberapa kali), tapi tetap ada minimum gap untuk cegah spam burst.
  const ck = "AICHAT_RL_" + key;
  if (cache.get(ck)) return false;
  cache.put(ck, "1", 3); // jeda minimal 3 detik antar pesan per user - jaga kuota gratis Gemini

  const rpmKey = "AICHAT_RPM_" + key;
  const minuteKey = "AICHAT_MIN_" + key + "_" + Math.floor(Date.now() / 60000);
  const requestsThisMinute = Number(cache.get(minuteKey) || 0);
  if (requestsThisMinute >= 10) return false; // max 10 req/menit per user
  cache.put(minuteKey, String(requestsThisMinute + 1), 65);
  return true;
}

function aiCapRows_(rows, limit) {
  const cap = (limit && limit > 0 && limit <= 100) ? Math.floor(limit) : 30;
  return { items: rows.slice(0, cap), totalMatching: rows.length, shown: Math.min(cap, rows.length) };
}

// ---- Query tools: read-only, dieksekusi langsung oleh backend (aman, tidak mengubah data) ----

function aiQueryInventory_(args, session) {
  args = args || {};
  let rows = sheetToJson(SHEETS.INVENTORY);
  if (session.resolvedWarehouseId) rows = rows.filter(function (r) { return r["Warehouse ID"] === session.resolvedWarehouseId; });
  if (args.warehouseId) rows = rows.filter(function (r) { return r["Warehouse ID"] === args.warehouseId; });
  if (args.materialId) {
    const q = String(args.materialId).toLowerCase();
    rows = rows.filter(function (r) { return String(r["Material ID"]).toLowerCase().indexOf(q) !== -1 || String(r["Material Name"] || "").toLowerCase().indexOf(q) !== -1; });
  }
  if (args.onlyCritical) rows = rows.filter(function (r) { return r["Status Alert"] === "CRITICAL"; });
  const totalValuation = rows.reduce(function (s, r) { return s + Number(r["Total Valuation (Rp)"] || 0); }, 0);
  const criticalCount = rows.filter(function (r) { return r["Status Alert"] === "CRITICAL"; }).length;
  return Object.assign({ totalValuation: totalValuation, criticalCount: criticalCount }, aiCapRows_(rows, args.limit));
}

function aiQueryTransactions_(args, session) {
  args = args || {};
  let rows = sheetToJson(SHEETS.TRANSACTION);
  if (session.resolvedWarehouseId) rows = rows.filter(function (r) { return r["Origin WH ID"] === session.resolvedWarehouseId || r["Dest WH ID"] === session.resolvedWarehouseId; });
  if (args.warehouseId) rows = rows.filter(function (r) { return r["Origin WH ID"] === args.warehouseId || r["Dest WH ID"] === args.warehouseId; });
  if (args.materialId) {
    const q = String(args.materialId).toLowerCase();
    rows = rows.filter(function (r) { return String(r["Material ID"]).toLowerCase().indexOf(q) !== -1 || String(r["Material Name"] || "").toLowerCase().indexOf(q) !== -1; });
  }
  if (args.trxType) rows = rows.filter(function (r) { return String(r["Trx Type"]).toUpperCase() === String(args.trxType).toUpperCase(); });
  if (args.startDate) rows = rows.filter(function (r) { return String(r["Date"]) >= String(args.startDate); });
  if (args.endDate) rows = rows.filter(function (r) { return String(r["Date"]) <= String(args.endDate); });
  rows = rows.slice().reverse();
  return aiCapRows_(rows, args.limit);
}

function aiQueryPurchaseOrders_(args, session) {
  args = args || {};
  let rows = sheetToJson(SHEETS.PURCHASE_ORDER);
  if (session.resolvedWarehouseId) rows = rows.filter(function (r) { return r["Destination WH ID"] === session.resolvedWarehouseId; });
  if (args.warehouseId) rows = rows.filter(function (r) { return r["Destination WH ID"] === args.warehouseId; });
  if (args.status) rows = rows.filter(function (r) { return String(r["PO Status"]).toUpperCase() === String(args.status).toUpperCase(); });
  rows = rows.slice().reverse();

  // OPTIMASI: versi sebelumnya manggil getWarehouseNameById() (baca sheet Warehouse) + materials.find()
  // (scan linear ke SELURUH sheet Material) UNTUK SETIAP baris PO di .map() bawah - totalnya O(jumlah PO
  // x jumlah Material), bisa sangat lambat begitu data sudah ribuan baris. Warehouse & Material sekarang
  // dibaca SEKALI lalu diindeks ke object, jadi tiap baris PO tinggal 1x lookup O(1) - hasil akhir (UOM
  // per baris) identik persis, cuma jauh lebih cepat.
  const whNameById = {};
  sheetToJsonCached_(SHEETS.WAREHOUSE).forEach(function (w) { whNameById[w["Warehouse ID"]] = w["Warehouse Name"]; });
  const matByWhNameAndId = {};
  sheetToJsonCached_(SHEETS.MATERIAL).forEach(function (m) { matByWhNameAndId[m["Warehouse Name"] + "||" + m["Material ID"]] = m; });

  rows = rows.map(function (r) {
    const whName = whNameById[r["Destination WH ID"]];
    const mat = matByWhNameAndId[whName + "||" + r["Material ID"]];
    return Object.assign({}, r, { "UOM": mat ? mat["UOM"] : "" });
  });
  return aiCapRows_(rows, args.limit);
}

function aiQueryProductivity_(args, session) {
  args = args || {};
  let rows = sheetToJson(SHEETS.PRODUCTIVITY_LOG);
  if (session.resolvedWarehouseId) rows = rows.filter(function (r) { return r["Warehouse ID"] === session.resolvedWarehouseId; });
  if (args.warehouseId) rows = rows.filter(function (r) { return r["Warehouse ID"] === args.warehouseId; });
  if (args.role) rows = rows.filter(function (r) { return String(r["Role"] || "").toLowerCase() === String(args.role).toLowerCase(); });
  if (args.date) rows = rows.filter(function (r) { return String(r["Date"]) === String(args.date); });
  rows = rows.slice().reverse();
  return aiCapRows_(rows, args.limit);
}

function aiQueryCases_(args, session) {
  args = args || {};
  let rows = sheetToJson(SHEETS.OPERATIONAL_CASE);
  if (session.resolvedWarehouseId) rows = rows.filter(function (r) { return r["Warehouse ID"] === session.resolvedWarehouseId; });
  if (args.warehouseId) rows = rows.filter(function (r) { return r["Warehouse ID"] === args.warehouseId; });
  if (args.status) rows = rows.filter(function (r) { return String(r["Status"]).toUpperCase() === String(args.status).toUpperCase(); });
  rows = rows.slice().reverse();
  return aiCapRows_(rows, args.limit);
}

// PERFORMA: pakai sheetToJsonCached_ (cache baca 30 detik) - bukan sheetToJson biasa. Konsisten dengan
// doGet() yang sudah lama pakai cache utk warehouses/materials/suppliers (data master, jarang berubah);
// sebelumnya khusus di sini AI Assistant masih baca fresh terus tiap ditanya, padahal staleness 30 detik
// itu sama sekali tidak masalah utk data master (bukan data transaksional real-time seperti stok/PO).
function aiQueryMasterData_(args) {
  args = args || {};
  const type = String(args.type || "").toLowerCase();
  if (type === "warehouses") return { items: sheetToJsonCached_(SHEETS.WAREHOUSE) };
  if (type === "materials") return aiCapRows_(sheetToJsonCached_(SHEETS.MATERIAL), args.limit || 50);
  if (type === "suppliers") return { items: sheetToJsonCached_(SHEETS.SUPPLIER) };
  if (type === "supplierprices") return aiCapRows_(sheetToJsonCached_(SHEETS.SUPPLIER_PRICELIST), args.limit || 50);
  return { error: "type harus salah satu dari: warehouses, materials, suppliers, supplierprices" };
}

function aiQueryWarehousePerformance_(args, session) {
  args = args || {};
  let inv = sheetToJson(SHEETS.INVENTORY), po = sheetToJson(SHEETS.PURCHASE_ORDER), cs = sheetToJson(SHEETS.OPERATIONAL_CASE);
  const wh = args.warehouseId || session.resolvedWarehouseId;
  if (wh) { inv = inv.filter(function (r) { return r["Warehouse ID"] === wh; }); po = po.filter(function (r) { return r["Destination WH ID"] === wh; }); cs = cs.filter(function (r) { return r["Warehouse ID"] === wh; }); }
  const byWh = {};
  inv.forEach(function (r) {
    const w = r["Warehouse ID"];
    if (!byWh[w]) byWh[w] = { warehouseId: w, totalValuation: 0, criticalItems: 0, openPO: 0, openCases: 0 };
    byWh[w].totalValuation += Number(r["Total Valuation (Rp)"] || 0);
    if (r["Status Alert"] === "CRITICAL") byWh[w].criticalItems++;
  });
  po.forEach(function (r) { const w = r["Destination WH ID"]; if (byWh[w] && (r["PO Status"] === "OPEN" || r["PO Status"] === "APPROVED")) byWh[w].openPO++; });
  cs.forEach(function (r) { const w = r["Warehouse ID"]; if (byWh[w] && String(r["Status"]) === "Terbuka") byWh[w].openCases++; });
  return { warehouses: Object.keys(byWh).map(function (k) { return byWh[k]; }) };
}

// ---- Prediksi stok: tren pemakaian OUT 60 hari terakhir vs Lead Time material ----
// Sengaja pakai rata-rata bergerak dari data transaksi ASLI, BUKAN nebak pakai AI - biar angkanya
// bisa dipertanggungjawabkan, nggak halu. 60 hari dibagi 2 window 30 hari: window TERBARU jadi dasar
// perkiraan hari-lagi-abis (paling relevan dgn kondisi sekarang), window SEBELUMNYA jadi pembanding
// tren naik/turun. daysLeft dibandingkan Lead Time (Days) material -> URGENT kalau stok diperkirakan
// abis SEBELUM PO baru sempat datang, meski Qty On Hand masih di atas Reorder Point statis.
// Formula & threshold ini SAMA PERSIS dgn versi client-side JS di index.html
// (buildStockForecastIndex/stockForecastFor) - kalau salah satu diubah, ubah juga yang satunya,
// supaya angka yang muncul di tabel Inventory & di jawaban chat AI tidak pernah beda.
function computeStockForecast_(warehouseId) {
  const LOOKBACK_DAYS = 60, HALF = 30;
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const dayMs = 86400000;

  let trx = sheetToJson(SHEETS.TRANSACTION).filter(function (r) { return String(r["Trx Type"]).toUpperCase() === "OUT"; });
  if (warehouseId) trx = trx.filter(function (r) { return r["Origin WH ID"] === warehouseId; });

  const sums = {}; // key: whId::matId -> {recent, prior} (total qty OUT per window, belum dibagi hari)
  trx.forEach(function (r) {
    const d = r["Date"] instanceof Date ? r["Date"] : new Date(r["Date"]);
    if (isNaN(d.getTime())) return;
    const ageDays = Math.floor((now - d) / dayMs);
    if (ageDays < 0 || ageDays >= LOOKBACK_DAYS) return;
    const key = r["Origin WH ID"] + "::" + r["Material ID"];
    if (!sums[key]) sums[key] = { recent: 0, prior: 0 };
    if (ageDays < HALF) sums[key].recent += Number(r["Qty"]) || 0; else sums[key].prior += Number(r["Qty"]) || 0;
  });

  let inv = sheetToJson(SHEETS.INVENTORY);
  if (warehouseId) inv = inv.filter(function (r) { return r["Warehouse ID"] === warehouseId; });
  const materials = sheetToJson(SHEETS.MATERIAL);
  const warehouses = sheetToJson(SHEETS.WAREHOUSE);
  const materialByKey = {}; // Material sheet key-nya "Warehouse Name", Inventory/Transaction key-nya "Warehouse ID" - join lewat nama gudang
  materials.forEach(function (m) {
    warehouses.filter(function (w) { return w["Warehouse Name"] === m["Warehouse Name"]; })
      .forEach(function (w) { materialByKey[w["Warehouse ID"] + "::" + m["Material ID"]] = m; });
  });

  const items = [];
  inv.forEach(function (r) {
    const key = r["Warehouse ID"] + "::" + r["Material ID"];
    const s = sums[key];
    const recentAvg = s ? s.recent / HALF : 0;
    if (recentAvg <= 0) return; // tidak ada pemakaian OUT 30 hari terakhir - tidak relevan diprediksi
    const priorAvg = s.prior / HALF;
    const material = materialByKey[key];
    const leadTime = material ? (Number(material["Lead Time (Days)"]) || 0) : 0;
    const daysLeft = Number(r["Qty On Hand"] || 0) / recentAvg;
    let urgency = "AMAN";
    if (daysLeft <= leadTime) urgency = "URGENT"; else if (daysLeft <= leadTime + 7) urgency = "WASPADA";
    let trend = "STABIL";
    if (priorAvg <= 0) trend = "BARU"; else if (recentAvg / priorAvg >= 1.15) trend = "NAIK"; else if (recentAvg / priorAvg <= 0.85) trend = "TURUN";
    items.push({
      warehouseId: r["Warehouse ID"], materialId: r["Material ID"], materialName: r["Material Name"],
      qtyOnHand: Number(r["Qty On Hand"] || 0), avgPemakaianHarian: Math.round(recentAvg * 100) / 100,
      perkiraanHariLagiAbis: Math.round(daysLeft * 10) / 10, leadTimeDays: leadTime, urgency: urgency, trend: trend
    });
  });
  items.sort(function (a, b) { return a.perkiraanHariLagiAbis - b.perkiraanHariLagiAbis; });
  return { items: items };
}

function aiQueryStockForecast_(args, session) {
  args = args || {};
  const wh = args.warehouseId || session.resolvedWarehouseId;
  let rows = computeStockForecast_(wh).items;
  if (args.onlyUrgent) rows = rows.filter(function (r) { return r.urgency === "URGENT" || r.urgency === "WASPADA"; });
  return aiCapRows_(rows, args.limit);
}

// ---- Ringkasan operasional "hari ini" dalam SATU panggilan tool ----
// Sebelumnya, kalau user minta "ringkasan/report hari ini", AI harus manggil query_warehouse_performance +
// query_transactions + query_productivity + query_operational_cases + query_stock_forecast satu-satu (tiap
// tool call = 1 giliran/turn -> 1 request terpisah ke Gemini, makan MAX_TURNS & kuota gratis). Tool ini
// menggabungkan semuanya jadi 1 panggilan: tiap sheet yang dibutuhkan cuma dibaca SEKALI lalu dipakai
// bareng utk beberapa agregat sekaligus - lebih cepat dijawab & lebih hemat kuota Gemini per pertanyaan.
// "Hari ini" dihitung dgn cara yang SAMA dgn todayStr di handler lain (toISOString, basis UTC) biar
// konsisten dgn tanggal yang tersimpan waktu transaksi/produktivitas/case dicatat.
function aiQueryDailySummary_(args, session) {
  args = args || {};
  const wh = args.warehouseId || session.resolvedWarehouseId;
  const todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  const isToday = function (v) {
    if (v === undefined || v === null || v === "") return false;
    return (v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10)) === todayStr;
  };

  // Performa per gudang - sama seperti query_warehouse_performance (valuasi, item kritis, PO open, case terbuka)
  let inv = sheetToJson(SHEETS.INVENTORY), po = sheetToJson(SHEETS.PURCHASE_ORDER), cs = sheetToJson(SHEETS.OPERATIONAL_CASE);
  if (wh) { inv = inv.filter(function (r) { return r["Warehouse ID"] === wh; }); po = po.filter(function (r) { return r["Destination WH ID"] === wh; }); cs = cs.filter(function (r) { return r["Warehouse ID"] === wh; }); }
  const byWh = {};
  inv.forEach(function (r) {
    const w = r["Warehouse ID"];
    if (!byWh[w]) byWh[w] = { warehouseId: w, totalValuation: 0, criticalItems: 0, openPO: 0, openCases: 0 };
    byWh[w].totalValuation += Number(r["Total Valuation (Rp)"] || 0);
    if (r["Status Alert"] === "CRITICAL") byWh[w].criticalItems++;
  });
  po.forEach(function (r) { const w = r["Destination WH ID"]; if (byWh[w] && (r["PO Status"] === "OPEN" || r["PO Status"] === "APPROVED")) byWh[w].openPO++; });
  cs.forEach(function (r) { const w = r["Warehouse ID"]; if (byWh[w] && String(r["Status"]) === "Terbuka") byWh[w].openCases++; });

  // PO berstatus OPEN (butuh approval) - daftar ringkas
  const poNeedApproval = po.filter(function (r) { return r["PO Status"] === "OPEN"; })
    .map(function (r) { return { poNumber: r["PO Number"], materialId: r["Material ID"], qtyOrdered: r["Qty Ordered"], supplierName: r["Supplier Name"], warehouseId: r["Destination WH ID"] }; });

  // Transaksi hari ini - jumlah & qty per tipe
  let trx = sheetToJson(SHEETS.TRANSACTION);
  if (wh) trx = trx.filter(function (r) { return r["Origin WH ID"] === wh || r["Dest WH ID"] === wh; });
  const trxToday = trx.filter(function (r) { return isToday(r["Date"]); });
  const trxByType = { IN: 0, OUT: 0, TRANSFER: 0, ADJUSTMENT: 0 };
  trxToday.forEach(function (r) { const t = String(r["Trx Type"]).toUpperCase(); if (trxByType[t] !== undefined) trxByType[t] += Number(r["Qty"]) || 0; });

  // Produktivitas hari ini - total qty paket per role
  let prod = sheetToJson(SHEETS.PRODUCTIVITY_LOG);
  if (wh) prod = prod.filter(function (r) { return r["Warehouse ID"] === wh; });
  const prodToday = prod.filter(function (r) { return isToday(r["Date"]); });
  const prodByRole = {};
  let prodTotal = 0;
  prodToday.forEach(function (r) {
    const role = r["Role"] || "Lainnya";
    const qty = Number(r["Qty Paket"]) || 0;
    prodByRole[role] = (prodByRole[role] || 0) + qty;
    prodTotal += qty;
  });

  // Case terbuka (semua) + berapa yang baru dilaporkan hari ini
  const casesOpen = cs.filter(function (r) { return String(r["Status"]) === "Terbuka"; })
    .map(function (r) { return { caseId: r["Case ID"], warehouseId: r["Warehouse ID"], judul: r["Judul"], prioritas: r["Prioritas"], tanggalLapor: r["Tanggal Lapor"] }; });
  const casesNewToday = cs.filter(function (r) { return isToday(r["Tanggal Lapor"]); }).length;

  // Stok URGENT/WASPADA - pakai computeStockForecast_ yang sama dgn query_stock_forecast, biar formula
  // selalu konsisten dgn tabel Inventory di dashboard.
  const forecastUrgent = computeStockForecast_(wh).items.filter(function (r) { return r.urgency === "URGENT" || r.urgency === "WASPADA"; });

  return {
    tanggal: todayStr,
    performaGudang: Object.keys(byWh).map(function (k) { return byWh[k]; }),
    poButuhApproval: aiCapRows_(poNeedApproval, 10),
    transaksiHariIni: { totalEntri: trxToday.length, qtyPerTipe: trxByType },
    produktivitasHariIni: { totalQtyPaket: prodTotal, perRole: prodByRole, jumlahEntri: prodToday.length },
    caseTerbuka: aiCapRows_(casesOpen, 10),
    caseBaruHariIni: casesNewToday,
    stokUrgent: aiCapRows_(forecastUrgent, 10)
  };
}

// UPGRADE: Tambah query_client_orders — AI bisa menjawab pertanyaan soal order klien harian.
// Sebelumnya tidak ada di map ini sehingga kalau AI (suatu saat) memanggil tool ini, hasilnya error "Tool tidak dikenal".
function aiQueryClientOrders_(args, session) {
  args = args || {};
  let rows = sheetToJson(SHEETS.CLIENT_ORDER_LOG);
  if (session.resolvedWarehouseId) rows = rows.filter(function (r) { return r["Warehouse ID"] === session.resolvedWarehouseId; });
  if (args.warehouseId) rows = rows.filter(function (r) { return r["Warehouse ID"] === args.warehouseId; });
  if (args.namaKlien) {
    const q = String(args.namaKlien).toLowerCase();
    rows = rows.filter(function (r) { return String(r["Nama Klien"] || "").toLowerCase().indexOf(q) !== -1; });
  }
  if (args.date) rows = rows.filter(function (r) { return String(r["Date"]).slice(0,10) === String(args.date); });
  rows = rows.slice().reverse();
  const totalQty = rows.reduce(function (s, r) { return s + Number(r["Qty Paket"] || 0); }, 0);
  return Object.assign({ totalQty: totalQty }, aiCapRows_(rows, args.limit));
}

const AI_QUERY_TOOLS_MAP_ = {
  query_inventory: aiQueryInventory_, query_transactions: aiQueryTransactions_, query_purchase_orders: aiQueryPurchaseOrders_,
  query_productivity: aiQueryProductivity_, query_operational_cases: aiQueryCases_, query_stock_forecast: aiQueryStockForecast_,
  query_master_data: function (args) { return aiQueryMasterData_(args); }, query_warehouse_performance: aiQueryWarehousePerformance_,
  query_daily_summary: aiQueryDailySummary_, query_client_orders: aiQueryClientOrders_
};

function aiWhParam_() { return { type: "STRING", description: "Warehouse ID (mis. WH-01). Kosongkan untuk semua gudang yang bisa diakses user." }; }

function aiToolDeclarations_() {
  return [
    { name: "query_inventory", description: "Cek stok material saat ini: qty, valuasi, status alert (SAFE/REORDER/CRITICAL). Filter opsional per gudang dan/atau nama/ID material.",
      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_(), materialId: { type: "STRING", description: "ID atau sebagian nama material, mis. 'lakban'." }, onlyCritical: { type: "BOOLEAN" }, limit: { type: "INTEGER", description: "Default 30, maksimal 100." } }, required: [] } },
    { name: "query_transactions", description: "Riwayat transaksi stok (IN/OUT/TRANSFER/ADJUSTMENT), terbaru dulu.",
      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_(), materialId: { type: "STRING" }, trxType: { type: "STRING", enum: ["IN", "OUT", "TRANSFER", "ADJUSTMENT"] }, startDate: { type: "STRING", description: "YYYY-MM-DD" }, endDate: { type: "STRING", description: "YYYY-MM-DD" }, limit: { type: "INTEGER" } }, required: [] } },
    { name: "query_purchase_orders", description: "Daftar Purchase Order/RO: status, qty, supplier.",
      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_(), status: { type: "STRING", enum: ["OPEN", "APPROVED", "PARTIAL", "COMPLETED", "CANCELLED"] }, limit: { type: "INTEGER" } }, required: [] } },
    { name: "query_productivity", description: "Log produktivitas tim per tanggal & gudang.",
      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_(), role: { type: "STRING", description: "mis. Picker, Packer, Admin Print, Checker." }, date: { type: "STRING", description: "YYYY-MM-DD" }, limit: { type: "INTEGER" } }, required: [] } },
    { name: "query_operational_cases", description: "Case/kendala operasional per gudang beserta statusnya.",
      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_(), status: { type: "STRING" }, limit: { type: "INTEGER" } }, required: [] } },
    { name: "query_master_data", description: "Daftar master data: warehouses, materials, suppliers, atau supplierprices (pricelist harga material per supplier).",
      parameters: { type: "OBJECT", properties: { type: { type: "STRING", enum: ["warehouses", "materials", "suppliers", "supplierprices"] }, limit: { type: "INTEGER" } }, required: ["type"] } },
    { name: "query_warehouse_performance", description: "Ringkasan performa per gudang: total valuasi stok, item CRITICAL, PO open, case terbuka. Cocok utk pertanyaan perbandingan antar gudang.",
      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_() }, required: [] } },
    { name: "query_stock_forecast", description: "Prediksi kapan material bakal habis, dari tren pemakaian OUT 60 hari terakhir dibanding Lead Time material - BEDA dari status stok statis (SAFE/REORDER/CRITICAL), bisa nangkep material yang keliatan aman tapi larinya kencang. Pakai ini kalau user tanya material yang mau habis, perlu buru-buru direorder, atau tren pemakaian naik/turun.",      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_(), onlyUrgent: { type: "BOOLEAN", description: "true = cuma yang berstatus URGENT/WASPADA." }, limit: { type: "INTEGER" } }, required: [] } },
    { name: "query_client_orders", description: "Log order klien harian per gudang — total paket per klien, berguna untuk rekap daily order volume. Filter per nama klien atau tanggal.",
      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_(), namaKlien: { type: "STRING", description: "Nama atau sebagian nama klien." }, date: { type: "STRING", description: "YYYY-MM-DD" }, limit: { type: "INTEGER" } }, required: [] } },
    { name: "query_daily_summary", description: "Ringkasan operasional HARI INI dalam satu panggilan: performa per gudang, PO yang butuh approval, transaksi hari ini (per tipe IN/OUT/TRANSFER/ADJUSTMENT), produktivitas tim hari ini per role, case terbuka + yang baru masuk hari ini, dan stok yang URGENT/WASPADA. WAJIB pakai tool ini duluan kalau user minta 'ringkasan hari ini', 'report hari ini', 'rekap hari ini', 'gimana kondisi hari ini', atau semacamnya - jangan panggil banyak query_* terpisah kalau tool ini sudah cukup jawab, baru tambah query_* lain kalau user minta perincian lebih lanjut soal salah satu aspeknya.",
      parameters: { type: "OBJECT", properties: { warehouseId: aiWhParam_() }, required: [] } },

    { name: "propose_transaction", description: "USUL catat transaksi stok baru. TIDAK langsung dieksekusi, hanya diajukan ke user untuk konfirmasi.",
      parameters: { type: "OBJECT", properties: { trxType: { type: "STRING", enum: ["IN", "OUT", "TRANSFER", "ADJUSTMENT"] }, materialId: { type: "STRING", description: "ID material persis, mis. MAT-001." }, qty: { type: "NUMBER" }, originWhId: { type: "STRING", description: "Wajib utk OUT/ADJUSTMENT/TRANSFER." }, destWhId: { type: "STRING", description: "Wajib utk IN/TRANSFER." }, referenceNo: { type: "STRING" } }, required: ["trxType", "materialId", "qty"] } },
    { name: "propose_create_ro", description: "USUL buat Purchase Order/RO baru. Kalau hargaSatuan/supplierId belum diketahui, cek dulu pakai query_master_data sebelum propose.",
      parameters: { type: "OBJECT", properties: { warehouseId: { type: "STRING" }, materialId: { type: "STRING" }, qty: { type: "NUMBER" }, hargaSatuan: { type: "NUMBER" }, supplierId: { type: "STRING" }, supplierName: { type: "STRING" }, diskon: { type: "NUMBER" }, ongkir: { type: "NUMBER" }, expectedDate: { type: "STRING", description: "YYYY-MM-DD" } }, required: ["warehouseId", "materialId", "qty", "hargaSatuan", "supplierId"] } },
    { name: "propose_approve_po", description: "USUL approve PO berstatus OPEN. Kalau supplier kasih harga/diskon/ongkir FINAL yang beda dari saat PO dibuat (mis. dari invoice terakhir), sertakan hargaSatuanFinal/diskonFinal/ongkirFinal (opsional) - nilai ini akan menggantikan yang lama di PO tsb begitu di-approve.",
      parameters: { type: "OBJECT", properties: { poNumber: { type: "STRING" }, approvedQty: { type: "NUMBER", description: "Opsional kalau beda dari qty diajukan." }, hargaSatuanFinal: { type: "NUMBER", description: "Opsional - harga satuan final (Rp) kalau beda dari saat PO dibuat." }, diskonFinal: { type: "NUMBER", description: "Opsional - diskon final (Rp)." }, ongkirFinal: { type: "NUMBER", description: "Opsional - ongkir final (Rp)." } }, required: ["poNumber"] } },
    { name: "propose_receive_po", description: "USUL terima barang utk PO berstatus APPROVED/PARTIAL.",
      parameters: { type: "OBJECT", properties: { poNumber: { type: "STRING" }, receivedQty: { type: "NUMBER", description: "Qty fisik diterima, boleh sebagian." } }, required: ["poNumber", "receivedQty"] } },
    { name: "propose_log_productivity", description: "USUL catat produktivitas harian.",
      parameters: { type: "OBJECT", properties: { warehouseId: { type: "STRING" }, role: { type: "STRING", enum: ["Admin Print", "Picker", "Packer", "Checker", "Admin RTS", "Tim Inbound", "Tim Outbound", "Stock Opname Material", "Stock Opname Klien"] }, nama: { type: "STRING" }, qty: { type: "NUMBER", description: "Qty paket." }, qtyPcs: { type: "NUMBER" } }, required: ["warehouseId", "role", "nama", "qty"] } },
    { name: "propose_create_case", description: "USUL lapor case/kendala operasional baru.",
      parameters: { type: "OBJECT", properties: { warehouseId: { type: "STRING" }, kategori: { type: "STRING", enum: ["Kehilangan Barang", "Kerusakan Barang / Kemasan", "Kesalahan Picking / Packing", "Klaim Gudang", "Keterlambatan Proses", "Kerusakan Alat / Sistem", "Kekurangan Stok Mendadak", "Komplain Merchant / Customer", "SDM & Kedisiplinan", "Order", "Inbound", "Outbound", "Paket RTS", "Error Sistem", "Lainnya"] }, title: { type: "STRING" }, description: { type: "STRING" } }, required: ["warehouseId", "title"] } }
  ];
}

// Konversi skema parameter tool dari dialek Gemini (type: "OBJECT"/"STRING"/dst, huruf besar) ke JSON
// Schema standar yang dipakai provider gaya OpenAI (type: "object"/"string", huruf kecil). Dipanggil dari
// aiToolDeclarationsOpenAI_ - sumber definisi tool TETAP cuma satu (aiToolDeclarations_ di atas), supaya
// definisi Gemini & Groq tidak pernah beda/nggak sinkron kalau nanti ada tool baru ditambah.
function aiGeminiTypeToJsonSchema_(node) {
  if (node === null || typeof node !== "object") return node;
  if (Array.isArray(node)) return node.map(aiGeminiTypeToJsonSchema_);
  const out = {};
  Object.keys(node).forEach(function (key) {
    if (key === "type" && typeof node[key] === "string") {
      out.type = node[key].toLowerCase();
    } else if (key === "properties" && node[key] && typeof node[key] === "object") {
      const props = {};
      Object.keys(node[key]).forEach(function (pk) { props[pk] = aiGeminiTypeToJsonSchema_(node[key][pk]); });
      out.properties = props;
    } else {
      out[key] = aiGeminiTypeToJsonSchema_(node[key]);
    }
  });
  return out;
}

// Bentuk yang dipahami Groq (dan provider gaya OpenAI lainnya): tools: [{type:"function", function:{...}}].
function aiToolDeclarationsOpenAI_() {
  return aiToolDeclarations_().map(function (decl) {
    return { type: "function", function: { name: decl.name, description: decl.description, parameters: aiGeminiTypeToJsonSchema_(decl.parameters) } };
  });
}

// Petakan hasil propose_* dari Gemini -> {action, payload} yang PERSIS sama dengan action dispatcher biasa,
// supaya waktu user klik "Jalankan" di chat, request-nya lewat jalur PERMISSIONS + lock + audit trail yang
// SAMA PERSIS dengan form manual (tidak ada jalur pintas/khusus AI yang melewati validasi).
function aiMapProposedAction_(toolName, args, session) {
  const whFallback = session.resolvedWarehouseId;
  if (toolName === "propose_transaction") {
    if (!args.trxType || !args.materialId || args.qty === undefined) return { error: "trxType, materialId, dan qty wajib diisi." };
    const t = String(args.trxType).toUpperCase();
    const payload = { transType: t, materialId: args.materialId, qty: Number(args.qty), referenceNo: args.referenceNo || "" };
    if (t === "IN") payload.destWhId = args.destWhId || whFallback;
    else if (t === "TRANSFER") { payload.originWhId = args.originWhId || whFallback; payload.destWhId = args.destWhId; }
    else { payload.originWhId = args.originWhId || whFallback; }
    const whLabel = payload.destWhId || payload.originWhId || "-";
    return { action: "TRANSACTION", payload: payload, summary: "Catat " + t + " " + args.qty + " x " + args.materialId + " (gudang " + whLabel + ")" + (args.referenceNo ? ", ref " + args.referenceNo : "") };
  }
  if (toolName === "propose_create_ro") {
    if (!args.warehouseId || !args.materialId || !args.qty) return { error: "warehouseId, materialId, dan qty wajib diisi." };
    if (!args.hargaSatuan) return { error: "hargaSatuan belum diketahui - cek dulu pakai query_master_data(materials) atau tanya user." };
    if (!args.supplierId) return { error: "supplierId wajib diisi - cek pakai query_master_data(suppliers) kalau belum tahu ID-nya." };
    const payload = { destinationWhId: args.warehouseId, materialId: args.materialId, qtyOrdered: Number(args.qty), hargaSatuan: Number(args.hargaSatuan), supplierId: args.supplierId, supplierName: args.supplierName || "", diskon: Number(args.diskon || 0), ongkir: Number(args.ongkir || 0), expectedDate: args.expectedDate || "" };
    const roMat = findMaterialByWarehouseId(args.materialId, args.warehouseId);
    const roUom = roMat ? " " + roMat["UOM"] : "";
    return { action: "CREATE_RO", payload: payload, summary: "Buat PO: " + args.qty + roUom + " x " + args.materialId + " dari " + args.supplierId + " ke " + args.warehouseId + " @ Rp " + Number(args.hargaSatuan).toLocaleString("id-ID") + "/" + (roMat ? roMat["UOM"] : "unit") };
  }
  if (toolName === "propose_approve_po") {
    if (!args.poNumber) return { error: "poNumber wajib diisi." };
    const payload = { poNumber: args.poNumber };
    if (args.approvedQty) payload.qtyApproved = Number(args.approvedQty);
    if (args.hargaSatuanFinal !== undefined) payload.hargaSatuan = Number(args.hargaSatuanFinal);
    if (args.diskonFinal !== undefined) payload.diskon = Number(args.diskonFinal);
    if (args.ongkirFinal !== undefined) payload.ongkir = Number(args.ongkirFinal);
    let summary = "Approve PO " + args.poNumber + (args.approvedQty ? " (qty: " + args.approvedQty + ")" : "");
    if (args.hargaSatuanFinal !== undefined || args.diskonFinal !== undefined || args.ongkirFinal !== undefined) summary += ", nilai pembelian final disesuaikan";
    return { action: "APPROVE_PO", payload: payload, summary: summary };
  }
  if (toolName === "propose_receive_po") {
    if (!args.poNumber || !args.receivedQty) return { error: "poNumber dan receivedQty wajib diisi." };
    const rpPo = sheetToJson(SHEETS.PURCHASE_ORDER).find(function (p) { return p["PO Number"] === args.poNumber; });
    const rpMat = rpPo ? findMaterialByWarehouseId(rpPo["Material ID"], rpPo["Destination WH ID"]) : null;
    const rpUom = rpMat ? " " + rpMat["UOM"] : "";
    return { action: "RECEIVE_PO", payload: { poNumber: args.poNumber, qtyReceived: Number(args.receivedQty) }, summary: "Terima barang PO " + args.poNumber + " sejumlah " + args.receivedQty + rpUom };
  }
  if (toolName === "propose_log_productivity") {
    if (!args.warehouseId || !args.role || !args.qty || !args.nama) return { error: "warehouseId, role, nama, dan qty wajib diisi." };
    return { action: "LOG_PRODUCTIVITY", payload: { warehouseId: args.warehouseId, role: args.role, nama: args.nama, qtyPaket: Number(args.qty), qtyPcs: Number(args.qtyPcs || 0) }, summary: "Catat produktivitas " + args.nama + " (" + args.role + "): " + args.qty + " pkt di " + args.warehouseId };
  }
  if (toolName === "propose_create_case") {
    if (!args.warehouseId || !args.title) return { error: "warehouseId dan title wajib diisi." };
    return { action: "CREATE_CASE", payload: { warehouseId: args.warehouseId, kategori: args.kategori || "Lainnya", judul: args.title, deskripsi: args.description || args.title }, summary: "Lapor case di " + args.warehouseId + ": " + args.title };
  }
  return { error: "Aksi tidak dikenal." };
}

function aiSystemPrompt_(session) {
  const scopeNote = session.resolvedWarehouseId ? "User ini terkunci ke gudang " + session.resolvedWarehouseId + " saja." : "User ini Super Admin dengan akses semua gudang.";
  return [
    "Kamu adalah asisten operasional untuk EZPickup, sistem WMS (Warehouse Management System) fulfillment milik user.",
    "Selalu jawab dalam Bahasa Indonesia, singkat, dan langsung ke inti. Format Rupiah dengan pemisah ribuan (contoh: Rp 1.250.000).",
    "GAYA CHAT - WAJIB DIPATUHI: balas seperti chat/WhatsApp biasa ke kolega, bukan laporan atau dokumentasi. JANGAN PERNAH pakai simbol Markdown sama sekali - tidak ada **tebal**, _miring_, heading pakai #, tabel, blok kode, bullet berlapis, atau garis pemisah ---. JANGAN pakai notasi matematika/LaTeX ($...$ atau \\text{...}) - kalau perlu jelasin rumus, tulis dengan kata-kata biasa (contoh: 'reorder point itu dari pemakaian harian dikali lead time supplier, ditambah safety stock'). Kalau perlu menyebut beberapa poin, rangkai jadi kalimat mengalir atau paling banter baris baru polos tanpa simbol dekorasi apa pun.",
    scopeNote, "",
    "KONTEKS BISNIS & LOGIKA SISTEM (pakai untuk jawab pertanyaan soal cara kerja sistem):",
    "- Tiap gudang (Warehouse ID, mis. WH-01) punya inventory sendiri per Material ID. Qty Available = Qty On Hand - Qty Reserved.",
    "- Status stok: SAFE (aman), REORDER (di bawah Reorder Point, saatnya order), CRITICAL (di bawah/sama dengan Min Safety Stock).",
    "- Prediksi stok (tool query_stock_forecast) itu BEDA dari status di atas: dia hitung tren pemakaian OUT 60 hari terakhir dibanding Lead Time material, jadi bisa nangkep material yang Status Alert-nya masih SAFE tapi larinya kencang. Statusnya: URGENT (diperkirakan abis SEBELUM PO baru sempat datang), WASPADA (mepet), AMAN.",
    "- Transaksi stok: IN (masuk), OUT (keluar), TRANSFER (antar gudang), ADJUSTMENT (koreksi manual, boleh plus/minus, mis. hasil stock opname).",
    "- Alur PO/RO: OPEN -> APPROVED (Super Admin approve, boleh ubah qty) -> diterima jadi PARTIAL (belum semua) atau COMPLETED. Saat terima barang, harga rata-rata (weighted average cost) material otomatis ter-update dari nilai pembelian PO.",
    "- HPP paket = total biaya material dari resep BOM + alokasi overhead cost gudang tsb.",
    "- Role: Super Admin akses semua; Staff Gudang terkunci 1 gudang tapi akses hampir semua modul operasional; Admin Print/Picker/Packer/Checker hanya modul sesuai perannya; role custom diatur granular lewat menu Role & Permission.",
    "- Produktivitas dicatat per kategori: Admin Print/Picker/Packer/Checker (kategori utama), serta Admin RTS/Tim Inbound/Tim Outbound/Stock Opname Material/Stock Opname Klien (kategori lain).",
    "- Case operasional = laporan kendala (barang hilang/rusak, salah pick, dst), status Terbuka -> proses -> selesai, bisa ada klaim nominal & AWB.", "",
    "CARA KERJA KAMU:",
    "- Pertanyaan soal data (stok/transaksi/PO/produktivitas/case/performa) WAJIB pakai tool query_* yang tersedia - jangan mengarang angka.",
    "- Kalau user minta ringkasan/laporan/rekap (harian atau umum, satu gudang atau semua gudang), pakai tool query_daily_summary DULUAN - satu panggilan itu biasanya sudah cukup buat jawab. Baru tambah query_* lain kalau user minta perincian lebih lanjut soal salah satu bagiannya (mis. daftar lengkap semua case, atau detail satu PO tertentu).",
    "- Waktu nyusun ringkasan/laporan, jangan cuma nge-dump angka mentah satu-satu - sebutkan dulu yang paling butuh perhatian (mis. stok berstatus URGENT, PO yang masih nunggu approval, case prioritas tinggi), baru sisanya sebagai konteks. Anggap dirimu kayak operations lead yang kasih briefing singkat ke atasan: to the point ke insight-nya, bukan sekadar membacakan ulang tabel angka. Tetap dalam bentuk chat biasa (lihat GAYA CHAT di atas), bukan laporan berformat - cuma lebih lengkap isinya kalau memang diminta ringkasan/laporan.",
    "- Kalau user minta kamu MELAKUKAN sesuatu (catat transaksi/buat PO/approve/terima barang/catat produktivitas/lapor case), pakai tool propose_* yang sesuai. Tool ini TIDAK langsung eksekusi - hanya diajukan untuk dikonfirmasi manual oleh user lewat tombol di chat. JANGAN PERNAH mengklaim sudah menjalankan sesuatu padahal cuma mengusulkan.",
    "- Kalau data wajib utk propose_* belum lengkap (harga satuan, supplier ID, dst), cek dulu pakai query_* yang relevan atau tanya balik ke user - jangan menebak angka penting.",
    "- Kalau user cuma sebut nama gudang/material/supplier (bukan ID persis), cari ID-nya dulu lewat query_master_data sebelum propose.",
    "- Ringkas, to the point, dan santai kayak lagi chat - bukan nulis laporan. Hindari format Markdown/simbol dekorasi apa pun (lihat aturan GAYA CHAT di atas)."
  ].join("\n");
}

function stripMarkdownForChat_(text) {
  // Jaring pengaman: kadang model tetap kepeleset pakai Markdown walau system prompt sudah larang.
  // Fungsi ini membersihkan simbol dekorasinya secara pasti, tidak bergantung ke kepatuhan model doang.
  if (!text) return text;
  let t = String(text);
  t = t.replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm, "");   // ### Judul -> Judul
  t = t.replace(/\*\*(.+?)\*\*/g, "$1");             // **tebal** -> tebal
  t = t.replace(/__(.+?)__/g, "$1");                 // __tebal__ -> tebal
  t = t.replace(/^[ \t]*[-*_]{3,}[ \t]*$/gm, "");    // --- / *** / ___ (garis pemisah) -> dibuang
  t = t.replace(/`{1,3}([^`]*?)`{1,3}/g, "$1");      // `code` / ```code``` -> teks polos
  t = t.replace(/\n{3,}/g, "\n\n");                  // rapikan baris kosong berlebih dari penghapusan di atas
  return t.trim();
}

function aiQuotaTrack_() {
  // Estimasi pemakaian kuota Gemini dari sisi app ini saja (bukan angka resmi dari Google - cuma
  // penghitung sendiri berbasis jumlah request yang app ini kirim). Limitnya bisa diatur lewat Script
  // Properties GEMINI_RPM_LIMIT & GEMINI_RPD_LIMIT (lihat catatan AKTIVASI di atas); kalau tidak diisi
  // dipakai asumsi default free tier saat ini (10 RPM / 1000 RPD).
  const cache = CacheService.getScriptCache();
  const props = PropertiesService.getScriptProperties();
  const rpmLimit = Number(props.getProperty("GEMINI_RPM_LIMIT")) || 10;
  const rpdLimit = Number(props.getProperty("GEMINI_RPD_LIMIT")) || 1000;

  const now = new Date();
  const minuteKey = "AIQ_MIN_" + Math.floor(now.getTime() / 60000);
  const rpmUsed = (Number(cache.get(minuteKey)) || 0) + 1;
  cache.put(minuteKey, String(rpmUsed), 65);

  const todayStr = Utilities.formatDate(now, "Etc/UTC", "yyyy-MM-dd");
  const rpdUsed = (props.getProperty("AIQ_DAY_DATE") === todayStr)
    ? (Number(props.getProperty("AIQ_DAY_COUNT")) || 0) + 1 : 1;
  props.setProperty("AIQ_DAY_DATE", todayStr);
  props.setProperty("AIQ_DAY_COUNT", String(rpdUsed));

  return {
    rpmUsed: rpmUsed, rpmLimit: rpmLimit, rpmLeft: Math.max(0, rpmLimit - rpmUsed),
    rpdUsed: rpdUsed, rpdLimit: rpdLimit, rpdLeft: Math.max(0, rpdLimit - rpdUsed)
  };
}

function callGeminiApi_(requestBody, apiKey) {
  const MAX_RETRY = 2; // percobaan ulang kalau kena rate limit sesaat (429/burst RPM) - bukan kuota harian
  const BACKOFF_MS = [1500, 3500];
  for (let attempt = 0; attempt <= MAX_RETRY; attempt++) {
    const resp = UrlFetchApp.fetch(GEMINI_API_URL, {
      method: "post", contentType: "application/json", headers: { "x-goog-api-key": apiKey },
      payload: JSON.stringify(requestBody), muteHttpExceptions: true
    });
    const code = resp.getResponseCode();
    const text = resp.getContentText();
    const quota = aiQuotaTrack_();
    if (code >= 200 && code < 300) return { data: JSON.parse(text), quota: quota };
    if (code === 429 && attempt < MAX_RETRY) { Utilities.sleep(BACKOFF_MS[attempt]); continue; }
    const err = new Error(code + ": " + text.substring(0, 500));
    err.quota = quota;
    throw err;
  }
  throw new Error("Gagal menghubungi Gemini API setelah beberapa percobaan.");
}

// Sama seperti callGeminiApi_, tapi ke Groq (format & auth gaya OpenAI: Authorization Bearer, bukan
// header x-goog-api-key). Groq tidak punya konsep kuota RPM/RPD ala aiQuotaTrack_ di atas, jadi tidak
// balikin field quota.
function callGroqApi_(requestBody, apiKey) {
  const MAX_RETRY = 2;
  const BACKOFF_MS = [1500, 3500];
  for (let attempt = 0; attempt <= MAX_RETRY; attempt++) {
    const resp = UrlFetchApp.fetch(GROQ_API_URL, {
      method: "post", contentType: "application/json", headers: { "Authorization": "Bearer " + apiKey },
      payload: JSON.stringify(requestBody), muteHttpExceptions: true
    });
    const code = resp.getResponseCode();
    const text = resp.getContentText();
    if (code >= 200 && code < 300) return { data: JSON.parse(text) };
    if (code === 429 && attempt < MAX_RETRY) { Utilities.sleep(BACKOFF_MS[attempt]); continue; }
    throw new Error("GROQ_" + code + ": " + text.substring(0, 500));
  }
  throw new Error("Gagal menghubungi Groq API (cadangan) setelah beberapa percobaan.");
}

// Ubah riwayat percakapan format Gemini (contents[].parts[] dengan functionCall/functionResponse) jadi
// messages[] gaya OpenAI yang dipakai Groq. functionCall & functionResponse dipasangkan berdasarkan
// URUTAN kemunculan (bukan cuma field .id, yang di beberapa respons Gemini bisa kosong) - aman karena
// handleAiChat_ SELALU push pasangan model->user (functionCall->functionResponse) berurutan, tidak pernah diselingi.
function aiContentsToOpenAiMessages_(systemPromptText, contents) {
  const messages = [{ role: "system", content: systemPromptText }];
  let pendingCallIds = [];
  contents.forEach(function (c) {
    const fcParts = c.parts.filter(function (p) { return p.functionCall; });
    const frParts = c.parts.filter(function (p) { return p.functionResponse; });
    const textJoined = c.parts.filter(function (p) { return p.text; }).map(function (p) { return p.text; }).join("\n");
    if (fcParts.length) {
      pendingCallIds = fcParts.map(function (p, i) { return p.functionCall.id || ("call_" + Utilities.getUuid().slice(0, 8) + "_" + i); });
      messages.push({
        role: "assistant", content: textJoined || null,
        tool_calls: fcParts.map(function (p, i) { return { id: pendingCallIds[i], type: "function", function: { name: p.functionCall.name, arguments: JSON.stringify(p.functionCall.args || {}) } }; })
      });
      return;
    }
    if (frParts.length) {
      frParts.forEach(function (p, i) {
        messages.push({ role: "tool", tool_call_id: pendingCallIds[i] || p.functionResponse.id || ("call_" + i), content: JSON.stringify(p.functionResponse.response) });
      });
      return;
    }
    messages.push({ role: c.role === "model" ? "assistant" : "user", content: textJoined });
  });
  return messages;
}

// Baca respons Gemini -> bentuk baku {textParts, functionCalls:[{id,name,args,thoughtSignature}]}.
// PENTING (fix bug "missing thought_signature"): Gemini 3.x melampirkan thoughtSignature di TIAP part
// yang bawa functionCall (utk parallel function call, cuma part functionCall PERTAMA yang bawa sesuai
// dokumentasi resmi Gemini) - signature ini WAJIB dikirim balik persis apa adanya saat riwayat percakapan
// dilanjutkan ke giliran berikutnya, kalau tidak Gemini menolak request dgn error 400 INVALID_ARGUMENT.
// Sebelum fix ini, field thoughtSignature dibuang begitu saja saat parsing, jadi begitu handleAiChat_
// mengirim balik riwayat (contents) yg berisi giliran functionCall ini ke Gemini di turn berikutnya
// (mis. setelah tool query_* selesai dieksekusi, atau setelah propose_* gagal-lalu-lanjut), request-nya
// selalu ditolak. Kalau model menjawab TANPA function call (teks biasa), signature-nya (kalau ada)
// nemplok di part TERAKHIR - disimpan juga di sini biar aiUnifiedToGeminiParts_ bisa susun ulang persis.
function aiParseGeminiResponse_(respData) {
  const candidate = respData.candidates && respData.candidates[0];
  if (!candidate || !candidate.content || !candidate.content.parts) return null;
  const parts = candidate.content.parts;
  const functionCalls = parts.filter(function (p) { return p.functionCall; })
    .map(function (p) { return { id: p.functionCall.id, name: p.functionCall.name, args: p.functionCall.args || {}, thoughtSignature: p.thoughtSignature || null }; });
  const textParts = parts.filter(function (p) { return p.text; }).map(function (p) { return p.text; }).join("\n").trim();
  const lastPart = parts[parts.length - 1];
  const trailingSignature = (functionCalls.length === 0 && lastPart && lastPart.thoughtSignature) ? lastPart.thoughtSignature : null;
  return { textParts: textParts, functionCalls: functionCalls, thoughtSignature: trailingSignature };
}

// Baca respons Groq (gaya OpenAI, choices[0].message) -> bentuk baku yang SAMA dengan aiParseGeminiResponse_.
// Bedanya: arguments datang sebagai JSON string (bukan object seperti args-nya Gemini), jadi perlu di-parse.
// Groq tidak punya konsep thought signature (itu murni istilah Gemini), jadi functionCalls di sini tidak
// pernah punya field thoughtSignature - aiUnifiedToGeminiParts_ otomatis melewatkannya, tidak masalah.
function aiParseGroqResponse_(respData) {
  const choice = respData.choices && respData.choices[0];
  const msg = choice && choice.message;
  if (!msg) return null;
  const toolCalls = Array.isArray(msg.tool_calls) ? msg.tool_calls : [];
  const functionCalls = toolCalls.map(function (tc) {
    let args = {};
    try { args = (tc.function && tc.function.arguments) ? JSON.parse(tc.function.arguments) : {}; } catch (e) { args = {}; }
    return { id: tc.id, name: tc.function && tc.function.name, args: args };
  });
  return { textParts: String(msg.content || "").trim(), functionCalls: functionCalls };
}

// Rekonstruksi ulang parts gaya Gemini dari hasil baku {textParts, functionCalls} - dipakai supaya
// `contents` (riwayat percakapan) SELALU tersimpan dalam satu format baku (format Gemini) apapun provider
// yang sebenarnya menjawab giliran itu. aiContentsToOpenAiMessages_ di atas yang menerjemahkannya ke
// format Groq kalau/saat fallback aktif.
// thoughtSignature disertakan lagi di sini (part-level, sejajar dgn functionCall - BUKAN field di dalam
// functionCall) persis seperti yang diterima dari Gemini, supaya turn berikutnya tidak kena error 400.
function aiUnifiedToGeminiParts_(turnResult) {
  const parts = [];
  if (turnResult.textParts) {
    const textPart = { text: turnResult.textParts };
    if (turnResult.functionCalls.length === 0 && turnResult.thoughtSignature) textPart.thoughtSignature = turnResult.thoughtSignature;
    parts.push(textPart);
  }
  turnResult.functionCalls.forEach(function (fc) {
    const part = { functionCall: { id: fc.id, name: fc.name, args: fc.args } };
    if (fc.thoughtSignature) part.thoughtSignature = fc.thoughtSignature;
    parts.push(part);
  });
  return parts;
}

// Satu panggilan model, provider apa saja - selalu balikin {turnResult:{textParts,functionCalls}, quota}.
// Sisa logic di handleAiChat_ (propose_*, eksekusi query tool, dst) pakai turnResult tanpa perlu tahu
// bedanya Gemini vs Groq.
function aiCallProvider_(provider, contents, systemPromptText, systemInstruction, toolsGemini, geminiKey, groqKey) {
  if (provider === "gemini") {
    // maxOutputTokens dinaikkan 1024->2048 supaya jawaban ringkasan/laporan gabungan (banyak gudang/aspek
    // sekaligus) tidak kepotong di tengah - ini cuma batas atas (tidak menambah biaya token kalau memang
    // tidak dipakai), instruksi "ringkas" di system prompt tetap yang mengatur panjang jawaban biasa.
    const apiResult = callGeminiApi_({ system_instruction: systemInstruction, contents: contents, tools: toolsGemini, generationConfig: { temperature: 0.25, maxOutputTokens: 2048 } }, geminiKey);
    return { turnResult: aiParseGeminiResponse_(apiResult.data), quota: apiResult.quota };
  }
  const groqResult = callGroqApi_({ model: GROQ_MODEL, messages: aiContentsToOpenAiMessages_(systemPromptText, contents), tools: aiToolDeclarationsOpenAI_(), temperature: 0.25, max_tokens: 2048 }, groqKey);
  return { turnResult: aiParseGroqResponse_(groqResult.data), quota: null };
}

function handleAiChat_(payload, session) {
  if (session.role !== ROLE_ADMIN) return createJsonResponse({ success: false, message: "Fitur AI Assistant khusus role Super Admin." });
  if (!aiRateLimitOk_(session.username || "anon")) return createJsonResponse({ success: false, message: "Terlalu cepat - tunggu beberapa detik sebelum kirim pesan lagi." });

  const props = PropertiesService.getScriptProperties();
  const apiKey = props.getProperty("GEMINI_API_KEY");
  const groqKey = props.getProperty("GROQ_API_KEY"); // opsional - kosong = fallback nonaktif, perilaku sama persis spt sebelumnya
  if (!apiKey) {
    return createJsonResponse({ success: true, reply: "Fitur AI Assistant belum aktif. Isi Script Property GEMINI_API_KEY dulu (Apps Script editor > Project Settings > Script Properties). API key gratis: https://aistudio.google.com/apikey." });
  }

  const userMessage = String(payload.message || "").trim();
  if (!userMessage) return createJsonResponse({ success: false, message: "Pesan kosong." });

  const history = Array.isArray(payload.history) ? payload.history.slice(-16) : [];
  const contents = [];
  history.forEach(function (h) {
    if (h && h.role && h.text) contents.push({ role: h.role === "model" ? "model" : "user", parts: [{ text: String(h.text) }] });
  });
  contents.push({ role: "user", parts: [{ text: userMessage }] });

  const toolsGemini = [{ functionDeclarations: aiToolDeclarations_() }];
  const systemPromptText = aiSystemPrompt_(session);
  const systemInstruction = { parts: [{ text: systemPromptText }] };
  // Dinaikkan 5->8: query_daily_summary (baru) bikin kebutuhan turn per pertanyaan biasanya JUSTRU turun
  // (1 tool call cukup utk laporan gabungan, bukan 4-5 tool call terpisah), jadi headroom ekstra ini murni
  // buat pertanyaan multi-bagian yang lebih kompleks tanpa gampang kena batas "butuh terlalu banyak langkah".
  const MAX_TURNS = 8;
  let lastQuota = null;
  let provider = "gemini"; // provider aktif giliran ini - otomatis pindah ke "groq" kalau Gemini kena limit & GROQ_API_KEY terisi
  let usedFallback = false;

  try {
    for (let turn = 0; turn < MAX_TURNS; turn++) {
      let turnResult;
      try {
        const r = aiCallProvider_(provider, contents, systemPromptText, systemInstruction, toolsGemini, apiKey, groqKey);
        turnResult = r.turnResult;
        if (r.quota) lastQuota = r.quota;
      } catch (err) {
        const msg = String((err && err.message) || err);
        const isQuota = msg.indexOf("429") !== -1 || /quota|resource_exhausted/i.test(msg);
        if (provider === "gemini" && isQuota && groqKey) {
          // Kuota gratis Gemini abis - otomatis coba lagi GILIRAN YANG SAMA pakai Groq sbg cadangan
          // (tidak makan jatah MAX_TURNS ekstra). Sisa percakapan ini tetap di Groq sampai user kirim
          // pesan baru (handleAiChat_ dipanggil ulang dari awal & coba Gemini lagi dari nol).
          provider = "groq";
          usedFallback = true;
          const r2 = aiCallProvider_(provider, contents, systemPromptText, systemInstruction, toolsGemini, apiKey, groqKey);
          turnResult = r2.turnResult;
        } else {
          throw err;
        }
      }

      if (!turnResult) {
        return createJsonResponse({ success: true, reply: "Maaf, AI tidak memberikan jawaban. Coba ulangi pertanyaannya.", quota: lastQuota, provider: provider });
      }
      const functionCalls = turnResult.functionCalls;
      const textParts = turnResult.textParts;

      if (functionCalls.length === 0) return createJsonResponse({ success: true, reply: textParts || "Baik.", quota: lastQuota, provider: provider });

      const proposeCall = functionCalls.find(function (fc) { return fc.name.indexOf("propose_") === 0; });
      if (proposeCall) {
        const mapped = aiMapProposedAction_(proposeCall.name, proposeCall.args || {}, session);
        if (mapped.error) {
          contents.push({ role: "model", parts: aiUnifiedToGeminiParts_(turnResult) });
          contents.push({ role: "user", parts: [{ functionResponse: { id: proposeCall.id, name: proposeCall.name, response: { error: mapped.error } } }] });
          continue;
        }
        // Gerbang pengaman terakhir: pastikan action hasil mapping benar-benar ada di whitelist
        // AI_EXECUTABLE_ACTIONS, terlepas dari hasil mapping di atas - jaga-jaga kalau nanti ada
        // tool propose_* baru ditambahkan tapi lupa dimasukkan ke whitelist.
        if (!mapped.action || AI_EXECUTABLE_ACTIONS.indexOf(mapped.action) === -1) {
          return createJsonResponse({ success: true, reply: "Usulan ini di luar daftar aksi yang diizinkan untuk dieksekusi AI.", quota: lastQuota, provider: provider });
        }
        return createJsonResponse({ success: true, reply: textParts || ("Saya siapkan usulan berikut:"), proposedAction: { action: mapped.action, payload: mapped.payload, summary: mapped.summary }, quota: lastQuota, provider: provider });
      }

      contents.push({ role: "model", parts: aiUnifiedToGeminiParts_(turnResult) });
      const fnResponseParts = functionCalls.map(function (fc) {
        const fn = AI_QUERY_TOOLS_MAP_[fc.name];
        let result;
        try { result = fn ? fn(fc.args || {}, session) : { error: "Tool tidak dikenal: " + fc.name }; }
        catch (err) { result = { error: String(err) }; }
        return { functionResponse: { id: fc.id, name: fc.name, response: result } };
      });
      contents.push({ role: "user", parts: fnResponseParts });
    }
    return createJsonResponse({ success: true, reply: "Pertanyaan ini butuh terlalu banyak langkah. Coba pecah jadi pertanyaan yang lebih spesifik.", quota: lastQuota, provider: provider });
  } catch (err) {
    const msg = String((err && err.message) || err);
    const q = err && err.quota;
    if (msg.indexOf("429") !== -1 || /quota|resource_exhausted/i.test(msg)) {
      const detail = q ? (" Kira-kira kepake " + q.rpmUsed + "/" + q.rpmLimit + " per menit dan " + q.rpdUsed + "/" + q.rpdLimit + " hari ini (estimasi app, cek angka pasti di aistudio.google.com).") : "";
      const groqNote = usedFallback ? " Groq (cadangan) juga lagi kena limit - coba lagi dalam semenit." : (groqKey ? "" : " (Tips: isi Script Property GROQ_API_KEY biar otomatis ada cadangan pas kejadian kayak gini.)");
      return createJsonResponse({ success: true, reply: "Kuota gratis Gemini API kepake penuh sesaat." + detail + groqNote, quota: q || lastQuota, provider: provider });
    }
    if (/api key/i.test(msg) || msg.indexOf("GROQ_401") !== -1 || msg.indexOf("GROQ_403") !== -1) {
      const which = provider === "groq" ? "Groq" : "Gemini";
      return createJsonResponse({ success: true, reply: "API key " + which + " sepertinya tidak valid. Cek lagi Script Property " + (provider === "groq" ? "GROQ_API_KEY" : "GEMINI_API_KEY") + "." });
    }
    Logger.log("AI_CHAT error (" + provider + "): " + msg);
    return createJsonResponse({ success: true, reply: "Terjadi kendala menghubungi AI: " + msg });
  }
}