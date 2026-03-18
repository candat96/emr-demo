# Module 13: Tich hop & Lien thong (Integration & Interoperability)

> **Module**: 13 — Tich hop & Lien thong
> **So luong tinh nang**: 25
> **Phien ban**: 1.0
> **Ngay tao**: 2026-03-17
> **Tac gia**: BA-EMR Agent
> **Trang thai**: Draft — Cho review boi Stakeholders

---

## 1. Tong quan (Overview)

### 1.1 Mo ta module

Module Tich hop & Lien thong la tang ket noi trung tam (Integration Gateway) cua he thong EMR SaaS multi-tenant, dam bao kha nang trao doi du lieu giua EMR voi cac he thong ben ngoai bao gom: Co so du lieu quoc gia ve Y te (BYT), Bao hiem Xa hoi Viet Nam (BHXH), He thong thong tin phong xet nghiem (LIS), He thong luu tru hinh anh y te (PACS/RIS), Cong thanh toan, SMS/Email gateway, va cac ung dung ben thu ba.

Module nay dong vai tro then chot trong viec:
- Dam bao tuan thu quy dinh phap luat Viet Nam ve trao doi du lieu y te (QCVN 01-04:2025/BYT, ND 102/2025/ND-CP)
- Lien thong du lieu voi BHXH theo chuan XML 4210 (QD 130/QD-BYT)
- Cung cap API mo theo chuan HL7 FHIR R4 cho Patient Portal va doi tac
- Dam bao tinh toan ven, bao mat va truy vet duoc (auditability) cua moi giao dich lien thong

### 1.2 Pham vi (Scope)

**Trong pham vi (In-Scope):**
- 25 tinh nang tich hop nhu danh sach ben duoi
- Tich hop voi CSDL quoc gia ve Benh an dien tu (QCVN 01:2025/BYT)
- Tich hop voi BHXH Gateway (XML 4210, QD 130/QD-BYT)
- Tich hop voi VNeID So suc khoe dien tu (QD 1332/QD-BYT)
- Cac chuan quoc te: HL7 v2.5.1, HL7 FHIR R4, DICOM
- API Gateway cho doi tac ben thu ba
- Lien thong noi bo giua cac module cua EMR

**Ngoai pham vi (Out-of-Scope):**
- Logic nghiep vu chi tiet cua tung module (M1-M12, M14-M16) — chi xu ly trao doi du lieu
- Ha tang mang vat ly (firewall, VPN) — thuoc DevOps
- Quy trinh nghiep vu BHXH noi bo co quan bao hiem
- Phat trien ung dung mobile cua doi tac ben thu ba

### 1.3 Stakeholders chinh

| Stakeholder | Vai tro | Muc do quan tam | Anh huong | Moi quan tam chinh |
|---|---|---|---|---|
| Giam doc BV / Giam doc CNTT | Sponsor | Cao | Cao | Tuan thu phap luat, thoi gian trien khai, ROI |
| Bac si dieu tri | End User (gian tiep) | Trung binh | Cao | Du lieu lien thong nhanh, chinh xac, khong gian doan workflow |
| Ke toan / Thu ngan | End User | Cao | Trung binh | Lien thong BHXH chinh xac, giam thu cong |
| Ky thuat vien XN | End User (gian tiep) | Trung binh | Trung binh | Ket qua XN tu dong tich hop tu LIS |
| Ky thuat vien CDHA | End User (gian tiep) | Trung binh | Trung binh | Hinh anh DICOM tu dong hien thi |
| IT Manager / SysAdmin | Technical Lead | Cao | Cao | Bao mat, hieu nang, monitoring, certificate |
| Doi tac phat trien (ISV) | Partner | Trung binh | Thap | API ro rang, tai lieu day du, sandbox |
| Co quan BHXH | Regulator | Cao | Cao | Dung dinh dang XML 4210, du lieu chinh xac |
| Bo Y te (BYT) | Regulator | Cao | Cao | Tuan thu QCVN 01-04:2025/BYT |
| DevOps Engineer | Technical | Cao | Trung binh | Ha tang, certificate, monitoring |

### 1.4 Danh sach 25 tinh nang

| # | Tinh nang | Mo ta | Uu tien MVP | Phase |
|---|---|---|---|---|
| 1 | HL7 v2 messaging | Gui/nhan thong diep HL7 v2.5.1 (ADT, ORM, ORU, SIU) | Khong | Phase 4 |
| 2 | HL7 FHIR R4 API | RESTful API theo chuan FHIR R4 | Khong | Phase 6 |
| 3 | Tich hop LIS | Ket noi he thong xet nghiem (lab order/result) | Khong | Phase 4 |
| 4 | Tich hop PACS/RIS | Ket noi he thong CDHA (imaging order/report) | Khong | Phase 4 |
| 5 | DICOM gateway | Cong tiep nhan anh DICOM tu modality | Khong | Phase 4 |
| 6 | Cong BHXH (XML 4210) | Gui du lieu giam dinh, thanh toan BHXH | **Co** | **Sprint 9** |
| 7 | Cong bao cao CDC | Bao cao benh truyen nhiem len CDC | Khong | Phase 6 |
| 8 | Tich hop he thong duoc | Ket noi DMS, nha thuoc ngoai | Khong | Phase 5 |
| 9 | Tich hop cong bao hiem | Tra cuu, gui claim bao hiem | **Co** | **Sprint 9** |
| 10 | Tich hop cong thanh toan | VNPay, Momo, ngan hang | Khong | Phase 5 |
| 11 | Tich hop SMS gateway | Gui SMS tu dong (nhac hen, OTP) | **Co** | **Sprint 9** |
| 12 | Tich hop email | Gui email thong bao, bao cao | **Co** | **Sprint 9** |
| 13 | Single Sign-On (SSO) | Dang nhap mot lan qua Keycloak, Azure AD | **Co** | **Sprint 9** |
| 14 | Tich hop nha cung cap dinh danh | LDAP, SAML 2.0, OpenID Connect | Khong | Phase 6 |
| 15 | Master Patient Index (MPI) | Dinh danh benh nhan toan he thong | Khong | Phase 6 |
| 16 | Health Information Exchange (HIE) | Trao doi du lieu giua co so y te | Khong | Phase 7 |
| 17 | Tich hop thiet bi IoT | Ket noi thiet bi deo, cam bien | Khong | Phase 7 |
| 18 | API cho ung dung thu ba | Open API cho partner tich hop | Khong | Phase 6 |
| 19 | Cong cu nhap/chuyen doi du lieu | Import tu he thong cu (data migration) | Khong | Phase 5 |
| 20 | Xuat du lieu | Export CSV, Excel, PDF | Khong | Phase 5 |
| 21 | He thong webhook | Event-driven thong bao realtime | Khong | Phase 6 |
| 22 | Rate limiting & monitoring | Kiem soat luu luong API | Khong | Phase 6 |
| 23 | Xu ly loi & tu dong thu lai | Retry mechanism, circuit breaker, DLQ | Khong | Phase 4 |
| 24 | Nhat ky tich hop | Audit log moi giao dich lien thong | **Co** | **Sprint 9** |
| 25 | FHIR Bulk Data Export | Xuat du lieu lon theo chuan FHIR Bulk | Khong | Phase 7 |

---

## 2. Yeu cau Nghiep vu (Business Requirements)

### 2.1 Nhom yeu cau: Tich hop BHXH (XML 4210) — MVP

**BR-13-001: Gui du lieu giam dinh KCB BHYT**
- He thong PHAI cho phep gui du lieu chi phi kham chua benh BHYT len Cong giam dinh BHXH theo dinh dang XML 4210 (QD 130/QD-BYT, cap nhat QD 4750, QD 3176)
- Du lieu gui bao gom: Thong tin benh nhan, chan doan (ICD-10), dich vu ky thuat, thuoc, vat tu y te, giuong benh, chi phi
- Ho tro gui don le va gui theo lo (batch) toi da 100 ho so/lan
- Moi thong diep PHAI co chu ky so (PKI) hop le theo ND 102/2025/ND-CP
- He thong PHAI validate XML theo XSD truoc khi gui

**BR-13-002: Tra cuu thong tin the BHYT**
- He thong PHAI cho phep tra cuu tinh trang the BHYT truc tuyen tai thoi diem tiep nhan benh nhan
- Thong tin tra cuu: so the, ho ten, ngay sinh, noi DKKCB ban dau, thoi han the, quyen loi con lai
- Ket qua tra cuu PHAI duoc cache cuc bo (TTL = 30 phut) de giam tai len BHXH Gateway
- Neu BHXH Gateway khong kha dung, he thong PHAI cho phep nhap thu cong va dong bo sau

**BR-13-003: Theo doi trang thai claim BHXH**
- He thong PHAI cho phep theo doi trang thai xu ly claim: Da gui, Dang xu ly, Chap nhan, Tu choi, Can bo sung
- Khi claim bi tu choi, he thong PHAI hien thi ly do tu choi va cho phep sua — gui lai
- He thong PHAI tu dong thong bao cho ke toan khi co thay doi trang thai claim

**BR-13-004: Doi soat chi phi BHXH**
- He thong PHAI ho tro doi soat giua du lieu EMR va du lieu BHXH tra ve
- Hien thi chenh lech (neu co) giua chi phi de nghi va chi phi duoc duyet
- Ho tro xuat bao cao doi soat theo thang, quy

### 2.2 Nhom yeu cau: Tich hop CSDL Quoc gia ve Benh an dien tu (QCVN 01:2025/BYT)

**BR-13-005: Gui ho so benh an dien tu len CSDL quoc gia**
- He thong PHAI chuyen doi du lieu benh an noi bo sang cau truc thong diep QCVN 01:2025/BYT (HSBADT_THONGDIEP)
- Ho tro 29 loai benh an: BA-01 den BA-22 (noi khoa, ngoai khoa, san khoa, nhi khoa, so sinh, phu khoa, bong, ung buou, tam than, da lieu, mat, RHM, TMH, PHCN, PHCN nhi, ngoai tru chung, ngoai tru mat, ngoai tru RHM, ngoai tru PHCN, cap cuu, cap cuu ngoai vien, tuyen xa/phuong) va CK-01 den CK-07 (7 loai chuyen khoa mat)
- Moi ho so PHAI duoc validate theo XSD schema tuong ung truoc khi gui
- Du lieu PHAI duoc ma hoa XML, ky so (PKI), va gui qua kenh bao mat (TLS 1.3)
- Phan tu goc: `HSBADT_THONGDIEP`, chua cac phan tu `HSSK`

**BR-13-006: Dong bo bang danh muc (Code Tables)**
- He thong PHAI dong bo 137+ bang danh muc du lieu tu CSDL quoc gia (C1-C137+)
- Cac bang danh muc chinh: Gioi tinh (C3), Dan toc (C4), Doi tuong KCB (C5), Nghe nghiep (C6), Quoc tich (C8), Ly do ra vien (C9), Thu thuat/Phau thuat (C10), ma ICD-10 (C11-C20), ma dich vu KT (C21-C30), ma thuoc (C31-C50), ma VTYT (C51-C70), ma xet nghiem (C71-C90), ma hanh chinh (C91-C110), ma khac (C111-C137+)
- Ma don vi hanh chinh PHAI dung ma 34 tinh moi (sau sap nhap 2025) theo Phu luc E
- Cache cuc bo voi TTL = 24 gio, ho tro diff-sync chi tai thay doi

