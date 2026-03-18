# Module 07: Thanh toan & Hoa don — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System — Billing-Specific Tokens

### 1.1 Ke thua Design System chung

Module Billing ke thua toan bo design tokens tu design system chung (xem `01-patient-administration-uiux.md` Section 1), bao gom: color palette (primary, neutral, clinical alert), typography (Inter + JetBrains Mono), spacing (4px base unit), shadows, border radius, transitions, dark mode.

Duoi day la cac tokens bo sung dac thu cho module Billing.

### 1.2 Payment Status Colors

```css
/* Trang thai phieu thu — moi trang thai co mau rieng biet de thu ngan nhan biet ngay */
--invoice-draft: #64748B;           /* Nhap — xam */
--invoice-draft-bg: #F8FAFC;
--invoice-draft-border: #CBD5E1;

--invoice-confirmed: #2563EB;       /* Da xac nhan, cho thanh toan — xanh duong */
--invoice-confirmed-bg: #EFF6FF;
--invoice-confirmed-border: #BFDBFE;

--invoice-paid: #16A34A;            /* Da thanh toan — xanh la */
--invoice-paid-bg: #F0FDF4;
--invoice-paid-border: #BBF7D0;

--invoice-partially-paid: #CA8A04;  /* Thanh toan mot phan — vang */
--invoice-partially-paid-bg: #FEFCE8;
--invoice-partially-paid-border: #FEF08A;

--invoice-cancelled: #DC2626;       /* Da huy — do */
--invoice-cancelled-bg: #FEF2F2;
--invoice-cancelled-border: #FECACA;

--invoice-refunded: #7C3AED;        /* Da hoan tra — tim */
--invoice-refunded-bg: #F5F3FF;
--invoice-refunded-border: #DDD6FE;
```

### 1.3 Payment Method Colors

```css
/* Mau cho tung phuong thuc thanh toan — dung cho icon va badge */
--pay-cash: #16A34A;                /* Tien mat — xanh la */
--pay-cash-bg: #F0FDF4;
--pay-card: #2563EB;                /* The (ATM/Visa/MC) — xanh duong */
--pay-card-bg: #EFF6FF;
--pay-qr: #7C3AED;                  /* QR Pay (VietQR) — tim */
--pay-qr-bg: #F5F3FF;
--pay-momo: #A50064;                /* Momo — hong dam (brand color) */
--pay-momo-bg: #FDF2F8;
--pay-zalopay: #008FE5;             /* ZaloPay — xanh brand */
--pay-zalopay-bg: #EFF6FF;
--pay-vnpay: #005BAA;               /* VNPay — xanh dam brand */
--pay-vnpay-bg: #EFF6FF;
--pay-transfer: #0891B2;            /* Chuyen khoan — cyan */
--pay-transfer-bg: #ECFEFF;
--pay-credit: #EA580C;              /* Cong no — cam */
--pay-credit-bg: #FFF7ED;
```

### 1.4 Insurance / BHXH Status Colors

```css
/* Trang thai BHYT — ke thua tu Module 01, bo sung cho billing */
--bhyt-covered: #16A34A;            /* Duoc BHYT chi tra — xanh la */
--bhyt-covered-bg: #F0FDF4;
--bhyt-partial: #CA8A04;            /* BHYT chi tra 1 phan — vang */
--bhyt-partial-bg: #FEFCE8;
--bhyt-not-covered: #DC2626;        /* Khong duoc BHYT — do */
--bhyt-not-covered-bg: #FEF2F2;
--bhyt-pending: #64748B;            /* Chua xac minh — xam */
--bhyt-pending-bg: #F8FAFC;

/* Trang thai Claim BHXH */
--claim-draft: #64748B;             /* Nhap */
--claim-submitted: #2563EB;         /* Da gui */
--claim-under-review: #CA8A04;      /* Dang giam dinh — vang */
--claim-approved: #16A34A;          /* Da duyet — xanh la */
--claim-partially-approved: #EA580C;/* Duyet 1 phan — cam */
--claim-rejected: #DC2626;          /* Tu choi — do */
--claim-appealed: #7C3AED;          /* Khieu nai — tim */
```

### 1.5 Financial Number Formatting

```css
/* Quy tac hien thi so tien VND */
--currency-positive: #16A34A;       /* So tien duong — xanh la */
--currency-negative: #DC2626;       /* So tien am (hoan tra, chenh lech am) — do */
--currency-zero: #64748B;           /* So tien = 0 — xam */
```

**Quy tac format so tien VND:**
- Dung dau cham (.) lam separator hang nghin: `1.523.000`
- Hau to `d` hoac `VND` hoac khong co — tuy context
- Khong hien thi phan thap phan cho VND (lam tron den dong)
- So am: dung dau `-` truoc, mau do: `-500.000`
- Font: `JetBrains Mono` cho so tien trong bang, `Inter` cho so tien tren card/heading
- Size: toi thieu `text-sm` (14px) cho so tien trong bang, `text-2xl` (24px) cho tong tien noi bat

### 1.6 Reconciliation Status Colors

```css
/* Doi soat */
--recon-matched: #16A34A;           /* Khop — xanh la */
--recon-mismatched: #DC2626;        /* Chenh lech — do */
--recon-missing-emr: #CA8A04;       /* Thieu ben EMR — vang */
--recon-missing-gateway: #EA580C;   /* Thieu ben gateway — cam */
--recon-open: #2563EB;              /* Ca dang mo — xanh duong */
--recon-closed: #16A34A;            /* Ca da ket — xanh la */
--recon-verified: #7C3AED;          /* Da xac nhan — tim */
```

---

## 2. User Personas

### 2.1 Persona: Nhan vien Thu ngan (Cashier)

**Demographics:**
- Tuoi: 25-40
- Kinh nghiem: 2-8 nam lam thu ngan benh vien
- Tech proficiency: Trung binh-Kha (quen dung may tinh, phan mem thu ngan)
- Thiet bi: Desktop workstation (primary) + may in nhiet (thermal printer 80mm) + may POS/QR scanner

**Context su dung:**
- Xu ly 100-300 giao dich thanh toan/ngay
- Thoi gian trung binh/giao dich: 1-3 phut
- Ap luc thoi gian rat cao vao gio cao diem (sang 8-10h, chieu 14-16h)
- Hang doi benh nhan dai — can toc do toi da
- Lam viec theo ca (sang/chieu/toi)
- Ket ca cuoi moi ca lam viec

**Pain Points:**
- Benh nhan cho lau, mat kien nhan — thu ngan bi ap luc
- Tinh toan dong chi tra BHYT phuc tap, de sai
- Nhieu phuong thuc thanh toan — de nham
- Ket ca cuoi ngay mat thoi gian neu co chenh lech
- He thong cham -> hang doi tang
- Hoan tra / huy phieu thu quy trinh nhieu buoc

**Needs:**
- Thanh toan 1 phieu thu trong < 60 giay (tu luc mo phieu den in bien lai)
- Tu dong tinh toan BHYT, dong chi tra — khong can tinh tay
- Quick search benh nhan: scan barcode wristband hoac nhap ma BN
- Split payment de thao tac (them dong thanh toan, tu dong tinh tong)
- In bien lai 1 click
- Ket ca nhanh voi tong hop tu dong

**Keyboard Shortcuts:**
- `F2`: Tim benh nhan / Scan barcode
- `F5`: Thanh toan nhanh (tien mat)
- `F8`: In phieu thu
- `F9`: Ket ca
- `Ctrl+N`: Tao phieu thu moi
- `Esc`: Huy / Dong modal

### 2.2 Persona: Nhan vien Ke toan (Accountant)

**Demographics:**
- Tuoi: 30-50
- Kinh nghiem: 5+ nam ke toan benh vien
- Tech proficiency: Kha (quen Excel, phan mem ke toan MISA/SAP)
- Thiet bi: Desktop workstation

**Context su dung:**
- Doi soat giao dich hang ngay
- Xuat hoa don dien tu
- Tong hop bao cao thue hang thang/quy
- Kiem tra chenh lech giua EMR va cong thanh toan
- Xu ly hoa don thay the/dieu chinh

**Pain Points:**
- Du lieu lon — can loc va export hieu qua
- Doi soat thu cong mat thoi gian
- Sai sot hoa don dien tu — quy trinh thay the phuc tap
- Nhieu dinh dang bao cao khac nhau cho cac co quan

**Needs:**
- Bo loc manh me cho giao dich (ngay, trang thai, phuong thuc, thu ngan)
- Export Excel/PDF nhanh voi template chuan
- Dashboard doi soat: nhin thay chenh lech ngay
- Tu dong flag giao dich bat thuong
- Xuat hoa don dien tu hang loat (batch)

### 2.3 Persona: Truong phong Tai chinh (Finance Manager)

**Demographics:**
- Tuoi: 40-55
- Kinh nghiem: 10+ nam quan ly tai chinh y te
- Tech proficiency: Trung binh (uu tien dashboard truc quan hon bang so)
- Thiet bi: Desktop (primary), tablet (hop)

**Context su dung:**
- Xem dashboard doanh thu hang ngay
- Phe duyet hoan tra, giam gia vuot nguong
- Xem bao cao tai chinh tong hop
- Cau hinh bang gia, chinh sach giam gia
- Giam sat hoat dong thu ngan

**Pain Points:**
- Can tong quan nhanh — khong co thoi gian doc bao cao dai
- Phe duyet nhieu request moi ngay — can quy trinh gon
- So sanh ky nay vs ky truoc mat thoi gian
- Phat hien bat thuong (gian lan, sai sot) muon

**Needs:**
- Dashboard KPI nhin la hieu (so lon, bieu do xu huong, so sanh)
- Notification khi co request can phe duyet
- Phe duyet nhanh: swipe/click approve/reject voi ghi chu
- Bao cao tu dong gui email dinh ky
- Drill down tu tong quan -> chi tiet

### 2.4 Persona: Nhan vien BHYT (Insurance Staff)

**Demographics:**
- Tuoi: 28-45
- Kinh nghiem: 3-10 nam xu ly BHYT tai benh vien
- Tech proficiency: Kha (quen portal BHXH, Excel)
- Thiet bi: Desktop workstation

**Context su dung:**
- Kiem tra the BHYT benh nhan
- Tinh dong chi tra BHYT
- Tao va gui claim BHXH hang thang
- Theo doi ket qua giam dinh
- Xu ly claim bi tu choi, khieu nai

**Pain Points:**
- Quy dinh BHYT thay doi thuong xuyen — can cap nhat kip thoi
- Claim bi tu choi nhieu — can biet ly do cu the
- Doi soat BHYT phuc tap, nhieu truong hop dac biet
- Du lieu khong khop giua EMR va portal BHXH

**Needs:**
- Tra cuu BHYT realtime (API BHXH)
- Tu dong tinh dong chi tra theo dung quy dinh hien hanh
- Tao claim tu dong tu du lieu phieu thu
- Validate du lieu truoc khi gui claim (bao loi ro rang)
- Dashboard: ty le duyet, tu choi, gia tri chenh lech
- Export bieu mau BHXH (01/BV, 02/BV, 03/BV, 05/BV)

### 2.5 Persona: Benh nhan (Patient — xem hoa don qua Portal)

**Demographics:**
- Tuoi: 20-70 (pho rong)
- Tech proficiency: Thap-Trung binh
- Thiet bi: Dien thoai di dong (primary), may tinh (secondary)

**Context su dung:**
- Xem chi tiet vien phi truoc/sau kham
- Thanh toan online (QR code, vi dien tu)
- Tai hoa don dien tu
- Xem lich su thanh toan

