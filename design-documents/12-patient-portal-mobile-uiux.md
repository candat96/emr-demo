# Module 12: Cong benh nhan & Mobile — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-18 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System Foundation — Patient-Facing

### 1.1 Triet ly thiet ke

Module 12 la giao dien danh cho **benh nhan** — khac voi giao dien lam sang (clinical UI) danh cho bac si/dieu duong. Triet ly thiet ke:

- **Than thien, am ap**: Khong dung ngon ngu y khoa phuc tap. Mau sac mem mai, bo cuc thoang.
- **Don gian toi da**: Moi man hinh chi co 1 nhiem vu chinh. Giam cognitive load cho nguoi dung khong ranh cong nghe.
- **Mobile-first**: 80%+ nguoi dung truy cap qua dien thoai. Thiet ke cho man hinh nho truoc, mo rong len tablet/desktop sau.
- **Inclusive**: Ho tro nguoi cao tuoi (font lon, contrast cao), nguoi khuyet tat (screen reader, keyboard nav), nguoi co tech literacy thap.
- **Tin cay**: Benh nhan can cam giac an toan khi xem du lieu suc khoe. Giao dien phai the hien su chuyen nghiep va bao mat.

### 1.2 Color Palette — Patient Portal

Mau sac mem mai hon clinical UI, su dung tong am va tin cay.

#### Mau chinh (Primary — Tenant Customizable)

```css
/* Brand / Primary — mac dinh xanh duong tin cay, tenant co the thay doi */
--pp-primary-50: #EFF6FF;
--pp-primary-100: #DBEAFE;
--pp-primary-200: #BFDBFE;
--pp-primary-300: #93C5FD;
--pp-primary-400: #60A5FA;
--pp-primary-500: #3B82F6;   /* Primary default */
--pp-primary-600: #2563EB;   /* Primary hover */
--pp-primary-700: #1D4ED8;   /* Primary active */
--pp-primary-800: #1E40AF;
--pp-primary-900: #1E3A8A;
```

#### Mau phu (Secondary — Accent)

```css
/* Teal — su dung cho health/wellness, bieu do suc khoe */
--pp-secondary-50: #F0FDFA;
--pp-secondary-100: #CCFBF1;
--pp-secondary-200: #99F6E4;
--pp-secondary-300: #5EEAD4;
--pp-secondary-400: #2DD4BF;
--pp-secondary-500: #14B8A6;  /* Secondary default */
--pp-secondary-600: #0D9488;  /* Secondary hover */
--pp-secondary-700: #0F766E;
```

#### Mau nen va text

```css
--pp-bg-primary: #FFFFFF;        /* Nen chinh */
--pp-bg-secondary: #F8FAFC;     /* Nen phu, sections */
--pp-bg-tertiary: #F1F5F9;      /* Nen card inactive */
--pp-bg-warm: #FFFBEB;          /* Nen am — tips, goi y */
--pp-bg-health: #F0FDF4;        /* Nen suc khoe tot */

--pp-text-primary: #1E293B;     /* Text chinh */
--pp-text-secondary: #475569;   /* Text phu */
--pp-text-muted: #94A3B8;       /* Text mo — placeholder, metadata */
--pp-text-inverse: #FFFFFF;     /* Text tren nen toi */

--pp-border-light: #E2E8F0;     /* Border nhe */
--pp-border-default: #CBD5E1;   /* Border mac dinh */
```

#### Mau trang thai & canh bao (Patient-friendly)

```css
/* Trang thai ket qua xet nghiem — patient-friendly labels */
--pp-result-normal: #16A34A;       /* Binh thuong — xanh la */
--pp-result-normal-bg: #F0FDF4;
--pp-result-attention: #CA8A04;    /* Can chu y — vang */
--pp-result-attention-bg: #FEFCE8;
--pp-result-abnormal: #DC2626;     /* Bat thuong — do */
--pp-result-abnormal-bg: #FEF2F2;

/* Trang thai lich hen */
--pp-apt-confirmed: #16A34A;       /* Da xac nhan */
--pp-apt-confirmed-bg: #F0FDF4;
--pp-apt-pending: #CA8A04;         /* Cho xac nhan */
--pp-apt-pending-bg: #FEFCE8;
--pp-apt-cancelled: #DC2626;       /* Da huy */
--pp-apt-cancelled-bg: #FEF2F2;
--pp-apt-completed: #6B7280;       /* Da kham */
--pp-apt-completed-bg: #F9FAFB;

/* Trang thai thanh toan */
--pp-pay-unpaid: #DC2626;          /* Chua thanh toan */
--pp-pay-unpaid-bg: #FEF2F2;
--pp-pay-processing: #CA8A04;      /* Dang xu ly */
--pp-pay-processing-bg: #FEFCE8;
--pp-pay-paid: #16A34A;            /* Da thanh toan */
--pp-pay-paid-bg: #F0FDF4;
--pp-pay-refunded: #6B7280;        /* Da hoan tien */

/* Tuan thu uong thuoc */
--pp-med-taken: #16A34A;           /* Da uong */
--pp-med-skipped: #CA8A04;         /* Bo qua */
--pp-med-missed: #DC2626;          /* Quen uong */

/* Thong bao */
--pp-notif-unread: #3B82F6;        /* Chua doc */
--pp-notif-unread-bg: #EFF6FF;
--pp-notif-urgent: #DC2626;        /* Khan cap */
--pp-notif-urgent-bg: #FEF2F2;
```

#### Dark Mode (tuy chon cho benh nhan)

```css
[data-theme="dark"] {
  --pp-bg-primary: #0F172A;
  --pp-bg-secondary: #1E293B;
  --pp-bg-tertiary: #334155;
  --pp-text-primary: #F1F5F9;
  --pp-text-secondary: #CBD5E1;
  --pp-text-muted: #64748B;
  --pp-border-light: #334155;
  --pp-border-default: #475569;
}
```

### 1.3 Typography — Patient Portal

Font lon hon clinical UI. Uu tien readability cho moi lua tuoi.

```css
--pp-font-primary: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
--pp-font-mono: 'JetBrains Mono', 'Fira Code', monospace;

/* Type Scale — lon hon clinical UI 1 bac */
--pp-text-xs: 0.8125rem;    /* 13px — metadata nho nhat */
--pp-text-sm: 0.9375rem;    /* 15px — labels, captions */
--pp-text-base: 1.0625rem;  /* 17px — body text chinh */
--pp-text-lg: 1.1875rem;    /* 19px — emphasis */
--pp-text-xl: 1.375rem;     /* 22px — section headings */
--pp-text-2xl: 1.625rem;    /* 26px — page headings */
--pp-text-3xl: 2rem;        /* 32px — hero text, ten benh nhan */

/* Font Weights */
--pp-font-normal: 400;
--pp-font-medium: 500;
--pp-font-semibold: 600;
--pp-font-bold: 700;

/* Line Heights — rong hon de de doc */
--pp-leading-tight: 1.3;
--pp-leading-normal: 1.6;
--pp-leading-relaxed: 1.75;
```

**Quy tac typography patient portal:**

| Muc dich | Size | Weight | Font |
|----------|------|--------|------|
| Ten benh nhan (header) | text-2xl (26px) | bold (700) | Inter |
| Page heading | text-2xl (26px) | semibold (600) | Inter |
| Section heading | text-xl (22px) | semibold (600) | Inter |
| Card title | text-lg (19px) | semibold (600) | Inter |
| Body text | text-base (17px) | normal (400) | Inter |
| Button label | text-base (17px) | semibold (600) | Inter |
| Label / Caption | text-sm (15px) | medium (500) | Inter |
| Metadata (ngay, gio) | text-xs (13px) | normal (400) | Inter |
| Ma benh nhan, ma QR | text-sm (15px) | medium (500) | JetBrains Mono |

**Ho tro font size nguoi cao tuoi:**

```css
/* Default */
[data-font-size="default"] { font-size: 100%; }

/* Lon — cho nguoi cao tuoi hoac nguoi muon doc de hon */
[data-font-size="large"] { font-size: 118%; }

/* Rat lon — accessibility */
[data-font-size="extra-large"] { font-size: 135%; }
```

### 1.4 Spacing & Layout Tokens

```css
/* Spacing — 4px base, rong hon clinical UI */
--pp-space-1: 0.25rem;    /* 4px */
--pp-space-2: 0.5rem;     /* 8px */
--pp-space-3: 0.75rem;    /* 12px */
--pp-space-4: 1rem;       /* 16px */
--pp-space-5: 1.25rem;    /* 20px */
--pp-space-6: 1.5rem;     /* 24px */
--pp-space-8: 2rem;       /* 32px */
--pp-space-10: 2.5rem;    /* 40px */
--pp-space-12: 3rem;      /* 48px */

/* Border Radius — bo tron nhieu hon clinical UI de than thien */
--pp-radius-sm: 0.5rem;   /* 8px */
--pp-radius-md: 0.75rem;  /* 12px */
--pp-radius-lg: 1rem;     /* 16px */
--pp-radius-xl: 1.5rem;   /* 24px */
--pp-radius-full: 9999px; /* Pill shape */

/* Shadows — mem hon */
--pp-shadow-sm: 0 1px 3px rgb(0 0 0 / 0.06), 0 1px 2px rgb(0 0 0 / 0.04);
--pp-shadow-md: 0 4px 8px rgb(0 0 0 / 0.06), 0 2px 4px rgb(0 0 0 / 0.04);
--pp-shadow-lg: 0 12px 24px rgb(0 0 0 / 0.08), 0 4px 8px rgb(0 0 0 / 0.04);
--pp-shadow-card: 0 2px 8px rgb(0 0 0 / 0.05);

/* Touch Targets — toi thieu 48px cho mobile */
--pp-touch-min: 48px;
--pp-touch-comfortable: 56px;

/* Safe Areas — mobile */
--pp-safe-top: env(safe-area-inset-top);
--pp-safe-bottom: env(safe-area-inset-bottom);
--pp-bottom-nav-height: 64px;

/* Transitions */
--pp-transition-fast: 150ms ease-out;
--pp-transition-normal: 250ms ease-out;
--pp-transition-slow: 400ms ease-out;
```

### 1.5 Iconography

Su dung **Lucide Icons** (nhe, consistent, open-source) — phu hop voi shadcn/ui ecosystem.

| Khu vuc | Icon style | Size |
|---------|-----------|------|
| Bottom tab navigation | Filled (active), Outlined (inactive) | 24px |
| Card actions | Outlined | 20px |
| Inline text icons | Outlined | 16px |
| Empty state illustrations | Custom SVG | 120-160px |
| Notification type icons | Filled, color-coded | 24px |

---

## 2. User Personas

### 2.1 Persona chinh: Benh nhan tre (25-40 tuoi)

**Ten dai dien:** Nguyen Van Minh, 32 tuoi, nhan vien van phong

**Demographics:**
- Tech proficiency: Cao — su dung smartphone hang ngay, quen voi Grab, MoMo, Zalo
- Thiet bi: iPhone 14 / Samsung Galaxy S23
- Ket noi: 4G/WiFi on
- Ngon ngu: Tieng Viet

**Boi canh su dung:**
- Kham suc khoe dinh ky 1-2 lan/nam
- Muon xem ket qua xet nghiem nhanh, khong muon den benh vien chi de lay ket qua
- Dat lich kham online de khong phai xep hang
- Thanh toan qua MoMo/VNPay — khong mang tien mat

**Pain Points:**
- Goi dien dat lich mat thoi gian, hay bi may ban
- Den benh vien xep hang lau chi de lay ket qua XN
- Khong nho lich tai kham
- Khong biet tinh trang thanh toan

**Needs:**
- Dat lich trong 1-2 phut
- Push notification khi co ket qua XN
- Thanh toan 1 cham
- Xem lich su kham bat ky luc nao

**Quote:** *"Toi chi muon lam moi thu tren dien thoai, nhanh va gon."*

### 2.2 Persona phu: Nguoi cao tuoi (60+ tuoi)

**Ten dai dien:** Tran Thi Lan, 67 tuoi, nghi huu

