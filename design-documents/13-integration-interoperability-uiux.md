# Module 13: Tich hop & Lien thong — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-18 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System Foundation — Integration-Specific Tokens

### 1.1 Color Palette bo sung cho Integration Module

Module 13 ke thua toan bo Design System Foundation tu Module 01 (xem `01-patient-administration-uiux.md` Section 1). Duoi day la cac design token bo sung dac thu cho giao dien tich hop va lien thong.

#### Mau trang thai ket noi (Connection Status)

```css
/* Connected / Online — Diem tich hop dang hoat dong binh thuong */
--conn-connected: #16A34A;
--conn-connected-bg: #F0FDF4;
--conn-connected-border: #BBF7D0;

/* Degraded / Slow — Ket noi cham, latency cao (P95 > 2s) */
--conn-degraded: #CA8A04;
--conn-degraded-bg: #FEFCE8;
--conn-degraded-border: #FEF08A;

/* Disconnected / Offline — Mat ket noi, endpoint khong phan hoi */
--conn-disconnected: #DC2626;
--conn-disconnected-bg: #FEF2F2;
--conn-disconnected-border: #FECACA;

/* Circuit Open — Circuit breaker da mo, dang chan request */
--conn-circuit-open: #7C3AED;
--conn-circuit-open-bg: #F5F3FF;
--conn-circuit-open-border: #DDD6FE;

/* Maintenance — Dang bao tri theo lich */
--conn-maintenance: #6B7280;
--conn-maintenance-bg: #F9FAFB;
--conn-maintenance-border: #E5E7EB;

/* Unknown / Not Configured — Chua cau hinh hoac khong xac dinh */
--conn-unknown: #94A3B8;
--conn-unknown-bg: #F8FAFC;
--conn-unknown-border: #E2E8F0;
```

**Ly do thiet ke**: Mau xanh la/vang/do theo traffic light pattern quen thuoc voi SysAdmin. Mau tim cho circuit breaker la trang thai dac biet (khong phai loi binh thuong) — can phan biet voi disconnected (do) de SysAdmin hieu dung tinh trang. Mau xam cho maintenance va unknown — trang thai khong can hanh dong khan cap.

#### Mau trang thai dong bo (Sync Status)

```css
/* Synced — Du lieu da dong bo thanh cong */
--sync-synced: #16A34A;
--sync-synced-bg: #F0FDF4;

/* Syncing — Dang dong bo */
--sync-syncing: #2563EB;
--sync-syncing-bg: #EFF6FF;

/* Pending — Cho dong bo (trong queue) */
--sync-pending: #CA8A04;
--sync-pending-bg: #FEFCE8;

/* Failed — Dong bo that bai */
--sync-failed: #DC2626;
--sync-failed-bg: #FEF2F2;

/* Stale — Du lieu cu, can dong bo lai (TTL het han) */
--sync-stale: #EA580C;
--sync-stale-bg: #FFF7ED;
```

#### Mau loai message (Message Type Indicators)

```css
/* BHXH — Bao hiem Xa hoi (cam nhan + xanh duong nha nuoc) */
--msg-bhxh: #1D4ED8;
--msg-bhxh-bg: #EFF6FF;

/* BYT CSDL QG — Co so du lieu quoc gia (xanh duong dam — chinh phu) */
--msg-byt: #1E40AF;
--msg-byt-bg: #DBEAFE;

/* FHIR — Chuan quoc te (cam nhan dien FHIR brand) */
--msg-fhir: #EA580C;
--msg-fhir-bg: #FFF7ED;

/* HL7 v2 — Legacy messaging (xam xanh — legacy system) */
--msg-hl7v2: #475569;
--msg-hl7v2-bg: #F1F5F9;

/* LIS — He thong xet nghiem (xanh la — lab) */
--msg-lis: #059669;
--msg-lis-bg: #ECFDF5;

/* PACS/DICOM — He thong hinh anh (tim — imaging) */
--msg-pacs: #7C3AED;
--msg-pacs-bg: #F5F3FF;

/* Payment — Cong thanh toan (xanh duong — tai chinh) */
--msg-payment: #0891B2;
--msg-payment-bg: #ECFEFF;

/* SMS/Email — Thong bao (xam) */
--msg-notification: #6B7280;
--msg-notification-bg: #F9FAFB;

/* Webhook — Event-driven (xanh ngoc) */
--msg-webhook: #0D9488;
--msg-webhook-bg: #F0FDFA;

/* SSO/Auth — Xac thuc (xanh dam) */
--msg-auth: #1E3A8A;
--msg-auth-bg: #EFF6FF;
```

**Ly do thiet ke**: Moi loai tich hop co mau rieng de SysAdmin nhan dien nhanh tren dashboard va trong log. Mau duoc chon de co contrast tot voi nhau khi hien thi cung luc tren bieu do.

#### Mau API Health (Suc khoe API)

```css
/* Healthy — P95 < 500ms, error rate < 1% */
--api-healthy: #16A34A;
--api-healthy-bg: #F0FDF4;

/* Warning — P95 500ms-2s hoac error rate 1-5% */
--api-warning: #CA8A04;
--api-warning-bg: #FEFCE8;

/* Critical — P95 > 2s hoac error rate > 5% */
--api-critical: #DC2626;
--api-critical-bg: #FEF2F2;

/* Down — Khong phan hoi */
--api-down: #1E293B;
--api-down-bg: #F1F5F9;
```

#### Mau huong du lieu (Direction Indicators)

```css
/* Outbound — Du lieu gui ra ngoai */
--direction-outbound: #2563EB;

/* Inbound — Du lieu nhan vao */
--direction-inbound: #16A34A;

/* Bidirectional — Hai chieu */
--direction-bidirectional: #7C3AED;
```

### 1.2 Iconography bo sung

Module 13 su dung bo icon `lucide-react` (tich hop san trong shadcn/ui). Cac icon dac thu:

| Muc dich | Icon | Lucide name |
|----------|------|-------------|
| Trang thai ket noi | O tron co dau check/X | `CheckCircle2`, `XCircle`, `AlertCircle` |
| Outbound message | Mui ten phai | `ArrowUpRight` |
| Inbound message | Mui ten trai | `ArrowDownLeft` |
| Dong bo | 2 mui ten vong tron | `RefreshCw` |
| API endpoint | O khoa | `Key` |
| Webhook | Chuong | `Bell` |
| Certificate | Shield co check | `ShieldCheck` |
| Circuit breaker | Cong tac dien | `ToggleRight` / `ToggleLeft` |
| Queue / DLQ | Hang doi | `ListOrdered` |
| Retry | Mui ten quay lai | `RotateCcw` |
| Log / Audit | Cuon giay | `ScrollText` |
| XML / JSON | Ngoac nhon / ngoac vuong | `FileCode2` |
| BHXH | Toa nha chinh phu | `Landmark` |
| SMS | Dien thoai | `Smartphone` |
| Email | Thu | `Mail` |
| Filter | Pheu loc | `Filter` |
| Download/Export | Mui ten xuong | `Download` |
| Upload/Import | Mui ten len | `Upload` |
| Settings | Banh rang | `Settings` |
| Health check | Tim | `HeartPulse` |

### 1.3 Typography bo sung

Module 13 su dung nhieu ma ky thuat (UUID, XML tags, API endpoints, message IDs). Quy tac bo sung:

| Muc dich | Size | Weight | Font | Vi du |
|----------|------|--------|------|-------|
| UUID / Message ID | text-xs (12px) | medium (500) | JetBrains Mono | `a1b2c3d4-e5f6-...` |
| API endpoint URL | text-sm (14px) | normal (400) | JetBrains Mono | `https://bhxh.gov.vn/api/v1/claim` |
| XML tag name | text-sm (14px) | medium (500) | JetBrains Mono | `<HSBADT_THONGDIEP>` |
| HTTP method badge | text-xs (12px) | bold (700) | Inter | `GET` `POST` `PUT` |
| Status code | text-sm (14px) | semibold (600) | JetBrains Mono | `200` `429` `500` |
| Throughput number | text-2xl (24px) | bold (700) | Inter | `1,234 msg/h` |
| Latency value | text-lg (18px) | semibold (600) | JetBrains Mono | `245ms` |
| Error count (critical) | text-xl (20px) | bold (700) | Inter, mau --alert-critical | `47 errors` |

### 1.4 Spacing va Layout Tokens dac thu

```css
/* Dashboard grid gap */
--dashboard-gap: 1.5rem;        /* 24px — khoang cach giua cac card tren dashboard */

/* Sidebar navigation width */
--sidebar-width: 260px;         /* Panel dieu huong trai */
--sidebar-collapsed: 64px;      /* Khi thu gon chi hien icon */

/* Log viewer row height */
--log-row-height: 40px;         /* Chieu cao 1 dong trong bang log */
--log-row-expanded: auto;       /* Mo rong khi click xem chi tiet */

/* Status indicator size */
--status-dot-sm: 8px;           /* Dot nho trong bang danh sach */
--status-dot-md: 12px;          /* Dot trung binh tren card */
--status-dot-lg: 16px;          /* Dot lon tren dashboard overview */

/* Code/XML viewer */
--code-line-height: 1.6;        /* Line height cho code viewer */
--code-padding: 1rem;           /* Padding trong code block */
```

---

## 2. User Personas

### 2.1 Persona: System Administrator (SysAdmin)

**Demographics:**
- Tuoi: 28-40
- Hoc van: Cu nhan CNTT / Dien tu Vien thong
- Kinh nghiem IT: 5-10 nam, trong do 2-5 nam quan tri he thong benh vien
- Tech proficiency: Cao
- Thiet bi: Desktop workstation (primary), laptop (remote), mobile (on-call alerts)

**Context su dung:**
- Lam viec ca ngay (8h-17h), nhung co the bi goi bat ky luc nao khi co su co tich hop
- Quan ly 5-20 diem tich hop (endpoints) dong thoi
- Theo doi hang tram nghin message/ngay qua cac kenh tich hop
- Thuong xuyen lam viec voi terminal, log files, va monitoring tools
- Co the quan ly nhieu tenant (benh vien) cung luc

**Pain Points:**
- Kho theo doi trang thai tat ca diem tich hop cung luc — phai kiem tra tung cai
- Khi co loi, mat nhieu thoi gian tim root cause trong log khong co cong cu loc tot
- Alert qua nhieu (noisy alerts) dan den bo qua alert quan trong
- Khong co dashboard tong hop — phai dung nhieu tool rieng le (Grafana, Kibana, custom scripts)
- Kho giai thich tinh trang ky thuat cho IT Manager / Ban giam doc

**Needs:**
- Dashboard tong quan tat ca ket noi tren 1 man hinh (single pane of glass)
- Tim kiem va loc log nhanh (< 3s) theo nhieu tieu chi
- Alert thong minh: phan nhom, de-duplicate, escalation
- Retry/re-send message that bai chi voi 1-2 click
- Xem XML/JSON payload truc tiep khong can tai ve
- Test ket noi (ping/health check) tu giao dien
- Thong ke realtime: throughput, latency, error rate

**Ky nang ky thuat:**
- Hieu HL7 v2, FHIR, XML, JSON, REST API
- Quen voi Kafka, Redis, database queries
- Doc duoc log files, stack traces
- Hieu ve networking (DNS, TLS, certificates)

---

### 2.2 Persona: Integration Engineer (Ky su Tich hop)

**Demographics:**
- Tuoi: 25-35
- Hoc van: Cu nhan/Thac si CNTT
- Kinh nghiem: 3-7 nam phat trien phan mem, chuyen ve system integration
- Tech proficiency: Rat cao
- Thiet bi: Desktop workstation voi nhieu man hinh

**Context su dung:**
- Cau hinh va trien khai ket noi moi voi he thong ben ngoai (LIS, PACS, BHXH)
- Xay dung va chinh sua data mapping giua EMR va he thong ngoai
- Debug van de tich hop phuc tap (data transformation errors, protocol issues)
- Lam viec voi vendor LIS/PACS de troubleshoot
- Tham gia UAT voi ke toan (BHXH), ky thuat vien XN (LIS), ky thuat vien CDHA (PACS)

**Pain Points:**
- Mapping du lieu giua cac he thong co schema khac nhau rat mat thoi gian
- Kho test tich hop ma khong co sandbox cua doi tac
- Thieu cong cu visual de xem data flow va transformation pipeline
- Thay doi schema o 1 phia (VD: BHXH cap nhat XML 4210) gay ra loi khong luong truoc
- Khong co version control cho cau hinh tich hop

**Needs:**
- Data mapping editor truc quan (drag-and-drop hoac visual mapping)
- XML/JSON diff viewer de so sanh expected vs actual
- Sandbox/mock mode de test ma khong anh huong production
- API documentation browser tich hop
- Message replay: gui lai message cu de test
- Xem raw request/response cho moi giao dich
- Version history cua cau hinh endpoint

---

### 2.3 Persona: IT Manager benh vien

**Demographics:**
- Tuoi: 35-50
- Hoc van: Cu nhan CNTT, co the co MBA
- Kinh nghiem: 10+ nam, 5+ nam quan ly IT y te
- Tech proficiency: Trung binh-Cao (hieu khai niem, khong can biet chi tiet ky thuat)
- Thiet bi: Laptop (primary), mobile (xem bao cao)

**Context su dung:**
- Giam sat tong the hoat dong tich hop cua benh vien
- Bao cao cho Ban giam doc ve tinh trang lien thong
- Lam viec voi BHXH, So Y te ve viec tuan thu quy dinh
- Quyet dinh nghi su va ngan sach cho cac du an tich hop moi
- Duyet yeu cau cap API key cho doi tac ben ngoai

**Pain Points:**
- Can so lieu tong hop (KPIs) nhung thong tin ky thuat qua chi tiet
- Kho danh gia duoc he thong dang hoat dong tot hay co van de tiem an
- Bao cao cho BGD phai tu tong hop tu nhieu nguon
- Khong biet tinh hinh tuan thu quy dinh (QCVN, BHXH) dang o muc nao