**BR-13-007: Tiep nhan lich su benh an tu CSDL quoc gia**
- He thong PHAI cho phep truy van lich su benh an cua benh nhan tu CSDL quoc gia (theo CCCD + consent)
- Du lieu nhan ve PHAI duoc chuyen doi sang mo hinh noi bo de hien thi trong EMR
- Yeu cau consent benh nhan truoc khi truy van

### 2.3 Nhom yeu cau: HL7 FHIR R4 API

**BR-13-008: FHIR R4 RESTful API Server**
- He thong PHAI cung cap FHIR R4 compliant API cho cac resource co ban:
  - `Patient` — Thong tin benh nhan
  - `Encounter` — Luot kham/nhap vien
  - `Condition` — Chan doan
  - `Observation` — Ket qua xet nghiem, sinh hieu
  - `MedicationRequest` — Don thuoc
  - `DiagnosticReport` — Bao cao xet nghiem/CDHA
  - `AllergyIntolerance` — Di ung
  - `Immunization` — Tiem chung
  - `Procedure` — Thu thuat/phau thuat
  - `DocumentReference` — Tai lieu y te
- Ho tro cac interaction: read, vread, search, create, update
- Ho tro search parameters theo chuan FHIR
- Tra ve dinh dang JSON (mac dinh) va XML
- Ho tro phan trang (pagination) voi `_count` va `_offset`
- Tuan thu FHIR Capability Statement

**BR-13-009: FHIR R4 Client**
- He thong PHAI co kha nang goi FHIR R4 API cua he thong ben ngoai (HIE, co so y te khac)
- Ho tro SMART on FHIR cho uy quyen truy cap

**BR-13-010: FHIR Bulk Data Export**
- He thong PHAI ho tro xuat du lieu lon theo chuan FHIR Bulk Data Access ($export)
- Ho tro System-level export va Patient-level export
- Dinh dang output: NDJSON (Newline Delimited JSON)
- Thong bao ket qua qua polling hoac webhook

### 2.4 Nhom yeu cau: HL7 v2 Messaging

**BR-13-011: Gui/nhan thong diep HL7 v2.5.1**
- He thong PHAI ho tro gui va nhan cac loai thong diep HL7 v2.5.1:
  - `ADT` (Admit/Discharge/Transfer): A01, A02, A03, A04, A08, A11, A12, A13
  - `ORM/OML` (Order): O01 (General Order), O21 (Lab Order), O33 (Imaging Order)
  - `ORU` (Result): R01 (Unsolicited Observation)
  - `SIU` (Scheduling): S12, S13, S14, S15, S26
  - `RDE` (Pharmacy): O11 (Pharmacy/Treatment Encoded Order)
  - `ACK` (Acknowledgment)
- Giao thuc truyen: MLLP (Minimal Lower Layer Protocol) hoac HTTP
- Moi thong diep PHAI co MSH (Message Header) dung chuan
- Ho tro encoding: ASCII voi Unicode escape cho tieng Viet

### 2.5 Nhom yeu cau: Tich hop LIS va PACS/RIS

**BR-13-012: Tich hop LIS (Laboratory Information System)**
- Gui chi dinh xet nghiem tu EMR sang LIS (OML O21 hoac FHIR ServiceRequest)
- Nhan ket qua xet nghiem tu LIS ve EMR (ORU R01 hoac FHIR DiagnosticReport)
- Ho tro barcode specimen tracking
- Tu dong cap nhat trang thai chi dinh: Da chi dinh → Dang xu ly → Co ket qua
- Critical value alert: thong bao bac si ngay khi co ket qua bat thuong nguy hiem

**BR-13-013: Tich hop PACS/RIS (Radiology Information System)**
- Gui chi dinh CDHA tu EMR sang RIS (ORM O01 hoac FHIR ServiceRequest)
- Nhan bao cao CDHA tu RIS ve EMR (ORU R01 hoac FHIR DiagnosticReport)
- Tich hop DICOM Viewer de xem anh truc tiep tu EMR (WADO-RS hoac DICOMweb)
- Ho tro DICOM gateway nhan anh tu modality (DICOM C-STORE SCP)
- Lien ket anh DICOM voi luot kham (Encounter) va benh nhan (Patient)

### 2.6 Nhom yeu cau: Cong thanh toan va Thong bao

**BR-13-014: Tich hop cong thanh toan**
- He thong PHAI tich hop it nhat 2 cong thanh toan: VNPay va Momo
- Ho tro cac phuong thuc: QR Pay, Internet Banking, Vi dien tu, The quoc te (Visa/Mastercard)
- Quy trinh: Tao don hang → Chuyen huong cong thanh toan → Nhan callback/webhook ket qua → Cap nhat trang thai
- Ho tro doi soat tu dong voi cong thanh toan hang ngay
- Dam bao tinh idempotent: khong thanh toan trung khi retry

**BR-13-015: Tich hop SMS Gateway**
- He thong PHAI gui duoc SMS tu dong cho cac truong hop: Nhac lich hen, OTP xac thuc, Thong bao ket qua xet nghiem, Nhac uong thuoc
- Ho tro it nhat 2 nha cung cap SMS (VD: Twilio, Viettel SMS, FPT SMS)
- Rate limiting: toi da 3 SMS/benh nhan/ngay (tru OTP)
- Ho tro opt-out: benh nhan co quyen tu choi nhan SMS
- Luu log moi SMS da gui (so dien thoai, noi dung, thoi gian, trang thai)

**BR-13-016: Tich hop Email**
- He thong PHAI gui duoc email tu dong: Xac nhan lich hen, Gui ket qua xet nghiem, Bao cao dinh ky cho quan ly
- Ho tro template email co the tuy chinh
- Tich hop qua SMTP hoac API (SendGrid, AWS SES, hoac tuong tu)
- Ho tro unsubscribe link theo luat chong spam

### 2.7 Nhom yeu cau: Xac thuc va Dinh danh

**BR-13-017: Single Sign-On (SSO)**
- He thong PHAI ho tro SSO qua Keycloak (primary) lam Identity Provider
- Ho tro ket noi voi Azure AD, Google Workspace cho benh vien su dung he sinh thai Microsoft/Google
- Giao thuc: OpenID Connect (OIDC) — uu tien, SAML 2.0 — ho tro
- Session management: token-based (JWT), refresh token rotation
- Ho tro SSO cho ca web va mobile app

**BR-13-018: Tich hop LDAP / Identity Provider ben ngoai**
- He thong PHAI cho phep cau hinh ket noi LDAP/Active Directory cua benh vien
- Tu dong dong bo nguoi dung tu LDAP sang Keycloak
- Ho tro mapping nhom LDAP sang Role trong EMR
- Ho tro SAML 2.0 federation voi Identity Provider ben ngoai

### 2.8 Nhom yeu cau: Master Patient Index va HIE

**BR-13-019: Master Patient Index (MPI)**
- He thong PHAI duy tri mot dinh danh benh nhan duy nhat toan he thong (across tenants neu benh nhan kham nhieu co so)
- Thuat toan matching: Deterministic (CCCD, so BHYT) + Probabilistic (ho ten + ngay sinh + gioi tinh + dia chi)
- Ho tro merge va unmerge ho so trung
- MPI PHAI duoc dong bo voi he thong dinh danh quoc gia (CCCD qua VNeID) khi co

**BR-13-020: Health Information Exchange (HIE)**
- He thong PHAI ho tro trao doi du lieu lam sang giua cac co so y te su dung cung nen tang EMR SaaS
- Giao thuc: FHIR R4 Document Exchange (Bundle type = document)
- Yeu cau consent benh nhan truoc khi chia se du lieu
- Ho tro query-based exchange va document-based exchange
- Audit log moi giao dich trao doi

### 2.9 Nhom yeu cau: API Platform va Webhook

**BR-13-021: Open API cho doi tac**
- He thong PHAI cung cap REST API cho ung dung ben thu ba tich hop
- API PHAI duoc bao ve boi OAuth 2.0 (client_credentials grant cho server-to-server)
- Rate limiting theo subscription plan (VD: Free = 100 req/phut, Pro = 1000 req/phut)
- Tai lieu API theo chuan OpenAPI 3.0 (Swagger)
- Cung cap sandbox environment cho doi tac thu nghiem
- API versioning: URL-based (v1, v2)

**BR-13-022: He thong Webhook**
- He thong PHAI cho phep cau hinh webhook URL nhan su kien realtime
- Cac su kien ho tro: patient.created, patient.updated, encounter.created, encounter.completed, lab_result.available, prescription.created, appointment.created, appointment.cancelled, payment.completed, claim.status_changed
- Payload dinh dang JSON, co chu ky HMAC-SHA256 de xac thuc
- Ho tro retry (3 lan, exponential backoff) khi webhook endpoint khong phan hoi
- Giao dien quan ly webhook: CRUD subscription, xem log, test ping

### 2.10 Nhom yeu cau: Cong cu Du lieu va Monitoring

**BR-13-023: Nhap/chuyen doi du lieu tu he thong cu**
- He thong PHAI cung cap cong cu import du lieu tu he thong EMR/HIS cu
- Ho tro dinh dang dau vao: CSV, Excel, XML, JSON, HL7 v2 flat file
- Quy trinh: Upload file → Mapping truong → Validation → Preview → Import
- Ho tro import: Benh nhan, Tien su benh, Di ung, Don thuoc, Ket qua xet nghiem
- Bao cao ket qua import: so ban ghi thanh cong, that bai, ban ghi trung

**BR-13-024: Xuat du lieu**
- He thong PHAI cho phep xuat du lieu ra cac dinh dang: CSV, Excel (.xlsx), PDF, JSON, FHIR JSON
- Ho tro xuat theo bo loc: khoang thoi gian, khoa phong, loai du lieu
- Xuat non-blocking (async): tao job → xu ly nen → thong bao khi hoan tat → download link
- Gioi han kich thuoc file xuat: 100MB (file lon hon phai dung FHIR Bulk Export)
- Ma hoa file xuat chua du lieu nhay cam (zip voi mat khau)

**BR-13-025: Rate Limiting & Monitoring**
- He thong PHAI ap dung rate limiting cho moi API endpoint (ca noi bo va cong khai)
- Cau hinh linh hoat: theo tenant, theo user, theo endpoint, theo API key
- Thuat toan: Sliding Window Counter (Redis-based)
- Dashboard monitoring: so luong request, latency P50/P95/P99, error rate, throughput
- Alert tu dong khi: error rate > 5%, latency P95 > 3s, external endpoint down

**BR-13-026: Xu ly loi & Tu dong thu lai (Retry & Circuit Breaker)**
- He thong PHAI co co che retry cho moi tich hop ben ngoai:

