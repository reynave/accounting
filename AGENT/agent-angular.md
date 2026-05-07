# Agent Angular — Frontend GL Accounting (Angular 18 + Tailwind CSS)

> **Project**: `akunting-web/`
> **Stack**: Angular 18 · Tailwind CSS · Socket.IO Client · JWT (localStorage)
> **Base URL Pattern**: `/{dbName}/v2/` (runtime detect dari `window.location.pathname`)
> **Referensi**: `agent.md` Section 5 & 6

---

## 1. Daftar Semua Component

### 1.1 Core / Infrastruktur

| # | Component / Service | File | Fungsi |
|---|---|---|---|
| 1 | `AppComponent` | `app/app.component.ts` | Root component, router-outlet utama |
| 2 | `AuthGuard` | `app/core/auth.guard.ts` | Guard — redirect ke `/login` jika belum login |
| 3 | `AuthInterceptor` | `app/core/auth.interceptor.ts` | HTTP Interceptor — attach `Authorization: Bearer <token>` ke semua request |
| 4 | `ApiService` | `app/services/api.service.ts` | Base HTTP service — ekstrak `dbName` dari URL, prefix semua request ke `/{dbName}/api/` |
| 5 | `SocketService` | `app/core/socket.service.ts` | Socket.IO client — listen event `{ action: 'reload', module }` |
| 6 | `LanguageService` | `app/core/language.service.ts` | Bilingual label — load dari localStorage, lookup by key |
| 7 | `AuthService` | `app/services/auth.service.ts` | Login/logout — simpan JWT + user ke localStorage |
| 8 | `UserTabsService` | `app/services/usertabs.service.ts` | Save/load tab history — POST ke `/api/usertabs` setiap navigasi |

### 1.2 Shared Components

| # | Component | File | Fungsi |
|---|---|---|---|
| 9 | `SidebarComponent` | `app/shared/components/sidebar/sidebar.component.ts` | Sidebar navigasi (dari `global_navigator` table) |
| 10 | `TopbarComponent` | `app/shared/components/topbar/topbar.component.ts` | Header bar — nama user, logout, toggle bahasa |
| 11 | `TabBarComponent` | `app/shared/components/tab-bar/tab-bar.component.ts` | Tab browser-style — tampilkan `user_tabs` aktif, bisa rename & close tab |

### 1.3 Pipes & Utilities (Shared)

| # | Pipe/Util | File | Fungsi |
|---|---|---|---|
| 12 | `LangPipe` | `app/shared/pipes/lang.pipe.ts` | Transform key → label bilingual via `LanguageService` |
| 13 | `CurrencyIdPipe` | `app/shared/pipes/currency-id.pipe.ts` | Format angka ke Rupiah (opsional) |

### 1.4 Page Components

#### 🔐 Auth

| # | Component | File | Fungsi |
|---|---|---|---|
| 14 | `LoginComponent` | `app/pages/login/login.component.ts` | Form login — POST ke `/api/auth/login`, simpan JWT + language ke localStorage |

#### 📋 Chart of Accounts (COA)

| # | Component | File | Fungsi |
|---|---|---|---|
| 15 | `CoaComponent` | `app/pages/coa/coa.component.ts` | List akun tree view (hierarki dot-notation), CRUD COA |

#### 📝 Journal Entry

| # | Component | File | Fungsi |
|---|---|---|---|
| 16 | `JournalListComponent` | `app/pages/journal/journal-list.component.ts` | List jurnal dengan filter (date range, status, cashbank) |
| 17 | `JournalFormComponent` | `app/pages/journal/journal-form.component.ts` | Form input/edit jurnal — multi-baris debit/credit, template, publish |

#### 💰 Cash Flow

| # | Component | File | Fungsi |
|---|---|---|---|
| 18 | `CashflowComponent` | `app/pages/cashflow/cashflow.component.ts` | Laporan arus kas — running balance, toggle bankSync per baris |

#### 📖 Ledger (Buku Besar)