**Needs:**
- Executive dashboard: chi so chinh (uptime, success rate, compliance score)
- Bao cao tu dong hang tuan/thang (PDF/email)
- Alert chi khi co van de nghiem trong (khong can biet moi loi nho)
- Compliance checklist: tuan thu QCVN, BHXH, ND 102 o muc nao
- So sanh hieu nang theo thoi gian (trending)
- Giao dien don gian, khong doi hoi kien thuc ky thuat sau

---

### 2.4 Persona: Ke toan benh vien (BHXH Claim User)

**Demographics:**
- Tuoi: 30-50
- Hoc van: Cu nhan Ke toan / Tai chinh
- Kinh nghiem: 5+ nam ke toan benh vien, quen voi XML 4210
- Tech proficiency: Trung binh
- Thiet bi: Desktop workstation

**Context su dung:**
- Gui claim BHXH hang ngay (10-100 ho so/ngay)
- Theo doi trang thai claim, xu ly tu choi, doi soat
- Quen voi phan mem BHXH hien tai (Dan Tri, VNPT-HIS)
- Lam viec duoi ap luc deadline quyet toan hang thang

**Pain Points:**
- Phai nhap lai du lieu tu EMR sang phan mem BHXH — mat thoi gian, de sai
- Khi claim bi tu choi, kho tim duoc ho so goc de sua
- Doi soat thu cong giua EMR va BHXH rat mat thoi gian
- Khong co cong cu validate truoc khi gui — phai gui roi moi biet loi

**Needs:**
- Gui claim truc tiep tu EMR (khong can export/import)
- Validate truoc khi gui — biet loi ngay de sua
- Danh sach claim ro rang voi trang thai, filter theo ngay/khoa/trang thai
- Khi bi tu choi: hien thi ly do cu the, link den ho so goc de sua
- Bao cao doi soat tu dong
- Giao dien quen thuoc (tuong tu phan mem BHXH hien tai)

---

## 3. Layout Architecture

### 3.1 Tong quan Layout

Module 13 su dung **Admin Layout** (khac voi Clinical Layout cua cac module lam sang). Day la giao dien danh cho nguoi dung ky thuat (SysAdmin, Integration Engineer) va nghiep vu chuyen biet (Ke toan BHXH).

```
+------------------------------------------------------------------+
| Top Navigation Bar (64px)                                         |
| [Logo] [Breadcrumb: Quan tri > Tich hop > Dashboard]   [User] [?]|
+----------+-------------------------------------------------------+
| Sidebar  | Main Content Area                                      |
| (260px)  |                                                        |
|          | +---------------------------------------------------+  |
| [Search] | | Page Header (Action bar)                          |  |
|          | | [Title]            [Filter] [Refresh] [+ Them moi] |  |
| Dashboard| +---------------------------------------------------+  |
| BHXH     |                                                        |
| QCVN 01  | +---------------------------------------------------+  |
| FHIR     | | Content Area (scrollable)                         |  |
| HL7 v2   | |                                                   |  |
| LIS/PACS | | [Cards / Tables / Charts / Editors]               |  |
| SMS/Email| |                                                   |  |
| Webhook  | |                                                   |  |
| API Keys | |                                                   |  |
| Log      | |                                                   |  |
| Cau hinh | |                                                   |  |
|          | +---------------------------------------------------+  |
+----------+-------------------------------------------------------+
```

**Ly do thiet ke:**
- Sidebar co dinh giup dieu huong nhanh giua cac loai tich hop (thay vi tab ngang — vi co nhieu muc)
- Sidebar co the thu gon (collapse) thanh 64px chi hien icon — tang dien tich content
- Main content rong toi da — phu hop cho dashboard cards, bang du lieu rong, va code/XML viewer
- Breadcrumb giup dinh vi vi tri trong hierarchy

### 3.2 Sidebar Navigation Structure

```
[Icon] Dashboard                    ← Tong quan tat ca ket noi
---
LIEN THONG QUOC GIA
  [Icon] BHXH (XML 4210)           ← Gui claim, tra cuu the, doi soat
  [Icon] QCVN 01 (BYT)            ← Gui benh an, danh muc
  [Icon] VNeID                     ← Dong bo so suc khoe
  [Icon] CDC                       ← Bao cao benh truyen nhiem
---
KET NOI HE THONG
  [Icon] LIS (Xet nghiem)          ← Tich hop LIS
  [Icon] PACS/RIS (Hinh anh)       ← Tich hop PACS/DICOM
  [Icon] Thanh toan                 ← VNPay, Momo
  [Icon] SMS / Email               ← Quan ly thong bao
---
API & DEVELOPER
  [Icon] FHIR R4 API               ← FHIR server management
  [Icon] HL7 v2 Messages           ← HL7 v2 message monitor
  [Icon] Webhook                   ← Webhook subscriptions
  [Icon] API Keys                  ← Quan ly API key doi tac
  [Icon] Open API Docs             ← Swagger / API documentation
---
CONG CU
  [Icon] Nhat ky tich hop          ← Audit log toan bo
  [Icon] Nhap du lieu              ← Data import
  [Icon] Xuat du lieu              ← Data export
  [Icon] Data Mapping              ← Field mapping editor
---
CAU HINH
  [Icon] Diem tich hop             ← Quan ly endpoints
  [Icon] Chung chi so (PKI)        ← Certificate management
  [Icon] IP Whitelist              ← Quan ly IP
  [Icon] Rate Limiting             ← Cau hinh rate limit
```

**Badge tren menu item:**
- So do (badge mau do) canh `BHXH` = so claim bi tu choi chua xu ly
- So do canh `Nhat ky` = so message trong DLQ
- Dot xanh/do canh ten endpoint = trang thai ket noi realtime

### 3.3 Responsive Strategy

Module 13 chu yeu danh cho **desktop** (SysAdmin va Integration Engineer lam viec tren workstation). Tuy nhien, IT Manager can xem dashboard tren tablet/mobile.

| Breakpoint | Target | Layout | Chuc nang |
|------------|--------|--------|-----------|
| >= 1280px (Desktop) | SysAdmin, Engineer | Full sidebar + multi-panel content | Day du tat ca chuc nang |
| 768-1279px (Tablet) | IT Manager | Sidebar overlay (hamburger menu) + single panel | Dashboard, log viewer, bao cao |
| < 768px (Mobile) | IT Manager (on-call) | Bottom navigation + single panel | Chi xem dashboard, alerts, approve/reject |

---

## 4. Screen Inventory

### 4.1 MVP Screens (Sprint 9) — 6 tinh nang

| # | Man hinh | Persona chinh | Muc do phuc tap | Uu tien |
|---|----------|---------------|-----------------|---------|
| S01 | Integration Dashboard | SysAdmin, IT Manager | Cao | P0 |
| S02 | BHXH Claim Management (danh sach + gui) | Ke toan | Cao | P0 |
| S03 | BHXH Card Lookup (tra cuu the) | Ke toan (embedded in M1) | Trung binh | P0 |
| S04 | BHXH Claim Detail + Retry | Ke toan | Trung binh | P0 |
| S05 | BHXH Reconciliation Report (doi soat) | Ke toan | Trung binh | P0 |
| S06 | SMS/Email Configuration | SysAdmin | Trung binh | P0 |
| S07 | SMS/Email Delivery Log | SysAdmin | Trung binh | P0 |
| S08 | SSO Configuration (Keycloak) | SysAdmin | Trung binh | P0 |
| S09 | Integration Audit Log | SysAdmin | Cao | P0 |
| S10 | Integration Endpoint Management | SysAdmin | Trung binh | P0 |

### 4.2 Post-MVP Screens

#### Phase 4 (Aug-Sep 2026)

| # | Man hinh | Persona chinh | Muc do phuc tap |
|---|----------|---------------|-----------------|
| S11 | HL7 v2 Message Monitor | SysAdmin, Engineer | Cao |
| S12 | LIS Integration Config + Monitor | SysAdmin, Engineer | Cao |
| S13 | PACS/RIS Integration Config | SysAdmin, Engineer | Cao |
| S14 | DICOM Gateway Monitor | SysAdmin | Trung binh |
| S15 | Error & Retry Management (DLQ Viewer) | SysAdmin | Cao |

#### Phase 5-6 (Oct-Nov 2026)

| # | Man hinh | Persona chinh | Muc do phuc tap |
|---|----------|---------------|-----------------|
| S16 | FHIR R4 Endpoint Config | Engineer | Cao |
| S17 | FHIR Capability Statement Viewer | Engineer | Trung binh |
| S18 | QCVN 01 Message Exchange | SysAdmin | Cao |
| S19 | VNeID Health Record Sync | SysAdmin | Trung binh |
| S20 | CDC Reporting Interface | SysAdmin | Trung binh |
| S21 | Payment Gateway Config | SysAdmin | Trung binh |
| S22 | Webhook Subscription Management | Engineer | Trung binh |
| S23 | Webhook Delivery Log | SysAdmin | Trung binh |
| S24 | API Key Management | SysAdmin | Trung binh |
| S25 | Open API Documentation Browser | Engineer, Doi tac | Trung binh |
| S26 | Data Import Wizard | SysAdmin | Cao |
| S27 | Data Export Manager | SysAdmin | Trung binh |
| S28 | Data Mapping Editor | Engineer | Rat cao |
| S29 | Rate Limiting Configuration | SysAdmin | Trung binh |
| S30 | API Gateway Monitoring Dashboard | SysAdmin | Cao |

#### Phase 7 (Nov-Dec 2026)

| # | Man hinh | Persona chinh | Muc do phuc tap |
|---|----------|---------------|-----------------|
| S31 | MPI Configuration | SysAdmin | Cao |
| S32 | HIE Document Exchange | SysAdmin | Cao |
| S33 | IoT Device Management | SysAdmin | Trung binh |
| S34 | FHIR Bulk Export Manager | SysAdmin, Engineer | Trung binh |
| S35 | Certificate Management (PKI) | SysAdmin | Trung binh |
| S36 | IP Whitelist Management | SysAdmin | Thap |
| S37 | LDAP/IdP Configuration | SysAdmin | Trung binh |

---

## 5. Wireframe Descriptions — Man hinh chinh

### 5.1 S01 — Integration Dashboard (Tong quan tich hop)

**Muc dich**: Man hinh dau tien SysAdmin va IT Manager nhin thay khi vao module. Cung cap cai nhin toan canh ve tinh trang tat ca diem tich hop, giup phat hien van de nhanh nhat.

**Layout** (Desktop >= 1280px):

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Tong quan Tich hop]          [Auto-refresh: 30s v] [Refresh]|
+------------------------------------------------------------------+
|                                                                    |
| ROW 1: Summary KPI Cards (4 cards, equal width)                   |
| +---------------+ +---------------+ +---------------+ +---------+ |
| | Diem tich hop | | Message hom   | | Ty le thanh   | | DLQ     | |
| | [icon]        | | nay [icon]    | | cong [icon]   | | [icon]  | |
| | 12 Active     | | 2,847         | | 97.3%         | | 14      | |
| | 2 Degraded    | | +15% vs hom   | | [sparkline]   | | [badge  | |
| | 1 Down        | | qua           | | Target: 95%   | |  do]    | |
| +---------------+ +---------------+ +---------------+ +---------+ |
|                                                                    |
| ROW 2: Connection Status Grid (responsive grid)                   |
| +-------------------+ +-------------------+ +------------------+  |
| | BHXH Gateway      | | CSDL QG BYT       | | LIS (Roche)     |  |
| | [dot xanh] Online | | [dot xanh] Online | | [dot vang] Slow  |  |
| | Latency: 234ms    | | Latency: 567ms    | | Latency: 2.1s   |  |
| | Last msg: 2 min   | | Last sync: 1h     | | Last msg: 5 min  |  |
| | Today: 156 msg    | | Today: 12 msg     | | Today: 89 msg    |  |
| | Errors: 3         | | Errors: 0         | | Errors: 7        |  |
| +-------------------+ +-------------------+ +------------------+  |
| +-------------------+ +-------------------+ +------------------+  |
| | PACS (DCM4CHEE)   | | VNPay             | | SMS (Viettel)   |  |
| | [dot xanh] Online | | [dot xanh] Online | | [dot xanh] OK   |  |
| | ...               | | ...               | | ...              |  |
| +-------------------+ +-------------------+ +------------------+  |
|                                                                    |
| ROW 3: 2-column layout                                            |
| +-------------------------------+ +------------------------------+ |
| | Message Throughput (24h)      | | Error Rate (24h)             | |
| | [Area chart]                  | | [Line chart]                 | |
| | X: thoi gian (00:00-23:59)   | | X: thoi gian                 | |
| | Y: so message/gio            | | Y: % error                   | |
| | Lines: BHXH, QCVN, LIS,     | | Threshold line: 5% (do)      | |
| |   PACS, SMS, Email           | | Lines: theo endpoint         | |
| +-------------------------------+ +------------------------------+ |
|                                                                    |
| ROW 4: 2-column layout                                            |
| +-------------------------------+ +------------------------------+ |
| | Recent Errors (5 gan nhat)   | | BHXH Claims Summary          | |
| | [Table: Time, Type, Endpoint,| | Cho gui: 45                  | |
| |  Error, Status, Action]      | | Da gui: 1,234                | |
| | [row] 14:23 BHXH 500 [Retry] | | Chap nhan: 1,180             | |
| | [row] 14:21 LIS Timeout ...  | | Tu choi: 47  [Chi tiet >]    | |
| | [Xem tat ca >]               | | Can bo sung: 7               | |
| +-------------------------------+ +------------------------------+ |
+------------------------------------------------------------------+
```

**Tuong tac:**
- Auto-refresh mac dinh 30 giay, co the tat hoac thay doi interval (15s, 30s, 60s, 5m)
- Click vao bat ky Connection Card nao → di chuyen den man hinh chi tiet cua endpoint do
- Click vao KPI card "DLQ: 14" → di chuyen den man hinh Error & Retry Management
- Hover vao chart → tooltip hien thi gia tri cu the
- Click "Xem tat ca" trong Recent Errors → di chuyen den Integration Audit Log (S09) voi filter status=FAILED
- Connection cards co context menu (right-click hoac "..." button): Test Connection, View Logs, Edit Config, Disable

**Responsive (Tablet):**
- KPI cards: 2 cot x 2 hang (thay vi 4 cot)
- Connection grid: 2 cot (thay vi 3)
- Charts: full width, stacked
- Recent Errors va BHXH Summary: stacked

---

### 5.2 S02 — BHXH Claim Management (Quan ly claim BHXH)

**Muc dich**: Man hinh chinh cua Ke toan de gui va quan ly claim BHXH XML 4210. Tuong tu giao dien phan mem BHXH hien tai (Dan Tri) nhung tich hop trong EMR.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Quan ly Claim BHXH]                                         |
| [Tab: Cho gui | Da gui | Tu choi | Doi soat]                     |
+------------------------------------------------------------------+
|                                                                    |
| Filter Bar                                                        |
| [Date range picker] [Khoa v] [Trang thai v] [Ma BN] [Tim kiem]   |
| [Checkbox: Chon tat ca] [Gui da chon (0)] [Validate] [Xuat Excel]|
+------------------------------------------------------------------+
|                                                                    |
| Table: Danh sach ho so BHYT                                       |
| +----------------------------------------------------------------+|
| | [ ] | STT | Ma BN    | Ho ten        | So the BHYT      | ... ||
| |-----|-----|----------|---------------|------------------|-----||
| | [x] | 1   | BN-00123 | Nguyen Van A  | HS4019000001234  | ... ||
| | [x] | 2   | BN-00456 | Tran Thi B    | DN2010000005678  | ... ||
| | [ ] | 3   | BN-00789 | Le Van C      | HN1020000009012  | ... ||
| |     |     |          |               |                  |     ||
| +----------------------------------------------------------------+|
| Cac cot: Checkbox, STT, Ma BN, Ho ten, So the BHYT,              |
|   Ngay KCB, Chan doan (ICD-10), Tong chi phi, BHXH chi tra,      |
|   BN dong chi tra, Trang thai, Validate, Hanh dong               |
|                                                                    |
| Trang thai badges:                                                 |
|   [Chua gui] — badge xam                                          |
|   [Da gui] — badge xanh duong                                     |
|   [Da tiep nhan] — badge xanh la                                  |
|   [Tu choi] — badge do                                            |
|   [Can bo sung] — badge cam                                       |
|   [Dang xu ly] — badge xanh duong nhat + spinner                  |
|                                                                    |
| Pagination: [< Truoc] [1] [2] [3] ... [Sau >] | 20/50/100 per pg |
+------------------------------------------------------------------+
```

