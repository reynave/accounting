# TODO Angular UI/UX (Phase 1)

## Scope & Rules
- [x] Fokus UI/UX dulu (mock static), tanpa integrasi REST API dulu.
- [x] Bahasa UI: English only.
- [x] Target device: Desktop only (mobile responsive tidak diprioritaskan).
- [x] Ikuti rules di rules-angular.md (Template Driven Form, Tailwind CSS, no loadChildren, dll).

## Preparation
- [x] Cek webbase/package.json: pastikan Tailwind CSS sudah terpasang dan konfigurasi siap dipakai di Angular.
- [x] Jika belum ada Tailwind: siapkan instalasi + konfigurasi dasar (tanpa mengubah arsitektur aplikasi).
- [x] Definisikan style tokens awal (color, spacing, typography) mengikuti referensi Stitch yang sudah dishare.

## Routing & Flow
- [x] Tetapkan flow halaman: Login -> Database View -> (masuk workspace) Balance Sheet.
- [x] Setelah login sukses (mock), redirect ke Database View.
- [x] Dari Database View, aksi masuk workspace diarahkan ke Balance Sheet.
- [x] Set home setelah login = Balance Sheet.

## Page 1: Login (First Priority)
- [x] Implement halaman Login berdasarkan referensi Stitch (desktop layout).
- [x] Gunakan Template Driven Form untuk input email/password.
- [x] Tambahkan state mock login success/fail sederhana untuk validasi UX.
- [x] Simpan data login mock minimal yang diperlukan ke localStorage.

## Page 2: Database View
- [x] Implement halaman Database View berbasis card/grid sesuai referensi Stitch.
- [x] Data database gunakan mock static JSON (nama DB, status, users, backup info).
- [x] Tambahkan search/filter visual (UI only, fungsi mock sederhana).
- [x] Tombol Enter Workspace arahkan ke Balance Sheet.

## Page 3: Balance Sheet (Post-Login Home)
- [x] Implement halaman Balance Sheet sesuai visual reference (desktop).
- [x] Gunakan data report mock static (Assets, Liabilities, Equity, summary cards).
- [x] Rapikan hierarki visual tabel/laporan agar konsisten dengan design language Stitch.

## Shared UI Components (Minimum)
- [x] Topbar/header reusable untuk halaman setelah login.
- [x] Sidebar/navigation reusable untuk area aplikasi.
- [x] Utility styles untuk cards, table sections, badges/chips, dan action buttons.

## Stitch Pages Implementation
- [x] Implement `login_screen` (mapped to `/login`).
- [x] Implement `your_databases_grid_view_1` (mapped to `/databases`).
- [x] Implement `balance_sheet_two_column` (mapped to `/app/:databaseId/balance-sheet`).
- [x] Implement `general_ledger` (mapped to `/app/:databaseId/general-ledger`).
- [x] Implement `journal_entry` (mapped to `/app/:databaseId/journal-entry`).
- [x] Implement `chart_of_accounts_tree_view` (mapped to `/app/:databaseId/chart-of-accounts-tree-view`).
- [x] Implement `cash_flow` (mapped to `/app/:databaseId/cash-flow`).
- [x] Implement `profit_and_loss_report` (mapped to `/app/:databaseId/profit-and-loss-report`).
- [x] Ensure all workspace pages use dynamic `:databaseId` in URL.

## Data & State (Mock Only)
- [x] Siapkan mock data folder/structure untuk auth, databases, dan balance sheet.
- [x] Simulasikan session login via localStorage.
- [x] Pertahankan struktur agar mudah diganti ke REST API di fase berikutnya.

## QA Checklist (Before API Phase)
- [x] Verifikasi flow end-to-end: Login -> Database View -> Balance Sheet.
- [x] Verifikasi tidak ada pelanggaran rules-angular.md.
- [x] Verifikasi seluruh label utama berbahasa English.
- [x] Verifikasi tampilan desktop konsisten dan usable.
- [ ] Catat gap/issue UI untuk revisi sebelum lanjut ke integrasi API.

## Out of Scope (Current Phase)
- [ ] Integrasi backend REST API.
- [ ] Optimasi mobile/responsive penuh.
- [ ] Finalisasi i18n multi-language.
