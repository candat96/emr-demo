# Module 11: Kham tu xa (Telemedicine) — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-18 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System — Telemedicine-Specific Tokens

### 1.1 Color Palette mo rong cho Telemedicine

#### Trang thai cuoc goi (Call Status Colors)

```css
/* Cuoc goi dang ket noi — xanh duong nhap nhay */
--call-connecting: #3B82F6;
--call-connecting-bg: #EFF6FF;

/* Cuoc goi dang dien ra — xanh la */
--call-active: #16A34A;
--call-active-bg: #F0FDF4;
--call-active-border: #BBF7D0;

/* Cuoc goi tam dung — vang */
--call-on-hold: #CA8A04;
--call-on-hold-bg: #FEFCE8;

/* Cuoc goi ket thuc — xam */
--call-ended: #6B7280;
--call-ended-bg: #F9FAFB;

/* Cuoc goi that bai / mat ket noi — do */
--call-failed: #DC2626;
--call-failed-bg: #FEF2F2;
--call-failed-border: #FECACA;

/* Dang ghi hinh — do sang (pulsing dot) */
--call-recording: #EF4444;
--call-recording-pulse: rgba(239, 68, 68, 0.4);
```

#### Chat luong ket noi (Connection Quality Indicators)

```css
/* Tuyet voi: >= 5 Mbps, latency < 50ms, packet loss < 0.5% */
--connection-excellent: #16A34A;
--connection-excellent-bg: #F0FDF4;

/* Tot: 2-5 Mbps, latency 50-150ms, packet loss 0.5-2% */
--connection-good: #65A30D;
--connection-good-bg: #F7FEE7;

/* Trung binh: 1-2 Mbps, latency 150-300ms, packet loss 2-5% */
--connection-fair: #CA8A04;
--connection-fair-bg: #FEFCE8;

/* Kem: < 1 Mbps, latency > 300ms, packet loss > 5% */
--connection-poor: #EA580C;
--connection-poor-bg: #FFF7ED;

/* Mat ket noi */
--connection-disconnected: #DC2626;
--connection-disconnected-bg: #FEF2F2;
```

#### Trang thai phong cho (Waiting Room Status)

```css
/* Benh nhan dang cho — xanh duong */
--queue-waiting: #3B82F6;
--queue-waiting-bg: #EFF6FF;

/* Benh nhan duoc goi — xanh la nhap nhay */
--queue-called: #16A34A;
--queue-called-bg: #F0FDF4;

/* Benh nhan dang kham — tim */
--queue-in-session: #7C3AED;
--queue-in-session-bg: #F5F3FF;

/* Benh nhan vang mat — xam */
--queue-no-show: #6B7280;
--queue-no-show-bg: #F9FAFB;

/* Uu tien cao — do */
--queue-priority-high: #DC2626;
--queue-priority-high-bg: #FEF2F2;
```

#### Trang thai thiet bi (Device Status)

```css
/* Camera bat — xanh la */
--device-camera-on: #16A34A;
/* Camera tat — xam */
--device-camera-off: #6B7280;
/* Microphone bat — xanh la */
--device-mic-on: #16A34A;
/* Microphone tat — do */
--device-mic-muted: #DC2626;
/* Loa bat — xanh la */
--device-speaker-on: #16A34A;
/* Chia se man hinh — xanh duong */
--device-screen-share: #2563EB;
```

### 1.2 Video Layout Tokens

```css
/* Video container */
--video-bg: #0F172A;                      /* Nen den cho video */
--video-overlay-bg: rgba(0, 0, 0, 0.6);  /* Overlay cho controls */
--video-border-radius: 12px;
--video-aspect-ratio: 16/9;

/* Video PiP (Picture-in-Picture) */
--pip-width: 240px;
--pip-height: 135px;
--pip-border-radius: 8px;
--pip-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);

/* Video controls */
--controls-height: 64px;
--controls-bg: rgba(15, 23, 42, 0.85);
--controls-backdrop: blur(12px);
--control-btn-size: 48px;
--control-btn-radius: 50%;
--control-btn-bg: rgba(255, 255, 255, 0.1);
--control-btn-hover: rgba(255, 255, 255, 0.2);
--control-btn-active: rgba(255, 255, 255, 0.3);
--control-btn-danger: #DC2626;            /* Nut ket thuc cuoc goi */
--control-btn-danger-hover: #B91C1C;

/* Timer */
--timer-font: 'JetBrains Mono', monospace;
--timer-size: var(--text-lg);
--timer-color: #FFFFFF;
--timer-warning: #CA8A04;                 /* < 5 phut con lai */
--timer-critical: #DC2626;                /* < 1 phut con lai */
```

### 1.3 Spacing va Layout cho Telemedicine Workspace

```css
/* Split-screen layout */
--workspace-sidebar-width: 400px;         /* Panel benh an / ghi chu */
--workspace-sidebar-min: 320px;
--workspace-sidebar-max: 560px;
--workspace-video-min: 480px;
--workspace-gap: 0;                       /* Khong co gap giua video va sidebar */
--workspace-divider: 1px solid var(--border-default);

/* Chat panel */
--chat-panel-width: 320px;
--chat-message-max-width: 280px;
--chat-input-height: 48px;
--chat-bubble-radius: 12px;
--chat-bubble-doctor: var(--color-primary-100);
--chat-bubble-patient: var(--color-neutral-100);

/* Waiting room card */
--waiting-card-height: 80px;
--waiting-card-gap: var(--space-2);
```

### 1.4 Animation va Transition Tokens

```css
/* Pulse animation cho recording indicator */
@keyframes pulse-recording {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Connecting spinner */
@keyframes connecting-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Fade in cho video stream */
--video-fade-in: 300ms ease-in;

/* Slide in cho sidebar panels */
--sidebar-slide: 250ms ease-out;

/* Toast notification */
--toast-slide-up: 200ms ease-out;
--toast-fade-out: 300ms ease-in;

/* Connection quality transition */
--quality-transition: 500ms ease;
```

---

## 2. User Personas

### 2.1 Persona: Bac si kham tu xa

**Ten dai dien**: BS. Nguyen Van Minh

#### Demographics
- Tuoi: 38
- Chuyen khoa: Noi tong quat
- Kinh nghiem: 12 nam hanh nghe, 2 nam kham tu xa
- Tech proficiency: Trung binh - Kha
- Thiet bi: Desktop workstation (phong kham), laptop (tai nha)

#### Context su dung
- Kham 8-12 benh nhan tu xa / ngay (xen ke voi kham truc tiep)
- Thoi gian trung binh / buoi kham tu xa: 15-20 phut
- Can xem benh an, ket qua XN, ke don DONG THOI voi video call
- Thuong kham tu xa cho benh man tinh tai kham, tu van ket qua XN
- Lam viec o phong kham co mang on dinh (>= 10 Mbps)

#### Pain Points
- Chuyen doi giua nhieu tab/cua so trong luc video call gay mat tap trung
- Khong nhin thay ro tinh trang the chat benh nhan qua camera
- Benh nhan lon tuoi gap kho khan ky thuat lam mat thoi gian kham
- Ghi chu lam sang kho khan khi phai nhin camera
- Lo ngai ve tinh phap ly khi ke don qua telemedicine

#### Needs
- Giao dien all-in-one: video + benh an + ghi chu + ke don tren 1 man hinh
- Xem nhanh tien su, di ung, thuoc dang dung TRUOC khi bat dau kham
- Template ghi chu telemedicine co san cac truong dac thu
- Chi bao ro rang ve gioi han kham tu xa (vi du: khong ke thuoc kiem soat)
- Cong cu escalation nhanh sang kham truc tiep khi can

#### Goals
- Hoan thanh buoi kham tu xa trong 15 phut
- Ghi chu day du tuong duong kham truc tiep
- Ke don an toan voi tat ca kiem tra tuong tac thuoc
- Chuyen sang kham truc tiep kip thoi khi phat hien van de

#### Frustrations
- "Toi mat 2 phut dau buoi kham chi de doi benh nhan sua camera"
- "Phai mo 4 tab khac nhau de xem du thong tin benh nhan"
- "Khong biet benh nhan co thuc su doc ban dong y hay chi bam nut cho nhanh"

---

### 2.2 Persona: Benh nhan kham tu xa

**Ten dai dien**: Ba Tran Thi Lan

#### Demographics
- Tuoi: 62
- Benh ly: Dai thao duong type 2, tang huyet ap
- Tech proficiency: Thap
- Thiet bi: Smartphone Android (man hinh 6.5 inch), mang 4G
- Nguoi ho tro: Con gai giup cai dat ung dung va huong dan lan dau

#### Context su dung
- Tai kham dinh ky moi 1-3 thang
- Tu do huyet ap va duong huyet tai nha bang may Omron
- Mang 4G khong on dinh (vung ngoai thanh Ha Noi)
- Muon giam so lan di lai benh vien (xa 15km)

#### Pain Points
- Khong quen su dung ung dung, thuong goi con de ho tro
- Lo lang ve bao mat thong tin ca nhan khi kham qua video
- Mang cham / khong on dinh lam gian doan buoi kham
- Khong biet cach gui ket qua do huyet ap cho bac si
- Van ban consent dai va kho hieu

#### Needs
- Giao dien cuc ky don gian, chu to, nut lon, it buoc thao tac
- Huong dan tung buoc bang tieng Viet de hieu (co hinh minh hoa)
- Tu dong kiem tra thiet bi truoc buoi kham va goi y xu ly
- Nhap sinh hieu de dang (nhap so hoac chup ket qua tren may do)
- Nhan don thuoc dien tu ro rang de mua tai nha thuoc

#### Goals
- Hoan thanh buoi kham tu xa ma khong can ho tro ky thuat
- Gui ket qua do tai nha cho bac si xem truoc buoi kham
- Nhan don thuoc va huong dan dieu tri ro rang
- Dat lich tai kham de dang

#### Frustrations
- "Toi khong biet nut nao de vao phong kham, co qua nhieu nut"
- "Man hinh bi den, toi nghe duoc bac si nhung bac si khong thay toi"
- "Ban dong y dai lam, toi doc khong hieu het nhung phai bam dong y"
- "Toi khong biet minh dang cho o vi tri may trong hang doi"

---

### 2.3 Persona: Dieu phoi vien kham tu xa

**Ten dai dien**: Nguyen Thi Hoa

#### Demographics
- Tuoi: 28
- Vai tro: Nhan vien tiep nhan / Dieu phoi telemedicine
- Kinh nghiem: 3 nam tiep nhan benh vien, 6 thang telemedicine
- Tech proficiency: Kha
- Thiet bi: Desktop workstation

#### Context su dung
- Quan ly lich kham tu xa cua 5-8 bac si / ngay
- Xu ly 30-50 lich hen telemedicine / ngay
- Ho tro benh nhan gap van de ky thuat truoc buoi kham
- Theo doi hang doi va dam bao khong benh nhan nao bi bo sot

#### Pain Points
- Kho phan biet lich kham truc tiep va tu xa tren cung dashboard
- Benh nhan goi dien thoai hoi vi tri hang doi lam gian doan cong viec
- Khong co cong cu de ho tro benh nhan test thiet bi tu xa
- Khi bac si tre, phai thong bao tung benh nhan mot

#### Needs
- Dashboard tong quan lich kham tu xa tach biet, de nhin
- Quan ly hang doi realtime voi thoi gian cho chinh xac
- Cong cu gui thong bao hang loat khi co thay doi
- Nhin thay trang thai ky thuat cua benh nhan (da kiem tra thiet bi chua)
- Chuyen benh nhan giua cac hang doi nhanh chong

#### Goals
- Dam bao 100% buoi kham bat dau dung gio hoac trong 5 phut
- Giam so cuoc goi dien thoai tu benh nhan hoi ve lich kham
- Phat hien va xu ly van de ky thuat TRUOC khi buoi kham bat dau

---

### 2.4 Persona: Quan ly chat luong

**Ten dai dien**: ThS. Le Van Tuan

#### Demographics
- Tuoi: 45
- Vai tro: Truong phong Quan ly chat luong benh vien
- Tech proficiency: Trung binh
- Thiet bi: Desktop workstation

#### Context su dung
- Xem lai ghi hinh buoi kham khi co khieu nai
- Theo doi chi so chat luong telemedicine hang tuan
- Bao cao cho ban giam doc hang thang
- Dam bao tuan thu quy dinh phap luat