**Demographics:**
- Tech proficiency: Thap — chi biet goi dien, nhan tin Zalo, xem YouTube
- Thiet bi: Samsung Galaxy A15 (gia re, man hinh 6.5")
- Ket noi: WiFi tai nha, 4G khi ra ngoai
- Thi luc: Giam, can font lon
- Ngon ngu: Tieng Viet

**Boi canh su dung:**
- Benh man tinh (tieu duong, huyet ap), tai kham hang thang
- Can nhac uong thuoc dung gio (5-6 loai thuoc/ngay)
- Thuong nho con cai ho cai dat va huong dan
- Muon xem ket qua duong huyet theo doi qua cac lan kham

**Pain Points:**
- Chu nho doc khong ro
- Qua nhieu buoc, de bi lac trong app
- Khong nho mat khau — thich dung van tay hoac OTP
- So nhap sai thong tin

**Needs:**
- Font lon, contrast cao, bo cuc don gian
- Dang nhap bang van tay
- Nhac uong thuoc tu dong, chi can bam "Da uong"
- Con cai co the xem ho ket qua (family access)

**Quote:** *"Con oi, cai nay bam cho nao? Chu nho qua me khong doc duoc."*

### 2.3 Persona phu: Phu huynh (30-45 tuoi)

**Ten dai dien:** Le Thi Hanh, 35 tuoi, 2 con nho (3 tuoi va 7 tuoi)

**Demographics:**
- Tech proficiency: Trung binh-Cao
- Thiet bi: iPhone 13
- Ngon ngu: Tieng Viet

**Boi canh su dung:**
- Quan ly suc khoe cho 2 con + ban than + bo me gia
- Dat lich kham nhi cho con, xem ket qua xet nghiem cua con
- Theo doi lich tiem chung cua con
- Thanh toan ho cho bo me

**Pain Points:**
- Phai lam nhieu thu cho nhieu nguoi — can chuyen doi nhanh giua cac ho so
- So quen lich tiem chung cua con
- Muon xem toan bo lich su kham cua con o 1 noi

**Needs:**
- Family profile switcher de — 1 tap chuyen ho so
- Lich tiem chung tu dong nhac
- Dat lich ho cho con va bo me
- Tong quan suc khoe toan gia dinh

**Quote:** *"Toi can xem duoc suc khoe ca nha o mot cho, va dat lich kham cho moi nguoi."*

### 2.4 Persona phu: Nguoi than / Nguoi giam ho

**Ten dai dien:** Nguyen Van Tuan, 45 tuoi, cham soc me gia 72 tuoi bi Alzheimer

**Demographics:**
- Tech proficiency: Trung binh
- Thiet bi: Android phone
- Ngon ngu: Tieng Viet

**Boi canh su dung:**
- Me khong the tu su dung app — Tuan lam moi thu thay
- Can xem don thuoc, lich tai kham, ket qua XN cua me
- Lien lac voi bac si dieu tri khi can hoi ve tinh trang me
- Thanh toan vien phi cho me

**Pain Points:**
- Thu tuc uy quyen/consent phuc tap
- Khong biet khi nao me co ket qua moi
- Muon hoi bac si nhung khong muon goi dien truc tiep (ngai lam phien)

**Needs:**
- Family access voi quyen day du sau khi hoan tat consent
- Notification khi co ket qua/thay doi cua me
- Nhan tin async voi bac si (khong can goi real-time)

---

## 3. Layout Architecture

### 3.1 Mobile-First Layout (320px - 767px) — Primary

#### Bottom Tab Navigation (5 tabs)

```
+----------------------------------------------------+
|  [Status Bar — safe area top]                       |
+----------------------------------------------------+
|                                                      |
|  [Content Area — scrollable]                        |
|                                                      |
|  - Full width, padding 16px horizontal              |
|  - Pull-to-refresh o moi danh sach                  |
|  - Infinite scroll cho danh sach dai                |
|                                                      |
+----------------------------------------------------+
|  [Bottom Navigation — 5 tabs]                       |
|                                                      |
|  Trang chu | Lich hen | Suc khoe | Tin nhan | Menu |
|  (Home)    | (Appt)  | (Health) | (Chat)   | (More)|
|                                                      |
|  [Safe area bottom]                                  |
+----------------------------------------------------+
```

**5 Bottom Tabs:**

| Tab | Icon | Label | Muc dich |
|-----|------|-------|----------|
| 1. Trang chu | Home (house) | Trang chu | Dashboard tong quan |
| 2. Lich hen | Calendar | Lich hen | Dat/xem lich hen |
| 3. Suc khoe | Heart | Suc khoe | Ho so suc khoe, ket qua XN, don thuoc |
| 4. Tin nhan | MessageCircle | Tin nhan | Chat voi bac si |
| 5. Menu | Menu/MoreHorizontal | Khac | Cai dat, thanh toan, ho so, tro giup |

**Ly do chon 5 tabs:**
- 5 la so luong toi uu cho bottom nav (Google Material guidelines)
- Bao phu 80% tac vu thuong xuyen cua benh nhan
- Tab "Khac" chua cac tinh nang it dung hon (thanh toan, cai dat, consent, xuat du lieu)

#### Page Header Pattern

```
+----------------------------------------------------+
| [<- Back]    Page Title           [Action/Bell]     |
+----------------------------------------------------+
```

- Back button (arrow left) — tro ve trang truoc
- Title — can giua hoac can trai tuy context
- Right action — Notification bell (trang chu), Search, Filter, hoac action button

#### Card-Based Content

Moi don vi thong tin la 1 card voi:
- Border radius: 12px (--pp-radius-md)
- Shadow: --pp-shadow-card
- Padding: 16px
- Margin bottom: 12px
- Full width (100% - 32px horizontal padding)

### 3.2 Tablet Layout (768px - 1279px)

```
+----------------------------------------------------+
|  [Top Navigation Bar]                               |
+----------------------------------------------------+
|         |                                            |
| [Side   |  [Content Area — wider cards]             |
|  Nav    |                                            |
|  Rail   |  2-column grid cho cards                  |
|  56px]  |                                            |
|         |                                            |
+----------------------------------------------------+
```

- Side navigation rail (icon only, 56px) thay cho bottom tabs
- Content area su dung 2-column grid cho cards
- Hover states visible (co chuot/trackpad)

### 3.3 Desktop/Web Layout (1280px+)

```
+----------------------------------------------------+
|  [Top Bar: Logo | Search | Notifications | Profile] |
+----------------------------------------------------+
| [Side Nav  |  [Main Content Area]    | [Side Panel] |
|  240px     |  Max width 800px        | 320px        |
|            |                          | (optional)   |
|  - Home    |  Cards in single column |              |
|  - Lich hen|                          | Quick view   |
|  - Suc khoe|                          | hoac empty   |
|  - Tin nhan|                          |              |
|  - TT      |                          |              |
|  - Cai dat |                          |              |
| ]          |                          |              |
+----------------------------------------------------+
```

- Left sidebar navigation (240px, collapsible)
- Main content center-aligned, max 800px (de doc)
- Optional right panel cho quick view / detail
- Max total width: 1440px, centered

### 3.4 Navigation Structure (Information Architecture)

```
Tab 1: Trang chu (Home)
  - Patient dashboard
  - Lich hen sap toi (upcoming appointments)
  - Ket qua moi (recent results)
  - Nhac uong thuoc hom nay
  - Hoa don chua thanh toan
  - Bai viet goi y (health articles)

Tab 2: Lich hen (Appointments)
  - Danh sach lich hen (upcoming / past)
  - Dat lich moi
  - Chi tiet lich hen (phieu hen + QR)
  - Huy / Doi lich

Tab 3: Suc khoe (Health)
  - Tom tat suc khoe (health summary)
  - Lich su kham benh (encounters)
  - Ket qua xet nghiem (lab results)
  - Ket qua CDHA (imaging)
  - Don thuoc (prescriptions)
  - Nhac uong thuoc (medication reminders)
  - So tiem chung (immunizations)
  - Di ung (allergies)
  - Benh ly dang theo doi (conditions)
  - Du lieu thiet bi deo (wearable data)

Tab 4: Tin nhan (Messages)
  - Danh sach hoi thoai (conversations)
  - Chi tiet hoi thoai (chat)
  - Chatbot ho tro

Tab 5: Khac (More)
  - Ho so ca nhan (profile)
  - Quan ly gia dinh (family members)
  - Thanh toan (billing & payments)
    - Hoa don chua thanh toan
    - Lich su thanh toan
  - Tai lieu (documents — upload/view)
  - Thong bao (notification center)
  - Cai dat thong bao (notification preferences)
  - Quan ly dong y (consent management)
  - Xuat du lieu FHIR (data export)
  - Lien he khan cap (emergency contacts)
  - Trang thai chuyen vien (referrals)
  - Kien thuc suc khoe (health articles)
  - Cai dat (settings)
    - Ngon ngu (vi/en)
    - Co chu (default/large/extra-large)
    - Dark mode
    - Ket noi thiet bi deo
    - Thiet bi tin cay
    - Doi mat khau
    - Dang xuat
  - Tro giup (help / FAQ / chatbot)
  - Gop y (feedback)
```

---

## 4. Screen Inventory & MVP Classification

### 4.1 MVP Screens (Phase 2 — Sprint 6-8)

| # | Man hinh | Do uu tien | Ly do |
|---|----------|-----------|-------|
| 1 | Dang ky tai khoan (OTP) | P0 | Entry point bat buoc |
| 2 | Dang nhap (OTP + mat khau + sinh trac hoc) | P0 | Entry point bat buoc |
| 3 | Patient Dashboard (trang chu) | P0 | Man hinh chinh sau dang nhap |
| 4 | Dat lich hen — chon chuyen khoa/bac si/slot | P0 | Core feature, giam tai le tan |
| 5 | Chi tiet lich hen + QR code | P0 | Phieu hen dien tu |
| 6 | Danh sach lich hen (upcoming/past) | P0 | Quan ly lich hen |
| 7 | Xem ket qua xet nghiem (danh sach) | P0 | Feature benh nhan mong doi nhat |
| 8 | Chi tiet ket qua XN + trend chart | P0 | Hien thi ket qua voi visual |
| 9 | Xem don thuoc (danh sach + chi tiet) | P0 | An toan thuoc |
| 10 | Nhac uong thuoc + ghi nhan tuan thu | P0 | Gia tri cao cho benh nhan man tinh |
| 11 | Thanh toan online (VNPay, MoMo) | P0 | Giam tai quay thu ngan |
| 12 | Lich su thanh toan | P1 | Tra cuu hoa don |
| 13 | Ho so ca nhan (xem/sua) | P0 | Quan ly thong tin ca nhan |
| 14 | Thong bao (notification center) | P0 | Nhan thong bao push |
| 15 | Cai dat thong bao | P1 | Tuy chinh loai thong bao |

### 4.2 Post-MVP Screens (Phase 3+)

| # | Man hinh | Do uu tien | Ly do |
|---|----------|-----------|-------|
| 16 | Nhan tin bac si (chat) | P1 | Can E2E encryption, phuc tap |
| 17 | Xem ket qua CDHA + DICOM viewer | P1 | Can tich hop DICOM viewer |
| 18 | Lich su kham benh (encounters) | P1 | Read-only, it phuc tap |
| 19 | Tom tat suc khoe (health summary) | P1 | Dashboard tong hop, can nhieu module |
| 20 | Quan ly gia dinh (family access) | P1 | Consent workflow phuc tap |
| 21 | So tiem chung | P2 | Du lieu tu M1/M3 |
| 22 | Upload tai lieu | P2 | File upload + virus scan |
| 23 | Gop y / Khao sat | P2 | Gop phan engagement |
| 24 | Kien thuc suc khoe (articles) | P2 | CMS content |
| 25 | Quan ly dong y (consent) | P1 | Luat dinh bat buoc |
| 26 | Xuat du lieu FHIR | P2 | Advanced feature |
| 27 | Dong bo thiet bi deo | P2 | Can SDK ket noi |
| 28 | Lien he khan cap | P1 | Don gian, gia tri cao |
| 29 | Trang thai chuyen vien | P2 | Su dung it |
| 30 | Chatbot ho tro | P2 | Can NLP/AI |
| 31 | Cai dat (ngon ngu, font, dark mode) | P1 | Accessibility |
| 32 | Thiet bi tin cay (device management) | P1 | Bao mat |

---

## 5. Wireframe Descriptions — Cac man hinh chinh

### 5.1 Dang ky tai khoan (Registration)

**Muc tieu:** Benh nhan tao tai khoan trong 2-3 phut, lien ket voi ho so EMR neu co.

**Flow gom 5 buoc (step indicator o tren):**

#### Buoc 1: Nhap so dien thoai

```
+----------------------------------------------------+
|                                                      |
|  [Logo benh vien — tenant branding]                 |
|                                                      |
|  Chao mung ban den [Ten benh vien]                  |
|  Tao tai khoan de quan ly suc khoe                  |
|                                                      |
|  +----------------------------------------------+   |
|  | (+84) | So dien thoai                         |   |
|  +----------------------------------------------+   |
|                                                      |
|  [===== Tiep tuc =====]  (Primary button, full-w)   |
|                                                      |
|  ---- hoac ----                                      |
|                                                      |
|  [ G  Dang ky bang Google ]                         |
|  [ Z  Dang ky bang Zalo   ]                         |
|                                                      |
|  Da co tai khoan? Dang nhap                         |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Logo benh vien (tenant branding) o center top
- Input so dien thoai voi prefix +84, auto-focus khi vao man hinh
- Keyboard so (numeric) mo san
- Social login buttons: Google va Zalo (theo BR-12-001)
- Link "Dang nhap" cho nguoi da co tai khoan

#### Buoc 2: Xac minh OTP

```
+----------------------------------------------------+
|  [<- Quay lai]                                       |
|                                                      |
|  Nhap ma xac minh                                    |
|  Ma 6 so da gui den 0912***456                      |
|                                                      |
|  [ _ ] [ _ ] [ _ ] [ _ ] [ _ ] [ _ ]               |
|                                                      |
|  Gui lai ma (con 45 giay)                           |
|                                                      |
|  [===== Xac nhan =====]                             |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- 6 o nhap OTP rieng biet, auto-advance khi nhap 1 so
- Auto-fill tu SMS (SMS autofill API tren Android/iOS)
- Countdown 60 giay truoc khi cho gui lai
- Auto-submit khi nhap du 6 so
- Error state: "Ma khong dung. Vui long thu lai." (do, shake animation)

#### Buoc 3: Thong tin ca nhan

```
+----------------------------------------------------+
|  [<- Quay lai]     Buoc 3/5                         |
|                                                      |
|  Thong tin ca nhan                                   |
|                                                      |
|  Ho va ten *                                         |
|  +----------------------------------------------+   |
|  | Nguyen Van Minh                               |   |
|  +----------------------------------------------+   |
|                                                      |
|  Ngay sinh *                                         |
|  +----------------------------------------------+   |
|  | 15/03/1992                    [Calendar icon] |   |
|  +----------------------------------------------+   |
|                                                      |
|  Gioi tinh *                                         |
|  ( ) Nam   ( ) Nu   ( ) Khac                        |
|                                                      |
|  So CCCD/CMND                                        |
|  +----------------------------------------------+   |
|  | 001092012345                                  |   |
|  +----------------------------------------------+   |
|                                                      |
|  Email (khong bat buoc)                              |
|  +----------------------------------------------+   |
|  | minh.nguyen@email.com                         |   |
|  +----------------------------------------------+   |
|                                                      |
|  [===== Tiep tuc =====]                             |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Cac truong bat buoc danh dau *
- Date picker native (bottom sheet tren mobile)
- CCCD validation: 12 ky tu so
- Email: optional nhung khuyen khich (de recovery)
- Keyboard phu hop: text cho ho ten, numeric cho CCCD

#### Buoc 4: Lien ket ho so EMR

```
+----------------------------------------------------+
|  [<- Quay lai]     Buoc 4/5                         |
|                                                      |
|  Kiem tra ho so benh nhan                            |
|                                                      |
|  [Loading spinner]                                   |
|  Dang kiem tra ho so cua ban trong he thong...      |
|                                                      |
|  --- Neu tim thay: ---                               |
|                                                      |
|  Chung toi tim thay ho so cua ban:                  |
|                                                      |
|  +----------------------------------------------+   |
|  | Ten: NGUYEN VAN MINH                          |   |
|  | Ngay sinh: 15/03/1992                         |   |
|  | Ma benh nhan: BN-2024-001234                  |   |
|  +----------------------------------------------+   |
|                                                      |
|  Day co phai la ban khong?                          |
|  [===== Dung, lien ket ho so =====]                 |
|  [      Khong phai toi       ]                      |
|                                                      |
|  --- Neu khong tim thay: ---                        |
|                                                      |
|  Chua tim thay ho so cua ban trong he thong.        |
|  Chung toi se tao ho so moi cho ban.                |
|                                                      |
|  [===== Tiep tuc =====]                             |
|                                                      |
+----------------------------------------------------+
```

#### Buoc 5: Dong y dieu khoan & Thiet lap bao mat

```
+----------------------------------------------------+
|  [<- Quay lai]     Buoc 5/5                         |
|                                                      |
|  Dieu khoan & Bao mat                                |
|                                                      |
|  [x] Toi dong y voi Dieu khoan su dung              |
|  [x] Toi dong y Chinh sach bao mat                  |
|  [x] Toi dong y cho [Ten BV] xu ly du lieu          |
|      suc khoe cua toi (bat buoc)                    |
|                                                      |
|  Thiet lap bao mat dang nhap:                        |
|  ( ) Van tay / Face ID  (khuyen nghi)               |
|  ( ) Ma PIN 6 so                                     |
|                                                      |
|  [===== Hoan tat dang ky =====]                     |
|                                                      |
+----------------------------------------------------+
```

### 5.2 Dang nhap (Login)

```
+----------------------------------------------------+
|                                                      |
|  [Logo benh vien]                                    |
|                                                      |
|  Xin chao!                                           |
|  Dang nhap de tiep tuc                              |
|                                                      |
|  +----------------------------------------------+   |
|  | (+84) | So dien thoai                         |   |
|  +----------------------------------------------+   |
|                                                      |
|  +----------------------------------------------+   |
|  | Mat khau                          [Eye icon]  |   |
|  +----------------------------------------------+   |
|                                                      |
|  [===== Dang nhap =====]                            |
|                                                      |
|  Dang nhap bang OTP (khong can mat khau)            |
|                                                      |
|  ---- hoac ----                                      |
|                                                      |
|  [Fingerprint icon]  Dang nhap bang van tay         |
|                                                      |
|  [ G  Google ]  [ Z  Zalo ]                         |
|                                                      |
|  Quen mat khau?        Chua co tai khoan? Dang ky   |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Uu tien dang nhap sinh trac hoc cho thiet bi da dang ky (BRL-12-004)
- OTP passwordless: tap vao -> nhap SĐT -> nhap OTP -> vao app
- Sau 5 lan sai: hien thi thong bao khoa 30 phut (BRL-12-003)
- "Nhap thiet bi nay" checkbox (toi da 3 thiet bi, BRL-12-004)

### 5.3 Patient Dashboard (Trang chu)

```
+----------------------------------------------------+
|  Xin chao, Minh              [Bell icon w/ badge]   |
+----------------------------------------------------+
|                                                      |
|  --- Profile Switcher (neu co family) ---            |
|  [Avatar Minh (active)] [Avatar Con1] [Avatar Me]   |
|  "Dang xem: Ho so cua ban"                         |
|                                                      |
|  --- Section: Lich hen sap toi ---                   |
|  +----------------------------------------------+   |
|  | [Calendar icon]  Dr. Nguyen Van A             |   |
|  | Noi khoa tong quat                            |   |
|  | T4, 20/03/2026 - 09:30                        |   |
|  | Trang thai: Da xac nhan                       |   |
|  |                                                |   |
|  | [Xem chi tiet]        [Huy lich]              |   |
|  +----------------------------------------------+   |
|  [+ Dat lich kham moi]                              |
|                                                      |
|  --- Section: Nhac uong thuoc hom nay ---            |
|  +----------------------------------------------+   |
|  | 07:00  Metformin 500mg - 1 vien    [Da uong]  |   |
|  | 07:00  Amlodipine 5mg - 1 vien     [Da uong]  |   |
|  | 12:00  Metformin 500mg - 1 vien    [Uong ngay] |   |
|  | 19:00  Metformin 500mg - 1 vien    [Chua den]  |   |
|  +----------------------------------------------+   |
|                                                      |
|  --- Section: Ket qua moi ---                        |
|  +----------------------------------------------+   |
|  | [Lab icon]  Xet nghiem mau tong quat          |   |
|  | 18/03/2026                                    |   |
|  | 2 chi so bat thuong                    [>]     |   |
|  +----------------------------------------------+   |
|                                                      |
|  --- Section: Hoa don chua thanh toan ---            |
|  +----------------------------------------------+   |
|  | Kham noi khoa — 18/03/2026                    |   |
|  | 450,000 VND            [Thanh toan ngay]      |   |
|  +----------------------------------------------+   |
|                                                      |
|  --- Section: Kien thuc suc khoe ---                 |
|  +----------------------------------------------+   |
|  | [Thumbnail]  Kiem soat duong huyet hieu qua   |   |
|  |              5 phut doc  |  Noi tiet           |   |
|  +----------------------------------------------+   |
|                                                      |
+----------------------------------------------------+
| [Home*] [Lich hen] [Suc khoe] [Tin nhan] [Khac]    |
+----------------------------------------------------+
```

**Chi tiet:**
- Greeting personalized: "Xin chao, [Ten]" + thoi gian (Sang/Chieu/Toi)
- Profile switcher (horizontal scroll avatars) chi hien khi co family members
- Sections sap xep theo do uu tien: lich hen > nhac thuoc > ket qua > hoa don > articles
- Pull-to-refresh de cap nhat du lieu
- Badge tren bell icon: so thong bao chua doc
- Empty states: illustration + message than thien khi khong co du lieu
- Quick action: "Dat lich kham moi" luon hien thi

### 5.4 Dat lich hen online (Appointment Booking)

**Flow 6 buoc voi step indicator:**

#### Buoc 1: Chon nguoi kham

```
+----------------------------------------------------+
|  [<- Quay lai]  Dat lich kham        Buoc 1/6      |
+----------------------------------------------------+
|                                                      |
|  Dat lich cho ai?                                    |
|                                                      |
|  +----------------------------------------------+   |
|  | [Avatar]  Nguyen Van Minh (Ban than)     [>]  |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Avatar]  Nguyen Bao An (Con trai, 3 tuoi)[>] |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Avatar]  Tran Thi Lan (Me, 67 tuoi)     [>]  |   |
|  +----------------------------------------------+   |
|                                                      |
+----------------------------------------------------+
```

#### Buoc 2: Chon chuyen khoa

```
+----------------------------------------------------+
|  [<- Quay lai]  Dat lich kham        Buoc 2/6      |
+----------------------------------------------------+
|                                                      |
|  +----------------------------------------------+   |
|  | [Search icon]  Tim chuyen khoa...             |   |
|  +----------------------------------------------+   |
|                                                      |
|  Chuyen khoa pho bien:                              |
|  +-------------+ +-------------+ +-------------+   |
|  | [icon]      | | [icon]      | | [icon]      |   |
|  | Noi tong    | | Da lieu     | | Mat         |   |
|  | quat        | |             | |             |   |
|  +-------------+ +-------------+ +-------------+   |
|  +-------------+ +-------------+ +-------------+   |
|  | [icon]      | | [icon]      | | [icon]      |   |
|  | Nhi khoa    | | San phu     | | Tai Mui     |   |
|  |             | | khoa        | | Hong        |   |
|  +-------------+ +-------------+ +-------------+   |
|                                                      |
|  Tat ca chuyen khoa:                                |
|  +----------------------------------------------+   |
|  | Co xuong khop                            [>]  |   |
|  +----------------------------------------------+   |
|  | Tim mach                                 [>]  |   |
|  +----------------------------------------------+   |
|  ...                                                |
|                                                      |
+----------------------------------------------------+
```

#### Buoc 3: Chon bac si

```
+----------------------------------------------------+
|  [<- Quay lai]  Dat lich kham        Buoc 3/6      |
+----------------------------------------------------+
|                                                      |
|  Chon bac si Noi tong quat:                        |
|                                                      |
|  +----------------------------------------------+   |
|  | [Avatar] BS. Nguyen Van A                     |   |
|  | PGS.TS — 15 nam kinh nghiem                  |   |
|  | Rating: 4.8/5 (120 danh gia)                 |   |
|  | Lich kha dung: T2-T6, sang                   |   |
|  +----------------------------------------------+   |
|                                                      |
|  +----------------------------------------------+   |
|  | [Avatar] BS. Tran Thi B                       |   |
|  | ThS — 8 nam kinh nghiem                      |   |
|  | Rating: 4.6/5 (85 danh gia)                  |   |
|  | Lich kha dung: T2-T7, ca ngay                |   |
|  +----------------------------------------------+   |
|                                                      |
|  +----------------------------------------------+   |
|  | [Auto icon]  Bat ky bac si nao                |   |
|  | He thong se phan cong bac si phu hop         |   |
|  +----------------------------------------------+   |
|                                                      |
+----------------------------------------------------+
```

#### Buoc 4: Chon ngay va gio

```
+----------------------------------------------------+
|  [<- Quay lai]  Dat lich kham        Buoc 4/6      |
+----------------------------------------------------+
|                                                      |
|  [< Thang 3, 2026 >]                               |
|  CN  T2  T3  T4  T5  T6  T7                        |
|              1   2   3   4   5                       |
|  6   7   8   9  10  11  12                          |
|  13  14  15  16  17  18  19                          |
|  [20] 21  22  23  24  25  26                        |
|  27  28  29  30  31                                  |
|                                                      |
|  Ngay gray = khong kha dung                         |
|  Ngay highlight = da chon (20/03)                   |
|                                                      |
|  Khung gio kha dung:                                |
|                                                      |
|  Sang:                                               |
|  [08:00] [08:30] [09:00] [09:30*] [10:00]          |
|  [10:30] [11:00]                                    |
|                                                      |
|  Chieu:                                              |
|  [13:30] [14:00] [14:30] [15:00] [15:30]           |
|  [16:00] [16:30]                                    |
|                                                      |
|  * Da chon: 09:30                                    |
|  Slot xam = da duoc dat, khong chon duoc            |
|                                                      |
|  [===== Tiep tuc =====]                             |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Calendar view: chi hien ngay tuong lai, ngay qua khu disabled
- Slots real-time tu M2 API (BRL-12-015)
- Slot da duoc dat: xam, disabled
- Slot con trong: vien primary, tap de chon
- Slot da chon: filled primary, check icon
- Loading skeleton khi fetch slots

#### Buoc 5: Nhap ly do kham

```
+----------------------------------------------------+
|  [<- Quay lai]  Dat lich kham        Buoc 5/6      |
+----------------------------------------------------+
|                                                      |
|  Ly do kham (khong bat buoc)                        |
|  +----------------------------------------------+   |
|  | Mo ta trieu chung hoac ly do kham...          |   |
|  |                                                |   |
|  |                                                |   |
|  +----------------------------------------------+   |
|  0/500 ky tu                                        |
|                                                      |
|  Loai kham:                                          |
|  (o) Kham moi                                        |
|  ( ) Tai kham                                        |
|  ( ) Kham tu xa (video call)                        |
|                                                      |
|  [===== Tiep tuc =====]                             |
|                                                      |
+----------------------------------------------------+
```

#### Buoc 6: Xac nhan

```
+----------------------------------------------------+
|  [<- Quay lai]  Dat lich kham        Buoc 6/6      |
+----------------------------------------------------+
|                                                      |
|  Xac nhan lich hen                                   |
|                                                      |
|  +----------------------------------------------+   |
|  | Benh nhan:  Nguyen Van Minh                   |   |
|  | Chuyen khoa: Noi tong quat                    |   |
|  | Bac si:     BS. Nguyen Van A                  |   |
|  | Ngay:       Thu 4, 20/03/2026                 |   |
|  | Gio:        09:30                              |   |
|  | Loai:       Kham moi                           |   |
|  | Ly do:      Dau dau, met moi keo dai          |   |
|  +----------------------------------------------+   |
|                                                      |
|  (Neu tenant bat prepayment:)                       |
|  Phi kham: 300,000 VND                              |
|  [Chon phuong thuc thanh toan]                      |
|                                                      |
|  [===== Xac nhan dat lich =====]                    |
|                                                      |
+----------------------------------------------------+
```

#### Man hinh thanh cong:

```
+----------------------------------------------------+
|                                                      |
|  [Checkmark animation — Lottie]                     |
|                                                      |
|  Dat lich thanh cong!                                |
|                                                      |
|  BS. Nguyen Van A — Noi tong quat                   |
|  Thu 4, 20/03/2026 luc 09:30                        |
|                                                      |
|  +----------------------------------------------+   |
|  |            [QR CODE]                          |   |
|  |     Ma hen: APT-2026-001234                   |   |
|  |     Xuat trinh ma QR khi den kham            |   |
|  +----------------------------------------------+   |
|                                                      |
|  [Them vao lich dien thoai]                         |
|  [Xem chi tiet lich hen]                            |
|  [Ve trang chu]                                      |
|                                                      |
+----------------------------------------------------+
```

### 5.5 Xem ket qua xet nghiem

#### Danh sach ket qua XN

```
+----------------------------------------------------+
|  [<- Quay lai]  Ket qua xet nghiem    [Filter]     |
+----------------------------------------------------+
|                                                      |
|  +----------------------------------------------+   |
|  | [Search icon]  Tim ket qua...                 |   |
|  +----------------------------------------------+   |
|                                                      |
|  [Tat ca] [Moi nhat] [Bat thuong]  <- Filter tabs  |
|                                                      |
|  Thang 3, 2026                                       |
|  +----------------------------------------------+   |
|  | [!] Xet nghiem mau tong quat                  |   |
|  |     18/03/2026 | BS. Nguyen Van A             |   |
|  |     2 chi so bat thuong                 [>]   |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [v] Xet nghiem nuoc tieu                      |   |
|  |     18/03/2026 | BS. Nguyen Van A             |   |
|  |     Binh thuong                         [>]   |   |
|  +----------------------------------------------+   |
|                                                      |
|  Thang 2, 2026                                       |
|  +----------------------------------------------+   |
|  | [v] Xet nghiem duong huyet                    |   |
|  |     15/02/2026 | BS. Tran Thi B               |   |
|  |     Binh thuong                         [>]   |   |
|  +----------------------------------------------+   |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- [!] icon do = co chi so bat thuong, [v] icon xanh = binh thuong
- Group theo thang de de theo doi
- Filter tabs: Tat ca / Moi nhat / Bat thuong
- Infinite scroll load them ket qua cu
- MFA verification truoc khi hien thi (neu tenant cau hinh, BRL-12-001)

#### Chi tiet ket qua XN

```
+----------------------------------------------------+
|  [<- Quay lai]  Chi tiet XN           [Download]    |
+----------------------------------------------------+
|                                                      |
|  Xet nghiem mau tong quat                           |
|  18/03/2026 | BS. Nguyen Van A                      |
|                                                      |
|  --- Cong thuc mau ---                               |
|                                                      |
|  Hemoglobin (HGB)                                    |
|  15.2 g/dL                           Binh thuong    |
|  [|||||||||||||||====-----]  12.0 — 17.5            |
|        ^ 15.2                                        |
|                                                      |
|  Bach cau (WBC)                                      |
|  12.5 x10^9/L                        Cao !          |
|  [||||||||||||||||||||||==]  4.0 — 11.0             |
|                       ^ 12.5                         |
|                                                      |
|  Tieu cau (PLT)                                      |
|  250 x10^9/L                         Binh thuong    |
|  [||||||||||||||====------]  150 — 400              |
|          ^ 250                                       |
|                                                      |
|  --- Sinh hoa ---                                    |
|                                                      |
|  Duong huyet luc doi (Glucose)                      |
|  128 mg/dL                            Cao !         |
|  [||||||||||||||||||===---]  70 — 110               |
|                    ^ 128                             |
|  [Xem xu huong]  <- tap de xem trend chart          |
|                                                      |
|  Cholesterol toan phan                               |
|  195 mg/dL                           Binh thuong    |
|  [||||||||||||||||===-----]  < 200                  |
|                ^ 195                                 |
|                                                      |
|  --- Ghi chu tu bac si ---                           |
|  "Chi so duong huyet hoi cao, can theo doi.         |
|   Hen tai kham sau 1 thang."                        |
|                                                      |
|  [Tai ve PDF]  [Chia se]                            |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Reference range bar truc quan: thanh ngang voi vi tri gia tri duoc danh dau
- Mau: xanh la = binh thuong, do = bat thuong (cao/thap), vang = gan nguong
- Ten XN su dung ten tieng Viet de hieu + ten viet tat quoc te trong ngoac
- "Xem xu huong" cho cac chi so da lam nhieu lan -> trend chart (line chart, 5-10 gia tri gan nhat)
- Ghi chu bac si hien thi o cuoi (neu co)
- Khong dung thuat ngu y khoa phuc tap — giai thich don gian

#### Trend Chart (Bieu do xu huong)

```
+----------------------------------------------------+
|  [<- Quay lai]  Xu huong duong huyet                |
+----------------------------------------------------+
|                                                      |
|  Duong huyet luc doi (Glucose)                      |
|  Don vi: mg/dL                                       |
|                                                      |
|  140 ........................................        |
|      |                                  *            |
|  130 |..........................*.........|  Cao     |
|      |          *                        |           |
|  120 |..........|...........   ...........|          |
|      |    *                                          |
|  110 |....|...................................  ---  |
|      |                                       Nguong |
|  100 |..............................               |
|      |                                              |
|   90 |______________________________________        |
|      T9/25  T10  T11  T12  T1/26 T2  T3            |
|                                                      |
|  [6 thang] [1 nam] [Tat ca]  <- Time range tabs    |
|                                                      |
|  Nguong binh thuong: 70 - 110 mg/dL                |
|  (vung xanh nhat tren bieu do)                      |
|                                                      |
+----------------------------------------------------+
```

### 5.6 Xem don thuoc & Lich uong thuoc

#### Danh sach don thuoc

```
+----------------------------------------------------+
|  [<- Quay lai]  Don thuoc                           |
+----------------------------------------------------+
|                                                      |
|  [Dang su dung] [Da ket thuc]  <- Tabs              |
|                                                      |
|  Don thuoc ngay 15/03/2026                           |
|  BS. Nguyen Van A — Noi tong quat                   |
|                                                      |
|  +----------------------------------------------+   |
|  | [Pill icon]  Metformin 500mg                  |   |
|  | Uong 3 lan/ngay, sau an                       |   |
|  | Sang - Trua - Toi | Con 20 ngay              |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Pill icon]  Amlodipine 5mg                   |   |
|  | Uong 1 lan/ngay, sang                         |   |
|  | Sang | Con 20 ngay                            |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Pill icon]  Atorvastatin 20mg                |   |
|  | Uong 1 lan/ngay, toi                          |   |
|  | Toi | Con 20 ngay                             |   |
|  +----------------------------------------------+   |
|                                                      |
|  [Tai ve don thuoc PDF]                             |
|                                                      |
|  (!) Neu ban co bat ky thac mac nao ve don thuoc,  |
|  vui long lien he bac si dieu tri.                  |
|                                                      |
+----------------------------------------------------+
```

#### Nhac uong thuoc (Medication Reminders)

```
+----------------------------------------------------+
|  [<- Quay lai]  Nhac uong thuoc                     |
+----------------------------------------------------+
|                                                      |
|  Hom nay, Thu 4 20/03/2026                          |
|                                                      |
|  Tuan thu tuan nay: 85%                             |
|  [=============================-----]               |
|  T2(v) T3(v) T4(.) T5(-) T6(-) T7(-) CN(-)        |
|                                                      |
|  --- 07:00 Sang ---                                  |
|  +----------------------------------------------+   |
|  | [v]  Metformin 500mg — 1 vien, sau an sang    |   |
|  |      Da uong luc 07:15           [Da uong]    |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [v]  Amlodipine 5mg — 1 vien, sang            |   |
|  |      Da uong luc 07:15           [Da uong]    |   |
|  +----------------------------------------------+   |
|                                                      |
|  --- 12:00 Trua ---                                  |
|  +----------------------------------------------+   |
|  | [!]  Metformin 500mg — 1 vien, sau an trua    |   |
|  |      Den gio uong thuoc!                       |   |
|  |                                                |   |
|  |  [=== Da uong ===]    [Bo qua]               |   |
|  +----------------------------------------------+   |
|                                                      |
|  --- 19:00 Toi ---                                   |
|  +----------------------------------------------+   |
|  | [-]  Metformin 500mg — 1 vien, sau an toi     |   |
|  |      19:00 — Chua den gio                     |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [-]  Atorvastatin 20mg — 1 vien, toi          |   |
|  |      21:00 — Chua den gio                     |   |
|  +----------------------------------------------+   |
|                                                      |
|  [Xem bieu do tuan thu]                            |
|  [+ Them nhac thuoc ca nhan]                        |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Group theo khung gio (Sang/Trua/Toi)
- Trang thai: [v] xanh = da uong, [!] vang = den gio, [-] xam = chua den
- 2 nut hanh dong khi den gio: "Da uong" (primary) va "Bo qua" (secondary)
- Tuan thu chart: 7 ngay (tuan hien tai) voi icon v/x cho moi ngay
- "Them nhac thuoc ca nhan" cho thuoc mua ngoai (BR-12-008)

