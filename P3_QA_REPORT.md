# P3 QA and Release Readiness Report — WMS Material

**Repository:** `ezpickupwms/wmsmaterial`  
**Base line:** `perf/p2-static-loading`  
**QA branch:** `perf/p3-release-validation`  
**Scope:** Frontend only. No Apps Script, Google Sheets, API contract, or schema changes.

## Executive summary

P3 source-level and isolated logic validation has been performed. One cancelled-PO calculation defect was found and fixed in this branch.

**Current verdict: Preview validation only; not yet production-release approved.**

The following passed in isolated tests:
- JavaScript syntax checks.
- P0 duplicate request coordination and separated error handling.
- P1 forecast output/cache behavior and dashboard KPI equivalence.
- PO date preset boundaries and year/leap-year boundaries.
- Role permission decision logic for Super Admin, Supervisor, and Staff Gudang fixtures.
- Warehouse-aware SKU dropdown option generation.
- PO cancelled/canceled exclusion from nominal and count summaries.

A live authenticated browser run and real-data business reconciliation are still outstanding.

## 1. P3 defect found and fixed

### Cancelled PO values were still counted

The PO summary loop previously counted every row in `rows` as Diajukan before checking approval status. A cancelled PO could therefore still affect:
- Nilai Diajukan and count Diajukan.
- Nilai Diterima and count Diterima if Qty Received was non-zero.

This conflicted with the requirement that cancelled POs be excluded from nominal reporting.

### Fix in this branch

The PO summary loop now skips both `CANCELLED` and `CANCELED` before calculating any of the three funnel metrics:
- Diajukan
- Disetujui
- Diterima

Cancelled rows remain visible in the PO table as historical records and retain their neutral cancelled status label. The active PO KPI already uses OPEN / APPROVED / PARTIAL only.

### Fixture test

The fixture included OPEN, APPROVED, PARTIAL, COMPLETED, CANCELLED, and CANCELED rows. The two cancelled rows deliberately had large values and non-zero received quantities to make sure they could not leak into summaries.

Expected and observed values:

| Metric | Expected | Observed |
|---|---:|---:|
| Nilai Diajukan | Rp6,000 | Rp6,000 |
| Jumlah Diajukan | 4 | 4 |
| Nilai Disetujui | Rp4,350 | Rp4,350 |
| Jumlah Disetujui | 3 | 3 |
| Nilai Diterima | Rp2,750 | Rp2,750 |
| Jumlah Diterima | 3 | 3 |

All six comparisons matched.

## 2. Automated / isolated regression matrix

| Area | Test | Result |
|---|---|---|
| JavaScript | Inline app script syntax | PASS |
| JavaScript | `reporting.js` syntax | PASS |
| P0 | Identical concurrent data request | PASS — one network fetch |
| P0 | Overlapping request keys | PASS in prior P0 isolated harness |
| P0 | Render callback exception | PASS — warning; fetch stays successful |
| P0 | HTTP 503 | PASS — network error |
| P0 | Invalid JSON payload shape | PASS — response error |
| P1 | Forecast index old vs new | PASS — identical fixture output |
| P1 | Forecast cache on unchanged data refs | PASS |
| P1 | Forecast cache after transaction array replacement | PASS — invalidated |
| P1 | Dashboard KPI old vs new | PASS — identical fixture output |
| P2 | Preload URL matches pinned script URL | PASS |
| P2 | Lucide → Chart.js → inline app → reporting order | PASS |
| P2 | Critical scripts remain classic (no async/defer) | PASS |
| P3 | Month-current / previous-month date presets | PASS |
| P3 | January/December year boundary | PASS |
| P3 | Leap-year February | PASS |
| P3 | Super Admin permission fixture | PASS |
| P3 | Supervisor permission fixture | PASS |
| P3 | Staff Gudang permission fixture | PASS |
| P3 | SKU options scoped by selected warehouse | PASS |
| P3 | CANCELLED and CANCELED excluded from PO funnel metrics | PASS |

### Date preset fixture results

- Current month: 1–23 December 2026.
- Previous month: 1–30 November 2026.
- Previous month across year boundary: 1–31 December 2026 for a 12 January 2027 current date.
- Previous month in leap year: 1–29 February 2028.
- Previous month across year boundary: 1–31 December 2025 for a 1 January 2026 current date.

## 3. Static integration checks

- P0 request coordinator remains present.
- P1 stock forecast cache and one-pass dashboard aggregation remain present.
- P2 pinned CDN library references and matching preload URLs remain present.
- `reporting.js` has not been changed by P2/P3.
- P3 change is confined to `index.html` plus this QA report.
- No Apps Script or Google Sheets files were changed.
- Cancelled PO history remains in the table; it is excluded only from numeric funnel summaries.

## 4. Manual tests still required in Preview

These tests cannot be certified by source inspection or isolated fixtures and must be completed in an authenticated browser session:

| Test | Required confirmation |
|---|---|
| Login/session restore | Login, reload, expired/invalid session, retry after network interruption |
| Dashboard | Charts render, KPI values match live data, notification action works |
| Inventory | Warehouse/SKU filter, Avg/Hari, Est/Bulan, SAFE vs REORDER/CRITICAL Request PO |
| Request PO | Correct warehouse and SKU prefilled; supplier/qty remain user-selectable; PO is not submitted until user confirms |
| Transactions | Date/type/warehouse/SKU filters and paginated table |
| Purchase Order | Month date range, manual range, SKU filter, approve, receive, cancel, all three nominal summaries |
| Cancelled PO | A cancelled PO remains visible in history but contributes zero to funnel nominal/count |
| Roles | Super Admin, Supervisor, Staff Gudang, and warehouse-scoped role visibility/action guards |
| Financial visibility | Nominal and HPP permission masking for each applicable role |
| Outbound/BOM | Preview calculation, submit flow, stock effects, concurrency/lock behavior |
| Reports | Report page loads, charts, exports XLSX/PPTX, financial restrictions |
| Static resources | Browser Network confirms CDN script 200 responses and preload reuse |
| Runtime | Console has no uncaught errors after opening each accessible menu |

**No transactions should be created in production for test purposes.** Use a test account/test dataset or read-only checks.

## 5. Performance benchmark status

No quantified speed improvement is claimed yet. The P1 and P2 code changes have passed static/logic checks, but browser measurements remain pending.

Record before/after on the same device, browser, network, and dataset:
- Login to dashboard usable time.
- First dashboard content paint / Largest Contentful Paint.
- Transfer size of initial JavaScript.
- Number and duration of API calls per menu.
- Dashboard render time.
- Inventory table/filter render time.
- PO table/filter render time.
- Long tasks and console errors.

P2 specifically improves resource discovery and version stability; it does not split modules, reduce the 648 KB main HTML source, or reduce backend reads.

## 6. Production release gate

Do not merge to production until:
1. P3 Preview passes the manual checklist above.
2. PO nominal values are reconciled against representative source rows.
3. Role and financial visibility checks pass using actual test accounts.
4. Browser Network/Performance measurements are recorded.
5. No critical/high-severity runtime regression remains.
6. The owner explicitly approves production release.

## 7. Final status

- P0: source implementation and isolated tests passed.
- P1: source implementation and isolated regression tests passed.
- P2: source implementation and static resource-order checks passed; no module splitting.
- P3: isolated QA and discovered cancelled-PO bug fix passed.
- Browser/live-data QA: pending.
- Production: unchanged.