**Pain Points:**
- Khong hieu cac khoan phi (thuat ngu y te)
- Chi phi bat ngo, khong biet truoc
- Cho doi lau tai quay thu ngan
- Khong co hoa don khi can

**Needs:**
- Hien thi chi phi bang ngon ngu de hieu (khong viet tat)
- Tong tien noi bat, phan BHYT tra va phan tu tra tach ro
- Thanh toan QR ngay tren dien thoai
- Tai hoa don PDF bat ky luc nao

---

## 3. Layout Architecture

### 3.1 Cashier Workspace — Man hinh chinh cua Thu ngan

**Ly do thiet ke:** Thu ngan can mot man hinh duy nhat (single-screen workflow) de xu ly thanh toan nhanh nhat co the. Moi thao tac chuyen man hinh la them thoi gian cho doi cua benh nhan.

```
+------------------------------------------------------------------+
| TOP BAR (56px): Logo | Billing Module | Cashier: Nguyen Thi B    |
|                       | Ca: Sang (08:00-12:00) | [Ket ca F9]     |
+------------------------------------------------------------------+
| SIDEBAR (240px)       | MAIN CONTENT AREA                        |
|                       |                                          |
| [Dashboard]           | +--------------------------------------+ |
| [Phieu thu]  (active) | | PATIENT SEARCH BAR (F2 to focus)     | |
| [Thanh toan]          | | [Scan barcode] [Ma BN] [Ten BN]      | |
| [Hoan tra]            | +--------------------------------------+ |
| [Ket ca]              | | PATIENT BANNER (khi da chon BN)      | |
| [BHYT]                | | Ten | Ma BN | BHYT? | Di ung          | |
| ---                   | +--------------------------------------+ |
| [Danh muc DV]         | | INVOICE BUILDER                      | |
| [Bang gia]            | | +----------------------------------+ | |
| [Giam gia]            | | | Line items table                 | | |
| ---                   | | | DV | SL | Gia | BHYT | BN tra   | | |
| [Bao cao]             | | | ....                             | | |
| [Doi soat]            | | +----------------------------------+ | |
| [Hoa don DT]          | | SUMMARY PANEL (sticky bottom)      | |
|                       | | Tong: 2.500.000 | BHYT: 1.800.000  | |
|                       | | BN tra: 700.000  | [THANH TOAN F5]  | |
+------------------------------------------------------------------+
| BOTTOM BAR (32px): F2 Tim BN | F5 Thanh toan | F8 In | F9 Ket ca|
+------------------------------------------------------------------+
```

**Dac diem:**
- **Sidebar** co dinh, co the thu gon (collapse) de tang khong gian lam viec
- **Patient Search Bar** luon o vi tri noi bat, ho tro barcode scanner
- **Patient Banner** hien thi thong tin benh nhan + BHYT ngay khi chon — luon hien thi, khong scroll mat
- **Invoice Builder** la khu vuc chinh, hien thi line items co the cuon (scroll)
- **Summary Panel** dinh o duoi (sticky bottom), hien thi tong tien va nut Thanh toan luon visible
- **Bottom Bar** hien thi keyboard shortcuts — giup thu ngan moi nho phim tat

### 3.2 Billing Dashboard — Cho Truong phong Tai chinh

```
+------------------------------------------------------------------+
| TOP BAR                                                          |
+------------------------------------------------------------------+
| SIDEBAR              | MAIN CONTENT AREA                         |
|                      |                                           |
| [Dashboard] (active) | FILTER BAR: [Ngay] [Khoa] [Doi tuong]    |
| ...                  | +-------+-------+-------+-------+        |
|                      | | KPI 1 | KPI 2 | KPI 3 | KPI 4 |        |
|                      | +-------+-------+-------+-------+        |
|                      | +----------------+----------------+       |
|                      | | LINE CHART     | PIE CHART      |       |
|                      | | Doanh thu 30d  | Theo nhom DV   |       |
|                      | +----------------+----------------+       |
|                      | +----------------+----------------+       |
|                      | | BAR CHART      | BAR CHART      |       |
|                      | | Theo khoa      | BHYT vs DV     |       |
|                      | +----------------+----------------+       |
|                      | +----------------+----------------+       |
|                      | | TABLE          | TABLE          |       |
|                      | | Top 10 DV      | Top 10 BS      |       |
|                      | +----------------+----------------+       |
+------------------------------------------------------------------+
```

### 3.3 BHXH Claim Workspace — Cho Nhan vien BHYT

```
+------------------------------------------------------------------+
| TOP BAR                                                          |
+------------------------------------------------------------------+
| SIDEBAR              | MAIN CONTENT AREA                         |
|                      |                                           |
| [BHYT] (active)      | TABS: [Tao Claim] [Theo doi] [Dashboard]  |
|   - Tinh dong chi tra| +----------------------------------------+|
|   - Tao claim        | | Tab content area                       ||
|   - Theo doi         | |                                        ||
|   - Dashboard        | |                                        ||
|   - Bieu mau         | |                                        ||
|                      | +----------------------------------------+|
+------------------------------------------------------------------+
```

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh — Phan loai MVP / Post-MVP

| # | Man hinh | Route (Next.js App Router) | MVP | Personas |
|---|----------|---------------------------|-----|----------|
| 1 | Cashier Workspace | `/billing` | Co | Thu ngan |
| 2 | Danh sach phieu thu | `/billing/invoices` | Co | Thu ngan, Ke toan |
| 3 | Chi tiet phieu thu | `/billing/invoices/[id]` | Co | Thu ngan, Ke toan |
| 4 | Tao phieu thu | `/billing/invoices/new?encounter=[id]` | Co | Thu ngan |
| 5 | Thanh toan (modal/sheet) | Modal tren Invoice Detail | Co | Thu ngan |
| 6 | Hoan tra | `/billing/refunds` | Co | Thu ngan, TP Tai chinh |
| 7 | Tao phieu hoan tra | `/billing/refunds/new?invoice=[id]` | Co | Thu ngan |
| 8 | Huy phieu thu (modal) | Modal tren Invoice Detail | Co | Thu ngan |
| 9 | Ket ca / Doi soat ngay | `/billing/daily-close` | Co | Thu ngan |
| 10 | Danh muc dich vu | `/billing/services` | Co | TP Tai chinh |
| 11 | Chi tiet / Sua dich vu | `/billing/services/[id]` | Co | TP Tai chinh |
| 12 | Quan ly bang gia | `/billing/price-lists` | Co | TP Tai chinh |
| 13 | Chi tiet bang gia | `/billing/price-lists/[id]` | Co | TP Tai chinh |
| 14 | Tinh dong chi tra BHYT | Component trong Invoice | Co | Thu ngan, NV BHYT |
| 15 | Cau hinh phuong thuc TT | `/billing/settings/payment-methods` | Co | TP Tai chinh |
| 16 | In phieu thu (preview) | Modal / Print view | Co | Thu ngan |
| 17 | Cau hinh thue | `/billing/settings/tax` | Co | Ke toan |
| 18 | Dieu chinh vien phi (modal) | Modal tren Invoice Detail | Co | Thu ngan |
| 19 | Dashboard doanh thu | `/billing/dashboard` | Post-MVP | TP Tai chinh, GD |
| 20 | Giam gia / Mien giam | `/billing/discounts` | Post-MVP | TP Tai chinh |
| 21 | Xuat hoa don dien tu | `/billing/e-invoices` | Post-MVP | Ke toan |
| 22 | Tao claim BHXH | `/billing/claims/new` | Post-MVP | NV BHYT |
| 23 | Theo doi claim | `/billing/claims` | Post-MVP | NV BHYT |
| 24 | Dashboard claim BHXH | `/billing/claims/dashboard` | Post-MVP | NV BHYT |
| 25 | Tich hop VNPay/Momo (cau hinh) | `/billing/settings/gateways` | Post-MVP | IT Manager |
| 26 | Doi soat gateway | `/billing/reconciliation` | Post-MVP | Ke toan |
| 27 | Kiem toan vien phi | `/billing/audit` | Post-MVP | Ke toan, TP TC |
| 28 | Doanh thu theo khoa | `/billing/reports/by-department` | Post-MVP | TP Tai chinh |
| 29 | Chia se doanh thu BS | `/billing/reports/doctor-revenue` | Post-MVP | TP Tai chinh |
| 30 | Phan tich tai chinh | `/billing/reports/analytics` | Post-MVP | GD, TP TC |
| 31 | Bao cao tai chinh tong hop | `/billing/reports/financial` | Post-MVP | TP Tai chinh |
| 32 | Xuat du lieu | `/billing/exports` | Post-MVP | Ke toan |
| 33 | Tam ung noi tru | `/billing/deposits` | Co | Thu ngan |
| 34 | Patient Portal — Hoa don | `/portal/billing` (module khac) | Post-MVP | Benh nhan |

---

## 5. Wireframe Descriptions

### 5.1 Cashier Workspace (Man hinh chinh thu ngan)

**URL:** `/billing`

**Muc dich:** Man hinh lam viec chinh cua thu ngan, toi uu cho toc do xu ly thanh toan. Thu ngan co the xu ly toan bo quy trinh (tim benh nhan -> xem phieu thu -> thanh toan -> in bien lai) ma khong can roi khoi man hinh nay.

**Layout:** Single-page workspace voi 4 khu vuc chinh

#### Khu vuc 1: Patient Search Bar (top, 64px height)

```
+------------------------------------------------------------------+
| [icon Search] Nhap ma BN, ten BN, hoac scan barcode...     [F2]  |
+------------------------------------------------------------------+
```

- Input field chiem toan bo chieu ngang
- Placeholder: "Nhap ma benh nhan, ten benh nhan, hoac scan barcode... (F2)"
- Ho tro: scan barcode (tu dong fill), nhap ma BN (autocomplete), nhap ten BN (fuzzy search)
- Khi nhap >= 2 ky tu: hien dropdown ket qua (max 8 ket qua)
- Moi ket qua hien thi: Ma BN | Ten | Ngay sinh | BHYT (badge xanh/do)
- Click chon -> load Patient Banner va danh sach phieu thu cua benh nhan

#### Khu vuc 2: Patient Banner (duoi search, 80px, an khi chua chon BN)

```
+------------------------------------------------------------------+
| [Avatar] NGUYEN VAN A (30px bold)    | Ma BN: BN-0001 (mono)     |
|          Nam, 45 tuoi (15/03/1981)   | BHYT: DN4012345678901 [v]  |
| [!] Di ung: Penicillin              | Tuyen: Dung tuyen (80%)    |
| [tag] Noi tru — Khoa Noi — G.305   | BS: Tran Van B             |
+------------------------------------------------------------------+
```

- Sticky — khong scroll mat khi cuon danh sach phieu thu
- Di ung: hien thi do dam, icon canh bao tam giac neu co di ung thuoc
- BHYT badge: xanh la neu con han, do neu het han, vang neu sap het
- Nut [v] ben canh BHYT: click de tra cuu realtime API BHXH

#### Khu vuc 3: Invoice List / Invoice Builder (main area, scrollable)

**Trang thai A — Chua chon benh nhan:**
Hien thi danh sach phieu thu cho thanh toan (queue):

```
+------------------------------------------------------------------+
| Hang doi thanh toan (12 phieu thu)          [Loc trang thai v]    |
+------------------------------------------------------------------+
| # | Ma phieu         | Benh nhan      | Loai | Tong BN tra | TT |
|---|------------------|----------------|------|-------------|-----|
| 1 | INV-20260317-001 | Nguyen Van A   | OPD  | 700.000     | [!] |
| 2 | INV-20260317-002 | Tran Thi B     | OPD  | 1.200.000   | [ ] |
| 3 | INV-20260317-003 | Le Van C       | ER   | 3.500.000   | [ ] |
+------------------------------------------------------------------+
```