**Tab "Cho gui":**
- Hien thi cac ho so BHYT da hoan tat trong EMR nhung chua gui len BHXH Gateway
- Checkbox de chon tung ho so hoac "Chon tat ca"
- Nut "Validate" — chay validation XSD + business rules cho cac ho so da chon:
  - Neu pass: hien thi checkmark xanh ben canh ho so
  - Neu fail: hien thi icon X do + tooltip hien thi danh sach loi cu the
- Nut "Gui da chon (N)" — gui batch toi da 100 ho so:
  - Hien thi dialog xac nhan: "Ban sap gui N ho so len BHXH Gateway. Tiep tuc?"
  - Progress bar khi dang gui
  - Ket qua: N thanh cong, M that bai (voi ly do)

**Tab "Da gui":**
- Tat ca ho so da gui, sap xep theo ngay gui moi nhat
- Trang thai realtime: Da gui, Dang xu ly, Da tiep nhan, Tu choi
- Click vao 1 dong → mo S04 (Claim Detail)

**Tab "Tu choi":**
- Chi hien thi ho so bi tu choi
- Cot "Ly do tu choi" hien thi text tu BHXH
- Nut "Sua & Gui lai" → mo form sua du lieu → validate → gui lai

**Tab "Doi soat":**
- Bang doi soat: So sanh EMR vs BHXH
- Cot: Ma BN, Tong chi phi (EMR), Tong chi phi (BHXH), Chenh lech, Ly do
- Highlight dong co chenh lech bang mau vang
- Nut "Xuat bao cao doi soat" → PDF/Excel

**Tuong tac quan trong:**
- **Validate truoc khi gui** (BRL-13-001): He thong PHAI validate moi ho so truoc khi cho gui. Nut "Gui" chi active khi tat ca ho so da chon deu pass validation.
- **Confirmation dialog** truoc khi gui batch — tranh gui nham
- **Progress feedback** khi dang gui — khong de man hinh "treo" khong phan hoi
- **Keyboard shortcuts**: Ctrl+A (chon tat ca), Ctrl+Enter (gui da chon), F5 (refresh)

---

### 5.3 S03 — BHXH Card Lookup (Tra cuu the BHYT)

**Muc dich**: Component embedded trong man hinh Tiep nhan benh nhan (Module 01), khong phai man hinh doc lap. Cho phep tra cuu nhanh tinh trang the BHYT.

**Layout** (nhu 1 section trong form tiep nhan):

```
+------------------------------------------------------------------+
| Section: Thong tin BHYT                                           |
+------------------------------------------------------------------+
| So the BHYT: [________________] [Quet barcode] [Tra cuu]          |
|                                                                    |
| +--------------------------------------------------------------+  |
| | KET QUA TRA CUU                                    [Refresh] |  |
| |--------------------------------------------------------------|  |
| | Ho ten:          NGUYEN VAN A                                |  |
| | Ngay sinh:       15/05/1990                                  |  |
| | Noi DK KCB:      BV Da khoa tinh Binh Duong (74001)         |  |
| | Thoi han the:    01/01/2026 — 31/12/2026   [badge: Con han] |  |
| | Trai tuyen/      [badge xanh: Dung tuyen]                    |  |
| |   Dung tuyen:                                                |  |
| | Muc huong:       80%                                         |  |
| | Quyen loi:       Kham benh + Dieu tri noi tru                |  |
| |                                                              |  |
| | [icon info] Du lieu tra cuu luc 14:23 (cache 30 phut)        |  |
| +--------------------------------------------------------------+  |
|                                                                    |
| [!] Truong hop BHXH Gateway khong kha dung:                       |
| +--------------------------------------------------------------+  |
| | [icon warning vang] Khong the ket noi BHXH Gateway.          |  |
| | Ban co the nhap thu cong thong tin the BHYT.                 |  |
| | He thong se tu dong xac minh khi ket noi khoi phuc.          |  |
| | [Nhap thu cong]                                              |  |
| +--------------------------------------------------------------+  |
```

**Tuong tac:**
- Nhap so the BHYT (15 ky tu) hoac quet barcode → nut "Tra cuu" active
- Goi API BHXH Gateway → hien thi ket qua trong < 3s
- Cache ket qua 30 phut (hien thi thoi gian tra cuu + TTL)
- Neu the het han → badge do "Het han" + alert warning
- Neu Gateway down → hien thi fallback UI cho nhap thu cong
- Ket qua tra cuu tu dong dien vao cac truong tuong ung trong form tiep nhan

---

### 5.4 S04 — BHXH Claim Detail + Retry

**Muc dich**: Xem chi tiet 1 claim BHXH — du lieu da gui, response tu BHXH, loi validation, va cho phep sua/gui lai.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [< Quay lai] [H1: Chi tiet Claim BHXH] [Ma claim: CLM-20260318] |
| Trang thai: [badge do: Tu choi]  Ngay gui: 18/03/2026 14:23      |
+------------------------------------------------------------------+
|                                                                    |
| Tab: [Tong quan | XML Data | Response | Lich su | Audit Log]      |
|                                                                    |
| === Tab: Tong quan ===                                             |
|                                                                    |
| +-------------------------------+ +------------------------------+ |
| | Thong tin benh nhan           | | Thong tin claim              | |
| | Ma BN: BN-00123              | | Ma lien ket: ML-00001        | |
| | Ho ten: Nguyen Van A         | | So the BHYT: HS401900000123 | |
| | Ngay KCB: 15/03/2026        | | Ngay gui: 18/03/2026 14:23  | |
| | Chan doan: J15.9 (ICD-10)   | | So lan gui: 2                | |
| | Khoa: Noi khoa              | | Duration: 1,234ms            | |
| +-------------------------------+ +------------------------------+ |
|                                                                    |
| +----------------------------------------------------------------+ |
| | Chi phi                                                        | |
| |----------------------------------------------------------------| |
| | | Bang | Mo ta         | Thanh tien  | BHXH    | BN dong    | | |
| | |------|---------------|-------------|---------|------------| | |
| | | XML2 | Kham benh     | 150,000     | 120,000 | 30,000     | | |
| | | XML3 | Amoxicillin   | 45,000      | 36,000  | 9,000      | | |
| | | XML5 | XN cong thuc  | 120,000     | 96,000  | 24,000     | | |
| | |      | mau           |             |         |            | | |
| | |------|---------------|-------------|---------|------------| | |
| | | XML8 | TONG CONG     | 315,000     | 252,000 | 63,000     | | |
| +----------------------------------------------------------------+ |
|                                                                    |
| +----------------------------------------------------------------+ |
| | Ly do tu choi (tu BHXH)                            [Canh bao] | |
| |----------------------------------------------------------------| |
| | 1. Ma thuoc "ABC123" khong co trong danh muc BHXH             | |
| |    → Truong: XML3.MA_THUOC (dong 2)                           | |
| |    → [Sua truong nay]                                         | |
| | 2. Tong chi phi XML8 khong khop voi tong cac bang XML2-7      | |
| |    → Chenh lech: 5,000 VND                                    | |
| |    → [Xem chi tiet]                                           | |
| +----------------------------------------------------------------+ |
|                                                                    |
| [Sua & Gui lai]  [Xuat PDF]  [Huy claim]                         |
+------------------------------------------------------------------+
```

**Tab "XML Data":**
- Hien thi full XML da gui, co syntax highlighting
- Dong co loi duoc highlight bang mau do
- Line numbers
- Nut "Copy XML" va "Download XML"

**Tab "Response":**
- XML/JSON response tu BHXH Gateway
- Syntax highlighting

**Tab "Lich su":**
- Timeline cac lan gui: Lan 1 (tu choi) → Lan 2 (dang cho)
- Moi entry: thoi gian, trang thai, nguoi thuc hien, ly do

**Tab "Audit Log":**
- Log tat ca hanh dong lien quan den claim nay
- Ai, lam gi, luc nao

---

### 5.5 S09 — Integration Audit Log (Nhat ky tich hop)

**Muc dich**: Man hinh trung tam de xem tat ca giao dich tich hop. Day la cong cu chinh cua SysAdmin de debug va theo doi.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Nhat ky Tich hop]                     [Xuat bao cao] [Cau  |
|                                              hinh alert]          |
+------------------------------------------------------------------+
|                                                                    |
| Summary Bar (4 chi so nhanh cho khung thoi gian da chon)          |
| [Tong: 12,456] [Thanh cong: 12,102 (97.2%)] [That bai: 287]     |
| [DLQ: 14] [Avg duration: 345ms]                                   |
+------------------------------------------------------------------+
|                                                                    |
| Filter Bar (co the expand/collapse)                                |
| Row 1: [Thoi gian: Hom nay v] [Loai: Tat ca v] [Huong: Tat ca v]|
| Row 2: [Trang thai: Tat ca v] [Endpoint v] [Tim: Message ID, BN] |
| [Ap dung] [Xoa filter]                                            |
+------------------------------------------------------------------+
|                                                                    |
| Table: Log entries                                                 |
| +----------------------------------------------------------------+|
| | Thoi gian     | Loai  | Huong | Endpoint    | Msg ID | ...    ||
| |---------------|-------|-------|-------------|--------|--------||
| | 14:23:45.123  | BHXH  | OUT   | bhxh-prod   | ML-001 | ...    ||
| | 14:23:44.890  | LIS   | IN    | roche-lis   | ORU-02 | ...    ||
| | 14:23:41.456  | SMS   | OUT   | viettel-sms | SM-045 | ...    ||
| +----------------------------------------------------------------+|
| Cac cot day du: Thoi gian (sort), Loai (color-coded badge),       |
|   Huong (OUT↑/IN↓ icon), Endpoint, Message ID (mono font),        |
|   Record Type, Record Count, Trang thai (badge), Duration,         |
|   Retry Count, Hanh dong                                           |
|                                                                    |
| Click expand row:                                                  |
| +----------------------------------------------------------------+|
| | v 14:23:45.123 | BHXH | OUT | bhxh-prod | ML-001 | ...        ||
| |----------------------------------------------------------------||
| | Request:                              Response:                 ||
| | [XML viewer voi syntax highlight]     [XML viewer]              ||
| |                                                                 ||
| | Validation Errors: (neu co)           Digital Signature: Valid  ||
| | - Field X: Loi Y                                               ||
| |                                                                 ||
| | [Copy Request] [Copy Response] [Retry] [Xem claim chi tiet]   ||
| +----------------------------------------------------------------+|
|                                                                    |
| Pagination: Hien thi 1-50 cua 12,456  [< >]  [50/100/200 per pg]|
+------------------------------------------------------------------+
```

**Tuong tac:**
- **Realtime streaming** (optional): Toggle "Live mode" — log entries tu dong xuat hien o dau bang khi co message moi (WebSocket)
- **Click expand** dong → hien thi request/response payload inline (khong can chuyen trang)
- **Syntax highlighting** cho XML va JSON trong payload viewer
- **Tim kiem nhanh**: Go vao o tim kiem → autocomplete goi y (Message ID, Ma BN, endpoint name)
- **Saved filters**: Luu bo filter thuong dung (VD: "BHXH that bai hom nay")
- **Bulk retry**: Chon nhieu dong FAILED → "Retry da chon"
- **Export**: Xuat ket qua loc ra CSV/Excel

**Keyboard shortcuts:**
- `/` — Focus vao o tim kiem
- `j`/`k` — Di chuyen len/xuong giua cac dong (vim-style, cho power users)
- `Enter` — Expand/collapse dong dang chon
- `r` — Retry dong dang chon (co xac nhan)

---

### 5.6 S10 — Integration Endpoint Management (Quan ly diem tich hop)