### 5.7 Thanh toan online

#### Danh sach hoa don

```
+----------------------------------------------------+
|  [<- Quay lai]  Thanh toan                          |
+----------------------------------------------------+
|                                                      |
|  [Chua thanh toan (2)] [Da thanh toan]  <- Tabs     |
|                                                      |
|  +----------------------------------------------+   |
|  | Kham noi khoa                                  |   |
|  | 18/03/2026 | BS. Nguyen Van A                 |   |
|  |                                                |   |
|  | Tong:         500,000 VND                     |   |
|  | BHYT tra:     200,000 VND                     |   |
|  | Ban dong:     300,000 VND                     |   |
|  |                                                |   |
|  | [======= Thanh toan 300,000d =======]         |   |
|  +----------------------------------------------+   |
|                                                      |
|  +----------------------------------------------+   |
|  | Xet nghiem mau                                |   |
|  | 18/03/2026                                    |   |
|  |                                                |   |
|  | Tong:         150,000 VND                     |   |
|  | BHYT tra:      75,000 VND                     |   |
|  | Ban dong:      75,000 VND                     |   |
|  |                                                |   |
|  | [======= Thanh toan 75,000d ========]         |   |
|  +----------------------------------------------+   |
|                                                      |
|  [Thanh toan tat ca: 375,000 VND]                   |
|                                                      |
+----------------------------------------------------+
```