- Mac dinh loc: Trang thai = Confirmed (cho thanh toan)
- Badge [!] cho phieu thu da cho lau (> 30 phut)
- Click vao dong -> chon benh nhan va mo Invoice Detail
- Sort: mac dinh theo thoi gian tao (cu nhat truoc — FIFO)

**Trang thai B — Da chon benh nhan:** Hien thi Invoice Builder

```
+------------------------------------------------------------------+
| Phieu thu: INV-20260317-001                [Confirmed] [OPD]     |
+------------------------------------------------------------------+
| # | Dich vu              | Nguon | SL | Don gia   | BHYT tra  | BN tra    |
|---|----------------------|-------|----|-----------|-----------|-----------|
| 1 | Kham noi tong quat   | Kham  | 1  | 150.000   | 120.000   | 30.000    |
| 2 | Xet nghiem CTM       | XN    | 1  | 80.000    | 64.000    | 16.000    |
| 3 | Xet nghiem Glucose    | XN    | 1  | 50.000    | 40.000    | 10.000    |
| 4 | X-quang nguc thang   | CDHA  | 1  | 200.000   | 160.000   | 40.000    |
| 5 | Paracetamol 500mg    | Thuoc | 10 | 2.000     | 16.000    | 4.000     |
+------------------------------------------------------------------+
| Subtotal:   500.000  |  BHYT:  400.000  |  BN tra: 100.000       |
| Giam gia:         0  |  Thue:        0  |  Tam ung:       0      |
| TONG BN PHAI TRA:                                  100.000 VND   |
+------------------------------------------------------------------+
```

- Cot "Nguon": Hien thi module nao tao charge item (icon + text ngan)
- Cot BHYT tra / BN tra: chi hien thi khi benh nhan co BHYT
- Dong nao khong duoc BHYT chi tra: highlight nhe (bg vang nhat)
- Footer: tong hop cac dong, hien thi so lon noi bat

#### Khu vuc 4: Summary & Action Panel (sticky bottom, 72px)

```
+------------------------------------------------------------------+
| Tong: 500.000 | BHYT: 400.000 | BN tra: 100.000                 |
|                           [Dieu chinh] [Giam gia] [THANH TOAN F5]|
+------------------------------------------------------------------+
```

- So tien "BN tra" noi bat: font 24px, bold, mau primary
- Nut "THANH TOAN" la primary CTA: nen xanh, text trang, co phim tat F5
- Nut "Dieu chinh" va "Giam gia": secondary buttons (outline)
- Neu phieu thu trang thai Draft: hien them nut [Xac nhan] truoc [Thanh toan]

### 5.2 Invoice Creation & Detail

**URL:** `/billing/invoices/[id]`

**Layout:** 2-column layout (70/30)

**Cot trai (70%):**

**Header:**
```
+----------------------------------------------+
| < Quay lai    Phieu thu INV-20260317-001     |
|               [Confirmed]  [OPD]  [BHYT]     |
+----------------------------------------------+
```
- Breadcrumb / Back button
- Ma phieu thu (font mono, text-lg)
- Status badge (mau theo invoice status tokens)
- Type badge (OPD/IPD/ER)
- BHYT badge (neu co)

**Thong tin benh nhan:**
```
+----------------------------------------------+
| Ten: NGUYEN VAN A     Ma BN: BN-0001         |
| NS: 15/03/1981 (45t)  GT: Nam                |
| BHYT: DN4012345678901  Tuyen: Dung tuyen 80% |
| Chan doan: J06.9 - Nhiem trung ho hap tren   |
| BS dieu tri: Tran Van B — Khoa Noi            |
+----------------------------------------------+
```

**Bang chi tiet dich vu:** (nhu muc 5.1 Khu vuc 3 Trang thai B)

- Ho tro sap xep theo nhom dich vu (group by source_module)
- Expandable rows: click vao dong -> hien thi chi tiet (ma dich vu BHXH, gia BHYT, gia dich vu, ty le dong chi tra)

**Footer tong hop:**
```
+----------------------------------------------+
| Tong tien dich vu:           500.000         |
| Giam gia:                          0         |
| Thue GTGT:                         0         |
| BHYT chi tra:               -400.000         |
| Tam ung:                           0         |
| ─────────────────────────────────────        |
| BENH NHAN PHAI TRA:         100.000 VND     |
+----------------------------------------------+
```

**Cot phai (30%):**

**Panel 1: Thong tin thanh toan**
```
+------------------------+
| THANH TOAN             |
| Trang thai: Chua TT    |
| Tong can tra: 100.000  |
|                        |
| [THANH TOAN]           |
+------------------------+
```

Khi da thanh toan:
```
+------------------------+
| THANH TOAN             |
| Trang thai: Da TT [v]  |
| Tien mat: 100.000      |
| Thoi gian: 17/03 09:15 |
| Ma GD: TXN-001         |
| Thu ngan: Nguyen Thi B  |
| [In bien lai F8]       |
+------------------------+
```

**Panel 2: Giam gia (neu co)**
```
+------------------------+
| GIAM GIA               |
| Khong co giam gia      |
| [+ Ap dung giam gia]   |
+------------------------+
```

**Panel 3: Lich su hoat dong (Timeline)**
```
+------------------------+
| LICH SU                |
| 09:15 Da thanh toan    |
|   Thu ngan: Nguyen Thi B|
| 09:10 Da xac nhan      |
|   Thu ngan: Nguyen Thi B|
| 09:05 Tao phieu thu    |
|   He thong (auto)      |
+------------------------+
```

**Panel 4: Hanh dong**
```
+------------------------+
| [Dieu chinh vien phi]  |
| [Huy phieu thu]        |
| [Xuat hoa don DT]      |
| [In PDF]               |
+------------------------+
```
- Hanh dong hien thi/an tuy theo trang thai phieu thu va quyen cua user
- "Huy phieu thu" chi hien khi trang thai Draft/Confirmed
- "Dieu chinh" chi hien khi Draft/Confirmed

### 5.3 Payment Processing (Modal / Sheet)

**Trigger:** Click nut [THANH TOAN] hoac phim F5

**Layout:** Full-screen sheet tu ben phai (Slide-over panel, 560px width) hoac modal tren mobile

```
+--------------------------------------------------+
| THANH TOAN                                   [X] |
+--------------------------------------------------+
| Phieu thu: INV-20260317-001                      |
| Benh nhan: NGUYEN VAN A                          |
|                                                  |
| +----------------------------------------------+ |
| | SO TIEN CAN THANH TOAN                       | |
| |                                              | |
| |              100.000 VND                     | |
| |          (font 36px, bold, primary)          | |
| +----------------------------------------------+ |
|                                                  |
| PHUONG THUC THANH TOAN:                          |
| +--------+ +--------+ +--------+ +--------+     |
| |[icon]  | |[icon]  | |[icon]  | |[icon]  |     |
| | Tien   | | The    | | QR Pay | | Chuyen |     |
| | mat    | | (POS)  | |        | | khoan  |     |
| +--------+ +--------+ +--------+ +--------+     |
| +--------+ +--------+                            |
| |[icon]  | |[icon]  |   [+ Them PT khac]         |
| | Momo   | | VNPay  |                            |
| +--------+ +--------+                            |
|                                                  |
| --- Tien mat (da chon) ---                       |
| So tien khach dua: [         200.000         ]   |
| Tien thua:                    100.000 VND        |
|                                                  |
| --- Hoac Split Payment ---                       |
| PT 1: Tien mat      [  50.000 ]    [x]          |
| PT 2: Chuyen khoan  [  50.000 ]    [x]          |
| Tong:                100.000 / 100.000 [v]       |
|                                                  |
| +----------------------------------------------+ |
| | [Huy]              [XAC NHAN THANH TOAN F5]  | |
| +----------------------------------------------+ |
+--------------------------------------------------+
```

**Interaction chi tiet:**

1. **Chon phuong thuc:** Click vao 1 trong cac icon button. Button duoc chon co border primary, background primary-50.
2. **Tien mat:**
   - Input "So tien khach dua" tu dong focus
   - Tu dong tinh tien thua realtime khi nhap
   - Quick amount buttons: [Tra dung] [100K] [200K] [500K] [1M] — click de fill nhanh
   - Validate: so tien khach dua >= so tien can tra
3. **The (POS):**
   - Hien thi huong dan: "Vui long quet the tren may POS"
   - Input: Ma giao dich POS (nhap thu cong)
   - Loai the: ATM/Visa/MasterCard/JCB (radio buttons)
4. **QR Pay (VietQR):**
   - Hien thi QR code lon (240x240px) o giua
   - Ben duoi: "Benh nhan quet QR bang app ngan hang"
   - Timer countdown: 15:00 (timeout configurable)
   - Trang thai: Dang cho thanh toan... (polling moi 3 giay)
   - Khi nhan IPN thanh cong: tu dong chuyen sang man hinh thanh cong
5. **Chuyen khoan:**
   - Hien thi thong tin tai khoan nhan: Ngan hang, So TK, Ten TK, Noi dung CK
   - Nut "Da nhan chuyen khoan" (xac nhan thu cong)
   - Input: Ma giao dich (reference number)
6. **Momo / VNPay:**
   - Hien thi QR code hoac nut "Mo app" (deep link)
   - Timer countdown + polling giong QR Pay
7. **Split Payment:**
   - Click [+ Them PT khac] de them dong thanh toan moi
   - Moi dong: dropdown phuong thuc + input so tien
   - Thanh progress bar hien thi tong da nhap / tong can tra
   - Validate: tong cac phuong thuc = tong phieu thu (chenh lech <= 1.000 VND do lam tron)

**Sau khi thanh toan thanh cong:**

```
+--------------------------------------------------+
|                                                  |
|              [icon check circle green]            |
|           THANH TOAN THANH CONG                  |
|                                                  |
|   So tien: 100.000 VND                          |
|   Phuong thuc: Tien mat                         |
|   Ma giao dich: TXN-20260317-001                |
|   Thoi gian: 17/03/2026 09:15:23                |
|                                                  |
|   [In bien lai F8]    [Quay lai danh sach]       |
|                                                  |
+--------------------------------------------------+
```

- Tu dong in bien lai neu cau hinh auto-print = true
- Sau 3 giay tu dong quay ve man hinh Cashier Workspace

### 5.4 BHXH Claim Management

**URL:** `/billing/claims`

**Layout:** Tab-based interface voi 3 tab chinh

#### Tab 1: Tao Claim

```
+------------------------------------------------------------------+
| TAO HO SO CLAIM BHXH                                            |
+------------------------------------------------------------------+
| Ky claim: [Thang 3/2026 v]    Trang thai: Nhap                  |
+------------------------------------------------------------------+
| THONG KE NHANH:                                                  |
| Tong phieu thu BHYT trong ky: 1.245                              |
| Tong gia tri de nghi: 1.850.000.000 VND                         |
| So phieu loi du lieu: 23 (1.8%)                                  |
+------------------------------------------------------------------+
| [Tab: Danh sach phieu] [Tab: Loi can sua] [Tab: Tong hop]       |
|                                                                  |
| DANH SACH PHIEU THU BHYT:                                       |
| +-------+--------+-----------+----------+----------+-----------+ |
| | Chon  | Ma PT  | Benh nhan | So BHYT  | ICD-10   | De nghi   | |
| +-------+--------+-----------+----------+----------+-----------+ |
| | [v]   | INV-01 | Nguyen A  | DN401... | J06.9    | 500.000   | |
| | [v]   | INV-02 | Tran B    | HN201... | I10      | 1.200.000 | |
| | [!]   | INV-03 | Le C      | (thieu)  | K29.0    | 800.000   | |
| +-------+--------+-----------+----------+----------+-----------+ |
|                                                                  |
| [Kiem tra du lieu]  [Luu nhap]  [GUI CLAIM LEN BHXH]            |
+------------------------------------------------------------------+
```