#### Needs
- Dashboard phan tich chi tiet: ty le hoan thanh, thoi luong, hai long
- Truy cap ghi hinh nhanh voi ly do ro rang (audit trail)
- Bao cao so sanh kham tu xa vs kham truc tiep
- Xuat bao cao PDF/Excel tu dong

---

## 3. Layout Architecture

### 3.1 Tong quan cau truc trang

Module Telemedicine co 4 layout chinh:

```
+---------------------------------------------------------------+
|                    GLOBAL NAV BAR (60px)                        |
|  Logo | Module Nav | Patient Search | Notifications | Profile  |
+---------------------------------------------------------------+
|                                                                 |
|  +------------------+  +------------------------------------+  |
|  | LEFT SIDEBAR     |  | MAIN CONTENT AREA                  |  |
|  | (Module Nav)     |  |                                     |  |
|  | 240px            |  | Thay doi theo context:              |  |
|  |                  |  | - Schedule View                     |  |
|  | - Lich kham      |  | - Waiting Room                      |  |
|  | - Hang doi       |  | - Video Workspace                   |  |
|  | - Phong kham     |  | - Analytics Dashboard               |  |
|  | - Sinh hieu      |  |                                     |  |
|  | - Lich su        |  |                                     |  |
|  | - Phan tich      |  |                                     |  |
|  | - Cau hinh       |  |                                     |  |
|  +------------------+  +------------------------------------+  |
|                                                                 |
+---------------------------------------------------------------+
```

### 3.2 Video Consultation Workspace — Layout chi tiet (Desktop 1440px+)

Day la man hinh quan trong nhat cua module, noi bac si thuc hien buoi kham tu xa. Thiet ke theo nguyen tac "all-in-one" — tat ca thong tin va cong cu can thiet deu co mat tren 1 man hinh.

```
+---------------------------------------------------------------+
| PATIENT BANNER (sticky, 56px)                                   |
| [Avatar] Tran Thi Lan | F/62 | MBN: BN-2024-001234 |          |
| [!] DI UNG: Penicillin | DM2 + THA | BS. Nguyen Van Minh      |
+---------------------------------------------------------------+
|                          |                                      |
|   VIDEO AREA             |   CLINICAL SIDEBAR (400px)           |
|   (flex-grow)            |   +------------------------------+  |
|                          |   | [Tabs]                        |  |
|   +------------------+   |   | Benh an | Ghi chu | Ke don    |  |
|   |                  |   |   | Sinh hieu | Chat              |  |
|   |  REMOTE VIDEO    |   |   +------------------------------+  |
|   |  (Benh nhan)     |   |   |                              |  |
|   |                  |   |   |  Tab Content Area             |  |
|   |                  |   |   |  (scrollable)                 |  |
|   |  [PiP: Local]    |   |   |                              |  |
|   |                  |   |   |  Vi du tab "Benh an":         |  |
|   +------------------+   |   |  - Tien su benh               |  |
|                          |   |  - Thuoc dang dung            |  |
|   CALL CONTROLS (64px)   |   |  - KQ xet nghiem gan nhat    |  |
|   [Mic] [Cam] [Share]   |   |  - Chan doan truoc do         |  |
|   [Chat] [More]         |   |                              |  |
|   [00:12:34]  [End]     |   +------------------------------+  |
|                          |                                      |
+---------------------------------------------------------------+
```

**Ly do thiet ke**:
- Video chiem phan lon man hinh (khoang 60%) de bac si quan sat benh nhan ro
- Clinical sidebar (40%) cung cap context lam sang ma khong can chuyen tab
- Patient Banner luon hien thi di ung va thong tin quan trong (patient safety)
- Call controls o duoi video, de voi khi can tat mic hoac chia se man hinh
- Timer hien thi ro rang de bac si quan ly thoi gian

### 3.3 Video Consultation Workspace — Layout Benh nhan (Mobile 375px)

```
+---------------------------+
| STATUS BAR (thiet bi)     |
+---------------------------+
| CONNECTION: [====] Tot    |
| 00:12:34    [REC]         |
+---------------------------+
|                           |
|   REMOTE VIDEO            |
|   (Bac si)                |
|   (aspect 16:9)           |
|                           |
|          +------+         |
|          | PiP  |         |
|          | (me) |         |
|          +------+         |
|                           |
+---------------------------+
|                           |
|   CHAT / INFO AREA        |
|   (expandable bottom      |
|    sheet, 40% height)     |
|                           |
|   [Tin nhan moi nhat...]  |
|                           |
+---------------------------+
| CALL CONTROLS             |
| [Mic] [Cam] [Chat] [End] |
+---------------------------+
```

**Ly do thiet ke cho mobile**:
- Video bac si chiem toi da man hinh — benh nhan can nhin ro bac si
- PiP nho o goc de benh nhan tu kiem tra hinh anh cua minh
- Chat / thong tin o bottom sheet co the keo len de xem them
- Controls don gian nhat: chi 4 nut chinh, touch target 48px+
- Connection quality indicator luon hien thi o tren

### 3.4 Virtual Waiting Room Layout (Desktop — Bac si)

```
+---------------------------------------------------------------+
| TELEMEDICINE DASHBOARD                                          |
+---------------------------------------------------------------+
|                                                                 |
| +-- STATISTICS BAR (80px) --------------------------------+    |
| | Dang cho: 5  |  Dang kham: 1  |  Hoan thanh: 12  |     |    |
| | TB cho: 8 phut |  Tiep theo: Tran Thi Lan (2 phut)     |    |
| +--------------------------------------------------------+    |
|                                                                 |
| +-- QUEUE LIST (scrollable) --------------------------------+  |
| |                                                            |  |
| | [1] [!] Nguyen Van A  | THA, DM2     | Cho: 12 phut     |  |
| |     62T, Nam           | Tai kham      | [Goi benh nhan]  |  |
| |     Tech: OK           |               |                  |  |
| |                                                            |  |
| | [2] Tran Thi B         | Ho, sot       | Cho: 8 phut      |  |
| |     35T, Nu            | Kham moi      | [Goi benh nhan]  |  |
| |     Tech: Chua kiem tra|               |                  |  |
| |                                                            |  |
| | [3] Le Van C           | Dau bung      | Cho: 3 phut      |  |
| |     48T, Nam           | Tai kham      | [Goi benh nhan]  |  |
| |     Tech: OK           |               |                  |  |
| |                                                            |  |
| +------------------------------------------------------------+  |
|                                                                 |
| +-- UPCOMING (collapsible) ---------------------------------+  |
| | 14:00 - Pham Thi D (tai kham DM2)                         |  |
| | 14:30 - Hoang Van E (tu van ket qua XN)                   |  |
| | 15:00 - Vo Thi F (kham moi - ho keo dai)                  |  |
| +------------------------------------------------------------+  |
+---------------------------------------------------------------+
```

### 3.5 Virtual Waiting Room Layout (Mobile — Benh nhan)

```
+---------------------------+
| Phong cho kham tu xa      |
| BV Da khoa ABC            |
+---------------------------+
|                           |
|  +---------------------+ |
|  |    [Icon nguoi cho]  | |
|  |                      | |
|  |  Vi tri cua ban:     | |
|  |       #2              | |
|  |                      | |
|  |  Thoi gian cho       | |
|  |  uoc tinh:           | |
|  |     ~8 phut           | |
|  |                      | |
|  |  Bac si:             | |
|  |  BS. Nguyen Van Minh | |
|  +---------------------+ |
|                           |
|  [Kiem tra thiet bi]      |
|                           |
|  +---------------------+ |
|  | Trong khi cho, ban   | |
|  | co the doc:          | |
|  | - Huong dan quan ly  | |
|  |   duong huyet        | |
|  | - Che do an cho      | |
|  |   nguoi THA          | |
|  +---------------------+ |
|                           |
+---------------------------+
| Khi den luot, ban se      |
| nhan thong bao            |
+---------------------------+
```

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh — MVP (Phase 6, Oct-Nov 2026)

| # | Man hinh | URL Pattern | Vai tro | Uu tien |
|---|----------|-------------|---------|---------|
| S01 | Lich kham tu xa (Teleconsult Schedule) | `/telemedicine/schedule` | Bac si, Dieu phoi | P0 |
| S02 | Phong cho ao — Giao dien Bac si | `/telemedicine/waiting-room` | Bac si | P0 |
| S03 | Phong cho ao — Giao dien Benh nhan | `/patient/telemedicine/waiting/:sessionId` | Benh nhan | P0 |
| S04 | Video Consultation Workspace | `/telemedicine/session/:sessionId` | Bac si | P0 |
| S05 | Video Call — Giao dien Benh nhan | `/patient/telemedicine/session/:sessionId` | Benh nhan | P0 |
| S06 | Consent Form | `/patient/telemedicine/consent/:sessionId` | Benh nhan | P0 |
| S07 | Kiem tra ky thuat (Tech Check) | `/patient/telemedicine/tech-check/:sessionId` | Benh nhan | P0 |
| S08 | E-Prescription trong Teleconsult | (Panel trong S04) | Bac si | P0 |
| S09 | Post-consultation Summary | `/telemedicine/session/:sessionId/summary` | Bac si | P0 |
| S10 | Hang doi Telemedicine | `/telemedicine/queue` | Bac si, Dieu phoi | P0 |
| S11 | Khao sat sau kham | `/patient/telemedicine/survey/:sessionId` | Benh nhan | P1 |
| S12 | Lich su kham tu xa | `/telemedicine/history` | Bac si | P1 |
| S13 | Patient Self Check-in | `/patient/telemedicine/checkin/:sessionId` | Benh nhan | P0 |

### 4.2 Danh sach man hinh — Post-MVP

| # | Man hinh | URL Pattern | Vai tro | Phase |
|---|----------|-------------|---------|-------|
| S14 | Hoi chan da bac si (Multi-provider) | `/telemedicine/consultation/:sessionId` | Bac si (nhieu nguoi) | Post-MVP |
| S15 | Remote Vital Signs Dashboard | `/telemedicine/vitals/:patientId` | Bac si | Post-MVP |
| S16 | Wearable Device Management | `/patient/devices` | Benh nhan | Post-MVP |
| S17 | Telemedicine Analytics Dashboard | `/telemedicine/analytics` | Quan ly | Post-MVP |
| S18 | Recording Management | `/telemedicine/recordings` | Quan ly chat luong | Post-MVP |
| S19 | Thanh toan Telemedicine | `/patient/telemedicine/payment/:sessionId` | Benh nhan | Post-MVP |
| S20 | Cau hinh Telemedicine (Admin) | `/admin/telemedicine/settings` | Admin | Post-MVP |

---

## 5. Wireframe Descriptions

### 5.1 S01 — Lich kham tu xa (Teleconsult Schedule)

**Muc dich**: Hien thi lich kham tu xa cua bac si hoac toan bo phong kham, phan biet ro voi kham truc tiep.

**Layout**:

```
+---------------------------------------------------------------+
| HEADER                                                          |
| Lich kham tu xa        [Hom nay] [<] 18/03/2026 [>]  [Tuan]   |
|                        [Loc: Tat ca BS v] [Tat ca CK v]       |
+---------------------------------------------------------------+
|                                                                 |
| +-- TIMELINE VIEW (default) --------------------------------+  |
| |                                                            |  |
| |  08:00  |                                                  |  |
| |  -------+--------------------------------------------------+  |
| |  08:30  | [Video] Nguyen Van A - Tai kham DM2              |  |
| |         | BS. Minh | 30 phut | Da xac nhan                |  |
| |  -------+--------------------------------------------------+  |
| |  09:00  | [Video] Tran Thi B - Kham moi ho keo dai         |  |
| |         | BS. Minh | 30 phut | Cho xac nhan               |  |
| |  -------+--------------------------------------------------+  |
| |  09:30  | [Trong]                                          |  |
| |  -------+--------------------------------------------------+  |
| |  10:00  | [Audio] Le Van C - Tai kham THA                  |  |
| |         | BS. Minh | 20 phut | Da check-in                |  |
| |  -------+--------------------------------------------------+  |
| |                                                            |  |
| +------------------------------------------------------------+  |
|                                                                 |
| [+ Tao lich kham tu xa]                                        |
+---------------------------------------------------------------+
```