#### Bottom Sheet — Chon phuong thuc thanh toan

```
+----------------------------------------------------+
|  [Drag handle]                                       |
|                                                      |
|  Chon phuong thuc thanh toan                        |
|  Tong: 375,000 VND                                  |
|                                                      |
|  +----------------------------------------------+   |
|  | [MoMo icon]  Vi MoMo                     [>]  |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [VNPay icon]  VNPay (QR / The ATM)       [>]  |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [ZaloPay icon]  ZaloPay                  [>]  |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Card icon]  The quoc te (Visa/MC)       [>]  |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Bank icon]  Chuyen khoan ngan hang      [>]  |   |
|  +----------------------------------------------+   |
|                                                      |
|  [Bao mat boi [Payment Gateway logo]]               |
|  Thong tin thanh toan duoc ma hoa an toan           |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Bottom sheet (modal tu duoi len) cho payment method selection
- Redirect sang app MoMo/VNPay hoac webview
- Timeout 15 phut (BRL-12-022)
- Thanh cong: animation confetti nhe + chi tiet giao dich + nut "Xem hoa don dien tu"
- That bai: thong bao loi + nut "Thu lai"

### 5.8 Nhan tin voi bac si

```
+----------------------------------------------------+
|  [<- Quay lai]  BS. Nguyen Van A      [Info icon]   |
+----------------------------------------------------+
|                                                      |
|  (!) Nhan tin khong thay the kham benh.             |
|  Neu cap cuu, goi 115.          [Dong]              |
|                                                      |
|  --- 18/03/2026 ---                                  |
|                                                      |
|  [BS. A avatar]                                      |
|  Chao anh Minh, anh uong thuoc                      |
|  deu khong? Co tac dung phu gi                      |
|  khong?                                              |
|  10:30 — Da doc                                      |
|                                                      |
|                    [Minh avatar]                      |
|                    Da bac si. Em uong deu.           |
|                    Nhung hay bi chong mat            |
|                    buoi sang.                        |
|                    11:45 — Da gui vv                 |
|                                                      |
|  [BS. A avatar]                                      |
|  Trieu chung do co the do Amlodipine.               |
|  Anh theo doi them, hen tai kham                    |
|  tuan sau minh se dieu chinh.                       |
|  14:20 — Da doc                                      |
|                                                      |
+----------------------------------------------------+
|  Con lai 7/10 tin nhan hom nay                      |
|  +----------------------------------------------+   |
|  | Nhap tin nhan...            [Attach] [Send]   |   |
|  +----------------------------------------------+   |
+----------------------------------------------------+
```

**Chi tiet:**
- Disclaimer banner o tren (BRL-12-020): khong dong duoc cho den khi benh nhan tap "Dong"
- Chat bubbles: bac si (trai, xam nhat), benh nhan (phai, primary nhat)
- Trang thai tin nhan: Da gui / Da nhan / Da doc (BRL-12-017)
- Dem tin nhan con lai hom nay: "Con lai 7/10 tin nhan hom nay"
- Attach: cho phep gui hinh anh, file (max 10MB, BRL-12-019)
- E2E encryption indicator: icon khoa nho o header

### 5.9 Thong bao & Nhac nho

#### Notification Center

```
+----------------------------------------------------+
|  [<- Quay lai]  Thong bao            [Cai dat]      |
+----------------------------------------------------+
|                                                      |
|  Hom nay                                             |
|  +----------------------------------------------+   |
|  | [Lab icon — blue]                     10:30   |   |
|  | Ket qua xet nghiem da co                      |   |
|  | Xet nghiem mau tong quat — 2 chi so bat...   |   |
|  | [Cham xanh = chua doc]                        |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Pill icon — teal]                    07:00   |   |
|  | Nhac uong thuoc                               |   |
|  | Den gio uong Metformin 500mg                  |   |
|  |                                      Da doc   |   |
|  +----------------------------------------------+   |
|                                                      |
|  Hom qua                                            |
|  +----------------------------------------------+   |
|  | [Calendar icon — green]               14:00   |   |
|  | Lich hen da xac nhan                          |   |
|  | BS. Nguyen Van A — 20/03 luc 09:30           |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Payment icon — green]                09:45   |   |
|  | Thanh toan thanh cong                         |   |
|  | 375,000 VND qua MoMo                         |   |
|  +----------------------------------------------+   |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Group theo ngay (Hom nay / Hom qua / Truoc do)
- Cham xanh (unread dot) cho thong bao chua doc
- Icon va mau phan biet theo loai: lab (xanh), thuoc (teal), lich hen (xanh la), thanh toan (xanh la), tin nhan (tim)
- Tap vao thong bao -> deep link den man hinh lien quan
- Swipe left de xoa thong bao (iOS pattern)