**Chi tiet thiet ke:**
- Checkbox chon phieu thu de dua vao claim (mac dinh chon tat ca hop le)
- Dong co loi (thieu du lieu, sai ma): highlight do, icon [!], khong cho chon
- Tab "Loi can sua": danh sach cac phieu thu bi loi, chi tiet loi tung truong, link den phieu thu de sua
- Nut "Kiem tra du lieu": chay validation toan bo, hien thi ket qua (so hop le, so loi, chi tiet loi)
- Nut "GUI CLAIM": disable neu con phieu loi duoc chon. Hien thi confirmation dialog truoc khi gui.

**Validation Errors Panel:**
```
+------------------------------------------------------------------+
| LOI DU LIEU (23 phieu)                                [Xuat Excel]|
+------------------------------------------------------------------+
| INV-20260317-003 — Le Van C                                      |
|   [!] Thieu so the BHYT — Vui long bo sung tai module Benh nhan  |
|   [!] Ma ICD-10 khong hop le: "J999" — Kiem tra chan doan        |
|   [Sua] [Bo qua]                                                 |
+------------------------------------------------------------------+
| INV-20260317-015 — Pham Thi D                                    |
|   [!] The BHYT het han ngay 01/03/2026 — Truoc ngay kham        |
|   [Sua] [Bo qua]                                                 |
+------------------------------------------------------------------+
```

#### Tab 2: Theo doi Claim

```
+------------------------------------------------------------------+
| THEO DOI CLAIM BHXH                                              |
+------------------------------------------------------------------+
| Loc: [Ky v] [Trang thai v] [Tim kiem ma claim...]               |
+------------------------------------------------------------------+
| Ma claim    | Ky       | Tong PT | Gia tri      | TT       | Ngay gui   |
|-------------|----------|---------|--------------|----------|------------|
| CLM-2026-02 | T02/2026 | 1.180   | 1.720.000.000| Da duyet | 10/03/2026 |
| CLM-2026-01 | T01/2026 | 1.050   | 1.580.000.000| 1 phan   | 10/02/2026 |
| CLM-2025-12 | T12/2025 | 980     | 1.450.000.000| Tu choi  | 10/01/2026 |
+------------------------------------------------------------------+
```

- Trang thai hien thi bang badge mau (theo claim status tokens)
- Click vao dong -> expand chi tiet claim:
  - Tong gui vs Tong duyet vs Tong tu choi
  - Danh sach phieu thu bi tu choi: ma PT, benh nhan, dich vu, ly do tu choi (text do)
  - Nut [Khieu nai] cho claim bi tu choi

#### Tab 3: Dashboard Claim

```
+------------------------------------------------------------------+
| KPI CARDS:                                                       |
| [Tong gui: 15.2 ty] [Da duyet: 12.8 ty] [Tu choi: 1.5 ty]     |
| [Dang giam dinh: 0.9 ty] [Ty le duyet: 84.2%]                  |
+------------------------------------------------------------------+
| CHART: Xu huong claim 12 thang gan nhat (bar chart stacked)     |
|   Xanh: Duyet | Do: Tu choi | Vang: Dang xu ly                 |
+------------------------------------------------------------------+
| TABLE: Top 10 ly do tu choi phoi bien nhat                      |
| 1. Thieu ma ICD-10 (125 phieu)                                  |
| 2. The BHYT het han (98 phieu)                                   |
| 3. Dich vu ngoai danh muc (67 phieu)                            |
+------------------------------------------------------------------+
```

### 5.5 Insurance Coverage Check & Co-payment Calculator

**Vi tri:** Component embed trong Invoice Builder khi benh nhan co BHYT

```
+------------------------------------------------------------------+
| TINH DONG CHI TRA BHYT                                     [?]  |
+------------------------------------------------------------------+
| The BHYT: DN4012345678901       Trang thai: Con han [v]          |
| Muc huong: 80%                  Tuyen: Dung tuyen               |
| Doi tuong: Binh thuong          Noi DKKCB: BV Da khoa DN        |
+------------------------------------------------------------------+
| Phan BHYT chi tra:                                               |
| +----------+---------+--------+-------+---------+---------+     |
| | Dich vu  | Gia DV  | Gia BH | TL BH | BHYT tra| BN tra |     |
| +----------+---------+--------+-------+---------+---------+     |
| | Kham noi | 150.000 |150.000 | 80%   | 120.000 | 30.000 |     |
| | XN CTM   | 80.000  | 80.000 | 80%   | 64.000  | 16.000 |     |
| | X-quang  | 200.000 |180.000 | 80%   | 144.000 | 56.000 |     |
| |  (vuot tran: 20.000 BN tra them)                        |     |
| +----------+---------+--------+-------+---------+---------+     |
| TONG: BHYT tra 328.000 | BN tra 102.000 | Vuot tran: 20.000    |
+------------------------------------------------------------------+
| [?] Cot "Gia BH" la gia tran BHYT. Chenh lech giua Gia DV va   |
|     Gia BH benh nhan tu tra them.                               |
+------------------------------------------------------------------+
```

**Logic hien thi:**
- Khi gia dich vu > gia tran BHYT: hien thi dong ghi chu "(vuot tran: X BN tra them)" mau cam
- Cot "TL BH" (ty le BHYT): hien thi %, mau xanh la neu 80-100%, vang neu 40-60%, cam neu 0-20%
- Tooltip [?] giai thich cach tinh dong chi tra cho benh nhan de hieu
- Tu dong cap nhat khi them/bot dich vu tren phieu thu

### 5.6 Price List / Fee Schedule Management

**URL:** `/billing/price-lists`

**Layout:** Master-detail

**Man hinh danh sach bang gia:**

```
+------------------------------------------------------------------+
| QUAN LY BANG GIA                           [+ Tao bang gia moi]  |
+------------------------------------------------------------------+
| Loc: [Doi tuong v] [Trang thai v] [Tim kiem...]                 |
+------------------------------------------------------------------+
| Ten bang gia         | Doi tuong      | Hieu luc      | TT      |
|----------------------|----------------|---------------|---------|
| Bang gia BHYT 2026   | BHYT           | 01/01 - 31/12 | Active  |
| Bang gia Dich vu 2026| Dich vu (tu tra)| 01/01 - 31/12| Active  |
| Bang gia VIP         | VIP            | 01/01 - 31/12 | Active  |
| Bang gia Quoc te     | Quoc te        | 01/01 - 31/12 | Active  |
| Bang gia DV 2025     | Dich vu        | 01/01 - 31/12 | Expired |
+------------------------------------------------------------------+
```

- Badge "Active" xanh la, "Expired" xam, "Draft" xam nhat
- Nut [+ Tao bang gia moi]: mo form tao moi hoac sao chep tu bang gia cu

**Man hinh chi tiet bang gia:**

```
+------------------------------------------------------------------+
| < Quay lai   Bang gia Dich vu 2026          [Active]             |
| Doi tuong: Dich vu (tu tra) | Hieu luc: 01/01/2026 - 31/12/2026|
+------------------------------------------------------------------+
| Toolbar: [Tim DV...] [Nhom v] [+ Them DV] [Import Excel] [Export]|
+------------------------------------------------------------------+
| # | Ma DV   | Ten dich vu          | Nhom  | DVT | Don gia     |
|---|---------|----------------------|-------|-----|-------------|
| 1 | KH-001  | Kham noi tong quat   | Kham  | Lan | 150.000     |
| 2 | KH-002  | Kham ngoai tong quat | Kham  | Lan | 150.000     |
| 3 | XN-001  | Cong thuc mau        | XN    | Lan | 80.000      |
| 4 | XN-002  | Glucose mau          | XN    | Lan | 50.000      |
+------------------------------------------------------------------+
| Hien thi 1-20 / 450 dich vu       [<] [1] [2] [3] ... [23] [>] |
+------------------------------------------------------------------+
```

- Don gia co the inline edit (click vao o -> input -> Enter de luu)
- Highlight dong da thay doi (chua luu): bg vang nhat
- Nut [Import Excel]: mo dialog upload file, preview truoc khi import
- Nut [Export]: tai ve Excel toan bo bang gia

### 5.7 Revenue Dashboard

**URL:** `/billing/dashboard`

**Layout:** Grid responsive — 12 columns

**Row 1: KPI Cards (4 cards, moi card 3 cols)**

```
+-------------+  +-------------+  +-------------+  +-------------+
| DT hom nay  |  | DT thang nay|  | So PT h.nay |  | DT TB/ngay  |
| 125.000.000 |  | 3.200.000.000| | 245         |  | 106.000.000 |
| +12% vs h.qua| | +8% vs T02  | | +15 vs h.qua|  | (T03/2026)  |
+-------------+  +-------------+  +-------------+  +-------------+
```

- Card co shadow nhe, border radius 8px
- So tien: font 24px bold
- Phan tram tang/giam: xanh la (tang), do (giam), mui ten len/xuong
- Click vao card -> drill down chi tiet

**Row 2: Charts (2 charts, moi chart 6 cols)**

```
+----------------------------+  +----------------------------+
| DOANH THU 30 NGAY          |  | PHAN BO THEO NHOM DV      |
| [Line chart]                |  | [Donut chart]              |
| X: ngay, Y: trieu VND      |  | Kham 25% | XN 20%         |
| 2 lines: DT vs Ky truoc    |  | CDHA 18% | Thuoc 22%      |
|                             |  | TT 10% | Giuong 5%        |
+----------------------------+  +----------------------------+
```

**Row 3: Charts (2 charts, moi chart 6 cols)**

```
+----------------------------+  +----------------------------+
| DOANH THU THEO KHOA        |  | BHYT vs DICH VU vs VIP     |
| [Horizontal bar chart]      |  | [Stacked bar chart]        |
| Khoa Noi: 850M              |  | T01: 60% BH | 35% DV| 5%  |
| Khoa Ngoai: 720M            |  | T02: 62% BH | 33% DV| 5%  |
| Khoa San: 450M              |  | T03: 58% BH | 37% DV| 5%  |
+----------------------------+  +----------------------------+
```

**Row 4: Tables (2 tables, moi table 6 cols)**

```
+----------------------------+  +----------------------------+
| TOP 10 DICH VU DT CAO NHAT |  | TOP 10 BAC SI DT CAO NHAT |
| 1. Sieu am bung 320M       |  | 1. BS Tran Van B  450M    |
| 2. Kham noi 280M            |  | 2. BS Le Thi C    380M    |
| 3. MRI 250M                 |  | 3. BS Pham Van D  350M    |
+----------------------------+  +----------------------------+
```

**Filter bar (top of dashboard):**
```
[Khoang thoi gian: Thang nay v] [Khoa: Tat ca v] [Doi tuong: Tat ca v] [PT TT: Tat ca v]
```

### 5.8 Refund Processing

**URL:** `/billing/refunds/new?invoice=[id]`

**Layout:** Form voi 2 buoc (stepper)

**Buoc 1: Chon dich vu hoan tra**