**Dac diem**:
- Lich kham tu xa co icon video/audio de phan biet voi lich kham truc tiep
- Color coding theo trang thai: Da xac nhan (xanh), Cho xac nhan (vang), Da check-in (xanh dam), Da kham (xam), Huy (do gach ngang)
- Hover card hien thi: thong tin benh nhan, ly do kham, tien su tom tat
- Toggle giua view Ngay / Tuan / Thang
- Bo loc theo bac si va chuyen khoa (cho dieu phoi vien)
- Nut "Tao lich kham tu xa" mo dialog dat lich nhanh

**Responsive**:
- Tablet: Chuyen sang list view thay vi timeline
- Mobile: Khong ap dung (dieu phoi vien dung desktop)

---

### 5.2 S02 — Phong cho ao — Giao dien Bac si

**Muc dich**: Bac si nhin thay danh sach benh nhan dang cho kham tu xa, thong tin tom tat, va bat dau buoi kham.

**Layout**: (Da mo ta chi tiet o muc 3.4)

**Dac diem**:

- **Statistics bar** o tren cung: so benh nhan dang cho, dang kham, da hoan thanh, thoi gian cho trung binh
- **Queue list** hien thi tung benh nhan voi:
  - So thu tu trong hang doi
  - Ten, tuoi, gioi tinh
  - Ly do kham (1 dong)
  - Thoi gian da cho (realtime, cap nhat moi giay)
  - Trang thai kiem tra ky thuat: icon xanh (OK) / do (chua kiem tra) / vang (co van de)
  - Badge uu tien (neu co)
  - Nut hanh dong: "Goi benh nhan" (primary), "Xem ho so" (secondary), "Chuyen hang doi" (menu)
- **Upcoming section**: Lich hen sap toi (chua check-in)
- **Realtime updates**: WebSocket cap nhat khi benh nhan check-in, roi hang doi, hoac gap van de ky thuat
- **Sound notification**: Tieng bao khi benh nhan moi vao hang doi (co the tat)

**Tuong tac**:
1. Bac si click "Goi benh nhan" -> he thong gui thong bao cho benh nhan -> chuyen sang Video Workspace
2. Bac si co the keo tha (drag-drop) de sap xep lai thu tu hang doi
3. Click vao ten benh nhan -> expand card hien thi them thong tin: tien su, di ung, thuoc dang dung, ghi chu tu lan kham truoc

**Patient Safety**:
- Di ung hien thi badge do ben canh ten benh nhan
- Benh nhan uu tien cao (cap cuu) hien thi o dau danh sach voi border do

---

### 5.3 S03 — Phong cho ao — Giao dien Benh nhan

**Muc dich**: Benh nhan biet vi tri trong hang doi, thoi gian cho uoc tinh, va san sang vao phong kham khi den luot.

**Layout**: (Da mo ta chi tiet o muc 3.5)

**Dac diem**:

- **Thiet ke cuc ky don gian** — chi hien thi thong tin thiet yeu:
  - Vi tri trong hang doi (so lon, ro rang): "#2"
  - Thoi gian cho uoc tinh: "khoang 8 phut"
  - Ten bac si se kham
  - Tinh trang thiet bi (camera, mic, mang): icon xanh/do
- **Khi den luot**:
  - Man hinh chuyen sang trang thai "Da den luot ban"
  - Nut "Vao phong kham" lon, mau xanh la, o giua man hinh
  - Am thanh thong bao + rung (mobile)
  - Countdown 15 phut de vao phong kham truoc khi bi danh dau no-show
- **Trong khi cho**:
  - Hien thi tai lieu giao duc suc khoe lien quan den ly do kham
  - Link kiem tra thiet bi (camera, mic, mang)
  - Thong tin lien he ho tro neu gap van de
- **Progress indicator**: Thanh tien trinh 3 buoc: "Dang cho" -> "Den luot" -> "Dang kham"

**Accessibility**:
- Font size lon (text-lg mac dinh, co the tang len text-xl)
- Contrast cao cho so thu tu va thoi gian cho
- Screen reader doc: "Ban dang o vi tri so 2 trong hang doi. Thoi gian cho uoc tinh khoang 8 phut"

---

### 5.4 S04 — Video Consultation Workspace (Man hinh chinh — Bac si)

**Muc dich**: Giao dien lam viec chinh cua bac si trong buoi kham tu xa — tich hop video, benh an, ghi chu, ke don tren 1 man hinh.

**Layout**: (Da mo ta chi tiet o muc 3.2)

**Thanh phan chi tiet**:

#### A. Patient Banner (Sticky, 56px)
- Ben trai: Avatar + Ten benh nhan (bold, text-xl) + Gioi tinh/Tuoi + Ma benh nhan (mono font)
- Giua: Di ung (badge do, icon canh bao) + Chan doan chinh
- Ben phai: Bac si dieu tri + Trang thai buoi kham

#### B. Video Area (Flex-grow, chiem 60% chieu rong)
- **Remote video** (benh nhan): Chiem toan bo video area
  - Overlay goc tren trai: Ten benh nhan + tuoi (font 14px, nen ban trong)
  - Overlay goc tren phai: Connection quality indicator (icon + text)
  - Overlay goc duoi trai: Mic status cua benh nhan (muted/unmuted)
- **Local video** (bac si — PiP): Goc duoi phai, 240x135px, co the keo di chuyen
  - Border 2px trang khi camera bat
  - Icon camera-off khi camera tat
  - Click de phong to / thu nho
- **Khi chia se man hinh**: Video benh nhan thu nho thanh PiP, man hinh chia se chiem video area chinh

#### C. Call Controls (64px, duoi video area)
- Hang controls o giua, nen ban trong den:
  - [Microphone on/off] — toggle, highlight do khi muted
  - [Camera on/off] — toggle, highlight do khi off
  - [Chia se man hinh] — xanh duong khi dang share
  - [Chat] — toggle panel chat, badge so tin nhan chua doc
  - [Ghi hinh] — do khi dang ghi, chi enable khi co double consent
  - [More] — menu: Settings, PiP mode, Fullscreen, Moi bac si (hoi chan)
  - **[Ket thuc buoi kham]** — nut do, nam rieng ben phai, co khoang cach voi cac nut khac (tranh bam nham)
- Ben trai controls: Timer (00:12:34) — chuyen mau vang khi < 5 phut, do khi < 1 phut
- Ben phai controls: Connection quality bar (4 vach)

#### D. Clinical Sidebar (400px, ben phai)
- **Tab navigation** (5 tabs):

**Tab 1 — Benh an**:
- Tien su benh (collapsible sections)
- Di ung (highlighted, khong collapsible)
- Thuoc dang su dung (danh sach voi ten, lieu, tan suat)
- Ket qua xet nghiem gan nhat (top 5, click de xem chi tiet)
- Chan doan truoc do (3 lan kham gan nhat)
- Nut "Xem toan bo ho so" -> mo tab moi

**Tab 2 — Ghi chu** (Telemedicine Notes):
- Template selector o tren: [Kham tong quat v] [Tai kham v]
- SOAP Note form:
  - S (Chu quan): Textarea
  - O (Khach quan): Textarea + nut "Nhap sinh hieu"
  - A (Danh gia): ICD-10 search + textarea
  - P (Ke hoach): Textarea
- Truong bat buoc: "Danh gia kha nang kham tu xa"
  - Radio: [Du dieu kien kham tu xa] / [Khong du — can kham truc tiep]
  - Neu "Khong du": Hien thi truong "Ly do can kham truc tiep" (bat buoc)
- "Ghi chu han che quan sat tu xa": Textarea (ghi nhung gi khong the danh gia qua video)
- Auto-save indicator: "Da luu luc 14:23:45" hoac "Dang luu..."
- Auto-save moi 30 giay

**Tab 3 — Ke don** (E-Prescription):
- Giao dien ke don tich hop (dong bo voi Module 4)
- Tim kiem thuoc: autocomplete (ten generic + brand)
- Moi dong thuoc: Ten | Lieu | Duong dung | Tan suat | So ngay | So luong
- Canh bao inline: tuong tac thuoc (vang/do), di ung (do), trung don (vang)
- **Canh bao dac biet telemedicine**: Thuoc kiem soat bi chan voi thong bao: "Thuoc nay khong duoc ke qua kham tu xa theo quy dinh"
- Nut: [Them thuoc] [Xem truoc don] [Ky so va gui don]
- Preview don thuoc truoc khi ky

**Tab 4 — Sinh hieu**:
- Bieu do sinh hieu tu thiet bi tai nha (neu co)
- Nhap sinh hieu thu cong: HA, nhip tim, SpO2, nhiet do, can nang
- Hien thi gia tri realtime tu thiet bi deo (neu ket noi)
- Nguong canh bao cau hinh cho benh nhan nay
- Trend chart (30 ngay)

**Tab 5 — Chat**:
- Text chat giua bac si va benh nhan
- Ho tro gui hinh anh (benh nhan chup anh ton thuong)
- Ho tro gui file (PDF ket qua XN)
- Timestamp cho moi tin nhan
- Typing indicator
- Tin nhan tu dong luu vao encounter log

**Keyboard shortcuts cho power users**:
- `Alt+1` den `Alt+5`: Chuyen tab sidebar
- `Alt+M`: Toggle microphone
- `Alt+V`: Toggle camera
- `Alt+S`: Toggle screen share
- `Alt+E`: Ket thuc buoi kham (yeu cau confirm)
- `Ctrl+Enter`: Luu ghi chu

---

### 5.5 S05 — Video Call — Giao dien Benh nhan (Mobile)

**Muc dich**: Giao dien don gian de benh nhan tham gia buoi kham tu xa tren mobile.

**Layout**: (Da mo ta chi tiet o muc 3.3)

**Dac diem bo sung**:

- **Top bar** (40px):
  - Connection quality: 4 vach mau (xanh/vang/do) + text "Tot"/"Trung binh"/"Kem"
  - Timer: 00:12:34
  - Recording indicator: Cham do nhap nhay + "Dang ghi hinh" (neu duoc bat)
- **Video area**:
  - Bac si chiem toan bo
  - PiP ban than o goc duoi phai (120x68px), tap de thu nho / phong to
  - Khi bac si chia se man hinh: video bac si thu nho, man hinh chia se chiem chinh
- **Bottom sheet** (keo len tu duoi):
  - Mac dinh hien thi 1-2 dong chat moi nhat
  - Keo len 40%: Hien thi chat thread day du + o nhap tin nhan
  - Keo len 80%: Hien thi thong tin buoi kham (ten bac si, ly do kham, thoi gian)
  - Nut gui hinh anh (chup tu camera hoac chon tu thu vien)
- **Call controls** (64px, fixed o duoi):
  - 4 nut chinh: [Mic] [Camera] [Chat] [Ket thuc]
  - Touch target: 48px, khoang cach giua cac nut: 24px
  - Nut "Ket thuc" mau do, nam rieng ben phai
  - Swipe up tren nut "Ket thuc" de mo menu: [Ket thuc] [Chuyen sang audio]

**Xu ly mat ket noi (UX flow)**:
1. Mat ket noi -> Overlay ban trong: "Dang ket noi lai..." + spinner + countdown 30 giay
2. Thanh cong -> Toast: "Da ket noi lai" + tiep tuc binh thuong
3. That bai sau 30 giay -> Man hinh: "Mat ket noi" + [Thu lai] + [Chuyen sang audio] + [Goi hotline ho tro: 1900-xxx]
4. Neu bandwidth thap -> Auto fallback audio + Toast: "Chuyen sang che do audio do duong truyen yeu"

---

### 5.6 S06 — Consent Form (Benh nhan)

**Muc dich**: Thu dong y dien tu bat buoc truoc moi buoi kham tu xa (BRL-11.001).

**Layout (Mobile)**:

```
+---------------------------+
| Dong y kham tu xa         |
| BV Da khoa ABC            |
+---------------------------+
|                           |
| Kinh gui: Tran Thi Lan   |
|                           |
| Truoc khi bat dau buoi    |
| kham tu xa, vui long doc  |
| ky va dong y cac dieu     |
| khoan sau:                |
|                           |
| +---------------------+  |
| | 1. Gioi han kham    |  |
| |    tu xa             |  |
| | Kham tu xa co mot so |  |
| | han che so voi kham  |  |
| | truc tiep...         |  |
| |                      |  |
| | 2. Quyen rieng tu    |  |
| |    va bao mat        |  |
| | Buoi kham duoc ma    |  |
| | hoa end-to-end...    |  |
| |                      |  |
| | 3. Ghi hinh buoi     |  |
| |    kham              |  |
| | [x] Toi dong y cho   |  |
| |     ghi hinh buoi    |  |
| |     kham             |  |
| | [ ] Toi KHONG dong y |  |
| |     ghi hinh         |  |
| |                      |  |
| | 4. Xu ly du lieu     |  |
| |    ca nhan           |  |
| | Du lieu duoc luu tru |  |
| | tai Viet Nam...      |  |
| |                      |  |
| | [Scroll indicator]   |  |
| +---------------------+  |
|                           |
| [v] Toi da doc va hieu   |
|     tat ca noi dung tren  |
|                           |
| [  DONG Y VA TIEP TUC  ] |
|    (disabled cho den khi  |
|     scroll het + tick)    |
|                           |
| [Tu choi — Huy buoi kham]|
| (text link, nho hon)     |
|                           |
+---------------------------+
```