### 5.10 Danh gia dich vu (Feedback/Rating)

```
+----------------------------------------------------+
|  [X Dong]                                            |
+----------------------------------------------------+
|                                                      |
|  Cam nhan cua ban ve buoi kham                      |
|  BS. Nguyen Van A — Noi khoa, 18/03/2026            |
|                                                      |
|  Danh gia tong the:                                  |
|  [Star] [Star] [Star] [Star] [Star-empty]           |
|  4/5 — Tot                                           |
|                                                      |
|  Chi tiet:                                           |
|                                                      |
|  Thai do nhan vien          [Star x5]               |
|  Thoi gian cho doi          [Star x5]               |
|  Chat luong kham            [Star x5]               |
|  Co so vat chat             [Star x5]               |
|                                                      |
|  Nhan xet them (khong bat buoc):                    |
|  +----------------------------------------------+   |
|  | Bac si tu van rat ky, nhung thoi gian cho     |   |
|  | kha lau...                                    |   |
|  +----------------------------------------------+   |
|                                                      |
|  [x] Gui an danh                                     |
|                                                      |
|  [===== Gui danh gia =====]                         |
|  [Khong, cam on]                                     |
|                                                      |
+----------------------------------------------------+
```

**Chi tiet:**
- Popup/modal tu dong sau 24h ke tu khi kham xong (BR-12-015)
- Star rating 1-5 cho danh gia tong the va tung tieu chi
- Checkbox "Gui an danh" (BRL-12-015)
- Textarea cho nhan xet tu do (khong bat buoc)
- "Khong, cam on" de bo qua — khong ep benh nhan danh gia

### 5.11 Quan ly ho so ca nhan & Nguoi than

#### Ho so ca nhan

```
+----------------------------------------------------+
|  [<- Quay lai]  Ho so ca nhan                       |
+----------------------------------------------------+
|                                                      |
|  [Avatar lon — 80px]                                |
|  Nguyen Van Minh                                     |
|  Ma BN: BN-2024-001234                              |
|                                                      |
|  Thong tin ca nhan                           [Sua]  |
|  +----------------------------------------------+   |
|  | Ho va ten:      Nguyen Van Minh               |   |
|  | Ngay sinh:      15/03/1992 (34 tuoi)          |   |
|  | Gioi tinh:      Nam                           |   |
|  | CCCD:           001092***345                   |   |
|  | Dien thoai:     0912***456                    |   |
|  | Email:          minh.n***@email.com            |   |
|  | Dia chi:        123 Nguyen Trai, Q1, HCM      |   |
|  +----------------------------------------------+   |
|                                                      |
|  Thong tin bao hiem                          [Sua]  |
|  +----------------------------------------------+   |
|  | So the BHYT:    DN4012345678901               |   |
|  | Noi DKBD:       BV Da khoa X                  |   |
|  | Han su dung:    31/12/2026 (con han)          |   |
|  +----------------------------------------------+   |
|                                                      |
|  Di ung                                              |
|  +----------------------------------------------+   |
|  | [!] Penicillin — Phan ung: Noi me day         |   |
|  | (Du lieu tu bac si, khong chinh sua duoc)     |   |
|  +----------------------------------------------+   |
|                                                      |
|  Lien he khan cap                            [Sua]  |
|  +----------------------------------------------+   |
|  | Tran Thi Hoa (Vo) — 0987654321                |   |
|  +----------------------------------------------+   |
|                                                      |
+----------------------------------------------------+
```

#### Quan ly gia dinh

```
+----------------------------------------------------+
|  [<- Quay lai]  Quan ly gia dinh                    |
+----------------------------------------------------+
|                                                      |
|  Thanh vien gia dinh (3/10)                         |
|                                                      |
|  +----------------------------------------------+   |
|  | [Avatar]  Nguyen Bao An                       |   |
|  | Con trai — 3 tuoi                             |   |
|  | Quyen: Day du (tre duoi 16 tuoi)              |   |
|  | [Xem ho so]  [Dat lich ho]  [Xoa]            |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Avatar]  Nguyen Bao Ngoc                     |   |
|  | Con gai — 7 tuoi                              |   |
|  | Quyen: Day du (tre duoi 16 tuoi)              |   |
|  | [Xem ho so]  [Dat lich ho]  [Xoa]            |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Avatar]  Tran Thi Lan                        |   |
|  | Me — 67 tuoi                                  |   |
|  | Quyen: Day du (da co consent)                 |   |
|  | [Xem ho so]  [Dat lich ho]  [Xoa]            |   |
|  +----------------------------------------------+   |
|                                                      |
|  [+ Them thanh vien gia dinh]                       |
|                                                      |
|  (i) Toi da 10 thanh vien. Nguoi truong thanh      |
|  can ky dong y dien tu truoc khi ban co the        |
|  xem ho so cua ho.                                  |
|                                                      |
+----------------------------------------------------+
```

### 5.12 Kien thuc suc khoe (Health Education)

```
+----------------------------------------------------+
|  [<- Quay lai]  Kien thuc suc khoe                  |
+----------------------------------------------------+
|                                                      |
|  Goi y cho ban:                                      |
|  (Dua tren benh ly: tieu duong, cao huyet ap)       |
|                                                      |
|  +----------------------------------------------+   |
|  | [Thumbnail anh]                               |   |
|  | 10 loai thuc pham tot cho nguoi tieu duong    |   |
|  | 5 phut doc | Dinh duong | BS. Le Van C        |   |
|  +----------------------------------------------+   |
|                                                      |
|  Chuyen muc:                                        |
|  [Tat ca] [Dinh duong] [Van dong] [Tam ly]         |
|  [Tre em] [Nguoi cao tuoi] [Thai ky]               |
|                                                      |
|  +----------------------------------------------+   |
|  | [Thumb]  Cach do huyet ap dung tai nha        |   |
|  |          3 phut doc | Tim mach                |   |
|  +----------------------------------------------+   |
|  +----------------------------------------------+   |
|  | [Thumb]  Lich tiem chung cho tre duoi 5 tuoi  |   |
|  |          4 phut doc | Nhi khoa                |   |
|  +----------------------------------------------+   |
|                                                      |
+----------------------------------------------------+
```

---

## 6. Component Specifications

### 6.1 AppointmentCard

**Muc dich:** Hien thi thong tin lich hen tren dashboard va danh sach lich hen.

**Props:**
- `appointment`: Appointment data
- `variant`: "compact" (dashboard) | "full" (danh sach)
- `actions`: boolean — hien thi nut hanh dong

**States:**

| State | Visual | Mo ta |
|-------|--------|-------|
| Confirmed | Left border xanh la, badge "Da xac nhan" | Lich hen da xac nhan |
| Pending | Left border vang, badge "Cho xac nhan" | Dang cho bac si/he thong xac nhan |
| Cancelled | Left border do, badge "Da huy", text strikethrough | Lich hen da huy |
| Completed | Left border xam, badge "Da kham" | Lich hen da qua |
| Today | Background primary-50, border primary | Lich hen hom nay — noi bat |

**Layout (variant: full):**