```
+------------------------------------------------------------------+
| TAO PHIEU HOAN TRA                                              |
| Buoc 1/2: Chon dich vu hoan tra                                 |
+------------------------------------------------------------------+
| Phieu thu goc: INV-20260317-001 | Da TT: 100.000 VND            |
| Benh nhan: NGUYEN VAN A                                          |
+------------------------------------------------------------------+
| Chon dich vu can hoan tra:                                       |
| +-----+-----------------------+--------+----------+----------+   |
| | [v] | Kham noi tong quat    | 30.000 | [30.000] | Ly do... |   |
| | [ ] | XN Cong thuc mau      | 16.000 |          |          |   |
| | [v] | X-quang nguc thang    | 56.000 | [56.000] | Ly do... |   |
| +-----+-----------------------+--------+----------+----------+   |
|                                                                  |
| Tong hoan tra: 86.000 VND                                       |
|                                                                  |
| [Huy]                                        [Tiep tuc ->]      |
+------------------------------------------------------------------+
```

- Checkbox chon tung dich vu
- Input so tien hoan tra: mac dinh = so tien BN da tra, co the giam (hoan 1 phan)
- Bat buoc nhap ly do hoan tra cho moi dong
- Validate: so tien hoan tra <= so tien da tra

**Buoc 2: Xac nhan va phuong thuc hoan tra**

```
+------------------------------------------------------------------+
| TAO PHIEU HOAN TRA                                              |
| Buoc 2/2: Xac nhan hoan tra                                     |
+------------------------------------------------------------------+
| Dich vu hoan tra:                                                |
| - Kham noi tong quat: 30.000 — "Benh nhan khong kham"          |
| - X-quang nguc thang: 56.000 — "Huy chi dinh"                  |
|                                                                  |
| TONG HOAN TRA: 86.000 VND                                       |
|                                                                  |
| Phuong thuc hoan tra:                                            |
| (*) Tien mat tai quay                                            |
| ( ) Chuyen khoan ngan hang                                      |
| ( ) Hoan ve phuong thuc goc (Tien mat)                          |
|                                                                  |
| Ghi chu chung: [                                            ]    |
|                                                                  |
| [<- Quay lai]                      [GUI YEU CAU HOAN TRA]       |
+------------------------------------------------------------------+
| Luu y: Phieu hoan tra can duoc TP Tai chinh phe duyet           |
| truoc khi thuc hien.                                             |
+------------------------------------------------------------------+
```

### 5.9 Deposit Management (Tam ung noi tru)

**URL:** `/billing/deposits`

**Vi tri bo sung:** Component trong Cashier Workspace khi benh nhan noi tru (IPD)

```
+------------------------------------------------------------------+
| TAM UNG NOI TRU — NGUYEN VAN A (BN-0001)                        |
+------------------------------------------------------------------+
| Dot dieu tri: 15/03/2026 - (dang dieu tri)                      |
| Khoa: Noi Tim mach | Giuong: G.305                              |
+------------------------------------------------------------------+
| Chi phi du kien:           5.000.000 VND                         |
| Da tam ung:                3.000.000 VND                         |
| Chi phi phat sinh:         2.800.000 VND                         |
| So du tam ung:               200.000 VND  [!]                   |
+------------------------------------------------------------------+
| CANH BAO: So du tam ung con 7% (< 20%)                          |
| Vui long yeu cau benh nhan/nguoi nha tam ung them.               |
+------------------------------------------------------------------+
| LICH SU TAM UNG:                                                 |
| 15/03/2026 09:00  Tam ung lan 1: 2.000.000 (Tien mat)          |
| 16/03/2026 14:30  Tam ung lan 2: 1.000.000 (Chuyen khoan)      |
+------------------------------------------------------------------+
| [+ TAM UNG THEM]                                                 |
+------------------------------------------------------------------+
```

- Canh bao mau cam/do khi so du tam ung gan het (< 20% hoac < 10%)
- Progress bar truc quan: xanh (du) -> vang (< 20%) -> do (< 10%)
- Nut [+ Tam ung them] mo dialog thanh toan giong 5.3 nhung cho tam ung

### 5.10 Outstanding Balance / Debt Management

**URL:** `/billing/outstanding`

```
+------------------------------------------------------------------+
| CONG NO BENH NHAN                              [Xuat Excel]     |
+------------------------------------------------------------------+
| TONG CONG NO: 45.800.000 VND                                    |
| 0-30 ngay: 25.000.000 | 31-60: 12.000.000 | 61-90: 5.800.000  |
| > 90 ngay: 3.000.000 [!]                                        |
+------------------------------------------------------------------+
| Loc: [Thoi gian no v] [Khoa v] [Loai no v] [Tim BN...]         |
+------------------------------------------------------------------+
| Ma BN   | Ten BN        | So tien no | Ngay phat sinh | Tuoi no |
|---------|---------------|------------|-----------------|---------|
| BN-045  | Tran Van E    | 8.500.000  | 01/03/2026      | 16 ngay |
| BN-102  | Le Thi F      | 5.200.000  | 15/02/2026      | 30 ngay |
| BN-078  | Pham Van G    | 3.000.000  | 10/12/2025      | 97 ngay |
+------------------------------------------------------------------+
```

- Aging report: phan loai theo do tuoi cong no (0-30, 31-60, 61-90, >90 ngay)
- Dong > 90 ngay: highlight do, icon [!]
- Click vao dong -> xem chi tiet cac phieu thu con no cua benh nhan
- Hanh dong: [Gui nhac no] (SMS/email), [Ghi nhan thanh toan], [Xoa no] (can phe duyet)

### 5.11 Receipt Printing (Preview)

**Trigger:** Click [In bien lai F8] hoac tu dong sau thanh toan

**Layout:** Modal preview 80mm width (mo phong may in nhiet)

```
+----------------------------------+
|        BENH VIEN DA KHOA         |
|          THANH PHO DN            |
|   123 Nguyen Van Linh, DN       |
|   DT: 0236.123.456              |
|   MST: 0401234567               |
|================================== |
|      PHIEU THU VIEN PHI          |
|================================== |
| So: INV-20260317-001             |
| Ngay: 17/03/2026 09:15          |
|---------------------------------- |
| Ho ten: NGUYEN VAN A             |
| Ma BN: BN-0001                   |
| BHYT: DN4012345678901            |
|---------------------------------- |
| Dich vu          SL   Thanh tien |
| Kham noi TQ       1    150.000   |
| XN Cong thuc mau  1     80.000   |
| XN Glucose         1     50.000  |
| X-quang nguc       1    200.000  |
| Paracetamol 500mg 10     20.000  |
|---------------------------------- |
| Tong cong:            500.000    |
| BHYT chi tra:        -400.000    |
| BN phai tra:          100.000    |
|================================== |
| Phuong thuc: Tien mat            |
| Tien khach dua:       200.000    |
| Tien thua:            100.000    |
|================================== |
| Thu ngan: Nguyen Thi B            |
| Ma GD: TXN-20260317-001          |
|                                   |
| [QR Code tra cuu hoa don]        |
|                                   |
|    Cam on quy khach!              |
|   Chuc suc khoe!                  |
+----------------------------------+
```

- Preview dung kich thuoc 80mm (khoang 300px tren man hinh)
- Nut: [In] [Tai PDF] [Gui email] [Dong]
- Ho tro A4 layout khi in hoa don day du (khong phai bien lai nhiet)

### 5.12 Daily Close / Shift Report (Ket ca)

**URL:** `/billing/daily-close`

```
+------------------------------------------------------------------+
| KET CA THU NGAN                                                  |
+------------------------------------------------------------------+
| Thu ngan: Nguyen Thi B                                           |
| Ca: Sang (08:00 - 12:00) | Ngay: 17/03/2026                    |
+------------------------------------------------------------------+
| TONG HOP HE THONG:                                              |
| +-------------------+----------+                                 |
| | Tong phieu thu    | 48       |                                 |
| | Tong tien mat     | 12.500.000|                                |
| | Tong the/POS      | 8.200.000 |                                |
| | Tong QR/vi DT     | 3.800.000 |                                |
| | Tong chuyen khoan | 2.100.000 |                                |
| | TONG CONG         | 26.600.000|                                |
| +-------------------+----------+                                 |
|                                                                  |
| KIEM TIEN MAT THUC TE:                                          |
| Tien dau ca:        [  5.000.000  ]                              |
| Tien cuoi ca:       [ 17.500.000  ]                              |
| => Tien mat thu:      12.500.000                                 |
| He thong:             12.500.000                                 |
| CHENH LECH:                    0  [v Khop]                       |
|                                                                  |
| (Neu chenh lech != 0:)                                           |
| Ly do chenh lech: [____________________________________]         |
| (bat buoc nhap)                                                  |
|                                                                  |
| [Xem chi tiet giao dich]  [In bao cao ca]  [KET CA]             |
+------------------------------------------------------------------+
```

- "CHENH LECH" = 0: hien badge xanh "Khop"
- "CHENH LECH" != 0: hien badge do "Chenh lech", bat buoc nhap ly do
- Nut [Xem chi tiet giao dich]: mo bang danh sach tung giao dich trong ca
- Nut [KET CA]: confirmation dialog "Ban chac chan muon ket ca? Sau khi ket ca, khong the tao/sua phieu thu trong ca nay."
- Sau khi ket ca: in bao cao tu dong (neu cau hinh)

---

## 6. Component Specifications

### 6.1 InvoiceBuilder

**Mo ta:** Component chinh de tao va hien thi phieu thu vien phi. Tong hop charge items, tinh toan BHYT, giam gia, thue, va hien thi tong hop.

**Props (TypeScript):**
```typescript
interface InvoiceBuilderProps {
  encounterId: string;
  patientId: string;
  mode: 'create' | 'view' | 'edit';
  onPayment?: () => void;
  onCancel?: () => void;
}
```

**States:**
| State | Visual | Behavior |
|-------|--------|----------|
| Loading | Skeleton rows (5 dong) | Dang tai charge items tu cac module |
| Empty | Empty state: "Chua co dich vu nao duoc chi dinh" | Hien icon + text |
| Default | Bang line items day du | Hien thi cac charge items |
| Editing | Inline edit enabled (Draft only) | Cho phep sua SL, gia |
| Error | Border do quanh field loi | Validation error |
| Calculating | Spinner nho ben canh tong tien | Dang tinh lai BHYT/thue |

**Responsive:**
- Desktop (>= 1280px): Bang day du cot
- Tablet (768-1279px): An cot "Nguon", gop cot BHYT/BN tra
- Mobile (< 768px): Card layout thay vi bang

### 6.2 PaymentMethodSelector

**Mo ta:** Grid cac phuong thuc thanh toan, ho tro chon 1 hoac nhieu (split payment).

**Props:**
```typescript
interface PaymentMethodSelectorProps {
  availableMethods: PaymentMethod[];
  selectedMethods: SelectedPayment[];
  totalAmount: number;
  onSelect: (method: PaymentMethod) => void;
  onAmountChange: (method: PaymentMethod, amount: number) => void;
  splitMode?: boolean;
}
```

**States:**
| State | Visual | Behavior |
|-------|--------|----------|
| Default | Grid 4 cols, tung PT la card voi icon + ten | Click de chon |
| Selected | Card co border primary, bg primary-50 | Da chon PT |
| Disabled | Card xam, opacity 0.5 | PT khong kha dung (chua cau hinh) |
| Split mode | Nhieu card selected, moi card co input so tien | Chia tien |
| Error | Border do o card/input | Tong != so tien can tra |