**Dac diem**:

- **Nut "Dong y" chi duoc kich hoat** khi: (1) nguoi dung da scroll het noi dung, VA (2) da tick checkbox "Toi da doc va hieu"
- **Ghi hinh consent rieng biet** (BRL-11.006): Checkbox rieng cho dong y ghi hinh — KHONG bat buoc, mac dinh la "Khong dong y"
- **Benh nhan < 18 tuoi** (BRL-11.009): Hien thi them phan "Thong tin phu huynh/nguoi giam ho" voi cac truong: Ho ten, Moi quan he, So dien thoai, Checkbox xac nhan
- **Ngon ngu**: Tieng Viet don gian, tranh thuat ngu phap ly phuc tap. Su dung gach dau dong, cau ngan
- **Metadata luu tru**: Timestamp, IP address, user agent, device fingerprint — tu dong thu thap, khong hien thi cho benh nhan
- **Immutable**: Sau khi dong y, consent khong the sua doi — chi co the tao consent moi

**Accessibility**:
- Font size >= 16px cho noi dung consent
- Contrast toi thieu 4.5:1
- Screen reader doc tung section va cho phep navigate bang heading
- Checkbox co label ro rang, touch target 44px+

---

### 5.7 S07 — Kiem tra ky thuat (Technical Readiness Check)

**Muc dich**: Kiem tra camera, microphone, loa, va bang thong truoc buoi kham de tranh gian doan ky thuat.

**Layout (Mobile)**:

```
+---------------------------+
| Kiem tra thiet bi         |
+---------------------------+
|                           |
| Buoc 1/4: Camera          |
|                           |
| +---------------------+  |
| |                      |  |
| |  [Camera Preview]    |  |
| |  (hien thi hinh anh  |  |
| |   tu camera truoc)   |  |
| |                      |  |
| +---------------------+  |
|                           |
| [v] Camera hoat dong tot  |
|     (icon xanh la)        |
|                           |
| Neu ban khong thay hinh   |
| anh, hay:                 |
| - Cho phep truy cap       |
|   camera trong cai dat    |
|   trinh duyet             |
| - Thu tat va bat lai      |
|   ung dung                |
|                           |
| [    TIEP TUC    ->]     |
|                           |
+---------------------------+
```

**Cac buoc kiem tra (wizard 4 buoc)**:

**Buoc 1: Camera**
- Hien thi preview camera
- Trang thai: Dat (xanh) / Khong tim thay (do) / Bi chan (vang)
- Huong dan: Cach cho phep truy cap camera tren Chrome/Safari/Firefox

**Buoc 2: Microphone**
- Hien thi volume meter (thanh am luong realtime)
- Yeu cau: "Hay noi thu mot cau"
- Trang thai: Dat / Khong tim thay / Bi chan
- Huong dan: Cach cho phep truy cap microphone

**Buoc 3: Loa**
- Phat am thanh test: "Ban co nghe thay am thanh nay khong?"
- Nut: [Co, toi nghe thay] [Khong nghe thay]
- Huong dan: Kiem tra am luong thiet bi, thu doi loa (bluetooth/speaker)

**Buoc 4: Duong truyen mang**
- Chay speed test tu dong (upload + download)
- Hien thi: Upload: X Mbps, Download: Y Mbps
- Trang thai:
  - Dat (xanh): >= 1 Mbps up, >= 1.5 Mbps down -> "Du tot cho video call"
  - Du audio (vang): < 1 Mbps -> "Duong truyen yeu, chi ho tro audio"
  - Khong dat (do): < 0.3 Mbps -> "Duong truyen qua yeu, vui long thu mang khac"
- Goi y: Thu chuyen sang Wi-Fi, di gan router, tat cac ung dung khac

**Man hinh ket qua tong hop**:
```
+---------------------------+
| Ket qua kiem tra          |
+---------------------------+
|                           |
| [v] Camera: Dat           |
| [v] Microphone: Dat       |
| [v] Loa: Dat              |
| [v] Mang: Tot (5 Mbps)   |
|                           |
| ========================= |
| Ban da san sang cho       |
| buoi kham tu xa!          |
| ========================= |
|                           |
| [   VAO PHONG CHO   ]    |
|                           |
| Buoi kham bat dau luc:   |
| 14:00, 18/03/2026        |
| (con 12 phut)            |
|                           |
+---------------------------+
```

**Xu ly truong hop khong dat**:
- Hien thi cac hang muc khong dat voi huong dan khac phuc cu the
- Van cho phep vao phong cho nhung hien thi canh bao: "Buoi kham co the bi gian doan do [van de]"
- Neu chi van de mang: Goi y che do audio-only

---

### 5.8 S09 — Post-consultation Summary (Bac si)

**Muc dich**: Bac si tong hop ket qua buoi kham, hoan thanh ghi chu, ky so, va thuc hien cac hanh dong sau kham.

**Layout (Desktop)**:

```
+---------------------------------------------------------------+
| PATIENT BANNER (tuong tu S04)                                   |
+---------------------------------------------------------------+
|                                                                 |
| Tong ket buoi kham tu xa                                       |
| Ngay: 18/03/2026 | Thoi luong: 18 phut 34 giay                |
| Trang thai: Da hoan thanh                                       |
|                                                                 |
| +-- SECTION 1: Ghi chu lam sang --------------------------+    |
| | SOAP Note (review & edit)                                |    |
| | S: Benh nhan than met moi, kho ngu 2 tuan...            |    |
| | O: HA: 140/90, nhip tim: 78, SpO2: 98%                  |    |
| | A: Tang huyet ap chua kiem soat tot (I10)                |    |
| | P: Chinh lieu thuoc HA, hen tai kham 1 thang             |    |
| |                                                          |    |
| | Danh gia kha nang kham tu xa: [v] Du dieu kien           |    |
| | Han che quan sat: Khong kham duoc bung, khong nghe phoi  |    |
| |                                                          |    |
| | [Chinh sua ghi chu]                                      |    |
| +----------------------------------------------------------+    |
|                                                                 |
| +-- SECTION 2: Don thuoc ------------------------------------+ |
| | 1. Amlodipine 5mg — 1 vien/ngay — sang — 30 ngay         | |
| | 2. Metformin 500mg — 2 vien/ngay — sang, toi — 30 ngay   | |
| |                                                            | |
| | Trang thai: [Chua ky so]                                   | |
| | [Xem truoc don] [Ky so va gui don thuoc]                   | |
| +------------------------------------------------------------+ |
|                                                                 |
| +-- SECTION 3: Hanh dong sau kham -------------------------+   |
| |                                                          |   |
| | [Hen tai kham tu xa]  [Chuyen kham truc tiep]            |   |
| |                                                          |   |
| | Hen tai kham:                                            |   |
| | Ngay: [___________] Gio: [___:___]                       |   |
| | Ghi chu cho benh nhan: [____________________]            |   |
| | [Tao lich hen tai kham]                                  |   |
| |                                                          |   |
| +----------------------------------------------------------+   |
|                                                                 |
| +-- SECTION 4: Thong tin ky thuat --------------------------+  |
| | Chat luong video trung binh: 720p                          |  |
| | Latency trung binh: 85ms                                   |  |
| | Packet loss: 0.3%                                          |  |
| | So lan mat ket noi: 0                                      |  |
| +------------------------------------------------------------+  |
|                                                                 |
| [Hoan thanh va dong buoi kham]                                 |
+---------------------------------------------------------------+
```

**Dac diem**:
- Bac si review lai SOAP Note va co the chinh sua truoc khi ky so
- Don thuoc phai duoc ky so truoc khi hoan thanh buoi kham (BRL-11.005)
- Hen tai kham tich hop truc tiep — tu dong tao appointment telemedicine
- Thong tin ky thuat de bac si biet chat luong buoi kham
- Nut "Hoan thanh" chi active khi: (1) ghi chu da luu, (2) don thuoc da ky (neu co)
- Sau khi hoan thanh: Trigger billing event, gui don thuoc cho benh nhan, gui khao sat

---

### 5.9 S10 — Hang doi Telemedicine (Dieu phoi vien)

**Muc dich**: Dieu phoi vien quan ly hang doi kham tu xa cua tat ca bac si, xu ly van de, va dam bao buoi kham dien ra suon se.

**Layout (Desktop)**:

```
+---------------------------------------------------------------+
| Hang doi kham tu xa        [Loc: Tat ca BS v] [Hom nay v]     |
+---------------------------------------------------------------+
|                                                                 |
| +-- OVERVIEW CARDS (row) -----------------------------------+  |
| | [Dang cho: 12]  [Dang kham: 3]  [Hoan thanh: 28]         |  |
| | [No-show: 2]    [Huy: 1]        [TB cho: 10 phut]        |  |
| +-----------------------------------------------------------+  |
|                                                                 |
| +-- BS. Nguyen Van Minh — Noi khoa --------+  +-- BS. Le --+  |
| | Trang thai: Dang kham                     |  | Trang thai |  |
| | Benh nhan hien tai: Tran Thi Lan (12:34) |  | ...        |  |
| |                                           |  |            |  |
| | Hang doi (3):                             |  |            |  |
| | [1] Nguyen Van A | DM2 | 8 phut | Tech OK|  |            |  |
| | [2] Tran Thi B   | Ho  | 5 phut | Tech ? |  |            |  |
| | [3] Le Van C     | THA | 2 phut | Tech OK|  |            |  |
| |                                           |  |            |  |
| | Sap toi (2):                              |  |            |  |
| | 14:00 Pham Thi D (chua check-in)         |  |            |  |
| | 14:30 Hoang Van E                         |  |            |  |
| +-------------------------------------------+  +------------+  |
|                                                                 |
+---------------------------------------------------------------+
```

**Dac diem**:
- Gom nhom hang doi theo bac si — moi bac si 1 card
- Hien thi trang thai hien tai cua bac si: Dang kham (ai, bao lau), Ranh, Nghi
- Drag-drop benh nhan giua cac hang doi (chuyen bac si)
- Click vao benh nhan co van de ky thuat -> xem chi tiet va lien he ho tro
- Badge canh bao khi benh nhan cho qua lau (> 15 phut)
- Nut "Gui thong bao" cho tat ca benh nhan dang cho cua 1 bac si (vi du khi bac si tre)

---

### 5.10 S11 — Khao sat sau kham (Benh nhan)

**Muc dich**: Thu thap phan hoi cua benh nhan ve chat luong buoi kham tu xa.

**Layout (Mobile)**:

```
+---------------------------+
| Cam on ban da kham!       |
+---------------------------+
|                           |
| Hay giup chung toi cai   |
| thien dich vu:            |
|                           |
| Chat luong hinh anh/      |
| am thanh:                  |
| [*] [*] [*] [*] [ ]      |
|  1   2   3   4   5        |
|                           |
| Thai do bac si:           |
| [*] [*] [*] [*] [*]      |
|  1   2   3   4   5        |
|                           |
| Muc do hai long chung:   |
| [*] [*] [*] [ ] [ ]      |
|  1   2   3   4   5        |
|                           |
| Ban co gop y gi them?     |
| +---------------------+  |
| |                      |  |
| | (nhap gop y...)      |  |
| |                      |  |
| +---------------------+  |
|                           |
| [v] Gui an danh           |
|                           |
| [   GUI KHAO SAT   ]     |
|                           |
| [Bo qua]                  |
+---------------------------+
```

**Dac diem**:
- Star rating dung icon sao lon (48px touch target)
- Toi da 3 cau hoi dinh luong + 1 cau mo
- Checkbox "Gui an danh" mac dinh bat
- Co the bo qua ma khong bat buoc
- Neu bo qua: Gui nhac qua push notification sau 2 gio

---

