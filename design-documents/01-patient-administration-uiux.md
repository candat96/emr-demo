# Module 01: Quan ly Benh nhan — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System Foundation

### 1.1 Color Palette

#### Mau chinh (Primary)

```css
/* Brand / Primary — dung cho CTA, navigation active, links */
--color-primary-50: #EFF6FF;
--color-primary-100: #DBEAFE;
--color-primary-200: #BFDBFE;
--color-primary-300: #93C5FD;
--color-primary-400: #60A5FA;
--color-primary-500: #3B82F6;   /* Primary default */
--color-primary-600: #2563EB;   /* Primary hover */
--color-primary-700: #1D4ED8;   /* Primary active */
--color-primary-800: #1E40AF;
--color-primary-900: #1E3A8A;
```

#### Mau nen va text

```css
/* Neutral — dung cho text, border, background */
--color-neutral-0: #FFFFFF;
--color-neutral-50: #F8FAFC;    /* Page background */
--color-neutral-100: #F1F5F9;   /* Card background alt */
--color-neutral-200: #E2E8F0;   /* Border light */
--color-neutral-300: #CBD5E1;   /* Border default */
--color-neutral-400: #94A3B8;   /* Placeholder text */
--color-neutral-500: #64748B;   /* Secondary text */
--color-neutral-600: #475569;   /* Body text */
--color-neutral-700: #334155;   /* Heading text */
--color-neutral-800: #1E293B;   /* Primary text */
--color-neutral-900: #0F172A;   /* Darkest text */
```

#### Mau canh bao lam sang (Clinical Alert Colors)

Phan tang nghiem ngat theo muc do nguy hiem. Day la quy tac patient-safety-critical: moi muc do co mau rieng biet, khong duoc nham lan.

```css
/* Critical / Life-threatening — DO DAM: soc phan ve, di ung de doa tinh mang */
--alert-critical: #DC2626;
--alert-critical-bg: #FEF2F2;
--alert-critical-border: #FECACA;
--alert-critical-text: #991B1B;

/* Urgent — CAM: the BHYT het han, benh nhan bi chan */
--alert-urgent: #EA580C;
--alert-urgent-bg: #FFF7ED;
--alert-urgent-border: #FED7AA;
--alert-urgent-text: #9A3412;

/* Warning — VANG: canh bao trung ho so, the BHYT sap het han */
--alert-warning: #CA8A04;
--alert-warning-bg: #FEFCE8;
--alert-warning-border: #FEF08A;
--alert-warning-text: #854D0E;

/* Info — XANH DUONG: thong tin chung, ghi chu binh thuong */
--alert-info: #2563EB;
--alert-info-bg: #EFF6FF;
--alert-info-border: #BFDBFE;
--alert-info-text: #1E40AF;

/* Success — XANH LA: thao tac thanh cong, trang thai binh thuong */
--alert-success: #16A34A;
--alert-success-bg: #F0FDF4;
--alert-success-border: #BBF7D0;
--alert-success-text: #166534;
```

#### Mau trang thai benh nhan

```css
--status-active: #16A34A;         /* Hoat dong — xanh la */
--status-active-bg: #F0FDF4;
--status-in-treatment: #7C3AED;   /* Dang dieu tri — tim */
--status-in-treatment-bg: #F5F3FF;
--status-discharged: #6B7280;     /* Xuat vien — xam */
--status-discharged-bg: #F9FAFB;
--status-transferred: #CA8A04;    /* Chuyen vien — vang */
--status-transferred-bg: #FEFCE8;
--status-deceased: #1E293B;       /* Tu vong — den */
--status-deceased-bg: #F1F5F9;
--status-inactive: #94A3B8;       /* Khong hoat dong — xam nhat */
--status-inactive-bg: #F8FAFC;
```

#### Mau nhan benh nhan (Tags)

```css
--tag-vip: #F59E0B;              /* VIP — vang gold */
--tag-vip-bg: #FFFBEB;
--tag-priority: #EF4444;         /* Uu tien — do */
--tag-priority-bg: #FEF2F2;
--tag-warning: #F97316;          /* Canh bao — cam */
--tag-warning-bg: #FFF7ED;
--tag-chronic: #8B5CF6;          /* Benh man tinh — tim */
--tag-chronic-bg: #F5F3FF;
--tag-elderly: #06B6D4;          /* Nguoi cao tuoi — cyan */
--tag-elderly-bg: #ECFEFF;
--tag-child: #EC4899;            /* Tre em — hong */
--tag-child-bg: #FDF2F8;
--tag-pregnant: #F472B6;         /* Phu nu mang thai — hong nhat */
--tag-pregnant-bg: #FDF2F8;
```

#### Mau bao hiem

```css
--insurance-bhyt-active: #16A34A;    /* BHYT con han */
--insurance-bhyt-expired: #DC2626;   /* BHYT het han */
--insurance-bhyt-expiring: #CA8A04;  /* BHYT sap het (30 ngay) */
--insurance-private: #2563EB;        /* Bao hiem tu nhan */
--insurance-unverified: #94A3B8;     /* Chua xac minh */
```

#### Dark Mode (ICU, phong mo, ca dem)

```css
[data-theme="dark"] {
  --bg-primary: #0F172A;
  --bg-secondary: #1E293B;
  --bg-surface: #334155;
  --bg-elevated: #475569;
  --text-primary: #F1F5F9;
  --text-secondary: #94A3B8;
  --text-muted: #64748B;
  --border-default: #475569;
  --border-light: #334155;
}
```

### 1.2 Typography

Font chinh: `Inter` — duoc chon vi ho tro day du ky tu Unicode (dau tieng Viet), do doc (legibility) cao o kich thuoc nho, va duoc toi uu cho man hinh.

Font mono: `JetBrains Mono` — dung cho ma benh nhan, ma the BHYT, ma ICD-10, noi can do chinh xac ky tu cao.

```css
--font-primary: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;

/* Type Scale */
--text-xs: 0.75rem;      /* 12px — metadata, timestamp, labels phu */
--text-sm: 0.875rem;     /* 14px — body text secondary, table cells */
--text-base: 1rem;        /* 16px — body text chinh, form input */
--text-lg: 1.125rem;      /* 18px — emphasis, sub-headings */
--text-xl: 1.25rem;       /* 20px — section headings */
--text-2xl: 1.5rem;       /* 24px — page headings */
--text-3xl: 1.875rem;     /* 30px — ten benh nhan tren patient banner */

/* Font Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Line Heights */
--leading-tight: 1.25;    /* headings */
--leading-normal: 1.5;    /* body text */
--leading-relaxed: 1.625;  /* long text blocks */
```

**Quy tac su dung typography:**

| Muc dich | Size | Weight | Font |
|----------|------|--------|------|
| Ten benh nhan (Patient Banner) | text-3xl (30px) | bold (700) | Inter |
| Page heading | text-2xl (24px) | semibold (600) | Inter |
| Section heading | text-xl (20px) | semibold (600) | Inter |
| Tab label | text-sm (14px) | medium (500) | Inter |
| Body text | text-base (16px) | normal (400) | Inter |
| Table cell | text-sm (14px) | normal (400) | Inter |
| Ma benh nhan, CCCD, BHYT | text-sm (14px) | medium (500) | JetBrains Mono |
| Label / Caption | text-xs (12px) | medium (500) | Inter |
| Placeholder | text-base (16px) | normal (400) | Inter, mau neutral-400 |

### 1.3 Spacing System

Base unit: 4px. Moi spacing token la boi so cua 4px.

```css
--space-0: 0;
--space-0.5: 0.125rem;   /* 2px */
--space-1: 0.25rem;       /* 4px */
--space-1.5: 0.375rem;   /* 6px */
--space-2: 0.5rem;        /* 8px */
--space-3: 0.75rem;       /* 12px */
--space-4: 1rem;          /* 16px — default padding */
--space-5: 1.25rem;       /* 20px */
--space-6: 1.5rem;        /* 24px — section gap */
--space-8: 2rem;          /* 32px — card padding */
--space-10: 2.5rem;       /* 40px */
--space-12: 3rem;         /* 48px — section margin */
--space-16: 4rem;         /* 64px */
--space-20: 5rem;         /* 80px */
```

### 1.4 Border & Shadow

```css
/* Border Radius */
--radius-sm: 0.25rem;     /* 4px — badges, small tags */
--radius-md: 0.375rem;    /* 6px — buttons, inputs (shadcn default) */
--radius-lg: 0.5rem;      /* 8px — cards, dialogs */
--radius-xl: 0.75rem;     /* 12px — large cards */
--radius-full: 9999px;    /* pill badges, avatars */

/* Shadows */
--shadow-xs: 0 1px 2px rgb(0 0 0 / 0.05);
--shadow-sm: 0 1px 3px rgb(0 0 0 / 0.1), 0 1px 2px rgb(0 0 0 / 0.06);
--shadow-md: 0 4px 6px rgb(0 0 0 / 0.1), 0 2px 4px rgb(0 0 0 / 0.06);
--shadow-lg: 0 10px 15px rgb(0 0 0 / 0.1), 0 4px 6px rgb(0 0 0 / 0.05);
--shadow-xl: 0 20px 25px rgb(0 0 0 / 0.1), 0 8px 10px rgb(0 0 0 / 0.04);

/* Borders */
--border-width: 1px;
--border-color: var(--color-neutral-200);
--border-focus: 2px solid var(--color-primary-500);
--border-error: 2px solid var(--alert-critical);
```

### 1.5 Breakpoints (Responsive)

```css
/* Desktop-first approach, responsive cho tablet */
--bp-mobile: 320px;      /* Mobile nho nhat */
--bp-mobile-lg: 425px;   /* Mobile lon */
--bp-tablet: 768px;      /* Tablet portrait */
--bp-tablet-lg: 1024px;  /* Tablet landscape */
--bp-desktop: 1280px;    /* Desktop chuan */
--bp-desktop-lg: 1440px; /* Desktop lon */
--bp-desktop-xl: 1920px; /* Ultrawide */
```

### 1.6 Animation & Transitions