**Muc dich**: Quan ly cau hinh cac diem tich hop (endpoints) — them, sua, xoa, test ket noi.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Quan ly Diem tich hop]                     [+ Them endpoint] |
+------------------------------------------------------------------+
|                                                                    |
| [Filter: Loai v] [Trang thai: Tat ca v] [Tim kiem]               |
|                                                                    |
| Card Grid (hoac Table view — toggle)                               |
| +-------------------+ +-------------------+ +------------------+  |
| | BHXH Gateway Prod | | CSDL QG BYT      | | Roche LIS        |  |
| | Loai: BHXH        | | Loai: BYT_CSDLQG | | Loai: LIS        |  |
| | [dot xanh] Online | | [dot xanh] Online | | [dot vang] Slow  |  |
| | URL: bhxh.gov.vn  | | URL: yte.gov.vn   | | URL: 10.0.1.50   |  |
| | Auth: Certificate | | Auth: Certificate | | Auth: Basic      |  |
| | Timeout: 30s      | | Timeout: 30s      | | Timeout: 15s     |  |
| | Retry: 3          | | Retry: 3          | | Retry: 5         |  |
| | CB Threshold: 5   | | CB Threshold: 5   | | CB Threshold: 5  |  |
| |                   | |                   | |                  |  |
| | [Test] [Sua] [...]| | [Test] [Sua] [...]| | [Test] [Sua] [...|  |
| +-------------------+ +-------------------+ +------------------+  |
```

**Dialog "Them / Sua endpoint":**

```
+------------------------------------------------------------------+
| [X] Cau hinh Diem tich hop                                       |
+------------------------------------------------------------------+
|                                                                    |
| Ten *:            [BHXH Gateway Production              ]         |
| Loai *:           [BHXH                               v ]         |
| URL *:            [https://bhxh.gov.vn/api/v1          ]         |
| Phuong thuc xac thuc *: [Certificate                  v ]         |
|                                                                    |
| --- Xac thuc (thay doi tuy theo phuong thuc) ---                  |
| Certificate file: [Chon file...]  bhxh-prod.p12                   |
| Certificate pass: [*************]                                  |
|                                                                    |
| --- Cau hinh nang cao ---                                          |
| Timeout (ms) *:   [30000        ]                                  |
| So lan retry *:   [3            ]                                  |
| Circuit breaker threshold *: [5 ]                                  |
| Custom headers:   [+ Them header]                                  |
|   X-Custom-1: value1  [Xoa]                                       |
|                                                                    |
| Kich hoat:  [Toggle ON]                                            |
|                                                                    |
| [Huy] [Test ket noi] [Luu]                                        |
+------------------------------------------------------------------+
```

**Nut "Test ket noi":**
- Gui health check request den endpoint
- Hien thi ket qua: Thanh cong (latency, status code) hoac That bai (error message)
- Khong luu cau hinh — chi test

---

### 5.7 S11 — HL7 v2 Message Monitor

**Muc dich**: Theo doi cac thong diep HL7 v2.5.1 (ADT, ORM, ORU, SIU) giua EMR va LIS/RIS. Hien thi message flow realtime.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: HL7 v2 Message Monitor]        [Live v] [Pause] [Clear]     |
+------------------------------------------------------------------+
|                                                                    |
| Summary: [ADT: 45] [ORM: 123] [ORU: 89] [SIU: 34] [ACK: 291]   |
|                                                                    |
| Filter: [Type: Tat ca v] [Direction v] [Source v] [Status v]      |
+------------------------------------------------------------------+
|                                                                    |
| 2-panel layout:                                                    |
| +----------------------------+  +---------------------------------+|
| | Message List (left 40%)    |  | Message Detail (right 60%)     ||
| |                            |  |                                 ||
| | [IN] 14:23 ORU^R01        |  | Message: ORU^R01               ||
| |   From: Roche LIS         |  | Direction: INBOUND             ||
| |   Status: [ACK'd]         |  | Source: Roche LIS (10.0.1.50)  ||
| |                            |  | Time: 14:23:45.123             ||
| | [OUT] 14:22 OML^O21       |  | Status: ACKNOWLEDGED           ||
| |   To: Roche LIS           |  |                                 ||
| |   Status: [ACK'd]         |  | --- Raw Message ---             ||
| |                            |  | MSH|^~\&|EMR|HOSP|LIS|...     ||
| | [IN] 14:21 ADT^A01        |  | PID|||BN-00123||Nguyen^Van^A   ||
| |   From: EMR Internal      |  | OBR|1||LAB-001|...             ||
| |   Status: [ACK'd]         |  | OBX|1|NM|WBC||8.5|10^3/uL|... ||
| |                            |  |                                 ||
| | ...                        |  | --- Parsed Segments ---         ||
| |                            |  | [Accordion: MSH, PID, OBR, OBX]||
| |                            |  | > MSH                          ||
| |                            |  |   Sending App: EMR             ||
| |                            |  |   Receiving App: LIS            ||
| |                            |  |   Message Type: ORU^R01         ||
| |                            |  |   ...                           ||
| |                            |  |                                 ||
| |                            |  | [Copy Raw] [Download] [Replay] ||
| +----------------------------+  +---------------------------------+|
+------------------------------------------------------------------+
```

**Tuong tac:**
- **Live mode**: Message moi tu dong xuat hien o dau danh sach (WebSocket)
- **Parsed view**: HL7 segments duoc parse va hien thi dang human-readable (accordion)
- **Color coding**: Moi message type co mau rieng (ADT=xanh, ORM=cam, ORU=xanh la, SIU=tim)
- **Replay**: Gui lai 1 message cu de test (co xac nhan, chi co o non-production)

---

### 5.8 S18 — QCVN 01:2025/BYT Message Exchange

**Muc dich**: Quan ly viec gui ho so benh an dien tu len CSDL quoc gia theo QCVN 01:2025/BYT.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Lien thong CSDL Quoc gia (QCVN 01)]                        |
| [Tab: Ho so benh an | Danh muc (Code Tables) | Cau hinh]         |
+------------------------------------------------------------------+
|                                                                    |
| === Tab: Ho so benh an ===                                         |
|                                                                    |
| Filter: [Thoi gian v] [Loai BA v] [Khoa v] [Trang thai v] [Tim] |
|                                                                    |
| Summary cards:                                                     |
| [Cho gui: 23] [Da gui: 1,456] [Da tiep nhan: 1,430]              |
| [Tu choi: 18] [That bai: 8]                                       |
|                                                                    |
| Table: Ho so benh an                                               |
| | STT | Ma BA   | Loai BA | Ho ten BN      | Ngay hoan tat | ... |
| |-----|---------|---------|----------------|---------------|-----|
| | 1   | BA-0012 | BA-01   | Nguyen Van A   | 17/03/2026    | ... |
| | 2   | BA-0013 | BA-16   | Tran Thi B     | 17/03/2026    | ... |
|                                                                    |
| Cot bo sung: MA_TIEP_NHAN (tu CSDL QG), Trang thai, Retry,       |
|   Validation, Hanh dong                                            |
|                                                                    |
| === Tab: Danh muc (Code Tables) ===                                |
|                                                                    |
| +----------------------------------------------------------------+ |
| | Dong bo danh muc quoc gia                      [Dong bo ngay]  | |
| |----------------------------------------------------------------| |
| | Lan dong bo cuoi: 18/03/2026 02:00 AM                          | |
| | Tiep theo: 19/03/2026 02:00 AM (tu dong)                       | |
| |                                                                 | |
| | Table: Danh sach bang danh muc                                  | |
| | | Ma   | Ten               | So ban ghi | Cap nhat | Trang thai||
| | |------|-------------------|------------|---------|-----------|  |
| | | C3   | Gioi tinh         | 3          | Hom nay | [Synced]  |  |
| | | C4   | Dan toc           | 54         | Hom nay | [Synced]  |  |
| | | C11  | ICD-10            | 14,567     | Hom qua | [Stale]   |  |
| | | C31  | Ma thuoc BHXH     | 23,456     | Hom nay | [Synced]  |  |
| |                                                                 | |
| | Click vao 1 dong → xem noi dung bang danh muc                  | |
| +----------------------------------------------------------------+ |
|                                                                    |
| === Tab: Cau hinh ===                                              |
| Form cau hinh endpoint CSDL QG, certificate PKI, ma CSKCB         |
+------------------------------------------------------------------+
```

---

### 5.9 S15 — Error & Retry Management (DLQ Viewer)

**Muc dich**: Xem va xu ly cac message that bai da vao Dead Letter Queue (DLQ). Day la man hinh critical — message trong DLQ co the chua du lieu benh nhan quan trong chua duoc gui thanh cong.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Xu ly Loi & Thu lai]            [badge do: 14 message DLQ]  |
+------------------------------------------------------------------+
|                                                                    |
| Alert Banner (neu co message trong DLQ)                            |
| +----------------------------------------------------------------+|
| | [!] Co 14 message trong Dead Letter Queue can xu ly.           ||
| | Cac message nay da that bai sau tat ca lan retry.              ||
| | Vui long kiem tra va xu ly thu cong.                            ||
| +----------------------------------------------------------------+|
|                                                                    |
| Filter: [Loai v] [Thoi gian v] [Endpoint v]                      |
| [Chon tat ca] [Retry da chon] [Xoa da chon (xac nhan kep)]      |
|                                                                    |
| Table:                                                             |
| | [ ] | Thoi gian      | Loai | Endpoint  | Error      | Retry | |
| |-----|----------------|------|-----------|------------|-------|  |
| | [x] | 14:23 18/03    | BHXH | bhxh-prod | Timeout    | 3/3   |  |
| | [ ] | 13:45 18/03    | LIS  | roche-lis | Schema err | 0/0   |  |
| | [ ] | 10:12 17/03    | QCVN | byt-prod  | 500 error  | 5/5   |  |
|                                                                    |
| Expand row:                                                        |
| +----------------------------------------------------------------+|
| | Error detail:                                                   ||
| | [Stack trace / error message]                                   ||
| |                                                                 ||
| | Original payload:        Last response:                         ||
| | [Code viewer]            [Code viewer]                          ||
| |                                                                 ||
| | Timeline: Created → Retry 1 (fail) → Retry 2 (fail) →         ||
| |           Retry 3 (fail) → Moved to DLQ                        ||
| |                                                                 ||
| | [Retry] [Sua payload & Retry] [Chuyen tiep] [Danh dau da xu ly]||
| +----------------------------------------------------------------+|
+------------------------------------------------------------------+
```

**Hanh dong:**
- **Retry**: Gui lai message nguyen ban (chi hop ly khi loi la network timeout)
- **Sua payload & Retry**: Mo editor de sua payload truoc khi gui lai (cho schema/validation errors)
- **Chuyen tiep**: Forward message den email hoac Slack de notify team
- **Danh dau da xu ly**: Khong xoa message, chi danh dau resolved (BRL-13-005: khong tu dong xoa)

**An toan**: Nut "Xoa" yeu cau xac nhan kep (type ten message ID de xac nhan). Theo BRL-13-005, message khong duoc tu dong xoa — chi admin co quyen dac biet moi xoa duoc.

---

### 5.10 S22 — Webhook Subscription Management

**Muc dich**: Cho phep cau hinh webhook URL de nhan su kien realtime tu EMR.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Quan ly Webhook]                        [+ Tao webhook moi] |
+------------------------------------------------------------------+
|                                                                    |
| Table: Webhook subscriptions                                       |
| | Ten          | URL                    | Events | Trang thai | ...|
| |--------------|------------------------|--------|------------|--- |
| | Lab Notifier | https://lab.vn/webhook | 3      | Active     | ...|
| | CRM Sync     | https://crm.vn/hook   | 5      | Active     | ...|
| | Test Hook    | https://test.local/h   | 1      | Paused     | ...|
|                                                                    |
| Cot bo sung: Last delivery, Success rate, Hanh dong               |
+------------------------------------------------------------------+
```

**Dialog "Tao webhook moi":**

```
+------------------------------------------------------------------+
| [X] Tao Webhook Subscription                                     |
+------------------------------------------------------------------+
|                                                                    |
| Ten *:        [Lab Result Notifier            ]                    |
| URL *:        [https://partner.vn/webhook     ]                    |
|                                                                    |
| Su kien (chon 1 hoac nhieu): *                                     |
| [x] patient.created        [x] lab_result.available               |
| [ ] patient.updated        [ ] prescription.created               |
| [ ] encounter.created      [ ] appointment.created                |
| [ ] encounter.completed    [ ] appointment.cancelled              |
| [ ] payment.completed      [ ] claim.status_changed              |
|                                                                    |
| Secret (HMAC-SHA256): [Auto-generated ************] [Tao moi]     |
|                        [Copy] (chi hien thi 1 lan)                 |
|                                                                    |
| [Huy] [Test Ping] [Luu]                                           |
+------------------------------------------------------------------+
```

---

### 5.11 S28 — Data Mapping Editor

**Muc dich**: Cong cu visual de map truong du lieu giua EMR va he thong ben ngoai. Rat quan trong khi cau hinh tich hop moi (VD: map du lieu EMR sang XML 4210, hoac map HL7 v2 segments sang EMR fields).

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Data Mapping Editor]                                         |
| Mapping: [EMR Patient → FHIR Patient       v] [+ Tao mapping moi]|
+------------------------------------------------------------------+
|                                                                    |
| 3-column layout:                                                   |
| +------------------+ +----------+ +------------------------------+ |
| | SOURCE (EMR)     | | MAPPING  | | TARGET (FHIR Patient)       | |
| | (scrollable)     | | (lines)  | | (scrollable)                | |
| |                  | |          | |                              | |
| | patients         | |   ----→  | | Patient                     | |
| |  .id             |=|=========|=| .id                          | |
| |  .ho             |=|=========|=| .name[0].family              | |
| |  .ten_dem        |=|=========|=| .name[0].given[0]            | |
| |  .ten            |=|=========|=| .name[0].given[1]            | |
| |  .ngay_sinh      |=|=========|=| .birthDate                   | |
| |  .gioi_tinh      |=|===[T]===|=| .gender                      | |
| |  .so_cccd        |=|=========|=| .identifier[0].value         | |
| |  .so_bhyt        |=|=========|=| .identifier[1].value         | |
| |  .dien_thoai     |=|=========|=| .telecom[0].value            | |
| |  .email          |=|=========|=| .telecom[1].value            | |
| |  .dia_chi        |=|===[T]===|=| .address[0]                  | |
| |                  | |          | |                              | |
| | (drag field de   | | [T] =   | | (drag field de tao mapping) | |
| |  tao mapping)    | |Transform| |                              | |
| +------------------+ +----------+ +------------------------------+ |
|                                                                    |
| === Transform Editor (khi click vao [T]) ===                       |
| +----------------------------------------------------------------+ |
| | Transform: gioi_tinh → gender                                  | |
| | Loai: Value Mapping                                            | |
| | | EMR Value | FHIR Value |                                     | |
| | |-----------|------------|                                     | |
| | | 1         | male       |                                     | |
| | | 2         | female     |                                     | |
| | | 3         | other      |                                     | |
| | | null      | unknown    |                                     | |
| | [+ Them dong]                                                   | |
| +----------------------------------------------------------------+ |
|                                                                    |
| [Preview (test voi du lieu mau)] [Luu] [Xuat JSON]               |
+------------------------------------------------------------------+
```

**Tuong tac:**
- **Drag-and-drop**: Keo truong tu source tha vao truong target de tao mapping line
- **Transform [T]**: Khi 2 truong can chuyen doi gia tri (VD: 1→male, 2→female), click vao icon [T] tren mapping line de mo Transform Editor
- **Preview**: Test mapping voi 1 ban ghi mau — hien thi ket qua ben target
- **Validation**: Highlight truong target bat buoc chua co mapping (mau do)
- **Import/Export**: Xuat mapping config ra JSON de version control hoac chia se

---

### 5.12 S06 — SMS/Email Configuration

**Muc dich**: Cau hinh nha cung cap SMS va Email, template thong bao.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Cau hinh SMS & Email]                                       |
| [Tab: SMS Gateway | Email Gateway | Templates | Delivery Log]    |
+------------------------------------------------------------------+
|                                                                    |
| === Tab: SMS Gateway ===                                           |
|                                                                    |
| +-------------------------------+ +------------------------------+ |
| | NHA CUNG CAP CHINH            | | NHA CUNG CAP PHU (Failover) | |
| | [dropdown: Viettel SMS v]     | | [dropdown: Twilio v]        | |
| |                               | |                              | |
| | API Key: [***************]    | | API Key: [***************]  | |
| | API Secret: [*************]   | | API Secret: [*************] | |
| | Sender ID: [BVDKBD]          | | Sender ID: [BVDKBD]        | |
| | Base URL: (tu dong theo NCC)  | | Base URL: (tu dong)         | |
| |                               | |                              | |
| | Rate limit: [3] SMS/BN/ngay  | | Tu dong failover: [ON]      | |
| | (khong tinh OTP)              | |                              | |
| |                               | |                              | |
| | [Test gui SMS]                | | [Test gui SMS]              | |
| +-------------------------------+ +------------------------------+ |
|                                                                    |
| === Tab: Templates ===                                             |
|                                                                    |
| Table: Templates                                                   |
| | Ten template     | Loai | Noi dung (preview)        | Hanh dong |
| |------------------|------|---------------------------|-----------|
| | Nhac lich hen    | SMS  | "Kinh gui {ten}, ban c..." | [Sua]    |
| | Xac nhan hen     | Email| "Xac nhan lich hen..."    | [Sua]    |
| | OTP              | SMS  | "Ma OTP cua ban la: {otp}"| [Sua]    |
|                                                                    |
| [+ Them template]                                                  |
|                                                                    |
| Template Editor (khi click Sua):                                   |
| +----------------------------------------------------------------+|
| | Ten: [Nhac lich hen 24h]                                       ||
| | Loai: [SMS v]                                                  ||
| | Noi dung:                                                      ||
| | [Kinh gui {ho_ten}, ban co lich hen voi BS {bac_si}           ]||
| | [luc {gio_hen} ngay {ngay_hen} tai {dia_diem}.                ]||
| | [De doi/huy, goi {hotline}. Xin cam on.                      ]||
| |                                                                ||
| | Bien co the dung: {ho_ten}, {bac_si}, {gio_hen}, {ngay_hen}, ||
| |   {dia_diem}, {hotline}, {otp}, {ten_xet_nghiem}, ...         ||
| |                                                                ||
| | Preview: Kinh gui Nguyen Van A, ban co lich hen voi BS Tran...||
| | Ky tu: 145/160 (1 SMS)                                        ||
| |                                                                ||
| | [Huy] [Luu]                                                   ||
| +----------------------------------------------------------------+|
+------------------------------------------------------------------+
```

---

### 5.13 S24 — API Key Management

**Muc dich**: Quan ly API key cap cho doi tac ben thu ba de truy cap EMR API.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Quan ly API Key]                          [+ Tao API Key]   |
+------------------------------------------------------------------+
|                                                                    |
| Table:                                                             |
| | Ten ung dung    | Key prefix | Scopes        | Rate  | Status | |
| |-----------------|------------|---------------|-------|--------|  |
| | Lab Portal      | emr_8f3a.. | patient:read  | 1000  | Active |  |
| |                 |            | encounter:read| /phut |        |  |
| | CRM Integration | emr_2b7c.. | patient:read  | 100   | Active |  |
| | Test App        | emr_9d1e.. | *:read        | 50    | Revoked|  |
|                                                                    |
| Cot bo sung: Tao ngay, Het han, Last used, Hanh dong              |
|                                                                    |
| Dialog "Tao API Key":                                              |
| +----------------------------------------------------------------+|
| | Ten ung dung *: [Lab Portal App           ]                    ||
| |                                                                ||
| | Quyen truy cap (scopes): *                                     ||
| | [x] patient:read    [ ] patient:write                          ||
| | [x] encounter:read  [ ] encounter:write                        ||
| | [ ] observation:read [ ] medication:read                       ||
| |                                                                ||
| | Rate limit *: [1000] request/phut                              ||
| | Het han:      [1 nam v] hoac [Chon ngay]                      ||
| |                                                                ||
| | [Huy] [Tao Key]                                                ||
| |                                                                ||
| | === Sau khi tao (chi hien thi 1 LAN) ===                      ||
| | API Key cua ban:                                               ||
| | [emr_8f3a7b2c...full_key_here...9d1e4f5g]  [Copy]            ||
| | [!] Hay luu lai key nay. Ban se khong the xem lai sau khi     ||
| |     dong dialog nay.                                           ||
| +----------------------------------------------------------------+|
+------------------------------------------------------------------+
```