### 5.11 S13 — Patient Self Check-in

**Muc dich**: Benh nhan bao co mat va xac nhan danh tinh truoc buoi kham tu xa.

**Layout (Mobile)**:

```
+---------------------------+
| Check-in kham tu xa       |
+---------------------------+
|                           |
| Xin chao, Tran Thi Lan   |
|                           |
| Buoi kham cua ban:       |
| Ngay: 18/03/2026         |
| Gio: 14:00               |
| Bac si: BS. Nguyen V.M.  |
| Ly do: Tai kham DM2      |
|                           |
| ========================= |
|                           |
| Xac nhan danh tinh:      |
|                           |
| [Chup anh xac nhan]      |
| (so sanh voi anh ho so)  |
|                           |
| HOAC                      |
|                           |
| Ma OTP da gui den        |
| 0912***678:               |
| [ _ ] [ _ ] [ _ ] [ _ ]  |
|                           |
| [Gui lai ma OTP]          |
|                           |
| [   CHECK-IN   ]         |
|                           |
+---------------------------+
```

**Dac diem**:
- Hien thi tu 15 phut truoc gio kham
- Xac nhan danh tinh bang 1 trong 2 cach: Chup anh (face match) hoac OTP qua SMS
- Sau check-in thanh cong: Tu dong chuyen den Consent Form (S06) neu chua dong y, hoac Phong cho (S03) neu da dong y
- Danh dau no-show sau 15 phut khong check-in (BRL-11.003)
- Thong bao bac si khi benh nhan da check-in

---

## 6. Component Specifications

### 6.1 VideoPlayer Component

**Mo ta**: Component hien thi video stream tu WebRTC, ho tro local va remote video.

**Props**:
```typescript
interface VideoPlayerProps {
  stream: MediaStream | null;
  type: 'local' | 'remote';
  muted?: boolean;              // Mac dinh: true cho local (tranh echo)
  mirrored?: boolean;           // Mac dinh: true cho local camera
  aspectRatio?: '16:9' | '4:3'; // Mac dinh: '16:9'
  showOverlay?: boolean;        // Hien thi ten, connection quality
  overlayData?: {
    participantName: string;
    isMicMuted: boolean;
    connectionQuality: 'excellent' | 'good' | 'fair' | 'poor' | 'disconnected';
  };
  onDoubleClick?: () => void;   // Toggle fullscreen
  pip?: boolean;                // PiP mode
  pipPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  pipDraggable?: boolean;
}
```

**States**:
| State | Hien thi | Ghi chu |
|-------|----------|---------|
| Loading | Skeleton pulsing tren nen den | Khi dang ket noi stream |
| Active | Video stream | Trang thai binh thuong |
| Camera Off | Avatar hoac icon nguoi dung tren nen den + ten | Khi camera tat |
| Muted | Icon mic gach cheo o goc duoi trai | Chi remote video |
| Disconnected | Icon mat ket noi + "Dang ket noi lai..." | Mat ket noi |
| Error | Icon loi + thong bao loi | Camera bi chan, khong tim thay |
| Screen Share | Hien thi man hinh chia se thay vi camera | Khi co screen share |

**Responsive**:
- Desktop: Chieu cao tinh theo aspect ratio tu chieu rong container
- Tablet: Tuong tu desktop nhung video chiem toan bo chieu rong
- Mobile: Video remote chiem toan bo man hinh (tru controls), local la PiP nho

**Accessibility**:
- `aria-label`: "Video cua [ten nguoi tham gia]"
- Khi camera tat: Screen reader doc "Camera cua [ten] da tat"
- Keyboard: Tab de focus, Enter/Space de toggle controls

---

### 6.2 ChatPanel Component

**Mo ta**: Panel chat text giua bac si va benh nhan trong buoi kham tu xa.

**Props**:
```typescript
interface ChatPanelProps {
  sessionId: string;
  messages: ChatMessage[];
  currentUserId: string;
  currentUserRole: 'doctor' | 'patient';
  onSendMessage: (text: string) => void;
  onSendFile: (file: File) => void;
  onSendImage: (image: File) => void;
  isOpen: boolean;
  unreadCount: number;
  onToggle: () => void;
}

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'doctor' | 'patient';
  content: string;
  type: 'text' | 'image' | 'file';
  fileUrl?: string;
  fileName?: string;
  timestamp: Date;
  status: 'sending' | 'sent' | 'delivered' | 'read';
}
```

**Layout**:
```
+----------------------------+
| Chat  [X]                  |
+----------------------------+
|                            |
| [14:02] BS. Minh:          |
| Chao ba Lan, hom nay       |
| ba thay suc khoe the nao?  |
|                            |
|         [14:03] Tran T.L:  |
|         Da bac si, toi     |
|         thay met va kho    |
|         ngu                |
|                            |
| [14:05] BS. Minh:          |
| Ba gui cho toi ket qua     |
| do huyet ap hom qua nhe    |
|                            |
|         [14:06] [Hinh anh] |
|         ket-qua-HA.jpg     |
|                            |
+----------------------------+
| [+] [Nhap tin nhan...] [>] |
+----------------------------+
```

**States**:
| State | Hien thi |
|-------|----------|
| Collapsed | Badge so tin chua doc tren icon Chat trong controls |
| Expanded | Panel chat day du |
| Empty | "Chua co tin nhan nao" |
| Sending | Tin nhan hien thi voi opacity 0.6 + "Dang gui..." |
| Error | Tin nhan voi icon loi + "Thu lai" |

**Dac diem**:
- Tin nhan bac si: Bubble ben trai, nen primary-100
- Tin nhan benh nhan: Bubble ben phai, nen neutral-100
- Ho tro gui hinh anh (click de xem to, max 10MB)
- Ho tro gui file PDF (click de tai)
- Typing indicator: "BS. Minh dang go..." voi 3 cham nhap nhay
- Auto-scroll xuong khi co tin nhan moi
- Timestamp gom nhom theo phut (chi hien thi khi cach > 2 phut)

---

### 6.3 WaitingRoomQueue Component

**Mo ta**: Danh sach benh nhan dang cho trong hang doi kham tu xa.

**Props**:
```typescript
interface WaitingRoomQueueProps {
  queueItems: QueueItem[];
  onCallPatient: (patientId: string) => void;
  onViewRecord: (patientId: string) => void;
  onTransfer: (patientId: string, targetProviderId: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  currentSessionActive: boolean;
}

interface QueueItem {
  id: string;
  queueNumber: number;
  patient: {
    id: string;
    name: string;
    age: number;
    gender: 'M' | 'F';
    allergies: string[];
    chiefComplaint: string;
    appointmentType: 'scheduled' | 'walk-in';
    isFollowUp: boolean;
  };
  status: 'waiting' | 'called' | 'in_session' | 'no_show';
  priority: 'emergency' | 'high' | 'normal' | 'low';
  checkedInAt: Date;
  waitingMinutes: number;
  techCheckStatus: 'pass' | 'fail' | 'not_checked';
  estimatedWaitMinutes: number;
}
```

**Queue Item Card**:
```
+-------------------------------------------------------+
| [1] [!UU TIEN]  Nguyen Van A                    [...]|
|     62T, Nam     | THA, DM2 — Tai kham               |
|     [!] DI UNG: Penicillin                            |
|     Cho: 12 phut | Tech: [v]OK  | Uoc tinh: ~5 phut  |
|                                   [GOI BENH NHAN]     |
+-------------------------------------------------------+
```

**States cua moi queue item**:
| State | Hien thi |
|-------|----------|
| Waiting | Border trai xanh duong, nen trang |
| Called | Border trai xanh la nhap nhay, nen xanh nhat |
| In Session | Border trai tim, nen tim nhat, "Dang kham" badge |
| No Show | Border trai xam, nen xam, text gach ngang |
| Long Wait (> 15 phut) | Border trai cam, icon dong ho cam |
| Tech Issue | Icon canh bao vang ben canh "Tech" |

**Drag-drop**: Bac si co the keo card de doi thu tu. Khi keo: Card nang len (shadow-lg), vi tri moi hien thi placeholder.

---

### 6.4 ConnectionQualityBar Component

**Mo ta**: Hien thi chat luong ket noi mang realtime trong buoi kham.

**Props**:
```typescript
interface ConnectionQualityBarProps {
  quality: 'excellent' | 'good' | 'fair' | 'poor' | 'disconnected';
  stats?: {
    bandwidth: number;       // Mbps
    latency: number;         // ms
    packetLoss: number;      // %
    resolution: string;      // "1280x720"
    fps: number;
  };
  showDetails?: boolean;     // Hover/click de xem chi tiet
  position?: 'inline' | 'overlay';
  size?: 'sm' | 'md';
}
```

**Hien thi**:

| Quality | Icon | Text | Mau |
|---------|------|------|-----|
| Excellent | 4 vach day | "Tuyet voi" | --connection-excellent |
| Good | 3 vach day, 1 trong | "Tot" | --connection-good |
| Fair | 2 vach day, 2 trong | "Trung binh" | --connection-fair |
| Poor | 1 vach day, 3 trong | "Kem" | --connection-poor |
| Disconnected | 0 vach + icon X | "Mat ket noi" | --connection-disconnected |

**Tooltip chi tiet** (hover hoac tap):
```
+------------------------+
| Chat luong ket noi     |
| ---------------------- |
| Bang thong: 3.2 Mbps   |
| Do tre: 85ms           |
| Mat goi: 0.3%          |
| Do phan giai: 720p     |
| FPS: 30                |
+------------------------+
```

**Behavior**:
- Cap nhat moi 2 giay
- Chuyen doi muot (transition 500ms) khi quality thay doi
- Khi chuyen tu good -> poor: Hien thi toast canh bao
- Khi chuyen sang disconnected: Hien thi overlay reconnecting

---

### 6.5 ScreenShareControl Component

**Mo ta**: Dieu khien chia se man hinh trong buoi kham tu xa.

**Props**:
```typescript
interface ScreenShareControlProps {
  isSharing: boolean;
  onStartShare: (type: 'screen' | 'window' | 'tab') => void;
  onStopShare: () => void;
  canAnnotate: boolean;
  onToggleAnnotation: () => void;
  isAnnotating: boolean;
  annotationTools?: ('pen' | 'highlighter' | 'arrow' | 'text' | 'eraser')[];
  sharedBy?: {
    name: string;
    role: 'doctor' | 'patient';
  };
}
```

**States**:
| State | Hien thi |
|-------|----------|
| Not Sharing | Icon "chia se man hinh" binh thuong trong controls |
| Sharing Menu | Dropdown: "Toan bo man hinh" / "Cua so" / "Tab trinh duyet" |
| Active Sharing (local) | Icon xanh duong + "Dang chia se" + [Dung chia se] |
| Receiving Share | Man hinh chia se thay the video chinh + "BS. Minh dang chia se" |
| Annotating | Toolbar annotation hien thi: [Pen] [Highlight] [Arrow] [Text] [Eraser] [Xong] |

**Annotation toolbar** (chi bac si):
```
+---------------------------------------------------+
| [Pen] [Highlight] [Arrow] [Text] | Color: [R][B] | [Undo] [Clear] [Xong] |
+---------------------------------------------------+
```

---

### 6.6 ConsentDialog Component

**Mo ta**: Dialog thu dong y truoc buoi kham tu xa.

**Props**:
```typescript
interface ConsentDialogProps {
  sessionId: string;
  patientId: string;
  patientAge: number;
  consentTemplate: {
    id: string;
    title: string;
    sections: ConsentSection[];
    version: string;
  };
  onConsent: (consent: ConsentResponse) => void;
  onDecline: () => void;
}

interface ConsentSection {
  id: string;
  title: string;
  content: string;        // Rich text (HTML)
  requiresExplicitConsent?: boolean;  // Vi du: ghi hinh
  consentOptions?: {
    label: string;
    value: 'agree' | 'disagree';
  }[];
}

interface ConsentResponse {
  generalConsent: boolean;
  recordingConsent: boolean;
  dataProcessingConsent: boolean;
  guardianInfo?: {
    name: string;
    relationship: string;
    phone: string;
  };
  scrolledToEnd: boolean;
  timestamp: string;
}
```

**States**:
| State | Hien thi |
|-------|----------|
| Initial | Noi dung consent, nut "Dong y" disabled |
| Scrolled | Sau khi scroll het noi dung, checkbox "Da doc" enabled |
| Checkbox Ticked | Nut "Dong y" enabled |
| Minor Patient | Hien thi them form thong tin phu huynh |
| Submitting | Loading spinner tren nut "Dong y" |
| Submitted | Redirect sang Tech Check hoac Waiting Room |
| Declined | Dialog xac nhan huy buoi kham |