```css
--transition-fast: 150ms ease;     /* hover states, toggle */
--transition-normal: 250ms ease;   /* modals, panels */
--transition-slow: 350ms ease;     /* page transitions */

/* Reduced motion — ton trong user preference */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 1.7 Z-Index Scale

```css
--z-base: 0;
--z-dropdown: 10;
--z-sticky: 20;         /* Patient banner sticky */
--z-overlay: 30;
--z-modal: 40;
--z-alert-banner: 50;   /* Clinical alert banners */
--z-toast: 60;           /* Toast notifications */
--z-tooltip: 70;
```

---

## 2. Layout Architecture

### 2.1 App Shell

Cau truc layout tong the cua ung dung EMR:

```
+------------------------------------------------------------------+
|  Top Bar (56px, sticky)                                          |
|  [Logo] [Tenant Name] [Global Search] [Notifications] [User]    |
+--------+---------------------------------------------------------+
|        |                                                         |
| Side   |  Main Content Area                                      |
| Nav    |                                                         |
| (240px)|  +---------------------------------------------------+  |
| collap-|  | Breadcrumb                                        |  |
| sible  |  +---------------------------------------------------+  |
| to     |  | Page Header (Title + Actions)                     |  |
| 64px   |  +---------------------------------------------------+  |
|        |  |                                                   |  |
| [Home] |  | Page Content                                      |  |
| [BN]   |  |                                                   |  |
| [Lich] |  |                                                   |  |
| [Kham] |  |                                                   |  |
| [Thuoc]|  |                                                   |  |
| [XN]   |  |                                                   |  |
| [CDHA] |  |                                                   |  |
| [Toan] |  |                                                   |  |
| [Kho]  |  |                                                   |  |
| [BC]   |  |                                                   |  |
| [QT]   |  |                                                   |  |
|        |  +---------------------------------------------------+  |
+--------+---------------------------------------------------------+
```

### 2.2 Top Bar (56px)

| Thanh phan | Vi tri | Mo ta |
|------------|--------|-------|
| Logo + Tenant Name | Trai | Logo he thong + ten phong kham/benh vien |
| Global Search | Giua | Thanh tim kiem nhanh (Ctrl+K), tim benh nhan, module, chuc nang |
| Notifications Bell | Phai | Icon chuong voi badge so thong bao chua doc |
| User Menu | Phai cung | Avatar + ten user, dropdown: Ho so, Doi mat khau, Cai dat, Dang xuat |

**Global Search (Ctrl+K):**
- Command palette kieu Spotlight / VS Code
- Tim nhanh benh nhan theo ten, ma BN, CCCD, SDT
- Tim chuc nang: "Tao benh nhan moi", "Danh sach benh nhan"
- Ket qua hien thi trong 300ms (debounce 200ms)

### 2.3 Sidebar Navigation (240px, collapsible to 64px)

Sidebar hien thi danh sach module chinh. Khi thu gon (collapse), chi hien thi icon.

**Cac muc navigation chinh:**

| Icon | Label | Route | Permission |
|------|-------|-------|------------|
| Home | Trang chu | `/dashboard` | All |
| Users | Benh nhan | `/patients` | patient:read |
| Calendar | Lich hen | `/appointments` | appointment:read |
| FileText | Kham benh | `/encounters` | encounter:read |
| Pill | Thuoc | `/prescriptions` | prescription:read |
| TestTube | Xet nghiem | `/laboratory` | lab:read |
| Scan | CDHA | `/imaging` | imaging:read |
| Receipt | Thanh toan | `/billing` | billing:read |
| Package | Kho | `/inventory` | inventory:read |
| BarChart | Bao cao | `/reports` | report:read |
| Settings | Quan tri | `/admin` | admin:read |

**Behavior:**
- Collapsed by default tren man hinh 1280px-1440px
- Expanded by default tren man hinh >1440px
- Hover tren collapsed sidebar hien thi tooltip voi ten module
- Toggle bang nut hamburger o top bar hoac phim tat `Ctrl+B`
- Active item: background primary-50, left border 3px primary-500
- Hover item: background neutral-100

### 2.4 Breadcrumb

Vi tri ngay tren Page Header. Giup nguoi dung biet vi tri hien tai trong hierarchy.

```
Trang chu > Benh nhan > Nguyen Van A (PAT2603150001)
Trang chu > Benh nhan > Tao benh nhan moi
```

### 2.5 Page Header

Moi trang co header thong nhat:

```
+----------------------------------------------------------+
| [Page Title]                            [Action Buttons]  |
| [Optional subtitle/description]                           |
+----------------------------------------------------------+
```

---

## 3. Screen Inventory

### 3.1 Danh sach tat ca man hinh (MVP)

| STT | Man hinh | Route | Sprint | Priority |
|-----|----------|-------|--------|----------|
| 1 | Danh sach benh nhan | `/patients` | S3 | Must Have |
| 2 | Tao benh nhan moi | `/patients/new` | S3 | Must Have |
| 3 | Chi tiet benh nhan - Tong quan | `/patients/:id` | S3 | Must Have |
| 4 | Chi tiet benh nhan - Thong tin ca nhan | `/patients/:id?tab=demographics` | S3 | Must Have |
| 5 | Chi tiet benh nhan - Bao hiem | `/patients/:id?tab=insurance` | S3 | Must Have |
| 6 | Chi tiet benh nhan - Lien he khan cap | `/patients/:id?tab=emergency-contacts` | S3 | Must Have |
| 7 | Chi tiet benh nhan - Tien su benh | `/patients/:id?tab=medical-history` | S4 | Must Have |
| 8 | Chi tiet benh nhan - Tien su gia dinh | `/patients/:id?tab=family-history` | S4 | Must Have |
| 9 | Chi tiet benh nhan - Di ung | `/patients/:id?tab=allergies` | S4 | Must Have |
| 10 | Chi tiet benh nhan - Thuoc dang dung | `/patients/:id?tab=medications` | S4 | Must Have |
| 11 | Chi tiet benh nhan - Timeline | `/patients/:id?tab=timeline` | S4 | Should Have |
| 12 | Chi tiet benh nhan - Tai lieu | `/patients/:id?tab=documents` | S4 | Should Have |
| 13 | Chi tiet benh nhan - Dong thuan | `/patients/:id?tab=consents` | S4 | Should Have |
| 14 | Chi tiet benh nhan - Ghi chu | `/patients/:id?tab=notes` | S5 | Should Have |
| 15 | Chinh sua benh nhan | `/patients/:id/edit` | S3 | Must Have |
| 16 | Anh benh nhan (dialog) | Dialog overlay | S4 | Should Have |
| 17 | Ma QR benh nhan (dialog) | Dialog overlay | S5 | Should Have |
| 18 | Gan nhan benh nhan (dialog) | Dialog overlay | S5 | Should Have |
| 19 | Quan ly trang thai benh nhan (dialog) | Dialog overlay | S5 | Should Have |

### 3.2 Man hinh Post-MVP

| STT | Man hinh | Route | Feature |
|-----|----------|-------|---------|
| 20 | Gop ho so trung | `/patients/merge` | F-PAT-004 |
| 21 | Phat hien ho so trung | `/patients/duplicates` | F-PAT-027 |
| 22 | Phan nhom benh nhan | `/patients/groups` | F-PAT-020 |
| 23 | Danh sach chan | `/patients/blocklist` | F-PAT-021 |
| 24 | Quan he benh nhan (tab) | `/patients/:id?tab=relationships` | F-PAT-022 |
| 25 | Dashboard nhan khau hoc | `/patients/analytics` | F-PAT-028 |
| 26 | Kiem tra quyen loi BHYT | Dialog overlay | F-PAT-026 |

---

## 4. Wireframe Descriptions — Man hinh chinh

### 4.1 Man hinh Danh sach Benh nhan (`/patients`)

#### Layout tong the

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Benh nhan                                |
+------------------------------------------------------------------+
| [H1] Danh sach benh nhan              [+ Tao benh nhan moi] btn |
| 1,247 benh nhan                                                  |
+------------------------------------------------------------------+
|                                                                   |
| +--------------------------------------------------------------+ |
| | [Icon Search] Tim theo ten, ma BN, CCCD, SDT...    [Tim kiem]| |
| +--------------------------------------------------------------+ |
|                                                                   |
| Bo loc: [Gioi tinh v] [Trang thai v] [Tu ngay] [Den ngay]       |
|         [Nhan v]                              [Xoa bo loc]       |
+------------------------------------------------------------------+
|                                                                   |
| +--------------------------------------------------------------+ |
| | [ ] | Anh | Ma BN       | Ho ten        | Ngay sinh | GT    | |
| |     |     |             |               |           |       | |
| |-----|-----|-------------|---------------|-----------|-------| |
| | [ ] | [O] | PAT26031500 | Nguyen Van A  | 15/03/1990| Nam   | |
| |     |     | 01          |               |           |       | |
| |-----|-----|-------------|---------------|-----------|-------| |
| | [ ] | [O] | PAT26031500 | Tran Thi B    | 22/07/1985| Nu    | |
| |     |     | 02          |               |           |       | |
| +--------------------------------------------------------------+ |
|                                                                   |
| (tiep tuc cot)  | SDT          | Trang thai | Nhan  | ···      | |
|                  |              |            |       |          | |
|                  | 0901***567   | [Hoat dong]| [VIP] | [Xem]   | |
|                  |              |            |       |          | |
|                  | 0912***890   | [Dang DT]  |       | [Xem]   | |
|                                                                   |
| Hien thi 1-20 / 1,247          [<] [1] [2] [3] ... [63] [>]     |
+------------------------------------------------------------------+
```

#### Chi tiet cac thanh phan

**Thanh tim kiem (Search Bar):**
- Chiem toan bo chieu rong khu vuc noi dung
- Placeholder: "Tim theo ten, ma benh nhan, CCCD, so dien thoai..."
- Icon search ben trai
- Ho tro phim tat: `/` de focus vao thanh tim kiem (kieu Github)
- Debounce 300ms truoc khi gui request
- Hien thi recent searches (5 muc gan nhat) khi focus vao thanh tim kiem rong
- Tim kiem khong dau: nhap "nguyen van a" tim duoc "Nguyen Van A"

**Bo loc (Filters):**
- Hien thi duoi thanh tim kiem, tren 1 dong
- Dung shadcn `Select` cho cac dropdown filter
- `Gioi tinh`: Tat ca, Nam, Nu, Khac
- `Trang thai`: Tat ca, Hoat dong, Dang dieu tri, Xuat vien, Chuyen vien, Tu vong, Khong hoat dong
- `Tu ngay - Den ngay`: DateRangePicker (shadcn Calendar)
- `Nhan`: Multi-select dropdown voi danh sach tag (VIP, Uu tien, Canh bao, ...)
- Nut "Xoa bo loc" de reset tat ca filter ve mac dinh
- Khi co filter active, hien thi badge so filter dang ap dung
- Filters duoc luu vao URL query params de co the bookmark/share

**Bang ket qua (Data Table):**
- Dung shadcn `Table` component, co the sort theo cot
- Checkbox o cot dau cho bulk actions (tuong lai: xuat danh sach, gan nhan hang loat)
- Cot `Anh`: Avatar tron 32x32px, hien thi chu cai dau neu khong co anh
- Cot `Ma BN`: Font mono (`JetBrains Mono`), click de copy, mau primary-600
- Cot `Ho ten`: Font semibold, click de mo chi tiet benh nhan
- Cot `Ngay sinh`: Format dd/MM/yyyy (chuan Viet Nam)
- Cot `Gioi tinh`: Icon + text (Nam: icon male xanh, Nu: icon female hong, Khac: icon neutral)
- Cot `SDT`: Hien thi dang mask: 0901***567 (an phan giua vi bao mat PHI). Hover hien thi day du neu co quyen
- Cot `Trang thai`: Badge mau tuong ung voi trang thai
- Cot `Nhan`: Hien thi toi da 2 tag, neu nhieu hon hien "+N" tooltip
- Cot `Hanh dong`: Icon button "Xem" (eye icon) + dropdown menu "..." (Sua, In the, Tao luot kham)

**Pagination:**
- Mac dinh 20 dong/trang
- Tuy chon: 20, 50, 100 dong/trang
- Hien thi tong so ket qua
- Previous/Next + so trang (max 7 so hien thi, ellipsis o giua)

**Empty State:**
- Khi khong co ket qua tim kiem: Illustration + "Khong tim thay benh nhan phu hop" + "Thu thay doi tu khoa hoac bo loc"
- Khi chua co benh nhan nao: Illustration + "Chua co benh nhan nao" + nut "Tao benh nhan dau tien"

**Loading State:**
- Skeleton loading cho bang (10 dong skeleton)
- Thanh tim kiem van tuong tac duoc trong khi bang dang loading

**Keyboard Shortcuts:**
- `/` — Focus vao thanh tim kiem
- `n` — Mo form tao benh nhan moi
- `Enter` tren dong — Mo chi tiet benh nhan
- `Esc` — Xoa tim kiem / dong bo loc

### 4.2 Man hinh Tao Benh nhan Moi (`/patients/new`)