---

### 5.14 S30 — API Gateway Monitoring Dashboard

**Muc dich**: Dashboard giam sat realtime hieu nang API Gateway — request throughput, latency, error rate.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: API Gateway Monitoring]  [Thoi gian: 24h v] [Auto-refresh] |
+------------------------------------------------------------------+
|                                                                    |
| KPI Cards Row:                                                     |
| [Total Requests: 45,678] [Avg Latency: 123ms] [Error Rate: 1.2%]|
| [Active Connections: 234] [Rate Limited: 56 (429)]                |
|                                                                    |
| Chart Row 1 (2 columns):                                          |
| +-------------------------------+ +------------------------------+ |
| | Request Throughput            | | Response Time Distribution   | |
| | [Area chart: req/sec over     | | [Histogram: P50, P95, P99]  | |
| |  time, stacked by endpoint]   | | P50: 89ms                   | |
| |                               | | P95: 234ms                  | |
| |                               | | P99: 1,234ms                | |
| +-------------------------------+ +------------------------------+ |
|                                                                    |
| Chart Row 2 (2 columns):                                          |
| +-------------------------------+ +------------------------------+ |
| | Error Rate by Endpoint        | | Top Endpoints (by traffic)  | |
| | [Line chart: % error over     | | 1. BHXH Claim: 12,345 req  | |
| |  time, per endpoint]          | | 2. FHIR Patient: 8,901 req | |
| | [Threshold line: 5%]          | | 3. LIS Order: 5,678 req    | |
| +-------------------------------+ +------------------------------+ |
|                                                                    |
| Table: Recent Rate-Limited Requests                                |
| | Time | Client | Endpoint | Limit | Current | Status |           |
| | 14:23| Lab App| /patient | 100/m | 112     | 429    |           |
+------------------------------------------------------------------+
```

---

### 5.15 S35 — Certificate Management (PKI)

**Muc dich**: Quan ly chung chi so (PKI certificates) dung cho ky so thong diep gui BHXH, BYT. Rat quan trong vi certificate het han se lam tat ca giao dich that bai.

**Layout**:

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Quan ly Chung chi so (PKI)]               [+ Upload cert]  |
+------------------------------------------------------------------+
|                                                                    |
| Alert (neu co certificate sap het han):                            |
| +----------------------------------------------------------------+|
| | [!] Certificate "BHXH Production" se het han trong 15 ngay     ||
| |     (02/04/2026). Vui long gia han ngay.     [Gia han]        ||
| +----------------------------------------------------------------+|
|                                                                    |
| Table:                                                             |
| | Ten          | Issuer    | Serial    | Het han    | Status    | |
| |--------------|-----------|-----------|------------|-----------|  |
| | BHXH Prod    | VNPT-CA   | 1234ABCD  | 02/04/2026 | [15 ngay] |  |
| | BYT CSDL QG  | Viettel-CA| 5678EFGH  | 30/12/2026 | [Active]  |  |
| | Test Cert    | Self-sign | 9012IJKL  | 01/01/2025 | [Het han] |  |
|                                                                    |
| Cot "Status":                                                      |
|   [Active] — badge xanh la (con > 30 ngay)                        |
|   [15 ngay] — badge cam (con 1-30 ngay)                           |
|   [Het han] — badge do (da het han)                                |
|                                                                    |
| Hanh dong: Xem chi tiet, Download public key, Xoa (xac nhan kep) |
+------------------------------------------------------------------+
```

**Tu dong alert**: He thong gui email/SMS cho SysAdmin khi certificate con 30 ngay, 15 ngay, 7 ngay, 1 ngay truoc khi het han.

---

### 5.16 S26 — Data Import Wizard

**Muc dich**: Wizard nhap du lieu tu he thong cu (CSV, Excel, XML, JSON). 5 buoc ro rang.

**Layout** (Wizard 5 buoc):

```
+------------------------------------------------------------------+
| Page Header                                                       |
| [H1: Nhap du lieu]                                                |
| Step indicator: [1.Upload] → [2.Mapping] → [3.Validate] →        |
|                 [4.Preview] → [5.Import]                           |
+------------------------------------------------------------------+
|                                                                    |
| === Buoc 1: Upload ===                                             |
| +----------------------------------------------------------------+|
| | Keo tha file vao day hoac [Chon file]                          ||
| |                                                                ||
| | Dinh dang ho tro: CSV, Excel (.xlsx), XML, JSON, HL7 v2       ||
| | Kich thuoc toi da: 50MB                                        ||
| | So ban ghi toi da: 10,000                                     ||
| |                                                                ||
| | Loai du lieu *: [Benh nhan v]                                  ||
| | (Benh nhan, Tien su benh, Di ung, Don thuoc, Ket qua XN)     ||
| +----------------------------------------------------------------+|
|                                                                    |
| === Buoc 2: Mapping ===                                            |
| +----------------------------------------------------------------+|
| | Mapping truong tu file nguon sang truong EMR:                  ||
| |                                                                ||
| | File nguon (cot)     →     EMR (truong)                        ||
| | [HoTen         v]   →     [ho_va_ten       v]                  ||
| | [NgaySinh      v]   →     [ngay_sinh       v]                  ||
| | [GioiTinh      v]   →     [gioi_tinh       v]                  ||
| | [CCCD          v]   →     [so_cccd         v]                  ||
| | [DiaChi        v]   →     [dia_chi         v]                  ||
| | [SoBHYT        v]   →     [so_bhyt         v]                  ||
| | [Unused column v]   →     [-- Bo qua --    v]                  ||
| |                                                                ||
| | Dinh dang ngay: [DD/MM/YYYY v]                                 ||
| | Encoding:       [UTF-8 v]                                      ||
| +----------------------------------------------------------------+|
|                                                                    |
| === Buoc 3: Validate ===                                           |
| +----------------------------------------------------------------+|
| | Dang kiem tra... [============================        ] 75%    ||
| |                                                                ||
| | Ket qua:                                                       ||
| | [xanh] Hop le: 9,523 ban ghi                                  ||
| | [do]   Loi: 234 ban ghi                                       ||
| | [vang] Trung: 43 ban ghi                                      ||
| |                                                                ||
| | Danh sach loi (co the expand):                                 ||
| | Dong 145: NgaySinh "32/13/1990" — dinh dang ngay khong hop le ||
| | Dong 200: CCCD "12345" — do dai khong du (can 12 ky tu)       ||
| | ...                                                            ||
| |                                                                ||
| | [Tai file loi (CSV)] [Tiep tuc voi ban ghi hop le]            ||
| +----------------------------------------------------------------+|
|                                                                    |
| === Buoc 4: Preview ===                                            |
| [Bang preview 10 dong dau voi du lieu da transform]               |
|                                                                    |
| === Buoc 5: Import ===                                             |
| [Progress bar + ket qua cuoi cung]                                |
| [Thanh cong: 9,523] [That bai: 234] [Bo qua (trung): 43]        |
| [Tai bao cao] [Rollback]                                          |
+------------------------------------------------------------------+
```

---

## 6. Component Specifications

### 6.1 ConnectionStatusCard

**Muc dich**: Hien thi trang thai 1 diem tich hop tren Dashboard (S01) va Endpoint Management (S10).

**Props:**

| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| name | string | Co | Ten endpoint (VD: "BHXH Gateway Prod") |
| type | IntegrationType | Co | BHXH, BYT_CSDLQG, LIS, PACS, SMS, EMAIL, ... |
| status | ConnectionStatus | Co | connected, degraded, disconnected, circuit_open, maintenance, unknown |
| latency | number (null) | Khong | Latency hien tai (ms) |
| lastMessageAt | Date (null) | Khong | Thoi gian message cuoi cung |
| todayCount | number | Co | So message hom nay |
| errorCount | number | Co | So loi hom nay |
| onTest | () => void | Khong | Handler test ket noi |
| onViewLogs | () => void | Khong | Handler xem log |
| onEdit | () => void | Khong | Handler chinh sua |

**States:**