---

### 6.7 CallTimer Component

**Mo ta**: Hien thi thoi luong buoi kham va canh bao khi sap het thoi gian.

**Props**:
```typescript
interface CallTimerProps {
  startTime: Date;
  maxDurationSeconds: number;  // Mac dinh: 1800 (30 phut)
  warningThresholdSeconds: number; // Mac dinh: 300 (5 phut)
  criticalThresholdSeconds: number; // Mac dinh: 60 (1 phut)
  onTimeUp: () => void;
  onWarning: () => void;
}
```

**Hien thi**:
- Binh thuong: `00:12:34` — mau trang (--timer-color)
- Canh bao (< 5 phut con lai): `00:25:34` — mau vang (--timer-warning) + icon dong ho
- Nguy cap (< 1 phut con lai): `00:29:34` — mau do (--timer-critical) + nhap nhay
- Het thoi gian: Dialog xac nhan: "Buoi kham da het thoi gian. Ban muon gia han them 10 phut hay ket thuc?"

---

### 6.8 RecordingIndicator Component

**Mo ta**: Hien thi trang thai ghi hinh trong buoi kham.

**Props**:
```typescript
interface RecordingIndicatorProps {
  isRecording: boolean;
  hasConsent: boolean;       // Ca 2 ben da dong y
  recordingDuration: number; // Giay
}
```

**Hien thi**:
- Khong ghi hinh: An
- Dang ghi hinh: Cham do nhap nhay (pulse animation 1.5s) + "REC" + thoi luong "05:23"
- Hien thi cho CA HAI BEN (bac si va benh nhan) de dam bao minh bach (patient safety)

---

## 7. Interaction Patterns

### 7.1 Teleconsult Workflow tong the (End-to-End)

```
BUOC 1: DAT LICH
Benh nhan/Dieu phoi -> Chon "Kham tu xa" -> Chon bac si -> Chon slot
-> Xac nhan -> Nhan SMS/email voi link phong kham ao

BUOC 2: NHAC HEN (Tu dong)
He thong gui thong bao: T-24h -> T-1h -> T-15m
Kenh: Push notification + SMS + Email (theo cau hinh benh nhan)

BUOC 3: KIEM TRA KY THUAT (T-15m den T-0)
Benh nhan click link -> Trang kiem tra thiet bi (S07)
-> Camera OK? Mic OK? Mang OK? -> Ket qua tong hop

BUOC 4: DONG Y (Consent)
Hien thi consent form (S06) -> Doc noi dung -> Tick checkbox
-> Dong y (hoac tu choi -> huy buoi kham)
Ghi hinh consent: Rieng biet, khong bat buoc

BUOC 5: CHECK-IN
Xac nhan danh tinh (anh / OTP) -> Check-in thanh cong
-> Vao phong cho ao (S03)
-> Bac si nhan thong bao benh nhan da check-in

BUOC 6: CHO TRONG HANG DOI
Benh nhan thay vi tri va thoi gian cho (S03)
Bac si thay hang doi (S02) -> Chon benh nhan -> "Goi benh nhan"
Benh nhan nhan thong bao -> Click "Vao phong kham"

BUOC 7: BUOI KHAM (Video/Audio)
Video Workspace (S04 — bac si, S05 — benh nhan)
Bac si xem benh an, ghi chu, ke don, chia se man hinh
Chat song song voi video

BUOC 8: KE DON (Neu can)
Tab "Ke don" trong sidebar (S04)
Tim thuoc -> Nhap lieu -> Kiem tra tuong tac
Canh bao thuoc kiem soat qua telemedicine -> CHAN
Ky so don thuoc -> Gui cho benh nhan

BUOC 9: KET THUC
Bac si click "Ket thuc buoi kham" -> Confirm dialog
-> Chuyen sang Post-consultation Summary (S09)
-> Review ghi chu + Ky so don thuoc + Hen tai kham

BUOC 10: SAU KHAM
Benh nhan nhan: Don thuoc dien tu + Tom tat buoi kham + Khao sat (S11)
He thong: Tao hoa don + Event billing + Luu audit trail
Bac si: Hen tai kham tu xa neu can
```

### 7.2 Xu ly mat ket noi (Connection Failure Recovery)

**Nguyen tac**: Khong de mat du lieu lam sang khi mat ket noi. Auto-reconnect transparent. Fallback graceful.

```
MAT KET NOI PHAT HIEN
|
v
[Overlay: "Dang ket noi lai..." + spinner + countdown 30s]
[Ghi chu lam sang van duoc luu local (localStorage)]
|
+--- Ket noi lai THANH CONG (< 30s)
|    |
|    v
|    [Toast: "Da ket noi lai"]
|    [Tiep tuc buoi kham binh thuong]
|    [Sync lai chat messages neu co]
|
+--- Ket noi lai THAT BAI (> 30s)
     |
     v
     [Kiem tra bandwidth]
     |
     +--- Bandwidth >= 0.3 Mbps
     |    |
     |    v
     |    [Tu dong chuyen sang AUDIO-ONLY]
     |    [Toast: "Chuyen sang audio do duong truyen yeu"]
     |    [Hien thi avatar thay vi video]
     |
     +--- Bandwidth < 0.3 Mbps
          |
          v
          [Man hinh: "Khong the ket noi"]
          [3 lua chon:]
          [1. Thu ket noi lai]
          [2. Dat lich kham moi]
          [3. Goi hotline ho tro: 1900-xxx]
          |
          v
          [Ghi nhan TECHNICAL_FAILURE trong session]
          [Ghi chu lam sang da luu -> khong mat]
          [Neu buoi kham < 5 phut -> Hoan tien tu dong]
```

**Du lieu duoc bao ve khi mat ket noi**:
- Ghi chu SOAP Note: Auto-save vao localStorage moi 10 giay + server moi 30 giay
- Chat messages: Queue local, gui lai khi ket noi lai
- Don thuoc dang soan: Luu draft local
- Sinh hieu da nhap: Da luu server truoc do

### 7.3 Escalation: Chuyen sang kham truc tiep

```
TRIGGER: Bac si nhan thay can kham truc tiep (vi du: can kham bung)
|
v
Bac si click "Chuyen kham truc tiep" trong controls hoac Summary
|
v
[Dialog xac nhan:]
"Ban muon chuyen benh nhan sang kham truc tiep?"
Ly do: [Dropdown: Can kham the chat / Tinh trang nguy cap / Chat luong ket noi kem / Khac]
Ghi chu: [________________]
[Xac nhan chuyen]  [Huy]
|
v
[He thong tu dong:]
1. Ket thuc buoi kham tu xa (trang thai: ESCALATED)
2. Tao appointment kham truc tiep (lien ket voi encounter tu xa)
3. Chuyen toan bo ghi chu + don thuoc sang encounter moi
4. Thong bao benh nhan: "Bac si yeu cau ban den kham truc tiep"
5. Gui thong tin: Dia chi BV, phong kham, gio kham
6. Xu ly billing: Chi tinh phi phan tu xa da thuc hien (hoac hoan toan bo tuy cau hinh)
```

### 7.4 Multi-provider Consultation (Hoi chan) Workflow

```
BUOC 1: Bac si chinh tao yeu cau hoi chan
- Chon benh nhan + ly do hoi chan
- Tim va moi bac si chuyen khoa (toi da 5 nguoi — BRL-11.007)
- Dat lich hoi chan

BUOC 2: Bac si duoc moi nhan thong bao
- Xem thong tin benh nhan va ly do
- Xac nhan / Tu choi tham gia

BUOC 3: Buoi hoi chan
- Bac si chinh la host (quyen dieu khien)
- Layout video: Gallery view (tat ca cung hien thi, max 2x4 grid)
- Moi bac si co sidebar rieng de xem benh an va ghi chu
- Chia se man hinh: Nhieu nguoi co the chia se luon phien
- Chat chung cho tat ca nguoi tham gia

BUOC 4: Ket luan
- Bac si chinh tong hop y kien
- Moi bac si ghi y kien vao bien ban hoi chan
- Moi bac si ky so xac nhan
- Bien ban luu vao encounter
```

---

## 8. Real-time Features

### 8.1 WebRTC Video/Audio

**Kien truc**:
```
Benh nhan (Browser)                    Bac si (Browser)
     |                                       |
     |------- WebRTC Peer Connection --------|
     |        (SRTP encrypted media)         |
     |                                       |
     +--- Signaling Server (WebSocket) ------+
     |        (DTLS encrypted)               |
     |                                       |
     +--- STUN Server -----------------------+
     |    (NAT discovery)                    |
     |                                       |
     +--- TURN Server (fallback) -----------+
          (Relay khi P2P that bai)
          (Self-hosted tai VN — ND 53/2022)
```

**UI Considerations**:
- Hien thi trang thai ket noi: Connecting -> Connected -> Disconnected
- Adaptive bitrate: Khong hien thi thay doi cho user, chi cap nhat ConnectionQualityBar
- Ice candidate gathering: Hien thi "Dang thiet lap ket noi..." voi progress
- Camera/Mic permissions: Dialog huong dan cach cap quyen neu bi tu choi

### 8.2 Chat (WebSocket)

**Kien truc**: WebSocket connection rieng biet voi video (khong dung data channel cua WebRTC de dam bao chat van hoat dong khi video gap van de).

**UI Behavior**:
- Tin nhan gui di: Hien thi ngay voi status "Dang gui" -> "Da gui" -> "Da nhan"
- Tin nhan nhan: Hien thi ngay + scroll xuong + sound notification (neu tab khong active)
- Typing indicator: "Dang go..." hien thi sau 500ms tu khi bat dau go, an sau 2s idle
- Offline queue: Tin nhan gui khi offline duoc luu va gui lai khi ket noi lai
- File upload: Progress bar trong chat, max 10MB, chi cho phep image va PDF

### 8.3 Screen Sharing

**UI Behavior**:
- Khi bat dau share: Browser dialog chon man hinh/cua so/tab -> Man hinh chia se thay the video chinh
- Remote video chuyen thanh PiP nho
- Khi share + annotation: Toolbar annotation hien thi phia tren man hinh chia se
- Tat share: Tro ve layout video binh thuong voi transition muot (300ms)
- Multi-share (hoi chan): Chi 1 nguoi share tai 1 thoi diem, phai dung share truoc khi nguoi khac bat dau

### 8.4 Connection Quality Monitoring

**Do luong realtime** (moi 2 giay):
- RTCPeerConnection.getStats() -> Extract: bytesReceived, packetsLost, currentRoundTripTime
- Tinh toan: bandwidth, latency, packet loss percentage
- Map sang quality level: excellent / good / fair / poor / disconnected

**Auto-actions**:
| Dieu kien | Hanh dong tu dong | Thong bao user |
|-----------|-------------------|----------------|
| Bandwidth < 1 Mbps trong 10s | Giam resolution ve 480p | Khong (transparent) |
| Bandwidth < 0.5 Mbps trong 10s | Tat video remote, giu audio | Toast: "Video tam tat do mang yeu" |
| Bandwidth < 0.3 Mbps trong 15s | Chuyen audio-only | Toast: "Chuyen sang audio" |
| Packet loss > 10% trong 5s | Request keyframe | Khong |
| Latency > 500ms | Hien thi canh bao | ConnectionQualityBar chuyen "Kem" |
| Mat ket noi hoan toan | Bat dau reconnect flow | Overlay "Dang ket noi lai..." |

---

## 9. Patient Safety

### 9.1 Identity Verification

**Truoc moi buoi kham**, benh nhan PHAI duoc xac nhan danh tinh:

1. **Face match** (uu tien): Chup anh realtime so sanh voi anh trong ho so benh an
   - Dung ML model don gian, nguong confidence >= 85%
   - Neu khong match: Cho phep thu lai 3 lan, sau do chuyen sang OTP
   - Huong dan: "Hay nhin thang vao camera, dam bao du anh sang"

2. **OTP** (fallback): Gui ma 4 so qua SMS den so dien thoai dang ky
   - Thoi han: 5 phut
   - Toi da 3 lan gui lai
   - Sau 3 lan that bai: Khoa va yeu cau lien he ho tro