| # | Component | File | Fungsi |
|---|---|---|---|
| 19 | `LedgerComponent` | `app/pages/ledger/ledger.component.ts` | Ledger per akun — opening balance + transaksi + running balance + closing |

#### 📊 Profit & Loss

| # | Component | File | Fungsi |
|---|---|---|---|
| 20 | `ProfitLossComponent` | `app/pages/profitloss/profitloss.component.ts` | Laporan P&L — 3 mode: Simple, Monthly (kolom bulan), Yearly (kolom tahun) |

#### 📈 Balance Sheet

| # | Component | File | Fungsi |
|---|---|---|---|
| 21 | `BalanceSheetComponent` | `app/pages/balancesheet/balancesheet.component.ts` | Neraca keuangan — Simple & Monthly, special accounts P&L + Retained Earnings |

#### 📅 Month End Posting

| # | Component | File | Fungsi |
|---|---|---|---|
| 22 | `MonthEndComponent` | `app/pages/monthend/monthend.component.ts` | Tutup buku bulanan — list MEJ, proses posting, lihat snapshot JSON |

#### 📆 Year End Posting

| # | Component | File | Fungsi |
|---|---|---|---|
| 23 | `YearEndComponent` | `app/pages/yearend/yearend.component.ts` | Tutup buku tahunan — validasi 12 MEJ, generate jurnal penutup YEJ |

---

## 2. Services per Modul

| # | Service | File | Endpoint yang Dipanggil |
|---|---|---|---|
| 1 | `AuthService` | `app/services/auth.service.ts` | `POST /auth/login`, `POST /auth/logout`, `GET /auth/me` |
| 2 | `CoaService` | `app/services/coa.service.ts` | `GET /coa`, `GET /coa/:id`, `POST /coa`, `PUT /coa/:id`, `DELETE /coa/:id` |
| 3 | `JournalService` | `app/services/journal.service.ts` | `GET /journal`, `GET /journal/:id`, `POST /journal`, `PUT /journal/:id`, `DELETE /journal/:id`, `PUT /journal/:id/publish`, `POST /journal/import` |
| 4 | `CashflowService` | `app/services/cashflow.service.ts` | `GET /cashflow`, `PUT /cashflow/sync/:lineId` |
| 5 | `LedgerService` | `app/services/ledger.service.ts` | `GET /ledger` |
| 6 | `ProfitLossService` | `app/services/profitloss.service.ts` | `GET /profitloss/simple`, `GET /profitloss/monthly`, `GET /profitloss/yearly` |
| 7 | `BalanceSheetService` | `app/services/balancesheet.service.ts` | `GET /balancesheet/simple`, `GET /balancesheet/monthly` |
| 8 | `MonthEndService` | `app/services/monthend.service.ts` | `GET /monthend`, `GET /monthend/:id`, `POST /monthend`, `DELETE /monthend/:id` |
| 9 | `YearEndService` | `app/services/yearend.service.ts` | `GET /yearend`, `GET /yearend/:id`, `POST /yearend`, `DELETE /yearend/:id` |
| 10 | `UserTabsService` | `app/services/usertabs.service.ts` | `GET /usertabs`, `POST /usertabs`, `PUT /usertabs/:id`, `DELETE /usertabs/:id`, `DELETE /usertabs/session/:jti` |
| 11 | `ApiService` | `app/services/api.service.ts` | Base service — wrap semua HTTP call dengan prefix `/{dbName}/api/` |

---

## 3. Angular Router — Daftar URL

### 3.1 File Routing

**`app/app.routes.ts`**