| Loai loi | Retry? | So lan toi da | Backoff |
|---|---|---|---|
| Network timeout | Co | 5 | Exponential (1s, 2s, 4s, 8s, 16s) |
| HTTP 5xx (Server Error) | Co | 3 | Exponential |
| HTTP 429 (Rate Limit) | Co | 3 | Tuan thu Retry-After header |
| Schema validation error | Khong | 0 | Sua va gui lai thu cong |
| HTTP 4xx (Client Error) | Khong | 0 | Sua payload |
| Certificate error | Khong | 0 | Alert DevOps ngay |

- Circuit Breaker: Mo sau 5 lan lien tiep that bai → Half-open sau 60s → Dong sau 2 lan thanh cong
- Dead Letter Queue (DLQ): Message that bai sau het retry → chuyen vao DLQ de review thu cong
- Khong bao gio tu dong xoa message khoi DLQ

**BR-13-027: Nhat ky Tich hop (Integration Audit Log)**
- He thong PHAI ghi log moi giao dich tich hop voi thong tin:
  - ID giao dich (UUID)
  - Tenant ID
  - Huong: OUTBOUND / INBOUND
  - Loai: BHXH, BYT_CSDLQG, LIS, PACS, CDC, VNEID, PAYMENT, SMS, EMAIL, WEBHOOK
  - Endpoint URL
  - Message ID (MA_LAN_GUI cho QCVN)
  - Loai ban ghi (BA-01..BA-22, CK-01..CK-07 cho QCVN 01)
  - So ban ghi
  - Trang thai: PENDING → SENT → ACKNOWLEDGED / REJECTED / FAILED
  - Request body (ma hoa AES-256 at rest)
  - Response body
  - Loi validation (neu co)
  - Chu ky so hop le: Co/Khong
  - So lan retry
  - Thoi gian bat dau, ket thuc, duration (ms)
- Log PHAI la immutable (khong duoc xoa, sua)
- Luu tru toi thieu 5 nam theo TT 46/2018/TT-BYT
- Ho tro tim kiem, loc, xuat bao cao tu log

---

## 3. User Stories

### 3.1 Tich hop BHXH (MVP — Sprint 9)

**US-13-001: Gui claim BHXH**
- **As a** Ke toan benh vien
- **I want to** gui du lieu chi phi KCB BHYT len Cong giam dinh BHXH tu man hinh EMR
- **So that** quy trinh quyet toan BHXH duoc tu dong hoa, giam sai sot thu cong, va dam bao dung dinh dang XML 4210

**Acceptance Criteria:**
- [ ] Ke toan chon cac ho so BHYT can gui (loc theo ngay, khoa, trang thai)
- [ ] He thong tu dong chuyen doi du lieu EMR sang XML 4210 (QD 130/QD-BYT)
- [ ] He thong validate XML theo XSD truoc khi gui
- [ ] Neu validation that bai: hien thi danh sach loi cu the (field nao, loi gi)
- [ ] He thong ky so thong diep truoc khi gui (PKI certificate)
- [ ] Ho tro gui don le (1 ho so) va gui theo lo (toi da 100 ho so)
- [ ] Hien thi trang thai gui: Dang gui → Da gui → Da tiep nhan / Tu choi
- [ ] Khi BHXH Gateway khong kha dung: queue message va tu dong gui lai khi khoi phuc
- [ ] Ghi audit log cho moi giao dich gui
- [ ] Thoi gian xu ly: < 5s cho don le, < 30s cho batch 100 ho so

**US-13-002: Tra cuu the BHYT**
- **As a** Nhan vien tiep nhan
- **I want to** tra cuu tinh trang the BHYT cua benh nhan ngay tai man hinh dang ky
- **So that** biet duoc quyen loi BHYT cua benh nhan truoc khi tien hanh kham

**Acceptance Criteria:**
- [ ] Nhap so the BHYT hoac quet barcode → tu dong tra cuu
- [ ] Hien thi: Ho ten, Ngay sinh, Noi DKKCB ban dau, Han the, Quyen loi (trai tuyen/dung tuyen), Muc huong
- [ ] Cache ket qua tra cuu 30 phut (tranh goi API trung)
- [ ] Neu BHXH Gateway khong kha dung: hien thi thong bao va cho phep nhap thu cong
- [ ] Thoi gian phan hoi: < 3s
- [ ] Ghi audit log

**US-13-003: Theo doi claim BHXH**
- **As a** Ke toan benh vien
- **I want to** theo doi trang thai xu ly claim BHXH da gui
- **So that** biet duoc claim nao da duoc chap nhan, tu choi, hoac can bo sung

**Acceptance Criteria:**
- [ ] Danh sach claim voi filter: ngay gui, trang thai, ma benh nhan, ma claim
- [ ] Trang thai: Da gui, Dang xu ly, Chap nhan, Tu choi, Can bo sung
- [ ] Khi claim bi tu choi: hien thi ly do → cho phep sua → gui lai
- [ ] Thong bao tu dong (in-app + email) khi co thay doi trang thai
- [ ] Xuat bao cao doi soat BHXH theo thang

### 3.2 Tich hop CSDL Quoc gia (QCVN 01:2025/BYT)

**US-13-004: Gui benh an dien tu len CSDL quoc gia**
- **As a** He thong (tu dong trigger khi benh an hoan tat)
- **I want to** tu dong chuyen doi va gui ho so benh an len CSDL quoc gia ve Y te
- **So that** tuan thu quy dinh QCVN 01:2025/BYT va ND 102/2025/ND-CP

**Acceptance Criteria:**
- [ ] Tu dong trigger khi benh an co trang thai "Hoan tat" (bac si ky so xac nhan)
- [ ] Chuyen doi du lieu noi bo sang HSBADT_THONGDIEP XML
- [ ] Map dung loai benh an (BA-01 den BA-22, CK-01 den CK-07) dua tren khoa/chuyen khoa
- [ ] Validate tat ca code table references (C1-C137+) truoc khi gui
- [ ] Ma don vi hanh chinh dung ma 34 tinh moi (Phu luc E)
- [ ] Ky so (PKI) moi thong diep
- [ ] Gui qua kenh bao mat TLS 1.3
- [ ] Nhan MA_TIEP_NHAN tu CSDL quoc gia lam xac nhan
- [ ] Ghi audit log day du (request XML, response, duration)
- [ ] Neu gui that bai: retry theo chinh sach, chuyen DLQ sau khi het retry

**US-13-005: Dong bo bang danh muc quoc gia**
- **As a** SysAdmin
- **I want to** dong bo cac bang danh muc tu CSDL quoc gia ve he thong EMR
- **So that** du lieu ma hoa (ICD-10, thuoc, VTYT, dich vu KT) luon cap nhat voi ban quoc gia

**Acceptance Criteria:**
- [ ] Dong bo tu dong hang ngay (cron job 2:00 AM)
- [ ] Ho tro dong bo thu cong tu giao dien Admin
- [ ] Diff-sync: chi tai cac ban ghi thay doi (khong tai toan bo)
- [ ] Cache bang danh muc trong Redis (TTL 24h)
- [ ] Hien thi trang thai dong bo: Thoi gian dong bo cuoi, so ban ghi thay doi, loi (neu co)
- [ ] Ghi log moi lan dong bo

### 3.3 HL7 FHIR R4

**US-13-006: FHIR R4 API Server**
- **As a** Lap trinh vien ung dung ben thu ba
- **I want to** truy cap du lieu EMR qua FHIR R4 RESTful API
- **So that** tich hop du lieu benh nhan vao ung dung cua chung toi

**Acceptance Criteria:**
- [ ] API base URL: `https://{tenant}.emr.vn/fhir/r4/`
- [ ] Ho tro cac resource: Patient, Encounter, Condition, Observation, MedicationRequest, DiagnosticReport, AllergyIntolerance, Immunization, Procedure, DocumentReference
- [ ] Xac thuc bang OAuth 2.0 Bearer Token
- [ ] Tra ve JSON (mac dinh) hoac XML (Accept header)
- [ ] Search parameters tuan thu FHIR R4 spec
- [ ] Pagination: `_count`, `_offset`, Bundle.link.next
- [ ] Capability Statement tai `GET /fhir/r4/metadata`
- [ ] Error response theo FHIR OperationOutcome
- [ ] Rate limiting theo API key/subscription

**US-13-007: FHIR Bulk Data Export**
- **As a** Nha nghien cuu y te / Quan ly benh vien
- **I want to** xuat toan bo du lieu benh nhan theo chuan FHIR Bulk
- **So that** phan tich du lieu lon phuc vu nghien cuu, bao cao, va BI

**Acceptance Criteria:**
- [ ] Goi `POST /$export` (system-level) hoac `POST /Patient/$export` (patient-level)
- [ ] Tra ve URL polling de theo doi tien do
- [ ] Output format: NDJSON
- [ ] Ho tro filter theo resource type, thoi gian
- [ ] Thong bao hoan tat qua webhook (neu cau hinh)
- [ ] File output ma hoa va co thoi han tai (24h)
- [ ] Yeu cau quyen Admin hoac quyen export du lieu

### 3.4 Tich hop LIS va PACS

**US-13-008: Gui chi dinh xet nghiem tu EMR sang LIS**
- **As a** Bac si dieu tri
- **I want to** chi dinh xet nghiem tren EMR va chi dinh duoc tu dong chuyen sang LIS
- **So that** ky thuat vien lab nhan duoc chi dinh ngay ma khong can nhap lai

**Acceptance Criteria:**
- [ ] Khi bac si luu chi dinh XN → tu dong gui sang LIS (OML O21 hoac FHIR ServiceRequest)
- [ ] Thong tin gui: ma benh nhan, ten XN, loai mau, uu tien, chan doan
- [ ] Trang thai chi dinh tu dong cap nhat: Da chi dinh → Da thu mau → Dang xu ly → Co ket qua
- [ ] Ket qua XN tu LIS tu dong hien thi trong benh an (ORU R01 hoac FHIR DiagnosticReport)
- [ ] Critical value alert: popup thong bao bac si khi co ket qua bat thuong nguy hiem
- [ ] Ghi audit log moi giao dich EMR ↔ LIS

**US-13-009: Xem anh CDHA tu EMR**
- **As a** Bac si dieu tri
- **I want to** xem anh X-quang, CT, MRI truc tiep tu man hinh benh an dien tu
- **So that** khong can mo ung dung PACS rieng, tiet kiem thoi gian

**Acceptance Criteria:**
- [ ] Click vao ket qua CDHA → mo DICOM Viewer tich hop (OHIF Viewer hoac tuong duong)
- [ ] Ho tro cac chuc nang co ban: zoom, pan, window/level, do luong, annotation
- [ ] Tai anh tu PACS qua DICOMweb (WADO-RS)
- [ ] Anh hien thi trong < 5s (cho anh X-quang don)
- [ ] Lien ket anh voi benh nhan va luot kham chinh xac

### 3.5 SSO va Thong bao

