# Module 6: Chan doan hinh anh (Imaging / Radiology)

> **Module**: 06 - Chan doan hinh anh
> **So luong tinh nang**: 20
> **Phase**: Post-MVP (Phase 4 — Aug-Sep 2026)
> **Tac gia**: BA-EMR Agent
> **Ngay tao**: 2026-03-17
> **Phien ban**: 1.0

---

## Muc luc

1. [Tong quan](#1-tong-quan)
2. [Tinh nang chi tiet](#2-tinh-nang-chi-tiet)
3. [Data Model](#3-data-model)
4. [API Endpoints](#4-api-endpoints)
5. [Business Rules](#5-business-rules)
6. [Wireframe Descriptions](#6-wireframe-descriptions)
7. [Integration Points](#7-integration-points)
8. [Non-functional Requirements](#8-non-functional-requirements)
9. [FHIR Resource Mapping](#9-fhir-resource-mapping)
10. [MVP vs Post-MVP](#10-mvp-vs-post-mvp)

---

## 1. Tong quan

### 1.1. Mo ta module

Module Chan doan hinh anh (CDHA) quan ly toan bo quy trinh tu khi bac si lam sang chi dinh chup (X-quang, CT, MRI, sieu am, ...) den khi bac si CDHA doc ket qua va tra ve ho so benh an dien tu. Module tich hop voi he thong PACS (Picture Archiving and Communication System) va su dung giao thuc DICOM (Digital Imaging and Communications in Medicine) de nhan, luu tru va hien thi hinh anh y khoa tren trinh duyet web.

Trong kien truc SaaS multi-tenant, moi tenant (benh vien/phong kham) co database rieng (database-per-tenant), dam bao cach ly du lieu hinh anh giua cac co so y te. Hinh anh DICOM duoc luu tru tren object storage (MinIO/S3) voi phan quyen theo tenant.

### 1.2. Stakeholders chinh

| Stakeholder | Vai tro | Muc do quan tam | Muc do anh huong | Moi quan tam chinh |
|---|---|---|---|---|
| Bac si lam sang | Nguoi chi dinh CDHA | Cao | Cao | Toc do chi dinh, xem ket qua nhanh |
| Bac si CDHA (Radiologist) | Doc va tra ket qua | Rat cao | Rat cao | Chat luong hinh anh, toc do doc, cong cu annotation |
| Ky thuat vien CDHA | Van hanh may chup | Cao | Trung binh | Nhan chi dinh, cap nhat trang thai, QC hinh anh |
| Dieu duong | Ho tro quy trinh | Trung binh | Thap | Theo doi trang thai chi dinh |
| Ke toan/Thu ngan | Thanh toan | Trung binh | Thap | Lien ket chi phi CDHA voi vien phi |
| Quan tri he thong | Cau hinh modality | Cao | Trung binh | Tich hop PACS, DICOM, quan ly may chup |
| Benh nhan | Xem ket qua | Trung binh | Thap | Xem ket qua CDHA tren Patient Portal |

### 1.3. Phu thuoc module khac

| Module phu thuoc | Diem lien ket | Loai phu thuoc |
|---|---|---|
| M1 — Quan ly benh nhan | Patient ID, demographics | Bat buoc — can co ho so benh nhan |
| M3 — Benh an dien tu | Encounter ID, chi dinh tu CPOE | Bat buoc — chi dinh phat sinh tu luot kham |
| M7 — Thanh toan | Service catalog, billing item | Bat buoc — tinh phi dich vu CDHA |
| M10 — Quan tri he thong | User, Role, Permission, Master data | Bat buoc — phan quyen va cau hinh |
| M13 — Tich hop | DICOM gateway, PACS connector, FHIR API | Bat buoc — tich hop ky thuat |
| M16 — Tuan thu & Bao mat | Audit trail, RBAC, encryption | Bat buoc — bao ve du lieu hinh anh |
| M5 — Xet nghiem | Tuong tu workflow chi dinh — tham chieu | Tham chieu — dung chung pattern |
| M12 — Cong benh nhan | Benh nhan xem ket qua CDHA | Tuy chon |

### 1.4. Workflow tong quan (As-Is vs To-Be)

**As-Is (Quy trinh giay / he thong cu):**
1. Bac si viet phieu chi dinh giay hoac tren HIS cu
2. Benh nhan mang phieu den phong CDHA, cho doi
3. Ky thuat vien nhan phieu, chup hinh (phim hoac DICOM local)
4. Bac si CDHA doc phim, viet bao cao tren giay hoac word
5. Ket qua duoc gui ve phong kham bang tay hoac scan
6. Bac si lam sang doc ket qua giay, dinh kem vao ho so

**To-Be (He thong EMR moi):**
1. Bac si tao chi dinh CDHA tren EMR (CPOE) — tu dong gui den phong CDHA
2. Benh nhan duoc thong bao, den phong CDHA theo hang doi dien tu
3. Ky thuat vien nhan worklist tu EMR, chup hinh — hinh anh tu dong gui ve PACS qua DICOM
4. Bac si CDHA mo DICOM viewer tren web, doc hinh, viet bao cao co cau truc, ky so
5. Bao cao duoc duyet (neu can) va tu dong gan vao encounter trong EMR
6. Bac si lam sang nhan thong bao, xem ket qua va hinh anh ngay tren EMR
7. Chi phi tu dong tinh vao vien phi, lien thong BHXH

```
[Bac si lam sang]
     |
     v
(1) Tao chi dinh CDHA (ServiceRequest)
     |
     v
(2) Hang doi CDHA (Worklist) <--- Kafka event: imaging.order.created
     |
     v
[Ky thuat vien CDHA]
     |
     v
(3) Xac nhan benh nhan & Chup hinh
     |
     v
(4) May chup gui hinh qua DICOM --> [PACS Server]
     |                                     |
     v                                     v
(5) Cap nhat trang thai "Da chup"    Luu tru hinh anh
     |
     v
[Bac si CDHA / Radiologist]
     |
     v
(6) Mo DICOM Viewer -- lay hinh tu PACS via DICOMweb (WADO-RS)
     |
     v
(7) Doc hinh, annotation, viet bao cao co cau truc
     |
     v
(8) Ky so bao cao --> Kafka event: imaging.report.completed
     |
     v
(9) [Truong khoa duyet] (neu can) --> Kafka event: imaging.report.approved
     |
     v
(10) Ket qua hien thi tren EMR cho bac si lam sang
     |
     v
(11) Chi phi --> Module Thanh toan (M7)
     |
     v
(12) Du lieu --> BHXH XML 4210 (M13)
```

---

## 2. Tinh nang chi tiet

### F6-01: Chi dinh CDHA

**Mo ta**: Bac si lam sang tao chi dinh chup X-quang, CT, MRI, sieu am, hoac cac ky thuat hinh anh khac tu man hinh kham benh (encounter).

**User Story**:
> **As a** Bac si dieu tri
> **I want to** chi dinh chup CDHA tu man hinh kham benh voi goi y tu danh muc dich vu
> **So that** chi dinh duoc gui dien tu den phong CDHA, khong can phieu giay

**Acceptance Criteria**:
- [ ] Tim kiem dich vu CDHA theo ten, ma dich vu, loai chup (X-ray, CT, MRI, US, mammography, DSA)
- [ ] Chon vi tri co the (body site) tu danh muc co cau truc (SNOMED CT body site codes)
- [ ] Nhap ly do chi dinh (clinical indication) — bat buoc
- [ ] Chon muc do uu tien: Thuong, Khan, Cap cuu
- [ ] Chon phong CDHA dich (neu co nhieu phong)
- [ ] Hien thi canh bao neu benh nhan co di ung thuoc can quang (contrast allergy)
- [ ] Hien thi canh bao neu benh nhan nu trong do tuoi mang thai (xac nhan truoc khi chup X-ray/CT)
- [ ] Hien thi lich su CDHA gan day cua benh nhan (tranh chup trung lap)
- [ ] Tu dong tao billing item khi chi dinh duoc xac nhan
- [ ] Chi dinh co trang thai ban dau: `DRAFT` -> `ACTIVE` khi xac nhan
- [ ] Ho tro chi dinh nhieu dich vu CDHA cung luc (combo order)
- [ ] Luu thong tin FHIR ServiceRequest
- [ ] Gui Kafka event `imaging.order.created` khi xac nhan chi dinh

**Business Rules**:
- BR-6-01-01: Chi bac si co quyen `imaging:order:create` moi duoc tao chi dinh CDHA
- BR-6-01-02: Chi dinh phai gan voi mot encounter dang hoat dong (status = `in-progress`)
- BR-6-01-03: Moi chi dinh phai co it nhat 1 dich vu CDHA va ly do chi dinh
- BR-6-01-04: Voi dich vu co su dung thuoc can quang (contrast), he thong bat buoc hien thi danh sach di ung va yeu cau bac si xac nhan
- BR-6-01-05: Voi benh nhan nu 15-55 tuoi, chup X-ray/CT/fluoroscopy: hien thi canh bao thai ky, bat buoc bac si tick xac nhan "Benh nhan khong mang thai" hoac "Da duoc bac si thong bao rui ro"
- BR-6-01-06: Chi dinh cap cuu (STAT) se duoc day len dau worklist cua phong CDHA

---

### F6-02: Quan ly modality

**Mo ta**: Quan tri vien cau hinh danh sach may chup hinh anh (modality) trong he thong, bao gom thong tin ky thuat DICOM AE Title, IP, port.

**User Story**:
> **As a** Quan tri vien he thong CDHA
> **I want to** dang ky va quan ly danh sach may chup (X-ray, CT, MRI, US, CR, DR, MG, RF)
> **So that** he thong biet may nao dang hoat dong, may nao bao tri, va cau hinh DICOM dung

**Acceptance Criteria**:
- [ ] CRUD may chup voi thong tin: ten may, loai modality (theo DICOM Modality code: CR, DX, CT, MR, US, MG, RF, XA, NM, PT), hang san xuat, model, so serial
- [ ] Cau hinh DICOM: AE Title, IP address, port, Transfer Syntax
- [ ] Cau hinh DICOM Worklist SCU/SCP
- [ ] Trang thai may: Hoat dong, Bao tri, Ngung hoat dong
- [ ] Gan may voi phong CDHA cu the
- [ ] Lich bao tri dinh ky (preventive maintenance schedule)
- [ ] Log hoat dong may: so ca chup/ngay, thoi gian hoat dong

**Business Rules**:
- BR-6-02-01: Chi role `admin` hoac `radiology_admin` duoc cau hinh modality
- BR-6-02-02: AE Title phai duy nhat trong pham vi tenant
- BR-6-02-03: Khong duoc xoa may dang co chi dinh chua hoan thanh — chi duoc chuyen trang thai "Ngung hoat dong"
- BR-6-02-04: Khi may chuyen sang "Bao tri", chi dinh moi se khong duoc phan bo vao may do

---

### F6-03: Quy trinh X-quang (Radiology Workflow)

**Mo ta**: Workflow toan trinh tu khi ky thuat vien nhan chi dinh, xac nhan benh nhan, thuc hien chup, den khi hinh anh duoc gui ve PACS.

**User Story**:
> **As a** Ky thuat vien CDHA
> **I want to** nhan worklist chi dinh, xac nhan benh nhan, thuc hien chup, va cap nhat trang thai
> **So that** quy trinh chup duoc theo doi dien tu, hinh anh tu dong luu vao PACS

**Acceptance Criteria**:
- [ ] Man hinh worklist hien thi danh sach chi dinh theo phong, sap xep theo muc do uu tien va thoi gian
- [ ] Loc worklist theo: ngay, loai chup, trang thai, bac si chi dinh, muc uu tien
- [ ] Ky thuat vien "Nhan" chi dinh — trang thai chuyen tu `ACTIVE` sang `IN_PROGRESS`
- [ ] Xac nhan danh tinh benh nhan (ten, ngay sinh, ma benh nhan) truoc khi chup
- [ ] Ghi nhan thong tin ky thuat chup: may su dung, thong so ky thuat (kV, mAs, slice thickness — tuy loai)
- [ ] Ghi nhan lieu phong xa (dose: DLP, CTDIvol) — bat buoc voi CT
- [ ] Cap nhat trang thai "Da chup" (`COMPLETED`) sau khi chup xong
- [ ] Hinh anh tu dong gui tu may chup den PACS qua DICOM C-STORE
- [ ] He thong xac nhan hinh anh da nhan tu PACS (DICOM Study Instance UID mapping)
- [ ] Ho tro ghi nhan chup lai (re-take) voi ly do
- [ ] Thoi gian TAT (Turnaround Time) bat dau tinh tu luc chi dinh duoc active

**Business Rules**:
- BR-6-03-01: Mot chi dinh chi duoc mot ky thuat vien "Nhan" tai mot thoi diem
- BR-6-03-02: Voi CT co contrast: phai co ghi nhan loai thuoc can quang, lieu, lot number truoc khi chup
- BR-6-03-03: Lieu phong xa phai duoc ghi nhan cho tat ca ca chup X-ray va CT (ALARA principle)
- BR-6-03-04: Neu hinh anh khong nhan duoc tu PACS trong vong 15 phut sau khi trang thai "Da chup", he thong tao alert cho ky thuat vien
- BR-6-03-05: Moi thao tac tren worklist deu ghi audit log

---

### F6-04: Bao cao X-quang (Radiology Report)

**Mo ta**: Bac si CDHA doc hinh anh va viet bao cao co cau truc (structured report), ho tro template theo loai chup va vi tri co the.

**User Story**:
> **As a** Bac si CDHA
> **I want to** doc hinh anh tren DICOM viewer va viet bao cao voi template co cau truc
> **So that** bao cao nhat quan, day du, va de truy xuat du lieu

**Acceptance Criteria**:
- [ ] Mo bao cao tu worklist — tu dong mo DICOM viewer ben canh form bao cao
- [ ] Chon template bao cao theo loai chup va vi tri co the (vi du: "X-quang nguc thang", "CT so nao co contrast", "MRI cot song that lung")
- [ ] Template bao cao co cau truc:
  - **Thong tin chi dinh**: benh nhan, bac si chi dinh, ly do, ngay chup
  - **Ky thuat**: loai chup, may, thong so ky thuat, contrast (neu co)
  - **Mo ta**: structured finding fields + free text
  - **Ket luan**: structured conclusion + ICD-10 code goi y
  - **De xuat**: goi y xet nghiem/chup bo sung neu can
- [ ] Ho tro auto-text / macro: phim tat de chen cum tu thuong dung (vi du: `.bt` -> "Bong tim khong to. Phe truong hai ben sang. Khong thay ton thuong nhu mo hoat dong.")
- [ ] Ho tro voice-to-text (tuy chon, giai doan sau)
- [ ] Ky so bao cao bang chu ky dien tu (Keycloak digital signature hoac USB token)
- [ ] Trang thai bao cao: `DRAFT` -> `PRELIMINARY` -> `FINAL` -> `AMENDED` / `CANCELLED`
- [ ] Khi bao cao chuyen sang `FINAL`, gui Kafka event `imaging.report.completed`
- [ ] Bao cao da FINAL chi duoc sua qua trang thai `AMENDED` voi ghi nhan ly do sua va version cu

**Business Rules**:
- BR-6-04-01: Chi bac si co quyen `imaging:report:create` va co chung chi hanh nghe CDHA moi duoc doc va tra ket qua
- BR-6-04-02: Bao cao FINAL bat buoc phai co chu ky so
- BR-6-04-03: Bao cao AMENDED phai giu lai toan bo version truoc do (version history)
- BR-6-04-04: Thoi gian doc bao cao (TAT) duoc theo doi: muc tieu < 2h voi thuong, < 30 phut voi khan, < 15 phut voi cap cuu
- BR-6-04-05: Bao cao phai tuan thu TT 46/2018 ve ho so benh an dien tu (dinh dang, noi dung, luu tru)

---

### F6-05: Trinh xem hinh anh (DICOM Viewer)

**Mo ta**: Web-based DICOM viewer cho phep xem hinh anh y khoa truc tiep tren trinh duyet, khong can cai dat phan mem.

**User Story**:
> **As a** Bac si (lam sang hoac CDHA)
> **I want to** xem hinh anh DICOM tren trinh duyet web voi cac cong cu do luong va dieu chinh
> **So that** toi co the chan doan ma khong can phan mem DICOM doc lap

**Acceptance Criteria**:
- [ ] Hien thi hinh anh DICOM 2D (CR, DX, CT, MR, US, MG)
- [ ] Cong cu co ban:
  - Window/Level (do sang/do tuong phan)
  - Zoom, Pan, Rotate, Flip
  - Invert (am ban)
  - Scroll qua cac slice (CT, MRI)
  - Cine mode (play qua cac slice tu dong)
- [ ] Cong cu do luong:
  - Do khoang cach (distance)
  - Do goc (angle)
  - Do dien tich (area — ellipse, freehand ROI)
  - Hounsfield Unit (HU) value tai diem click (CT)
- [ ] Hien thi DICOM tags: ten benh nhan, ngay chup, modality, body part, institution
- [ ] Ho tro MPR (Multiplanar Reconstruction) cho CT/MRI: axial, sagittal, coronal
- [ ] Ho tro hang study, hang series (study list, series thumbnails)
- [ ] Preloading: tai truoc cac slice de scroll muot
- [ ] Ho tro full-screen mode
- [ ] Responsive — toi thieu hoat dong tren tablet (iPad)
- [ ] Lay hinh tu PACS qua DICOMweb WADO-RS (RESTful)
- [ ] Toi uu hieu nang: Progressive loading, caching client-side (IndexedDB/Cache API)

**Ghi chu ky thuat**:
- Su dung thu vien OHIF Viewer (open-source) hoac Cornerstone.js lam DICOM rendering engine
- OHIF Viewer tich hop san voi DICOMweb va ho tro extension
- Hinh anh lay tu PACS thong qua DICOMweb proxy (backend NestJS lam gateway, them authentication va tenant isolation)

**Business Rules**:
- BR-6-05-01: Viewer chi hien thi hinh anh thuoc benh nhan ma user co quyen truy cap (RBAC + tenant isolation)
- BR-6-05-02: Khong cho phep download hinh anh DICOM goc tru khi co quyen `imaging:dicom:export`
- BR-6-05-03: Moi lan truy cap viewer phai ghi audit log (ai xem, benh nhan nao, thoi gian nao)
- BR-6-05-04: Watermark thong tin tenant tren hinh anh khi export/print

---

### F6-06: Tich hop DICOM

**Mo ta**: He thong nhan hinh anh tu may chup thong qua giao thuc DICOM, bao gom C-STORE (nhan hinh), MWL (Modality Worklist), va C-FIND (truy van).

**User Story**:
> **As a** Quan tri he thong
> **I want to** cau hinh ket noi DICOM giua may chup va he thong EMR/PACS
> **So that** hinh anh tu dong truyen tu may chup ve luu tru ma khong can thao tac thu cong

**Acceptance Criteria**:
- [ ] Ho tro DICOM services:
  - **C-STORE SCP**: Nhan hinh anh tu may chup
  - **C-FIND SCP**: Tra loi truy van tu may chup/PACS
  - **C-MOVE SCU**: Yeu cau chuyen hinh anh tu PACS
  - **MWL SCP (Modality Worklist)**: Cung cap worklist cho may chup
- [ ] Ho tro DICOMweb:
  - **WADO-RS**: Lay hinh anh theo RESTful
  - **STOW-RS**: Gui hinh anh qua REST
  - **QIDO-RS**: Truy van hinh anh qua REST
- [ ] Tu dong mapping Study Instance UID voi chi dinh trong EMR (Accession Number matching)
- [ ] Validation DICOM header: kiem tra Patient ID, Accession Number khop voi chi dinh
- [ ] Xu ly DICOM mismatches: alert khi Patient ID tren hinh khong khop voi chi dinh
- [ ] Ho tro DICOM TLS (Encryption in transit cho DICOM traffic)
- [ ] Log tat ca giao dich DICOM (gui/nhan/loi)

**Business Rules**:
- BR-6-06-01: Moi hinh anh nhan duoc phai duoc mapping voi mot chi dinh CDHA hop le trong he thong
- BR-6-06-02: Hinh anh khong mapping duoc (orphan images) se vao hang doi "Unmatched" de ky thuat vien xu ly thu cong
- BR-6-06-03: DICOM traffic phai duoc ma hoa (DICOM TLS) khi truyen qua mang
- BR-6-06-04: Trong kien truc multi-tenant, moi tenant co DICOM AE Title prefix rieng de dam bao cach ly

---

### F6-07: Tich hop PACS

**Mo ta**: Ket noi voi he thong PACS (Picture Archiving and Communication System) de luu tru va truy xuat hinh anh y khoa.

**User Story**:
> **As a** Quan tri he thong
> **I want to** ket noi EMR voi PACS server (Orthanc, DCM4CHEE, hoac cloud PACS)
> **So that** hinh anh duoc luu tru tap trung, truy xuat nhanh, va du phong an toan

**Acceptance Criteria**:
- [ ] Ho tro ket noi voi PACS pho bien:
  - **Orthanc** (open-source, recommended cho self-hosted)
  - **DCM4CHEE** (open-source Java-based)
  - **Cloud PACS** (Google Cloud Healthcare API, AWS HealthImaging)
- [ ] Cau hinh PACS connection: URL, AE Title, port, authentication
- [ ] Test connection tu man hinh admin
- [ ] Tu dong routing hinh anh tu DICOM receiver den PACS
- [ ] Truy xuat hinh anh tu PACS qua DICOMweb (WADO-RS)
- [ ] Health check PACS connection (tu dong retry khi mat ket noi)
- [ ] Ho tro nhieu PACS cho mot tenant (primary + archive)
- [ ] Multi-tenant PACS isolation: moi tenant co prefix/partition rieng trong PACS

**Ghi chu kien truc**:
```
[May chup] --DICOM C-STORE--> [DICOM Router (NestJS service)]
                                        |
                                        v
                               [PACS Server (Orthanc)]
                                        |
                                        v
                      [DICOMweb Proxy (NestJS)] <--- [DICOM Viewer (OHIF)]
                               |
                               v
                      [Object Storage (MinIO/S3)]
                      (long-term archive)
```

**Business Rules**:
- BR-6-07-01: Hinh anh goc (DICOM) phai luu tren PACS — EMR chi luu metadata va reference (Study Instance UID, WADO-RS URL)
- BR-6-07-02: Backup hinh anh PACS dinh ky (RPO < 24h)
- BR-6-07-03: PACS connection bi mat: he thong cache metadata local va retry, bac si van xem duoc bao cao text
- BR-6-07-04: Cloud PACS phai dam bao du lieu luu tai Viet Nam (data localization theo ND 53/2022)

---

### F6-08: Ghi chu tren hinh anh (Annotation)

**Mo ta**: Bac si co the ve, do, danh dau va ghi chu tren hinh anh DICOM. Annotations duoc luu rieng (overlay), khong lam thay doi hinh anh goc.

**User Story**:
> **As a** Bac si CDHA
> **I want to** danh dau va ghi chu tren hinh anh de chi ro vi tri ton thuong
> **So that** bac si lam sang de dang nhan biet vi tri bat thuong khi doc ket qua

**Acceptance Criteria**:
- [ ] Cong cu annotation:
  - Arrow (mui ten chi vi tri)
  - Circle/Ellipse (khoanh vung ton thuong)
  - Freehand drawing
  - Text label (ghi chu)
  - Measurement lines (do kich thuoc ton thuong)
  - Angle measurement
  - Bidirectional measurement (do 2 chieu)
- [ ] Luu annotation theo DICOM SR (Structured Report) hoac DICOM Presentation State
- [ ] Annotations duoc luu rieng (overlay layer), khong thay doi pixel data goc
- [ ] Moi user co the tao annotation rieng, xem annotation cua nguoi khac
- [ ] Ho tro hien/an annotation layer
- [ ] Annotation gan voi bao cao CDHA tuong ung

**Business Rules**:
- BR-6-08-01: Annotation cua bao cao FINAL khong duoc xoa — chi an di hoac them moi
- BR-6-08-02: Audit log ghi nhan moi tao/sua/xoa annotation
- BR-6-08-03: Annotations phai luu kem thong tin: ai tao, thoi gian, series/instance UID

---

### F6-09: So sanh hinh anh (Image Comparison)

**Mo ta**: Cho phep dat 2 hoac nhieu study canh nhau de so sanh (vi du: truoc va sau dieu tri, theo doi tien trien benh).

**User Story**:
> **As a** Bac si
> **I want to** dat hinh anh chup truoc va sau dieu tri canh nhau
> **So that** toi co the danh gia tien trien benh hoac hieu qua dieu tri

**Acceptance Criteria**:
- [ ] Chon 2 hoac nhieu study cua cung benh nhan de so sanh
- [ ] Layout so sanh: 1x2, 2x2, 1x3 (cau hinh duoc)
- [ ] Dong bo (sync) Window/Level, Zoom, Pan giua cac viewport
- [ ] Dong bo scroll position (crosshair reference) giua CT/MRI series
- [ ] Hien thi ngay chup, khoang cach thoi gian giua 2 study
- [ ] Ho tro overlay annotations tu ca 2 study

**Business Rules**:
- BR-6-09-01: Chi duoc so sanh hinh anh cua cung benh nhan (RBAC check)
- BR-6-09-02: Ghi audit log khi truy cap hinh anh de so sanh

---

### F6-10: Dinh kem hinh anh vao benh an

**Mo ta**: Gan hinh anh CDHA (tham chieu DICOM study hoac ket qua PDF) vao ho so benh an dien tu cua benh nhan.

**User Story**:
> **As a** Bac si lam sang
> **I want to** xem hinh anh va ket qua CDHA truc tiep trong benh an
> **So that** toi co day du thong tin de ra quyet dinh lam sang

**Acceptance Criteria**:
- [ ] Bao cao CDHA FINAL tu dong gan vao encounter tuong ung
- [ ] Hien thi thumbnail hinh anh key image trong tab CDHA cua benh an
- [ ] Click thumbnail mo DICOM viewer day du
- [ ] Hien thi bao cao CDHA (structured text) trong benh an
- [ ] Timeline benh nhan hien thi cac su kien CDHA
- [ ] Ho tro dinh kem hinh anh non-DICOM (anh chup dien thoai, scan phim cu) dang JPEG/PNG — luu tren object storage

**Business Rules**:
- BR-6-10-01: Chi hinh anh/bao cao co trang thai FINAL moi duoc hien thi chinh thuc trong benh an
- BR-6-10-02: Bao cao PRELIMINARY co the hien thi nhung phai danh dau ro "KET QUA SO BO — CHUA DUYET"
- BR-6-10-03: Hinh anh non-DICOM phai duoc ky thuat vien hoac bac si xac nhan truoc khi gan vao benh an

---

### F6-11: Duyet bao cao CDHA

**Mo ta**: Quy trinh phe duyet ket qua CDHA boi bac si cap cao hoac truong khoa truoc khi tra ve bac si lam sang.

**User Story**:
> **As a** Truong khoa CDHA
> **I want to** duyet bao cao cua bac si CDHA truoc khi tra ket qua
> **So that** dam bao chat luong va do chinh xac cua bao cao

**Acceptance Criteria**:
- [ ] Cau hinh: bat/tat quy trinh duyet theo tenant (co benh vien khong yeu cau duyet)
- [ ] Cau hinh: bac si nao can duyet (bac si tap su, bac si < 5 nam kinh nghiem)
- [ ] Nguoi duyet xem bao cao va hinh anh, co the:
  - Phe duyet (APPROVE) — trang thai chuyen FINAL
  - Tu choi (REJECT) — tra ve bac si viet bao cao voi ghi chu
  - Yeu cau sua (REQUEST_AMENDMENT) — tra ve voi noi dung can sua
- [ ] Thong bao realtime (WebSocket/Kafka) cho bac si khi bao cao bi tu choi
- [ ] Dashboard duyet: danh sach bao cao cho duyet, filter theo ngay, bac si, loai chup

**Business Rules**:
- BR-6-11-01: Truong khoa/nguoi duyet phai co quyen `imaging:report:approve`
- BR-6-11-02: Nguoi duyet khong duoc la nguoi viet bao cao (separation of duties) — tru truong hop tenant cau hinh cho phep
- BR-6-11-03: Bao cao bi tu choi >= 3 lan tao alert cho quan ly chat luong
- BR-6-11-04: Ghi nhan thoi gian duyet (approval TAT)

---

### F6-12: Canh bao nguy hiem (Critical Finding Alert)

**Mo ta**: He thong canh bao tuc thi khi bac si CDHA phat hien ket qua bat thuong nguy hiem can xu ly cap cuu.

**User Story**:
> **As a** Bac si CDHA
> **I want to** danh dau ket qua nguy hiem va he thong tu dong thong bao cho bac si dieu tri
> **So that** benh nhan duoc xu tri kip thoi, tranh cham tre nguy hiem

**Acceptance Criteria**:
- [ ] Bac si CDHA tick "Ket qua nguy hiem" (Critical Finding) khi viet bao cao
- [ ] Chon loai canh bao tu danh muc critical findings (vi du: xuat huyet nao, tran khi mang phoi, phình dong mach chu, gãy xuong co di lech...)
- [ ] He thong gui thong bao ngay lap tuc cho:
  - Bac si chi dinh (in-app notification + push)
  - Dieu duong phu trach benh nhan
  - Truong khoa lam sang (neu bac si chi dinh khong response trong 15 phut)
- [ ] Bat buoc ghi nhan thoi gian bac si lam sang nhan va xac nhan doc canh bao
- [ ] Neu khong co ai xac nhan trong 30 phut: escalation den cap tren (configurable)
- [ ] Dashboard critical findings: theo doi tinh trang tat ca canh bao chua duoc xu ly

**Business Rules**:
- BR-6-12-01: Critical finding alert KHONG duoc bi chan boi bat ky cau hinh thong bao nao cua user
- BR-6-12-02: Toan bo quy trinh canh bao phai ghi audit log voi timestamp chinh xac (thoi gian phat hien, thoi gian gui, thoi gian nhan, thoi gian xu tri)
- BR-6-12-03: Thoi gian tu phat hien den thong bao < 1 phut
- BR-6-12-04: Bao cao co critical finding duoc uu tien duyet truoc (neu co quy trinh duyet)
- BR-6-12-05: Tuan thu quy dinh Luat Kham benh, chua benh 2023 ve trach nhiem thong bao ket qua bat thuong

---

### F6-13: Trang thai chi dinh (Order Status Tracking)

**Mo ta**: Theo doi toan bo vong doi cua chi dinh CDHA tu luc tao den khi co ket qua.

**User Story**:
> **As a** Bac si lam sang
> **I want to** theo doi trang thai chi dinh CDHA toi da chi dinh
> **So that** toi biet khi nao ket qua san sang de xem

**Acceptance Criteria**:
- [ ] Cac trang thai chi dinh:
  - `DRAFT` — Nhap, chua gui
  - `ACTIVE` — Da gui den phong CDHA
  - `ACCEPTED` — Ky thuat vien da nhan
  - `IN_PROGRESS` — Dang thuc hien chup
  - `COMPLETED` — Da chup xong, cho doc ket qua
  - `REPORTED` — Da co bao cao (PRELIMINARY hoac FINAL)
  - `CANCELLED` — Da huy
- [ ] Hien thi trang thai realtime tren man hinh kham benh (encounter)
- [ ] Icon mau sac phan biet trang thai (xanh, vang, do, xam)
- [ ] Timeline chi dinh: thoi gian tung trang thai
- [ ] Tinh TAT (Turnaround Time) tu `ACTIVE` den `REPORTED`
- [ ] Filter danh sach chi dinh theo trang thai, ngay, bac si, phong

**Business Rules**:
- BR-6-13-01: Trang thai chi chuyen tien (khong lui) tru truong hop CANCELLED
- BR-6-13-02: Chi duoc huy chi dinh khi trang thai la `DRAFT` hoac `ACTIVE` (chua chup)
- BR-6-13-03: Huy chi dinh da `ACCEPTED` tro di can duoc truong khoa phe duyet
- BR-6-13-04: Moi thay doi trang thai gui Kafka event `imaging.order.status_changed`

---

### F6-14: Thanh toan CDHA

**Mo ta**: Lien ket chi phi dich vu CDHA voi he thong thanh toan (Module 7 — Billing).

**User Story**:
> **As a** Nhan vien thu ngan
> **I want to** chi phi CDHA tu dong duoc tinh vao vien phi cua benh nhan
> **So that** khong bi sot chi phi va thanh toan chinh xac

**Acceptance Criteria**:
- [ ] Khi chi dinh CDHA duoc xac nhan (ACTIVE), tu dong tao billing item trong Module 7
- [ ] Bang gia dich vu CDHA: theo doi tuong (BHYT, vien phi, dich vu), theo loai chup, theo vung chup
- [ ] Ho tro gia goi (package): vi du CT 128 slice bung co contrast = chup + thuoc can quang + vat tu
- [ ] Lien ket ma dich vu BHXH cho cac dich vu CDHA co BHYT chi tra
- [ ] Khi huy chi dinh chua chup: tu dong huy billing item
- [ ] Khi huy chi dinh da chup: yeu cau phe duyet huy chi phi
- [ ] Bao cao doanh thu CDHA theo: ngay, loai chup, bac si chi dinh, phong, doi tuong thanh toan

**Business Rules**:
- BR-6-14-01: Gia dich vu CDHA phai tuan theo bang gia do co so y te phe duyet
- BR-6-14-02: Dich vu BHYT phai dung ma dich vu theo danh muc dung chung (QD 7603/QD-BYT)
- BR-6-14-03: Phu thu ngoai gio/ngay le tinh tu dong theo cau hinh cua tenant
- BR-6-14-04: Khong cho phep huy chi phi cua chi dinh da co ket qua FINAL ma khong co phe duyet cap truong khoa

---

### F6-15: Phan tich CDHA (Analytics)

**Mo ta**: Thong ke va bao cao hoat dong CDHA: so luong ca chup, thoi gian doc, cong suat may, chat luong bao cao.

**User Story**:
> **As a** Truong khoa CDHA
> **I want to** xem dashboard thong ke hoat dong khoa CDHA
> **So that** toi co the quan ly hieu suat va phan bo nguon luc hop ly

**Acceptance Criteria**:
- [ ] Dashboard bao gom:
  - So ca chup theo ngay/tuan/thang, phan theo loai chup
  - TAT trung binh: tu chi dinh den co ket qua
  - Cong suat may chup (so ca/may/ngay)
  - Hieu suat bac si doc: so bao cao/ngay, TAT doc trung binh
  - Ty le critical findings
  - Ty le chup lai (re-take rate) — chi so chat luong
  - Ty le bao cao bi tu choi khi duyet
- [ ] Loc theo khoang thoi gian, loai chup, bac si, phong
- [ ] Export bao cao ra PDF, Excel
- [ ] KPI alerts: canh bao khi TAT vuot muc tieu hoac re-take rate cao

**Business Rules**:
- BR-6-15-01: Chi role `radiology_admin` hoac `department_head` truy cap duoc analytics
- BR-6-15-02: Du lieu analytics chi trong pham vi tenant (multi-tenant isolation)
- BR-6-15-03: Du lieu duoc aggregate — khong hien thi thong tin ca nhan benh nhan trong dashboard

---

### F6-16: Luu tru hinh anh (Image Archive)

**Mo ta**: Luu tru hinh anh DICOM dai han, ho tro phan tang luu tru (tiered storage) va lifecycle management.

**User Story**:
> **As a** Quan tri he thong
> **I want to** cau hinh chinh sach luu tru hinh anh DICOM dai han
> **So that** hinh anh duoc bao quan theo quy dinh phap luat va toi uu chi phi luu tru

**Acceptance Criteria**:
- [ ] Tiered storage:
  - **Hot** (0-6 thang): PACS primary — SSD, truy xuat nhanh
  - **Warm** (6-24 thang): Object storage (MinIO/S3) — Standard tier
  - **Cold** (>24 thang): Object storage — Infrequent Access / Glacier
- [ ] Tu dong chuyen hinh anh giua cac tier theo chinh sach (lifecycle policy)
- [ ] Khi truy xuat hinh anh cold: tu dong restore va thong bao khi san sang (co the mat vai phut)
- [ ] Thong ke dung luong luu tru theo tenant, theo loai chup
- [ ] Ho tro nen hinh anh (DICOM lossless compression: JPEG2000 lossless, JPEG-LS)
- [ ] Canh bao khi dung luong gan dat quota cua tenant

**Business Rules**:
- BR-6-16-01: Hinh anh DICOM phai luu tru toi thieu theo quy dinh:
  - Benh an noi tru: 20 nam (TT 46/2018)
  - Benh an ngoai tru: 15 nam
  - Hinh anh ung thu: vinh vien (theo quy dinh rieng)
- BR-6-16-02: Khong duoc xoa hinh anh khi chua het thoi han luu tru
- BR-6-16-03: Hinh anh phai luu tai Viet Nam (data localization — ND 53/2022)
- BR-6-16-04: Ma hoa AES-256 cho hinh anh at rest
- BR-6-16-05: Backup hinh anh RPO < 24h, RTO < 4h

---

### F6-17: Chia se hinh anh

**Mo ta**: Chia se hinh anh CDHA cho bac si khac (hoi chan), benh nhan, hoac co so y te khac.

**User Story**:
> **As a** Bac si
> **I want to** chia se hinh anh va ket qua CDHA cho bac si khac hoac benh nhan
> **So that** phuc vu hoi chan, chuyen vien, hoac benh nhan tu theo doi

**Acceptance Criteria**:
- [ ] Chia se noi bo: chon bac si trong he thong, gui link xem hinh anh (in-app)
- [ ] Chia se benh nhan: benh nhan xem hinh anh va bao cao tren Patient Portal (Module 12)
- [ ] Chia se ben ngoai: tao secure link (time-limited, password-protected) de gui qua email/Zalo
  - Link het han sau 7 ngay (configurable)
  - Yeu cau xac thuc (OTP hoac mat khau)
  - Gioi han so lan truy cap (configurable)
- [ ] Export hinh anh:
  - DICOM file (cho chuyen vien, burn CD)
  - JPEG/PNG key images (cho tham khao)
  - PDF bao cao kem hinh anh
- [ ] Ghi nhan moi lan chia se trong audit log

**Business Rules**:
- BR-6-17-01: Chia se ben ngoai phai co su dong y cua benh nhan (consent) hoac ly do y te chinh dang
- BR-6-17-02: Link chia se phai tu dong het han va khong the truy cap sau khi expire
- BR-6-17-03: DICOM export phai loai bo hoac ma hoa thong tin dinh danh benh nhan (de-identification) khi chia se cho muc dich nghien cuu
- BR-6-17-04: Moi file export phai co watermark: ten benh vien, ngay export, muc dich
- BR-6-17-05: Tuan thu ND 13/2023 ve bao ve du lieu ca nhan khi chia se hinh anh

---

### F6-18: Kiem soat chat luong (Quality Control)

**Mo ta**: Quy trinh QC hinh anh va bao cao CDHA de dam bao chat luong dich vu.

**User Story**:
> **As a** Truong khoa CDHA / QC officer
> **I want to** danh gia chat luong hinh anh va bao cao dinh ky
> **So that** duy tri tieu chuan chat luong va cai tien lien tuc

**Acceptance Criteria**:
- [ ] QC hinh anh:
  - Ky thuat vien tu danh gia chat luong hinh anh truoc khi gui bac si doc (Dat / Khong dat / Chup lai)
  - Tieu chi QC: do phan giai, positioning, exposure, motion artifact, co the parts visible
  - Ghi nhan ly do khi hinh anh khong dat (positioning sai, benh nhan cu dong, ky thuat khong phu hop...)
- [ ] QC bao cao:
  - Random audit bao cao (lay mau dinh ky de review)
  - Checklist QC bao cao: day du thong tin, mo ta chinh xac, ket luan ro rang, ICD-10 phu hop
  - Ghi nhan ket qua QC: Dat / Can cai thien / Khong dat
- [ ] Bao cao QC dinh ky:
  - Ty le hinh anh khong dat / chup lai theo ky thuat vien, may chup
  - Ty le bao cao can cai thien theo bac si
  - Xu huong chat luong theo thoi gian
- [ ] Tich hop voi he thong phan hoi noi bo (feedback loop)

**Business Rules**:
- BR-6-18-01: Hinh anh bi danh gia "Khong dat" phai duoc chup lai truoc khi gui bac si doc
- BR-6-18-02: Bac si co > 10% bao cao bi danh gia "Khong dat" trong thang: tu dong tao canh bao cho truong khoa
- BR-6-18-03: Ket qua QC duoc luu tru va tham chieu khi danh gia nhan su

---

### F6-19: Nhat ky kiem soat (Audit Log)

**Mo ta**: Ghi lai toan bo thao tac lien quan den CDHA: chi dinh, chup, doc, duyet, xem, chia se, sua, huy.

**User Story**:
> **As a** Quan tri he thong / Compliance officer
> **I want to** truy xuat nhat ky thao tac CDHA bat ky luc nao
> **So that** tuan thu quy dinh phap luat va dieu tra khi co su co

**Acceptance Criteria**:
- [ ] Ghi nhan tat ca cac thao tac:
  - Tao/sua/huy chi dinh
  - Nhan/thuc hien chup
  - Mo xem hinh anh (ai, luc nao, benh nhan nao, tu IP nao)
  - Tao/sua/duyet/tu choi bao cao
  - Chia se/export hinh anh
  - Thay doi cau hinh modality, PACS
- [ ] Thong tin moi ban ghi audit:
  - Timestamp (UTC + timezone)
  - User ID, username, role
  - Tenant ID
  - Action type
  - Resource type + resource ID
  - Patient ID (neu lien quan)
  - IP address, User-Agent
  - Chi tiet thay doi (old value vs new value cho update)
- [ ] Tim kiem audit log theo: thoi gian, user, benh nhan, loai thao tac
- [ ] Audit log bat bien (immutable) — ghi mot lan, khong sua, khong xoa
- [ ] Luu tru audit log toi thieu 20 nam (theo TT 46/2018)
- [ ] Export audit log ra CSV/PDF cho bao cao tuan thu

**Business Rules**:
- BR-6-19-01: Audit log luu tren Elasticsearch (tach rieng voi database chinh)
- BR-6-19-02: Khong ai duoc quyen xoa hoac sua audit log (ke ca super admin)
- BR-6-19-03: Audit log phai duoc backup rieng voi RPO < 1h
- BR-6-19-04: Truy cap audit log chi danh cho role `admin`, `compliance_officer`, `auditor`

---

### F6-20: Xuat ket qua (Export Report)

**Mo ta**: Xuat bao cao CDHA ra dinh dang PDF de in hoac gui cho benh nhan/co so y te khac.

**User Story**:
> **As a** Bac si CDHA hoac Le tan
> **I want to** in hoac xuat ket qua CDHA ra PDF
> **So that** benh nhan co ban ket qua giay hoac gui cho co so y te khac

**Acceptance Criteria**:
- [ ] Export PDF bao gom:
  - Header: logo benh vien, ten co so, dia chi, so dien thoai
  - Thong tin benh nhan: ten, ma BN, ngay sinh, gioi tinh
  - Thong tin chi dinh: bac si chi dinh, ngay chi dinh, ly do
  - Ky thuat chup: loai chup, may, thong so ky thuat
  - Noi dung bao cao: mo ta, ket luan
  - Key images (hinh anh dai dien)
  - Chu ky so bac si doc va nguoi duyet
  - Barcode/QR code lien ket ve ket qua dien tu
- [ ] Template PDF theo mau quy dinh cua co so y te (configurable per tenant)
- [ ] Ho tro in nhieu ban (ban benh nhan, ban luu ho so, ban gui BHXH)
- [ ] Export hang loat (batch export) cho bao cao trong ngay
- [ ] Tuy chon: co/khong kem hinh anh trong PDF
- [ ] PDF/A format cho luu tru dai han

**Business Rules**:
- BR-6-20-01: Chi xuat bao cao co trang thai FINAL hoac AMENDED
- BR-6-20-02: PDF phai co watermark: "BAN SAO" neu in them ban ngoai ban goc
- BR-6-20-03: QR code tren PDF lien ket den bao cao dien tu de xac thuc tinh xac thuc
- BR-6-20-04: Moi lan export/in phai ghi audit log

---

## 3. Data Model

### 3.1. Entity Relationship Diagram (Mo ta)

```
ImagingOrder (chi dinh CDHA)
├── 1:N  ImagingOrderItem (cac dich vu trong chi dinh)
├── 1:N  ImagingOrderStatusHistory (lich su trang thai)
├── 1:1  ImagingStudy (mapping voi DICOM Study)
│        ├── 1:N  ImagingSeries (DICOM Series)
│        │        └── 1:N  ImagingInstance (DICOM Instance/Image)
│        └── 1:N  ImagingAnnotation (ghi chu tren hinh)
├── 1:1  ImagingReport (bao cao CDHA)
│        ├── 1:N  ImagingReportVersion (phien ban bao cao)
│        └── 1:1  ImagingReportApproval (phe duyet)
├── N:1  Encounter (luot kham)
├── N:1  Patient (benh nhan)
├── N:1  Practitioner (bac si chi dinh)
└── 1:1  BillingItem (chi phi)

Modality (may chup)
├── N:1  Department (khoa CDHA)
└── 1:N  ModalityMaintenanceLog

ImagingQualityControl (QC hinh anh va bao cao)
ImagingCriticalAlert (canh bao ket qua nguy hiem)
ImagingShareLink (lien ket chia se)
```

### 3.2. Data Dictionary

#### 3.2.1. ImagingOrder

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID co so y te (multi-tenant) |
| order_number | VARCHAR(20) | Co | Ma chi dinh (auto-generated, unique per tenant) |
| accession_number | VARCHAR(20) | Co | Ma DICOM Accession Number (mapping voi PACS) |
| patient_id | UUID | Co | FK -> Patient |
| encounter_id | UUID | Co | FK -> Encounter |
| requesting_practitioner_id | UUID | Co | FK -> Practitioner (bac si chi dinh) |
| priority | ENUM | Co | `ROUTINE`, `URGENT`, `STAT` |
| status | ENUM | Co | `DRAFT`, `ACTIVE`, `ACCEPTED`, `IN_PROGRESS`, `COMPLETED`, `REPORTED`, `CANCELLED` |
| clinical_indication | TEXT | Co | Ly do chi dinh / chan doan lam sang |
| pregnancy_confirmed | BOOLEAN | Khong | Xac nhan khong mang thai (nu, chup X-ray/CT) |
| contrast_allergy_acknowledged | BOOLEAN | Khong | Bac si da doc canh bao di ung can quang |
| notes | TEXT | Khong | Ghi chu bo sung |
| cancelled_reason | TEXT | Khong | Ly do huy (khi status = CANCELLED) |
| cancelled_by | UUID | Khong | Nguoi huy |
| created_at | TIMESTAMP | Co | Ngay tao |
| updated_at | TIMESTAMP | Co | Ngay cap nhat |
| created_by | UUID | Co | Nguoi tao |

#### 3.2.2. ImagingOrderItem

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| order_id | UUID | Co | FK -> ImagingOrder |
| service_id | UUID | Co | FK -> ServiceCatalog (danh muc dich vu CDHA) |
| modality_type | VARCHAR(10) | Co | Ma DICOM modality: CR, DX, CT, MR, US, MG, RF, XA, NM, PT |
| body_site_code | VARCHAR(20) | Khong | SNOMED CT body site code |
| body_site_display | VARCHAR(100) | Khong | Ten vi tri co the (tieng Viet) |
| laterality | ENUM | Khong | `LEFT`, `RIGHT`, `BILATERAL`, `NA` |
| contrast_required | BOOLEAN | Co | Co can thuoc can quang khong |
| contrast_type | VARCHAR(100) | Khong | Loai thuoc can quang (neu co) |
| quantity | INTEGER | Co | So luong (thuong = 1) |
| unit_price | DECIMAL(15,2) | Co | Don gia |
| bhyt_code | VARCHAR(20) | Khong | Ma dich vu BHXH |
| bhyt_price | DECIMAL(15,2) | Khong | Gia BHYT |

#### 3.2.3. ImagingStudy

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID co so y te |
| order_id | UUID | Co | FK -> ImagingOrder |
| study_instance_uid | VARCHAR(128) | Co | DICOM Study Instance UID (unique globally) |
| study_date | DATE | Co | Ngay chup |
| study_time | TIME | Khong | Gio chup |
| study_description | VARCHAR(255) | Khong | Mo ta study |
| modality_id | UUID | Khong | FK -> Modality (may da chup) |
| performing_technician_id | UUID | Khong | FK -> Practitioner (ky thuat vien) |
| number_of_series | INTEGER | Khong | So series |
| number_of_instances | INTEGER | Khong | So hinh anh |
| pacs_location | VARCHAR(500) | Co | URL DICOMweb de truy xuat study (WADO-RS) |
| radiation_dose_dlp | DECIMAL(10,2) | Khong | Lieu phong xa DLP (mGy.cm) — CT |
| radiation_dose_ctdivol | DECIMAL(10,2) | Khong | CTDIvol (mGy) — CT |
| contrast_used | BOOLEAN | Khong | Co dung can quang khong |
| contrast_agent | VARCHAR(100) | Khong | Thuoc can quang su dung |
| contrast_volume_ml | DECIMAL(5,1) | Khong | The tich can quang (ml) |
| contrast_lot_number | VARCHAR(50) | Khong | So lo thuoc can quang |
| storage_tier | ENUM | Co | `HOT`, `WARM`, `COLD` |
| retake_count | INTEGER | Co | So lan chup lai (default 0) |
| retake_reason | TEXT | Khong | Ly do chup lai |
| image_quality_status | ENUM | Khong | `PASSED`, `FAILED`, `PENDING_REVIEW` |
| created_at | TIMESTAMP | Co | Thoi diem nhan study |

#### 3.2.4. ImagingReport

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID co so y te |
| order_id | UUID | Co | FK -> ImagingOrder |
| study_id | UUID | Co | FK -> ImagingStudy |
| reporting_practitioner_id | UUID | Co | FK -> Practitioner (bac si doc) |
| status | ENUM | Co | `DRAFT`, `PRELIMINARY`, `FINAL`, `AMENDED`, `CANCELLED` |
| version | INTEGER | Co | So phien ban (tang khi amended) |
| template_id | UUID | Khong | FK -> ReportTemplate |
| findings | JSONB | Co | Mo ta (structured + free text) |
| conclusion | TEXT | Co | Ket luan |
| impression | TEXT | Khong | Nhan dinh tong quat |
| recommendation | TEXT | Khong | De xuat |
| icd10_codes | JSONB | Khong | Danh sach ma ICD-10 lien quan |
| is_critical | BOOLEAN | Co | Co phai ket qua nguy hiem khong (default false) |
| critical_finding_type | VARCHAR(100) | Khong | Loai critical finding |
| digital_signature | TEXT | Khong | Chu ky so cua bac si |
| signed_at | TIMESTAMP | Khong | Thoi diem ky |
| approved_by | UUID | Khong | FK -> Practitioner (nguoi duyet) |
| approved_at | TIMESTAMP | Khong | Thoi diem duyet |
| rejection_reason | TEXT | Khong | Ly do tu choi (neu bi tu choi) |
| created_at | TIMESTAMP | Co | Ngay tao |
| updated_at | TIMESTAMP | Co | Ngay cap nhat |
| finalized_at | TIMESTAMP | Khong | Thoi diem trang thai FINAL |

#### 3.2.5. Modality

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID co so y te |
| name | VARCHAR(100) | Co | Ten may |
| modality_type | VARCHAR(10) | Co | Loai: CR, DX, CT, MR, US, MG, RF, XA |
| manufacturer | VARCHAR(100) | Khong | Hang san xuat |
| model | VARCHAR(100) | Khong | Model |
| serial_number | VARCHAR(100) | Khong | So serial |
| ae_title | VARCHAR(16) | Co | DICOM AE Title (max 16 chars per DICOM standard) |
| ip_address | VARCHAR(45) | Co | IP address may chup |
| port | INTEGER | Co | DICOM port |
| department_id | UUID | Co | FK -> Department |
| room | VARCHAR(50) | Khong | Phong dat may |
| status | ENUM | Co | `ACTIVE`, `MAINTENANCE`, `INACTIVE` |
| last_maintenance_date | DATE | Khong | Ngay bao tri gan nhat |
| next_maintenance_date | DATE | Khong | Ngay bao tri tiep theo |
| created_at | TIMESTAMP | Co | Ngay tao |

#### 3.2.6. ImagingCriticalAlert

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID co so y te |
| report_id | UUID | Co | FK -> ImagingReport |
| patient_id | UUID | Co | FK -> Patient |
| alert_type | VARCHAR(100) | Co | Loai canh bao |
| severity | ENUM | Co | `CRITICAL`, `HIGH` |
| reported_by | UUID | Co | Bac si CDHA phat hien |
| reported_at | TIMESTAMP | Co | Thoi diem phat hien |
| notified_practitioners | JSONB | Co | Danh sach bac si duoc thong bao [{id, notified_at, channel}] |
| acknowledged_by | UUID | Khong | Bac si lam sang xac nhan |
| acknowledged_at | TIMESTAMP | Khong | Thoi diem xac nhan |
| escalated | BOOLEAN | Co | Da escalate chua (default false) |
| escalated_at | TIMESTAMP | Khong | Thoi diem escalate |
| escalated_to | UUID | Khong | Nguoi duoc escalate |
| resolution_notes | TEXT | Khong | Ghi chu xu ly |
| resolved_at | TIMESTAMP | Khong | Thoi diem xu ly xong |

#### 3.2.7. ImagingShareLink

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID co so y te |
| study_id | UUID | Co | FK -> ImagingStudy |
| report_id | UUID | Khong | FK -> ImagingReport |
| share_type | ENUM | Co | `INTERNAL`, `PATIENT`, `EXTERNAL` |
| shared_by | UUID | Co | Nguoi chia se |
| shared_to_user_id | UUID | Khong | Nguoi nhan (internal) |
| shared_to_email | VARCHAR(255) | Khong | Email nguoi nhan (external) |
| access_token | VARCHAR(255) | Co | Token truy cap (hashed) |
| password_hash | VARCHAR(255) | Khong | Mat khau truy cap (external) |
| expires_at | TIMESTAMP | Co | Thoi diem het han |
| max_access_count | INTEGER | Khong | So lan truy cap toi da |
| current_access_count | INTEGER | Co | So lan da truy cap (default 0) |
| include_images | BOOLEAN | Co | Bao gom hinh anh DICOM |
| include_report | BOOLEAN | Co | Bao gom bao cao |
| consent_recorded | BOOLEAN | Co | Da ghi nhan dong y benh nhan |
| is_active | BOOLEAN | Co | Con hieu luc (default true) |
| created_at | TIMESTAMP | Co | Ngay tao |

### 3.3. Index Strategy

```sql
-- ImagingOrder
CREATE INDEX idx_imaging_order_tenant_status ON imaging_order(tenant_id, status);
CREATE INDEX idx_imaging_order_patient ON imaging_order(tenant_id, patient_id);
CREATE INDEX idx_imaging_order_encounter ON imaging_order(tenant_id, encounter_id);
CREATE INDEX idx_imaging_order_accession ON imaging_order(tenant_id, accession_number);
CREATE INDEX idx_imaging_order_created ON imaging_order(tenant_id, created_at DESC);

-- ImagingStudy
CREATE UNIQUE INDEX idx_imaging_study_uid ON imaging_study(study_instance_uid);
CREATE INDEX idx_imaging_study_order ON imaging_study(order_id);
CREATE INDEX idx_imaging_study_date ON imaging_study(tenant_id, study_date DESC);

-- ImagingReport
CREATE INDEX idx_imaging_report_status ON imaging_report(tenant_id, status);
CREATE INDEX idx_imaging_report_practitioner ON imaging_report(tenant_id, reporting_practitioner_id);
CREATE INDEX idx_imaging_report_critical ON imaging_report(tenant_id, is_critical) WHERE is_critical = true;

-- ImagingCriticalAlert
CREATE INDEX idx_critical_alert_unresolved ON imaging_critical_alert(tenant_id, resolved_at) WHERE resolved_at IS NULL;

-- Modality
CREATE UNIQUE INDEX idx_modality_ae_title ON modality(tenant_id, ae_title);
```

---

## 4. API Endpoints

### 4.1. Imaging Orders

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| POST | `/api/v1/imaging/orders` | Tao chi dinh CDHA | doctor |
| GET | `/api/v1/imaging/orders` | Danh sach chi dinh (co filter) | doctor, nurse, technician, radiologist |
| GET | `/api/v1/imaging/orders/:id` | Chi tiet chi dinh | doctor, nurse, technician, radiologist |
| PATCH | `/api/v1/imaging/orders/:id` | Cap nhat chi dinh (khi DRAFT) | doctor |
| POST | `/api/v1/imaging/orders/:id/activate` | Xac nhan chi dinh (DRAFT -> ACTIVE) | doctor |
| POST | `/api/v1/imaging/orders/:id/cancel` | Huy chi dinh | doctor, dept_head |
| GET | `/api/v1/imaging/orders/:id/status-history` | Lich su trang thai | doctor, nurse, technician, radiologist |

### 4.2. Worklist

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/imaging/worklist` | Worklist phong CDHA (filter: department, modality, priority, status) | technician, radiologist |
| POST | `/api/v1/imaging/worklist/:orderId/accept` | Nhan chi dinh | technician |
| POST | `/api/v1/imaging/worklist/:orderId/start` | Bat dau chup (IN_PROGRESS) | technician |
| POST | `/api/v1/imaging/worklist/:orderId/complete` | Hoan thanh chup (COMPLETED) | technician |

### 4.3. Studies & Images

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/imaging/studies` | Danh sach studies (filter: patient, date, modality) | doctor, radiologist |
| GET | `/api/v1/imaging/studies/:id` | Chi tiet study (metadata) | doctor, radiologist |
| GET | `/api/v1/imaging/studies/:id/viewer-url` | URL mo DICOM viewer | doctor, radiologist |
| GET | `/api/v1/imaging/patients/:patientId/studies` | Lich su CDHA benh nhan | doctor, radiologist |

### 4.4. DICOMweb Proxy

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/dicomweb/studies` | QIDO-RS: truy van studies | doctor, radiologist |
| GET | `/api/v1/dicomweb/studies/:studyUID` | WADO-RS: lay study | doctor, radiologist |
| GET | `/api/v1/dicomweb/studies/:studyUID/series/:seriesUID` | WADO-RS: lay series | doctor, radiologist |
| GET | `/api/v1/dicomweb/studies/:studyUID/series/:seriesUID/instances/:instanceUID` | WADO-RS: lay instance | doctor, radiologist |
| POST | `/api/v1/dicomweb/studies` | STOW-RS: luu study (tu DICOM router) | system |

### 4.5. Reports

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| POST | `/api/v1/imaging/reports` | Tao bao cao | radiologist |
| GET | `/api/v1/imaging/reports` | Danh sach bao cao (filter) | doctor, radiologist |
| GET | `/api/v1/imaging/reports/:id` | Chi tiet bao cao | doctor, radiologist |
| PATCH | `/api/v1/imaging/reports/:id` | Cap nhat bao cao (khi DRAFT/PRELIMINARY) | radiologist |
| POST | `/api/v1/imaging/reports/:id/preliminary` | Chuyen PRELIMINARY | radiologist |
| POST | `/api/v1/imaging/reports/:id/finalize` | Chuyen FINAL (kem chu ky so) | radiologist |
| POST | `/api/v1/imaging/reports/:id/amend` | Sua bao cao da FINAL | radiologist |
| POST | `/api/v1/imaging/reports/:id/approve` | Duyet bao cao | dept_head, senior_radiologist |
| POST | `/api/v1/imaging/reports/:id/reject` | Tu choi bao cao | dept_head, senior_radiologist |
| GET | `/api/v1/imaging/reports/:id/versions` | Lich su phien ban | radiologist, dept_head |
| GET | `/api/v1/imaging/reports/:id/export/pdf` | Xuat PDF | doctor, radiologist, receptionist |

### 4.6. Report Templates

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/imaging/report-templates` | Danh sach template | radiologist |
| POST | `/api/v1/imaging/report-templates` | Tao template | radiologist, admin |
| PUT | `/api/v1/imaging/report-templates/:id` | Cap nhat template | radiologist, admin |
| DELETE | `/api/v1/imaging/report-templates/:id` | Xoa template | admin |

### 4.7. Critical Alerts

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/imaging/critical-alerts` | Danh sach canh bao | doctor, radiologist, dept_head |
| POST | `/api/v1/imaging/critical-alerts/:id/acknowledge` | Xac nhan da doc | doctor |
| POST | `/api/v1/imaging/critical-alerts/:id/resolve` | Danh dau da xu ly | doctor |

### 4.8. Modalities

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/imaging/modalities` | Danh sach may chup | admin, technician |
| POST | `/api/v1/imaging/modalities` | Them may chup | admin |
| PUT | `/api/v1/imaging/modalities/:id` | Cap nhat may | admin |
| PATCH | `/api/v1/imaging/modalities/:id/status` | Doi trang thai may | admin |
| POST | `/api/v1/imaging/modalities/:id/test-connection` | Test ket noi DICOM | admin |

### 4.9. Sharing

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| POST | `/api/v1/imaging/shares` | Tao link chia se | doctor, radiologist |
| GET | `/api/v1/imaging/shares` | Danh sach link da chia se | doctor, radiologist |
| DELETE | `/api/v1/imaging/shares/:id` | Thu hoi link chia se | doctor, radiologist |
| GET | `/api/v1/public/imaging/shares/:token` | Truy cap link chia se (public, co auth) | public |

### 4.10. Analytics

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/imaging/analytics/volume` | Thong ke so ca chup | dept_head, admin |
| GET | `/api/v1/imaging/analytics/tat` | Thong ke TAT | dept_head, admin |
| GET | `/api/v1/imaging/analytics/modality-utilization` | Cong suat may | dept_head, admin |
| GET | `/api/v1/imaging/analytics/radiologist-performance` | Hieu suat bac si | dept_head, admin |
| GET | `/api/v1/imaging/analytics/quality` | Chi so chat luong (re-take, rejection) | dept_head, admin |
| GET | `/api/v1/imaging/analytics/critical-findings` | Thong ke critical findings | dept_head, admin |

### 4.11. Kafka Events (Asynchronous)

| Event | Producer | Consumer(s) | Mo ta |
|---|---|---|---|
| `imaging.order.created` | Imaging Service | Worklist Service, Billing Service | Chi dinh CDHA moi |
| `imaging.order.status_changed` | Imaging Service | Notification Service, EMR Service | Trang thai chi dinh thay doi |
| `imaging.order.cancelled` | Imaging Service | Billing Service | Chi dinh bi huy |
| `imaging.study.received` | DICOM Router | Imaging Service | PACS nhan study moi |
| `imaging.report.completed` | Imaging Service | EMR Service, Notification Service | Bao cao hoan thanh |
| `imaging.report.approved` | Imaging Service | EMR Service, Notification Service | Bao cao duoc duyet |
| `imaging.critical_alert.created` | Imaging Service | Notification Service (high priority) | Canh bao nguy hiem |
| `imaging.critical_alert.escalated` | Imaging Service | Notification Service | Escalation |

---

## 5. Business Rules

### 5.1. Quy tac chung

| ID | Quy tac | Muc do | Ly do |
|---|---|---|---|
| BR-6-G01 | Moi chi dinh CDHA phai gan voi encounter dang hoat dong | Bat buoc | Dam bao truy vet nguon goc chi dinh |
| BR-6-G02 | Moi hinh anh DICOM phai mapping voi chi dinh hop le | Bat buoc | Du lieu toan ven |
| BR-6-G03 | Bao cao FINAL phai co chu ky so | Bat buoc | TT 46/2018, Luat KCB 2023 |
| BR-6-G04 | Bao cao da FINAL chi sua qua AMENDED (giu version cu) | Bat buoc | Dam bao tinh toan ven, phap ly |
| BR-6-G05 | Moi thao tac phai ghi audit log | Bat buoc | ND 13/2023, TT 46/2018 |
| BR-6-G06 | Du lieu chi truy cap trong pham vi tenant | Bat buoc | Multi-tenant isolation |
| BR-6-G07 | Hinh anh luu tru toi thieu theo quy dinh (15-20 nam) | Bat buoc | TT 46/2018 |
| BR-6-G08 | Hinh anh phai luu tru tai Viet Nam | Bat buoc | ND 53/2022 |

### 5.2. Quy tac an toan benh nhan

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-6-S01 | Canh bao di ung can quang | Hien thi canh bao khi chi dinh dich vu co contrast cho benh nhan co tien su di ung |
| BR-6-S02 | Canh bao thai ky | Nu 15-55 tuoi, chup X-ray/CT: bat buoc xac nhan tinh trang thai |
| BR-6-S03 | Lieu phong xa | Bat buoc ghi nhan lieu phong xa cho X-ray va CT (nguyen tac ALARA) |
| BR-6-S04 | Critical finding < 1 phut | Canh bao ket qua nguy hiem phai gui trong vong 1 phut |
| BR-6-S05 | Xac nhan danh tinh | Ky thuat vien phai xac nhan danh tinh benh nhan truoc khi chup (patient verification) |
| BR-6-S06 | Thuoc can quang tracking | Ghi nhan loai, lieu, so lo thuoc can quang cho moi ca chup co contrast |

### 5.3. Quy tac nghiep vu

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-6-B01 | Trang thai tien toi | Chi dinh chi chuyen tien (DRAFT->ACTIVE->ACCEPTED->IN_PROGRESS->COMPLETED->REPORTED), tru CANCELLED |
| BR-6-B02 | Huy chi dinh da nhan | Chi dinh da ACCEPTED tro di can phe duyet truong khoa de huy |
| BR-6-B03 | Separation of duties | Nguoi viet bao cao va nguoi duyet bao cao phai la 2 nguoi khac nhau (configurable) |
| BR-6-B04 | TAT monitoring | Theo doi TAT: Thuong < 2h, Khan < 30p, Cap cuu < 15p |
| BR-6-B05 | Auto-billing | Chi dinh ACTIVE tu dong tao billing item; huy chi dinh chua chup tu dong huy billing |
| BR-6-B06 | BHYT validation | Dich vu BHYT phai dung ma danh muc dung chung (QD 7603/QD-BYT) |

---

## 6. Wireframe Descriptions

### 6.1. Man hinh Chi dinh CDHA (F6-01)

**Vi tri**: Trong man hinh encounter (kham benh) > Tab "Chi dinh" > Button "Chi dinh CDHA"

**Layout**:
- **Header**: Thong tin benh nhan (ten, ma BN, tuoi, gioi tinh, di ung — hien thi noi bat neu co di ung can quang)
- **Phan chinh**:
  - **Tim kiem dich vu**: Search bar voi autocomplete, filter theo loai modality (X-ray, CT, MRI, US, Other)
  - **Danh sach dich vu da chon**: Table voi cot: STT, Ten dich vu, Loai, Vi tri co the (dropdown SNOMED), Ben (Trai/Phai/2 ben), Contrast (toggle), Ghi chu
  - **Ly do chi dinh**: Text area (bat buoc)
  - **Muc uu tien**: Radio buttons — Thuong / Khan / Cap cuu
  - **Phong CDHA dich**: Dropdown (neu co nhieu phong)
- **Panel ben phai**: Lich su CDHA gan day cua benh nhan (ngay, loai chup, ket qua tom tat)
- **Footer**: Nut "Luu nhap" (DRAFT), "Gui chi dinh" (ACTIVE), "Huy"
- **Alert bar (truoc khi gui)**:
  - Do: "CANH BAO: Benh nhan co di ung [ten thuoc can quang]. Xac nhan truoc khi chi dinh co contrast."
  - Vang: "LUU Y: Benh nhan nu [tuoi] tuoi. Vui long xac nhan tinh trang thai ky."

### 6.2. Man hinh Worklist CDHA (F6-03)

**Vi tri**: Menu chinh > CDHA > Worklist

**Layout**:
- **Filter bar**: Ngay (date picker), Phong CDHA, Loai chup, Muc uu tien, Trang thai, Tim kiem (ten BN, ma chi dinh)
- **Bang worklist**: Table voi cot:
  - STT / Ma chi dinh
  - Thoi gian chi dinh
  - Ten benh nhan / Ma BN / Tuoi / Gioi
  - Dich vu chup (ten + icon loai modality)
  - Muc uu tien (badge mau: xanh = Thuong, cam = Khan, do = Cap cuu)
  - Trang thai (chip mau)
  - Bac si chi dinh
  - Thao tac (Nhan, Bat dau chup, Hoan thanh, Chi tiet)
- **Color coding rows**: Cap cuu = nen do nhat, Khan = nen cam nhat
- **Real-time update**: Worklist tu dong cap nhat khi co chi dinh moi (WebSocket)
- **Summary bar**: Tong so chi dinh hom nay, Dang cho, Dang chup, Da xong

### 6.3. Man hinh Doc bao cao CDHA (F6-04)

**Vi tri**: Menu chinh > CDHA > Worklist doc > Click vao case

**Layout (Split screen)**:
- **Ben trai (60%)**: DICOM Viewer (OHIF)
  - Toolbar: Window/Level, Zoom, Pan, Scroll, Measure, Annotate, Layout (1x1, 1x2, 2x2), Full screen
  - Study/Series panel (collapsible) voi thumbnails
  - Thong tin benh nhan overlay (DICOM tags)
- **Ben phai (40%)**: Report editor
  - **Header**: Thong tin chi dinh (benh nhan, bac si, ly do, ngay)
  - **Template selector**: Dropdown chon template bao cao
  - **Phan Mo ta (Findings)**: Rich text editor voi macro support (go `.bt` + Enter = insert template text)
  - **Phan Ket luan (Conclusion)**: Text area
  - **ICD-10**: Search + multi-select ICD-10 codes
  - **De xuat (Recommendation)**: Text area
  - **Critical Finding toggle**: Switch "Ket qua nguy hiem" (khi bat, hien thi them: chon loai critical finding)
  - **Footer**: Nut "Luu nhap", "Ket qua so bo" (PRELIMINARY), "Ky va tra ket qua" (FINAL)
- **Resizable divider** giua viewer va report

### 6.4. Man hinh DICOM Viewer (F6-05)

**Vi tri**: Mo tu bao cao CDHA hoac tu benh an benh nhan

**Layout (Full screen)**:
- **Toolbar (top)**:
  - Left: Stack tools (Window/Level presets: Lung, Bone, Brain, Abdomen, Custom), Zoom, Pan, Rotate, Flip, Invert
  - Center: Measure tools (Distance, Angle, Area, HU), Annotation tools (Arrow, Circle, Text, Freehand)
  - Right: Layout selector (1x1, 1x2, 2x2, 1x3), Sync On/Off, Cine Play, MPR toggle, Reset, Full screen
- **Study panel (left sidebar, collapsible)**: Danh sach studies cua benh nhan, moi study co list series voi thumbnail
- **Viewport(s) (center)**: Hien thi hinh anh DICOM
  - Corner overlays: Patient name, Study date, Series description, Image number, Window/Level values
  - Scroll bar (CT/MRI)
  - Crosshair reference (khi sync)
- **Info panel (right sidebar, collapsible)**: DICOM metadata, measurements list

### 6.5. Man hinh Dashboard CDHA (F6-15)

**Vi tri**: Menu chinh > CDHA > Dashboard

**Layout**:
- **Summary cards (top)**: Tong ca hom nay, Dang cho, Da chup, Da tra ket qua, Critical findings
- **Bieu do 1**: So ca chup theo ngay (line chart, 30 ngay)
- **Bieu do 2**: Phan bo loai chup (pie chart: X-ray, CT, MRI, US, Other)
- **Bieu do 3**: TAT trung binh theo ngay (bar chart, target line)
- **Bieu do 4**: Cong suat may (horizontal bar: % utilization moi may)
- **Bang**: Top 5 bac si CDHA — so bao cao, TAT trung binh, ty le critical
- **Filter (top right)**: Khoang thoi gian, Phong CDHA

---

## 7. Integration Points

### 7.1. Tich hop DICOM (Chi tiet ky thuat)

#### 7.1.1. Kien truc DICOM

```
                    [May chup CR/DX]
                    [May chup CT]        --DICOM C-STORE-->
                    [May chup MRI]                          [DICOM Router Service]
                    [May sieu am]                           (NestJS microservice)
                                                                    |
                    [May chup] <--DICOM MWL SCU--  [MWL SCP]       |
                                                   (Worklist)      |
                                                                    |
                                                    v               v
                                            [PACS Server - Orthanc]
                                                    |
                                                    v
                                            [DICOMweb API]
                                            (WADO-RS, QIDO-RS, STOW-RS)
                                                    |
                                                    v
                                            [DICOMweb Proxy - NestJS]
                                            (Authentication + Tenant Isolation)
                                                    |
                                                    v
                                            [OHIF Viewer - Frontend]
```

#### 7.1.2. DICOM Services can ho tro

| Service | Direction | Mo ta | Giao thuc |
|---|---|---|---|
| C-STORE SCP | May chup -> EMR | Nhan hinh anh tu may chup | DICOM (port 11112) |
| C-FIND SCP | Client -> EMR | Truy van studies/series/instances | DICOM |
| C-MOVE SCU | EMR -> PACS | Yeu cau PACS gui hinh anh | DICOM |
| MWL SCP | May chup -> EMR | Cung cap worklist cho may chup | DICOM |
| WADO-RS | Viewer -> Proxy -> PACS | Lay hinh anh qua REST | HTTPS (DICOMweb) |
| QIDO-RS | Viewer -> Proxy -> PACS | Truy van hinh anh qua REST | HTTPS (DICOMweb) |
| STOW-RS | Router -> PACS | Gui hinh anh qua REST | HTTPS (DICOMweb) |

#### 7.1.3. DICOM Modality Worklist (MWL)

Khi may chup truy van worklist, he thong tra ve danh sach chi dinh chua chup, bao gom:
- Patient Name, Patient ID, Date of Birth, Sex
- Accession Number (mapping voi ImagingOrder)
- Scheduled Procedure Step (dich vu chup)
- Modality (loai may)
- Scheduled Station AE Title
- Referring Physician Name

Dieu nay dam bao thong tin benh nhan tren hinh anh DICOM dung voi chi dinh trong EMR.

### 7.2. Tich hop PACS (Chi tiet ky thuat)

#### 7.2.1. PACS Recommended: Orthanc

| Tham so | Gia tri |
|---|---|
| PACS | Orthanc (open-source, C++ based) |
| DICOMweb | Built-in DICOMweb plugin |
| Storage | PostgreSQL (index) + File system / S3 plugin (images) |
| Authentication | Orthanc Authorization Plugin + Keycloak integration |
| Multi-tenant | Orthanc Labels/Tags per tenant + Proxy-level filtering |
| Deployment | Docker container, Kubernetes-ready |

#### 7.2.2. Multi-tenant PACS Isolation

**Phuong an 1 (Recommended cho SaaS)**: Shared Orthanc + Tenant Label
- Moi study duoc gan label = tenant_id
- DICOMweb Proxy filter study theo tenant_id cua user hien tai
- Uu diem: tiet kiem tai nguyen, de quan ly
- Nhuoc diem: phu thuoc vao proxy filtering, can kiem tra ky

**Phuong an 2**: Orthanc-per-tenant
- Moi tenant co Orthanc instance rieng (Docker container)
- Uu diem: cach ly hoan toan
- Nhuoc diem: ton tai nguyen, kho scale

**Quyet dinh**: Su dung Phuong an 1 cho MVP, chuyen sang Phuong an 2 cho tenant lon neu can.

### 7.3. Tich hop Module noi bo

| Module | Diem tich hop | Cach thuc | Huong du lieu |
|---|---|---|---|
| M3 — Clinical EMR | Chi dinh CDHA tu encounter CPOE | REST API + Kafka event | EMR -> Imaging |
| M3 — Clinical EMR | Ket qua CDHA hien thi trong encounter | Kafka event + REST API | Imaging -> EMR |
| M7 — Billing | Tao billing item khi chi dinh ACTIVE | Kafka event `imaging.order.created` | Imaging -> Billing |
| M7 — Billing | Huy billing item khi chi dinh CANCELLED | Kafka event `imaging.order.cancelled` | Imaging -> Billing |
| M1 — Patient | Lay thong tin benh nhan, di ung | REST API | Imaging -> Patient |
| M12 — Patient Portal | Benh nhan xem ket qua CDHA | FHIR API (DiagnosticReport, ImagingStudy) | Imaging -> Portal |
| M13 — BHXH | Du lieu CDHA cho claim BHXH | Kafka event + XML 4210 builder | Imaging -> BHXH |
| M16 — Audit | Ghi nhat ky kiem soat | Kafka event `audit.log.created` | Imaging -> Audit |
| M10 — Admin | Danh muc dich vu, permission, user | REST API | Admin -> Imaging |

### 7.4. Tich hop he thong ben ngoai

| He thong | Giao thuc | Mo ta |
|---|---|---|
| May chup CDHA | DICOM (C-STORE, MWL) | Nhan hinh anh va cung cap worklist |
| PACS Server | DICOM + DICOMweb | Luu tru va truy xuat hinh anh |
| He thong BHXH | XML 4210 via HTTPS | Gui du lieu dich vu CDHA cho giam dinh |
| RIS (ben ngoai, neu co) | HL7 v2 ORM/ORU | Tich hop voi RIS doc lap (hiem khi can) |
| AI Diagnostic (tuong lai) | REST API | Gui hinh anh cho AI phan tich, nhan ket qua goi y |

---

## 8. Non-functional Requirements

### 8.1. Hieu nang (Performance)

| Yeu cau | Chi tieu | Ghi chu |
|---|---|---|
| API response time (CRUD) | p95 < 500ms | Tao/doc chi dinh, bao cao |
| Worklist loading | < 1s | 100 chi dinh, co filter |
| DICOM Viewer initial load | < 3s | Study dang CR/DX (1-5 hinh) |
| DICOM Viewer initial load (CT/MRI) | < 5s first useful image, progressive loading | Study 200-500 slices |
| DICOM image scroll | > 30 fps | Scroll qua CT/MRI slices |
| PDF report generation | < 3s | Bao gom key images |
| Search (imaging history) | < 2s | Tim kiem toan bo lich su CDHA benh nhan |
| Concurrent users per tenant | 50 users dong thoi | Phong CDHA co 5-10 may chup |

### 8.2. Kha dung (Availability)

| Yeu cau | Chi tieu |
|---|---|
| Uptime | 99.9% (< 8.76h downtime/nam) |
| PACS availability | 99.95% (< 4.38h downtime/nam) |
| Planned maintenance window | 02:00-06:00, thong bao truoc 48h |
| Failover | Auto failover PACS primary -> secondary < 5 phut |

### 8.3. Luu tru (Storage)

| Loai | Kich thuoc trung binh | Ghi chu |
|---|---|---|
| X-ray (CR/DX) | 20-50 MB/study | 1-4 images |
| CT scan | 200-500 MB/study | 100-1000 slices |
| MRI | 100-300 MB/study | 100-500 slices |
| Sieu am (US) | 10-50 MB/study | 10-50 images + clips |
| Mammography (MG) | 100-200 MB/study | 4-8 images (high resolution) |

**Uoc tinh storage cho benh vien trung binh** (50 ca chup/ngay):
- 1 ngay: ~5-10 GB
- 1 thang: ~150-300 GB
- 1 nam: ~1.8-3.6 TB
- 20 nam (yeu cau luu tru): ~36-72 TB

### 8.4. Bao mat (Security)

| Yeu cau | Chi tiet |
|---|---|
| Authentication | Keycloak JWT, MFA bat buoc cho truy cap hinh anh |
| Authorization | RBAC — 8 roles, permission granular theo tinh nang |
| Encryption at rest | AES-256 cho hinh anh DICOM tren object storage |
| Encryption in transit | TLS 1.3 cho REST API, DICOM TLS cho DICOM traffic |
| DICOM de-identification | Loai bo/ma hoa 18 PHI identifiers khi export cho nghien cuu |
| Audit logging | Moi thao tac ghi log bat bien (Elasticsearch) |
| Session timeout | 30 phut inactivity, re-auth khi mo viewer |
| Data localization | Hinh anh luu tai Viet Nam (ND 53/2022) |
| Tenant isolation | Database-per-tenant + PACS label filtering |
| DPIA | Danh gia tac dong DPIA cho module CDHA (ND 13/2023) |

### 8.5. Kha nang mo rong (Scalability)

| Yeu cau | Chi tiet |
|---|---|
| Horizontal scaling | DICOM Router va DICOMweb Proxy co the scale horizontal (Kubernetes pods) |
| PACS scaling | Orthanc cluster voi read replicas cho DICOMweb |
| Storage scaling | Object storage (MinIO/S3) — virtually unlimited |
| Multi-tenant scaling | Them tenant khong anh huong hieu nang tenant hien tai |

### 8.6. Disaster Recovery

| Yeu cau | Chi tieu |
|---|---|
| RPO (Recovery Point Objective) | < 24h cho hinh anh DICOM, < 1h cho metadata |
| RTO (Recovery Time Objective) | < 4h cho PACS, < 1h cho API services |
| Backup strategy | Daily incremental + Weekly full backup |
| Geo-redundancy | Backup luu tai data center thu 2 tai Viet Nam |

---

## 9. FHIR Resource Mapping

### 9.1. ServiceRequest (Chi dinh CDHA)

```json
{
  "resourceType": "ServiceRequest",
  "id": "<ImagingOrder.id>",
  "identifier": [
    {
      "system": "urn:oid:tenant-specific",
      "value": "<ImagingOrder.order_number>"
    },
    {
      "type": { "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/v2-0203", "code": "ACSN" }] },
      "value": "<ImagingOrder.accession_number>"
    }
  ],
  "status": "active",
  "intent": "order",
  "category": [
    {
      "coding": [{ "system": "http://snomed.info/sct", "code": "363679005", "display": "Imaging" }]
    }
  ],
  "priority": "routine | urgent | stat",
  "code": {
    "coding": [
      {
        "system": "http://loinc.org",
        "code": "<LOINC code for imaging procedure>",
        "display": "Chest X-ray"
      }
    ]
  },
  "subject": { "reference": "Patient/<patient_id>" },
  "encounter": { "reference": "Encounter/<encounter_id>" },
  "requester": { "reference": "Practitioner/<requesting_practitioner_id>" },
  "reasonCode": [
    {
      "text": "<ImagingOrder.clinical_indication>"
    }
  ],
  "bodySite": [
    {
      "coding": [
        {
          "system": "http://snomed.info/sct",
          "code": "<body_site_code>",
          "display": "<body_site_display>"
        }
      ]
    }
  ],
  "note": [{ "text": "<ImagingOrder.notes>" }]
}
```

### 9.2. ImagingStudy

```json
{
  "resourceType": "ImagingStudy",
  "id": "<ImagingStudy.id>",
  "identifier": [
    {
      "system": "urn:dicom:uid",
      "value": "urn:oid:<study_instance_uid>"
    }
  ],
  "status": "available",
  "subject": { "reference": "Patient/<patient_id>" },
  "encounter": { "reference": "Encounter/<encounter_id>" },
  "started": "<study_date>T<study_time>",
  "basedOn": [{ "reference": "ServiceRequest/<order_id>" }],
  "referrer": { "reference": "Practitioner/<requesting_practitioner_id>" },
  "interpreter": [{ "reference": "Practitioner/<reporting_practitioner_id>" }],
  "endpoint": [
    {
      "reference": "Endpoint/<pacs_endpoint_id>"
    }
  ],
  "numberOfSeries": "<number_of_series>",
  "numberOfInstances": "<number_of_instances>",
  "procedureCode": [
    {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "<LOINC procedure code>"
        }
      ]
    }
  ],
  "series": [
    {
      "uid": "<series_instance_uid>",
      "modality": {
        "system": "http://dicom.nema.org/resources/ontology/DCM",
        "code": "CT"
      },
      "bodySite": {
        "system": "http://snomed.info/sct",
        "code": "<body_site_code>"
      },
      "numberOfInstances": 250,
      "instance": [
        {
          "uid": "<sop_instance_uid>",
          "sopClass": {
            "system": "urn:ietf:rfc:3986",
            "code": "urn:oid:1.2.840.10008.5.1.4.1.1.2"
          },
          "number": 1
        }
      ]
    }
  ]
}
```

### 9.3. DiagnosticReport (Bao cao CDHA)

```json
{
  "resourceType": "DiagnosticReport",
  "id": "<ImagingReport.id>",
  "identifier": [
    {
      "system": "urn:oid:tenant-specific",
      "value": "<report_number>"
    }
  ],
  "basedOn": [{ "reference": "ServiceRequest/<order_id>" }],
  "status": "final | preliminary | amended | cancelled",
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
          "code": "RAD",
          "display": "Radiology"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://loinc.org",
        "code": "<LOINC report code>",
        "display": "Radiology Study observation"
      }
    ]
  },
  "subject": { "reference": "Patient/<patient_id>" },
  "encounter": { "reference": "Encounter/<encounter_id>" },
  "effectiveDateTime": "<study_date>",
  "issued": "<finalized_at>",
  "performer": [{ "reference": "Practitioner/<reporting_practitioner_id>" }],
  "resultsInterpreter": [{ "reference": "Practitioner/<reporting_practitioner_id>" }],
  "imagingStudy": [{ "reference": "ImagingStudy/<study_id>" }],
  "conclusion": "<ImagingReport.conclusion>",
  "conclusionCode": [
    {
      "coding": [
        {
          "system": "http://hl7.org/fhir/sid/icd-10",
          "code": "<icd10_code>",
          "display": "<icd10_display>"
        }
      ]
    }
  ],
  "presentedForm": [
    {
      "contentType": "application/pdf",
      "url": "<pdf_export_url>",
      "title": "Radiology Report PDF"
    }
  ]
}
```

### 9.4. FHIR Mapping Table

| EMR Entity | FHIR Resource | FHIR Status Mapping | Ghi chu |
|---|---|---|---|
| ImagingOrder | ServiceRequest | DRAFT->draft, ACTIVE->active, CANCELLED->revoked, COMPLETED->completed | category = imaging |
| ImagingStudy | ImagingStudy | Luon "available" khi da nhan hinh | Chua DICOM Study Instance UID |
| ImagingReport | DiagnosticReport | DRAFT->registered, PRELIMINARY->preliminary, FINAL->final, AMENDED->amended, CANCELLED->cancelled | category = RAD |
| Bac si chi dinh | Practitioner | — | ServiceRequest.requester |
| Bac si doc | Practitioner | — | DiagnosticReport.performer |
| Benh nhan | Patient | — | subject reference |
| Luot kham | Encounter | — | encounter reference |

### 9.5. FHIR Search Parameters

| Resource | Search Param | Mo ta | Vi du |
|---|---|---|---|
| ServiceRequest | patient | Tim chi dinh theo benh nhan | `GET /ServiceRequest?patient=123&category=imaging` |
| ServiceRequest | encounter | Tim chi dinh theo luot kham | `GET /ServiceRequest?encounter=456` |
| ServiceRequest | status | Tim theo trang thai | `GET /ServiceRequest?status=active` |
| ImagingStudy | patient | Tim study theo benh nhan | `GET /ImagingStudy?patient=123` |
| ImagingStudy | started | Tim theo ngay chup | `GET /ImagingStudy?started=ge2026-01-01` |
| ImagingStudy | basedon | Tim theo chi dinh | `GET /ImagingStudy?basedon=ServiceRequest/789` |
| DiagnosticReport | patient | Tim bao cao theo benh nhan | `GET /DiagnosticReport?patient=123&category=RAD` |
| DiagnosticReport | status | Tim theo trang thai | `GET /DiagnosticReport?status=final` |
| DiagnosticReport | date | Tim theo ngay | `GET /DiagnosticReport?date=ge2026-01-01` |

---

## 10. MVP vs Post-MVP

### 10.1. Phan chia tinh nang

Module 6 nam trong **Phase 4 Post-MVP** (Aug-Sep 2026). Trong pham vi Post-MVP, phan chia thanh 2 giai doan:

#### Phase 4A — Core Imaging (4 tuan)

| # | Tinh nang | Do uu tien | Story Points (uoc tinh) |
|---|---|---|---|
| F6-01 | Chi dinh CDHA | Must Have | 13 |
| F6-02 | Quan ly modality | Must Have | 5 |
| F6-03 | Quy trinh X-quang (Worklist) | Must Have | 13 |
| F6-04 | Bao cao X-quang | Must Have | 13 |
| F6-05 | Trinh xem hinh anh (DICOM Viewer) | Must Have | 21 |
| F6-06 | Tich hop DICOM | Must Have | 21 |
| F6-07 | Tich hop PACS | Must Have | 13 |
| F6-10 | Dinh kem hinh anh vao benh an | Must Have | 8 |
| F6-12 | Canh bao nguy hiem | Must Have | 8 |
| F6-13 | Trang thai chi dinh | Must Have | 5 |
| F6-14 | Thanh toan CDHA | Must Have | 8 |
| F6-19 | Nhat ky kiem soat | Must Have | 5 |
| F6-20 | Xuat ket qua PDF | Must Have | 5 |
| | **Tong Phase 4A** | | **138 SP** |

#### Phase 4B — Enhanced Imaging (2 tuan)

| # | Tinh nang | Do uu tien | Story Points (uoc tinh) |
|---|---|---|---|
| F6-08 | Ghi chu tren hinh anh (Annotation) | Should Have | 8 |
| F6-09 | So sanh hinh anh | Should Have | 8 |
| F6-11 | Duyet bao cao CDHA | Should Have | 8 |
| F6-15 | Phan tich CDHA (Analytics) | Should Have | 8 |
| F6-16 | Luu tru hinh anh (Tiered storage) | Should Have | 13 |
| F6-17 | Chia se hinh anh | Could Have | 8 |
| F6-18 | Kiem soat chat luong (QC) | Could Have | 8 |
| | **Tong Phase 4B** | | **61 SP** |

**Tong Module 6**: ~199 Story Points (~6 tuan voi 2 developers BE + FE song song)

### 10.2. Phu thuoc trien khai

| Dieu kien | Mo ta | Can hoan thanh truoc |
|---|---|---|
| PACS Server | Cai dat va cau hinh Orthanc (hoac PACS khac) | Truoc Phase 4A sprint 1 |
| DICOM Router | Xay dung NestJS microservice xu ly DICOM | Phase 4A sprint 1 |
| OHIF Viewer | Tich hop va customize OHIF Viewer | Phase 4A sprint 1-2 |
| Object Storage | MinIO/S3 cho luu tru hinh anh dai han | Truoc Phase 4A |
| Module 3 (EMR) | CPOE order framework, encounter management | MVP (da hoan thanh) |
| Module 7 (Billing) | Service catalog, billing item creation API | MVP (da hoan thanh) |
| Module 10 (Admin) | Role/permission cho CDHA roles | MVP (da hoan thanh) |
| Keycloak | Digital signature capability cho bao cao | Truoc Phase 4A |

### 10.3. Rui ro va giai phap

| # | Rui ro | Muc do | Xac suat | Giai phap |
|---|---|---|---|---|
| 1 | Tich hop DICOM phuc tap, nhieu loai may khac nhau | Cao | Cao | Bat dau voi 1-2 loai may pho bien (CR, CT), mo rong dan. Dung Orthanc lam DICOM gateway trung gian |
| 2 | OHIF Viewer customization mat nhieu thoi gian | Trung binh | Trung binh | Dung OHIF default truoc, chi customize branding va auth. Advanced features (MPR, 3D) de Phase sau |
| 3 | Hieu nang viewer voi CT/MRI lon (>500 slices) | Cao | Trung binh | Progressive loading, JPEG2000 streaming, client-side caching |
| 4 | PACS multi-tenant isolation gap | Cao | Thap | Proxy-level filtering + automated testing moi sprint, pen test truoc go-live |
| 5 | Benh vien khong co may chup ho tro DICOM MWL | Trung binh | Trung binh | Ho tro workflow "Manual" (ky thuat vien tu nhap thong tin tren may chup) song song voi MWL |
| 6 | Luu tru hinh anh chi phi cao | Trung binh | Cao | Tiered storage tu dau, nen lossless, quota per tenant |
| 7 | Digital signature cho bao cao | Trung binh | Thap | Phase 1 dung Keycloak-based signature, Phase 2 ho tro USB token / HSM |

### 10.4. Tieu chi nghiem thu tong the Module 6

| # | Tieu chi | Phuong phap kiem tra |
|---|---|---|
| 1 | Bac si tao chi dinh CDHA tu encounter, chi dinh hien thi tren worklist phong CDHA trong < 5s | E2E test |
| 2 | Ky thuat vien nhan chi dinh, chup hinh, hinh anh hien thi tren DICOM viewer | Integration test voi Orthanc |
| 3 | Bac si CDHA doc hinh va viet bao cao co cau truc, ky so, tra ket qua | E2E test |
| 4 | Bac si lam sang xem ket qua va hinh anh CDHA trong benh an | E2E test |
| 5 | Canh bao ket qua nguy hiem gui den bac si trong < 1 phut | Performance test |
| 6 | Chi phi CDHA tu dong tinh vao vien phi | Integration test voi Module 7 |
| 7 | Audit log ghi nhan day du moi thao tac | Audit review |
| 8 | Multi-tenant: tenant A khong the xem hinh anh cua tenant B | Security test |
| 9 | DICOM viewer load CR/DX < 3s, CT 500 slices < 5s (first useful image) | Performance test |
| 10 | Xuat PDF bao cao dung mau, co chu ky so va QR code | Manual review |

---

## Phu luc

### A. Danh muc dich vu CDHA tham chieu (BHXH)

Theo QD 7603/QD-BYT va cac van ban bo sung, mot so nhom dich vu CDHA:

| Nhom | Ma nhom | Vi du dich vu |
|---|---|---|
| X-quang thuong quy | XQ | Chup X-quang nguc, bung, xuong... |
| X-quang can quang | XQ-CQ | Chup UIV, chup da day can quang... |
| CT Scanner | CT | CT so nao, CT nguc, CT bung... |
| CT can quang | CT-CQ | CT so nao co contrast, CT bung co contrast... |
| Cong huong tu (MRI) | MRI | MRI so nao, MRI cot song, MRI khop... |
| MRI can quang | MRI-CQ | MRI so nao co contrast... |
| Sieu am | SA | Sieu am bung, tim, thai, mach mau... |
| Sieu am Doppler | SA-D | Sieu am Doppler mach, tim... |
| Mam chup (Mammography) | MG | Chup vu 2 ben... |
| Chup mach (DSA) | DSA | Chup mach nao, chup mach vanh... |

### B. DICOM Modality Codes tham chieu

| Code | Mo ta | Vi du may |
|---|---|---|
| CR | Computed Radiography | Fuji FCR, Agfa CR |
| DX | Digital Radiography | Direct digital X-ray |
| CT | Computed Tomography | Siemens Somatom, GE Revolution |
| MR | Magnetic Resonance | Siemens Magnetom, GE Signa |
| US | Ultrasound | GE Voluson, Philips Affiniti |
| MG | Mammography | Hologic Selenia, GE Senographe |
| RF | Radio Fluoroscopy | C-arm, gastrointestinal |
| XA | X-Ray Angiography | DSA machines |
| NM | Nuclear Medicine | Gamma camera, SPECT |
| PT | Positron Emission Tomography | PET/CT |

### C. Lien ket tai lieu lien quan

| Tai lieu | Module | Muc dich |
|---|---|---|
| `documents/00-project-plan.md` | Toan du an | Timeline va sprint plan |
| `documents/03-clinical-emr.md` | Module 3 | CPOE order framework (phu thuoc) |
| `documents/07-billing.md` | Module 7 | Billing integration (phu thuoc) |
| `documents/13-integration-interoperability.md` | Module 13 | DICOM gateway, FHIR API (phu thuoc) |
| `documents/16-compliance-security.md` | Module 16 | Audit trail, RBAC, encryption (phu thuoc) |
| `feature.md` | Toan du an | Danh sach tinh nang day du |

---

> **Ghi chu**: Tai lieu nay la phien ban 1.0. Cac thay doi se duoc cap nhat va ghi nhan trong audit log du an. Moi thay doi scope can duoc PM-EMR va TechLead-EMR phe duyet.