```typescript
import { Routes } from '@angular/router';
import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [
  // ── PUBLIC ────────────────────────────────────────────────
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(m => m.LoginComponent),
  },

  // ── PROTECTED (auth guard) ─────────────────────────────────
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      // Default redirect
      { path: '', redirectTo: 'journal', pathMatch: 'full' },

      // Chart of Accounts
      {
        path: 'coa',
        loadComponent: () =>
          import('./pages/coa/coa.component').then(m => m.CoaComponent),
      },

      // Journal Entry
      {
        path: 'journal',
        loadComponent: () =>
          import('./pages/journal/journal-list.component').then(m => m.JournalListComponent),
      },
      {
        path: 'journal/new',
        loadComponent: () =>
          import('./pages/journal/journal-form.component').then(m => m.JournalFormComponent),
      },
      {
        path: 'journal/:id',
        loadComponent: () =>
          import('./pages/journal/journal-form.component').then(m => m.JournalFormComponent),
      },

      // Cash Flow
      {
        path: 'cashflow',
        loadComponent: () =>
          import('./pages/cashflow/cashflow.component').then(m => m.CashflowComponent),
      },

      // Ledger
      {
        path: 'ledger',
        loadComponent: () =>
          import('./pages/ledger/ledger.component').then(m => m.LedgerComponent),
      },

      // Profit & Loss
      {
        path: 'profitloss',
        loadComponent: () =>
          import('./pages/profitloss/profitloss.component').then(m => m.ProfitLossComponent),
      },

      // Balance Sheet
      {
        path: 'balancesheet',
        loadComponent: () =>
          import('./pages/balancesheet/balancesheet.component').then(m => m.BalanceSheetComponent),
      },

      // Month End Posting
      {
        path: 'monthend',
        loadComponent: () =>
          import('./pages/monthend/monthend.component').then(m => m.MonthEndComponent),
      },

      // Year End Posting
      {
        path: 'yearend',
        loadComponent: () =>
          import('./pages/yearend/yearend.component').then(m => m.YearEndComponent),
      },
    ],
  },

  // ── FALLBACK ───────────────────────────────────────────────
  { path: '**', redirectTo: 'login' },
];
```

### 3.2 Tabel Ringkasan URL Angular Router

| URL | Component | Guard | Keterangan |
|---|---|---|---|
| `/login` | `LoginComponent` | — | Form login |
| `/` | redirect → `/journal` | `AuthGuard` | Default halaman utama |
| `/coa` | `CoaComponent` | `AuthGuard` | Chart of Accounts — tree view |
| `/journal` | `JournalListComponent` | `AuthGuard` | List jurnal (filter date, status) |
| `/journal/new` | `JournalFormComponent` | `AuthGuard` | Buat jurnal baru |
| `/journal/:id` | `JournalFormComponent` | `AuthGuard` | Edit/view jurnal existing |
| `/cashflow` | `CashflowComponent` | `AuthGuard` | Laporan cash flow |
| `/ledger` | `LedgerComponent` | `AuthGuard` | Buku besar per akun |
| `/profitloss` | `ProfitLossComponent` | `AuthGuard` | Laporan P&L (3 mode) |
| `/balancesheet` | `BalanceSheetComponent` | `AuthGuard` | Neraca keuangan |
| `/monthend` | `MonthEndComponent` | `AuthGuard` | Tutup buku bulanan |
| `/yearend` | `YearEndComponent` | `AuthGuard` | Tutup buku tahunan |
| `**` (unknown) | redirect → `/login` | — | Fallback 404 |

### 3.3 Query Params per Route

| Route | Query Params | Contoh |
|---|---|---|
| `/journal` | `startDate`, `endDate`, `publish`, `cashbank`, `outletId` | `/journal?startDate=2025-01-01&endDate=2025-01-31` |
| `/cashflow` | `startDate`, `endDate`, `outletId`, `accountId` | `/cashflow?startDate=2025-01-01&endDate=2025-01-31` |
| `/ledger` | `accountId` (required), `startDate`, `endDate`, `outletId` | `/ledger?accountId=1.1.01&startDate=2025-01-01&endDate=2025-01-31` |
| `/profitloss` | `mode` (simple/monthly/yearly), `startDate`, `endDate`, `outletId` | `/profitloss?mode=monthly&startDate=2025-01-01&endDate=2025-12-31` |
| `/balancesheet` | `mode` (simple/monthly), `endDate`, `outletId` | `/balancesheet?mode=simple&endDate=2025-12-31` |
| `/monthend` | — | (tidak ada query param) |
| `/yearend` | — | (tidak ada query param) |