**US-13-010: Dang nhap SSO**
- **As a** Nhan vien benh vien
- **I want to** dang nhap mot lan bang tai khoan benh vien de truy cap EMR va cac he thong khac
- **So that** khong can nho nhieu mat khau, tiet kiem thoi gian

**Acceptance Criteria:**
- [ ] Man hinh dang nhap redirect den Keycloak login page
- [ ] Ho tro dang nhap bang username/password, va lien ket voi Azure AD/Google Workspace
- [ ] Sau dang nhap thanh cong: redirect ve EMR voi JWT access token + refresh token
- [ ] Token timeout: access = 15 phut, refresh = 8 gio (ca lam viec)
- [ ] Dang xuat SSO: logout khoi tat ca ung dung lien ket
- [ ] MFA bat buoc cho role co quyen truy cap du lieu nhay cam

**US-13-011: Gui SMS nhac lich hen**
- **As a** He thong (tu dong)
- **I want to** gui SMS nhac benh nhan truoc lich hen 24h va 2h
- **So that** giam ty le no-show

**Acceptance Criteria:**
- [ ] Tu dong gui SMS truoc lich hen 24h va 2h (cau hinh duoc)
- [ ] Noi dung: Ten BN, Ngay gio hen, Bac si, Dia diem, Huong dan huy/doi
- [ ] Chi gui cho benh nhan da dong y nhan SMS (opt-in)
- [ ] Failover: neu nha cung cap chinh that bai → chuyen sang nha cung cap phu
- [ ] Log moi SMS: thoi gian, so dien thoai (masked), trang thai gui, nha cung cap

### 3.6 Cong cu Du lieu va Monitoring

**US-13-012: Import du lieu tu he thong cu**
- **As a** SysAdmin / IT Manager
- **I want to** nhap du lieu benh nhan tu he thong EMR cu vao he thong moi
- **So that** khong mat du lieu khi chuyen doi he thong

**Acceptance Criteria:**
- [ ] Upload file CSV/Excel → man hinh mapping truong (keo tha)
- [ ] Preview 10 dong dau truoc khi import
- [ ] Validation: dinh dang, trung lap, truong bat buoc
- [ ] Hien thi tien do import realtime
- [ ] Bao cao ket qua: thanh cong, that bai (voi ly do cu the), trung
- [ ] Ho tro rollback neu import loi
- [ ] Gioi han: 10,000 ban ghi/lan import

**US-13-013: Xem nhat ky tich hop**
- **As a** SysAdmin / IT Manager
- **I want to** xem nhat ky tat ca giao dich tich hop
- **So that** theo doi, debug va dam bao khong mat du lieu

**Acceptance Criteria:**
- [ ] Danh sach log voi filter: loai tich hop, trang thai, thoi gian, tenant
- [ ] Xem chi tiet: request/response body, loi validation, retry count, duration
- [ ] Tim kiem theo Message ID, MA_LAN_GUI, ma benh nhan
- [ ] Xuat bao cao log theo khoang thoi gian
- [ ] Dashboard tong quan: so giao dich/ngay, ty le thanh cong, top loi
- [ ] Alert tu dong khi ty le that bai vuot nguong (> 5%)

---

## 4. Quy tac Nghiep vu (Business Rules)

### 4.1 Quy tac chung

| ID | Quy tac | Mo ta | Do uu tien |
|---|---|---|---|
| BRL-13-001 | Validate truoc khi gui | Moi thong diep gui ra ngoai PHAI duoc validate (schema + business rules) truoc khi gui. Khong bao gio gui du lieu khong hop le. | Bat buoc |
| BRL-13-002 | Ky so bat buoc | Moi thong diep gui den CSDL quoc gia, BHXH PHAI co chu ky so (PKI) hop le theo ND 102/2025/ND-CP. | Bat buoc |
| BRL-13-003 | Audit log bat bien | Log tich hop khong duoc xoa, sua. Luu tru toi thieu 5 nam. | Bat buoc |
| BRL-13-004 | Tenant isolation | Du lieu tich hop PHAI co tenant isolation tuyet doi. Cross-tenant data leak = zero tolerance. | Bat buoc |
| BRL-13-005 | Khong mat du lieu | Khi tich hop that bai, message PHAI duoc bao quan (DLQ). Khong tu dong xoa. | Bat buoc |
| BRL-13-006 | Consent truoc chia se | Chia se du lieu benh nhan voi he thong ben ngoai (HIE, VNeID) PHAI co consent benh nhan. | Bat buoc |
| BRL-13-007 | Ma hoa du lieu nhay cam | Du lieu benh nhan trong transit: TLS 1.3+. At rest: AES-256. | Bat buoc |
| BRL-13-008 | Rate limit tuan thu | Moi external endpoint phai tuan thu rate limit cua doi tac (VD: BHXH Gateway limit). | Bat buoc |
| BRL-13-009 | Fallback khi mat ket noi | Khi external endpoint down: queue message va retry sau. Khong block workflow lam sang. | Bat buoc |
| BRL-13-010 | Thong diep XML UTF-8 | Tat ca XML giao dich voi CSDL quoc gia PHAI encoding UTF-8. Ky tu tieng Viet PHAI duoc encode dung. | Bat buoc |

### 4.2 Quy tac BHXH XML 4210

| ID | Quy tac | Mo ta |
|---|---|---|
| BRL-13-011 | Dinh dang XML 4210 | Du lieu gui BHXH PHAI tuan thu dinh dang QD 130/QD-BYT (cap nhat QD 4750, QD 3176). Gom cac table: XML1 (Thong tin hanh chinh), XML2 (Chi phi KCB), XML3 (Thuoc), XML4 (VTYT), XML5 (Dich vu ky thuat), XML7 (Giuong), XML8 (Tong hop) |
| BRL-13-012 | Ma co so KCB | Ma CSKCB PHAI dung ma 5 ky tu theo QD 384/QD-BYT |
| BRL-13-013 | Ma thuoc BHXH | Ma thuoc PHAI khop voi danh muc thuoc BHXH (QD 7603/QD-BYT, QD 5937/QD-BYT, QD 824/QD-BYT) |
| BRL-13-014 | Ma ICD-10 | Chan doan PHAI dung ma ICD-10 theo QD 4400/QD-BYT |
| BRL-13-015 | Tinh tien dong chi tra | He thong PHAI tu dong tinh phan dong chi tra dua tren muc huong BHYT (dung tuyen/trai tuyen, cap co so KCB) |
| BRL-13-016 | Check thoi han the | Khong gui claim cho benh nhan co the BHYT het han tai thoi diem KCB |

### 4.3 Quy tac QCVN 01:2025/BYT

| ID | Quy tac | Mo ta |
|---|---|---|
| BRL-13-017 | Cau truc HSBADT | Phan tu goc la `HSBADT_THONGDIEP`, chua `HSSK` (ho so suc khoe). Moi HSSK chua `MA_BENH_AN`, `LOAI_BENH_AN`, `THONG_TIN_BENH_NHAN`, va cac section lam sang theo loai benh an. |
| BRL-13-018 | Dinh dang HOVATEN(S) | Ten benh nhan theo cau truc: `HOVATEN > HO + TEN_DEM + TEN`. Khong dung chuoi ghep. |
| BRL-13-019 | Dinh dang THOIGIAN(S) | Thoi gian theo cau truc: `THOIGIAN > NAM + THANG + NGAY + GIO + PHUT + GIAY`. Khong dung ISO-8601 truc tiep. |
| BRL-13-020 | Dinh dang DIACHI(S) | Dia chi theo cau truc: `DIACHI > SO_NHA + THON_XOM + XA_PHUONG (5 ky tu) + TINH (2 ky tu)`. Ma don vi hanh chinh theo Phu luc E (34 tinh moi). |
| BRL-13-021 | Base64 cho tai lieu | Hinh anh, tai lieu, chu ky so PHAI duoc ma hoa Base64 theo Phu luc B. |
| BRL-13-022 | Loai benh an mapping | Map chinh xac khoa/chuyen khoa sang loai benh an (BA-01 den BA-22, CK-01 den CK-07). Mac dinh BA-16 (ngoai tru chung) neu khong xac dinh duoc. |
| BRL-13-023 | Code table validation | Moi gia tri tham chieu (gioi tinh, dan toc, nghe nghiep, quoc tich, ly do ra vien, ...) PHAI khop voi bang danh muc quoc gia tuong ung (C1-C137+). |

### 4.4 Quy tac FHIR R4

| ID | Quy tac | Mo ta |
|---|---|---|
| BRL-13-024 | Conformance | FHIR Server PHAI tra ve Capability Statement day du tai `/metadata` |
| BRL-13-025 | Resource ID | Moi FHIR Resource PHAI co logical ID duy nhat, ho tro vread (versioned read) |
| BRL-13-026 | Search | Ho tro cac search parameter chuan cua FHIR R4 cho moi resource type |
| BRL-13-027 | Error handling | Loi tra ve theo FHIR OperationOutcome voi issue severity va code chuan |
| BRL-13-028 | Pagination | Search result tra ve dang Bundle voi link.next cho phan trang |

---

## 5. Yeu cau Du lieu (Data Requirements)

### 5.1 Entity chính

#### 5.1.1 IntegrationEndpoint — Cau hinh diem tich hop

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| name | VARCHAR(100) | Co | Ten diem tich hop (VD: "BHXH Gateway Prod") |
| type | ENUM | Co | BHXH, BYT_CSDLQG, LIS, PACS, CDC, VNEID, PAYMENT, SMS, EMAIL, FHIR, WEBHOOK, LDAP |
| base_url | VARCHAR(500) | Co | URL goc cua endpoint |
| auth_type | ENUM | Co | NONE, BASIC, BEARER, OAUTH2, CERTIFICATE, API_KEY |
| auth_config | JSONB | Khong | Cau hinh xac thuc (encrypted) |
| headers | JSONB | Khong | Custom headers |
| timeout_ms | INTEGER | Co | Timeout (mac dinh: 30000) |
| retry_max | INTEGER | Co | So lan retry toi da (mac dinh: 3) |
| circuit_breaker_threshold | INTEGER | Co | Nguong mo circuit breaker (mac dinh: 5) |
| is_active | BOOLEAN | Co | Dang kich hoat |
| created_at | TIMESTAMPTZ | Co | Thoi gian tao |
| updated_at | TIMESTAMPTZ | Co | Cap nhat cuoi |