#### Layout tong the

Dung form layout 2 cot tren desktop, chuyen 1 cot tren tablet. Form KHONG dung multi-step wizard ma dung single-page voi sections, vi:
- Le tan can nhap nhanh (target: <2 phut cho benh nhan moi)
- Khong bat buoc nhap het tat ca truong ngay lan dau
- Sections co the collapse/expand

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Benh nhan > Tao benh nhan moi            |
+------------------------------------------------------------------+
| [H1] Tao benh nhan moi                        [Huy] [Luu] btn   |
+------------------------------------------------------------------+
|                                                                   |
| +--- CANH BAO TRUNG (neu co) --------------------------------+  |
| | [!] Tim thay 2 ho so tuong tu. Vui long kiem tra truoc khi  |  |
| |     tao moi.                          [Xem ho so tuong tu]  |  |
| +-------------------------------------------------------------+  |
|                                                                   |
| +--- THONG TIN CO BAN (*) -----------------------------------+   |
| |                                                             |   |
| | [Ho *]              [Ten dem va Ten *]                      |   |
| | ________________    ______________________                  |   |
| |                                                             |   |
| | [Ngay sinh *]       [Gioi tinh *]         [Nhom mau]       |   |
| | __/__/____          (o) Nam (o) Nu (o) Khac   [Select v]   |   |
| |                                                             |   |
| | [CCCD/CMND]         [Quoc tich]                             |   |
| | ____________        [Viet Nam v]                            |   |
| |                                                             |   |
| | [So dien thoai *]   [Email]                                 |   |
| | ________________    ______________________                  |   |
| +-------------------------------------------------------------+   |
|                                                                   |
| +--- DIA CHI (*) ---------------------------------------------+  |
| |                                                             |   |
| | [Tinh/TP *]            [Quan/Huyen *]                       |   |
| | [Select v]             [Select v]                           |   |
| |                                                             |   |
| | [Phuong/Xa *]          [So nha, duong]                      |   |
| | [Select v]             ______________________               |   |
| +-------------------------------------------------------------+   |
|                                                                   |
| v--- NHAN KHAU HOC (collapsed by default) --------------------+  |
| |  Dan toc, Ton giao, Nghe nghiep, Trinh do, Hon nhan,       |   |
| |  Noi lam viec                                               |   |
| +-------------------------------------------------------------+   |
|                                                                   |
| v--- BAO HIEM Y TE (collapsed by default) --------------------+  |
| |  Ma the BHYT, Noi DKKB ban dau, Hieu luc, Het han,         |   |
| |  Ty le dong chi tra                                         |   |
| +-------------------------------------------------------------+   |
|                                                                   |
| v--- LIEN HE KHAN CAP (collapsed by default) -----------------+  |
| |  + Them nguoi lien he khan cap                              |   |
| +-------------------------------------------------------------+   |
|                                                                   |
| v--- NGUOI GIAM HO (hien thi neu tuoi < 6) ------------------+  |
| |  Ho ten, Moi quan he, SDT, CCCD                            |   |
| +-------------------------------------------------------------+   |
|                                                                   |
|                                        [Huy]  [Luu benh nhan]   |
+------------------------------------------------------------------+
```

#### Chi tiet form fields

**Section: Thong tin co ban**

| Field | Component | Validation | UX Notes |
|-------|-----------|------------|----------|
| Ho (*) | Input text | Min 1 ky tu, Unicode letters | Auto-capitalize chu cai dau moi tu |
| Ten dem va Ten (*) | Input text | Min 1 ky tu, Unicode letters | Auto-capitalize chu cai dau moi tu |
| Ngay sinh (*) | DatePicker | <= hom nay, >= 01/01/1900 | Format dd/MM/yyyy. Khi chon xong, tu dong tinh tuoi hien thi ben canh |
| Gioi tinh (*) | RadioGroup | Required | 3 options ngang hang: Nam, Nu, Khac |
| Nhom mau | Select | Enum | Options: A+, A-, B+, B-, AB+, AB-, O+, O- |
| CCCD/CMND | Input text | 12 so (CCCD) hoac 9 so (CMND) | Input mask: chi cho nhap so. Sau khi nhap, tu dong check duplicate |
| Quoc tich | Select + Search | ISO 3166-1 | Mac dinh: Viet Nam. Combobox co the search |
| So dien thoai (*) | Input text | Regex: ^(0\|\+84)[0-9]{9}$ | Input mask: 0xxx-xxx-xxxx. Sau khi nhap, tu dong check duplicate |
| Email | Input text | RFC 5322 | Khong bat buoc |

**Section: Dia chi**

| Field | Component | Validation | UX Notes |
|-------|-----------|------------|----------|
| Tinh/TP (*) | Combobox | Danh muc hanh chinh | Search + dropdown. 63 tinh/TP |
| Quan/Huyen (*) | Combobox | Phu thuoc Tinh/TP | Disable truoc khi chon Tinh/TP. Auto-reset khi doi Tinh/TP |
| Phuong/Xa (*) | Combobox | Phu thuoc Quan/Huyen | Disable truoc khi chon Quan/Huyen |
| So nha, duong | Textarea (1 dong) | Max 500 ky tu | Free text, khong bat buoc |

**Cascading behavior:** Khi thay doi Tinh/TP, reset Quan/Huyen va Phuong/Xa. Khi thay doi Quan/Huyen, reset Phuong/Xa. Moi level chi load options khi level truoc do da duoc chon.

**Section: Nhan khau hoc (collapsed)**

| Field | Component | Validation |
|-------|-----------|------------|
| Dan toc | Combobox | 54 dan toc Viet Nam |
| Ton giao | Combobox | Danh muc ton giao |
| Nghe nghiep | Combobox | Danh muc nghe nghiep QD 34/2020 |
| Trinh do hoc van | Select | TIEU_HOC, THCS, THPT, TRUNG_CAP, CAO_DANG, DAI_HOC, SAU_DAI_HOC, KHONG_BIET_CHU |
| Tinh trang hon nhan | Select | DOC_THAN, CO_GIA_DINH, LY_HON, GOA, KHONG_RO |
| Noi lam viec | Input text | Max 500 ky tu |

**Section: Bao hiem y te (collapsed)**

| Field | Component | Validation |
|-------|-----------|------------|
| Ma the BHYT | Input text + mask | Regex: ^[A-Z]{2}[0-9]{13}$. Input mask: XX-X-XXXXXXXXXXXX |
| Noi DKKB ban dau | Input text | Ma CSYT 5 ky tu |
| Ngay hieu luc | DatePicker | <= ngay het han |
| Ngay het han | DatePicker | Format dd/MM/yyyy |
| Ty le dong chi tra | Select | 0%, 5%, 20%, 40%, 100% |

Khi nhap ma the BHYT, hien thi preview phan tich cau truc:
```
DN-4-959801234567
^^ ^  ^^^^^^^^^^^^
|  |  So the (12 ky tu)
|  Doi tuong
Ma tinh
```

**Section: Lien he khan cap (collapsed)**

Danh sach dong (repeatable fields). Moi lien he gom:
- Ho ten (*), Moi quan he (*) (Select), SDT (*), Dia chi, Thu tu uu tien (auto-increment)
- Nut "Them nguoi lien he" va "Xoa" tren moi dong
- Toi da 5 nguoi

**Section: Nguoi giam ho (conditional)**

Chi hien thi khi ngay sinh cho thay benh nhan duoi 6 tuoi. Khi xuat hien, truong nay bat buoc:
- Ho ten (*), Moi quan he (*), SDT (*), CCCD

#### Duplicate Detection Flow

Khi nguoi dung nhap xong CCCD hoac SDT (on blur), he thong tu dong goi API `/patients/check-duplicate`:

1. **Trung CCCD chinh xac**: Banner DO phia tren form "Ho so benh nhan voi CCCD nay da ton tai. Vui long kiem tra." + Link den ho so cu. CHAN viec submit form.
2. **Trung SDT hoac Ho ten + Ngay sinh**: Banner VANG "Tim thay ho so tuong tu. Vui long kiem tra truoc khi tao moi." + Danh sach ho so tuong tu (max 5) dang card rut gon. Nguoi dung co the "Xem ho so" hoac "Van tao moi".
3. **Khong trung**: Khong hien thi gi.

#### Form Submission Flow

1. Nguoi dung nhan "Luu benh nhan"
2. Client-side validation chay (Zod schema)
3. Neu co loi: scroll den truong loi dau tien, highlight do, hien thi message loi duoi truong
4. Neu hop le: Nut "Luu" chuyen sang loading state (spinner + disable)
5. Goi API POST `/api/v1/patients`
6. Thanh cong: Toast xanh "Tao benh nhan thanh cong" + redirect den `/patients/:id` (trang chi tiet)
7. That bai: Toast do voi message loi + form giu nguyen du lieu da nhap

### 4.3 Man hinh Ho so Benh nhan Chi tiet (`/patients/:id`)

Day la man hinh quan trong nhat cua module — noi bac si, dieu duong, le tan xem toan bo thong tin benh nhan. Thiet ke phai tuan thu **quy tac 5 giay**: thong tin quan trong nhat (ten, tuoi, di ung, trang thai) phai nhin thay trong 5 giay dau tien.

#### Layout tong the

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Benh nhan > Nguyen Van A (PAT2603150001)|
+------------------------------------------------------------------+
|                                                                   |
| +--- PATIENT BANNER (sticky khi scroll) ----------------------+  |
| |                                                              |  |
| | [Avatar]  NGUYEN VAN A            [VIP] [Benh man tinh]     |  |
| |  64x64    PAT2603150001 | Nam | 36 tuoi (15/03/1990)       |  |
| |           SDT: 0901234567 | BHYT: DN4959801234567 (con han)|  |
| |                                                              |  |
| | +--- DI UNG BANNER (do dam neu co) ----------------------+  |  |
| | | [!] DI UNG: Penicillin (De doa tinh mang), Aspirin     |  |  |
| | |     (Nang)                             [Xem tat ca]     |  |  |
| | +--------------------------------------------------------+  |  |
| |                                                              |  |
| | [Sua thong tin] [In the kham] [Tao luot kham] [Dat lich]   |  |
| +--------------------------------------------------------------+  |
|                                                                   |
| +--- TABS ------------------------------------------------------+|
| | [Tong quan] [Ca nhan] [Bao hiem] [Tien su benh]             ||
| | [Tien su GD] [Di ung] [Thuoc] [Tai lieu] [Dong thuan]       ||
| | [Ghi chu] [Timeline]                                          ||
| +---------------------------------------------------------------+|
|                                                                   |
| +--- TAB CONTENT -----------------------------------------------+|
| |                                                                ||
| |  (Noi dung tab hien tai)                                      ||
| |                                                                ||
| +---------------------------------------------------------------+|
+------------------------------------------------------------------+
```

#### Patient Banner (Sticky Header)

Component quan trong nhat — luon hien thi khi scroll. Chieu cao co dinh 120-160px tuy noi dung.

**Cau truc:**

| Khu vuc | Noi dung | Typography | Ghi chu |
|---------|----------|------------|---------|
| Avatar | Anh chan dung 64x64px | | Tron, border 2px neutral-200. Neu khong co anh: initials tren nen primary-100 |
| Ho ten | "NGUYEN VAN A" | text-3xl bold | Uppercased. Click de copy |
| Ma BN | "PAT2603150001" | text-sm mono medium | Mau primary-600. Click de copy. Tooltip "Ma benh nhan" |
| Thong tin co ban | "Nam \| 36 tuoi (15/03/1990)" | text-sm normal | Pipe separator |
| SDT | "0901234567" | text-sm mono | Mask theo quyen: hien thi day du neu co quyen patient:read_phi |
| BHYT | "DN4959801234567" | text-sm mono | Badge mau: xanh (con han), do (het han), vang (sap het 30 ngay) |
| Tags | [VIP] [Benh man tinh] | Badge | Mau tuong ung voi tag. Max 3 hien thi, "+N" neu nhieu hon |
| Trang thai | [Hoat dong] | Badge | Mau tuong ung voi status |