```
+----------------------------------------------+
| [Left border 4px — status color]             |
|                                               |
| [Calendar icon]  Thu 4, 20/03/2026 — 09:30   |
| [Doctor icon]    BS. Nguyen Van A             |
| [Building icon]  Noi tong quat — Phong 301   |
| [Tag]            Kham moi                     |
|                                               |
| [Badge: Da xac nhan]                         |
|                                               |
| [Xem chi tiet]   [Huy lich]                 |
+----------------------------------------------+
```

**Responsive:**
- Mobile: full width, stacked layout
- Tablet: 2-column grid
- Desktop: single column trong main content area

### 6.2 ResultCard (Ket qua xet nghiem)

**Muc dich:** Hien thi tong quan ket qua xet nghiem trong danh sach.

**Props:**
- `result`: DiagnosticReport data
- `abnormalCount`: so chi so bat thuong

**States:**

| State | Visual | Mo ta |
|-------|--------|-------|
| Normal | Icon check xanh la, text "Binh thuong" | Tat ca chi so binh thuong |
| Abnormal | Icon warning do, text "X chi so bat thuong" | Co chi so bat thuong |
| Pending | Icon clock xam, text "Dang cho ket qua" | Chua co ket qua |
| New | Badge "Moi" (do nho), unread dot | Ket qua moi chua xem |

**Layout:**

```
+----------------------------------------------+
| [Status icon]  Ten xet nghiem          [>]   |
|                Ngay | Bac si chi dinh        |
|                Status text (co mau)          |
+----------------------------------------------+
```

### 6.3 MedicationReminderCard

**Muc dich:** Hien thi nhac uong thuoc trong danh sach va dashboard.

**Props:**
- `reminder`: MedicationReminder data
- `adherenceLog`: MedicationAdherenceLog (neu co)
- `timeGroup`: "morning" | "noon" | "evening"

**States:**

| State | Visual | Mo ta |
|-------|--------|-------|
| Upcoming | Icon clock xam, text "Chua den gio" | Chua den gio uong |
| Due | Icon bell vang pulse animation, 2 nut action | Den gio uong — can hanh dong |
| Taken | Icon check xanh, text "Da uong luc HH:mm" | Da xac nhan uong |
| Skipped | Icon skip vang, text "Bo qua" | Benh nhan bo qua |
| Missed | Icon x do, text "Quen uong" | Khong phan hoi sau 30 phut |

**Layout (state: Due):**

```
+----------------------------------------------+
| [Bell icon — pulse]  Metformin 500mg         |
|                      1 vien, sau an trua      |
|                      12:00                    |
|                                               |
| [====== Da uong ======] [Bo qua]            |
+----------------------------------------------+
```

**Interaction:**
- "Da uong" (primary button): ghi log taken, animation checkmark
- "Bo qua" (ghost button): confirm dialog "Ban co chac muon bo qua?" -> ghi log skipped
- Khong phan hoi 15 phut: push notification nhac lai
- Khong phan hoi 30 phut: tu dong ghi log missed

### 6.4 PaymentSheet (Bottom Sheet thanh toan)

**Muc dich:** Hien thi chi tiet hoa don va phuong thuc thanh toan dang bottom sheet.

**Props:**
- `invoice`: Invoice data
- `paymentMethods`: danh sach phuong thuc thanh toan
- `onPaymentComplete`: callback

**States:**

| State | Visual | Mo ta |
|-------|--------|-------|
| Selecting | Danh sach phuong thuc thanh toan | Benh nhan dang chon |
| Processing | Loading spinner, text "Dang xu ly..." | Dang thanh toan |
| Success | Checkmark animation, confetti | Thanh toan thanh cong |
| Failed | Icon x do, text loi, nut "Thu lai" | Thanh toan that bai |
| Timeout | Icon clock do, text "Het thoi gian" | Qua 15 phut |

**Layout (Selecting):**

```
+----------------------------------------------+
| [Drag handle — 40x4px, centered]             |
|                                               |
| Thanh toan                                    |
|                                               |
| Kham noi khoa — 18/03/2026                   |
| Tong:    500,000 VND                         |
| BHYT:   -200,000 VND                         |
| -------------------------------------------- |
| Ban dong: 300,000 VND                        |
|                                               |
| Chon phuong thuc:                            |
| +------------------------------------------+ |
| | [MoMo]  Vi MoMo                      [>] | |
| +------------------------------------------+ |
| | [VNPay] VNPay                         [>] | |
| +------------------------------------------+ |
| | [Card]  The quoc te                   [>] | |
| +------------------------------------------+ |
|                                               |
| [Safe area bottom padding]                   |
+----------------------------------------------+
```

### 6.5 NotificationBell

**Muc dich:** Icon chuong thong bao tren header voi badge dem.

**Props:**
- `unreadCount`: so thong bao chua doc
- `hasUrgent`: boolean — co thong bao khan cap khong

**States:**

| State | Visual | Mo ta |
|-------|--------|-------|
| No notifications | Bell icon outline, xam | Khong co thong bao moi |
| Has unread | Bell icon + badge do voi so | Co thong bao chua doc |
| Urgent | Bell icon + badge do pulse + shake animation 1 lan | Co thong bao khan cap |

**Layout:**

```
[Bell icon 24px]
   [Badge do 18px — "3"]   <- goc tren phai
```

**Quy tac badge:**
- 0: khong hien badge
- 1-99: hien so
- 100+: hien "99+"

### 6.6 RatingForm

**Muc dich:** Form danh gia dich vu sau kham.

**Props:**
- `encounter`: Encounter data (bac si, ngay kham)
- `criteria`: danh sach tieu chi danh gia
- `allowAnonymous`: boolean

**Interaction:**
- Tap star de chon rating (1-5)
- Star animation: scale up nhe khi tap
- Half star: KHONG ho tro (giu don gian)
- Submit: loading -> success animation -> tu dong dong sau 2 giay

### 6.7 HealthTimeline

**Muc dich:** Hien thi dong thoi gian suc khoe (encounters, ket qua XN, don thuoc, tiem chung) tren 1 timeline.

**Props:**
- `events`: HealthEvent[] (da sort theo thoi gian)
- `filterTypes`: loai su kien de loc
- `dateRange`: khoang thoi gian

**Layout:**

```
| 03/2026  [Filter: Tat ca v]                 |
|                                               |
| o 18/03  Kham noi khoa                       |
| |        BS. Nguyen Van A                     |
| |        CD: Tieu duong type 2 (E11)         |
| |                                             |
| o 18/03  Xet nghiem mau tong quat           |
| |        2 chi so bat thuong                  |
| |        [Xem ket qua >]                     |
| |                                             |
| o 18/03  Don thuoc moi                       |
| |        3 loai thuoc — 30 ngay              |
| |        [Xem don thuoc >]                    |
| |                                             |
| o 15/02  Kham noi khoa (tai kham)            |
| |        BS. Tran Thi B                       |
| |                                             |
| o 15/02  Xet nghiem duong huyet             |
| |        Binh thuong                          |
|                                               |
| [Xem them...]                                |
```

**Visual:**
- Timeline line doc ben trai (2px, neutral-200)
- Dot o moi su kien (8px, mau theo loai su kien)
- Mau dot: xanh duong (kham), tim (xet nghiem), xanh la (don thuoc), cam (tiem chung)
- Tap vao event -> navigate den chi tiet

### 6.8 ProfileSwitcher

**Muc dich:** Chuyen doi nhanh giua ho so ban than va thanh vien gia dinh.

**Layout (horizontal scroll):**

```
[Avatar  ] [Avatar  ] [Avatar  ] [+ Them]
[Ban than] [Bao An  ] [Me Lan  ]
 (active)   (3 tuoi)   (67 tuoi)
```

**Chi tiet:**
- Avatar tron 40px, border 2px primary khi active
- Ten ngan gon (first name hoac nickname)
- Tuoi hien thi duoi ten (cho tre em va nguoi gia)
- Tap de switch — confirm dialog: "Chuyen sang ho so cua [Ten]?"
- "+" button de them thanh vien moi

### 6.9 EmptyState

**Muc dich:** Hien thi khi khong co du lieu trong danh sach.

**Layout:**

```
+----------------------------------------------+
|                                               |
|        [Illustration SVG — 120px]            |
|                                               |
|        Chua co lich hen nao                   |
|        Dat lich kham de cham soc              |
|        suc khoe cua ban                       |
|                                               |
|        [=== Dat lich ngay ===]               |
|                                               |
+----------------------------------------------+
```

**Variants:**
- No appointments: illustration lich + CTA "Dat lich ngay"
- No results: illustration clipboard + text "Chua co ket qua xet nghiem"
- No messages: illustration chat + text "Chua co tin nhan"
- No payments: illustration wallet + text "Khong co hoa don can thanh toan"
- Error: illustration error + text "Co loi xay ra" + CTA "Thu lai"
- No internet: illustration wifi off + text "Khong co ket noi mang"

---

## 7. Interaction Patterns

### 7.1 Patient Journey tong the

```
Dang ky/Dang nhap
    |
    v
Dashboard (Trang chu)
    |
    +---> Dat lich hen ---> Chon CK/BS/Slot ---> Xac nhan ---> QR phieu hen
    |                                                              |
    |     <--- Push notification nhac lich (truoc 24h, 2h, 30p) ---+
    |
    +---> Den kham (check-in bang QR) ---> Kham benh (M3)
    |                                          |
    |     <--- Push: "Ket qua XN da co" -------+
    |     <--- Push: "Hoa don can thanh toan" --+
    |
    +---> Xem ket qua XN ---> Trend chart ---> Tai PDF
    |
    +---> Xem don thuoc ---> Nhac uong thuoc tu dong
    |                             |
    |     <--- Push: "Den gio uong [thuoc]" moi ngay
    |           |
    |           +---> "Da uong" / "Bo qua" ---> Bieu do tuan thu
    |
    +---> Thanh toan online ---> Chon phuong thuc ---> Thanh cong
    |
    +---> Nhan tin bac si ---> Chat async ---> Bac si tra loi
    |
    +---> Danh gia dich vu (sau 24h tu dong)
```

### 7.2 Push Notification Interactions

| Loai thong bao | Thoi diem | Hanh dong khi tap | Deep link |
|----------------|-----------|-------------------|-----------|
| Nhac lich hen | Truoc 24h, 2h, 30p | Mo chi tiet lich hen | /appointments/:id |
| Ket qua XN moi | Khi bac si release | Mo chi tiet ket qua | /lab-results/:id |
| Ket qua CDHA moi | Khi bac si release | Mo chi tiet CDHA | /imaging-results/:id |
| Nhac uong thuoc | Truoc X phut | Mo man hinh nhac thuoc voi 2 nut action | /medication-reminders/:id |
| Tin nhan bac si | Khi bac si gui | Mo hoi thoai | /messages/:conversationId |
| Thanh toan thanh cong | Sau thanh toan | Mo bien lai | /payments/:id/receipt |
| Hoa don moi | Khi co hoa don | Mo danh sach hoa don | /billing |
| Consent can ky | Khi co consent moi | Mo consent form | /consents/:id |
| Khao sat | 24h sau kham | Mo form danh gia | /surveys/:encounterId |

### 7.3 Gesture Navigation

| Gesture | Vi tri | Hanh dong |
|---------|--------|-----------|
| Pull down | Dau trang danh sach | Refresh du lieu |
| Swipe left | Notification item | Xoa thong bao |
| Swipe left | Appointment card | Hien nut "Huy lich" |
| Swipe right | Chat message (cua minh) | Hien thoi gian gui |
| Long press | Ket qua XN item | Hien context menu: Xem, Tai PDF, Chia se |
| Pinch to zoom | Trend chart, DICOM viewer | Zoom in/out |
| Double tap | DICOM image | Zoom to fit |

### 7.4 Loading & Feedback Patterns

#### Loading States

| Tinh huong | Pattern | Mo ta |
|------------|---------|-------|
| Tai trang | Skeleton screen | Skeleton placeholders giong layout that |
| Tai them du lieu | Spinner cuoi danh sach | Infinite scroll spinner |
| Gui form | Button loading state | Button disabled + spinner thay text |
| Refresh | Pull-to-refresh spinner | Spinner o dau trang |
| Thanh toan | Full-screen overlay | Overlay voi spinner + "Dang xu ly thanh toan..." |

#### Feedback Animations (Lottie)

| Hanh dong | Animation | Thoi luong |
|-----------|-----------|-----------|
| Dat lich thanh cong | Checkmark xanh la + confetti nhe | 1.5s |
| Thanh toan thanh cong | Checkmark + confetti | 2s |
| Da uong thuoc | Checkmark nho trong card | 0.5s |
| Gui danh gia | Star burst | 1s |
| Loi | Shake animation tren element loi | 0.3s |
| Empty state | Illustration subtle breathing | Loop |