#### 5.1.2 IntegrationMessage — Thong diep tich hop

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| endpoint_id | UUID | Co | FK den IntegrationEndpoint |
| direction | ENUM | Co | OUTBOUND, INBOUND |
| message_type | VARCHAR(50) | Co | VD: BHXH_CLAIM, QCVN_HSBADT, FHIR_PATIENT, HL7_ADT, SMS, EMAIL |
| message_id | VARCHAR(100) | Co | ID thong diep (MA_LAN_GUI cho QCVN) |
| correlation_id | VARCHAR(100) | Khong | ID lien ket voi giao dich goc |
| record_type | VARCHAR(10) | Khong | BA-01..BA-22, CK-01..CK-07 (cho QCVN 01) |
| record_count | INTEGER | Co | So ban ghi trong thong diep |
| status | ENUM | Co | PENDING, QUEUED, SENT, ACKNOWLEDGED, REJECTED, FAILED, DLQ |
| request_payload | TEXT | Khong | Noi dung gui (encrypted at rest) |
| response_payload | TEXT | Khong | Noi dung phan hoi |
| validation_errors | JSONB | Khong | Danh sach loi validation [{field, code, message}] |
| signature_valid | BOOLEAN | Khong | Chu ky so hop le |
| retry_count | INTEGER | Co | So lan da retry |
| error_message | TEXT | Khong | Thong bao loi |
| created_at | TIMESTAMPTZ | Co | Thoi gian tao |
| sent_at | TIMESTAMPTZ | Khong | Thoi gian gui |
| completed_at | TIMESTAMPTZ | Khong | Thoi gian hoan tat |
| duration_ms | INTEGER | Khong | Thoi gian xu ly (ms) |

#### 5.1.3 CodeTable — Bang danh muc

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| table_id | VARCHAR(10) | Co | Ma bang danh muc (C1, C2, ..., C137) |
| code | VARCHAR(50) | Co | Ma gia tri |
| label | VARCHAR(500) | Co | Ten/Mo ta gia tri |
| label_en | VARCHAR(500) | Khong | Ten tieng Anh (neu co) |
| parent_code | VARCHAR(50) | Khong | Ma cha (cho danh muc phan cap) |
| source | VARCHAR(50) | Co | Nguon: QCVN_01, QD_7603, QD_4400, BHXH, ... |
| effective_from | DATE | Khong | Hieu luc tu |
| effective_to | DATE | Khong | Het hieu luc |
| is_active | BOOLEAN | Co | Dang su dung |
| synced_at | TIMESTAMPTZ | Co | Thoi gian dong bo cuoi |

#### 5.1.4 WebhookSubscription — Dang ky webhook

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| name | VARCHAR(100) | Co | Ten subscription |
| url | VARCHAR(500) | Co | URL nhan webhook |
| events | TEXT[] | Co | Danh sach su kien dang ky |
| secret | VARCHAR(256) | Co | HMAC-SHA256 secret |
| is_active | BOOLEAN | Co | Dang kich hoat |
| created_at | TIMESTAMPTZ | Co | Thoi gian tao |

#### 5.1.5 WebhookDelivery — Nhat ky gui webhook

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| subscription_id | UUID | Co | FK den WebhookSubscription |
| event_type | VARCHAR(50) | Co | Su kien (VD: patient.created) |
| payload | JSONB | Co | Noi dung gui |
| status_code | INTEGER | Khong | HTTP status code tra ve |
| response_body | TEXT | Khong | Response body |
| attempt | INTEGER | Co | Lan thu may |
| delivered_at | TIMESTAMPTZ | Khong | Thoi gian gui thanh cong |
| created_at | TIMESTAMPTZ | Co | Thoi gian tao |

#### 5.1.6 ApiKey — Khoa API cho doi tac

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| name | VARCHAR(100) | Co | Ten ung dung doi tac |
| key_hash | VARCHAR(256) | Co | Hash cua API key (SHA-256) |
| key_prefix | VARCHAR(10) | Co | 8 ky tu dau cua key (de nhan dien) |
| scopes | TEXT[] | Co | Quyen truy cap (VD: patient:read, encounter:read) |
| rate_limit | INTEGER | Co | Request/phut |
| expires_at | TIMESTAMPTZ | Khong | Thoi gian het han |
| last_used_at | TIMESTAMPTZ | Khong | Lan su dung cuoi |
| is_active | BOOLEAN | Co | Dang kich hoat |
| created_at | TIMESTAMPTZ | Co | Thoi gian tao |

### 5.2 Entity Relationship Diagram (mo ta)

```
IntegrationEndpoint 1---* IntegrationMessage    (1 endpoint co nhieu message)
WebhookSubscription 1---* WebhookDelivery       (1 subscription co nhieu delivery)
Tenant 1---* IntegrationEndpoint                  (1 tenant co nhieu endpoint)
Tenant 1---* WebhookSubscription                  (1 tenant co nhieu webhook)
Tenant 1---* ApiKey                               (1 tenant co nhieu API key)
CodeTable (global, shared across tenants)
```

### 5.3 Cau truc XML — QCVN 01:2025/BYT (HSBADT_THONGDIEP)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<HSBADT_THONGDIEP xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                   xsi:noNamespaceSchemaLocation="HSBADT_THONGDIEP.xsd">
  <PHIEN_BAN>1.0</PHIEN_BAN>
  <MA_LAN_GUI>{UUID}</MA_LAN_GUI>
  <MA_CSKCB>{facility_code_5digit}</MA_CSKCB>
  <NGAY_GUI>
    <THOIGIAN>
      <NAM>2026</NAM>
      <THANG>03</THANG>
      <NGAY>17</NGAY>
      <GIO>14</GIO>
      <PHUT>30</PHUT>
      <GIAY>00</GIAY>
    </THOIGIAN>
  </NGAY_GUI>
  <SO_LUONG_HSSK>1</SO_LUONG_HSSK>
  <HSSK>
    <MA_BENH_AN>{medical_record_id}</MA_BENH_AN>
    <LOAI_BENH_AN>BA-01</LOAI_BENH_AN>
    <THONG_TIN_BENH_NHAN>
      <HOVATEN>
        <HO>Nguyen</HO>
        <TEN_DEM>Van</TEN_DEM>
        <TEN>A</TEN>
      </HOVATEN>
      <NGAY_SINH>
        <THOIGIAN>
          <NAM>1990</NAM>
          <THANG>05</THANG>
          <NGAY>15</NGAY>
        </THOIGIAN>
      </NGAY_SINH>
      <GIOI_TINH>1</GIOI_TINH>           <!-- C3: 1=Nam, 2=Nu -->
      <DAN_TOC>01</DAN_TOC>              <!-- C4: 01=Kinh -->
      <NGHE_NGHIEP>0001</NGHE_NGHIEP>    <!-- C6: theo QD 34/2020 -->
      <QUOC_TICH>VN</QUOC_TICH>          <!-- C8 -->
      <DIACHI>
        <SO_NHA>123 Nguyen Trai</SO_NHA>
        <THON_XOM>Phuong 1</THON_XOM>
        <XA_PHUONG>27133</XA_PHUONG>     <!-- 5 digit ward code -->
        <TINH>79</TINH>                   <!-- 2 digit province: TP.HCM -->
      </DIACHI>
      <SO_THE_BHYT>HS4019000001234</SO_THE_BHYT>
      <SO_CCCD>079090001234</SO_CCCD>
    </THONG_TIN_BENH_NHAN>
    <!-- Cac section lam sang theo loai benh an BA-01 -->
    <CHAN_DOAN>
      <CHAN_DOAN_VAO_VIEN>
        <MA_ICD>J18.9</MA_ICD>
        <MO_TA>Viem phoi, khong xac dinh</MO_TA>
      </CHAN_DOAN_VAO_VIEN>
      <CHAN_DOAN_RA_VIEN>
        <MA_ICD>J15.9</MA_ICD>
        <MO_TA>Viem phoi do vi khuan, khong xac dinh</MO_TA>
      </CHAN_DOAN_RA_VIEN>
    </CHAN_DOAN>
    <DON_THUOC><!-- Danh sach thuoc da ke --></DON_THUOC>
    <XET_NGHIEM><!-- Ket qua xet nghiem --></XET_NGHIEM>
    <CDHA><!-- Ket qua chan doan hinh anh --></CDHA>
    <CHU_KY_SO><!-- Base64 encoded digital signature --></CHU_KY_SO>
  </HSSK>
</HSBADT_THONGDIEP>
```

### 5.4 Cau truc XML — BHXH (XML 4210 — QD 130/QD-BYT)

Cau truc du lieu dau ra BHXH gom cac bang chinh:

| Bang | Ten | Mo ta | Truong chinh |
|---|---|---|---|
| XML1 | Thong tin hanh chinh | Ho so benh nhan, ngay KCB, chan doan | MA_LK, STT, MA_BN, HO_TEN, NGAY_SINH, GIOI_TINH, DIA_CHI, MA_THE, GT_THE_TU, GT_THE_DEN, MA_DKBD, MA_BENHCHINH, MA_BENHKHAC, MA_LYDO_VVIEN, MA_NOI_CHUYEN, NGAY_VAO, NGAY_RA, SO_NGAY_DTRI, KET_QUA_DTRI, MA_LOAI_KCB, MA_KHOA, MA_CSKCB, NAM_QT, THANG_QT, T_TONGCHI, T_BNTT, T_BNCCT, T_BHTT |
| XML2 | Chi phi KCB | Chi tiet tung dich vu | MA_LK, STT, MA_DICH_VU, TEN_DICH_VU, DON_VI_TINH, SO_LUONG, DON_GIA, THANH_TIEN, T_NGUON_KHAC, T_BNTT, T_BHTT, MA_KHOA, NGAY_YL, NGAY_KQ |
| XML3 | Chi phi thuoc | Thuoc da su dung | MA_LK, STT, MA_THUOC, TEN_THUOC, HAM_LUONG, DUONG_DUNG, LIEU_DUNG, SO_DANG_KY, DON_VI_TINH, SO_LUONG, DON_GIA, THANH_TIEN, T_NGUON_KHAC, T_BNTT, T_BHTT, NGAY_YL |
| XML4 | Chi phi VTYT | Vat tu y te | MA_LK, STT, MA_VAT_TU, TEN_VAT_TU, DON_VI_TINH, SO_LUONG, DON_GIA, THANH_TIEN, T_NGUON_KHAC, T_BNTT, T_BHTT |
| XML5 | Dich vu ky thuat | Dich vu CLS, XN, CDHA | MA_LK, STT, MA_DICH_VU, TEN_DICH_VU, DON_GIA, SO_LUONG, THANH_TIEN, MA_XHOI, MA_PTTT |
| XML7 | Chi phi giuong | Tien giuong benh | MA_LK, STT, MA_GIUONG, SO_NGAY, DON_GIA, THANH_TIEN, T_BNTT, T_BHTT |
| XML8 | Tong hop | Tong chi phi | MA_LK, T_THUOC, T_VTYT, T_DVKT, T_GIUONG, T_KHAC, T_TONGCHI, T_BNTT, T_BNCCT, T_BHTT |

### 5.5 FHIR R4 Resource Mapping (EMR Internal → FHIR)

| EMR Internal | FHIR R4 Resource | Mapping chinh |
|---|---|---|
| Patient (M1) | Patient | id, name, birthDate, gender, address, telecom, identifier(CCCD, BHYT) |
| Encounter (M3) | Encounter | id, status, class, type, subject(Patient), period, diagnosis, participant |
| Diagnosis (M3) | Condition | id, code(ICD-10), subject, encounter, onsetDateTime, clinicalStatus |
| VitalSign (M3) | Observation (category=vital-signs) | id, code(LOINC), value, effectiveDateTime, subject |
| LabResult (M5) | Observation (category=laboratory) + DiagnosticReport | id, code(LOINC), value, referenceRange, interpretation |
| Prescription (M4) | MedicationRequest | id, medication, dosageInstruction, subject, encounter, requester |
| Allergy (M1) | AllergyIntolerance | id, code, type, category, criticality, patient |
| ImagingReport (M6) | DiagnosticReport + ImagingStudy | id, code, conclusion, imagingStudy(DICOM references) |
| Procedure (M3/M15) | Procedure | id, code, subject, encounter, performedDateTime, performer |
| Immunization (M1) | Immunization | id, vaccineCode, occurrenceDateTime, patient, doseQuantity |

---

## 6. Workflow / Quy trinh (Process Flow)

### 6.1 Workflow gui du lieu BHXH (XML 4210) — MVP

```
[Ke toan] Chon ho so BHYT can gui
    |
    v