**Icon cho tung phuong thuc:**
- Tien mat: icon Banknote (lucide)
- The: icon CreditCard (lucide)
- QR Pay: icon QrCode (lucide)
- Momo: logo Momo (custom SVG)
- VNPay: logo VNPay (custom SVG)
- ZaloPay: logo ZaloPay (custom SVG)
- Chuyen khoan: icon Building2 (lucide)
- Cong no: icon FileText (lucide)

### 6.3 BHXHClaimCard

**Mo ta:** Card hien thi thong tin 1 claim BHXH, dung trong danh sach theo doi.

**Props:**
```typescript
interface BHXHClaimCardProps {
  claim: InsuranceClaim;
  onClick?: () => void;
  onSubmit?: () => void;
  onAppeal?: () => void;
}
```

**Layout:**
```
+--------------------------------------------------+
| CLM-2026-03       [Da gui]         15/03/2026    |
| Ky: Thang 03/2026                                |
|--------------------------------------------------|
| Tong phieu thu: 1.245   | Gia tri: 1.850.000.000 |
| Da duyet: --             | Tu choi: --            |
|--------------------------------------------------|
| [Xem chi tiet]          [Gui BHXH] (neu Draft)   |
+--------------------------------------------------+
```

**States:**
| State | Badge color | Actions |
|-------|-------------|---------|
| Draft | Xam | [Sua] [Gui] [Xoa] |
| Submitted | Xanh duong | [Xem] |
| Under Review | Vang | [Xem] |
| Approved | Xanh la | [Xem] [In bieu mau] |
| Partially Approved | Cam | [Xem] [Khieu nai] |
| Rejected | Do | [Xem] [Khieu nai] |
| Appealed | Tim | [Xem] |

### 6.4 CoverageCalculator

**Mo ta:** Component tinh toan dong chi tra BHYT tu dong. Embed trong InvoiceBuilder.

**Props:**
```typescript
interface CoverageCalculatorProps {
  patientId: string;
  insuranceInfo: InsuranceInfo;
  lineItems: InvoiceLineItem[];
  onCalculated: (result: CoverageResult) => void;
}
```

**States:**
| State | Visual | Behavior |
|-------|--------|----------|
| Loading | Skeleton + "Dang kiem tra BHYT..." | Goi API tra cuu BHXH |
| Valid | Bang tinh dong chi tra day du | Hien thi ket qua |
| Invalid card | Banner do "The BHYT het han" | Khong tinh BHYT |
| Not covered | Dong highlight vang "Khong thuoc DM BHYT" | BN tu tra 100% |
| Error | Banner do "Khong the ket noi BHXH" | Cho phep nhap thu cong |
| Over ceiling | Dong cam "Vuot tran BHYT" | Hien thi phan vuot tran |

### 6.5 PriceListEditor

**Mo ta:** Component quan ly chi tiet bang gia, ho tro inline edit, import/export.

**Props:**
```typescript
interface PriceListEditorProps {
  priceListId: string;
  readOnly?: boolean;
  onSave?: (changes: PriceChange[]) => void;
}
```

**States:**
| State | Visual | Behavior |
|-------|--------|----------|
| Default | Bang danh sach DV + don gia | View only |
| Editing | Cell don gia co border, input active | Inline edit |
| Changed | Dong co bg vang nhat, indicator "Da thay doi" | Chua luu |
| Saving | Button luu co spinner | Dang luu |
| Saved | Toast "Da luu thanh cong" | Luu xong |
| Import preview | Modal hien thi du lieu tu file, highlight thay doi | Review truoc import |

### 6.6 RevenueChart

**Mo ta:** Component bieu do doanh thu, ho tro nhieu kieu chart va tu dong cap nhat.

**Props:**
```typescript
interface RevenueChartProps {
  type: 'line' | 'bar' | 'pie' | 'donut' | 'stacked-bar';
  data: ChartData;
  period: 'day' | 'week' | 'month' | 'quarter' | 'year';
  comparison?: boolean; // So sanh ky truoc
  onDrillDown?: (segment: string) => void;
}
```

**Library:** Recharts (React charting library, tuong thich voi shadcn/ui)

**States:**
| State | Visual | Behavior |
|-------|--------|----------|
| Loading | Skeleton chart | Dang tai du lieu |
| Default | Chart hien thi day du | Hover tooltip |
| Empty | "Chua co du lieu cho khoang thoi gian nay" | Empty state |
| Error | "Khong the tai du lieu. Thu lai." | Retry button |
| Drill down | Chart zoom vao segment | Click de drill down |

### 6.7 ReceiptPreview

**Mo ta:** Component xem truoc phieu thu / bien lai truoc khi in.

**Props:**
```typescript
interface ReceiptPreviewProps {
  invoiceId: string;
  format: 'thermal-80mm' | 'a4' | 'a5';
  onPrint: () => void;
  onExportPdf: () => void;
  onSendEmail: (email: string) => void;
}
```

**States:**
| State | Visual | Behavior |
|-------|--------|----------|
| Loading | Skeleton preview | Dang tao preview |
| Ready | Preview hien thi day du | Co the in |
| Printing | Spinner + "Dang in..." | Gui lenh in |
| Printed | Badge "Da in" + timestamp | Da in xong |
| Error | "Khong the ket noi may in" | Retry / Tai PDF |

---

## 7. Interaction Patterns

### 7.1 Billing Workflow chinh (Kham -> Tinh phi -> Thanh toan -> Hoa don)

```
[BN den kham] --> [Bac si kham, chi dinh DV] --> [Cac module tao charge items]
                                                          |
                                                          v
[Encounter completed] --> [He thong tu dong tao Invoice (Draft)]
                                                          |
                                                          v
[Thu ngan xem Invoice] --> [Xac nhan (Confirmed)] --> [Thanh toan]
                                |                          |
                                v                          v
                         [Dieu chinh neu sai]      [Chon PT thanh toan]
                                                          |
                                                          v
                                                   [Ghi nhan thanh toan]
                                                          |
                                                          v
                                                   [In bien lai]
                                                          |
                                                          v
                                              [Tu dong xuat HD dien tu]
```

**Key interactions:**
1. Thu ngan KHONG can tao phieu thu thu cong — he thong tu dong tao tu charge items
2. Thu ngan chi can: xem -> xac nhan -> thanh toan -> in
3. Toi da 3 clicks tu khi mo phieu thu den khi thanh toan xong (F5 shortcut = 1 click)

### 7.2 Quick Payment Flow

Cho benh nhan OPD khong BHYT, thanh toan tien mat (truong hop don gian nhat):

1. Thu ngan scan barcode hoac nhap ma BN (1 hanh dong)
2. He thong hien thi phieu thu voi tong tien (tu dong)
3. Thu ngan nhan F5 (1 click) -> Payment modal mo ra, mac dinh Tien mat
4. Nhap so tien khach dua (hoac click [Tra dung])
5. Nhan Enter hoac click [Xac nhan thanh toan]
6. Bien lai tu dong in

**Tong thoi gian:** < 30 giay

### 7.3 Split Payment Flow

1. Thu ngan mo Payment modal (F5)
2. Click PT thu nhat (VD: Tien mat) -> nhap so tien
3. Click [+ Them PT khac] -> chon PT thu hai (VD: Chuyen khoan) -> nhap so tien
4. He thong validate: tong 2 PT = tong phieu thu (progress bar hien thi)
5. Click [Xac nhan thanh toan]
6. He thong ghi nhan 2 giao dich rieng biet

### 7.4 BHYT Patient Flow

1. Thu ngan chon benh nhan co BHYT
2. He thong tu dong: tra cuu BHYT -> tinh dong chi tra -> hien thi bang BHYT
3. Thu ngan xem va xac nhan bang tinh dong chi tra
4. Thu ngan thanh toan phan BN tra (so tien nho hon nhieu)
5. Phan BHYT tu dong ghi nhan de tao claim sau

### 7.5 Invoice Adjustment Flow

1. Thu ngan click [Dieu chinh] tren phieu thu (chi Draft/Confirmed)
2. Modal mo ra: chon hanh dong (Them DV / Xoa DV / Sua SL / Sua gia / Doi doi tuong)
3. Thuc hien dieu chinh + nhap ly do (bat buoc)
4. Neu vuot nguong (> 500.000 VND): gui yeu cau phe duyet cho TP Tai chinh
5. He thong tinh lai tong tien, BHYT, thue

### 7.6 Refund Flow

1. Thu ngan mo phieu thu da thanh toan -> click [Hoan tra]
2. Chon dich vu can hoan tra + nhap so tien + ly do (Buoc 1)
3. Chon phuong thuc hoan tra (Buoc 2)
4. Gui yeu cau -> TP Tai chinh duyet
5. Sau khi duyet: thu ngan thuc hien hoan tra (tra tien mat / goi API refund gateway)
6. In phieu hoan tra cho BN ky

### 7.7 Confirmation Dialogs

Cac hanh dong nguy hiem yeu cau confirmation dialog:

| Hanh dong | Dialog type | Noi dung | Yeu cau them |
|-----------|-------------|----------|--------------|
| Huy phieu thu | Destructive (nut do) | "Ban chac chan muon huy phieu thu [ma]? Hanh dong nay khong the hoan tac." | Nhap ly do |
| Xac nhan thanh toan | Primary (nut xanh) | "Xac nhan thanh toan [so tien] cho BN [ten]?" | Khong |
| Gui claim BHXH | Primary | "Gui [so phieu] claim gia tri [so tien] len BHXH?" | Khong |
| Ket ca | Warning (nut vang) | "Ket ca [ca]? Sau khi ket ca, khong the tao/sua phieu thu trong ca nay." | Khong |
| Hoan tra > 1M | Warning | "So tien hoan tra [so tien] can phe duyet. Gui yeu cau?" | Khong |

### 7.8 Error Handling

| Loi | Hien thi | Hanh dong |
|-----|----------|-----------|
| Khong ket noi duoc BHXH | Banner cam "Khong the tra cuu BHYT. Vui long thu lai hoac nhap thu cong." | [Thu lai] [Nhap thu cong] |
| Gateway timeout (QR Pay) | Timer het -> "Het thoi gian thanh toan. Tao don moi?" | [Tao don moi] [Huy] |
| Gateway loi | Toast do "Loi cong thanh toan: [chi tiet]. Vui long thu lai hoac doi PT." | [Thu lai] [Doi PT] |
| In loi | Toast cam "Khong the ket noi may in. Kiem tra may in va thu lai." | [Thu lai] [Tai PDF] |
| So tien khong hop le | Inline error duoi input "So tien phai lon hon 0" | |
| Trung phieu thu | Banner do "Benh nhan da co phieu thu cho encounter nay." | [Xem phieu cu] |

### 7.9 Loading States

| Man hinh / Component | Loading behavior |
|---------------------|-----------------|
| Cashier Workspace | Skeleton: search bar + 5 dong table |
| Invoice Detail | Skeleton: header + 5 line items + summary |
| Payment Modal | Spinner nho khi tao don gateway (< 3 giay) |
| QR Code display | Spinner -> QR code hien thi |
| Dashboard | Skeleton cho moi KPI card va chart |
| Claim list | Skeleton table 5 dong |
| Receipt preview | Skeleton kich thuoc 80mm |

### 7.10 Keyboard Navigation