> **Catatan**: Query params ini juga disimpan ke `user_tabs.url` agar saat tab dibuka kembali, filter tersebut langsung aktif.

---

## 4. Backend API Endpoints yang Dipanggil Angular

> Semua endpoint diawali dengan `/{dbName}/api/` (dbName dari `window.location.pathname`)

### Auth
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| POST | `/auth/login` | `LoginComponent` |
| POST | `/auth/logout` | `TopbarComponent` |
| GET | `/auth/me` | `AuthGuard` / startup |

### COA
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/coa` | `CoaComponent` |
| GET | `/coa/:id` | `CoaComponent` (edit modal) |
| POST | `/coa` | `CoaComponent` |
| PUT | `/coa/:id` | `CoaComponent` |
| DELETE | `/coa/:id` | `CoaComponent` |

### Journal
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/journal` | `JournalListComponent` |
| GET | `/journal/:id` | `JournalFormComponent` |
| POST | `/journal` | `JournalFormComponent` |
| PUT | `/journal/:id` | `JournalFormComponent` |
| DELETE | `/journal/:id` | `JournalListComponent` |
| PUT | `/journal/:id/publish` | `JournalFormComponent` |
| POST | `/journal/import` | `JournalListComponent` (CSV import) |

### Cash Flow
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/cashflow` | `CashflowComponent` |
| PUT | `/cashflow/sync/:lineId` | `CashflowComponent` (toggle bankSync) |

### Ledger
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/ledger` | `LedgerComponent` |

### Profit & Loss
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/profitloss/simple` | `ProfitLossComponent` (mode=simple) |
| GET | `/profitloss/monthly` | `ProfitLossComponent` (mode=monthly) |
| GET | `/profitloss/yearly` | `ProfitLossComponent` (mode=yearly) |

### Balance Sheet
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/balancesheet/simple` | `BalanceSheetComponent` (mode=simple) |
| GET | `/balancesheet/monthly` | `BalanceSheetComponent` (mode=monthly) |

### Month End
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/monthend` | `MonthEndComponent` |
| GET | `/monthend/:id` | `MonthEndComponent` (lihat snapshot) |
| POST | `/monthend` | `MonthEndComponent` (proses posting) |
| DELETE | `/monthend/:id` | `MonthEndComponent` (cancel MEJ) |

### Year End
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/yearend` | `YearEndComponent` |
| GET | `/yearend/:id` | `YearEndComponent` (detail YEJ) |
| POST | `/yearend` | `YearEndComponent` (proses posting) |
| DELETE | `/yearend/:id` | `YearEndComponent` (cancel YEJ) |