| State | Visual | Status dot | Border |
|-------|--------|------------|--------|
| Connected | Card binh thuong | Dot xanh la + "Online" | border-left 3px xanh la |
| Degraded | Card vien vang | Dot vang + "Cham" | border-left 3px vang |
| Disconnected | Card vien do | Dot do + "Mat ket noi" | border-left 3px do |
| Circuit Open | Card vien tim | Dot tim + "Circuit Open" | border-left 3px tim |
| Maintenance | Card vien xam | Dot xam + "Bao tri" | border-left 3px xam |
| Unknown | Card vien xam nhat | Dot xam nhat + "Khong ro" | border-left 3px xam nhat |

**Interaction:**
- Hover: Shadow tang, hien thi tooltip "Click de xem chi tiet"
- Click: Navigate den man hinh chi tiet cua endpoint
- Right-click / "..." menu: Test Connection, View Logs, Edit Config, Disable
- Status dot co animation pulse khi status = "degraded" hoac "circuit_open" (canh bao subtle)

**Responsive:**
- Desktop: Card 320px min-width, grid auto-fill
- Tablet: Card full-width, stacked

**Accessibility:**
- `role="status"` cho status indicator
- `aria-label="BHXH Gateway: Online, latency 234ms, 156 messages today"`
- Color KHONG phai la phuong tien duy nhat — luon co text label kem theo dot mau
- Focus visible khi tab vao card

**shadcn/ui implementation:**
```tsx
// Su dung shadcn Card + Badge + Tooltip
<Card className="border-l-4" style={{ borderLeftColor: statusColor }}>
  <CardHeader>
    <div className="flex items-center gap-2">
      <span className={cn("h-3 w-3 rounded-full", statusDotClass)}
            role="status" aria-label={statusLabel} />
      <CardTitle className="text-base">{name}</CardTitle>
    </div>
    <Badge variant={typeBadgeVariant}>{typeLabel}</Badge>
  </CardHeader>
  <CardContent>
    <div className="text-sm text-muted-foreground">
      Latency: <span className="font-mono">{latency}ms</span>
    </div>
    {/* ... */}
  </CardContent>
</Card>
```

---

### 6.2 MessageFlowDiagram

**Muc dich**: Minh hoa truc quan luong du lieu giua EMR va he thong ngoai. Dung tren Dashboard va trang chi tiet endpoint.

**Props:**

| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| source | { name, icon } | Co | He thong nguon |
| target | { name, icon } | Co | He thong dich |
| direction | 'outbound' / 'inbound' / 'bidirectional' | Co | Huong du lieu |
| messageCount | number | Co | So message trong khoang thoi gian |
| status | 'active' / 'idle' / 'error' | Co | Trang thai flow |
| protocol | string | Co | HL7 v2, FHIR, XML 4210, HTTPS, MLLP |

**Visual:**
```
[EMR icon]  ----→  [BHXH icon]     (outbound, active)
   Box         Arrow        Box
   xanh       animated      xanh dam
              xanh duong

[LIS icon]  ←----  [EMR icon]      (inbound, active)

[EMR icon]  ←--→  [PACS icon]      (bidirectional)

[EMR icon]  --X--  [SMS icon]       (error — do, X)
```

- Khi `status = active`: Mui ten co animation di chuyen (CSS animation, dots moving along the arrow)
- Khi `status = idle`: Mui ten tinh, mau xam
- Khi `status = error`: Mui ten do, icon X giua

**Accessibility:**
- `aria-label="EMR gui du lieu den BHXH Gateway, 156 message, trang thai hoat dong"`
- Animation ton trong `prefers-reduced-motion`

---

### 6.3 APIHealthMonitor

**Muc dich**: Hien thi suc khoe cua 1 API endpoint — latency, error rate, throughput — dang compact.

**Props:**

| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| endpoint | string | Co | Ten/URL endpoint |
| latencyP50 | number | Co | Latency P50 (ms) |
| latencyP95 | number | Co | Latency P95 (ms) |
| latencyP99 | number | Co | Latency P99 (ms) |
| errorRate | number | Co | Ty le loi (%) |
| throughput | number | Co | Request/giay |
| sparklineData | number[] | Co | 24 diem du lieu cho sparkline |
| healthStatus | 'healthy' / 'warning' / 'critical' / 'down' | Co | Tong hop |

**Visual:**
```
+--------------------------------------------------------------+
| [dot xanh] BHXH Gateway                    [healthy]         |
| Latency: P50 89ms | P95 234ms | P99 1.2s                    |
| Error: 1.2%  Throughput: 45 req/s  [sparkline ~~~~~~~~]      |
+--------------------------------------------------------------+
```

- healthStatus quyet dinh mau cua dot va badge:
  - healthy: xanh la
  - warning: vang (P95 > 500ms hoac error > 1%)
  - critical: do (P95 > 2s hoac error > 5%)
  - down: den

---

### 6.4 ErrorLogTable

**Muc dich**: Bang hien thi log loi tich hop, dung trong S09, S15, va nhieu man hinh khac.

**Props:**

| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| data | IntegrationMessage[] | Co | Danh sach log entries |
| columns | ColumnDef[] | Khong | Custom columns (mac dinh: full columns) |
| onRetry | (id: string) => void | Khong | Handler retry |
| onExpand | (id: string) => void | Khong | Handler expand row |
| selectable | boolean | Khong | Cho phep chon nhieu dong |
| onBulkRetry | (ids: string[]) => void | Khong | Handler retry nhieu dong |
| pagination | PaginationProps | Co | Phan trang |
| filters | FilterConfig | Khong | Cau hinh filter |

**Features:**
- Expandable rows: Click/Enter de mo rong xem request/response payload
- Syntax highlighting trong expanded view (XML, JSON)
- Column sorting (click header)
- Row color coding theo status: FAILED = bg do nhat, DLQ = bg tim nhat
- Sticky header khi scroll
- Virtual scrolling cho danh sach lon (> 1000 dong)

**shadcn/ui implementation:**
- Su dung `@tanstack/react-table` (da tich hop voi shadcn DataTable)
- Expandable row: custom `renderSubComponent`
- Syntax highlight: `react-syntax-highlighter` hoac `prism-react-renderer`

---

### 6.5 DataMappingEditor

**Muc dich**: Component visual mapping giua source va target schema. Dung trong S28.

**Props:**

| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| sourceSchema | SchemaField[] | Co | Schema nguon (EMR) |
| targetSchema | SchemaField[] | Co | Schema dich (FHIR/XML 4210) |
| mappings | FieldMapping[] | Co | Danh sach mapping hien tai |
| transforms | Transform[] | Khong | Cac transform da cau hinh |
| onMappingChange | (mappings) => void | Co | Handler khi mapping thay doi |
| onTransformEdit | (mapping) => void | Khong | Handler mo Transform editor |
| readOnly | boolean | Khong | Che do chi doc |

**SchemaField:**
```typescript
interface SchemaField {
  path: string;         // VD: "patients.ho"
  label: string;        // VD: "Ho (Last name)"
  type: string;         // VD: "string", "date", "number"
  required: boolean;
  children?: SchemaField[];
}
```

**FieldMapping:**
```typescript
interface FieldMapping {
  id: string;
  sourceField: string;   // path
  targetField: string;   // path
  transform?: Transform;
}
```

**Visual:**
- 3 cot: Source (trai) | Connection lines (giua) | Target (phai)
- Drag truong tu source/target de tao mapping
- Lines noi 2 truong co mau xanh duong
- Lines co icon [T] neu co transform
- Truong chua map: mau xam nhat
- Truong bat buoc chua map: mau do (highlight loi)
- Truong da map: mau xanh

**Accessibility:**
- Keyboard: Tab giua cac truong, Enter de chon/bo chon, Arrow keys de navigate
- Screen reader: "Source field 'ho' mapped to target field 'name.family'"

---

### 6.6 SyncStatusTimeline

**Muc dich**: Hien thi lich su dong bo theo timeline. Dung cho QCVN 01 Code Tables (S18), VNeID sync, va bat ky loai sync nao.

**Props:**

| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| events | SyncEvent[] | Co | Danh sach su kien dong bo |
| orientation | 'vertical' / 'horizontal' | Khong | Mac dinh: vertical |

**SyncEvent:**
```typescript
interface SyncEvent {
  timestamp: Date;
  status: 'success' | 'partial' | 'failed' | 'in_progress';
  label: string;          // VD: "Dong bo danh muc C11 (ICD-10)"
  details?: string;       // VD: "14,567 ban ghi, 23 thay doi"
  recordsChanged?: number;
  duration?: number;       // ms
}
```

**Visual (vertical):**
```
  [dot xanh]  18/03/2026 02:00 — Dong bo thanh cong
  |           14,567 ban ghi ICD-10, 23 thay doi. 2.3s
  |
  [dot xanh]  17/03/2026 02:00 — Dong bo thanh cong
  |           14,544 ban ghi, 0 thay doi. 1.8s
  |
  [dot do]    16/03/2026 02:00 — That bai
  |           Timeout ket noi CSDL QG. Retry 3/3.
  |
  [dot xanh]  15/03/2026 02:00 — Dong bo thanh cong
              14,544 ban ghi, 12 thay doi. 2.1s
```

---

### 6.7 ClaimStatusBadge

**Muc dich**: Badge hien thi trang thai claim BHXH, dung xuyen suot module BHXH.

**Mapping trang thai:**

| Status | Label (VI) | Mau | Icon |
|--------|------------|-----|------|
| DRAFT | Nhap | neutral-400 bg | `FileEdit` |
| PENDING_VALIDATION | Dang validate | blue-100 bg | `Loader2` (spin) |
| VALIDATION_FAILED | Loi validate | red-100 bg, red text | `XCircle` |
| READY_TO_SEND | San sang gui | blue-200 bg | `CheckCircle` |
| SENDING | Dang gui | blue-300 bg | `Loader2` (spin) |
| SENT | Da gui | blue-400 bg, white text | `ArrowUpRight` |
| PROCESSING | Dang xu ly | yellow-100 bg | `Clock` |
| ACKNOWLEDGED | Da tiep nhan | green-100 bg, green text | `CheckCircle2` |
| REJECTED | Tu choi | red-100 bg, red text | `XOctagon` |
| NEEDS_SUPPLEMENT | Can bo sung | orange-100 bg | `AlertCircle` |
| DLQ | Dead Letter | purple-100 bg | `AlertTriangle` |

---

### 6.8 XMLCodeViewer

**Muc dich**: Hien thi XML/JSON voi syntax highlighting, line numbers, va highlight dong loi.

**Props:**

| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| content | string | Co | Noi dung XML/JSON |
| language | 'xml' / 'json' / 'hl7' | Co | Ngon ngu |
| errorLines | number[] | Khong | Cac dong co loi (highlight do) |
| maxHeight | string | Khong | Chieu cao toi da (scroll) |
| showLineNumbers | boolean | Khong | Hien thi so dong (mac dinh: true) |
| onCopy | () => void | Khong | Handler copy |
| onDownload | () => void | Khong | Handler download |
| searchable | boolean | Khong | Cho phep tim kiem trong code |