#### Toast Notifications (In-app)

```
+----------------------------------------------+
| [Check icon]  Dat lich thanh cong!           |
|               Tu dong dong sau 3 giay   [X]  |
+----------------------------------------------+
```

- Vi tri: top center (duoi status bar)
- Tu dong dong sau 3 giay (success), 5 giay (error)
- Swipe up de dong som
- Mau: xanh la (success), do (error), vang (warning), xanh duong (info)

### 7.5 Form Interaction Patterns

#### Smart Defaults
- Khi dat lich tai kham: tu dong chon bac si cu, chuyen khoa cu
- Khi them nhac thuoc: tu dong fill tu don thuoc moi nhat
- Khi thanh toan: nho phuong thuc thanh toan truoc do

#### Validation
- Inline validation: hien loi ngay khi roi khoi field (on blur)
- Error message: mau do, icon canh bao, text ro rang bang tieng Viet
- Vi du: "So dien thoai phai co 10 so" thay vi "Invalid phone number"

#### Confirmation Dialogs
Hanh dong nguy hiem can xac nhan:

| Hanh dong | Confirmation |
|-----------|-------------|
| Huy lich hen | "Ban co chac muon huy lich hen ngay 20/03 voi BS. Nguyen Van A?" + Nhap ly do (bat buoc) |
| Rut consent | MFA verification + "Rut dong y se co hieu luc ngay lap tuc" |
| Xoa thanh vien gia dinh | "Ban se khong con xem duoc ho so cua [Ten]" |
| Xuat du lieu FHIR | MFA verification + "Du lieu se duoc gui qua email" |
| Dang xuat | "Ban co chac muon dang xuat?" |

### 7.6 Offline Behavior

| Man hinh | Offline behavior |
|----------|-----------------|
| Dashboard | Hien du lieu cache cuoi cung, badge "Du lieu cap nhat luc HH:mm" |
| Ket qua XN | Hien ket qua da xem truoc do (cached), khong tai duoc ket qua moi |
| Don thuoc | Hien don thuoc da cache, nhac thuoc van hoat dong (local notification) |
| Lich hen | Hien lich hen da cache, khong dat duoc lich moi |
| Thanh toan | Hien thong bao "Can ket noi mang de thanh toan" |
| Tin nhan | Cho phep soan tin, gui khi co mang (queue offline) |

Banner offline (dau trang):

```
+----------------------------------------------+
| [Wifi-off icon]  Khong co ket noi mang       |
|                  Du lieu co the chua cap nhat |
+----------------------------------------------+
```

---

## 8. Mobile-First Design Patterns

### 8.1 Bottom Tab Navigation

**Ky thuat:**
- Vi tri: co dinh o day man hinh, tren safe area bottom
- Chieu cao: 64px (khong tinh safe area)
- Background: trang, border-top 1px neutral-200
- Icon: 24px, label 11px
- Active state: icon filled + primary color, label primary color
- Inactive state: icon outlined + neutral-400, label neutral-500
- Badge (tren icon): do, 8px dot (co thong bao) hoac so nho

**Behavior:**
- Tap vao tab dang active: scroll ve dau trang
- Khi scroll xuong: bottom nav an di (auto-hide) de co them khong gian
- Khi scroll len hoac dung: bottom nav hien lai (show)
- Transition: translateY smooth 200ms

### 8.2 Pull-to-Refresh

**Ap dung o:**
- Dashboard
- Danh sach lich hen
- Danh sach ket qua XN
- Danh sach tin nhan
- Notification center

**Visual:**
- Keo xuong > 60px: hien spinner
- Spinner: circular, primary color
- Text: "Dang cap nhat..."
- Hoan tat: spinner bien mat, content update

### 8.3 Infinite Scroll

**Ap dung o:**
- Danh sach ket qua XN (load them theo thang)
- Lich su kham benh
- Lich su thanh toan
- Tin nhan (load them tin cu)
- Bai viet suc khoe

**Behavior:**
- Trigger khi scroll den cuoi danh sach (100px truoc cuoi)
- Spinner nho o cuoi danh sach
- Load 20 items/lan
- Het du lieu: text "Da hien thi tat ca"

### 8.4 Bottom Sheet Pattern

**Su dung cho:**
- Chon phuong thuc thanh toan
- Filter ket qua XN
- Chon ngay (date picker)
- Xac nhan hanh dong (huy lich, xoa thanh vien)
- Them nhac thuoc

**Behavior:**
- Mo tu duoi len voi animation spring
- Drag handle o tren (40x4px, neutral-300, bo tron)
- Keo xuong de dong
- Tap bên ngoai (overlay) de dong
- 3 snap points: 30% (peek), 60% (half), 90% (full)
- Backdrop: overlay den 50% opacity

### 8.5 Card Interaction

**Tap:**
- Ripple effect (Android) hoac highlight (iOS)
- Navigate den man hinh chi tiet

**Press and hold:**
- Context menu (iOS) hoac bottom sheet actions (Android)
- Haptic feedback nhe

### 8.6 Keyboard Handling

- Khi keyboard mo: content scroll len de input khong bi che
- "Done" / "Next" button tren keyboard toolbar
- Numeric keyboard cho: so dien thoai, OTP, so tien
- Email keyboard cho: email input
- Default keyboard cho: text input

### 8.7 Safe Area & Notch Handling

```css
/* iOS notch va Dynamic Island */
padding-top: env(safe-area-inset-top);
padding-bottom: env(safe-area-inset-bottom);
padding-left: env(safe-area-inset-left);
padding-right: env(safe-area-inset-right);

/* Bottom nav */
.bottom-nav {
  padding-bottom: calc(env(safe-area-inset-bottom) + 8px);
  height: calc(64px + env(safe-area-inset-bottom));
}
```

### 8.8 PWA Considerations (Next.js)

Neu su dung Next.js 14 PWA thay vi React Native:

| Tinh nang | PWA support | Ghi chu |
|-----------|-------------|---------|
| Push notification | Co (Web Push) | Can service worker |
| Offline cache | Co (SW + Cache API) | Cache shell + API response |
| Install to home screen | Co | manifest.json + SW |
| Biometric login | Co (WebAuthn) | Chrome/Safari support |
| Camera (upload) | Co | input type=file capture |
| Barcode/QR scan | Co (via camera API) | Limited |
| Apple Health / Google Fit | KHONG | Can native app hoac bridge |
| Local notification | Han che | Web Push thay the |
| Background sync | Co (limited) | Background Sync API |

**Khuyen nghi:** Su dung **PWA cho web** + **React Native cho mobile app** (khi can wearable sync, biometric, rich notifications). MVP co the bat dau voi PWA, chuyen sang native sau.

---

## 9. Accessibility (WCAG 2.1 AA + Elderly-Friendly)

### 9.1 Visual Accessibility

#### Color Contrast

| Element | Foreground | Background | Ratio | WCAG |
|---------|-----------|------------|-------|------|
| Body text | #1E293B | #FFFFFF | 12.6:1 | AAA |
| Secondary text | #475569 | #FFFFFF | 7.1:1 | AAA |
| Placeholder | #94A3B8 | #FFFFFF | 3.3:1 | AA (large text only) |
| Primary button text | #FFFFFF | #2563EB | 4.6:1 | AA |
| Error text | #DC2626 | #FFFFFF | 4.6:1 | AA |
| Success text | #166534 | #F0FDF4 | 7.2:1 | AAA |
| Link text | #2563EB | #FFFFFF | 4.6:1 | AA |

#### Khong chi dung mau sac

Moi chi so trang thai phai co them text hoac icon, khong chi dung mau:

| Du lieu | Mau | Icon/Text bo sung |
|---------|-----|-------------------|
| KQ XN binh thuong | Xanh la | Icon checkmark + text "Binh thuong" |
| KQ XN bat thuong | Do | Icon warning triangle + text "Bat thuong - Cao/Thap" |
| Lich hen da xac nhan | Xanh la | Icon check + badge text "Da xac nhan" |
| Lich hen da huy | Do | Icon x + badge text "Da huy" + strikethrough |
| Thuoc da uong | Xanh la | Icon check + text "Da uong luc HH:mm" |
| Thuoc quen | Do | Icon x + text "Quen uong" |

### 9.2 Elderly-Friendly Features

#### Font Size Adjustment

Truy cap: Cai dat > Co chu

3 muc:
- **Vua** (default): 17px body text
- **Lon**: 20px body text (+18%)
- **Rat lon**: 23px body text (+35%)

Tat ca spacing va touch target cung scale theo.

#### High Contrast Mode

Truy cap: Cai dat > Hien thi > Do tuong phan cao

- Tang contrast ratio len AAA (7:1+) cho tat ca text
- Border day hon (2px thay vi 1px)
- Icon dam hon
- Loai bo gradient va shadow me

#### Simple Navigation Mode (tuong lai)

- An bot cac tinh nang it dung
- Chi hien: Trang chu, Lich hen, Nhac thuoc, Goi dien
- Nut lon hon (64px height)
- Font mac dinh "Lon"

### 9.3 Touch Targets

| Element | Min size | Spacing |
|---------|----------|---------|
| Button primary | 48px height, full width | 12px giua cac button |
| Icon button | 48x48px (bao gom padding) | 8px |
| List item / Card | 56px min height | 8px gap |
| Tab bar item | 48x48px touch area | 0 (sap ke) |
| Checkbox / Radio | 48x48px touch area | 12px |
| Link trong text | 48px min height (line height) | padding 4px |

### 9.4 Screen Reader (VoiceOver / TalkBack)

#### Semantic HTML

```html
<!-- Patient Dashboard -->
<main role="main" aria-label="Trang chu">
  <section aria-labelledby="upcoming-appointments">
    <h2 id="upcoming-appointments">Lich hen sap toi</h2>
    <article role="listitem" aria-label="Lich hen voi BS. Nguyen Van A, ngay 20 thang 3 nam 2026, luc 9 gio 30, da xac nhan">
      ...
    </article>
  </section>

  <section aria-labelledby="medication-reminders">
    <h2 id="medication-reminders">Nhac uong thuoc hom nay</h2>
    <article aria-label="Metformin 500mg, 1 vien, sau an trua, den gio uong">
      <button aria-label="Xac nhan da uong Metformin 500mg">Da uong</button>
      <button aria-label="Bo qua uong Metformin 500mg">Bo qua</button>
    </article>
  </section>
</main>

<!-- Ket qua xet nghiem -->
<article aria-label="Duong huyet luc doi, gia tri 128 miligam tren decilit, cao hon binh thuong, khoang tham chieu 70 den 110">
  <span aria-hidden="true">[visual range bar]</span>
  <span class="sr-only">128 mg/dL, cao hon khoang binh thuong 70-110 mg/dL</span>
</article>
```

#### ARIA Labels cho medical data

| Element | ARIA label pattern |
|---------|-------------------|
| Ket qua XN | "[Ten XN], gia tri [X] [don vi], [binh thuong/bat thuong], khoang tham chieu [min] den [max]" |
| Lich hen | "Lich hen voi [BS], ngay [ngay], luc [gio], [trang thai]" |
| Thuoc | "[Ten thuoc] [lieu], [cach dung], [thoi gian], trang thai [dang dung/da ket thuc]" |
| Rating stars | "Danh gia [X] tren 5 sao" |
| Badge | "[So] thong bao chua doc" |

### 9.5 Keyboard Navigation (Web/Tablet)

| Phim | Hanh dong |
|------|-----------|
| Tab | Di chuyen giua cac element tuong tac |
| Shift+Tab | Di chuyen nguoc |
| Enter/Space | Kich hoat button, link, checkbox |
| Arrow Up/Down | Di chuyen trong danh sach |
| Escape | Dong modal, bottom sheet, dropdown |
| Home/End | Den dau/cuoi danh sach |

Focus indicator: outline 2px primary-500, offset 2px (de thay, khong bi mat)