| Phim | Man hinh | Hanh dong |
|------|----------|-----------|
| F2 | Cashier Workspace | Focus vao Patient Search |
| F5 | Invoice Detail | Mo Payment modal |
| F8 | Invoice Detail (da TT) | In bien lai |
| F9 | Moi man hinh | Mo Ket ca |
| Ctrl+N | Moi man hinh | Tao phieu thu moi |
| Esc | Modal dang mo | Dong modal |
| Tab | Form | Chuyen field tiep theo |
| Enter | Input so tien | Xac nhan |
| Arrow Up/Down | Danh sach phieu thu | Di chuyen giua cac dong |
| Space | Dong dang focus | Chon dong |

---

## 8. BHXH Integration UI

### 8.1 XML 4210 Claim Status Tracking

**Component:** BHXHStatusTracker

Hien thi visual timeline cua quy trinh claim:

```
[Nhap] ---> [Da gui] ---> [Dang giam dinh] ---> [Ket qua]
  (v)         (v)             (o)                  ( )

  v = hoan thanh (xanh la)
  o = dang xu ly (vang, pulsing)
  ( ) = chua den (xam)
```

- Moi buoc hien thi: thoi gian, nguoi thuc hien
- Click vao buoc -> xem chi tiet

### 8.2 Batch Submission UI

```
+------------------------------------------------------------------+
| GUI CLAIM HANG LOAT                                              |
+------------------------------------------------------------------+
| Chon ky: [Thang 03/2026 v]                                      |
| Tong phieu thu BHYT: 1.245                                      |
| Hop le: 1.222 (98.2%)  |  Loi: 23 (1.8%)                       |
+------------------------------------------------------------------+
| Progress bar gui: [================------] 78% (956/1.222)      |
| Thoi gian con lai: ~ 5 phut                                     |
| Trang thai: Dang gui len BHXH...                                |
+------------------------------------------------------------------+
| [Dung lai]                                                       |
+------------------------------------------------------------------+
```

- Progress bar realtime (WebSocket hoac polling)
- Hien thi so phieu da gui / tong so
- Nut [Dung lai] cho phep tam dung (resume sau)
- Sau khi gui xong: hien thi tong ket (thanh cong, loi, thoi gian)

### 8.3 Claim Error Handling

**Phan loai loi theo muc do:**

| Muc do | Icon | Mau | Mo ta | Hanh dong |
|--------|------|-----|-------|-----------|
| Critical | CircleX | Do | Thieu du lieu bat buoc (BHYT, ICD) | Phai sua truoc khi gui |
| Warning | AlertTriangle | Cam | Du lieu co the sai (ma BHXH khong khop) | Nen kiem tra |
| Info | Info | Xanh | Goi y cai thien (them ma phu ICD) | Tuy chon |

**Error list:**
```
+------------------------------------------------------------------+
| LOI CLAIM — 23 phieu thu can xu ly                               |
+------------------------------------------------------------------+
| [Loc: Tat ca v] [Critical: 8] [Warning: 12] [Info: 3]           |
+------------------------------------------------------------------+
| [X] INV-003 — Le Van C                                          |
|     CRITICAL: Thieu so the BHYT                                  |
|     WARNING: Ma ICD "J999" khong nam trong danh muc              |
|     [Sua thong tin BN] [Bo qua]                                  |
+------------------------------------------------------------------+
```

---

## 9. Payment UI — Chi tiet

### 9.1 QR Code Display

```
+----------------------------------+
|         THANH TOAN QR            |
+----------------------------------+
|                                  |
|     +--------------------+       |
|     |                    |       |
|     |    [QR CODE]       |       |
|     |    240 x 240px     |       |
|     |                    |       |
|     +--------------------+       |
|                                  |
|   So tien: 100.000 VND          |
|   Noi dung: INV-20260317-001    |
|                                  |
|   Quet QR bang app ngan hang     |
|   hoac vi dien tu               |
|                                  |
|   Het han sau: 14:32            |
|   [=========-------] (pulsing)   |
|                                  |
|   Trang thai: Dang cho...        |
|   [Huy don] [Tao QR moi]        |
+----------------------------------+
```

- QR code tao tu VietQR standard (ho tro moi ngan hang VN)
- Timer countdown hien thi ro rang, pulsing khi < 2 phut
- Trang thai polling moi 3 giay (WebSocket uu tien, fallback polling)
- Khi thanh toan thanh cong: animation check mark xanh + sound notification

### 9.2 Card Terminal Integration

```
+----------------------------------+
|      THANH TOAN THE              |
+----------------------------------+
|                                  |
|   [icon CreditCard lon]          |
|                                  |
|   Vui long quet the tren         |
|   may POS...                     |
|                                  |
|   So tien: 100.000 VND          |
|                                  |
|   (Sau khi quet the:)            |
|   Loai the: (*) ATM/Napas       |
|             ( ) Visa             |
|             ( ) MasterCard       |
|             ( ) JCB              |
|   Ma GD POS: [____________]     |
|                                  |
|   [Huy]   [Xac nhan da quet]    |
+----------------------------------+
```

- Buoc 1: hien thi huong dan quet the
- Buoc 2: sau khi quet, nhap ma giao dich POS va chon loai the
- Khong luu thong tin the (PCI DSS compliance)

### 9.3 Receipt Printing Flow

```
Thanh toan thanh cong
        |
        v
  Auto-print ON? --Yes--> Gui lenh in may nhiet --> [In xong]
        |
       No
        |
        v
  Hien thi nut [In F8]
        |
        v
  Click In --> Preview --> [In] [PDF] [Email]
        |                    |
        v                    v
  Chon may in         Gui email cho BN
  (browser dialog)    (nhap email)
```

- Cau hinh auto-print tai Settings (bat/tat cho tung may tram)
- Ho tro nhieu may in: may nhiet 80mm (bien lai), may A4 (hoa don)
- PDF export: luu vao he thong, co the tai lai bat ky luc nao

---

## 10. Responsive & Accessibility

### 10.1 Responsive Strategy

#### Desktop (>= 1280px) — PRIMARY cho Thu ngan

- Full Cashier Workspace layout voi sidebar + main + panels
- Keyboard shortcuts hoat dong day du
- Multi-column tables voi tat ca cot
- Side-by-side panels (invoice detail 70/30)

#### Tablet (768px - 1279px) — Cho TP Tai chinh (rounding, hop)

- Sidebar collapse thanh hamburger menu
- Invoice detail: single column, panels stack xuong duoi
- Dashboard: KPI cards 2x2, charts full width
- Touch targets >= 44px
- Swipe left tren dong table -> hien thi actions

#### Mobile (< 768px) — Cho Patient Portal (xem hoa don)

- Single column layout
- Card-based thay vi table
- Bottom navigation bar thay vi sidebar
- Invoice line items: card layout
- Payment: full screen modal
- QR code: full screen de de quet

### 10.2 WCAG 2.1 AA Compliance

#### Color Contrast

| Element | Foreground | Background | Ratio | Pass? |
|---------|-----------|-----------|-------|-------|
| Body text | #475569 | #FFFFFF | 7.1:1 | AA, AAA |
| So tien (table) | #1E293B | #FFFFFF | 15.4:1 | AA, AAA |
| Badge Paid | #166534 | #F0FDF4 | 7.5:1 | AA, AAA |
| Badge Cancelled | #991B1B | #FEF2F2 | 7.8:1 | AA, AAA |
| BHYT tra (xanh) | #166534 | #FFFFFF | 7.5:1 | AA, AAA |
| BN tra (do) | #991B1B | #FFFFFF | 9.5:1 | AA, AAA |
| Placeholder text | #94A3B8 | #FFFFFF | 3.0:1 | Fail — bo sung label |

**Giai phap cho placeholder:** Moi input co visible label phia tren (khong chi dua vao placeholder).

#### Keyboard Navigation

- Tab order logic: Search -> Patient Banner -> Line Items -> Summary -> Actions
- Focus visible: outline 2px primary-500, offset 2px
- Skip links: "Chuyen den noi dung chinh", "Chuyen den thanh toan"
- Esc dong moi modal/dropdown
- Arrow keys navigate trong table va danh sach

#### Screen Reader

- Invoice table: `role="table"`, `aria-label="Chi tiet phieu thu vien phi"`
- Status badges: `aria-label="Trang thai: Da thanh toan"`
- So tien: `aria-label="Benh nhan phai tra: 100.000 dong"`
- QR code: `aria-label="QR code thanh toan, so tien 100.000 dong, het han sau 15 phut"`
- Chart: `aria-label="Bieu do doanh thu 30 ngay gan nhat"` + data table fallback
- Alert banners: `role="alert"` cho canh bao quan trong
- Confirmation dialogs: `role="alertdialog"` voi `aria-describedby`

#### Touch Targets (Tablet/Mobile)

- Nut chinh (Thanh toan, Xac nhan): >= 48px height
- Nut phu (Huy, Quay lai): >= 44px height
- Table row clickable area: >= 44px height
- Checkbox/Radio: >= 44px touch area (co the lon hon visual)
- Khoang cach giua cac target: >= 8px

#### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  /* Tat animation cho QR code pulsing */
  .qr-timer-pulse { animation: none; }
  /* Tat slide transition cho Payment sheet */
  .payment-sheet { transition: none; }
  /* Giu animation cho success checkmark (quan trong cho feedback) */
  /* nhung giam thoi gian */
  .success-check { animation-duration: 0.1s; }
}
```

---

## 11. Vietnamese Localization

### 11.1 So tien VND

| Context | Format | Vi du |
|---------|--------|-------|
| Trong bang (cell) | Khong co ky hieu tien | `1.523.000` |
| Tong tien noi bat | Co hau to VND hoac d | `1.523.000 VND` |
| So am (hoan tra) | Dau `-` truoc, mau do | `-500.000` |
| Lam tron | Den hang 1.000 (lam tron xuong) | `1.523.500 -> 1.523.000` |
| So lon (dashboard) | Rut gon: trieu (M), ty (B) | `1,52 ty` hoac `1.520 M` |
| PDF/In | Day du, co VND | `1.523.000 VND` |

### 11.2 Thuat ngu ke toan Viet Nam

| Tieng Anh | Tieng Viet (hien thi tren UI) | Ghi chu |
|-----------|-------------------------------|---------|
| Invoice | Phieu thu | Khong dung "Hoa don" cho phieu thu noi bo |
| Receipt | Bien lai | In cho benh nhan |
| E-Invoice | Hoa don dien tu | Theo quy dinh thue |
| Payment | Thanh toan | |
| Refund | Hoan tra | |
| Discount | Giam gia | |
| Waiver | Mien giam | Mien phi toan bo |
| Copayment | Dong chi tra | Thuat ngu BHYT |
| Claim | Ho so thanh toan / Claim | Gui BHXH |
| Adjudication | Giam dinh | BHXH kiem tra claim |
| Deposit | Tam ung | Noi tru |
| Outstanding | Cong no | |
| Reconciliation | Doi soat | |
| Daily Close | Ket ca | Thu ngan cuoi ca |
| Revenue | Doanh thu | |
| Price List | Bang gia | |
| Service Catalog | Danh muc dich vu | |
| Charge Item | Muc phi | |
| Tax | Thue GTGT | |
| Settlement | Quyet toan | |

### 11.3 Hoa don dien tu — Dinh dang theo quy dinh VN

- Ten don vi ban hang (benh vien)
- Ma so thue (MST)
- Dia chi
- Ten nguoi mua (benh nhan hoac nguoi dai dien)
- MST nguoi mua (neu co)
- Hinh thuc thanh toan: TM/CK/TM-CK
- Ten dich vu, don vi tinh, so luong, don gia, thanh tien
- Thue suat GTGT, tien thue
- Tong tien thanh toan (bang so va bang chu)
- Chu ky so
- QR code tra cuu

### 11.4 Ngay gio

| Context | Format | Vi du |
|---------|--------|-------|
| Trong bang | DD/MM/YYYY | 17/03/2026 |
| Timestamp chi tiet | DD/MM/YYYY HH:mm | 17/03/2026 09:15 |
| Timestamp day du | DD/MM/YYYY HH:mm:ss | 17/03/2026 09:15:23 |
| Ky claim | Thang MM/YYYY | Thang 03/2026 |
| Date range picker | DD/MM/YYYY - DD/MM/YYYY | 01/03/2026 - 31/03/2026 |

### 11.5 i18n (next-intl)

Tat ca text tren UI duoc quan ly qua next-intl:
- File: `messages/vi/billing.json` va `messages/en/billing.json`
- Key naming: `billing.invoice.status.paid`, `billing.payment.method.cash`
- Placeholder va error message cung dung i18n key
- So tien format: dung `Intl.NumberFormat('vi-VN')` cho VND

---

## 12. Design Tokens Summary — Billing Module

### 12.1 shadcn/ui Component Mapping

| EMR Component | shadcn/ui base | Customization |
|---------------|---------------|---------------|
| InvoiceBuilder | Table + Card | Custom header, sticky footer |
| PaymentMethodSelector | ToggleGroup + Card | Custom icons, split mode |
| BHXHClaimCard | Card | Custom status badges |
| CoverageCalculator | Table + Alert | Custom BHYT calculations |
| PriceListEditor | Table + Input | Inline edit, import dialog |
| RevenueChart | Card + (Recharts) | Recharts integration |
| ReceiptPreview | Dialog + (custom print) | Print layout |
| StatusBadge | Badge | Custom colors per status |
| AmountDisplay | (custom) | VND formatting, color coding |
| ConfirmDialog | AlertDialog | Destructive variant |
| PaymentSheet | Sheet | Slide-over panel |
| SearchCombobox | Command (cmdk) | Patient search + barcode |

### 12.2 Tailwind CSS Classes cho Billing

```css
/* Invoice Status Badges */
.badge-draft { @apply bg-slate-100 text-slate-600 border-slate-200; }
.badge-confirmed { @apply bg-blue-50 text-blue-700 border-blue-200; }
.badge-paid { @apply bg-green-50 text-green-700 border-green-200; }
.badge-partially-paid { @apply bg-yellow-50 text-yellow-700 border-yellow-200; }
.badge-cancelled { @apply bg-red-50 text-red-700 border-red-200; }
.badge-refunded { @apply bg-purple-50 text-purple-700 border-purple-200; }