**Allergy Banner:**

Chi hien thi khi benh nhan co di ung. Day la thanh phan patient-safety-critical.

- **Co di ung De doa tinh mang**: Banner DO DAM (alert-critical-bg), icon canh bao tam giac do, text bold. Khong duoc an/dismiss.
- **Co di ung Nang**: Banner DO NHAT, cung khong duoc dismiss.
- **Co di ung Trung binh/Nhe**: Banner VANG, hien thi gon, expand khi click.
- **NKDA (No Known Drug Allergies)**: Badge nho xanh la "NKDA" — cho biet da hoi va xac nhan khong co di ung.
- **Chua ghi nhan di ung**: Badge xam "Chua ghi nhan di ung" — de phan biet voi NKDA.

**Action Buttons:**

| Nut | Icon | Variant | Quyen | Ghi chu |
|-----|------|---------|-------|---------|
| Sua thong tin | Pencil | Secondary | patient:update | Redirect den /patients/:id/edit |
| In the kham benh | Printer | Outline | patient:read | Mo print dialog voi QR code |
| Tao luot kham moi | Plus | Primary | encounter:create | Redirect den module Kham benh |
| Dat lich hen | Calendar | Outline | appointment:create | Redirect den module Lich hen |
| More (...) | Ellipsis | Ghost | | Dropdown: Gan nhan, Doi trang thai, Xem QR, Xem audit log |

#### Tab: Tong quan (Summary)

Man hinh mac dinh khi mo ho so benh nhan. Hien thi toan canh thong tin quan trong nhat.

```
+------------------------------------------------------------------+
|  +--- THONG TIN NHANH (2 cot) --------------------------------+ |
|  |                                                              | |
|  | Thong tin ca nhan          | Bao hiem                       | |
|  | Ho ten: Nguyen Van A       | BHYT: DN4959801234567          | |
|  | Ngay sinh: 15/03/1990 (36t)| Trang thai: Con han            | |
|  | Gioi tinh: Nam             | Het han: 31/12/2026            | |
|  | CCCD: 079090***567         | Noi DKKB: BV Da khoa Q1       | |
|  | SDT: 0901234567            | Dong chi tra: 20%              | |
|  | Dia chi: 123 Nguyen Hue,   |                                | |
|  |   Q1, TP.HCM               | Lien he khan cap              | |
|  | Nhom mau: O+               | Nguyen Thi C (Me)              | |
|  |                            | 0987654321                     | |
|  +-------------------------------------------------------------+ |
|                                                                   |
|  +--- DI UNG (card) ------------------------------------------+  |
|  | Di ung (3)                              [+ Them] [Xem tat ca] |
|  | [!] Penicillin — De doa tinh mang — Soc phan ve            |  |
|  | [!] Aspirin — Nang — Noi ban do                             |  |
|  | [i] Hai san — Nhe — Ngua, noi me day                       |  |
|  +-------------------------------------------------------------+ |
|                                                                   |
|  +--- TIEN SU BENH (card) ------------------------------------+  |
|  | Tien su benh (2)                        [+ Them] [Xem tat ca] |
|  | Dai thao duong type 2 (E11) — Dang dieu tri — Tu 2020      |  |
|  | Viem da day (K29) — Da khoi — 2019                          |  |
|  +-------------------------------------------------------------+ |
|                                                                   |
|  +--- THUOC DANG DUNG (card) ---------------------------------+  |
|  | Thuoc dang dung (2)                     [+ Them] [Xem tat ca] |
|  | Metformin 500mg — 2 lan/ngay — Uong — Dang dung            |  |
|  | Omeprazole 20mg — 1 lan/ngay — Uong — Dang dung            |  |
|  +-------------------------------------------------------------+ |
|                                                                   |
|  +--- LUOT KHAM GAN NHAT (card) ------------------------------+  |
|  | Luot kham gan nhat (5)                         [Xem tat ca]   |
|  | 10/03/2026 | OPD Noi khoa | BS. Tran Van D | Tai kham DTD  |  |
|  | 25/02/2026 | OPD Noi khoa | BS. Tran Van D | Kham dinh ky  |  |
|  | ...                                                          |  |
|  +-------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

#### Tab: Thong tin Ca nhan (Demographics)

Hien thi dang read-only voi nut "Sua" de chuyen sang edit mode.

```
+------------------------------------------------------------------+
| THONG TIN CA NHAN                                    [Sua] btn   |
+------------------------------------------------------------------+
|                                                                   |
| +--- THONG TIN CO BAN ----------------------------------------+  |
| | Ho ten:           Nguyen Van A                               |  |
| | Ngay sinh:        15/03/1990 (36 tuoi)                       |  |
| | Gioi tinh:        Nam                                        |  |
| | CCCD:             079090012345                                |  |
| | So dien thoai:    0901234567                                 |  |
| | Email:            nguyenvana@email.com                       |  |
| | Quoc tich:        Viet Nam                                   |  |
| | Nhom mau:         O+                                         |  |
| +-------------------------------------------------------------+  |
|                                                                   |
| +--- DIA CHI -------------------------------------------------+  |
| | So nha, duong:    123 Nguyen Hue                             |  |
| | Phuong/Xa:        Ben Nghe                                   |  |
| | Quan/Huyen:       Quan 1                                     |  |
| | Tinh/TP:          TP. Ho Chi Minh                            |  |
| +-------------------------------------------------------------+  |
|                                                                   |
| +--- NHAN KHAU HOC -------------------------------------------+  |
| | Dan toc:          Kinh                                       |  |
| | Ton giao:         Khong                                      |  |
| | Nghe nghiep:      Ky su                                      |  |
| | Trinh do:         Dai hoc                                    |  |
| | Tinh trang HN:    Co gia dinh                                |  |
| | Noi lam viec:     Cong ty ABC, Q3, TP.HCM                   |  |
| +-------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

Layout: 2 cot tren desktop (label ben trai 200px, value ben phai), 1 cot stacked tren tablet.

#### Tab: Bao hiem

```
+------------------------------------------------------------------+
| BAO HIEM                                    [+ Them bao hiem]    |
+------------------------------------------------------------------+
|                                                                   |
| +--- BHYT (Primary) ------------------------------------------+  |
| | [Badge: BHYT]  [Badge: Con han - xanh]                       |  |
| |                                                              |  |
| | Ma the:         DN4959801234567                              |  |
| | Noi DKKB:       BV Da khoa Quan 1 (78001)                   |  |
| | Hieu luc:       01/01/2026 - 31/12/2026                      |  |
| | Dong chi tra:   20%                                          |  |
| | Xac minh:       Da xac minh (15/01/2026)                     |  |
| |                                                              |  |
| |                        [Sua] [Xac minh lai]                  |  |
| +--------------------------------------------------------------+ |
|                                                                   |
| +--- Bao hiem Prudential (Secondary) -------------------------+  |
| | [Badge: Tu nhan]  [Badge: Con han - xanh]                    |  |
| |                                                              |  |
| | Ma hop dong:    PRU-2024-123456                              |  |
| | Cong ty:        Prudential Viet Nam                          |  |
| | Hieu luc:       01/06/2025 - 31/05/2026                      |  |
| |                                                              |  |
| |                                      [Sua] [Xoa]            |  |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

**Canh bao BHYT:**
- The BHYT het han: Banner DO "The BHYT da het han tu ngay DD/MM/YYYY"
- The BHYT sap het han (con 30 ngay): Banner VANG "The BHYT se het han vao DD/MM/YYYY"
- Chua xac minh: Badge xam "Chua xac minh"

#### Tab: Di ung

```
+------------------------------------------------------------------+
| DI UNG                              [Danh dau NKDA] [+ Them]    |
+------------------------------------------------------------------+
|                                                                   |
| +--- Penicillin [Critical] -----------------------------------+  |
| | [!!! DO]                                                     |  |
| | Chat gay di ung:  Penicillin                                 |  |
| | Loai:             Thuoc                                      |  |
| | Muc do:           De doa tinh mang                           |  |
| | Trang thai:       Hoat dong - Da xac nhan                    |  |
| | Trieu chung:      Soc phan ve, kho tho, phu mat             |  |
| | Ngay phat hien:   2018                                       |  |
| | Ghi nhan boi:     BS. Tran Van D — 10/03/2026               |  |
| |                                              [Sua]           |  |
| +--------------------------------------------------------------+ |
|                                                                   |
| +--- Aspirin [Severe] ----------------------------------------+  |
| | [!! CAM]                                                     |  |
| | Chat gay di ung:  Aspirin                                    |  |
| | ...                                                          |  |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

**Quy tac hien thi di ung:**
- Sap xep theo muc do giam dan: De doa tinh mang > Nang > Trung binh > Nhe
- Moi card co left border color tuong ung muc do (do dam, cam, vang, xanh)
- Di ung thuoc co icon thuoc, thuc pham co icon thuc pham, v.v.
- Nut "Danh dau NKDA": khi nhan, xac nhan dialog "Xac nhan benh nhan KHONG co di ung thuoc da biet?" => ghi nhan NKDA

#### Tab: Tien su Benh

```
+------------------------------------------------------------------+
| TIEN SU BENH                                         [+ Them]    |
+------------------------------------------------------------------+
|                                                                   |
| +--- Dai thao duong type 2 --[Dang dieu tri - badge tim]------+ |
| | Ten benh:         Dai thao duong type 2                      | |
| | Ma ICD-10:        E11                                        | |
| | Ngay phat hien:   03/2020                                    | |
| | Trang thai:       Dang dieu tri                              | |
| | Co so dieu tri:   BV Cho Ray                                 | |
| | Ghi chu:          Kiem soat HbA1c 7.2%, dung Metformin       | |
| |                                              [Sua]           | |
| +--------------------------------------------------------------+ |
|                                                                   |
| +--- Viem da day --[Da khoi - badge xanh]---------------------+  |
| | Ten benh:         Viem da day                                |  |
| | Ma ICD-10:        K29                                        |  |
| | ...                                                          |  |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

**Form them/sua tien su benh (Dialog):**

| Field | Component | Bat buoc | Ghi chu |
|-------|-----------|----------|---------|
| Ten benh | Combobox (ICD-10 search) | Co | Nhap ten tieng Viet, goi y tu danh muc ICD-10. Cho phep free text |
| Ma ICD-10 | Auto-fill tu combobox | Khong | Tu dong dien khi chon tu danh muc |
| Ngay phat hien | DatePicker (thang/nam) | Khong | Cho phep chi nhap nam hoac thang/nam |
| Trang thai | Select | Co | DANG_DIEU_TRI, DA_KHOI, MAN_TINH, KHONG_RO |
| Co so dieu tri | Input text | Khong | Free text |
| Ghi chu | Textarea | Khong | Max 2000 ky tu |

#### Tab: Tien su Gia dinh

Tuong tu Tab Tien su Benh, them truong "Moi quan he" va "Con song?".

Hien thi dang grouped by moi quan he:

```
+------------------------------------------------------------------+
| TIEN SU GIA DINH                                     [+ Them]    |
+------------------------------------------------------------------+
|                                                                   |
| --- CHA ---                                                       |
| | Cao huyet ap (I10) — Con song                                | |
| | Dai thao duong type 2 (E11) — Con song                       | |
|                                                                   |
| --- ME ---                                                        |
| | Ung thu vu (C50) — Da mat (55 tuoi)                          | |
|                                                                   |
| --- ANH/CHI/EM ---                                                |
| | (Chua ghi nhan)                                               | |
+------------------------------------------------------------------+
```

#### Tab: Thuoc dang dung

```
+------------------------------------------------------------------+
| THUOC DANG DUNG                                      [+ Them]    |
+------------------------------------------------------------------+
|                                                                   |
| +--------------------------------------------------------------+ |
| | Ten thuoc   | Lieu    | Tan suat      | Duong | Trang thai   | |
| |-------------|---------|---------------|-------|-------------- | |
| | Metformin   | 500mg   | 2 lan/ngay    | Uong  | [Dang dung]  | |
| |             |         | (sang, toi)   |       |              | |
| | Omeprazole  | 20mg    | 1 lan/ngay    | Uong  | [Dang dung]  | |
| |             |         | (sang)        |       |              | |
| | Amoxicillin | 500mg   | 3 lan/ngay    | Uong  | [Da ngung]   | |
| |             |         |               |       |              | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