[EMR System] Truy xuat du lieu KCB tu database
    |
    v
[Integration Gateway] Chuyen doi du lieu → XML 4210
    |                    (XML1 + XML2 + XML3 + XML4 + XML5 + XML7 + XML8)
    v
[Integration Gateway] Validate XML theo XSD
    |
    |-- [LOI] → Tra ve danh sach loi → Ke toan sua du lieu → Quay lai
    |
    v
[Integration Gateway] Ky so (PKI Certificate)
    |
    v
[Integration Gateway] Gui len BHXH Gateway (HTTPS/TLS 1.3)
    |
    |-- [Timeout/5xx] → Retry (exponential backoff, max 3 lan)
    |                     |-- [Het retry] → Chuyen vao DLQ → Alert ke toan
    |
    v
[BHXH Gateway] Xu ly va tra ket qua
    |
    |-- [ACKNOWLEDGED] → Cap nhat trang thai claim = "Da tiep nhan"
    |                      → Ghi audit log
    |
    |-- [REJECTED] → Cap nhat trang thai = "Tu choi"
    |                 → Hien thi ly do tu choi
    |                 → Thong bao ke toan
    |
    v
[Ke toan] Theo doi trang thai, doi soat, xu ly tu choi
```

### 6.2 Workflow gui Benh an len CSDL quoc gia (QCVN 01)

```
[Bac si] Hoan tat benh an → Ky so xac nhan
    |
    v
[EMR System] Event: medical_record.completed (Kafka)
    |
    v
[Integration Gateway] Nhan event, truy xuat du lieu benh an
    |
    v
[Transformer] Map khoa/chuyen khoa → Loai benh an (BA-01..BA-22, CK-01..CK-07)
    |
    v
[Transformer] Chuyen doi du lieu noi bo → HSBADT_THONGDIEP XML
    |           - HOVATEN(S): HO + TEN_DEM + TEN
    |           - THOIGIAN(S): NAM + THANG + NGAY + GIO + PHUT + GIAY
    |           - DIACHI(S): SO_NHA + THON_XOM + XA_PHUONG (5 digit) + TINH (2 digit)
    |           - Code references: validate C1-C137+
    |           - Tai lieu/hinh anh: Base64 encode
    |
    v
[Validator] Validate XML theo XSD schema cua loai benh an
    |         + Validate code table references
    |         + Validate dia chi (ma 34 tinh moi)
    |
    |-- [LOI] → Log loi → Alert SysAdmin → Chuyen DLQ de xu ly thu cong
    |
    v
[Digital Signature] Ky so thong diep (PKI — RSA-SHA256)
    |
    v
[Sender] Gui len CSDL quoc gia (HTTPS/TLS 1.3)
    |
    v
[CSDL QG] Tra ve MA_TIEP_NHAN
    |
    v
[Integration Gateway] Luu MA_TIEP_NHAN → Ghi audit log → Cap nhat trang thai
```

### 6.3 Workflow tich hop LIS (Xet nghiem)

```
[Bac si] Chi dinh xet nghiem tren EMR
    |
    v
[EMR System] Event: lab_order.created (Kafka)
    |
    v
[Integration Gateway] Chuyen doi → OML O21 (HL7 v2) hoac FHIR ServiceRequest
    |
    v
[LIS] Nhan chi dinh → Xu ly xet nghiem
    |
    v
[LIS] Gui ket qua → ORU R01 (HL7 v2) hoac FHIR DiagnosticReport
    |
    v
[Integration Gateway] Nhan ket qua → Validate → Chuyen doi → Luu vao EMR
    |
    |-- [Critical Value] → Gui canh bao ngay cho bac si (popup + SMS)
    |
    v
[EMR System] Cap nhat trang thai chi dinh = "Co ket qua"
    |
    v
[Bac si] Xem ket qua trong benh an dien tu
```

### 6.4 Workflow SSO (Keycloak)

```
[Nguoi dung] Truy cap EMR Web App
    |
    v
[Next.js Frontend] Kiem tra JWT token
    |
    |-- [Co token hop le] → Truy cap binh thuong
    |
    |-- [Khong co / het han] → Redirect den Keycloak Login
    |
    v
[Keycloak] Hien thi trang dang nhap
    |         (Ho tro: username/password, Azure AD, Google)
    |
    v
[Keycloak] Xac thuc thanh cong → Cung cap Authorization Code
    |
    v
[Next.js Backend] Doi Authorization Code → Access Token + Refresh Token
    |
    v
[NestJS API] Verify JWT → Extract roles, permissions, tenant_id
    |
    v
[EMR System] Truy cap theo RBAC
```

### 6.5 Workflow Webhook

```
[EMR System] Su kien xay ra (VD: patient.created)
    |
    v
[Event Bus — Kafka] Publish event
    |
    v
[Webhook Service] Query WebhookSubscription table
    |               → Tim cac subscription dang ky event nay
    |
    v
[Webhook Service] Voi moi subscription:
    |   1. Tao payload JSON
    |   2. Tinh HMAC-SHA256 signature
    |   3. POST den webhook URL voi header X-Webhook-Signature
    |
    |-- [HTTP 2xx] → Ghi WebhookDelivery (status = SUCCESS)
    |
    |-- [HTTP 4xx/5xx / Timeout] → Retry (3 lan, exponential backoff)
    |                                |-- [Het retry] → Ghi WebhookDelivery (status = FAILED)
    |                                                  → Alert subscriber
    v
[Doi tac] Nhan va xu ly webhook event
```

---

## 7. Diem Tich hop (Integration Points)

### 7.1 Tich hop voi cac Module noi bo

| Module nguon | Module dich | Du lieu trao doi | Giao thuc | Su kien trigger |
|---|---|---|---|---|
| M1 (Patient) | M13 (Integration) | Thong tin benh nhan | Kafka Event | patient.created, patient.updated |
| M3 (Clinical EMR) | M13 (Integration) | Benh an hoan tat | Kafka Event | encounter.completed, medical_record.signed |
| M4 (Prescription) | M13 (Integration) | Don thuoc | Kafka Event | prescription.created |
| M5 (Laboratory) | M13 (Integration) | Chi dinh/ket qua XN | Kafka Event | lab_order.created |
| M6 (Imaging) | M13 (Integration) | Chi dinh/ket qua CDHA | Kafka Event | imaging_order.created |
| M7 (Billing) | M13 (Integration) | Chi phi KCB | Kafka Event | invoice.finalized |
| M10 (Admin) | M13 (Integration) | Cau hinh tich hop | Internal API | Config changes |
| M16 (Security) | M13 (Integration) | Audit events | Kafka Event | All integration activities |
| M13 (Integration) | M2 (Scheduling) | SMS nhac hen | Internal API | Scheduled trigger |

### 7.2 Tich hop voi he thong ben ngoai

| He thong | Giao thuc | Dinh dang | Huong | Muc dich |
|---|---|---|---|---|
| CSDL quoc gia BYT | HTTPS/REST | XML (QCVN 01) | Outbound + Inbound | Gui/nhan benh an dien tu |
| BHXH Gateway | HTTPS/SOAP | XML 4210 | Outbound + Inbound | Claim BHYT, tra cuu the |
| VNeID | HTTPS/REST | JSON | Outbound | Push suc khoe dien tu |
| CDC Reporting | HTTPS/REST | JSON/XML | Outbound | Bao cao benh truyen nhiem |
| LIS (VD: Roche, Sysmex) | HL7 v2 (MLLP) / FHIR | HL7 v2 / FHIR JSON | Bidirectional | Chi dinh + ket qua XN |
| PACS (VD: Horos, DCM4CHEE) | DICOM / DICOMweb | DICOM / WADO-RS | Bidirectional | Chi dinh + anh CDHA |
| VNPay | HTTPS/REST | JSON | Outbound + Callback | Thanh toan |
| Momo | HTTPS/REST | JSON | Outbound + Callback | Thanh toan |
| SMS Gateway (Twilio/Viettel) | HTTPS/REST | JSON | Outbound | Gui SMS |
| Email (SendGrid/AWS SES) | HTTPS/REST | JSON | Outbound | Gui email |
| Keycloak | OpenID Connect | JSON (JWT) | Bidirectional | SSO, xac thuc |
| Azure AD / Google | OIDC / SAML 2.0 | JSON / XML | Federation | Identity Provider |
| LDAP / Active Directory | LDAP Protocol | LDAP | Inbound (sync) | Dong bo nguoi dung |

### 7.3 So do tich hop tong quan

```
                        +-----------------------+
                        |   CSDL Quoc gia BYT   |
                        | (QCVN 01-04:2025/BYT) |
                        +-----------+-----------+
                                    | XML (TLS 1.3 + PKI)
                                    |
+--------+  +---------+  +---------v---------+  +---------+  +-------+
| BHXH   |  | VNeID   |  |  INTEGRATION      |  |  CDC    |  | LDAP/ |
| Gateway|<>| Health  |<>|  GATEWAY SERVICE   |<>| Report  |<>| AD    |
| (4210) |  | Record  |  |  (NestJS)          |  | Portal  |  |       |
+--------+  +---------+  |                    |  +---------+  +-------+
                          | +----------------+ |
+--------+  +---------+  | | Kafka Consumer | |  +---------+
| LIS    |<>| PACS/   |<>| | Transformer    | |<>| VNPay/  |
| (HL7)  |  | RIS     |  | | Validator      | |  | Momo    |
+--------+  | (DICOM) |  | | Signer         | |  +---------+
            +---------+  | | Retry/DLQ      | |
                          | | Audit Logger   | |  +---------+
+--------+  +---------+  | +----------------+ |<>| SMS/    |
| FHIR   |<>| 3rd     |<>|                    |  | Email   |
| Client |  | Party   |  +---------+----------+  +---------+
+--------+  | API     |            |
            +---------+            | Kafka Events
                          +---------v----------+
                          |   EMR SaaS Core    |
                          | M1-M12, M14-M16    |
                          +--------------------+