### User Tabs
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/usertabs` | `TabBarComponent` (saat login/startup) |
| POST | `/usertabs` | Router event listener (setiap navigasi) |
| PUT | `/usertabs/:id` | `TabBarComponent` (rename tab) |
| DELETE | `/usertabs/:id` | `TabBarComponent` (close tab) |
| DELETE | `/usertabs/session/:jti` | `TopbarComponent` (clear all tabs saat logout) |

### Report Print (buka di tab browser baru)
| Method | Endpoint | Dipanggil dari |
|---|---|---|
| GET | `/{dbName}/report/profitloss` | `ProfitLossComponent` (tombol Print) |
| GET | `/{dbName}/report/balancesheet` | `BalanceSheetComponent` (tombol Print) |
| GET | `/{dbName}/report/cashflow` | `CashflowComponent` (tombol Print) |
| GET | `/{dbName}/report/ledger` | `LedgerComponent` (tombol Print) |

---

## 5. Struktur Folder Frontend

```
akunting-web/src/app/
├── core/
│   ├── auth.guard.ts                    ← Guard: cek JWT di localStorage
│   ├── auth.interceptor.ts              ← Interceptor: inject Bearer token
│   ├── socket.service.ts                ← Socket.IO client
│   └── language.service.ts             ← Bilingual label lookup
│
├── shared/
│   ├── components/
│   │   ├── sidebar/
│   │   │   └── sidebar.component.ts     ← Menu navigasi (global_navigator)
│   │   ├── topbar/
│   │   │   └── topbar.component.ts      ← Header (user info, logout)
│   │   └── tab-bar/
│   │       └── tab-bar.component.ts     ← Tab browser-style (user_tabs)
│   └── pipes/
│       ├── lang.pipe.ts                 ← {{ 'KEY' | lang }}
│       └── currency-id.pipe.ts          ← {{ 1500000 | currencyId }}
│
├── services/
│   ├── api.service.ts                   ← Base HTTP (extract dbName dari URL)
│   ├── auth.service.ts
│   ├── coa.service.ts
│   ├── journal.service.ts
│   ├── cashflow.service.ts
│   ├── ledger.service.ts
│   ├── profitloss.service.ts
│   ├── balancesheet.service.ts
│   ├── monthend.service.ts
│   ├── yearend.service.ts
│   └── usertabs.service.ts
│
├── pages/
│   ├── login/
│   │   └── login.component.ts
│   ├── coa/
│   │   └── coa.component.ts
│   ├── journal/
│   │   ├── journal-list.component.ts
│   │   └── journal-form.component.ts
│   ├── cashflow/
│   │   └── cashflow.component.ts
│   ├── ledger/
│   │   └── ledger.component.ts
│   ├── profitloss/
│   │   └── profitloss.component.ts
│   ├── balancesheet/
│   │   └── balancesheet.component.ts
│   ├── monthend/
│   │   └── monthend.component.ts
│   └── yearend/
│       └── yearend.component.ts
│
└── app.routes.ts                        ← Router configuration (lihat Section 3)
```

---

## 6. Alur User Tabs (Tab History)

```
User navigasi ke /journal?startDate=2025-01-01&endDate=2025-01-31
        ↓
Angular Router NavigationEnd event
        ↓
UserTabsService.saveTab({
  url: '/journal?startDate=2025-01-01&endDate=2025-01-31',
  name: 'Journal',
  label: 'Journal Jan 2025',
  jti: '<current-jwt-jti>'
})
        ↓
POST /{dbName}/api/usertabs
  → Jika url+jti sudah ada: UPDATE sorting
  → Jika belum: INSERT baru
        ↓
TabBarComponent menampilkan tab yang tersimpan
User bisa: click (navigate), rename label, close (delete)
```

---

## 7. Socket.IO Alur Reload

```
Backend (journal.controller.js):
  emitReload('journal', 'J001430')
        ↓
Socket.IO broadcast:
  { action: 'reload', module: 'journal', id: 'J001430' }
        ↓
Angular SocketService.listen():
  if (event.module === 'journal') {
    journalService.loadList();   // panggil ulang GET /journal
  }
```

Semua component yang menampilkan data live cukup **subscribe ke SocketService** dan panggil ulang `http.get()` — tidak perlu state management kompleks.

---

## 8. AuthGuard Logic

```typescript
// core/auth.guard.ts
canActivate(): boolean | UrlTree {
  const token = localStorage.getItem('jwt_token');
  if (!token) {
    return this.router.createUrlTree(['/login']);
  }
  // Optional: cek expiry dari JWT payload
  const payload = JSON.parse(atob(token.split('.')[1]));
  if (Date.now() >= payload.exp * 1000) {
    localStorage.clear();
    return this.router.createUrlTree(['/login']);
  }
  return true;
}
```

---

## 9. ApiService — Dynamic dbName

```typescript
// services/api.service.ts
@Injectable({ providedIn: 'root' })
export class ApiService {
  private dbName: string;
  private baseUrl: string;

  constructor(private http: HttpClient) {
    // URL pattern: /{dbName}/v2/...
    // Contoh: /akunting/v2/journal → dbName = 'akunting'
    const pathParts = window.location.pathname.split('/');
    this.dbName = pathParts[1];          // index ke-1 setelah leading slash
    this.baseUrl = `/${this.dbName}/api`;
  }