Thuoc "Da ngung" hien thi mau xam, text gach ngang. "Dang dung" la badge xanh.

#### Tab: Tai lieu

```
+------------------------------------------------------------------+
| TAI LIEU                                          [+ Tai len]     |
+------------------------------------------------------------------+
|                                                                   |
| Bo loc: [Tat ca v] [Ket qua XN] [Giay to] [Bao hiem] [Khac]    |
|                                                                   |
| +--------------------------------------------------------------+ |
| | [PDF] Ket qua xet nghiem mau — 10/03/2026                   | |
| |       Tai len boi: Le tan Nguyen — Ket qua XN               | |
| |                                   [Xem] [Tai xuong]          | |
| |--------------------------------------------------------------| |
| | [IMG] Anh CCCD mat truoc — 01/01/2026                        | |
| |       Tai len boi: Le tan Nguyen — Giay to                  | |
| |                                   [Xem] [Tai xuong]          | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

**Upload dialog:**

| Field | Component | Bat buoc |
|-------|-----------|----------|
| Chon file | Dropzone (keo tha hoac click) | Co |
| Loai tai lieu | Select | Co |
| Ten tai lieu | Input (auto-fill tu ten file) | Co |
| Mo ta | Input text | Khong |
| Ngay tai lieu | DatePicker | Khong |

Dropzone: Ho tro keo tha file. Hien thi preview thumbnail cho anh, icon file cho PDF. Gioi han 20MB/file. Dinh dang: PDF, JPEG, PNG.

#### Tab: Dong thuan

```
+------------------------------------------------------------------+
| DONG THUAN DIEU TRI & QUYEN RIENG TU                [+ Tao moi] |
+------------------------------------------------------------------+
|                                                                   |
| +--- Dong thuan Kham chua benh --[Da dong y - xanh]------------+ |
| | Loai:          Dieu tri                                       | |
| | Muc dich:      Kham chua benh tai phong kham                  | |
| | Ngay dong y:   15/03/2026                                     | |
| | Nguoi ky:      Nguyen Van A (Benh nhan)                       | |
| | Hieu luc:      Den khi ket thuc dieu tri                      | |
| |                               [Xem chi tiet] [Thu hoi]        | |
| +---------------------------------------------------------------+ |
|                                                                   |
| +--- Dong thuan Chia se bao hiem --[Da dong y - xanh]----------+ |
| | Loai:          Quyen rieng tu                                  | |
| | Muc dich:      Chia se du lieu voi co quan bao hiem            | |
| | ...                                                            | |
| +---------------------------------------------------------------+ |
|                                                                   |
| +--- Dong thuan gui thong bao --[Da tu choi - xam]-------------+ |
| | Loai:          Quyen rieng tu                                  | |
| | Muc dich:      Gui thong bao SMS/Email                         | |
| | Trang thai:    Da tu choi                                      | |
| +---------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

#### Tab: Ghi chu

```
+------------------------------------------------------------------+
| GHI CHU NOI BO                                                    |
+------------------------------------------------------------------+
|                                                                   |
| +--- Them ghi chu moi ----------------------------------------+ |
| | [                                                    ]       | |
| | [Textarea — Nhap ghi chu...                          ]       | |
| | [                                                    ]       | |
| | Muc do: (o) Binh thuong  (o) Quan trong  (o) Khan cap       | |
| |                                            [Luu ghi chu]     | |
| +--------------------------------------------------------------+ |
|                                                                   |
| --- 15/03/2026 14:30 — BS. Tran Van D — [Khan cap - badge do] -- |
| | Benh nhan co tien su soc phan ve voi Penicillin.              | |
| | Can luu y khi ke don khang sinh.                               | |
| +---------------------------------------------------------------+ |
|                                                                   |
| --- 10/03/2026 09:15 — Le tan Nguyen — [Binh thuong - xam] ----- |
| | Benh nhan yeu cau cap nhat so dien thoai moi.                 | |
| +---------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

Ghi chu "Khan cap" co left border do va background do nhat. "Quan trong" co left border cam. "Binh thuong" khong co highlight dac biet.

#### Tab: Timeline

```
+------------------------------------------------------------------+
| TIMELINE                                                          |
+------------------------------------------------------------------+
| Bo loc: [Tat ca] [Kham benh] [Xet nghiem] [Don thuoc]           |
|         [Thu thuat] [Nhap/Xuat vien]                              |
| Khoang TG: [Tu ngay] [Den ngay]                                 |
+------------------------------------------------------------------+
|                                                                   |
|  2026                                                             |
|  |                                                                |
|  o--- 10/03/2026 14:00 ---- [Kham benh - icon stethoscope]       |
|  |    Kham noi khoa — BS. Tran Van D                              |
|  |    Chan doan: E11 - DTD type 2, tai kham                       |
|  |    [Xem chi tiet >]                                            |
|  |                                                                |
|  o--- 10/03/2026 10:30 ---- [Xet nghiem - icon flask]            |
|  |    Xet nghiem mau: HbA1c, Glucose, Lipid                      |
|  |    Trang thai: Da co ket qua                                   |
|  |    [Xem chi tiet >]                                            |
|  |                                                                |
|  o--- 10/03/2026 09:00 ---- [Don thuoc - icon pill]              |
|  |    Don thuoc #RX2603100001                                     |
|  |    Metformin 500mg, Omeprazole 20mg                            |
|  |    [Xem chi tiet >]                                            |
|  |                                                                |
|  o--- 25/02/2026 ---- [Kham benh]                                |
|  |    ...                                                         |
|  |                                                                |
|  [Tai them...] (lazy loading khi scroll xuong)                    |
+------------------------------------------------------------------+
```

Moi event type co icon va mau rieng:
- Kham benh: Stethoscope, xanh duong
- Xet nghiem: Flask, tim
- Don thuoc: Pill, xanh la
- Thu thuat: Scissors, cam
- Nhap vien: Hospital, do
- Xuat vien: DoorOpen, xam

### 4.4 Man hinh Chinh sua Benh nhan (`/patients/:id/edit`)

Tuong tu form Tao moi nhung:
- Pre-fill du lieu hien tai
- Patient Banner van hien thi o tren
- Truong "Ma benh nhan" hien thi nhung disable (khong cho sua)
- Khi sua CCCD, Ngay sinh, Gioi tinh: hien thi dialog bat buoc nhap ly do va can phe duyet Admin
- Banner canh bao khi benh nhan dang co encounter hoat dong
- Nut "Luu thay doi" va "Huy" (confirm dialog neu co thay doi chua luu)

### 4.5 Dialog Gop Ho so Trung (Post-MVP)

```
+------------------------------------------------------------------+
| [Dialog title] Gop ho so benh nhan trung                          |
+------------------------------------------------------------------+
|                                                                   |
| +--- HO SO CHINH (surviving) ---------  [Chon lam chinh]------+ |
| | [Avatar] NGUYEN VAN A                                        | |
| |          PAT2603150001 | Nam | 36 tuoi                       | |
| |          CCCD: 079090012345                                  | |
| |          SDT: 0901234567                                     | |
| |          Luot kham: 15 | Don thuoc: 8 | XN: 12              | |
| +--------------------------------------------------------------+ |
|                                                                   |
|                    <===  GOP VE  ===>                              |
|                                                                   |
| +--- HO SO PHU (deprecated) ----------  [Chon lam chinh]------+ |
| | [Avatar] NGUYEN VAN A                                        | |
| |          PAT2603160002 | Nam | 36 tuoi                       | |
| |          CCCD: (khong co)                                    | |
| |          SDT: 0901234567                                     | |
| |          Luot kham: 3 | Don thuoc: 1 | XN: 2               | |
| +--------------------------------------------------------------+ |
|                                                                   |
| +--- SO SANH TRUONG KHAC NHAU --------------------------------+  |
| | Truong      | Ho so 1           | Ho so 2                   |  |
| | CCCD        | 079090012345 [v]  | (trong)                   |  |
| | Email       | a@email.com  [v]  | b@email.com               |  |
| | Dia chi     | Q1, HCM      [v]  | Q3, HCM                  |  |
| +--------------------------------------------------------------+ |
|                                                                   |
| [!] CANH BAO: Hanh dong nay KHONG THE HOAT NGUOC.                |
| Tat ca du lieu tu ho so phu se duoc chuyen sang ho so chinh.      |
|                                                                   |
| Nhap "GOP HO SO" de xac nhan: [________________]                 |
|                                                                   |
|                              [Huy]  [Xac nhan gop ho so]         |
+------------------------------------------------------------------+
```

**Double confirmation:**
1. Nguoi dung phai gox chinh xac cum tu "GOP HO SO" vao input
2. Nhan nut "Xac nhan gop ho so"
3. Dialog xac nhan lan 2: "Ban chac chan muon gop PAT2603160002 vao PAT2603150001? Hanh dong nay khong the hoat nguoc."

---

## 5. Component Specifications

### 5.1 PatientBanner

Component sticky header hien thi thong tin benh nhan. Xuat hien tren moi trang con cua benh nhan.

**Props:**

```typescript
interface PatientBannerProps {
  patient: {
    id: string;
    patientCode: string;
    fullName: string;
    dateOfBirth: string;       // ISO date
    gender: 'NAM' | 'NU' | 'KHAC';
    phoneNumber?: string;
    photoUrl?: string;
    status: PatientStatus;
    bloodType?: string;
    nkda: boolean;
  };
  insurance?: {
    cardNumber: string;
    expiryDate: string;
    status: 'ACTIVE' | 'EXPIRED' | 'EXPIRING';
    copayRate: number;
  };
  allergies: Array<{
    allergen: string;
    severity: 'NHE' | 'TRUNG_BINH' | 'NANG' | 'DE_DOA_TINH_MANG';
    allergyType: string;
  }>;
  tags: Array<{
    name: string;
    color: string;
    icon?: string;
  }>;
  actions?: {
    onEdit?: () => void;
    onPrint?: () => void;
    onCreateEncounter?: () => void;
    onSchedule?: () => void;
  };
}
```

**States:**

| State | Mo ta | Visual |
|-------|-------|--------|
| Default | Hien thi binh thuong | Xem wireframe |
| With critical allergy | Co di ung de doa tinh mang | Allergy banner do dam, khong dismiss |
| With severe allergy | Co di ung nang | Allergy banner do nhat |
| NKDA | Khong co di ung da biet | Badge xanh "NKDA" |
| No allergy info | Chua ghi nhan di ung | Badge xam "Chua ghi nhan di ung" |
| BHYT expired | The BHYT het han | Badge do "Het han" |
| BHYT expiring | The BHYT sap het (<30 ngay) | Badge vang "Sap het han" |
| Deceased | Benh nhan da tu vong | Banner den, overlay ban trong |
| Blocked | Benh nhan bi chan | Banner cam canh bao |
| Loading | Dang tai du lieu | Skeleton placeholder |

**Responsive:**
- Desktop (>=1280px): Full layout 1 dong
- Tablet (768-1279px): Stack 2 dong (thong tin co ban dong 1, di ung + actions dong 2)
- Mobile (<768px): Rut gon chi ten + ma BN + icon di ung canh bao

### 5.2 PatientSearchBar

Thanh tim kiem benh nhan tren man hinh danh sach.

```typescript
interface PatientSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (query: string) => void;
  placeholder?: string;           // Mac dinh: "Tim theo ten, ma BN, CCCD, SDT..."
  recentSearches?: string[];       // 5 tim kiem gan nhat
  isLoading?: boolean;
  autoFocus?: boolean;
}
```

**Behavior:**
- Debounce 300ms truoc khi trigger search
- Hien thi recent searches khi focus vao input rong
- Hien thi suggestions khi nhap (live search results, max 5)
- Clear button (X) khi co text
- Keyboard: Enter de search, Esc de clear, Up/Down de navigate suggestions

### 5.3 PatientCard (danh sach)

Card toi gian hien thi trong ket qua tim kiem hoac duplicate detection.

```typescript
interface PatientCardProps {
  patient: {
    id: string;
    patientCode: string;
    fullName: string;
    dateOfBirth: string;
    gender: string;
    photoUrl?: string;
    status: PatientStatus;
  };
  variant: 'compact' | 'detailed';   // compact: 1 dong, detailed: card
  onClick?: () => void;
  selected?: boolean;
  matchScore?: number;               // 0-100, dung cho duplicate detection
}
```

### 5.4 InsuranceCard

Card hien thi thong tin bao hiem.

```typescript
interface InsuranceCardProps {
  insurance: {
    id: string;
    type: 'BHYT' | 'TU_NHAN';
    cardNumber: string;
    issuer?: string;
    primaryCareFacility?: string;
    effectiveDate?: string;
    expiryDate?: string;
    copayRate?: number;
    isPrimary: boolean;
    status: 'ACTIVE' | 'EXPIRED' | 'SUSPENDED';
    verified: boolean;
  };
  onEdit?: () => void;
  onDelete?: () => void;
  onVerify?: () => void;
}
```

**Visual indicators:**
- Status badge: ACTIVE (xanh), EXPIRED (do), SUSPENDED (vang)
- Verified icon: Check xanh khi da xac minh, icon xam "Chua xac minh" khi chua
- Expiring warning: Banner vang nho khi con 30 ngay
- Primary badge: "Chinh" khi isPrimary = true

### 5.5 AllergyCard

```typescript
interface AllergyCardProps {
  allergy: {
    id: string;
    allergen: string;
    allergyType: 'THUOC' | 'THUC_PHAM' | 'HOA_CHAT' | 'MOI_TRUONG' | 'LATEX' | 'KHAC';
    severity: 'NHE' | 'TRUNG_BINH' | 'NANG' | 'DE_DOA_TINH_MANG';
    clinicalStatus: 'ACTIVE' | 'INACTIVE' | 'CONFIRMED' | 'UNCONFIRMED';
    reaction: string;
    onsetDate?: string;
  };
  onEdit?: () => void;
}
```

**Visual:**
- Left border color theo severity: DO dam (De doa tinh mang), CAM (Nang), VANG (Trung binh), XANH (Nhe)
- Icon tuong ung loai di ung: Pill (Thuoc), Apple (Thuc pham), Flask (Hoa chat), Tree (Moi truong), Hand (Latex)
- Severity badge noi bat trong card

### 5.6 MedicalHistoryCard

```typescript
interface MedicalHistoryCardProps {
  history: {
    id: string;
    conditionName: string;
    icd10Code?: string;
    onsetDate?: string;
    clinicalStatus: 'DANG_DIEU_TRI' | 'DA_KHOI' | 'MAN_TINH' | 'KHONG_RO';
    treatingFacility?: string;
    note?: string;
  };
  onEdit?: () => void;
}
```

**Status badges:**
- DANG_DIEU_TRI: Badge tim "Dang dieu tri"
- DA_KHOI: Badge xanh la "Da khoi"
- MAN_TINH: Badge cam "Man tinh"
- KHONG_RO: Badge xam "Khong ro"

### 5.7 TimelineEvent

```typescript
interface TimelineEventProps {
  event: {
    id: string;
    type: 'ENCOUNTER' | 'LAB_ORDER' | 'PRESCRIPTION' | 'PROCEDURE' | 'ADMISSION' | 'DISCHARGE';
    timestamp: string;
    title: string;
    summary: string;
    provider?: string;
    detailUrl: string;
  };
}
```

### 5.8 AddressSelector (Cascading)

Component chon dia chi 4 cap hanh chinh.

```typescript
interface AddressSelectorProps {
  value: {
    provinceCode?: string;
    districtCode?: string;
    wardCode?: string;
    street?: string;
  };
  onChange: (value: AddressValue) => void;
  errors?: {
    provinceCode?: string;
    districtCode?: string;
    wardCode?: string;
    street?: string;
  };
  required?: boolean;
}
```

**Behavior:**
- 3 Combobox lien dong + 1 Input text
- Chon Tinh/TP => load danh sach Quan/Huyen => chon => load Phuong/Xa
- Khi thay doi Tinh/TP: reset Quan/Huyen va Phuong/Xa
- Combobox co the search (typing to filter)
- Hien thi "Dang tai..." khi loading options

### 5.9 DuplicateWarningBanner

```typescript
interface DuplicateWarningBannerProps {
  type: 'exact' | 'similar';         // exact: CCCD trung, similar: ten+ngay sinh tuong tu
  duplicates: Array<{
    id: string;
    patientCode: string;
    fullName: string;
    dateOfBirth: string;
    gender: string;
    matchScore: number;
    matchReason: string;              // "CCCD trung", "Ho ten + Ngay sinh trung", "SDT trung"
  }>;
  onViewPatient: (id: string) => void;
  onDismiss?: () => void;             // Chi co voi type 'similar'
}
```

**Visual:**
- `exact`: Banner DO, khong dismiss duoc. Text: "Ho so benh nhan voi CCCD nay da ton tai."
- `similar`: Banner VANG, co nut dismiss. Text: "Tim thay N ho so tuong tu."
- Hien thi danh sach ho so tuong tu dang PatientCard compact

### 5.10 ConsentForm

```typescript
interface ConsentFormProps {
  type: 'TREATMENT' | 'PRIVACY';
  patient: { id: string; fullName: string; };
  purposes: Array<{
    id: string;
    label: string;
    required: boolean;             // KCB la bat buoc, khac la tuy chon
    defaultValue: boolean;
  }>;
  onSubmit: (consents: ConsentData[]) => void;
}
```

### 5.11 StatusBadge

Component badge hien thi trang thai benh nhan.

```typescript
interface StatusBadgeProps {
  status: PatientStatus;
  size?: 'sm' | 'md' | 'lg';
}