/* Amount Display */
.amount-positive { @apply text-green-700 font-mono font-semibold; }
.amount-negative { @apply text-red-700 font-mono font-semibold; }
.amount-zero { @apply text-slate-500 font-mono; }
.amount-large { @apply text-2xl font-bold text-slate-900 font-mono; }

/* Payment Method Cards */
.payment-card { @apply p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md; }
.payment-card-selected { @apply border-primary-500 bg-primary-50 shadow-sm; }
.payment-card-disabled { @apply opacity-50 cursor-not-allowed; }

/* Sticky Summary Panel */
.summary-sticky {
  @apply sticky bottom-0 bg-white border-t shadow-lg p-4 z-10;
}
```

### 12.3 Zod Validation Schemas (cho React Hook Form)

```typescript
// Invoice Payment Schema
const paymentSchema = z.object({
  invoiceId: z.string().uuid(),
  methods: z.array(z.object({
    method: z.enum(['CASH', 'ATM_CARD', 'CREDIT_CARD', 'QR_PAY', 'MOMO', 'ZALO_PAY', 'VNPAY', 'BANK_TRANSFER', 'CREDIT']),
    amount: z.number().positive('So tien phai lon hon 0'),
    cashReceived: z.number().optional(),
    gatewayTransactionId: z.string().optional(),
    referenceNumber: z.string().optional(),
  })).min(1, 'Chon it nhat 1 phuong thuc thanh toan'),
}).refine(
  (data) => {
    // Validate tong so tien cac PT = tong phieu thu
    // (logic o component level vi can invoiceTotal)
    return true;
  }
);

// Refund Schema
const refundSchema = z.object({
  invoiceId: z.string().uuid(),
  items: z.array(z.object({
    invoiceLineItemId: z.string().uuid(),
    amount: z.number().positive('So tien hoan tra phai lon hon 0'),
    reason: z.string().min(10, 'Ly do phai co it nhat 10 ky tu'),
  })).min(1, 'Chon it nhat 1 dich vu de hoan tra'),
  refundMethod: z.enum(['CASH', 'BANK_TRANSFER', 'ORIGINAL_METHOD']),
  notes: z.string().optional(),
});

// Discount Schema
const discountSchema = z.object({
  invoiceId: z.string().uuid(),
  type: z.enum(['PERCENTAGE', 'FIXED', 'WAIVE']),
  value: z.number().positive(),
  scope: z.enum(['INVOICE', 'SERVICE_GROUP', 'LINE_ITEM']),
  targetId: z.string().optional(), // line item id neu scope = LINE_ITEM
  reason: z.string().min(5, 'Nhap ly do giam gia'),
  beneficiaryType: z.enum([
    'STAFF', 'STAFF_FAMILY', 'POOR', 'NEAR_POOR',
    'POLICY_BENEFICIARY', 'ELDERLY', 'CHILD_UNDER_6', 'VIP'
  ]),
});

// Daily Close Schema
const dailyCloseSchema = z.object({
  shift: z.enum(['MORNING', 'AFTERNOON', 'NIGHT', 'FULL_DAY']),
  actualCash: z.number().min(0, 'So tien khong the am'),
  startingCash: z.number().min(0),
  differenceReason: z.string().optional(),
}).refine(
  (data) => {
    // Neu chenh lech != 0, bat buoc nhap ly do
    // (logic o component level vi can systemCash)
    return true;
  }
);
```

---

## 13. Usability Testing Plan

### 13.1 Test Scenarios — MVP

| # | Scenario | Persona | Task | Success Criteria | Target Time |
|---|----------|---------|------|-----------------|-------------|
| 1 | Thanh toan OPD tien mat | Thu ngan | Tim BN -> xem phieu thu -> thanh toan tien mat -> in bien lai | Hoan thanh khong loi | < 60 giay |
| 2 | Thanh toan BN BHYT | Thu ngan | Tim BN BHYT -> xem dong chi tra -> thanh toan phan BN tra | Dong chi tra dung | < 90 giay |
| 3 | Split payment | Thu ngan | Thanh toan 1 phieu bang 2 PT (tien mat + chuyen khoan) | Tong dung, ghi nhan 2 GD | < 120 giay |
| 4 | Hoan tra dich vu | Thu ngan | Mo PT da TT -> tao hoan tra 1 DV -> gui phe duyet | Phieu hoan tra dung | < 120 giay |
| 5 | Ket ca | Thu ngan | Ket ca sang -> nhap tien thuc kiem -> bao cao | Chenh lech hien dung | < 180 giay |
| 6 | Dieu chinh phieu thu | Thu ngan | Mo PT Draft -> sua so luong 1 DV -> luu | Tong tien cap nhat | < 60 giay |
| 7 | Tim phieu thu | Thu ngan | Tim PT theo ma BN + loc theo ngay | Tim duoc PT dung | < 30 giay |
| 8 | Xem bang gia | TP Tai chinh | Mo bang gia DV -> tim DV -> xem gia | Tim duoc gia dung | < 30 giay |

### 13.2 Test Scenarios — Post-MVP

| # | Scenario | Persona | Task | Success Criteria | Target Time |
|---|----------|---------|------|-----------------|-------------|
| 9 | Thanh toan QR | Thu ngan | Tao QR -> BN quet -> xac nhan | Tu dong cap nhat TT | < 120 giay |
| 10 | Tao claim BHXH | NV BHYT | Chon ky -> kiem tra -> gui claim | Gui thanh cong | < 300 giay |
| 11 | Xem dashboard DT | TP Tai chinh | Mo dashboard -> loc thang -> doc KPI | Hieu dung KPI | < 30 giay |
| 12 | Doi soat ket ca | Ke toan | Xem ket ca cac thu ngan -> xac nhan | Xac nhan dung | < 120 giay |
| 13 | Xuat hoa don DT | Ke toan | Xuat HD DT cho 1 PT -> gui email BN | HD xuat thanh cong | < 60 giay |

### 13.3 Metrics do luong

| Metric | Muc tieu | Cach do |
|--------|---------|--------|
| SUS Score | >= 78 (Good) | Khao sat SUS 10 cau sau testing |
| Task completion rate | >= 95% | So nguoi hoan thanh / tong |
| Task completion time | Theo target time | Stopwatch |
| Error rate (thanh toan) | < 2% | So loi / tong giao dich |
| Error rate (BHYT) | < 5% | So tinh sai dong chi tra / tong |
| Keyboard shortcut adoption | >= 60% thu ngan dung | Quan sat |
| Alert override rate | < 30% | Log he thong |
| User satisfaction | >= 4/5 | Khao sat Likert scale |

### 13.4 Participants

| Vai tro | So luong | Tieu chi tuyen chon |
|---------|---------|---------------------|
| Thu ngan | 5 nguoi | Co kinh nghiem >= 1 nam, dung EMR khac truoc |
| Thu ngan moi | 2 nguoi | Chua dung EMR, de test learnability |
| NV BHYT | 2 nguoi | Co kinh nghiem xu ly BHYT |
| Ke toan | 2 nguoi | Co kinh nghiem ke toan BV |
| TP Tai chinh | 1 nguoi | Quyen quyet dinh |

---

## 14. Design Decisions Log

| # | Quyet dinh | Ly do | Anh huong |
|---|-----------|-------|-----------|
| D-07.01 | Cashier Workspace la single-page, khong chuyen trang | Giam thoi gian xu ly, thu ngan khong bi mat context | Layout phuc tap hon nhung UX tot hon |
| D-07.02 | Summary Panel sticky bottom | Tong tien va nut Thanh toan luon visible — quan trong nhat | Can z-index management |
| D-07.03 | Payment modal la Sheet (slide-over) thay vi page moi | Giu context phieu thu phia sau, khong mat du lieu | Sheet 560px width |
| D-07.04 | Keyboard shortcuts F2/F5/F8/F9 | Thu ngan can toc do, giam phu thuoc chuot | Can onboarding tooltip |
| D-07.05 | Tu dong tao phieu thu tu charge items | Thu ngan khong can nhap thu cong — giam loi, tang toc | Can event-driven architecture |
| D-07.06 | QR code payment polling 3 giay | Can balance giua realtime va server load | WebSocket uu tien |
| D-07.07 | Confirmation dialog cho moi hanh dong huy/hoan tra | Ngan sai sot — financial safety | Them 1 click nhung an toan hon |
| D-07.08 | JetBrains Mono cho so tien | Do chinh xac cao khi doc so, tranh nham 0 va O | Consistent voi Module 01 |
| D-07.09 | Badge color system cho trang thai | Nhan biet nhanh trang thai bang mau — 5-second rule | Can dam bao color blind accessible |
| D-07.10 | Split payment UI: them dong thay vi form phuc tap | Truc quan, giong them line item — familiar pattern | Can validate tong |

---

> **Ghi chu:** Tai lieu nay duoc tao boi UX-EMR Agent ngay 2026-03-17, dua tren tai lieu BA `07-billing.md`. Moi thay doi design can thong bao cho Frontend team (tag `fe-emr`) va QA team (tag `qa-emr`).