**Visual:**
- Line numbers ben trai (mau xam)
- Syntax highlighting (tags = xanh, attributes = cam, values = xanh la)
- Dong co loi: background do nhat (#FEF2F2) + icon canh bao ben trai
- Thanh cong cu phia tren: [Copy] [Download] [Tim kiem] [Word wrap toggle]
- Scroll vertical + horizontal (khong word wrap mac dinh cho XML)

---

## 7. Interaction Patterns

### 7.1 Integration Setup Wizard

**Muc dich**: Huong dan SysAdmin cau hinh 1 diem tich hop moi theo tung buoc. Giam nham lan khi cau hinh.

**Buoc:**

1. **Chon loai tich hop**: Grid cac loai (BHXH, LIS, PACS, SMS, ...) voi icon va mo ta ngan
2. **Nhap thong tin ket noi**: URL, port, protocol (form thay doi tuy loai)
3. **Cau hinh xac thuc**: Tuy loai — Certificate (BHXH, BYT), Basic Auth (LIS), API Key (SMS), OAuth (FHIR)
4. **Cau hinh retry va circuit breaker**: Timeout, max retry, backoff strategy, CB threshold
5. **Test ket noi**: Gui health check, hien thi ket qua (thanh cong/that bai)
6. **Xac nhan va kich hoat**: Review tat ca cau hinh, toggle Active

**Quy tac:**
- Moi buoc PHAI hoan thanh truoc khi sang buoc tiep
- Nut "Quay lai" khong mat du lieu da nhap
- Buoc 5 (Test) khong bat buoc phai pass — nhung hien warning neu fail
- Buoc 6 hien thi summary tat ca cau hinh de review

### 7.2 Message Retry Flow

**Trigger**: SysAdmin click "Retry" tren 1 message that bai (trong S09 hoac S15).

**Flow:**

```
[SysAdmin] Click "Retry"
    |
    v
[Dialog xac nhan]
  "Ban muon gui lai message [MSG-ID]?"
  "Endpoint: BHXH Gateway Prod"
  "Loai: BHXH_CLAIM"
  "Lan gui truoc: 14:23 (that bai — Timeout)"
  [Huy] [Gui lai]
    |
    v (click "Gui lai")
[Loading state] — nut chuyen thanh spinner + "Dang gui..."
    |
    v
[Ket qua]
  |-- Thanh cong → Toast xanh "Message da gui thanh cong"
  |                 Trang thai dong chuyen thanh SENT/ACKNOWLEDGED
  |
  |-- That bai → Toast do "Gui that bai: [ly do]"
                  Trang thai giu nguyen FAILED
                  Retry count +1
                  Neu dat max retry → chuyen DLQ
```

**Bulk retry:**
- Chon nhieu dong → "Retry da chon (N)"
- Dialog: "Ban muon gui lai N message? Dieu nay co the mat vai phut."
- Progress: "Dang gui... 45/100 thanh cong, 3 that bai"
- Ket qua: Summary (thanh cong/that bai/da o DLQ)

### 7.3 Error Investigation Flow

**Scenario**: SysAdmin nhan alert "BHXH error rate > 5%", can tim root cause.

**Flow duoc thiet ke:**

1. **Dashboard (S01)**: SysAdmin thay Connection Card "BHXH" co dot do → Click vao card
2. **Audit Log (S09)**: Tu dong filter BHXH + FAILED + 1 gio gan nhat
3. **Expand row**: Click dong loi → xem request XML va response
4. **Phat hien pattern**: Nhieu loi cung loai (VD: "Ma thuoc khong hop le")
5. **Drill down**: Click "Xem claim chi tiet" → S04 (Claim Detail)
6. **Hanh dong**: Sua du lieu loi → Gui lai (hoac thong bao ke toan sua)

**Thiet ke ho tro:**
- Link truc tiep tu Dashboard → Log (co pre-filter)
- Log co group by error type de phat hien pattern
- Claim Detail co link nguoc ve Log
- Moi man hinh co breadcrumb de biet dang o dau trong investigation flow

### 7.4 Connection Testing Flow

**Trigger**: SysAdmin click "Test ket noi" tren S10 hoac trong Setup Wizard.

**Flow:**

```
[Click "Test ket noi"]
    |
    v
[UI] Nut chuyen thanh: [spinner] "Dang test..."
     Hien thi countdown: 30s (timeout)
    |
    v
[Result — thanh cong]
  +------------------------------------------------------+
  | [icon check xanh] Ket noi thanh cong                 |
  | Status: 200 OK                                        |
  | Latency: 234ms                                        |
  | TLS Version: 1.3                                      |
  | Certificate: Valid (het han 02/04/2026)               |
  +------------------------------------------------------+

[Result — that bai]
  +------------------------------------------------------+
  | [icon X do] Ket noi that bai                          |
  | Error: Connection timeout after 30000ms               |
  | Suggestions:                                          |
  |   - Kiem tra URL co chinh xac khong                  |
  |   - Kiem tra firewall/VPN                            |
  |   - Kiem tra endpoint co dang hoat dong khong        |
  +------------------------------------------------------+
```

**Thiet ke**: Khi that bai, hien thi goi y cu the de SysAdmin biet can kiem tra gi — khong chi hien thi error code.

### 7.5 BHXH Batch Send Flow

**Trigger**: Ke toan chon nhieu ho so va click "Gui da chon".

**Flow:**

```
[Ke toan] Chon 50 ho so → Click "Gui da chon (50)"
    |
    v
[Buoc 1: Validate]
  "Dang kiem tra 50 ho so..." [progress bar]
  Ket qua: 47 hop le, 3 co loi
  | 3 ho so loi:
  | - BN-00123: Ma thuoc khong hop le (dong 3, XML3)
  | - BN-00456: Thieu ma ICD-10
  | - BN-00789: The BHYT het han
  |
  [Gui 47 ho so hop le] [Quay lai sua tat ca] [Huy]
    |
    v (click "Gui 47 ho so hop le")
[Buoc 2: Ky so]
  "Dang ky so 47 ho so..." [progress bar]
  (Yeu cau PIN certificate neu can)
    |
    v
[Buoc 3: Gui]
  "Dang gui len BHXH Gateway..." [progress bar]
  45/47... 46/47... 47/47
    |
    v
[Buoc 4: Ket qua]
  +------------------------------------------------------+
  | KET QUA GUI CLAIM BHXH                                |
  | Tong: 47 ho so                                        |
  | Thanh cong: 45                                         |
  | That bai: 2 (se tu dong retry)                        |
  | Thoi gian: 23 giay                                    |
  |                                                        |
  | [Xem chi tiet] [Dong]                                 |
  +------------------------------------------------------+
```

---

## 8. Monitoring UI

### 8.1 Realtime Message Flow

**Vi tri**: Dashboard (S01) va co the embed trong tung man hinh endpoint.

**Thiet ke:**
- Area chart voi X = thoi gian (24h, 7d, 30d), Y = so message
- Stacked areas cho tung loai tich hop (BHXH = xanh dam, LIS = xanh la, PACS = tim, SMS = xam)
- Hover tooltip hien thi gia tri cu the cho tung loai tai thoi diem do
- Toggle legend de an/hien tung loai
- Auto-refresh moi 30s (configurable)

**Implementation**: Su dung `recharts` (da co trong ecosystem Next.js/shadcn) hoac `@tremor/react` cho dashboard charts.

### 8.2 Throughput Charts

**Metrics hien thi:**
- Requests per second (RPS) — line chart
- Messages per hour — bar chart
- Success rate — line chart voi threshold line (95%)
- Average response time — line chart voi P50, P95, P99

**Tuong tac:**
- Time range selector: 1h, 6h, 24h, 7d, 30d
- Zoom: Click-drag de zoom vao khoang thoi gian cu the
- Hover: Tooltip voi gia tri chinh xac
- Click vao diem bat thuong → link den Audit Log voi filter thoi gian tuong ung

### 8.3 Error Rate Dashboard

**Thiet ke:**
- Line chart: Error rate (%) theo thoi gian
- Threshold line: 5% (do) — vuot qua = critical
- Threshold line: 1% (vang) — vuot qua = warning
- Khi error rate vuot threshold: vung chart phia tren threshold to mau do/vang nhat
- Bang "Top Errors": Top 5 loai loi thuong gap nhat (grouped by error type + endpoint)

### 8.4 Circuit Breaker Status Panel

**Vi tri**: Trong trang chi tiet endpoint va Dashboard.

**Visual:**
```
+------------------------------------------------------+
| Circuit Breaker: BHXH Gateway                         |
|                                                        |
| Trang thai: [badge xanh] CLOSED (binh thuong)         |
|                                                        |
| Consecutive failures: 1 / 5 (threshold)               |
| [=====|                    ] 20%                       |
|                                                        |
| Lich su (24h):                                         |
| [xanh][xanh][xanh][do 14:00-14:05][xanh][xanh]       |
| CLOSED   CLOSED   OPEN (5min)  HALF-OPEN  CLOSED      |
+------------------------------------------------------+
```

- CLOSED (xanh): Binh thuong
- OPEN (do): Da chan request, hien thi "Tu dong thu lai sau Xs"
- HALF-OPEN (vang): Dang thu 1-2 request de kiem tra

---

## 9. Security UI

### 9.1 API Key Management (S24)

Da mo ta chi tiet trong Section 5.13.

**Nguyen tac bao mat UI:**
- API key chi hien thi 1 LAN khi tao — sau do chi hien prefix (8 ky tu dau)
- Nut "Revoke" yeu cau xac nhan: "Revoke key nay se lam tat ca request su dung key nay that bai ngay lap tuc. Tiep tuc?"
- Hien thi "Last used" de phat hien key khong con su dung
- Alert khi key sap het han (30 ngay truoc)

### 9.2 Certificate Management (S35)

Da mo ta chi tiet trong Section 5.15.

**Nguyen tac bao mat UI:**
- Private key KHONG BAO GIO hien thi tren UI
- Chi hien thi: Subject, Issuer, Serial, Valid From/To, Fingerprint
- Upload certificate: Chi chap nhan .p12, .pfx, .pem
- Password cho certificate: masked input, khong luu tren client
- Alert tu dong khi certificate sap het han

### 9.3 IP Whitelist Management

**Layout:**

```
+------------------------------------------------------+
| IP Whitelist cho: BHXH Gateway Callback               |
+------------------------------------------------------+
|                                                        |
| Danh sach IP duoc phep:                                |
| | IP/CIDR          | Mo ta              | Hanh dong  | |
| |------------------|--------------------|-----------| |
| | 203.162.x.x/24   | BHXH Gateway Prod | [Xoa]     | |
| | 203.162.y.y/32   | BHXH Gateway DR   | [Xoa]     | |
| | 10.0.0.0/8       | Internal network  | [Xoa]     | |
|                                                        |
| Them IP: [________________] [Mo ta: ______] [+ Them]  |
|                                                        |
| [!] Thay doi IP whitelist co hieu luc ngay lap tuc.    |
| Cac request tu IP khong co trong danh sach se bi tu    |
| choi voi HTTP 403.                                     |
+------------------------------------------------------+
```

**Validation:**
- Kiem tra dinh dang IP/CIDR hop le
- Canh bao khi them range qua rong (VD: 0.0.0.0/0)
- Khong cho phep xoa IP cuoi cung (phai co it nhat 1 IP)

### 9.4 Audit Trail cho Security Actions

Moi hanh dong bao mat duoc ghi audit log rieng:
- Tao/Revoke API key: ai, luc nao, key prefix
- Upload/Xoa certificate: ai, luc nao, cert subject
- Thay doi IP whitelist: ai, luc nao, IP duoc them/xoa
- Thay doi cau hinh endpoint: ai, luc nao, truong nao thay doi (diff)
- Dong bo danh muc: tu dong/thu cong, ai trigger, ket qua

---

## 10. Responsive & Accessibility

### 10.1 Responsive Design

Module 13 la module ky thuat, su dung chu yeu tren **desktop**. Tuy nhien, IT Manager can truy cap dashboard tren tablet/mobile khi nhan alert.

#### Desktop (>= 1280px) — Full featured

- Sidebar navigation co dinh ben trai (260px)
- Multi-panel layouts (VD: message list + detail)
- Full data tables voi tat ca cot
- Charts hien thi day du
- Keyboard shortcuts active

#### Tablet (768px - 1279px) — Dashboard + Monitoring

- Sidebar chuyen thanh overlay (hamburger menu)
- Single-panel layout (khong co split view)
- Tables responsive: an cot it quan trong, hien thi tren mobile card
- Charts responsive: full width, giam so data points
- Touch-optimized: target 44px+

#### Mobile (< 768px) — Alerts + Status only

- Bottom navigation (4 tabs: Dashboard, Alerts, Log, More)
- Dashboard: KPI cards stacked, connection cards stacked
- Log: Simplified list (thoi gian, loai, trang thai — tap vao de xem chi tiet)
- Khong hien thi: XML viewer, Data Mapping Editor, Charts phuc tap
- Push notification cho critical alerts

### 10.2 Accessibility — WCAG 2.1 AA Compliance

#### Color & Contrast

- Tat ca text co contrast ratio >= 4.5:1 voi background
- Status indicators LUON co text label kem theo mau sac (VD: dot xanh + "Online", dot do + "Mat ket noi")
- Charts co pattern/texture ngoai mau sac de phan biet cac series (cho nguoi mu mau)
- High contrast mode: toggle trong Settings, tang contrast len >= 7:1

#### Keyboard Navigation

| Phim | Hanh dong |
|------|-----------|
| Tab | Di chuyen giua cac interactive elements |
| Enter/Space | Kich hoat button, expand/collapse |
| Escape | Dong dialog, huy hanh dong |
| Arrow keys | Navigate trong table, menu, grid |
| / | Focus vao o tim kiem (global shortcut) |
| ? | Hien thi danh sach keyboard shortcuts |
| Ctrl+Enter | Submit form (gui, luu) |
| F5 | Refresh du lieu |

**Focus management:**
- Focus visible ro rang (outline 2px xanh duong)
- Khi mo dialog → focus vao dialog, trap focus ben trong
- Khi dong dialog → focus quay lai element da trigger
- Skip link "Chuyen den noi dung chinh" o dau trang

#### Screen Reader

- Tat ca interactive elements co `aria-label` hoac visible label
- Tables co `<caption>`, `<th scope="col/row">`
- Status updates su dung `aria-live="polite"` (VD: "Dang gui...", "Gui thanh cong")
- Critical alerts su dung `aria-live="assertive"` (VD: "Mat ket noi BHXH Gateway")
- Charts co `aria-label` mo ta xu huong (VD: "Bieu do throughput 24h, xu huong tang 15%")
- Expandable rows: `aria-expanded="true/false"`
- Progress bars: `role="progressbar" aria-valuenow="45" aria-valuemax="100"`

#### Reduced Motion

- `prefers-reduced-motion: reduce` → tat tat ca animation:
  - Status dot pulse → static dot
  - Message flow arrows animation → static arrows
  - Chart transitions → instant render
  - Loading spinners → static "Dang tai..." text
  - Expand/collapse → instant show/hide (khong slide)

#### Data Tables Accessibility

- Row selection: Checkbox co `aria-label="Chon ho so BN-00123"`
- Sortable columns: `aria-sort="ascending/descending/none"`
- Pagination: `aria-label="Trang 2 cua 5"` tren navigation
- Empty state: `role="status"` voi message "Khong co du lieu"

---

## 11. Vietnamese Localization

### 11.1 Thuat ngu tich hop y te Viet Nam

Module 13 su dung nhieu thuat ngu chuyen nganh. Duoi day la danh sach thuat ngu chinh va cach hien thi tren UI.

| Thuat ngu ky thuat | Hien thi tren UI (VI) | Tooltip/Mo ta |
|---------------------|----------------------|---------------|
| Integration Gateway | Cong Tich hop | He thong trung gian ket noi EMR voi he thong ben ngoai |
| Endpoint | Diem tich hop | Dia chi ket noi cua he thong ben ngoai |
| Message | Thong diep | Don vi du lieu trao doi giua cac he thong |
| Outbound | Gui di | Du lieu tu EMR gui ra he thong ngoai |
| Inbound | Nhan ve | Du lieu tu he thong ngoai gui vao EMR |
| Sync / Synchronize | Dong bo | Cap nhat du lieu giua 2 he thong |
| Throughput | Luong xu ly | So luong thong diep xu ly trong 1 don vi thoi gian |
| Latency | Do tre | Thoi gian tu khi gui den khi nhan phan hoi |
| Error Rate | Ty le loi | Phan tram thong diep that bai |
| Circuit Breaker | Ngat mach bao ve | Co che tu dong chan request khi endpoint loi lien tuc |
| Dead Letter Queue (DLQ) | Hang doi chet | Noi luu thong diep that bai sau khi het lan thu lai |
| Retry | Thu lai | Gui lai thong diep that bai |
| Webhook | Webhook | Thong bao tu dong khi co su kien (giu nguyen thuat ngu) |
| API Key | Khoa API | Ma xac thuc cho ung dung ben thu ba |
| Rate Limiting | Gioi han luu luong | Han che so luong request trong 1 khoang thoi gian |
| Health Check | Kiem tra suc khoe | Kiem tra xem endpoint co dang hoat dong khong |
| Payload | Noi dung | Du lieu gui/nhan trong thong diep |
| Certificate | Chung chi so | Chung nhan so dung cho ky so va ma hoa |
| Digital Signature | Chu ky so | Chu ky dien tu dam bao tinh toan ven |

### 11.2 Thuat ngu BHXH

| Thuat ngu | Hien thi tren UI | Ghi chu |
|-----------|-----------------|---------|
| Claim | Ho so quyet toan | Hoac "Ho so de nghi thanh toan" |
| XML 4210 | Du lieu giam dinh (XML 4210) | Them ma dinh dang de ke toan quen thuoc |
| MA_LK | Ma lien ket | Ma lien ket giua cac bang XML |
| MA_CSKCB | Ma co so KCB | Ma 5 ky tu cua co so kham chua benh |
| MA_BENHCHINH | Ma benh chinh (ICD-10) | |
| MA_BENHKHAC | Ma benh kem theo | |
| T_TONGCHI | Tong chi phi | |
| T_BHTT | BHXH thanh toan | |
| T_BNTT | Benh nhan thanh toan | |
| T_BNCCT | Benh nhan cung chi tra | |
| DKKCB ban dau | Noi dang ky KCB ban dau | |
| Trai tuyen / Dung tuyen | Trai tuyen / Dung tuyen | Hien thi ro rang vi anh huong muc huong |
| Giam dinh | Giam dinh BHXH | Qua trinh kiem tra ho so boi BHXH |

### 11.3 Thuat ngu QCVN 01:2025/BYT

| Thuat ngu | Hien thi tren UI | Ghi chu |
|-----------|-----------------|---------|
| HSBADT | Ho so benh an dien tu | |
| HSBADT_THONGDIEP | Thong diep HSBA dien tu | Phan tu goc cua XML |
| HSSK | Ho so suc khoe | Phan tu con trong HSBADT_THONGDIEP |
| MA_TIEP_NHAN | Ma tiep nhan | Ma xac nhan tu CSDL quoc gia |
| MA_LAN_GUI | Ma lan gui | ID cua moi lan gui thong diep |
| HOVATEN(S) | Ho va Ten (theo QCVN) | Ghi chu dinh dang: HO + TEN_DEM + TEN |
| THOIGIAN(S) | Thoi gian (theo QCVN) | Ghi chu: NAM+THANG+NGAY+GIO+PHUT+GIAY |
| DIACHI(S) | Dia chi (theo QCVN) | Ghi chu: SO_NHA+THON_XOM+XA_PHUONG+TINH |
| Bang danh muc C1-C137 | Danh muc quoc gia | Hien thi ma + ten (VD: C3 - Gioi tinh) |
| Loai benh an BA-01..BA-22 | Loai benh an | Hien thi ma + ten (VD: BA-01 - Noi khoa) |
| Loai benh an CK-01..CK-07 | Benh an chuyen khoa Mat | 7 loai chuyen khoa mat |

### 11.4 Date/Time/Number Format

| Loai | Format | Vi du |
|------|--------|-------|
| Ngay | DD/MM/YYYY | 18/03/2026 |
| Gio | HH:mm:ss | 14:23:45 |
| Ngay gio | DD/MM/YYYY HH:mm | 18/03/2026 14:23 |
| Ngay gio chi tiet | DD/MM/YYYY HH:mm:ss.SSS | 18/03/2026 14:23:45.123 |
| Tien te | N,NNN,NNN VND | 1,234,567 VND |
| So luong lon | N,NNN | 12,456 |
| Phan tram | N.N% | 97.3% |
| Latency | Nms hoac N.Ns | 234ms, 1.2s |
| Duration | Ns, Nm, Nh | 23s, 5m, 2h |
| File size | N KB, N MB | 45 KB, 2.3 MB |

**Quy tac:**
- Luon dung DD/MM/YYYY (chuan Viet Nam), KHONG dung MM/DD/YYYY
- Timestamp trong log hien thi den milliseconds (debug can chinh xac)
- Tien te luon hien thi "VND" hoac "d" (dong), su dung dau phay ngan cach hang nghin
- next-intl handle tat ca formatting — khong hardcode

### 11.5 Error Messages (Thong bao loi)

Thong bao loi phai ro rang, cu the, va goi y hanh dong:

| Tinh huong | Message SAI | Message DUNG |
|------------|-------------|--------------|
| BHXH Gateway down | "Error 500" | "Khong the ket noi den BHXH Gateway. He thong se tu dong thu lai. Neu van de keo dai, vui long lien he IT." |
| Validation fail | "Invalid XML" | "Ho so BN-00123 co 2 loi: (1) Ma thuoc 'ABC' khong co trong danh muc BHXH, (2) Thieu ma ICD-10 cho chan doan chinh. Vui long sua va thu lai." |
| Certificate het han | "Auth failed" | "Chung chi so 'BHXH Prod' da het han ngay 15/03/2026. Vui long cap nhat chung chi so moi tai Cau hinh > Chung chi so." |
| Rate limited | "429 Too Many Requests" | "Da vuot gioi han luu luong (100 request/phut). Vui long thu lai sau 45 giay." |
| Network timeout | "Timeout" | "Khong nhan duoc phan hoi tu LIS sau 30 giay. He thong se tu dong thu lai 2 lan nua." |

**Nguyen tac:**
1. Noi ro van de gi xay ra (what happened)
2. Noi ro anh huong (what it means)
3. Goi y hanh dong cu the (what to do next)
4. Neu he thong tu dong xu ly (retry) — noi ro de user khong hoang

---

## 12. Usability Testing Plan

### 12.1 Test Scenarios — MVP

#### Scenario 1: Gui claim BHXH (Ke toan)

| # | Task | Success criteria | Target time |
|---|------|-----------------|-------------|
| T1 | Tim va loc ho so BHYT theo ngay va khoa | Loc dung, hien thi ket qua | < 15s |
| T2 | Chon 10 ho so va validate | Nhan dien duoc ho so loi va ho so hop le | < 30s |
| T3 | Gui 7 ho so hop le len BHXH | Gui thanh cong, thay trang thai "Da gui" | < 60s |
| T4 | Tim 1 claim bi tu choi va doc ly do | Tim duoc, doc duoc ly do cu the | < 20s |
| T5 | Sua ho so bi tu choi va gui lai | Sua dung truong loi, gui lai thanh cong | < 120s |

#### Scenario 2: Monitor tich hop (SysAdmin)

| # | Task | Success criteria | Target time |
|---|------|-----------------|-------------|
| T6 | Xac dinh endpoint nao dang co van de tu Dashboard | Chi dung endpoint | < 10s |
| T7 | Tim log cua 1 giao dich cu the (biet Message ID) | Tim duoc, xem duoc payload | < 15s |
| T8 | Retry 1 message that bai | Retry thanh cong, trang thai cap nhat | < 20s |
| T9 | Them 1 endpoint tich hop moi (LIS) | Cau hinh dung, test ket noi thanh cong | < 180s |
| T10 | Xem trang thai circuit breaker cua BHXH | Tim duoc, hieu dung trang thai | < 10s |

#### Scenario 3: Xem bao cao (IT Manager)

| # | Task | Success criteria | Target time |
|---|------|-----------------|-------------|
| T11 | Xem ty le thanh cong tich hop trong 7 ngay qua | Tim duoc chi so, doc dung | < 10s |
| T12 | Xuat bao cao doi soat BHXH thang 02/2026 | Tai file thanh cong | < 30s |

### 12.2 Success Metrics

| Metric | Target | Cong cu do |
|--------|--------|-----------|
| SUS Score (System Usability Scale) | >= 75 | SUS Questionnaire |
| Task completion rate | >= 90% | Observation |
| Time on task | Dat target trong bang tren | Stopwatch |
| Error rate (user errors) | < 5% | Observation |
| Satisfaction (1-5) | >= 4.0 | Post-task survey |
| Learnability (lan 2 nhanh hon lan 1) | >= 30% cai thien | Comparison |

### 12.3 Doi tuong test

- 2 Ke toan benh vien (co kinh nghiem BHXH)
- 2 SysAdmin benh vien (co kinh nghiem quan tri HIS)
- 1 IT Manager benh vien

### 12.4 Phuong phap

- **Moderated usability testing**: 1-on-1, think-aloud protocol
- **Thoi gian**: 45-60 phut / nguoi
- **Moi truong**: Prototype (Figma) hoac staging environment
- **Ghi nhan**: Screen recording + audio + observer notes
- **Sau test**: SUS questionnaire + phong van ngan (5 phut)

---

## 13. Technical Implementation Notes (cho Frontend team)

### 13.1 Tech Stack cu the

- **Framework**: Next.js 14 App Router
- **UI Library**: shadcn/ui (Radix UI primitives + Tailwind CSS)
- **State Management**: Zustand (cho client state), TanStack Query (cho server state)
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts hoac @tremor/react
- **Tables**: @tanstack/react-table (tich hop shadcn DataTable)
- **Code Viewer**: react-syntax-highlighter (voi theme One Dark)
- **WebSocket**: socket.io-client (cho realtime log streaming)
- **i18n**: next-intl

### 13.2 Route Structure

```
/admin/integration/
  ├── dashboard/              → S01 Integration Dashboard
  ├── bhxh/
  │   ├── claims/             → S02 BHXH Claim Management
  │   ├── claims/[id]/        → S04 BHXH Claim Detail
  │   ├── lookup/             → S03 BHXH Card Lookup (cung embedded trong /patients/register)
  │   └── reconciliation/     → S05 BHXH Reconciliation
  ├── qcvn/
  │   ├── records/            → S18 QCVN 01 Message Exchange
  │   ├── code-tables/        → S18 Tab Danh muc
  │   └── config/             → S18 Tab Cau hinh
  ├── fhir/                   → S16 FHIR R4 Config
  ├── hl7v2/                  → S11 HL7 v2 Message Monitor
  ├── lis/                    → S12 LIS Integration
  ├── pacs/                   → S13 PACS/RIS Integration
  ├── notifications/
  │   ├── sms/                → S06 SMS Config + S07 Delivery Log
  │   └── email/              → S06 Email Config + S07 Delivery Log
  ├── webhooks/               → S22 Webhook Management
  ├── api-keys/               → S24 API Key Management
  ├── logs/                   → S09 Integration Audit Log
  ├── errors/                 → S15 Error & Retry Management (DLQ)
  ├── import/                 → S26 Data Import Wizard
  ├── export/                 → S27 Data Export Manager
  ├── mapping/                → S28 Data Mapping Editor
  ├── endpoints/              → S10 Endpoint Management
  ├── certificates/           → S35 Certificate Management
  ├── ip-whitelist/           → S36 IP Whitelist
  ├── rate-limiting/          → S29 Rate Limiting Config
  └── monitoring/             → S30 API Gateway Monitoring
```

### 13.3 Component Library (shadcn/ui components su dung)

| shadcn/ui Component | Su dung trong |
|---------------------|---------------|
| Card | ConnectionStatusCard, KPI cards, Summary panels |
| Badge | Status badges, type indicators, count badges |
| Table + DataTable | ErrorLogTable, Claim list, Audit log, API keys |
| Dialog | Confirm dialogs, Endpoint config, API key creation |
| Sheet | Mobile sidebar, Detail panels |
| Tabs | BHXH tabs, QCVN tabs, SMS/Email tabs |
| Select | Filter dropdowns, Endpoint type, Auth type |
| Input | Search, URL input, Config fields |
| Button | Actions, Submit, Cancel, Retry |
| Tooltip | Help text, Truncated text, Status descriptions |
| Alert | Warning banners, DLQ notices, Certificate expiry |
| Progress | Import progress, Batch send progress |
| Toast | Success/Error notifications |
| Command | Search/filter combobox |
| Accordion | HL7 v2 parsed segments, Error details |
| Skeleton | Loading states |
| Switch | Toggle Active/Inactive |
| Breadcrumb | Navigation hierarchy |
| DropdownMenu | Context menu, "..." menu |
| Calendar + DatePicker | Date range filters |
| Form | React Hook Form integration |

### 13.4 Realtime Updates

- **Dashboard metrics**: TanStack Query voi `refetchInterval: 30000` (30s polling)
- **Audit Log (live mode)**: WebSocket connection qua socket.io — new messages prepend to list
- **Connection status**: Polling moi 60s, hoac push qua WebSocket khi status thay doi
- **BHXH claim status**: Polling moi 5 phut cho claims dang "Dang xu ly"

### 13.5 Performance Considerations

- **Virtual scrolling** cho Audit Log table (> 10,000 rows): su dung `@tanstack/react-virtual`
- **Lazy loading** cho XML/JSON payload: chi load khi expand row
- **Debounce** search input: 300ms
- **Memoize** chart data de tranh re-render
- **Code splitting**: Moi route la 1 lazy-loaded chunk
- **Image/icon optimization**: Su dung lucide-react (tree-shakeable)

---

## 14. Design Handoff Checklist

### 14.1 Cho Frontend Team

- [ ] Design tokens (Section 1) — chuyen sang Tailwind config
- [ ] Component specs (Section 6) — implement tung component
- [ ] Screen wireframes (Section 5) — implement tung man hinh
- [ ] Interaction patterns (Section 7) — implement user flows
- [ ] Responsive breakpoints (Section 10.1) — test tren cac thiet bi
- [ ] Accessibility (Section 10.2) — WCAG AA compliance
- [ ] Vietnamese localization (Section 11) — i18n keys

### 14.2 Cho QA Team

- [ ] Accessibility audit checklist (Section 10.2)
- [ ] Usability test plan (Section 12)
- [ ] Screen reader testing (NVDA, VoiceOver)
- [ ] Keyboard navigation testing
- [ ] Color contrast testing (axe DevTools)
- [ ] Responsive testing (Desktop, Tablet, Mobile)

### 14.3 Cho BA Team

- [ ] Tat ca 25 features duoc cover trong screen inventory (Section 4)
- [ ] BHXH workflow (BR-13-001 den BR-13-004) duoc the hien trong S02-S05
- [ ] QCVN 01 workflow (BR-13-005 den BR-13-007) duoc the hien trong S18
- [ ] Audit log (BR-13-027) duoc the hien trong S09
- [ ] Business rules (BRL-13-001 den BRL-13-028) duoc tuan thu trong interaction patterns

---

*Tai lieu nay la co so de Frontend team implement giao dien Module 13. Moi thay doi thiet ke can duoc cap nhat vao tai lieu nay va thong bao cho cac team lien quan.*