type PatientStatus =
  | 'HOAT_DONG'
  | 'DANG_DIEU_TRI'
  | 'XUAT_VIEN'
  | 'CHUYEN_VIEN'
  | 'TU_VONG'
  | 'KHONG_HOAT_DONG';
```

Moi status map den 1 mau va label tieng Viet:
- HOAT_DONG: xanh la "Hoat dong"
- DANG_DIEU_TRI: tim "Dang dieu tri"
- XUAT_VIEN: xam "Xuat vien"
- CHUYEN_VIEN: vang "Chuyen vien"
- TU_VONG: den "Tu vong"
- KHONG_HOAT_DONG: xam nhat "Khong hoat dong"

---

## 6. Interaction Patterns

### 6.1 User Flows

#### Flow 1: Le tan dang ky benh nhan moi

```
[Danh sach BN] --(click "Tao benh nhan moi")--> [Form tao BN]
                                                      |
                                                 Nhap CCCD/SDT
                                                      |
                                          +---- Kiem tra trung ----+
                                          |                        |
                                     Trung CCCD            Khong trung
                                          |                        |
                                   Banner DO chan           Tiep tuc nhap
                                   "Da ton tai"            cac truong khac
                                          |                        |
                                   [Xem ho so cu]          Nhan "Luu"
                                                               |
                                                        Validate Zod
                                                         |         |
                                                      Loi        OK
                                                       |          |
                                                Hien thi loi   Goi API
                                                scroll len       |
                                                truong loi   Thanh cong
                                                               |
                                                        [Chi tiet BN]
                                                        Toast xanh
```

#### Flow 2: Bac si xem tong quan benh nhan

```
[Danh sach BN] --(click ten BN hoac tim kiem)--> [Chi tiet BN - Tab Tong quan]
                                                       |
                                              Xem Patient Banner
                                              (di ung, BHYT, tags)
                                                       |
                                              Xem tong quan nhanh
                                              (tien su, thuoc, di ung)
                                                       |
                                     +---- Hanh dong tiep theo ----+
                                     |           |           |      |
                                 [Tao luot   [Xem tien  [Xem      [Xem
                                  kham moi]   su benh]   di ung]   timeline]
```

#### Flow 3: Le tan cap nhat thong tin bao hiem

```
[Chi tiet BN] --(Tab Bao hiem)--> [Danh sach bao hiem]
                                        |
                              +--- Hanh dong ---+
                              |                 |
                         [Them moi]        [Sua the cu]
                              |                 |
                        Dialog form         Dialog form
                        nhap thong tin      pre-fill du lieu
                              |                 |
                         Validate           Validate
                              |                 |
                         Luu thanh cong     Luu thanh cong
                              |                 |
                         Toast xanh         Toast xanh
                         Refresh list       Refresh list