### 9.6 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }

  .skeleton-loading {
    animation: none;
    background: var(--pp-bg-tertiary);
  }

  .pull-to-refresh {
    /* Khong co spin animation, chi hien text */
  }

  .lottie-animation {
    /* Hien frame cuoi cung (static) thay vi animation */
  }
}
```

---

## 10. Vietnamese Localization & Patient-Friendly Language

### 10.1 Nguyen tac ngon ngu

- **Khong dung thuat ngu y khoa phuc tap**: "Bat thuong" thay vi "Abnormal", "Duong huyet" thay vi "Glucose", "Bach cau" thay vi "WBC"
- **Giai thich don gian**: Ben canh ten ky thuat, them mo ta de hieu. VD: "Hemoglobin (Huyet sac to — chi so mau trong mau)"
- **Giong van than thien, tich cuc**: "Chao mung ban!", "Ket qua da san sang", "Cam on ban da danh gia"
- **Tranh giong van menh lenh**: "Moi ban chon" thay vi "Hay chon", "Ban co the" thay vi "Ban phai"
- **Nhat quan**: Cung 1 thuat ngu dung xuyen suot. VD: luon dung "Lich hen" (khong doi sang "Cuoc hen" hay "Dat lich")

### 10.2 Bang thuat ngu (Glossary)

| Thuat ngu ky thuat | Hien thi cho benh nhan (Tieng Viet) | Hien thi (English) |
|---------------------|--------------------------------------|---------------------|
| Appointment | Lich hen | Appointment |
| Lab Result | Ket qua xet nghiem | Lab Result |
| Diagnostic Report | Ket qua chan doan hinh anh | Imaging Result |
| Prescription | Don thuoc | Prescription |
| Medication Reminder | Nhac uong thuoc | Medication Reminder |
| Encounter | Luot kham | Visit |
| Diagnosis / Condition | Tinh trang suc khoe / Benh ly | Condition |
| Vital Signs | Chi so sinh ton | Vital Signs |
| Allergy | Di ung | Allergy |
| Immunization | Tiem chung | Vaccination |
| Consent | Dong y / Phieu dong y | Consent |
| Invoice | Hoa don | Invoice |
| Payment | Thanh toan | Payment |
| BHYT | Bao hiem y te | Health Insurance |
| Referral | Giay chuyen tuyen | Referral |
| Health Summary | Tom tat suc khoe | Health Summary |
| Trend Chart | Bieu do xu huong | Trend Chart |
| Adherence | Tuan thu uong thuoc | Medication Adherence |

### 10.3 Tin nhan he thong (System Messages)

#### Thong bao thanh cong

| Hanh dong | Message |
|-----------|---------|
| Dat lich | "Dat lich thanh cong! Hen gap ban ngay [ngay] luc [gio]." |
| Thanh toan | "Thanh toan thanh cong! So tien: [X] VND qua [phuong thuc]." |
| Da uong thuoc | "Tuyet voi! Ban da uong thuoc dung gio." |
| Gui danh gia | "Cam on ban da danh gia! Gop y cua ban giup chung toi cai thien dich vu." |
| Gui tin nhan | "Tin nhan da gui. Bac si se phan hoi som nhat co the." |

#### Thong bao loi

| Tinh huong | Message |
|------------|---------|
| Mat mang | "Khong co ket noi mang. Vui long kiem tra lai." |
| Loi server | "He thong dang ban. Vui long thu lai sau it phut." |
| Thanh toan loi | "Thanh toan khong thanh cong. Ban co the thu lai hoac chon phuong thuc khac." |
| Vuot gioi han dat lich | "Ban da dat [X] lich hom nay. Gioi han moi ngay la [Y] lich hen." |
| Vuot gioi han tin nhan | "Ban da gui [X] tin nhan hom nay. Gioi han moi ngay la [Y] tin nhan." |
| File qua lon | "File vuot qua [X]MB. Vui long chon file nho hon." |
| Tai khoan bi khoa | "Tai khoan tam khoa do nhap sai mat khau [X] lan. Vui long thu lai sau [Y] phut hoac lien he ho tro." |

#### Push Notifications

| Loai | Title | Body |
|------|-------|------|
| Nhac lich hen (24h) | Nhac lich kham ngay mai | Ban co lich kham voi BS. [Ten] vao luc [gio], ngay [ngay]. |
| Nhac lich hen (2h) | Lich kham sap den | Con 2 gio nua la den gio kham voi BS. [Ten]. Nho mang theo giay to can thiet. |
| Ket qua XN | Ket qua xet nghiem da co | Ket qua [ten XN] cua ban da san sang. Tap de xem chi tiet. |
| Nhac thuoc | Den gio uong thuoc | [Ten thuoc] [lieu] — [cach dung]. Tap de xac nhan. |
| Tin nhan BS | Tin nhan tu BS. [Ten] | Ban co tin nhan moi tu bac si. Tap de xem. |
| Thanh toan | Thanh toan thanh cong | Ban da thanh toan [X] VND thanh cong. |
| Consent | Phieu dong y can ky | Ban co phieu dong y moi can xem va ky. |
| Khao sat | Cho ban danh gia | Ban vua kham tai [Ten BV]. Hay chia se cam nhan cua ban! |

### 10.4 Date & Number Formatting

| Loai | Format | Vi du |
|------|--------|-------|
| Ngay day du | dd/MM/yyyy | 20/03/2026 |
| Ngay ngan | dd/MM | 20/03 |
| Ngay voi thu | Thu X, dd/MM/yyyy | Thu 4, 20/03/2026 |
| Gio | HH:mm | 09:30 |
| Ngay gio | dd/MM/yyyy HH:mm | 20/03/2026 09:30 |
| Tuong doi | X phut/gio/ngay truoc | 5 phut truoc, 2 gio truoc, Hom qua |
| Tien | X,XXX VND (co dau cham ngan) | 375.000 VND |
| So dien thoai | 0XXX XXX XXX | 0912 345 678 |
| Ma benh nhan | BN-YYYY-XXXXXX | BN-2024-001234 |

### 10.5 Multi-language Support (next-intl)

Mac dinh: Tieng Viet. Ho tro Tieng Anh.

```
/messages
  /vi.json    <- Tieng Viet (default)
  /en.json    <- Tieng Anh
```

Chuyen ngon ngu: Cai dat > Ngon ngu > Tieng Viet / English

Thuat ngu y khoa: hien song ngu khi o che do Tieng Viet. VD: "Duong huyet (Glucose)"

---

## 11. Usability Testing Plan

### 11.1 Test Scenarios

| # | Scenario | Persona | Tieu chi thanh cong | Thoi gian muc tieu |
|---|----------|---------|---------------------|---------------------|
| 1 | Dang ky tai khoan moi | Benh nhan tre | Hoan tat 5 buoc | < 3 phut |
| 2 | Dang nhap bang van tay | Nguoi cao tuoi | Vao duoc dashboard | < 10 giay |
| 3 | Dat lich hen kham | Benh nhan tre | Chon CK/BS/Slot, xac nhan | < 2 phut |
| 4 | Xem ket qua XN | Benh nhan tre | Tim duoc ket qua, hieu duoc chi so bat thuong | < 1 phut |
| 5 | Xac nhan da uong thuoc | Nguoi cao tuoi | Tap duoc nut "Da uong" | < 15 giay |
| 6 | Thanh toan hoa don | Benh nhan tre | Hoan tat thanh toan qua MoMo | < 2 phut |
| 7 | Gui tin nhan cho bac si | Benh nhan tre | Gui duoc tin nhan, thay trang thai | < 1 phut |
| 8 | Dat lich cho con | Phu huynh | Switch profile, dat lich thanh cong | < 3 phut |
| 9 | Thay doi co chu | Nguoi cao tuoi | Tim duoc cai dat, doi co chu thanh cong | < 1 phut |
| 10 | Xem don thuoc va tai PDF | Benh nhan tre | Xem chi tiet va tai file thanh cong | < 1 phut |

### 11.2 Success Metrics

| Metric | Muc tieu | Cong cu do |
|--------|----------|-----------|
| SUS Score | > 80 (Good) | System Usability Scale survey |
| Task completion rate | > 90% | Quan sat truc tiep |
| Task completion time | Theo tung scenario (xem tren) | Stopwatch |
| Error rate | < 5% | Dem so loi/tong so tac vu |
| Elderly task completion | > 80% | Test voi nhom 60+ |
| App rating target | > 4.5/5 | App Store / Google Play |
| NPS (Net Promoter Score) | > 50 | Khao sat sau 1 thang su dung |

### 11.3 Testing Schedule

| Phase | Thoi gian | Noi dung | So luong |
|-------|-----------|----------|----------|
| Alpha | Sprint 7 | Guerrilla testing voi 5 nhan vien noi bo | 5 nguoi |
| Beta | Sprint 8 | Usability testing voi benh nhan that (mixed age) | 10 nguoi |
| UAT | Sprint 9 | Full UAT voi nhom benh nhan da dang tuoi/tech | 20 nguoi |
| Post-launch | Thang 1 sau go-live | Analytics review + survey | Tat ca users |

---

## 12. Technical Notes

### 12.1 Tech Stack cho Patient Portal

| Thanh phan | Cong nghe | Ly do |
|------------|-----------|-------|
| Web Portal (PWA) | Next.js 14 (App Router) + TypeScript | Dong bo voi tech stack chinh, SSR/SSG cho SEO health articles |
| Mobile App | React Native (Expo) | Cross-platform, code sharing voi web (logic layer) |
| UI Components | shadcn/ui (web) + React Native Paper (mobile) | Consistent design system |
| State Management | Zustand + TanStack Query | Lightweight, cache-first cho offline |
| Forms | React Hook Form + Zod | Validation consistent FE/BE |
| Charts | Recharts (web) + Victory Native (mobile) | Trend charts, adherence charts |
| Push Notification | FCM (Android/Web) + APNs (iOS) | Tieu chuan industry |
| Offline | Service Worker (web) + AsyncStorage (mobile) | Cache du lieu da xem |
| i18n | next-intl (web) + react-i18next (mobile) | Multi-language |
| Animation | Framer Motion (web) + Reanimated (mobile) | Smooth interactions |
| Biometric | WebAuthn (web) + expo-local-authentication (mobile) | Dang nhap sinh trac hoc |

### 12.2 Performance Budget

| Metric | Muc tieu | Ghi chu |
|--------|----------|---------|
| First Contentful Paint | < 1.5s (4G) | SSR + skeleton |
| Largest Contentful Paint | < 2.5s (4G) | Lazy load images |
| Time to Interactive | < 3s (4G) | Code splitting |
| Cumulative Layout Shift | < 0.1 | Skeleton giong layout |
| JS Bundle (initial) | < 150KB gzipped | Tree shaking, dynamic import |
| API Response (cached) | < 100ms | TanStack Query cache |
| API Response (network) | < 500ms P95 | Backend optimization |
| Offline shell load | < 500ms | Service worker cache |

### 12.3 Tenant Branding System

Moi tenant co the tuy chinh:

```typescript
interface TenantBranding {
  logo_url: string;          // Logo benh vien (header + login)
  primary_color: string;     // Mau chinh (mac dinh #2563EB)
  app_name: string;          // Ten hien thi ("BV Da khoa X")
  favicon_url?: string;      // Favicon cho web
  splash_color?: string;     // Mau splash screen
}
```

CSS custom properties duoc override tai runtime:

```css
:root {
  --pp-primary-500: var(--tenant-primary, #3B82F6);
  --pp-primary-600: color-mix(in srgb, var(--tenant-primary, #3B82F6) 85%, black);
  --pp-primary-700: color-mix(in srgb, var(--tenant-primary, #3B82F6) 70%, black);
  --pp-primary-100: color-mix(in srgb, var(--tenant-primary, #3B82F6) 10%, white);
  --pp-primary-50: color-mix(in srgb, var(--tenant-primary, #3B82F6) 5%, white);
}
```

---

## 13. Design Handoff Checklist

| # | Hang muc | Trang thai | Ghi chu |
|---|----------|-----------|---------|
| 1 | Design tokens (colors, typography, spacing) | Hoan thanh | Section 1 |
| 2 | User personas | Hoan thanh | Section 2 |
| 3 | Layout architecture (mobile/tablet/desktop) | Hoan thanh | Section 3 |
| 4 | Screen inventory & MVP classification | Hoan thanh | Section 4 |
| 5 | Wireframe descriptions (12 man hinh chinh) | Hoan thanh | Section 5 |
| 6 | Component specifications (9 components) | Hoan thanh | Section 6 |
| 7 | Interaction patterns & patient journey | Hoan thanh | Section 7 |
| 8 | Mobile-first patterns | Hoan thanh | Section 8 |
| 9 | Accessibility (WCAG 2.1 AA + elderly) | Hoan thanh | Section 9 |
| 10 | Vietnamese localization & glossary | Hoan thanh | Section 10 |
| 11 | Usability testing plan | Hoan thanh | Section 11 |
| 12 | Technical notes & performance budget | Hoan thanh | Section 12 |

---

*Tai lieu nay duoc tao boi UX-EMR Agent. Moi quyet dinh thiet ke deu huong toi 2 muc tieu: (1) Benh nhan de su dung, ke ca nguoi cao tuoi va nguoi co tech literacy thap; (2) Bao mat du lieu suc khoe theo quy dinh Viet Nam va chuan quoc te.*