3. **Doctor confirmation**: Bac si xac nhan "Dung benh nhan" khi bat dau buoi kham
   - Hien thi anh ho so benh nhan o goc sidebar de bac si doi chieu

**UI**:
- Buoc xac nhan danh tinh nam trong flow check-in (S13)
- Khong cho phep vao phong kham neu chua xac nhan danh tinh
- Ghi nhan phuong thuc xac nhan trong encounter metadata

### 9.2 Consent Recording

**Bat buoc cho MOI buoi kham** (BRL-11.001):

- Consent tong quat kham tu xa: Bat buoc
- Consent ghi hinh: Tuy chon, mac dinh "Khong dong y"
- Consent xu ly du lieu: Bat buoc (theo ND 13/2023)

**Ghi hinh consent rieng biet** (BRL-11.006):
- Chi ghi hinh khi CA HAI BEN dong y (double consent)
- Bac si chon "Bat ghi hinh" -> He thong hoi benh nhan: "Bac si yeu cau ghi hinh buoi kham. Ban co dong y?" -> [Dong y] / [Tu choi]
- Neu 1 ben tu choi -> Khong ghi hinh, thong bao ben kia
- Recording indicator hien thi CHO CA HAI BEN khi dang ghi

**Luu tru consent**: Immutable record voi timestamp, IP, device info. Khong the sua/xoa.

### 9.3 Emergency Escalation

Khi phat hien tinh trang nguy cap trong buoi kham tu xa:

```
TRIGGER: Bac si nhan thay dau hieu nguy cap
(vi du: benh nhan ngat, kho tho cap, dau nguc du doi)
|
v
Bac si click [CAP CUU] (nut do, luon hien thi trong controls)
|
v
[Dialog:]
"XAC NHAN TINH HUONG CAP CUU"
"Dieu nay se:"
"1. Ghi nhan tinh trang cap cuu vao ho so"
"2. Thong bao tat cap cho tat ca dieu phoi vien"
"3. Hien thi huong dan so cuu cho benh nhan/nguoi nha"
"4. Tu dong goi 115 (cau hinh duoc)"
[XAC NHAN CAP CUU]  [HUY]
|
v
[He thong thuc hien:]
1. Alert do tren dashboard dieu phoi vien
2. Push notification cho quan ly ca truc
3. Hien thi tren man hinh benh nhan:
   - "Bac si da ghi nhan tinh trang cap cuu"
   - "Vui long goi 115 ngay neu ban can cap cuu"
   - So hotline 115 (nhan de goi)
   - Huong dan so cuu co ban (CPR, tu the an toan)
4. Ghi nhan trong encounter: emergency escalation event
5. Buoi kham van tiep tuc (bac si huong dan qua video cho den khi co ho tro)
```

**Nut Cap cuu**:
- Luon hien thi trong call controls (icon SOS, mau do)
- Khong bi an boi bat ky overlay nao
- Yeu cau 1 buoc xac nhan de tranh bam nham (nhung chi 1 buoc, khong nhieu hon)

### 9.4 Thuoc kiem soat qua Telemedicine

**Quy tac** (BRL-11.004):
- Thuoc gay nghien nhom I, II: **TUYỆT DOI KHONG** ke qua telemedicine
- Thuoc huong than: Chi ke khi benh nhan da co encounter truc tiep truoc do tai co so

**UI Implementation**:
- Khi bac si tim thuoc trong tab Ke don:
  - Thuoc nhom I, II: Hien thi KET QUA TIM nhung KHONG cho phep them vao don, kem thong bao do: "Thuoc [ten] thuoc nhom kiem soat [nhom]. Khong duoc ke qua kham tu xa theo quy dinh."
  - Thuoc huong than: Kiem tra co encounter truc tiep truoc do khong. Neu khong: Chan + thong bao. Neu co: Cho phep nhung hien thi canh bao vang.

### 9.5 Clinical Alert Hierarchy trong Telemedicine

| Muc do | Trigger | Hien thi | Hanh dong bat buoc |
|--------|---------|----------|-------------------|
| **CRITICAL** | Di ung thuoc, sinh hieu nguy hiem, thuoc kiem soat | Full-screen overlay do, am bao | Acknowledge bat buoc, khong the bo qua |
| **URGENT** | Tuong tac thuoc nghiem trong, benh nhan nghi cap cuu | Banner do tren sidebar + am bao nhe | Acknowledge hoac Override (voi ly do) |
| **WARNING** | Tuong tac thuoc nhe, sinh hieu bat thuong (khong nguy hiem) | Banner vang tren sidebar | Co the dismiss nhung ghi log |
| **INFO** | Nhac thoi gian, ket noi thay doi, tin nhan moi | Toast notification | Tu dong an sau 5 giay |

---

## 10. Responsive Design

### 10.1 Desktop (>= 1280px) — Bac si & Dieu phoi vien

**Uu tien cho**: Productivity va thong tin toan dien.

| Man hinh | Layout | Dac diem |
|----------|--------|----------|
| S01 Schedule | Timeline + sidebar | Full timeline view, hover cards |
| S02 Waiting Room (Doctor) | Statistics + queue list + upcoming | Tat ca tren 1 man hinh |
| S04 Video Workspace | Video (60%) + Clinical Sidebar (40%) | Split-screen, 5 tabs sidebar |
| S09 Summary | Single column, sections | Review toan bo tren 1 trang |
| S10 Queue (Coordinator) | Multi-column, grouped by doctor | Drag-drop giua cac hang doi |

**Keyboard shortcuts**: Day du cho power users (Alt+1-5, Alt+M, Alt+V, etc.)

### 10.2 Tablet (768px — 1279px) — Bac si Rounding

**Uu tien cho**: Touch interaction, single-task focus.

| Man hinh | Thay doi so voi Desktop |
|----------|------------------------|
| S01 Schedule | List view thay vi timeline |
| S02 Waiting Room | Single column, cards lon hon |
| S04 Video Workspace | Video full-width + sidebar la drawer (slide-in tu phai, toggle bang swipe hoac nut) |
| S10 Queue | Single doctor view, swipe de chuyen bac si |

**Touch targets**: Toi thieu 44px cho tat ca interactive elements.

### 10.3 Mobile (< 768px) — Benh nhan

**Uu tien cho**: Don gian, de hieu, it thao tac.

| Man hinh | Layout | Dac diem |
|----------|--------|----------|
| S03 Waiting Room (Patient) | Full screen, centered content | Chi hien thi: vi tri, thoi gian cho, nut vao phong kham |
| S05 Video Call (Patient) | Video full-screen + bottom sheet | 4 nut controls, bottom sheet cho chat |
| S06 Consent | Scrollable single column | Font 16px+, checkbox lon |
| S07 Tech Check | Wizard 4 buoc | 1 buoc/trang, nut lon "Tiep tuc" |
| S11 Survey | Single column | Star rating touch-friendly (48px) |
| S13 Check-in | Single column, centered | Face capture hoac OTP input |

**Font size minimum**: 16px cho body text, 14px cho labels.
**Touch targets**: 48px minimum (ho tro nguoi lon tuoi, nhan vien deo gang tay).

### 10.4 Breakpoint Summary

```css
/* Mobile first */
@media (min-width: 375px) { /* Small mobile */ }
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1280px) { /* Desktop */ }
@media (min-width: 1536px) { /* Large desktop */ }

/* Dark mode cho ca 3 kích thuoc */
@media (prefers-color-scheme: dark) { /* Auto dark mode */ }
[data-theme="dark"] { /* Manual toggle */ }
```

---

## 11. Accessibility & Vietnamese Localization

### 11.1 WCAG 2.2 AA Compliance

#### Perceivable

| Tieu chi | Yeu cau | Ap dung trong Telemedicine |
|----------|---------|---------------------------|
| 1.1.1 Non-text Content | Alt text cho tat ca hinh anh | Avatar benh nhan, icon thiet bi, icon trang thai |
| 1.2.1 Audio-only/Video-only | Transcript hoac mo ta | Ghi hinh buoi kham can transcript (post-MVP) |
| 1.3.1 Info and Relationships | Semantic HTML | Tab navigation dung role="tablist", queue dung role="list" |
| 1.3.3 Sensory Characteristics | Khong chi dung mau de truyen dat thong tin | Connection quality: mau + icon + text. Alert: mau + icon + text |
| 1.4.3 Contrast | 4.5:1 cho text, 3:1 cho UI components | Kiem tra tat ca token mau da dinh nghia |
| 1.4.4 Resize Text | Ho tro zoom 200% | Layout responsive, khong bi cat noi dung |
| 1.4.10 Reflow | 320px min width khong bi horizontal scroll | Da test tren mobile 375px |

#### Operable

| Tieu chi | Yeu cau | Ap dung |
|----------|---------|---------|
| 2.1.1 Keyboard | Tat ca chuc nang truy cap bang keyboard | Tab order: video controls -> sidebar tabs -> content. Focus visible |
| 2.1.2 No Keyboard Trap | Khong bi ket trong component | Dialog consent co nut close, sidebar co nut dong |
| 2.2.1 Timing | Canh bao truoc khi het thoi gian | Timer canh bao 5 phut + 1 phut truoc. Co the gia han |
| 2.3.1 Three Flashes | Khong nhap nhay > 3 lan/giay | Recording indicator: pulse 1.5s cycle (< 3/s). Reconnecting: spin, khong flash |
| 2.4.3 Focus Order | Thu tu tab logic | Controls trai -> phai, sidebar tren -> duoi |
| 2.5.5 Target Size | >= 44x44px | Tat ca buttons, links, interactive elements |

#### Understandable

| Tieu chi | Yeu cau | Ap dung |
|----------|---------|---------|
| 3.1.1 Language of Page | Khai bao lang | `<html lang="vi">` hoac `<html lang="en">` |
| 3.2.2 On Input | Khong thay doi context bat ngo | Chon tab khong navigate away, toggle mic khong close panel |
| 3.3.1 Error Identification | Mo ta loi ro rang | "Camera khong tim thay. Vui long kiem tra ket noi camera va thu lai." |
| 3.3.2 Labels | Tat ca input co label | Form consent, form ghi chu, form ke don |

#### Robust

| Tieu chi | Yeu cau | Ap dung |
|----------|---------|---------|
| 4.1.2 Name, Role, Value | ARIA attributes day du | `role="timer"` cho CallTimer, `aria-live="polite"` cho connection quality, `aria-live="assertive"` cho alerts |

### 11.2 Screen Reader Support

**ARIA Live Regions**:
```html
<!-- Connection quality thay doi -->
<div aria-live="polite" aria-atomic="true">
  Chat luong ket noi: Tot
</div>

<!-- Alert lam sang -->
<div role="alert" aria-live="assertive">
  CANH BAO: Di ung Penicillin. Khong ke thuoc nhom Penicillin.
</div>

<!-- Timer -->
<div role="timer" aria-label="Thoi luong buoi kham: 12 phut 34 giay">
  00:12:34
</div>

<!-- Queue position -->
<div aria-live="polite">
  Vi tri hang doi cua ban: so 2. Thoi gian cho uoc tinh: 8 phut.
</div>

<!-- Recording status -->
<div aria-live="polite">
  Buoi kham dang duoc ghi hinh.
</div>
```

**Focus Management**:
- Khi mo sidebar tab: Focus chuyen vao tab content
- Khi nhan thong bao den luot: Focus chuyen vao nut "Vao phong kham"
- Khi hien thi alert: Focus chuyen vao alert, trap focus cho den khi acknowledge
- Khi ket thuc cuoc goi: Focus chuyen vao tieu de Summary

### 11.3 Vietnamese Localization

**Nguyen tac ngon ngu**:
- Dung tu ngu don gian, tranh thuat ngu ky thuat khi co the
- Uu tien tu Viet thuan tuy, ghi chu tu chuyen mon khi can thiet
- Font Inter ho tro day du dau tieng Viet (a, a, a, e, e, o, o, u)

**Terminology Map (Vi-En)**:

| Tieng Viet (hien thi) | Tieng Anh (code/key) |
|------------------------|---------------------|
| Kham tu xa | Telemedicine / Teleconsultation |
| Phong cho ao | Virtual Waiting Room |
| Hang doi | Queue |
| Buoi kham | Session / Consultation |
| Chia se man hinh | Screen Sharing |
| Ghi hinh | Recording |
| Dong y dieu khoan | Consent |
| Kiem tra thiet bi | Technical Readiness Check |
| Chat luong ket noi | Connection Quality |
| Ke don tu xa | Remote Prescribing / E-Prescription |
| Sinh hieu | Vital Signs |
| Tai kham | Follow-up |
| Hoi chan | Multi-provider Consultation |
| Khao sat hai long | Satisfaction Survey |
| Cap cuu | Emergency |
| Mat ket noi | Disconnected |
| Dang ket noi lai | Reconnecting |