```

### 6.2 Form Validation

#### Client-side Validation (Zod)

Moi form su dung Zod schema cho validation. Validation chay khi:
1. **On blur**: Validate truong vua roi focus (truong hop tung truong)
2. **On submit**: Validate toan bo form truoc khi gui
3. **On change** (sau lan submit loi dau tien): Validate realtime de xoa loi khi nguoi dung sua

#### Error Display

- **Field-level error**: Text do 12px duoi input, icon canh bao tam giac nho ben trai
- **Form-level error**: Banner do o dau form khi co loi nghiem trong (vd: trung CCCD)
- **Auto-scroll**: Khi submit co loi, scroll den truong loi dau tien va focus vao no
- **Error count**: Hien thi so loi tren nut submit: "Luu (3 loi)"

```
+--- Field co loi -----------------------+
| Label *                                |
| +------------------------------------+ |
| | Gia tri khong hop le        [!]    | | <-- border do
| +------------------------------------+ |
| [!] Vui long nhap dung dinh dang     | | <-- text do 12px
+----------------------------------------+
```

#### Zod Schema vi du cho Patient Form

```typescript
const patientFormSchema = z.object({
  lastName: z.string()
    .min(1, 'Ho la truong bat buoc')
    .max(100, 'Ho khong qua 100 ky tu')
    .regex(/^[\p{L}\s]+$/u, 'Ho chi chua chu cai va khoang trang'),

  firstName: z.string()
    .min(1, 'Ten la truong bat buoc')
    .max(150, 'Ten khong qua 150 ky tu')
    .regex(/^[\p{L}\s]+$/u, 'Ten chi chua chu cai va khoang trang'),

  dateOfBirth: z.string()
    .refine(val => new Date(val) <= new Date(), 'Ngay sinh khong duoc lon hon hom nay')
    .refine(val => new Date(val) >= new Date('1900-01-01'), 'Ngay sinh khong hop le'),

  gender: z.enum(['NAM', 'NU', 'KHAC'], {
    required_error: 'Vui long chon gioi tinh',
  }),

  nationalId: z.string()
    .regex(/^(\d{9}|\d{12})$/, 'CCCD phai co 12 so hoac CMND co 9 so')
    .optional()
    .or(z.literal('')),

  phoneNumber: z.string()
    .regex(/^(0|\+84)[0-9]{9}$/, 'So dien thoai khong hop le. Vi du: 0901234567'),

  email: z.string()
    .email('Email khong hop le')
    .optional()
    .or(z.literal('')),

  address: z.object({
    provinceCode: z.string().min(1, 'Vui long chon Tinh/TP'),
    districtCode: z.string().min(1, 'Vui long chon Quan/Huyen'),
    wardCode: z.string().min(1, 'Vui long chon Phuong/Xa'),
    street: z.string().max(500).optional(),
  }),

  nationality: z.string().default('VN'),
});
```

### 6.3 Loading States

| Tinh huong | Component | Behavior |
|------------|-----------|----------|
| Danh sach dang tai | DataTable | 10 skeleton rows, header giu nguyen |
| Chi tiet BN dang tai | PatientBanner + Tabs | Skeleton cho banner, tab content |
| Tim kiem dang chay | SearchBar | Spinner icon thay the search icon |
| Form dang submit | Button | Spinner trong nut + disable nut + disable form |
| Tai anh len | Dropzone | Progress bar + % + ten file |
| Tai tai lieu len | Dropzone | Progress bar + % + ten file |
| Cascading dropdown | Combobox | "Dang tai..." text trong dropdown |

### 6.4 Error States

| Tinh huong | Visual | Hanh dong |
|------------|--------|-----------|
| API loi 500 | Toast do "Co loi xay ra, vui long thu lai" | Nut "Thu lai" |
| API loi 403 | Toast cam "Ban khong co quyen thuc hien hanh dong nay" | Khong co |
| API loi 404 | Full page: "Khong tim thay benh nhan" + illustration | Nut "Ve danh sach" |
| API loi 409 (duplicate) | Banner do tren form | Hien thi ho so trung |
| Network error | Toast do "Mat ket noi mang" | Tu dong retry khi co mang |
| Validation error | Inline field errors + scroll to first | Tu dong khi sua |
| Session expired | Modal: "Phien lam viec het han" | Nut "Dang nhap lai" |

### 6.5 Confirm Dialogs

Cac hanh dong nguy hiem bat buoc co confirm dialog:

| Hanh dong | Dialog content | Xac nhan |
|-----------|---------------|----------|
| Xoa bao hiem | "Ban co chac muon xoa thong tin bao hiem nay?" | [Huy] [Xoa] (do) |
| Thay doi trang thai TU_VONG | "Xac nhan benh nhan da tu vong? Hanh dong nay KHONG THE dao nguoc." + Nhap ngay mat + ICD-10 | [Huy] [Xac nhan] (do) |
| Gop ho so | Double confirm (xem Section 4.5) | Nhap text + 2 lan confirm |
| Thu hoi dong thuan | "Ban co chac muon thu hoi dong thuan nay?" + Nhap ly do | [Huy] [Thu hoi] |
| Roi trang co du lieu chua luu | "Ban co thay doi chua luu. Roi trang se mat du lieu." | [O lai] [Roi trang] |

### 6.6 Keyboard Shortcuts (Power Users)

| Phim tat | Man hinh | Hanh dong |
|----------|----------|-----------|
| `Ctrl+K` | Global | Mo Global Search |
| `/` | Danh sach BN | Focus vao thanh tim kiem |
| `n` | Danh sach BN | Mo form tao benh nhan moi |
| `e` | Chi tiet BN | Mo form chinh sua |
| `Esc` | Form/Dialog | Dong dialog / Xoa tim kiem |
| `Ctrl+S` | Form | Luu form (prevent default browser save) |
| `Tab` | Form | Di chuyen giua cac truong |
| `Shift+Tab` | Form | Di chuyen nguoc giua cac truong |

---

## 7. Responsive Design

### 7.1 Chien luoc Responsive

Desktop-first. Module Patient Administration duoc dung chu yeu tren desktop workstation (le tan, bac si tai phong kham). Tablet dung khi rounding (bac si di buong). Mobile khong phai target chinh cho module nay.

### 7.2 Desktop (>=1280px)

- Sidebar expanded (240px) hoac collapsed (64px)
- Form 2 cot
- DataTable day du cot
- Patient Banner 1 dong
- Tab noi dung full width

### 7.3 Tablet (768px - 1279px)

| Thanh phan | Thay doi |
|------------|----------|
| Sidebar | Thu gon thanh bottom navigation bar hoac hamburger menu |
| Form | 1 cot (stacked) |
| DataTable | An bot cot (chi hien: Ma BN, Ho ten, Ngay sinh, GT, Trang thai, Hanh dong). Swipe de xem them cot |
| Patient Banner | 2 dong: dong 1 thong tin, dong 2 di ung + actions |
| Tabs | Scrollable horizontal tabs |
| Dialog | Full-screen sheet thay vi centered dialog |
| Search | Full width, khong co sidebar |
| Touch target | Toi thieu 44x44px cho tat ca interactive elements |

### 7.4 Mobile (<768px) — Limited Support

Module nay khong thiet ke day du cho mobile. Chi ho tro:
- Xem danh sach benh nhan (read-only)
- Tim kiem benh nhan
- Xem tong quan ho so (Patient Banner + Summary tab)
- Khong ho tro tao/sua benh nhan tren mobile (do do phuc tap cua form)

---

## 8. Accessibility (WCAG 2.1 AA)

### 8.1 Checklist chung

| Tieu chi | WCAG | Yeu cau | Ap dung |
|----------|------|---------|---------|
| Color contrast | 1.4.3 | Toi thieu 4.5:1 cho text thuong, 3:1 cho text lon | Tat ca text, labels, placeholders |
| Color not sole indicator | 1.4.1 | Mau sac khong phai phuong tien duy nhat truyen dat thong tin | Status badges co text + color, alert banners co icon + color |
| Focus visible | 2.4.7 | Focus indicator ro rang | Ring xanh 2px quanh element duoc focus |
| Keyboard navigation | 2.1.1 | Moi chuc nang truy cap duoc bang keyboard | Tab order logic, Enter de submit, Esc de dong |
| Form labels | 1.3.1 | Moi input co label lien ket | `<Label htmlFor>` cho moi form field |
| Error identification | 3.3.1 | Loi duoc mo ta ro rang | Text loi duoi truong, icon loi, aria-invalid |
| Touch target | 2.5.8 | Toi thieu 44x44px | Buttons, links, checkboxes, radio buttons |
| Text resize | 1.4.4 | Ho tro zoom 200% khong mat noi dung | Layout flexible, khong fixed width |
| Reduced motion | 2.3.3 | Ton trong `prefers-reduced-motion` | Tat animation khi user chon |
| Screen reader | 4.1.2 | ARIA labels cho moi interactive element | aria-label, aria-describedby, role |

### 8.2 Chi tiet ARIA cho cac component chinh

**PatientBanner:**
```html
<section aria-label="Thong tin benh nhan" role="banner">
  <h1>Nguyen Van A</h1>
  <p aria-label="Ma benh nhan">PAT2603150001</p>
  <!-- Di ung banner -->
  <div role="alert" aria-live="assertive" aria-label="Canh bao di ung">
    DI UNG: Penicillin (De doa tinh mang)
  </div>
</section>
```

**DataTable:**
```html
<table role="table" aria-label="Danh sach benh nhan">
  <thead>
    <tr>
      <th scope="col" aria-sort="ascending">Ho ten</th>
      <!-- ... -->
    </tr>
  </thead>
  <tbody>
    <tr aria-label="Benh nhan Nguyen Van A, ma PAT2603150001">
      <!-- ... -->
    </tr>
  </tbody>
</table>
```

**Form Validation:**
```html
<div>
  <label htmlFor="phone">So dien thoai *</label>
  <input
    id="phone"
    aria-required="true"
    aria-invalid="true"
    aria-describedby="phone-error"
  />
  <p id="phone-error" role="alert">
    So dien thoai khong hop le
  </p>
</div>
```

**Alert Banners:**
- Di ung De doa tinh mang: `role="alert"` + `aria-live="assertive"` — doc ngay lap tuc
- Di ung Nang: `role="alert"` + `aria-live="polite"` — doc khi ranh
- Duplicate warning: `role="status"` + `aria-live="polite"`

**Tabs:**
```html
<div role="tablist" aria-label="Thong tin benh nhan">
  <button role="tab" aria-selected="true" aria-controls="tab-summary">Tong quan</button>
  <button role="tab" aria-selected="false" aria-controls="tab-demographics">Ca nhan</button>
  <!-- ... -->
</div>
<div role="tabpanel" id="tab-summary" aria-labelledby="...">
  <!-- Content -->
</div>
```

### 8.3 Skip Links

Dau trang co skip links an cho screen reader:
- "Chuyen den noi dung chinh"
- "Chuyen den navigation"
- "Chuyen den tim kiem"

### 8.4 Color Blindness Support

Moi noi dung truyen dat bang mau sac deu co bo sung them:
- **Status badges**: Text label + mau nen (khong chi mau)
- **Alert banners**: Icon hinh dang khac nhau + mau (tam giac canh bao, tron thong tin, check thanh cong)
- **Allergy severity**: Icon so luong dau cham than: `!!!` (De doa tinh mang), `!!` (Nang), `!` (Trung binh), `i` (Nhe) — ngoai mau sac
- **Insurance status**: Text "Con han", "Het han" — ngoai badge mau
- **Form errors**: Icon tam giac + text mo ta — ngoai border do

---

## 9. Vietnamese Localization (Dac thu UI tieng Viet)

### 9.1 Ten nguoi Viet

- **Thu tu hien thi**: Ho truoc, Ten sau (Nguyen Van A) — KHONG dao thanh A Nguyen Van
- **Tach truong**: Tach thanh 2 truong: "Ho" (lastName) va "Ten dem va Ten" (firstName). Ly do: nguoi Viet thuong co ten dem (ten lot), viec tach "ho" rieng giup sap xep theo ho
- **Auto-capitalize**: Tu dong viet hoa chu cai dau moi tu khi nguoi dung nhap
- **Sap xep**: Sap xep theo Ho truoc, sau do Ten (khong phai alphabetical theo ten nhu phuong Tay)
- **Tim kiem khong dau**: Bat buoc ho tro tim kiem khong dau. "nguyen van a" phai tim duoc "Nguyen Van A". Su dung Elasticsearch ICU folding

### 9.2 Dia chi Viet Nam

- **4 cap hanh chinh**: Tinh/Thanh pho > Quan/Huyen/Thi xa > Phuong/Xa/Thi tran > So nha/Duong
- **Thu tu hien thi (doc)**: So nha, Duong, Phuong/Xa, Quan/Huyen, Tinh/TP (tu nho den lon)
- **Thu tu hien thi (tren form)**: Tinh/TP truoc > Quan/Huyen > Phuong/Xa > So nha (cascading tu lon den nho de cascading dropdown hoat dong logic)
- **Danh muc hanh chinh**: Load tu API `/api/v1/reference/provinces`, districts, wards. Du lieu theo QCVN 01:2025/BYT Phu luc E

### 9.3 So dien thoai

- Format hien thi: 0901-234-567 (nhom 4-3-3 sau so 0)
- Format luu: +84901234567 (E.164)
- Input mask: cho phep nhap 0901234567 hoac +84901234567
- Prefix Viet Nam mac dinh: +84

### 9.4 CCCD/CMND

- CCCD moi: 12 so (tu 2021)
- CMND cu: 9 so (van con su dung)
- Hien thi: nhom 3 so de doc (079 090 012 345)
- Label tren form: "CCCD/CMND" — chap nhan ca 2 loai

### 9.5 Ngay thang

- Format hien thi: dd/MM/yyyy (15/03/2026) — chuan Viet Nam
- Format luu: ISO 8601 (2026-03-15)
- DatePicker: Calendar bat dau tu thu Hai (Mon), khong phai Chu Nhat
- Tuoi: Hien thi "36 tuoi" ben canh ngay sinh

### 9.6 Tien te va So

- Phan cach hang nghi: dau cham (1.000.000)
- Phan cach thap phan: dau phay (3,5%)
- Tien te: VND, ky hieu d hoac dong, hien thi sau so (100.000d)

### 9.7 Dan toc va Ton giao

- 54 dan toc Viet Nam: Kinh, Tay, Thai, Muong, Khmer, Hoa, Nung, H'Mong, Dao, Gia Rai, ...
- Ton giao: Khong ton giao, Phat giao, Cong giao, Tin lanh, Cao Dai, Hoa Hao, Hoi giao, Khac
- Combobox co the search

### 9.8 i18n Structure (next-intl)

```
/messages/
  vi/
    patient.json          # Module Patient
    common.json           # Common labels
    validation.json       # Validation messages
  en/
    patient.json
    common.json
    validation.json