  get<T>(endpoint: string, params?: any) {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, { params });
  }
  post<T>(endpoint: string, body: any) {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, body);
  }
  put<T>(endpoint: string, body: any) {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}`, body);
  }
  delete<T>(endpoint: string) {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}`);
  }

  // URL report print (buka di tab baru)
  getReportUrl(reportType: string, params: Record<string, string>): string {
    const qs = new URLSearchParams(params).toString();
    return `/${this.dbName}/report/${reportType}?${qs}`;
  }
}
```

---

## 10. Checklist Implementasi Angular

| # | Item | Status |
|---|---|---|
| 1 | Setup project Angular 18 + Tailwind CSS | ⬜ |
| 2 | `ApiService` — dynamic dbName dari URL | ⬜ |
| 3 | `AuthInterceptor` — inject JWT header | ⬜ |
| 4 | `AuthGuard` — protect semua route | ⬜ |
| 5 | `LanguageService` + `LangPipe` — bilingual | ⬜ |
| 6 | `SocketService` — listen reload event | ⬜ |
| 7 | `UserTabsService` — save tab setiap navigasi | ⬜ |
| 8 | `app.routes.ts` — semua route terdefinisi | ⬜ |
| 9 | `SidebarComponent` + `TopbarComponent` + `TabBarComponent` | ⬜ |
| 10 | `LoginComponent` — form login + load language | ⬜ |
| 11 | `CoaComponent` — tree view COA + CRUD | ⬜ |
| 12 | `JournalListComponent` — list + filter + delete | ⬜ |
| 13 | `JournalFormComponent` — form multi-line + template + publish | ⬜ |
| 14 | `CashflowComponent` — running balance + bankSync toggle | ⬜ |
| 15 | `LedgerComponent` — per akun + running balance | ⬜ |
| 16 | `ProfitLossComponent` — 3 mode (simple/monthly/yearly) | ⬜ |
| 17 | `BalanceSheetComponent` — simple & monthly | ⬜ |
| 18 | `MonthEndComponent` — list MEJ + proses + snapshot | ⬜ |
| 19 | `YearEndComponent` — validasi + generate jurnal penutup | ⬜ |
| 20 | Report print — `window.open()` ke EJS endpoint | ⬜ |

---

*Dokumen ini adalah panduan kerja AI untuk implementasi **Frontend Angular** sistem GL.*
*Referensi backend: `agent.md` dan `todolist.md`.*
*Implementasi harus mengikuti urutan checklist — setup core dulu sebelum page components.*




### Frontend: Angular Runtime DB Detection

Angular build hanya **satu kali** dan di-deploy ke semua tenant. Database name dibaca dari `window.location.pathname` saat runtime.

**`src/environments/environment.ts`:**
```typescript
// Tidak ada hardcoded dbName di sini
export const environment = {
  production: false,
};
```

**`src/app/core/api.service.ts`:**
```typescript
@Injectable({ providedIn: 'root' })
export class ApiService {
  private dbName: string;
  private baseUrl: string;

  constructor(private http: HttpClient) {
    // Ekstrak dbName dari URL: /[NAMA_DB]/v2/...
    const pathParts = window.location.pathname.split('/');
    this.dbName = pathParts[1];  // index ke-1 setelah leading slash
    this.baseUrl = `/${this.dbName}/api`;
  }

  get(endpoint: string, params?: any) {
    return this.http.get(`${this.baseUrl}/${endpoint}`, { params });
  }
  post(endpoint: string, body: any) {
    return this.http.post(`${this.baseUrl}/${endpoint}`, body);
  }
  // ... put, delete
}
```

**`angular.json` — build dengan base-href dinamis:**
```bash
# Build Angular (base-href pakai placeholder, runtime pakai JS)
ng build --base-href /v2/

# Atau deploy script yang set base-href per tenant:
ng build --base-href /akunting/v2/
```

> **Rekomendasi**: Gunakan satu build dengan `base-href=/v2/` dan biarkan Nginx/Express redirect `/[NAMA_DB]/v2/` ke static folder yang sama.

---