```

---

## 8. Tuan thu & Quy dinh (Compliance & Regulations)

### 8.1 Quy dinh Viet Nam bat buoc

| Quy dinh | Noi dung lien quan Module 13 | Yeu cau cu the |
|---|---|---|
| **QCVN 01:2025/BYT** | Cau truc thong diep benh an dien tu | Tuan thu 29 mo hinh benh an, 137+ bang danh muc, XSD validation, XML encoding UTF-8 |
| **QCVN 02:2025/BYT** | Dong bo nhan luc y te | Cau truc NGUOI_HANH_NGHE, dong bo bac si/dieu duong voi CSDL quoc gia |
| **QCVN 03:2025/BYT** | Dong bo danh muc duoc | MA_THAM_CHIEU, dong bo thuoc, hoat chat, gia |
| **QCVN 04:2025/BYT** | Dong bo thiet bi y te | TBYT(S), bao cao thiet bi cho BYT |
| **ND 102/2025/ND-CP** | Quan ly du lieu y te | Chu ky so bat buoc, PKI certificate, HSM cho key storage |
| **ND 13/2023/ND-CP (PDPD)** | Bao ve du lieu ca nhan | DPIA bat buoc cho module tich hop, consent truoc khi chia se, thong bao vi pham 72h |
| **ND 53/2022/ND-CP** | Data localization | Du lieu benh nhan Viet Nam PHAI co ban sao tren server tai Viet Nam |
| **TT 46/2018/TT-BYT** | Ho so benh an dien tu | Chu ky so, luu tru, dinh dang benh an dien tu |
| **TT 48/2017/TT-BYT** | Trich chuyen du lieu BHYT | Quy dinh viec gui du lieu KCB BHYT |
| **TT 13/2025/TT-BYT** | Huong dan HSBA dien tu | Huong dan trien khai cu the |
| **QD 130/QD-BYT** | Chuan dau ra BHYT | Dinh dang XML 4210 (cap nhat QD 4750, QD 3176) |
| **QD 7603/QD-BYT** | Bo ma danh muc dung chung | Ma dich vu, thuoc, VTYT cho BHXH |
| **QD 4400/QD-BYT** | ICD-10 Viet Nam | Bang phan loai benh quoc te |
| **QD 384/QD-BYT** | Ma co so KCB | Nguyen tac cap ma 5 ky tu |
| **QD 1332/QD-BYT** | So suc khoe dien tu VNeID | Tich hop so suc khoe tren VNeID |
| **QD 3680/QD-BHXH** | Cau truc thong diep BHXH | Quy dinh ky thuat trao doi du lieu voi CSDL quoc gia ve Bao hiem |
| **Luat Giao dich dien tu 20/2023** | Chu ky so | Gia tri phap ly cua chu ky so, yeu cau PKI |
| **Luat An ninh mang 2018** | Data localization | Luu tru du lieu trong nuoc |
| **Luat KCB 15/2023/QH15** | Ho so benh an dien tu | Quy dinh ve HSBA dien tu, trach nhiem phap ly |

### 8.2 Chuan quoc te

| Chuan | Phien ban | Ap dung trong Module 13 |
|---|---|---|
| **HL7 FHIR** | R4 (4.0.1) | FHIR API Server, FHIR Bulk Export, Patient Portal API |
| **HL7 v2** | 2.5.1 | Tich hop LIS, PACS/RIS (ADT, ORM, ORU, SIU) |
| **DICOM** | 3.0 | DICOM Gateway, DICOMweb (WADO-RS) |
| **ICD-10** | 2019 (WHO) + VN adaption | Ma hoa chan doan |
| **LOINC** | 2.74+ | Ma hoa xet nghiem |
| **SNOMED CT** | 2024-01 | Thuat ngu y te (optional) |
| **OpenID Connect** | 1.0 | SSO, xac thuc |
| **SAML** | 2.0 | Federation voi IdP ben ngoai |
| **OAuth** | 2.0 | Bao ve API, API key management |
| **OpenAPI** | 3.0 | Tai lieu API |

### 8.3 Yeu cau bao mat cu the cho Module 13

| Yeu cau | Chi tiet |
|---|---|
| Ma hoa truyen tai | TLS 1.3+ cho moi ket noi ra ngoai. Certificate pinning cho national endpoints. |
| Ma hoa luu tru | AES-256 cho request/response payload trong integration log. |
| Chu ky so | PKI certificate (RSA-SHA256 minimum) tu CA Viet Nam (VNPT-CA, Viettel-CA, FPT-CA). Certificate lu trong HSM. |
| Xac thuc API | OAuth 2.0 Bearer Token cho FHIR API. API Key + HMAC cho webhook. Certificate-based cho national gateways. |
| Tenant isolation | Moi giao dich tich hop PHAI gan tenant_id. Khong cho phep cross-tenant query trong integration log. |
| Audit trail | Immutable log cho moi giao dich. Luu tru toi thieu 5 nam. |
| Rate limiting | Redis-based sliding window. Cau hinh theo tenant/endpoint/API key. |
| IP restriction | Whitelist IP cho national gateway callbacks. |
| DPIA | Bat buoc thuc hien DPIA cho moi loai tich hop xu ly du lieu benh nhan (ND 13/2023). |

---

## 9. Tieu chi Nghiem thu (Acceptance Criteria)

### 9.1 Tieu chi nghiem thu tong the

| # | Tieu chi | Muc tieu | Do uu tien |
|---|---|---|---|
| AC-01 | Gui claim BHXH thanh cong | Ty le gui thanh cong > 95% (sau khi validate) | Bat buoc (MVP) |
| AC-02 | Tra cuu the BHYT | Thoi gian phan hoi < 3s, chinh xac 100% | Bat buoc (MVP) |
| AC-03 | QCVN 01 XSD validation | 100% thong diep pass XSD validation truoc khi gui | Bat buoc |
| AC-04 | Code table dong bo | 137+ bang danh muc dong bo, chenh lech < 24h | Bat buoc |
| AC-05 | FHIR Capability Statement | /metadata tra ve day du | Bat buoc (Phase 6) |
| AC-06 | FHIR search | Tat ca search parameter chuan hoat dong dung | Bat buoc (Phase 6) |
| AC-07 | HL7 v2 messaging | Gui/nhan ADT, ORM, ORU, SIU thanh cong | Bat buoc (Phase 4) |
| AC-08 | LIS integration | Chi dinh → Ket qua E2E < 5 phut (sau khi LIS xu ly) | Bat buoc (Phase 4) |
| AC-09 | PACS/DICOM | Xem anh DICOM trong EMR < 5s | Bat buoc (Phase 4) |
| AC-10 | SSO | Dang nhap E2E < 3s, logout SSO hoat dong | Bat buoc (MVP) |
| AC-11 | SMS delivery | Ty le gui thanh cong > 98% | Bat buoc (MVP) |
| AC-12 | Email delivery | Ty le gui thanh cong > 99% | Bat buoc (MVP) |
| AC-13 | Webhook delivery | Ty le gui thanh cong > 95% (sau retry) | Bat buoc (Phase 6) |
| AC-14 | Rate limiting | Chung thuc rate limit hoat dong chinh xac (> nguong → HTTP 429) | Bat buoc (Phase 6) |
| AC-15 | Circuit breaker | Mo/dong chinh xac khi endpoint down/khoi phuc | Bat buoc |
| AC-16 | DLQ | Message that bai khong bi mat, co the review va gui lai | Bat buoc |
| AC-17 | Audit log | 100% giao dich tich hop duoc ghi log | Bat buoc (MVP) |
| AC-18 | Tenant isolation | 0 vu cross-tenant data leak trong integration | Bat buoc |
| AC-19 | Chu ky so | 100% thong diep gui CSDL QG/BHXH co chu ky so hop le | Bat buoc |
| AC-20 | Data import | Import 10,000 ban ghi benh nhan < 30 phut | Bat buoc (Phase 5) |
| AC-21 | FHIR Bulk Export | Export 100,000 resources < 60 phut | Bat buoc (Phase 7) |
| AC-22 | Hieu nang API | FHIR API P95 latency < 500ms cho single resource read | Bat buoc |
| AC-23 | Kha dung | Integration Gateway uptime > 99.5% | Bat buoc |

### 9.2 Tieu chi nghiem thu theo Phase

#### MVP (Sprint 9) — 6 tinh nang

| Tinh nang | Tieu chi cu the |
|---|---|
| #6 Cong BHXH | Gui claim XML 4210 thanh cong. Validate XSD. Ky so. Retry khi loi. Theo doi trang thai. |
| #9 Cong bao hiem | Tra cuu the BHYT online. Cache 30 phut. Fallback thu cong. |
| #11 SMS Gateway | Gui SMS nhac hen. Failover 2 nha cung cap. Opt-out. Log. |
| #12 Email | Gui email xac nhan. Template tuy chinh. Unsubscribe. |
| #13 SSO | Dang nhap Keycloak. JWT token. Refresh token. Logout SSO. |
| #24 Audit log | Ghi log moi giao dich BHXH. Immutable. Tim kiem. |

#### Phase 4 (Aug-Sep 2026) — 4 tinh nang

| Tinh nang | Tieu chi cu the |
|---|---|
| #1 HL7 v2 | Gui/nhan ADT, ORM, ORU qua MLLP. ACK handling. |
| #3 LIS | Chi dinh XN → LIS. Ket qua → EMR. Critical value alert. |
| #4 PACS/RIS | Chi dinh CDHA → RIS. Bao cao → EMR. DICOM Viewer. |
| #5 DICOM Gateway | Nhan anh DICOM tu modality. Luu PACS. Lien ket benh nhan. |
| #23 Retry/Circuit Breaker | Retry exponential. Circuit breaker mo/dong. DLQ. |

#### Phase 5-6 (Oct-Nov 2026) — 10 tinh nang

| Tinh nang | Tieu chi cu the |
|---|---|
| #2 FHIR R4 API | 10 resource types. Search. Pagination. Capability Statement. |
| #7 CDC Reporting | Bao cao benh truyen nhiem. Realtime + batch. |
| #8 He thong duoc | Dong bo danh muc thuoc. Kiem tra dang ky luu hanh. |
| #10 Cong thanh toan | VNPay + Momo. QR Pay. Doi soat. Idempotent. |
| #14 IdP | LDAP sync. SAML 2.0. Federation. |
| #18 Open API | REST API. OAuth 2.0. Rate limiting. Swagger doc. Sandbox. |
| #19 Data import | CSV/Excel import. Mapping. Validation. Preview. Rollback. |
| #20 Data export | CSV/Excel/PDF/JSON/FHIR. Async. Encrypted. |
| #21 Webhook | Event subscription. HMAC-SHA256. Retry. Dashboard. |
| #22 Rate limiting & monitoring | Sliding window. Dashboard. Alert. |

#### Phase 7 (Nov-Dec 2026) — 5 tinh nang

| Tinh nang | Tieu chi cu the |
|---|---|
| #15 MPI | Deterministic + probabilistic matching. Merge/unmerge. |
| #16 HIE | FHIR document exchange. Consent-based. Audit. |
| #17 IoT | Bluetooth/WiFi device pairing. Vital signs streaming. |
| #25 FHIR Bulk Export | System + Patient level. NDJSON. Async. |

### 9.3 Tieu chi phi chuc nang

| Tieu chi | Gia tri muc tieu |
|---|---|
| Hieu nang (Performance) | API response P95 < 500ms (single). Batch 100 records < 30s. |
| Kha dung (Availability) | Integration Gateway uptime > 99.5% |
| Kha nang mo rong (Scalability) | Ho tro 1000 concurrent integration messages |
| Bao mat (Security) | TLS 1.3, AES-256, PKI, RBAC, audit trail |
| Kha nang phuc hoi (Recoverability) | DLQ, retry, circuit breaker. RTO < 15 phut. RPO < 5 phut. |
| Kha nang giam sat (Observability) | Dashboard realtime. Alert < 1 phut khi co su co. |

---

## 10. Phu luc (Appendices)

### Phu luc A: Mapping Khoa/Chuyen khoa → Loai Benh an (QCVN 01)

| Khoa / Chuyen khoa | Loai benh an | Ma |
|---|---|---|
| Noi khoa | Benh an noi khoa | BA-01 |
| Ngoai khoa | Benh an ngoai khoa | BA-02 |
| San khoa | Benh an san khoa | BA-03 |
| Nhi khoa | Benh an nhi khoa | BA-04 |
| So sinh | Benh an so sinh | BA-05 |
| Phu khoa | Benh an phu khoa | BA-06 |
| Bong | Benh an bong | BA-07 |
| Ung buou | Benh an ung buou | BA-08 |
| Tam than | Benh an tam than | BA-09 |
| Da lieu | Benh an da lieu | BA-10 |
| Mat | Benh an mat | BA-11 |
| Rang ham mat (RHM) | Benh an RHM | BA-12 |
| Tai mui hong (TMH) | Benh an TMH | BA-13 |
| Phuc hoi chuc nang (PHCN) | Benh an PHCN | BA-14 |
| PHCN chuyen khoa nhi | Benh an PHCN nhi | BA-15 |
| Ngoai tru chung | Benh an ngoai tru chung | BA-16 |
| Ngoai tru mat | Benh an ngoai tru mat | BA-17 |
| Ngoai tru RHM | Benh an ngoai tru RHM | BA-18 |
| Ngoai tru PHCN | Benh an ngoai tru PHCN | BA-19 |
| Cap cuu | Benh an cap cuu | BA-20 |
| Cap cuu ngoai vien | Benh an cap cuu ngoai vien | BA-21 |
| Tuyen xa/phuong | Benh an tuyen xa phuong | BA-22 |
| Mat — Lac van nhan | CK Mat (Lac) | CK-01 |
| Mat — Chan thuong | CK Mat (Chan thuong) | CK-02 |
| Mat — Glocom | CK Mat (Glocom) | CK-03 |
| Mat — The thuy tinh | CK Mat (TTT) | CK-04 |
| Mat — Day mat | CK Mat (Day mat) | CK-05 |
| Mat — Ban phan truoc | CK Mat (BPT) | CK-06 |
| Mat — Phau thuat khuc xa | CK Mat (PTKX) | CK-07 |

### Phu luc B: Danh muc Code Table chinh (C1-C137+)

| Ma bang | Ten | Nguon |
|---|---|---|
| C1 | Loai benh an | QCVN 01:2025/BYT |
| C2 | Thoi diem tu vong | QCVN 01:2025/BYT |
| C3 | Gioi tinh | QCVN 109:2017/BTTTT |
| C4 | Dan toc (54 dan toc) | QCVN 109:2017/BTTTT |
| C5 | Doi tuong KCB | QD 824/QD-BYT |
| C6 | Nghe nghiep | QD 34/2020/QD-TTg |
| C7 | Tiep nhan tu | QCVN 01:2025/BYT |
| C8 | Quoc tich | QCVN 109:2017/BTTTT |
| C9 | Ly do ra vien | QCVN 01:2025/BYT |
| C10 | Thu thuat/Phau thuat | QD 7603/QD-BYT |
| C11-C20 | Ma ICD-10 | QD 4400/QD-BYT |
| C21-C30 | Ma dich vu ky thuat | QD 7603/QD-BYT |
| C31-C50 | Ma thuoc | QD 130/QD-BYT |
| C51-C70 | Ma VTYT | ND 98/2021/ND-CP |
| C71-C90 | Ma xet nghiem | LOINC mapping |
| C91-C110 | Ma hanh chinh (Tinh/Xa) | Phu luc E (34 tinh moi) |
| C111-C137+ | Ma khac | QCVN 01:2025/BYT |

### Phu luc C: Mapping FHIR R4 Resource — Endpoints

| FHIR Resource | Endpoint | Methods | Search Parameters chinh |
|---|---|---|---|
| Patient | /fhir/r4/Patient | GET, POST, PUT | _id, identifier, name, birthdate, gender, address |
| Encounter | /fhir/r4/Encounter | GET, POST, PUT | _id, patient, date, status, class, type |
| Condition | /fhir/r4/Condition | GET, POST | _id, patient, encounter, code, clinical-status |
| Observation | /fhir/r4/Observation | GET, POST | _id, patient, encounter, code, category, date |
| MedicationRequest | /fhir/r4/MedicationRequest | GET, POST | _id, patient, encounter, medication, status |
| DiagnosticReport | /fhir/r4/DiagnosticReport | GET, POST | _id, patient, encounter, code, category, date |
| AllergyIntolerance | /fhir/r4/AllergyIntolerance | GET, POST | _id, patient, code, type, criticality |
| Immunization | /fhir/r4/Immunization | GET, POST | _id, patient, date, vaccine-code |
| Procedure | /fhir/r4/Procedure | GET, POST | _id, patient, encounter, code, date |
| DocumentReference | /fhir/r4/DocumentReference | GET, POST | _id, patient, type, date, category |

### Phu luc D: Webhook Events

| Event | Mo ta | Payload chinh |
|---|---|---|
| patient.created | Benh nhan moi duoc tao | patient_id, name, mrn |
| patient.updated | Thong tin benh nhan cap nhat | patient_id, changed_fields |
| encounter.created | Luot kham moi | encounter_id, patient_id, type |
| encounter.completed | Luot kham hoan tat | encounter_id, patient_id, diagnosis |
| lab_result.available | Ket qua XN co | order_id, patient_id, test_code, status |
| prescription.created | Don thuoc moi | prescription_id, patient_id, medications |
| appointment.created | Lich hen moi | appointment_id, patient_id, datetime, doctor |
| appointment.cancelled | Lich hen bi huy | appointment_id, reason |
| payment.completed | Thanh toan hoan tat | payment_id, invoice_id, amount, method |
| claim.status_changed | Trang thai claim BHXH thay doi | claim_id, old_status, new_status, reason |

### Phu luc E: Glossary (Tu dien thuat ngu)

| Thuat ngu | Giai thich |
|---|---|
| BHXH | Bao hiem Xa hoi Viet Nam |
| BHYT | Bao hiem Y te |
| BYT | Bo Y te |
| CCCD | Can cuoc cong dan |
| CDC | Trung tam Kiem soat Benh tat |
| CDHA | Chan doan Hinh anh |
| CSDL QG | Co so Du lieu Quoc gia |
| CSKCB | Co so Kham chua benh |
| DICOM | Digital Imaging and Communications in Medicine |
| DLQ | Dead Letter Queue |
| DMS | Drug Management System |
| FHIR | Fast Healthcare Interoperability Resources |
| HIE | Health Information Exchange |
| HL7 | Health Level Seven (chuan trao doi du lieu y te) |
| HSBA | Ho so Benh an |
| HSBADT | Ho so Benh an Dien tu |
| HSM | Hardware Security Module |
| ICD-10 | International Classification of Diseases, 10th Revision |
| LOINC | Logical Observation Identifiers Names and Codes |
| LIS | Laboratory Information System |
| MLLP | Minimal Lower Layer Protocol |
| MPI | Master Patient Index |
| NDJSON | Newline Delimited JSON |
| PACS | Picture Archiving and Communication System |
| PKI | Public Key Infrastructure |
| QCVN | Quy chuan Viet Nam |
| RIS | Radiology Information System |
| SCP | Service Class Provider (DICOM) |
| SNOMED CT | Systematized Nomenclature of Medicine — Clinical Terms |
| SSO | Single Sign-On |
| TTL | Time To Live |
| VNeID | Vietnam Electronic Identification |
| VTYT | Vat tu Y te |
| WADO | Web Access to DICOM Objects |
| XSD | XML Schema Definition |

### Phu luc F: Gia dinh va Rui ro

#### Gia dinh (Assumptions)
1. BHXH Gateway san sang tiep nhan ket noi tu he thong EMR SaaS (co tai khoan, certificate)
2. Benh vien co certificate PKI hop le tu CA Viet Nam
3. CSDL quoc gia BYT (QCVN 01) da co API san sang khi Phase 6 bat dau
4. LIS/PACS tai benh vien ho tro HL7 v2.5.1 hoac FHIR R4
5. Benh vien co ha tang mang dam bao ket noi on dinh voi cac gateway quoc gia

#### Rui ro (Risks)

| # | Rui ro | Xac suat | Tac dong | Giam thieu |
|---|---|---|---|---|
| R1 | BHXH Gateway thay doi format khong bao truoc | Trung binh | Cao | Adapter pattern, version-aware transformer |
| R2 | CSDL quoc gia BYT chua san sang khi can tich hop | Cao | Trung binh | Mock service, tich hop sau khi BYT san sang |
| R3 | LIS/PACS tai benh vien khong ho tro chuan HL7/FHIR | Trung binh | Cao | Custom adapter cho tung vendor, fallback manual entry |
| R4 | Certificate PKI het han khong duoc gia han kip | Thap | Cao | Auto-alert 30 ngay truoc, monitoring |
| R5 | Ma don vi hanh chinh thay doi (sap nhap tinh) | Thap | Trung binh | Code table diff-sync, admin override |
| R6 | Rate limit cua national gateway qua thap cho batch processing | Trung binh | Trung binh | Queue + throttle, gui ngoai gio cao diem |
| R7 | Cross-tenant data leak trong integration log | Thap | Rat cao | Tenant filter bat buoc moi query, security testing |

---

> **Tai lieu nay can duoc review boi:** Tech Lead EMR, Integration Gateway Engineer, DevOps Engineer, va dai dien BHXH/BYT (neu co).
>
> **Cac agent doc tai lieu nay:**
> - **UX-EMR** (tag: `ux-emr`, `requirements`): Thiet ke UI cho man hinh gui BHXH, audit log, cau hinh tich hop
> - **BE-EMR** (tag: `be-emr`, `api-requirements`): Thiet ke API cho Integration Gateway, FHIR Server, BHXH claim
> - **FE-EMR** (tag: `fe-emr`, `ui-requirements`): Implement UI BHXH, webhook dashboard, integration monitoring
> - **QA-EMR** (tag: `qa-emr`, `acceptance-criteria`): Viet test case cho 25 tinh nang, mock external services
> - **IG-EMR** (tag: `ig-emr`, `integration-spec`): Implement Integration Gateway Service, QCVN transformer, PKI signer