**Thong bao mau**:

| Context | Vi | En |
|---------|----|----|
| Cho trong hang doi | "Ban dang o vi tri so 2. Thoi gian cho uoc tinh khoang 8 phut." | "You are #2 in queue. Estimated wait time: ~8 minutes." |
| Den luot kham | "Da den luot cua ban! Vui long vao phong kham." | "It's your turn! Please enter the consultation room." |
| Mat ket noi | "Mat ket noi. Dang thu ket noi lai..." | "Connection lost. Reconnecting..." |
| Ket noi lai thanh cong | "Da ket noi lai thanh cong." | "Reconnected successfully." |
| Canh bao thoi gian | "Con 5 phut cho buoi kham. Ban muon gia han?" | "5 minutes remaining. Would you like to extend?" |
| Chuyen audio | "Duong truyen yeu. Da chuyen sang che do am thanh." | "Low bandwidth. Switched to audio only." |
| Don thuoc gui | "Don thuoc da duoc gui. Ban co the xem tren ung dung." | "Prescription sent. You can view it in the app." |
| Thuoc bi chan | "Thuoc [ten] khong duoc ke qua kham tu xa theo quy dinh." | "Medication [name] cannot be prescribed via telemedicine per regulations." |

**Date/Time format**:
- Ngay: `dd/MM/yyyy` (18/03/2026) — KHONG dung MM/dd/yyyy de tranh nham lan
- Gio: `HH:mm` 24h format (14:00) — pho bien hon o Viet Nam
- Thoi luong: `X phut Y giay` hoac `HH:MM:SS`

**Number format**:
- Dung dau cham lam phan cach hang nghin: 1.500.000 VND
- Dung dau phay lam dau thap phan: 3,5 Mbps

---

## 12. Design Tokens Summary

### 12.1 Tokens moi cho Module 11

```css
:root {
  /* === CALL STATUS === */
  --call-connecting: #3B82F6;
  --call-active: #16A34A;
  --call-on-hold: #CA8A04;
  --call-ended: #6B7280;
  --call-failed: #DC2626;
  --call-recording: #EF4444;

  /* === CONNECTION QUALITY === */
  --connection-excellent: #16A34A;
  --connection-good: #65A30D;
  --connection-fair: #CA8A04;
  --connection-poor: #EA580C;
  --connection-disconnected: #DC2626;

  /* === QUEUE STATUS === */
  --queue-waiting: #3B82F6;
  --queue-called: #16A34A;
  --queue-in-session: #7C3AED;
  --queue-no-show: #6B7280;
  --queue-priority-high: #DC2626;

  /* === VIDEO LAYOUT === */
  --video-bg: #0F172A;
  --video-overlay-bg: rgba(0, 0, 0, 0.6);
  --video-border-radius: 12px;
  --pip-width: 240px;
  --pip-height: 135px;
  --controls-height: 64px;
  --controls-bg: rgba(15, 23, 42, 0.85);
  --control-btn-size: 48px;
  --control-btn-danger: #DC2626;

  /* === TIMER === */
  --timer-font: 'JetBrains Mono', monospace;
  --timer-color: #FFFFFF;
  --timer-warning: #CA8A04;
  --timer-critical: #DC2626;

  /* === CHAT === */
  --chat-panel-width: 320px;
  --chat-bubble-doctor: var(--color-primary-100);
  --chat-bubble-patient: var(--color-neutral-100);
  --chat-bubble-radius: 12px;

  /* === WORKSPACE === */
  --workspace-sidebar-width: 400px;
  --workspace-sidebar-min: 320px;
  --workspace-sidebar-max: 560px;
}
```

---

## 13. Usability Testing Plan

### 13.1 Test Scenarios

| # | Scenario | Persona | Thoi gian | Thanh cong |
|---|----------|---------|-----------|------------|
| UT-01 | Bac si bat dau buoi kham tu hang doi | Bac si | <= 30 giay | Click "Goi benh nhan" -> Video connected |
| UT-02 | Bac si ke don trong buoi kham tu xa | Bac si | <= 60 giay | Tim thuoc, nhap lieu, ky so |
| UT-03 | Bac si ghi SOAP Note dong thoi voi video | Bac si | <= 3 phut | Ghi chu day du 4 phan SOAP |
| UT-04 | Benh nhan check-in va vao phong cho | Benh nhan (lon tuoi) | <= 2 phut | Xac nhan danh tinh + vao phong cho |
| UT-05 | Benh nhan tham gia video call | Benh nhan (lon tuoi) | <= 1 phut | Thay bac si, nghe ro, noi duoc |
| UT-06 | Benh nhan doc va dong y consent | Benh nhan (lon tuoi) | <= 3 phut | Doc het, dong y, hieu noi dung |
| UT-07 | Benh nhan kiem tra thiet bi | Benh nhan (lon tuoi) | <= 2 phut | Hoan thanh 4 buoc kiem tra |
| UT-08 | Dieu phoi quan ly hang doi 3+ bac si | Dieu phoi vien | <= 1 phut | Tim benh nhan, chuyen hang doi |
| UT-09 | Xu ly mat ket noi va reconnect | Bac si + Benh nhan | N/A | Ca 2 hieu tinh huong, tiep tuc kham |
| UT-10 | Bac si escalation sang kham truc tiep | Bac si | <= 30 giay | Chuyen thanh cong, ghi chu khong mat |

### 13.2 Success Metrics

| Metric | Muc tieu | Cong cu do |
|--------|----------|-----------|
| SUS Score | >= 75 (Above Average) | SUS questionnaire |
| Task completion rate | >= 95% cho bac si, >= 85% cho benh nhan lon tuoi | Observation |
| Time to start consultation (bac si) | <= 30 giay tu khi click "Goi benh nhan" | Timer |
| Time to join call (benh nhan) | <= 60 giay tu khi nhan thong bao den luot | Timer |
| E-prescription time | <= 60 giay | Timer |
| SOAP Note completion time | <= 3 phut | Timer |
| Error rate (medication ordering) | < 2% | Error log |
| Alert fatigue (override rate) | < 30% | Analytics |
| Consent comprehension | >= 80% hieu noi dung chinh | Interview |
| Connection issue recovery | >= 90% tu phuc hoi | System log |
| Benh nhan lon tuoi hoan thanh check-in | >= 85% khong can ho tro | Observation |
| WCAG AA compliance | 100% | axe / Lighthouse |

### 13.3 Test Environment

- **Bac si**: Desktop 1440px, Chrome, mang 10 Mbps
- **Benh nhan (toi uu)**: Smartphone Android, Chrome, WiFi 5 Mbps
- **Benh nhan (xau)**: Smartphone Android cu, Chrome, 4G 1.5 Mbps
- **Dieu phoi**: Desktop 1280px, Chrome, mang 10 Mbps
- **Test mat ket noi**: Throttle network xuong 0.3 Mbps va 0 Mbps

### 13.4 Recruitment

- 3 bac si (1 tre < 35, 1 trung nien 35-50, 1 lon tuoi > 50)
- 5 benh nhan (2 tre quen cong nghe, 2 trung nien, 1 lon tuoi > 60)
- 2 dieu phoi vien
- 1 quan ly chat luong

---

## 14. Handoff Notes

### 14.1 Cho Frontend Team

- Tech stack: Next.js 14 App Router + shadcn/ui + Tailwind CSS
- WebRTC: Su dung thu vien (Twilio Video SDK hoac Jitsi Meet API hoac tu build tren simple-peer)
- WebSocket: Cho chat realtime va signaling
- State management: Zustand cho call state (mic, camera, share, recording) + TanStack Query cho data fetching (benh an, ghi chu)
- Video layout: CSS Grid cho desktop split-screen, Flexbox cho mobile
- PiP: CSS position absolute + drag library (react-draggable)
- Auto-save ghi chu: debounce 30 giay, luu vao server + localStorage backup
- Responsive: mobile-first, breakpoints tai 768px va 1280px
- i18n: next-intl voi 2 locales (vi, en)

### 14.2 Cho QA Team

- Accessibility test: Chay axe-core tren tat ca 13 man hinh MVP
- Screen reader test: NVDA (Windows) + VoiceOver (macOS/iOS) + TalkBack (Android)
- Keyboard navigation: Tab order, focus visible, no trap
- Color contrast: Kiem tra tat ca token mau voi WCAG AA checker
- Responsive test: iPhone SE (375px), iPad (768px), Desktop (1280px, 1440px)
- Network conditions: Test voi throttle 4G, 3G, offline
- Concurrent calls: Load test 100 cuoc goi dong thoi/tenant

### 14.3 Cho Backend Team

- WebRTC signaling server: WebSocket endpoint cho SDP exchange va ICE candidates
- TURN server: Coturn self-hosted tai VN, endpoint `/turn/credentials` de cap TURN credentials tam thoi
- Recording: Server-side recording qua media server (Janus/Kurento) hoac client-side recording (MediaRecorder API) + upload
- Chat: WebSocket endpoint `/ws/chat/:sessionId` + REST API cho history
- Connection quality: Client gui stats moi 10 giay qua WebSocket, server luu vao session metadata
- Consent storage: Immutable table, khong co UPDATE/DELETE endpoint
- Notification: Kafka events -> Notification Service -> Push/SMS/Email

---

## 15. Phu luc

### 15.1 References

- WebRTC API: https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API
- Twilio Video: https://www.twilio.com/docs/video
- Jitsi Meet: https://jitsi.github.io/handbook/
- WCAG 2.2: https://www.w3.org/WAI/standards-guidelines/wcag/
- Nielsen Norman Group — Telemedicine UX: https://www.nngroup.com/articles/telemedicine-ux/
- Thong tu 49/2017/TT-BYT: Quy dinh hoat dong y te tu xa

### 15.2 Danh sach Components can phat trien

| # | Component | Do phuc tap | Uu tien |
|---|-----------|-------------|---------|
| C01 | VideoPlayer | Cao | P0 |
| C02 | ChatPanel | Trung binh | P0 |
| C03 | WaitingRoomQueue | Trung binh | P0 |
| C04 | ConnectionQualityBar | Thap | P0 |
| C05 | ScreenShareControl | Cao | P0 |
| C06 | ConsentDialog | Trung binh | P0 |
| C07 | CallTimer | Thap | P0 |
| C08 | RecordingIndicator | Thap | P1 |
| C09 | CallControls (bar) | Trung binh | P0 |
| C10 | PatientBanner (telemedicine variant) | Thap | P0 |
| C11 | TechCheckWizard | Trung binh | P0 |
| C12 | SOAPNoteForm (telemedicine template) | Trung binh | P0 |
| C13 | PrescriptionPanel (telemedicine variant) | Cao | P0 |
| C14 | VitalSignsPanel | Trung binh | P1 |
| C15 | SurveyForm | Thap | P1 |
| C16 | QueueItemCard | Thap | P0 |
| C17 | AnnotationToolbar | Cao | P1 |
| C18 | EmergencyButton | Thap | P0 |

### 15.3 Feature-to-Screen Mapping

| Feature (BA) | Man hinh lien quan |
|-------------|-------------------|
| F1: Video Consultation | S04, S05 |
| F2: Audio Consultation | S04, S05 (audio mode) |
| F3: Scheduling | S01 |
| F4: Virtual Waiting Room | S02, S03 |
| F5: Screen Sharing | S04 (ScreenShareControl) |
| F6: Consent | S06 |
| F7: Remote Prescribing | S04 (Tab Ke don), S08 |
| F8: Remote Vital Signs | S04 (Tab Sinh hieu), S15 |
| F9: Wearable Integration | S16 |
| F10: Session Recording | S04 (RecordingIndicator), S18 |
| F11: Telemedicine Notes | S04 (Tab Ghi chu) |
| F12: Follow-up Scheduling | S09 |
| F13: Billing | S19 |
| F14: Analytics | S17 |
| F15: Multi-provider | S14 |
| F16: Queue Management | S10 |
| F17: Notifications | (Cross-cutting, khong co man hinh rieng) |
| F18: Check-in | S13 |
| F19: Tech Check | S07 |
| F20: Survey | S11 |