```

Vi du file `vi/patient.json`:
```json
{
  "pageTitle": "Quan ly benh nhan",
  "createNew": "Tao benh nhan moi",
  "searchPlaceholder": "Tim theo ten, ma benh nhan, CCCD, so dien thoai...",
  "tabs": {
    "summary": "Tong quan",
    "demographics": "Thong tin ca nhan",
    "insurance": "Bao hiem",
    "medicalHistory": "Tien su benh",
    "familyHistory": "Tien su gia dinh",
    "allergies": "Di ung",
    "medications": "Thuoc dang dung",
    "documents": "Tai lieu",
    "consents": "Dong thuan",
    "notes": "Ghi chu",
    "timeline": "Timeline"
  },
  "fields": {
    "lastName": "Ho",
    "firstName": "Ten dem va Ten",
    "dateOfBirth": "Ngay sinh",
    "gender": "Gioi tinh",
    "nationalId": "CCCD/CMND",
    "phoneNumber": "So dien thoai",
    "email": "Email"
  },
  "gender": {
    "NAM": "Nam",
    "NU": "Nu",
    "KHAC": "Khac"
  },
  "status": {
    "HOAT_DONG": "Hoat dong",
    "DANG_DIEU_TRI": "Dang dieu tri",
    "XUAT_VIEN": "Xuat vien",
    "CHUYEN_VIEN": "Chuyen vien",
    "TU_VONG": "Tu vong",
    "KHONG_HOAT_DONG": "Khong hoat dong"
  },
  "allergy": {
    "nkda": "Khong co di ung thuoc da biet (NKDA)",
    "notRecorded": "Chua ghi nhan di ung",
    "severity": {
      "NHE": "Nhe",
      "TRUNG_BINH": "Trung binh",
      "NANG": "Nang",
      "DE_DOA_TINH_MANG": "De doa tinh mang"
    }
  }
}
```

---

## 10. Shadcn/UI Component Mapping

Danh sach shadcn/ui components duoc su dung va customization can thiet.

| shadcn Component | Su dung cho | Customization |
|------------------|-------------|---------------|
| `Button` | CTA, form actions | Them variant `destructive-outline` cho xoa |
| `Input` | Form text inputs | Them input mask cho SDT, CCCD, BHYT |
| `Select` | Dropdown chon don | Khong can custom nhieu |
| `Combobox` | Tinh/TP, Dan toc, ICD-10 | Ho tro search, async loading |
| `Calendar` / `DatePicker` | Ngay sinh, Ngay BH | Format dd/MM/yyyy, bat dau tu thu Hai |
| `RadioGroup` | Gioi tinh | Horizontal layout |
| `Checkbox` | Bulk select, dong thuan | Khong can custom |
| `Table` | Danh sach BN, Thuoc, XN | Them sorting, pagination, skeleton rows |
| `Tabs` | Tab chi tiet benh nhan | Scrollable horizontal tren tablet |
| `Dialog` | Confirm, form popup | Full-screen sheet tren mobile |
| `Sheet` | Side panel (tablet) | Dung cho filter panel tren mobile |
| `Badge` | Status, tags | Them variant cho moi trang thai va tag |
| `Avatar` | Anh benh nhan | Fallback initials |
| `Card` | Section containers | Them variant co left border color (di ung) |
| `Skeleton` | Loading states | Match layout cua content dang tai |
| `Toast` | Notifications | 4 variant: success, error, warning, info |
| `Tooltip` | Help text, truncated text | Delay 300ms |
| `DropdownMenu` | Action menus | Khong can custom nhieu |
| `AlertDialog` | Confirm nguy hiem | Destructive variant |
| `Breadcrumb` | Navigation context | Auto-generate tu route |
| `ScrollArea` | Long lists, timeline | Smooth scrolling |
| `Separator` | Section dividers | Mau neutral-200 |
| `Collapsible` | Form sections | Arrow icon + animated |
| `Progress` | Upload progress | Determinate |
| `Command` | Global Search (Ctrl+K) | Custom result categories |

---

## 11. Usability Testing Plan

### 11.1 Test Scenarios

| STT | Scenario | Vai tro | Metric | Target |
|-----|----------|---------|--------|--------|
| 1 | Dang ky benh nhan moi voi thong tin co ban | Le tan | Task completion time | <120 giay |
| 2 | Tim kiem benh nhan theo ten (co dau tieng Viet) | Le tan | Time to first result | <3 giay |
| 3 | Tim kiem benh nhan theo ma BN | Le tan | Time to find | <5 giay |
| 4 | Xem tong quan ho so benh nhan | Bac si | Time to find allergy info | <5 giay |
| 5 | Them thong tin di ung moi | Bac si | Task completion time | <30 giay |
| 6 | Them thong tin bao hiem BHYT | Le tan | Task completion time | <45 giay |
| 7 | Cap nhat dia chi benh nhan | Le tan | Task completion time | <30 giay |
| 8 | Nhan biet benh nhan co di ung de doa tinh mang | Bac si | Accuracy | 100% |
| 9 | Phat hien the BHYT het han | Le tan | Accuracy | 100% |
| 10 | Navigate giua cac tab chi tiet benh nhan | All | Error rate | <5% |

### 11.2 Thanh cong Metrics

| Metric | Target | Cach do |
|--------|--------|---------|
| SUS Score | >75 (Above average) | Khao sat sau moi sprint |
| Task completion rate | >95% | Quan sat usability test |
| Error rate (form submission) | <3% | Analytics event tracking |
| Time to register new patient | <120 giay | Task timing |
| Time to find patient | <5 giay | Task timing |
| Allergy recognition rate | 100% | Critical safety metric |
| WCAG AA compliance | 100% | Automated + manual audit |

---

## 12. Implementation Notes cho Frontend Team

### 12.1 Folder Structure (Next.js App Router)

```
src/
  app/
    (dashboard)/
      patients/
        page.tsx                    # Danh sach BN (/patients)
        new/
          page.tsx                  # Tao BN moi (/patients/new)
        [id]/
          page.tsx                  # Chi tiet BN (/patients/:id)
          edit/
            page.tsx                # Sua BN (/patients/:id/edit)
          layout.tsx                # Layout co PatientBanner sticky

  components/
    patient/
      patient-banner.tsx
      patient-search-bar.tsx
      patient-card.tsx
      patient-form.tsx              # Shared form cho create/edit
      patient-table.tsx
      patient-status-badge.tsx
      patient-tag-badge.tsx
      duplicate-warning-banner.tsx
    patient-detail/
      tab-summary.tsx
      tab-demographics.tsx
      tab-insurance.tsx
      tab-emergency-contacts.tsx
      tab-medical-history.tsx
      tab-family-history.tsx
      tab-allergies.tsx
      tab-medications.tsx
      tab-documents.tsx
      tab-consents.tsx
      tab-notes.tsx
      tab-timeline.tsx
    shared/
      address-selector.tsx          # Cascading dia chi
      allergy-card.tsx
      allergy-banner.tsx
      insurance-card.tsx
      medical-history-card.tsx
      timeline-event.tsx

  lib/
    validations/
      patient.schema.ts             # Zod schemas
    hooks/
      use-patients.ts                # TanStack Query hooks
      use-patient-detail.ts
      use-address-data.ts            # Hook load danh muc dia chi
```

### 12.2 State Management

- **Server state**: TanStack Query cho tat ca API calls (danh sach, chi tiet, search)
- **Form state**: React Hook Form + Zod resolver
- **UI state**: Zustand cho sidebar collapse, active tab, recent searches
- **URL state**: Search params cho filters, pagination, active tab (`?tab=allergies&page=2`)

### 12.3 Performance

- **Danh sach benh nhan**: Pagination server-side (khong load het). TanStack Query cache 5 phut.
- **Tim kiem**: Debounce 300ms. Elasticsearch query. Abort previous request khi nhap tiep.
- **Chi tiet benh nhan**: Load tab content lazy (chi load khi click tab). Prefetch tab tiep theo.
- **Cascading address**: Cache danh muc tinh/TP (it thay doi). Load quan/huyen on-demand.
- **Anh benh nhan**: Lazy load. Hien thi placeholder (initials) truoc. Load thumbnail (100x100) truoc, full image khi click.
- **Timeline**: Infinite scroll (load 20 events/lan). Virtualized list neu danh sach dai.

---

## Phu luc A: Patient Status State Machine

```
                          +---> CHUYEN_VIEN ---+
                          |                     |
HOAT_DONG ---> DANG_DIEU_TRI ---> XUAT_VIEN ---> HOAT_DONG
                          |
                          +---> TU_VONG (irreversible)

Bat ky ---> KHONG_HOAT_DONG (admin deactivate)
```

## Phu luc B: Alert Hierarchy

```
Level 1 (Critical/Life-threatening):
  - Di ung De doa tinh mang          -> Banner DO dam, role="alert", khong dismiss
  - Benh nhan da tu vong             -> Banner DEN, overlay toan trang

Level 2 (Urgent):
  - The BHYT het han                 -> Badge DO tren Insurance section
  - Benh nhan bi chan (Post-MVP)     -> Banner CAM, role="alert"

Level 3 (Warning):
  - Di ung Nang                      -> Banner DO nhat
  - The BHYT sap het han (30 ngay)   -> Badge VANG
  - Ho so trung nghi ngo             -> Banner VANG
  - Benh nhan dang co encounter      -> Banner VANG (khi edit)

Level 4 (Info):
  - NKDA xac nhan                    -> Badge xanh la nho
  - Chua ghi nhan di ung             -> Badge xam
  - BH chua xac minh                 -> Badge xam
  - Ghi chu binh thuong              -> Khong co highlight
```
