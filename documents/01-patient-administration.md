# Module 1: Quan ly Benh nhan (Patient Administration)

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | BA-EMR Agent | Tao tai lieu ban dau |

---

## 1. Tong quan Module

### 1.1 Muc dich

Module Quan ly Benh nhan la module nen tang cua he thong EMR, chiu trach nhiem quan ly toan bo thong tin hanh chinh, nhan khau hoc, bao hiem, tien su benh ly va di ung cua benh nhan. Day la module dau tien duoc truy cap trong moi quy trinh lam sang -- tu tiep nhan, kham benh, ke don, xet nghiem den thanh toan -- va la nguon du lieu chinh (single source of truth) ve danh tinh benh nhan trong toan he thong.

### 1.2 Pham vi

- **Trong pham vi**: Quan ly ho so benh nhan, thong tin nhan khau hoc, bao hiem y te, tien su benh, di ung, tai lieu, dong thuan dieu tri, phan nhom va phan tich benh nhan
- **Ngoai pham vi**: Quy trinh kham benh (Module 3), dat lich hen (Module 2), ke don (Module 4), thanh toan (Module 7)

### 1.3 Stakeholders

| Stakeholder | Vai tro | Muc do quan tam | Muc do anh huong |
|-------------|---------|-----------------|------------------|
| Le tan / Tiep nhan | Nguoi dung chinh | Cao | Cao |
| Bac si | Nguoi dung | Cao | Cao |
| Dieu duong | Nguoi dung | Cao | Trung binh |
| Duoc si | Nguoi dung (xem) | Trung binh | Thap |
| Admin phong kham | Quan tri | Cao | Cao |
| Giam doc | Sponsor | Trung binh | Cao |
| Benh nhan | Doi tuong | Cao | Thap |

### 1.4 So luong tinh nang

- **Tong**: 30 tinh nang
- **MVP (Phase 1)**: 20 tinh nang
- **Post-MVP**: 10 tinh nang

### 1.5 Phan loai MVP vs Post-MVP

| Phan loai | So TT tinh nang | So luong |
|-----------|-----------------|----------|
| **MVP - Must Have** | #1, #2, #3, #5, #6, #7, #8, #9, #10, #11, #25 | 11 |
| **MVP - Should Have** | #12, #13, #14, #15, #16, #17, #18, #24, #30 | 9 |
| **Post-MVP** | #4, #19, #20, #21, #22, #23, #26, #27, #28, #29 | 10 |

---

## 2. Danh sach Tinh nang Chi tiet

### 2.1 F-PAT-001: Tao ho so benh nhan

**Phan loai**: MVP - Must Have | **Sprint**: S3

**Mo ta**: Cho phep le tan/nhan vien tiep nhan dang ky benh nhan moi vao he thong voi day du thong tin nhan khau hoc, tao ma benh nhan duy nhat, va khoi tao ho so y te dien tu.

**Actor**: Le tan, Dieu duong, Admin

**Precondition**:
- Nguoi dung da dang nhap va co quyen `patient:create`
- Tenant (phong kham) da duoc cau hinh trong he thong

**Postcondition**:
- Ho so benh nhan duoc tao trong database cua tenant
- Ma benh nhan duy nhat (MPI) duoc sinh tu dong
- Su kien `patient.created` duoc phat qua Kafka
- Audit log ghi nhan hanh dong tao ho so

**Luong xu ly chinh (Main Flow)**:
1. Nguoi dung chon "Tao benh nhan moi"
2. He thong hien thi form dang ky voi cac truong bat buoc
3. Nguoi dung nhap thong tin benh nhan (ho ten, ngay sinh, gioi tinh, CCCD/CMND, SĐT, dia chi)
4. He thong kiem tra trung lap (duplicate detection) dua tren CCCD, SĐT, ho ten + ngay sinh
5. Neu phat hien nghi ngo trung, hien thi danh sach ho so tuong tu de nguoi dung xac nhan
6. Nguoi dung xac nhan tao moi (hoac chon ho so da ton tai)
7. He thong sinh ma benh nhan duy nhat (format: `PATyyMMddNNNNN`)
8. He thong luu ho so va tra ve trang chi tiet benh nhan

**Luong thay the (Alternative Flow)**:
- **5a**: Neu phat hien trung CCCD chinh xac, he thong chan viec tao moi va chuyen den ho so da ton tai
- **3a**: Neu benh nhan la tre so sinh chua co CCCD, cho phep bo qua truong CCCD

**Business Rules**:
- **BR-PAT-001**: Ho ten phai co it nhat 2 tu, ho va ten tach biet, ho ten phai viet hoa chu cai dau
- **BR-PAT-002**: Ngay sinh khong duoc lon hon ngay hien tai
- **BR-PAT-003**: CCCD/CMND phai duy nhat trong toan tenant (neu co nhap)
- **BR-PAT-004**: So dien thoai phai dung dinh dang Viet Nam (10 so, bat dau bang 0) hoac quoc te (+84...)
- **BR-PAT-005**: Benh nhan duoi 6 tuoi bat buoc nhap thong tin nguoi giam ho
- **BR-PAT-006**: Ma benh nhan duoc sinh tu dong boi he thong, khong cho phep nhap thu cong
- **BR-PAT-007**: Gioi tinh chi chap nhan: Nam, Nu, Khac
- **BR-PAT-008**: Email (neu co) phai dung dinh dang email hop le

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| ho_ten | Co | string(255) | Min 2 ky tu, max 255, regex: Unicode letters + spaces |
| ngay_sinh | Co | date | <= ngay hien tai, >= 1900-01-01 |
| gioi_tinh | Co | enum | NAM, NU, KHAC |
| cccd | Khong | string(12) | Chinh xac 12 so (CCCD) hoac 9 so (CMND cu), unique |
| so_dien_thoai | Co | string(15) | Regex: ^(0|\+84)[0-9]{9}$ |
| email | Khong | string(255) | RFC 5322 email format |
| dia_chi.tinh_tp | Co | string | Phai nam trong danh muc don vi hanh chinh |
| dia_chi.quan_huyen | Co | string | Phai nam trong danh muc don vi hanh chinh, thuoc tinh_tp |
| dia_chi.phuong_xa | Co | string | Phai nam trong danh muc don vi hanh chinh, thuoc quan_huyen |
| dia_chi.so_nha | Khong | string(500) | Max 500 ky tu |
| dan_toc | Khong | string | Phai nam trong danh muc 54 dan toc Viet Nam |
| quoc_tich | Co | string | Ma quoc gia ISO 3166-1 alpha-2, mac dinh: VN |
| nghe_nghiep | Khong | string | Danh muc nghe nghiep QD 34/2020/QD-TTg |
| nhom_mau | Khong | enum | A, B, AB, O (va Rh+/-) |

**FHIR Resource Mapping**: `Patient` resource (R4)
| Truong EMR | FHIR Path | Kieu FHIR |
|------------|-----------|-----------|
| ma_benh_nhan | Patient.identifier[MPI] | Identifier |
| cccd | Patient.identifier[NationalId] | Identifier |
| ho_ten | Patient.name.text | HumanName |
| ho | Patient.name.family | string |
| ten_dem_ten | Patient.name.given | string[] |
| ngay_sinh | Patient.birthDate | date |
| gioi_tinh | Patient.gender | code (male/female/other) |
| so_dien_thoai | Patient.telecom[phone] | ContactPoint |
| email | Patient.telecom[email] | ContactPoint |
| dia_chi | Patient.address | Address |
| trang_thai | Patient.active | boolean |
| anh_chan_dung | Patient.photo | Attachment |
| ngay_mat | Patient.deceasedDateTime | dateTime |

---

### 2.2 F-PAT-002: Cap nhat ho so benh nhan

**Phan loai**: MVP - Must Have | **Sprint**: S3

**Mo ta**: Cho phep cap nhat thong tin hanh chinh cua benh nhan da ton tai. Moi thay doi deu duoc ghi nhan trong audit trail voi ly do cap nhat.

**Actor**: Le tan, Dieu duong, Admin

**Precondition**:
- Ho so benh nhan da ton tai trong he thong
- Nguoi dung co quyen `patient:update`

**Postcondition**:
- Thong tin benh nhan duoc cap nhat
- Phien ban (version) ho so tang len 1
- Audit log ghi nhan: nguoi thay doi, thoi diem, truong thay doi, gia tri cu/moi, ly do
- Su kien `patient.updated` phat qua Kafka

**Business Rules**:
- **BR-PAT-009**: Khong cho phep thay doi ma benh nhan (MPI) sau khi da tao
- **BR-PAT-010**: Thay doi CCCD, ngay sinh, gioi tinh bat buoc nhap ly do cap nhat va can phe duyet cua Admin/Manager
- **BR-PAT-011**: Moi lan cap nhat tao mot audit record moi (immutable), khong ghi de lich su
- **BR-PAT-012**: Neu benh nhan dang co luot kham dang hoat dong (active encounter), canh bao nguoi cap nhat
- **BR-PAT-013**: Ho so bi danh dau `da_tu_vong` hoac `da_chuyen_vien` chi co Admin moi duoc cap nhat

**FHIR Resource Mapping**: `Patient` resource - HTTP PUT/PATCH

---

### 2.3 F-PAT-003: Tim kiem benh nhan

**Phan loai**: MVP - Must Have | **Sprint**: S3

**Mo ta**: Cho phep tim kiem benh nhan theo nhieu tieu chi: ho ten, ma benh nhan, CCCD, so dien thoai, ngay sinh. Ho tro tim kiem toan van (full-text search) va tim kiem gan dung (fuzzy search).

**Actor**: Tat ca roles (Doctor, Nurse, Pharmacist, Lab Tech, Radiologist, Admin, Manager, Director)

**Precondition**:
- Nguoi dung co quyen `patient:read`

**Postcondition**:
- Tra ve danh sach benh nhan phu hop voi tieu chi tim kiem
- Ket qua duoc phan trang (pagination)
- Audit log ghi nhan luot tim kiem (cho muc dich bao mat)

**Business Rules**:
- **BR-PAT-014**: Tim kiem phai tra ket qua trong vong 500ms (P95)
- **BR-PAT-015**: Ho tro tim kiem khong dau (vd: "nguyen van a" tim thay "Nguyen Van A")
- **BR-PAT-016**: Ho tro fuzzy search: sai chinh ta 1-2 ky tu van tim duoc
- **BR-PAT-017**: Ket qua mac dinh sap xep theo muc do phu hop (relevance score)
- **BR-PAT-018**: Toi da 50 ket qua moi trang, mac dinh 20
- **BR-PAT-019**: Tim kiem theo CCCD hoac ma benh nhan tra ve ket qua chinh xac (exact match)
- **BR-PAT-020**: Tim kiem full-text su dung Elasticsearch, index duoc dong bo tu PostgreSQL qua Kafka

**Tieu chi tim kiem**:
| Tieu chi | Kieu tim | Elasticsearch Field |
|----------|----------|---------------------|
| Ho ten | Full-text, fuzzy | full_name, full_name.folded (unaccented) |
| Ma benh nhan | Exact | patient_code.keyword |
| CCCD/CMND | Exact | national_id.keyword |
| So dien thoai | Prefix match | phone_number.keyword |
| Ngay sinh | Exact/Range | date_of_birth |
| Gioi tinh | Filter | gender.keyword |
| Trang thai | Filter | status.keyword |

**FHIR Resource Mapping**: `Patient` resource - HTTP GET with search parameters
- `GET /fhir/r4/Patient?name=Nguyen`
- `GET /fhir/r4/Patient?identifier=PAT2603150001`
- `GET /fhir/r4/Patient?phone=0901234567`

---

### 2.4 F-PAT-004: Gop ho so trung

**Phan loai**: Post-MVP | **Sprint**: Post-MVP

**Mo ta**: Cho phep Admin gop (merge) hai hoac nhieu ho so benh nhan bi trung lap thanh mot ho so duy nhat. Ho so gop giu lai toan bo lich su kham chua benh tu tat ca ho so goc.

**Actor**: Admin, Manager

**Precondition**:
- Co it nhat 2 ho so benh nhan nghi ngo trung
- Nguoi dung co quyen `patient:merge`

**Postcondition**:
- Ho so chinh (surviving record) chua toan bo du lieu
- Ho so phu (deprecated records) bi danh dau `merged` va tro den ho so chinh
- Tat ca encounter, prescription, lab order... tu ho so phu duoc lien ket sang ho so chinh
- Audit log ghi nhan chi tiet viec gop, bao gom ma ho so goc va ho so dich
- Su kien `patient.merged` phat qua Kafka de cac module khac cap nhat reference

**Business Rules**:
- **BR-PAT-021**: Chi Admin/Manager moi co quyen gop ho so
- **BR-PAT-022**: Bat buoc chon ho so chinh (surviving) va ho so phu (deprecated)
- **BR-PAT-023**: Ho so bi gop (deprecated) khong bi xoa ma chi bi danh dau, van truy xuat duoc cho muc dich audit
- **BR-PAT-024**: Viec gop phai thuc hien trong mot transaction duy nhat (atomic operation)
- **BR-PAT-025**: Sau khi gop, tat ca ID references (encounter, prescription, lab_order, appointment...) phai duoc cap nhat sang ho so chinh
- **BR-PAT-026**: Gop ho so la hanh dong khong the dao nguoc (irreversible) -- bat buoc xac nhan 2 lan truoc khi thuc hien

**FHIR Resource Mapping**: FHIR `$merge` operation hoac `Patient` link (replaces)

---

### 2.5 F-PAT-005: Quan ly nhan khau hoc

**Phan loai**: MVP - Must Have | **Sprint**: S3

**Mo ta**: Quan ly chi tiet thong tin nhan khau hoc cua benh nhan bao gom dan toc, nghe nghiep, trinh do hoc van, dia chi chi tiet theo 4 cap hanh chinh (tinh/TP, quan/huyen, phuong/xa, so nha), tinh trang hon nhan.

**Actor**: Le tan, Admin

**Precondition**:
- Ho so benh nhan da ton tai
- Nguoi dung co quyen `patient:update`

**Postcondition**:
- Thong tin nhan khau hoc duoc cap nhat
- Dia chi duoc validate theo danh muc don vi hanh chinh quoc gia

**Business Rules**:
- **BR-PAT-027**: Danh muc dan toc lay tu 54 dan toc Viet Nam (theo QD 124/2004/QD-TTg)
- **BR-PAT-028**: Danh muc don vi hanh chinh theo Phu luc E cua QCVN 01:2025/BYT
- **BR-PAT-029**: Danh muc nghe nghiep theo QD 34/2020/QD-TTg
- **BR-PAT-030**: Tinh trang hon nhan: Doc than, Co gia dinh, Ly hon, Goa, Khong ro
- **BR-PAT-031**: Dia chi phải lien dong (cascading): chon Tinh/TP truoc, sau do Quan/Huyen, roi Phuong/Xa

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| dan_toc | Khong | string | Phai nam trong danh muc 54 dan toc |
| ton_giao | Khong | string | Danh muc ton giao Viet Nam |
| nghe_nghiep | Khong | string | Phai nam trong danh muc nghe nghiep |
| trinh_do_hoc_van | Khong | enum | TIEU_HOC, THCS, THPT, TRUNG_CAP, CAO_DANG, DAI_HOC, SAU_DAI_HOC, KHONG_BIET_CHU |
| tinh_trang_hon_nhan | Khong | enum | DOC_THAN, CO_GIA_DINH, LY_HON, GOA, KHONG_RO |
| noi_lam_viec | Khong | string(500) | Max 500 ky tu |

**FHIR Resource Mapping**: Patient extensions
- `Patient.extension[ethnicity]`
- `Patient.extension[occupation]`
- `Patient.maritalStatus`
- `Patient.address` (structured)

---

### 2.6 F-PAT-006: Quan ly thong tin bao hiem

**Phan loai**: MVP - Must Have | **Sprint**: S3

**Mo ta**: Quan ly thong tin bao hiem y te (BHYT) va bao hiem tu nhan cua benh nhan. Ho tro nhap ma the BHYT, kiem tra tinh trang the, va luu nhieu loai bao hiem dong thoi.

**Actor**: Le tan, Admin

**Precondition**:
- Ho so benh nhan da ton tai
- Nguoi dung co quyen `patient:update`

**Postcondition**:
- Thong tin bao hiem duoc luu vao ho so benh nhan
- Trang thai the BHYT duoc cap nhat

**Business Rules**:
- **BR-PAT-032**: Ma the BHYT gom 15 ky tu theo quy dinh BHXH Viet Nam (vd: DN4959801234567)
  - 2 ky tu dau: ma tinh (chu cai)
  - 1 ky tu: doi tuong (so)
  - 12 ky tu: so the
- **BR-PAT-033**: Moi benh nhan chi co 1 the BHYT chinh (primary), co the co nhieu bao hiem tu nhan
- **BR-PAT-034**: Ngay het han the phai lon hon hoac bang ngay hien tai de tinh la con han
- **BR-PAT-035**: Noi dang ky KCB ban dau phai la ma co so y te hop le (5 ky tu so)
- **BR-PAT-036**: Ty le dong chi tra BHYT theo quy dinh: 0%, 5%, 20%, 40%, 100%
- **BR-PAT-037**: Canh bao khi the BHYT sap het han (con 30 ngay)

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| ma_the_bhyt | Khong | string(15) | Regex: ^[A-Z]{2}[0-9]{13}$ |
| noi_dang_ky_kcb | Khong | string(5) | Ma CSYT 5 ky tu |
| ngay_hieu_luc | Khong | date | <= ngay_het_han |
| ngay_het_han | Khong | date | Validate format yyyy-MM-dd |
| ty_le_dong_chi_tra | Khong | integer | 0, 5, 20, 40, 100 |
| ma_bao_hiem_tu_nhan | Khong | string(50) | Max 50 ky tu |
| ten_cong_ty_bh | Khong | string(255) | Max 255 ky tu |

**FHIR Resource Mapping**: `Coverage` resource
| Truong EMR | FHIR Path | Kieu FHIR |
|------------|-----------|-----------|
| ma_the_bhyt | Coverage.identifier | Identifier |
| noi_dang_ky_kcb | Coverage.payor | Reference(Organization) |
| ngay_hieu_luc | Coverage.period.start | date |
| ngay_het_han | Coverage.period.end | date |
| ty_le_dong_chi_tra | Coverage.costToBeneficiary | CostToBeneficiary |
| loai_bao_hiem | Coverage.type | CodeableConcept |

---

### 2.7 F-PAT-007: Quan ly lien he khan cap

**Phan loai**: MVP - Must Have | **Sprint**: S3

**Mo ta**: Quan ly danh sach nguoi lien he khan cap cua benh nhan, bao gom ten, moi quan he, so dien thoai, dia chi. Bat buoc co it nhat 1 nguoi lien he khan cap cho benh nhan noi tru.

**Actor**: Le tan, Dieu duong, Admin

**Precondition**:
- Ho so benh nhan da ton tai

**Postcondition**:
- Thong tin nguoi lien he khan cap duoc luu
- Toi thieu 1 nguoi lien he khan cap cho benh nhan noi tru

**Business Rules**:
- **BR-PAT-038**: Benh nhan noi tru bat buoc co it nhat 1 nguoi lien he khan cap
- **BR-PAT-039**: Moi benh nhan co the co toi da 5 nguoi lien he khan cap
- **BR-PAT-040**: Moi quan he bat buoc chon tu danh muc: Bo/Me, Vo/Chong, Con, Anh/Chi/Em, Ong/Ba, Ho hang, Ban be, Khac
- **BR-PAT-041**: Phai co thu tu uu tien (priority order) trong danh sach lien he khan cap

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| ho_ten | Co | string(255) | Min 2 ky tu |
| moi_quan_he | Co | enum | BO_ME, VO_CHONG, CON, ANH_CHI_EM, ONG_BA, HO_HANG, BAN_BE, KHAC |
| so_dien_thoai | Co | string(15) | Regex: ^(0|\+84)[0-9]{9}$ |
| dia_chi | Khong | string(500) | Max 500 ky tu |
| thu_tu_uu_tien | Co | integer | 1-5 |

**FHIR Resource Mapping**: `Patient.contact`

---

### 2.8 F-PAT-008: Quan ly tien su benh

**Phan loai**: MVP - Must Have | **Sprint**: S4

**Mo ta**: Ghi nhan va quan ly tien su benh ly ca nhan cua benh nhan, bao gom cac benh ly truoc day, phau thuat, thu thuat, tai nan. Thong tin nay hien thi noi bat trong man hinh kham benh de bac si tham khao.

**Actor**: Bac si, Dieu duong

**Precondition**:
- Ho so benh nhan da ton tai
- Nguoi dung co quyen `patient:update` hoac `medical_history:create`

**Postcondition**:
- Tien su benh duoc luu vao ho so
- Tien su benh hien thi trong clinical summary cua benh nhan
- Su kien `patient.medical_history.updated` phat qua Kafka

**Business Rules**:
- **BR-PAT-042**: Ma chan doan (ICD-10) la khong bat buoc nhung nen co de chuan hoa du lieu
- **BR-PAT-043**: Trang thai tien su: Dang dieu tri, Da khoi, Man tinh, Khong ro
- **BR-PAT-044**: Tien su benh duoc hien thi noi bat (banner/alert) khi bac si mo ho so benh nhan
- **BR-PAT-045**: Chi Bac si va Dieu duong co quyen them/sua tien su benh; Le tan chi xem

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| ten_benh | Co | string(500) | Min 2 ky tu |
| ma_icd10 | Khong | string(10) | Phai nam trong danh muc ICD-10 |
| ngay_phat_hien | Khong | date | <= ngay hien tai |
| trang_thai | Co | enum | DANG_DIEU_TRI, DA_KHOI, MAN_TINH, KHONG_RO |
| ghi_chu | Khong | text | Max 2000 ky tu |
| co_so_dieu_tri | Khong | string(255) | Ten benh vien/phong kham |

**FHIR Resource Mapping**: `Condition` resource (category: problem-list-item)
| Truong EMR | FHIR Path | Kieu FHIR |
|------------|-----------|-----------|
| ten_benh | Condition.code.text | string |
| ma_icd10 | Condition.code.coding[ICD10] | Coding |
| ngay_phat_hien | Condition.onsetDateTime | dateTime |
| trang_thai | Condition.clinicalStatus | CodeableConcept |
| ghi_chu | Condition.note | Annotation |

---

### 2.9 F-PAT-009: Quan ly tien su gia dinh

**Phan loai**: MVP - Must Have | **Sprint**: S4

**Mo ta**: Ghi nhan tien su benh ly gia dinh (di truyen) cua benh nhan, bao gom benh ly cua cha, me, anh chi em, ong ba. Thong tin nay giup bac si danh gia nguy co di truyen.

**Actor**: Bac si, Dieu duong

**Precondition**:
- Ho so benh nhan da ton tai

**Postcondition**:
- Tien su gia dinh duoc luu vao ho so benh nhan

**Business Rules**:
- **BR-PAT-046**: Moi quan he gia dinh bat buoc chon tu danh muc: Cha, Me, Anh/Chi/Em, Ong/Ba noi, Ong/Ba ngoai, Chu/Bac/Co/Di/Cau, Khac
- **BR-PAT-047**: Ho tro ghi nhan nhieu tien su cho cung mot thanh vien gia dinh
- **BR-PAT-048**: Danh muc benh ly gia dinh thuong gap: Tim mach, Dai thao duong, Ung thu, Hen/Di ung, Tam than, Dot quy, Cao huyet ap, Khac

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| moi_quan_he | Co | enum | CHA, ME, ANH_CHI_EM, ONG_BA_NOI, ONG_BA_NGOAI, CHU_BAC_CO_DI_CAU, KHAC |
| ten_benh | Co | string(500) | Min 2 ky tu |
| ma_icd10 | Khong | string(10) | Danh muc ICD-10 |
| con_song | Khong | boolean | true/false |
| tuoi_phat_hien | Khong | integer | 0-150 |
| ghi_chu | Khong | text | Max 2000 ky tu |

**FHIR Resource Mapping**: `FamilyMemberHistory` resource

---

### 2.10 F-PAT-010: Quan ly di ung

**Phan loai**: MVP - Must Have | **Sprint**: S4

**Mo ta**: Ghi nhan va quan ly danh sach di ung cua benh nhan bao gom di ung thuoc, thuc pham, hoa chat, moi truong. Thong tin di ung duoc hien thi noi bat trong toan he thong, dac biet khi ke don thuoc (Module 4) de dam bao an toan benh nhan.

**Actor**: Bac si, Dieu duong, Duoc si

**Precondition**:
- Ho so benh nhan da ton tai

**Postcondition**:
- Thong tin di ung duoc luu va hien thi banner canh bao tren ho so benh nhan
- Su kien `patient.allergy.updated` phat qua Kafka
- Module Prescription (M4) nhan duoc cap nhat de kiem tra khi ke don

**Business Rules**:
- **BR-PAT-049**: Di ung thuoc BAT BUOC hien thi canh bao do khi bac si ke don (patient safety critical)
- **BR-PAT-050**: Muc do nghiem trong: Nhe, Trung binh, Nang, De doa tinh mang
- **BR-PAT-051**: Loai di ung: Thuoc, Thuc pham, Hoa chat, Moi truong, Latex, Khac
- **BR-PAT-052**: Trang thai di ung: Hoat dong (Active), Khong hoat dong (Inactive), Da xac nhan (Confirmed), Chua xac nhan (Unconfirmed)
- **BR-PAT-053**: Trieu chung/phan ung phai duoc ghi nhan cu the (vd: Phu mat, Soc phan ve, Noi ban...)
- **BR-PAT-054**: Benh nhan khong co di ung phai duoc ghi nhan tuong minh la "NKDA" (No Known Drug Allergies) de phan biet voi truong hop chua hoi
- **BR-PAT-055**: Di ung muc do "De doa tinh mang" hien thi banner DO dam tren toan bo trang ho so benh nhan

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| chat_gay_di_ung | Co | string(255) | Min 2 ky tu |
| loai_di_ung | Co | enum | THUOC, THUC_PHAM, HOA_CHAT, MOI_TRUONG, LATEX, KHAC |
| muc_do | Co | enum | NHE, TRUNG_BINH, NANG, DE_DOA_TINH_MANG |
| trang_thai | Co | enum | ACTIVE, INACTIVE, CONFIRMED, UNCONFIRMED |
| trieu_chung | Co | string(1000) | Mo ta phan ung |
| ngay_phat_hien | Khong | date | <= ngay hien tai |
| ma_snomed | Khong | string(20) | Ma SNOMED CT |
| ghi_chu | Khong | text | Max 2000 ky tu |

**FHIR Resource Mapping**: `AllergyIntolerance` resource
| Truong EMR | FHIR Path | Kieu FHIR |
|------------|-----------|-----------|
| chat_gay_di_ung | AllergyIntolerance.code | CodeableConcept |
| loai_di_ung | AllergyIntolerance.category | code (food/medication/environment/biologic) |
| muc_do | AllergyIntolerance.criticality | code (low/high/unable-to-assess) |
| trang_thai | AllergyIntolerance.clinicalStatus | CodeableConcept |
| trieu_chung | AllergyIntolerance.reaction.manifestation | CodeableConcept[] |
| ngay_phat_hien | AllergyIntolerance.onsetDateTime | dateTime |

---

### 2.11 F-PAT-011: Quan ly thuoc dang dung

**Phan loai**: MVP - Must Have | **Sprint**: S4

**Mo ta**: Ghi nhan danh sach thuoc benh nhan dang su dung (medication list), bao gom thuoc ke boi co so khac hoac thuoc tu mua. Thong tin nay phuc vu doi chieu thuoc (medication reconciliation) va kiem tra tuong tac thuoc khi ke don moi.

**Actor**: Bac si, Dieu duong, Duoc si

**Precondition**:
- Ho so benh nhan da ton tai

**Postcondition**:
- Danh sach thuoc dang dung duoc cap nhat
- Du lieu san sang cho Module Prescription (M4) kiem tra tuong tac

**Business Rules**:
- **BR-PAT-056**: Thuoc dang dung bao gom ca thuoc ke boi co so khac (external) va thuc pham chuc nang
- **BR-PAT-057**: Moi thuoc can ghi ro: ten thuoc, lieu dung, tan suat, duong dung, ly do su dung
- **BR-PAT-058**: Ho tro lien ket voi danh muc thuoc he thong (drug catalog) de chuan hoa ten thuoc
- **BR-PAT-059**: Trang thai: Dang dung, Da ngung, Khong ro

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| ten_thuoc | Co | string(255) | Min 2 ky tu |
| lieu_dung | Khong | string(100) | vd: "500mg", "10ml" |
| tan_suat | Khong | string(100) | vd: "2 lan/ngay", "sang/toi" |
| duong_dung | Khong | enum | UONG, TIEM, BÔI, NHO_MAT, KHAC |
| ly_do | Khong | string(500) | Mo ta ly do |
| ngay_bat_dau | Khong | date | |
| trang_thai | Co | enum | DANG_DUNG, DA_NGUNG, KHONG_RO |

**FHIR Resource Mapping**: `MedicationStatement` resource

---

### 2.12 F-PAT-012: Anh benh nhan

**Phan loai**: MVP - Should Have | **Sprint**: S4

**Mo ta**: Chup hoac tai len anh chan dung benh nhan de ho tro nhan dien nhanh. Anh duoc hien thi tren ho so benh nhan, phieu kham, va vong tay dinh danh.

**Actor**: Le tan, Dieu duong

**Precondition**:
- Ho so benh nhan da ton tai
- Nguoi dung co quyen `patient:update`

**Postcondition**:
- Anh duoc luu tru an toan (encrypted at rest)
- Anh hien thi tren header ho so benh nhan

**Business Rules**:
- **BR-PAT-060**: Dinh dang chap nhan: JPEG, PNG
- **BR-PAT-061**: Kich thuoc toi da: 5MB
- **BR-PAT-062**: Anh duoc luu dang da duoc resize (thumbnail 100x100, medium 300x300, original)
- **BR-PAT-063**: Anh la du lieu PHI, phai duoc ma hoa khi luu tru (AES-256)
- **BR-PAT-064**: Moi benh nhan chi co 1 anh chan dung chinh (active), anh cu duoc luu vao lich su

**FHIR Resource Mapping**: `Patient.photo` (Attachment)

---

### 2.13 F-PAT-013: Tai len tai lieu

**Phan loai**: MVP - Should Have | **Sprint**: S4

**Mo ta**: Cho phep tai len cac tai lieu lien quan den benh nhan: ket qua xet nghiem cu (tu co so khac), giay to tuy than, giay chuyen vien, giay ra vien, bao hiem.

**Actor**: Le tan, Dieu duong, Bac si

**Precondition**:
- Ho so benh nhan da ton tai
- Nguoi dung co quyen `patient:upload_document`

**Postcondition**:
- Tai lieu duoc luu tru an toan va lien ket voi ho so benh nhan
- Metadata (ten file, loai, ngay tai len, nguoi tai) duoc ghi nhan

**Business Rules**:
- **BR-PAT-065**: Dinh dang chap nhan: PDF, JPEG, PNG, DICOM
- **BR-PAT-066**: Kich thuoc toi da moi file: 20MB
- **BR-PAT-067**: Tong kich thuoc tai lieu moi benh nhan: 500MB (co the cau hinh theo tenant)
- **BR-PAT-068**: Tai lieu phai duoc phan loai: Ket qua XN, Giay to tuy than, Giay chuyen vien, Giay ra vien, Bao hiem, Don thuoc cu, Khac
- **BR-PAT-069**: Tai lieu la du lieu PHI, phai ma hoa khi luu tru
- **BR-PAT-070**: Khong cho phep xoa tai lieu da tai len, chi cho phep danh dau "vo hieu" (deactivate) boi Admin

**Validation Rules**:
| Truong | Bat buoc | Kieu | Validation |
|--------|----------|------|------------|
| file | Co | binary | Max 20MB, dinh dang cho phep |
| loai_tai_lieu | Co | enum | KET_QUA_XN, GIAY_TO, GIAY_CHUYEN_VIEN, GIAY_RA_VIEN, BAO_HIEM, DON_THUOC_CU, KHAC |
| ten_tai_lieu | Co | string(255) | Min 2 ky tu |
| mo_ta | Khong | string(500) | |
| ngay_tai_lieu | Khong | date | Ngay cua tai lieu goc |

**FHIR Resource Mapping**: `DocumentReference` resource

---

### 2.14 F-PAT-014: Phieu dong thuan dieu tri

**Phan loai**: MVP - Should Have | **Sprint**: S4

**Mo ta**: Quan ly phieu dong thuan dieu tri (informed consent) theo quy dinh phap luat. Ho tro ky dien tu hoac upload phieu da ky.

**Actor**: Bac si, Dieu duong, Le tan

**Precondition**:
- Ho so benh nhan da ton tai
- Benh nhan hoac nguoi dai dien co mat

**Postcondition**:
- Phieu dong thuan duoc luu vao ho so benh nhan
- Trang thai dong thuan duoc cap nhat

**Business Rules**:
- **BR-PAT-071**: Phieu dong thuan bat buoc truoc cac thu thuat xam lan, phau thuat, gay me (theo Luat KCB 2023)
- **BR-PAT-072**: Benh nhan duoi 18 tuoi hoac mat nang luc hanh vi: nguoi giam ho ky thay
- **BR-PAT-073**: Phieu dong thuan phai ghi ro: noi dung dieu tri, rui ro, phuong an thay the, quyen tu choi
- **BR-PAT-074**: Ho tro chu ky dien tu (digital signature) theo Luat Giao dich dien tu 2023
- **BR-PAT-075**: Phieu dong thuan khong duoc xoa, chi duoc thu hoi (revoke) voi ly do
- **BR-PAT-076**: Thoi han hieu luc cua phieu dong thuan do bac si quy dinh (mac dinh: den khi ket thuc dieu tri)

**FHIR Resource Mapping**: `Consent` resource

---

### 2.15 F-PAT-015: Dong thuan quyen rieng tu

**Phan loai**: MVP - Should Have | **Sprint**: S4

**Mo ta**: Quan ly su dong thuan cua benh nhan ve viec thu thap, xu ly va chia se du lieu ca nhan theo Nghi dinh 13/2023/ND-CP (PDPD) va quy dinh ve bao ve du lieu ca nhan.

**Actor**: Le tan, Admin

**Precondition**:
- Ho so benh nhan da ton tai hoac dang duoc tao moi

**Postcondition**:
- Trang thai dong thuan quyen rieng tu duoc ghi nhan
- Noi dung dong thuan cu the duoc luu tru

**Business Rules**:
- **BR-PAT-077**: Dong thuan BAT BUOC truoc khi thu thap du lieu ca nhan (theo ND 13/2023)
- **BR-PAT-078**: Dong thuan phai ro rang, rieng biet cho tung muc dich xu ly:
  - Kham chua benh (bat buoc)
  - Chia se voi bao hiem (tuy chon)
  - Gui thong bao SMS/Email (tuy chon)
  - Nghien cuu y hoc (tuy chon)
  - Chia se voi ben thu ba (tuy chon)
- **BR-PAT-079**: Benh nhan co quyen rut dong thuan bat ky luc nao (tru muc dich KCB bat buoc)
- **BR-PAT-080**: Luu tru lich su thay doi dong thuan (ai, luc nao, noi dung gi)
- **BR-PAT-081**: He thong phai dam bao du lieu chi duoc xu ly theo dung pham vi dong thuan

**FHIR Resource Mapping**: `Consent` resource (category: privacy)

---

### 2.16 F-PAT-016: Gan nhan benh nhan

**Phan loai**: MVP - Should Have | **Sprint**: S5

**Mo ta**: Gan nhan (tag) phan loai benh nhan de nhan dien nhanh va ap dung quy trinh dac biet. Cac nhan tieu bieu: VIP, Uu tien, Canh bao, Benh man tinh, Nguoi cao tuoi.

**Actor**: Le tan, Admin, Bac si

**Precondition**:
- Ho so benh nhan da ton tai

**Postcondition**:
- Nhan duoc gan va hien thi tren ho so benh nhan

**Business Rules**:
- **BR-PAT-082**: Nhan he thong (predefined): VIP, UU_TIEN, CANH_BAO, BENH_MAN_TINH, NGUOI_CAO_TUOI, TRE_EM, PHU_NU_MANG_THAI
- **BR-PAT-083**: Ho tro nhan tuy chinh (custom tag) do Admin tao
- **BR-PAT-084**: Moi nhan co mau sac va icon rieng de phan biet
- **BR-PAT-085**: Nhan VIP chi Admin/Manager duoc gan, anh huong den quy trinh tiep nhan (phong rieng, uu tien)
- **BR-PAT-086**: Nhan CANH_BAO hien thi banner vang tren ho so benh nhan

**FHIR Resource Mapping**: `Patient.meta.tag` hoac custom extension

---

### 2.17 F-PAT-017: Ghi chu benh nhan

**Phan loai**: MVP - Should Have | **Sprint**: S5

**Mo ta**: Ghi chu noi bo (internal notes) cua nhan vien y te ve benh nhan. Ghi chu nay chi hien thi cho nhan vien, khong hien thi tren Patient Portal.

**Actor**: Tat ca roles (tru benh nhan)

**Precondition**:
- Ho so benh nhan da ton tai
- Nguoi dung co quyen `patient:add_note`

**Postcondition**:
- Ghi chu duoc luu va hien thi theo thu tu thoi gian (moi nhat len dau)

**Business Rules**:
- **BR-PAT-087**: Ghi chu khong duoc xoa, chi duoc danh dau "vo hieu" (deactivate) boi nguoi tao hoac Admin
- **BR-PAT-088**: Moi ghi chu ghi ro: nguoi tao, thoi diem, noi dung, muc do (Binh thuong, Quan trong, Khan cap)
- **BR-PAT-089**: Ghi chu muc do "Khan cap" tao notification cho toan bo nhan vien lien quan
- **BR-PAT-090**: Ghi chu khong thay the cho clinical notes trong benh an (Module 3)

**FHIR Resource Mapping**: `Communication` resource hoac custom extension

---

### 2.18 F-PAT-018: Timeline benh nhan

**Phan loai**: MVP - Should Have | **Sprint**: S4

**Mo ta**: Hien thi dong thoi gian (timeline) toan bo lich su kham chua benh cua benh nhan, bao gom: luot kham, xet nghiem, don thuoc, thu thuat, nhap/xuat vien. Timeline tong hop du lieu tu nhieu module.

**Actor**: Bac si, Dieu duong, Admin

**Precondition**:
- Ho so benh nhan da ton tai
- Nguoi dung co quyen `patient:read`

**Postcondition**:
- Timeline duoc hien thi theo thu tu thoi gian

**Business Rules**:
- **BR-PAT-091**: Timeline tong hop tu lieu tu cac module: Encounter (M3), Prescription (M4), Lab (M5), Imaging (M6), Appointment (M2)
- **BR-PAT-092**: Ho tro loc theo loai su kien, khoang thoi gian
- **BR-PAT-093**: Moi su kien hien thi: thoi diem, loai su kien, tom tat, link den chi tiet
- **BR-PAT-094**: Timeline tai theo trang (lazy loading) de dam bao hieu nang

**FHIR Resource Mapping**: Khong anh xa truc tiep; du lieu duoc tong hop tu nhieu FHIR resources

---

### 2.19 F-PAT-019: Nguon gioi thieu

**Phan loai**: Post-MVP

**Mo ta**: Theo doi nguon gioi thieu benh nhan den phong kham (bac si gioi thieu, benh nhan cu, quang cao, website, Zalo, khac) de phuc vu phan tich marketing.

**Actor**: Le tan, Admin

**Business Rules**:
- **BR-PAT-095**: Danh muc nguon: Bac si gioi thieu, Benh nhan cu, Website, Zalo/Facebook, Quang cao, Tu den, Khac
- **BR-PAT-096**: Neu nguon la "Bac si gioi thieu": ghi ro ten bac si va co so y te

---

### 2.20 F-PAT-020: Phan nhom benh nhan

**Phan loai**: Post-MVP

**Mo ta**: Phan nhom benh nhan theo cac tieu chi: benh ly (vd: dai thao duong), do tuoi (vd: nhi, nguoi cao tuoi), khu vuc (vd: Quan 1, Binh Thanh). Phuc vu cham soc chu dong va chien dich suc khoe.

**Actor**: Admin, Manager, Bac si

**Business Rules**:
- **BR-PAT-097**: Nhom co the la tinh (static -- gan thu cong) hoac dong (dynamic -- tu dong dua tren tieu chi)
- **BR-PAT-098**: Moi benh nhan co the thuoc nhieu nhom dong thoi

---

### 2.21 F-PAT-021: Danh sach chan

**Phan loai**: Post-MVP

**Mo ta**: Quan ly danh sach benh nhan bi chan vi vi pham noi quy (hanh vi bao luc, khong thanh toan, gian lan bao hiem). Benh nhan bi chan se bi canh bao khi dang ky kham.

**Actor**: Admin, Manager

**Business Rules**:
- **BR-PAT-099**: Chi Admin/Manager co quyen them/xoa khoi danh sach chan
- **BR-PAT-100**: Bat buoc ghi ly do chan va thoi han chan
- **BR-PAT-101**: Benh nhan bi chan van duoc kham cap cuu (patient safety first -- khong bao gio tu choi cap cuu)
- **BR-PAT-102**: Khi benh nhan bi chan dang ky kham, he thong hien thi canh bao cho le tan nhung KHONG tu dong tu choi

---

### 2.22 F-PAT-022: Quan he benh nhan

**Phan loai**: Post-MVP

**Mo ta**: Lien ket quan he gia dinh giua cac benh nhan trong he thong (vo/chong, con, bo me). Ho tro truy cap ho so thanh vien gia dinh va quan ly ho so tre em qua tai khoan phu huynh.

**Actor**: Le tan, Admin

**Business Rules**:
- **BR-PAT-103**: Moi quan he la hai chieu: neu A la cha cua B thi B la con cua A
- **BR-PAT-104**: Danh muc quan he: Vo/Chong, Con, Bo/Me, Anh/Chi/Em, Ong/Ba, Chau

**FHIR Resource Mapping**: `RelatedPerson` resource

---

### 2.23 F-PAT-023: Truy cap cong benh nhan

**Phan loai**: Post-MVP

**Mo ta**: Cap quyen dang nhap vao Patient Portal (Module 12) cho benh nhan. Tao tai khoan Keycloak cho benh nhan, lien ket voi ho so EMR.

**Actor**: Le tan, Admin

**Business Rules**:
- **BR-PAT-105**: Tai khoan Patient Portal tao trong Keycloak realm cua tenant
- **BR-PAT-106**: Xac thuc bang SĐT + OTP hoac Email + mat khau
- **BR-PAT-107**: Benh nhan chi xem duoc ho so cua minh va nguoi ma ho co quyen giam ho

---

### 2.24 F-PAT-024: Ma QR benh nhan

**Phan loai**: MVP - Should Have | **Sprint**: S5

**Mo ta**: Tao ma QR chua ma benh nhan (MPI) de ho tro dinh danh nhanh tai quay le tan, phong kham, nha thuoc. QR code duoc in tren the kham benh hoac hien thi tren app.

**Actor**: Le tan, he thong

**Precondition**:
- Ho so benh nhan da ton tai va co ma benh nhan

**Postcondition**:
- Ma QR duoc tao va luu vao ho so

**Business Rules**:
- **BR-PAT-108**: QR code chua noi dung la ma benh nhan (MPI), KHONG chua thong tin y te nhay cam
- **BR-PAT-109**: Dinh dang QR: QR Code version 2+ (ISO/IEC 18004)
- **BR-PAT-110**: QR code co the in tren the kham benh (kich thuoc 3x3cm) hoac hien thi tren app
- **BR-PAT-111**: Quet QR tu dong tim kiem va mo ho so benh nhan

---

### 2.25 F-PAT-025: Ma dinh danh duy nhat (MPI)

**Phan loai**: MVP - Must Have | **Sprint**: S3

**Mo ta**: He thong tu dong sinh ma benh nhan duy nhat (Master Patient Index - MPI) khi tao ho so moi. Ma nay la dinh danh chinh cua benh nhan trong toan he thong, khong thay doi va khong trung lap.

**Actor**: He thong (tu dong)

**Business Rules**:
- **BR-PAT-112**: Format ma: `PAT` + `yyMMdd` + `NNNNN` (5 so tu tang) = 14 ky tu. Vi du: PAT2603150001
- **BR-PAT-113**: Ma benh nhan la duy nhat trong toan tenant (khong trung giua cac benh nhan cung phong kham)
- **BR-PAT-114**: Ma benh nhan la bat bien (immutable) -- khong bao gio thay doi hoac tai su dung
- **BR-PAT-115**: Sequence number tu tang su dung PostgreSQL SEQUENCE dam bao khong trung trong moi truong concurrent
- **BR-PAT-116**: Cross-tenant: trong tuong lai, can xem xet Global MPI de lien thong giua cac phong kham (Post-MVP, Module 13)

**FHIR Resource Mapping**: `Patient.identifier` (system: MPI)

---

### 2.26 F-PAT-026: Kiem tra quyen loi BHYT

**Phan loai**: Post-MVP

**Mo ta**: Tich hop voi cong BHXH de tra cuu truc tuyen tinh trang the BHYT cua benh nhan: con han hay het han, noi dang ky KCB ban dau, quyen loi huong.

**Actor**: Le tan

**Business Rules**:
- **BR-PAT-117**: Ket noi API cong BHXH de tra cuu theo ma the BHYT va CCCD
- **BR-PAT-118**: Cache ket qua tra cuu trong 24 gio (Redis)
- **BR-PAT-119**: Neu khong ket noi duoc API BHXH, cho phep nhap thu cong va danh dau "Chua xac minh"

---

### 2.27 F-PAT-027: Phat hien ho so trung

**Phan loai**: Post-MVP

**Mo ta**: He thong tu dong quet va phat hien cac ho so benh nhan co nghi ngo trung lap dua tren cac tieu chi: CCCD trung, ho ten + ngay sinh trung, SĐT trung. Hien thi danh sach nghi ngo de Admin xu ly.

**Actor**: He thong (tu dong), Admin

**Business Rules**:
- **BR-PAT-120**: Cac tieu chi phat hien trung:
  - CCCD chinh xac trung: Do tin cay 100%
  - Ho ten + ngay sinh trung: Do tin cay 90%
  - SĐT trung: Do tin cay 80%
  - Ho ten tuong tu (fuzzy) + cung dia chi: Do tin cay 70%
- **BR-PAT-121**: He thong chay duplicate detection khi tao ho so moi (real-time) va dinh ky hang ngay (batch)
- **BR-PAT-122**: Ket qua phat hien duoc xep theo do tin cay giam dan
- **BR-PAT-123**: Admin xem xet va quyet dinh: Gop (merge), Khong trung (dismiss), De sau

---

### 2.28 F-PAT-028: Phan tich nhan khau hoc

**Phan loai**: Post-MVP

**Mo ta**: Dashboard thong ke benh nhan theo cac chieu nhan khau hoc: do tuoi, gioi tinh, khu vuc dia ly, dan toc, nghe nghiep. Phuc vu quan ly va bao cao.

**Actor**: Manager, Director, Admin

**Business Rules**:
- **BR-PAT-124**: Bieu do phan bo theo nhom tuoi: 0-5, 6-17, 18-30, 31-45, 46-60, >60
- **BR-PAT-125**: Bieu do phan bo theo gioi tinh
- **BR-PAT-126**: Ban do nhiet (heatmap) theo khu vuc dia ly (quan/huyen)
- **BR-PAT-127**: Du lieu duoc tu dong tinh toan va cache, cap nhat moi 1 gio
- **BR-PAT-128**: Ho tro loc theo khoang thoi gian dang ky

---

### 2.29 F-PAT-029: Tuy chon lien lac

**Phan loai**: Post-MVP

**Mo ta**: Quan ly kenh lien lac uu tien cua benh nhan: SMS, Email, Zalo, Dien thoai. Benh nhan co the chon kenh nhan thong bao lich hen, ket qua xet nghiem, nhac thuoc.

**Actor**: Le tan, benh nhan (qua Patient Portal)

**Business Rules**:
- **BR-PAT-129**: Kenh lien lac: SMS, Email, Zalo, Dien thoai, Khong lien lac
- **BR-PAT-130**: Benh nhan co the chon nhieu kenh dong thoi
- **BR-PAT-131**: Tuy chon "Khong lien lac" phai duoc ton trong, khong gui thong bao marketing (nhung van gui thong bao KCB thiet yeu)
- **BR-PAT-132**: Tuy chon lien lac lien ket voi Privacy Consent (F-PAT-015)

---

### 2.30 F-PAT-030: Quan ly trang thai benh nhan

**Phan loai**: MVP - Should Have | **Sprint**: S5

**Mo ta**: Theo doi va cap nhat trang thai benh nhan trong he thong: Dang dieu tri, Xuat vien, Chuyen vien, Tu vong, Khong hoat dong.

**Actor**: Bac si, Dieu duong, Admin

**Precondition**:
- Ho so benh nhan da ton tai

**Postcondition**:
- Trang thai benh nhan duoc cap nhat
- Audit log ghi nhan thay doi trang thai
- Su kien `patient.status.changed` phat qua Kafka

**Business Rules**:
- **BR-PAT-133**: Cac trang thai hop le: HOAT_DONG, DANG_DIEU_TRI, XUAT_VIEN, CHUYEN_VIEN, TU_VONG, KHONG_HOAT_DONG
- **BR-PAT-134**: Luong chuyen trang thai hop le:
  - HOAT_DONG -> DANG_DIEU_TRI (khi nhap vien)
  - DANG_DIEU_TRI -> XUAT_VIEN (khi ra vien)
  - DANG_DIEU_TRI -> CHUYEN_VIEN (khi chuyen tuyen)
  - DANG_DIEU_TRI -> TU_VONG
  - XUAT_VIEN -> HOAT_DONG (khi tai kham)
  - CHUYEN_VIEN -> HOAT_DONG (khi quay lai)
  - Bat ky -> KHONG_HOAT_DONG (admin deactivate)
- **BR-PAT-135**: Trang thai TU_VONG la khong the dao nguoc va chi Bac si/Admin moi duoc dat
- **BR-PAT-136**: Thay doi trang thai sang TU_VONG bat buoc nhap ngay mat va nguyen nhan (ICD-10)
- **BR-PAT-137**: Ho so benh nhan KHONG BAO GIO bi xoa khoi he thong (soft delete only, luu tru 10 nam theo TT 46/2018)

**FHIR Resource Mapping**: `Patient.active` + `Patient.deceasedDateTime`

---

## 3. Data Model

### 3.1 Entity Relationship Diagram (mo ta)

```
Patient (1) ----< PatientInsurance (N)
Patient (1) ----< EmergencyContact (N)
Patient (1) ----< MedicalHistory (N)
Patient (1) ----< FamilyHistory (N)
Patient (1) ----< Allergy (N)
Patient (1) ----< CurrentMedication (N)
Patient (1) ----< PatientDocument (N)
Patient (1) ----< Consent (N)
Patient (1) ----< PatientTag (N)
Patient (1) ----< PatientNote (N)
Patient (1) ----< PatientRelationship (N)
Patient (1) ----< PatientStatusHistory (N)
Patient (1) ---- PatientPortalAccount (0..1)
Tag (1) ----< PatientTag (N)
```

### 3.2 Cac Entity chinh

#### 3.2.1 Patient (benh nhan)

| Cot | Kieu | Bat buoc | Mo ta | PHI | Index |
|-----|------|----------|-------|-----|-------|
| id | UUID | Co | Primary key | Khong | PK |
| tenant_id | UUID | Co | FK den Tenant | Khong | Yes |
| patient_code | VARCHAR(14) | Co | Ma benh nhan (MPI), unique | Khong | Unique |
| first_name_encrypted | BYTEA | Co | Ten (ma hoa AES-256) | Co | - |
| last_name_encrypted | BYTEA | Co | Ho (ma hoa AES-256) | Co | - |
| full_name | VARCHAR(255) | Co | Ho ten day du (de search) | Co | GIN (trigram) |
| date_of_birth | DATE | Co | Ngay sinh | Co | Yes |
| gender | VARCHAR(10) | Co | Gioi tinh: NAM, NU, KHAC | Khong | Yes |
| national_id_encrypted | BYTEA | Khong | CCCD/CMND (ma hoa) | Co | - |
| national_id_hash | VARCHAR(64) | Khong | SHA-256 hash cua CCCD (de check unique) | Khong | Unique |
| phone_encrypted | BYTEA | Co | SĐT (ma hoa) | Co | - |
| phone_hash | VARCHAR(64) | Co | SHA-256 hash cua SĐT | Khong | Yes |
| email_encrypted | BYTEA | Khong | Email (ma hoa) | Co | - |
| nationality | VARCHAR(2) | Co | Ma quoc gia ISO 3166-1, mac dinh VN | Khong | - |
| ethnicity | VARCHAR(50) | Khong | Dan toc | Khong | - |
| occupation | VARCHAR(255) | Khong | Nghe nghiep | Khong | - |
| education_level | VARCHAR(20) | Khong | Trinh do hoc van | Khong | - |
| marital_status | VARCHAR(20) | Khong | Tinh trang hon nhan | Khong | - |
| blood_type | VARCHAR(5) | Khong | Nhom mau | Khong | - |
| address_province | VARCHAR(100) | Co | Tinh/TP | Khong | Yes |
| address_district | VARCHAR(100) | Co | Quan/Huyen | Khong | - |
| address_ward | VARCHAR(100) | Co | Phuong/Xa | Khong | - |
| address_street | VARCHAR(500) | Khong | So nha, duong | Co | - |
| address_province_code | VARCHAR(10) | Co | Ma tinh theo danh muc | Khong | - |
| address_district_code | VARCHAR(10) | Co | Ma huyen theo danh muc | Khong | - |
| address_ward_code | VARCHAR(10) | Co | Ma xa theo danh muc | Khong | - |
| photo_url | VARCHAR(500) | Khong | URL anh chan dung | Khong | - |
| qr_code_data | VARCHAR(500) | Khong | Du lieu QR code | Khong | - |
| status | VARCHAR(20) | Co | Trang thai benh nhan | Khong | Yes |
| is_deceased | BOOLEAN | Co | Da tu vong | Khong | - |
| deceased_date | DATE | Khong | Ngay mat | Co | - |
| nkda | BOOLEAN | Co | No Known Drug Allergies, mac dinh false | Khong | - |
| referral_source | VARCHAR(50) | Khong | Nguon gioi thieu | Khong | - |
| version | INTEGER | Co | So phien ban ho so, mac dinh 1 | Khong | - |
| created_at | TIMESTAMPTZ | Co | Thoi diem tao | Khong | Yes |
| created_by | UUID | Co | Nguoi tao | Khong | - |
| updated_at | TIMESTAMPTZ | Co | Thoi diem cap nhat cuoi | Khong | - |
| updated_by | UUID | Co | Nguoi cap nhat cuoi | Khong | - |
| deleted_at | TIMESTAMPTZ | Khong | Soft delete timestamp | Khong | - |

**Ghi chu PHI Encryption**:
- Cac cot `_encrypted` duoc ma hoa bang AES-256-GCM tai application level (NestJS)
- `_hash` duoc su dung de tim kiem chinh xac (exact match) ma khong can giai ma
- `full_name` luu plaintext de phuc vu full-text search (duoc bao ve boi tenant isolation va RBAC)

#### 3.2.2 PatientInsurance (bao hiem)

| Cot | Kieu | Bat buoc | Mo ta |
|-----|------|----------|-------|
| id | UUID | Co | PK |
| patient_id | UUID | Co | FK -> Patient |
| insurance_type | VARCHAR(20) | Co | BHYT, TU_NHAN |
| card_number_encrypted | BYTEA | Co | So the BH (ma hoa) |
| card_number_hash | VARCHAR(64) | Co | Hash de check unique |
| issuer | VARCHAR(255) | Khong | Co quan/cong ty BH cap |
| primary_care_facility | VARCHAR(5) | Khong | Ma CSYT noi dang ky KCB ban dau |
| effective_date | DATE | Khong | Ngay hieu luc |
| expiry_date | DATE | Khong | Ngay het han |
| copay_rate | INTEGER | Khong | Ty le dong chi tra (%) |
| is_primary | BOOLEAN | Co | La BH chinh? |
| status | VARCHAR(20) | Co | ACTIVE, EXPIRED, SUSPENDED |
| verified | BOOLEAN | Co | Da xac minh qua BHXH? Mac dinh false |
| verified_at | TIMESTAMPTZ | Khong | Thoi diem xac minh |
| created_at | TIMESTAMPTZ | Co | |
| updated_at | TIMESTAMPTZ | Co | |

#### 3.2.3 Allergy (di ung)

| Cot | Kieu | Bat buoc | Mo ta |
|-----|------|----------|-------|
| id | UUID | Co | PK |
| patient_id | UUID | Co | FK -> Patient |
| allergen | VARCHAR(255) | Co | Chat gay di ung |
| allergy_type | VARCHAR(20) | Co | THUOC, THUC_PHAM, HOA_CHAT, MOI_TRUONG, LATEX, KHAC |
| severity | VARCHAR(20) | Co | NHE, TRUNG_BINH, NANG, DE_DOA_TINH_MANG |
| clinical_status | VARCHAR(20) | Co | ACTIVE, INACTIVE, CONFIRMED, UNCONFIRMED |
| reaction | TEXT | Co | Mo ta phan ung |
| onset_date | DATE | Khong | Ngay phat hien |
| snomed_code | VARCHAR(20) | Khong | Ma SNOMED CT |
| note | TEXT | Khong | Ghi chu |
| recorded_by | UUID | Co | Nguoi ghi nhan |
| created_at | TIMESTAMPTZ | Co | |
| updated_at | TIMESTAMPTZ | Co | |

#### 3.2.4 MedicalHistory (tien su benh)

| Cot | Kieu | Bat buoc | Mo ta |
|-----|------|----------|-------|
| id | UUID | Co | PK |
| patient_id | UUID | Co | FK -> Patient |
| condition_name | VARCHAR(500) | Co | Ten benh |
| icd10_code | VARCHAR(10) | Khong | Ma ICD-10 |
| onset_date | DATE | Khong | Ngay phat hien |
| clinical_status | VARCHAR(20) | Co | DANG_DIEU_TRI, DA_KHOI, MAN_TINH, KHONG_RO |
| treating_facility | VARCHAR(255) | Khong | Co so dieu tri |
| note | TEXT | Khong | Ghi chu |
| recorded_by | UUID | Co | Nguoi ghi nhan |
| created_at | TIMESTAMPTZ | Co | |
| updated_at | TIMESTAMPTZ | Co | |

#### 3.2.5 FamilyHistory (tien su gia dinh)

| Cot | Kieu | Bat buoc | Mo ta |
|-----|------|----------|-------|
| id | UUID | Co | PK |
| patient_id | UUID | Co | FK -> Patient |
| relationship | VARCHAR(20) | Co | CHA, ME, ANH_CHI_EM, ONG_BA_NOI, ONG_BA_NGOAI, KHAC |
| condition_name | VARCHAR(500) | Co | Ten benh |
| icd10_code | VARCHAR(10) | Khong | Ma ICD-10 |
| is_alive | BOOLEAN | Khong | Con song |
| onset_age | INTEGER | Khong | Tuoi phat hien |
| note | TEXT | Khong | Ghi chu |
| recorded_by | UUID | Co | |
| created_at | TIMESTAMPTZ | Co | |
| updated_at | TIMESTAMPTZ | Co | |

#### 3.2.6 EmergencyContact (lien he khan cap)

| Cot | Kieu | Bat buoc | Mo ta |
|-----|------|----------|-------|
| id | UUID | Co | PK |
| patient_id | UUID | Co | FK -> Patient |
| name_encrypted | BYTEA | Co | Ho ten (ma hoa) |
| relationship | VARCHAR(20) | Co | Moi quan he |
| phone_encrypted | BYTEA | Co | SĐT (ma hoa) |
| address | VARCHAR(500) | Khong | Dia chi |
| priority_order | INTEGER | Co | Thu tu uu tien (1-5) |
| created_at | TIMESTAMPTZ | Co | |
| updated_at | TIMESTAMPTZ | Co | |

#### 3.2.7 Consent (dong thuan)

| Cot | Kieu | Bat buoc | Mo ta |
|-----|------|----------|-------|
| id | UUID | Co | PK |
| patient_id | UUID | Co | FK -> Patient |
| consent_type | VARCHAR(30) | Co | TREATMENT, PRIVACY, RESEARCH, TELEMEDICINE |
| purpose | VARCHAR(100) | Co | Muc dich cu the |
| status | VARCHAR(20) | Co | GRANTED, REVOKED, PENDING |
| granted_date | TIMESTAMPTZ | Khong | Thoi diem dong y |
| revoked_date | TIMESTAMPTZ | Khong | Thoi diem rut lai |
| revoke_reason | TEXT | Khong | Ly do rut dong thuan |
| document_url | VARCHAR(500) | Khong | URL tai lieu da ky |
| digital_signature | TEXT | Khong | Chu ky dien tu |
| granted_by | VARCHAR(255) | Khong | Nguoi ky (BN hoac nguoi giam ho) |
| witness | VARCHAR(255) | Khong | Nguoi lam chung |
| expiry_date | DATE | Khong | Ngay het hieu luc |
| created_by | UUID | Co | Nhan vien tao |
| created_at | TIMESTAMPTZ | Co | |
| updated_at | TIMESTAMPTZ | Co | |

#### 3.2.8 PatientAuditLog (nhat ky kiem soat)

| Cot | Kieu | Bat buoc | Mo ta |
|-----|------|----------|-------|
| id | UUID | Co | PK |
| patient_id | UUID | Co | FK -> Patient |
| action | VARCHAR(50) | Co | CREATE, UPDATE, VIEW, MERGE, STATUS_CHANGE |
| entity_type | VARCHAR(50) | Co | PATIENT, ALLERGY, INSURANCE, etc. |
| entity_id | UUID | Co | ID cua entity bi thay doi |
| field_name | VARCHAR(100) | Khong | Ten truong thay doi |
| old_value | TEXT | Khong | Gia tri cu |
| new_value | TEXT | Khong | Gia tri moi |
| reason | TEXT | Khong | Ly do thay doi |
| performed_by | UUID | Co | Nguoi thuc hien |
| performed_at | TIMESTAMPTZ | Co | Thoi diem thuc hien |
| ip_address | VARCHAR(45) | Co | Dia chi IP |
| user_agent | VARCHAR(500) | Khong | Trinh duyet/thiet bi |
| hash | VARCHAR(64) | Co | SHA-256 hash cua record (immutable verification) |
| previous_hash | VARCHAR(64) | Khong | Hash cua record truoc do (hash chain) |

**Ghi chu**: Audit log su dung hash chain (moi record chua hash cua record truoc) de dam bao tinh bat bien (immutable). Khong cho phep UPDATE hoac DELETE tren bang nay.

---

## 4. API Endpoints

### 4.1 Patient CRUD

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| POST | `/api/v1/patients` | Tao benh nhan moi | patient:create | S3 |
| GET | `/api/v1/patients` | Danh sach benh nhan (phan trang + search) | patient:read | S3 |
| GET | `/api/v1/patients/:id` | Chi tiet benh nhan | patient:read | S3 |
| PATCH | `/api/v1/patients/:id` | Cap nhat thong tin benh nhan | patient:update | S3 |
| GET | `/api/v1/patients/search?q=keyword` | Tim kiem toan van (Elasticsearch) | patient:read | S3 |
| GET | `/api/v1/patients/check-duplicate` | Kiem tra trung lap truoc khi tao | patient:create | S3 |
| POST | `/api/v1/patients/:id/merge` | Gop ho so trung | patient:merge | Post-MVP |
| PATCH | `/api/v1/patients/:id/status` | Cap nhat trang thai | patient:update_status | S5 |

### 4.2 Patient Demographics

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/demographics` | Xem thong tin nhan khau hoc | patient:read | S3 |
| PATCH | `/api/v1/patients/:id/demographics` | Cap nhat nhan khau hoc | patient:update | S3 |

### 4.3 Insurance

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/insurances` | Danh sach bao hiem | patient:read | S3 |
| POST | `/api/v1/patients/:id/insurances` | Them bao hiem | patient:update | S3 |
| PATCH | `/api/v1/patients/:id/insurances/:insuranceId` | Cap nhat bao hiem | patient:update | S3 |
| DELETE | `/api/v1/patients/:id/insurances/:insuranceId` | Xoa bao hiem | patient:update | S3 |
| POST | `/api/v1/patients/:id/insurances/:insuranceId/verify` | Xac minh BHYT online | patient:verify_insurance | Post-MVP |

### 4.4 Emergency Contacts

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/emergency-contacts` | Danh sach lien he khan cap | patient:read | S3 |
| POST | `/api/v1/patients/:id/emergency-contacts` | Them lien he khan cap | patient:update | S3 |
| PATCH | `/api/v1/patients/:id/emergency-contacts/:contactId` | Cap nhat | patient:update | S3 |
| DELETE | `/api/v1/patients/:id/emergency-contacts/:contactId` | Xoa | patient:update | S3 |

### 4.5 Medical History

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/medical-history` | Danh sach tien su benh | patient:read | S4 |
| POST | `/api/v1/patients/:id/medical-history` | Them tien su benh | medical_history:create | S4 |
| PATCH | `/api/v1/patients/:id/medical-history/:historyId` | Cap nhat | medical_history:update | S4 |

### 4.6 Family History

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/family-history` | Danh sach tien su gia dinh | patient:read | S4 |
| POST | `/api/v1/patients/:id/family-history` | Them tien su gia dinh | medical_history:create | S4 |
| PATCH | `/api/v1/patients/:id/family-history/:historyId` | Cap nhat | medical_history:update | S4 |

### 4.7 Allergies

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/allergies` | Danh sach di ung | patient:read | S4 |
| POST | `/api/v1/patients/:id/allergies` | Them di ung | allergy:create | S4 |
| PATCH | `/api/v1/patients/:id/allergies/:allergyId` | Cap nhat | allergy:update | S4 |
| POST | `/api/v1/patients/:id/allergies/nkda` | Danh dau NKDA | allergy:create | S4 |

### 4.8 Current Medications

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/medications` | Danh sach thuoc dang dung | patient:read | S4 |
| POST | `/api/v1/patients/:id/medications` | Them thuoc | medication:create | S4 |
| PATCH | `/api/v1/patients/:id/medications/:medId` | Cap nhat | medication:update | S4 |

### 4.9 Documents

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/documents` | Danh sach tai lieu | patient:read | S4 |
| POST | `/api/v1/patients/:id/documents` | Tai len tai lieu | patient:upload_document | S4 |
| GET | `/api/v1/patients/:id/documents/:docId/download` | Tai xuong tai lieu | patient:read | S4 |
| PATCH | `/api/v1/patients/:id/documents/:docId` | Cap nhat metadata | patient:update | S4 |

### 4.10 Consent

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/consents` | Danh sach dong thuan | patient:read | S4 |
| POST | `/api/v1/patients/:id/consents` | Tao dong thuan moi | consent:create | S4 |
| PATCH | `/api/v1/patients/:id/consents/:consentId` | Cap nhat (vd: revoke) | consent:update | S4 |

### 4.11 Tags

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/tags` | Danh sach nhan | patient:read | S5 |
| POST | `/api/v1/patients/:id/tags` | Gan nhan | patient:tag | S5 |
| DELETE | `/api/v1/patients/:id/tags/:tagId` | Go nhan | patient:tag | S5 |
| GET | `/api/v1/tags` | Danh muc nhan | patient:read | S5 |
| POST | `/api/v1/tags` | Tao nhan moi | admin:manage_tags | S5 |

### 4.12 Notes

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/notes` | Danh sach ghi chu | patient:read | S5 |
| POST | `/api/v1/patients/:id/notes` | Them ghi chu | patient:add_note | S5 |
| PATCH | `/api/v1/patients/:id/notes/:noteId` | Cap nhat | patient:add_note | S5 |

### 4.13 Timeline

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/patients/:id/timeline` | Dong thoi gian benh nhan | patient:read | S4 |

### 4.14 Photo & QR

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| POST | `/api/v1/patients/:id/photo` | Tai len anh chan dung | patient:update | S4 |
| GET | `/api/v1/patients/:id/qr-code` | Lay ma QR | patient:read | S5 |

### 4.15 Master Data (Reference)

| Method | Endpoint | Mo ta | Permission | Sprint |
|--------|----------|-------|------------|--------|
| GET | `/api/v1/reference/provinces` | Danh muc tinh/TP | public | S3 |
| GET | `/api/v1/reference/districts?province_code=XX` | Danh muc quan/huyen | public | S3 |
| GET | `/api/v1/reference/wards?district_code=XX` | Danh muc phuong/xa | public | S3 |
| GET | `/api/v1/reference/ethnicities` | Danh muc dan toc | public | S3 |
| GET | `/api/v1/reference/occupations` | Danh muc nghe nghiep | public | S3 |

### 4.16 FHIR Endpoints (Post-MVP)

| Method | Endpoint | Mo ta | Sprint |
|--------|----------|-------|--------|
| GET | `/fhir/r4/Patient` | FHIR Patient search | Post-MVP |
| GET | `/fhir/r4/Patient/:id` | FHIR Patient read | Post-MVP |
| POST | `/fhir/r4/Patient` | FHIR Patient create | Post-MVP |
| PUT | `/fhir/r4/Patient/:id` | FHIR Patient update | Post-MVP |
| GET | `/fhir/r4/AllergyIntolerance?patient=:id` | FHIR Allergy search | Post-MVP |
| GET | `/fhir/r4/Condition?patient=:id` | FHIR Condition search | Post-MVP |
| GET | `/fhir/r4/Coverage?patient=:id` | FHIR Coverage search | Post-MVP |

---

## 5. Business Rules Tong hop

### 5.1 An toan benh nhan (Patient Safety)

| Ma | Quy tac | Muc do |
|----|---------|--------|
| BR-SAFE-001 | Di ung thuoc LUON LUON hien thi canh bao do khi ke don | Critical |
| BR-SAFE-002 | Benh nhan bi chan van duoc kham cap cuu | Critical |
| BR-SAFE-003 | Trang thai TU_VONG la khong the dao nguoc | Critical |
| BR-SAFE-004 | Ho so benh nhan khong bao gio bi xoa (soft delete, luu 10 nam) | Critical |
| BR-SAFE-005 | Benh nhan < 6 tuoi bat buoc co thong tin nguoi giam ho | High |

### 5.2 Bao mat du lieu (Data Security)

| Ma | Quy tac | Muc do |
|----|---------|--------|
| BR-SEC-001 | Truong PHI (ten, CCCD, SĐT, email) ma hoa AES-256 at rest | Critical |
| BR-SEC-002 | Hash (SHA-256) cua CCCD va SĐT de check unique/search chinh xac | Critical |
| BR-SEC-003 | Audit log bat bien (immutable) voi hash chain | Critical |
| BR-SEC-004 | MFA bat buoc khi truy cap du lieu benh nhan | High |
| BR-SEC-005 | Anh benh nhan va tai lieu ma hoa khi luu tru | High |
| BR-SEC-006 | Tenant isolation: moi truy van phai co tenant_id filter | Critical |

### 5.3 Tuan thu phap luat (Compliance)

| Ma | Quy tac | Can cu phap ly |
|----|---------|----------------|
| BR-COMP-001 | Dong thuan bat buoc truoc khi thu thap du lieu ca nhan | ND 13/2023 |
| BR-COMP-002 | Luu tru ho so benh an toi thieu 10 nam | TT 46/2018 |
| BR-COMP-003 | Du lieu benh nhan phai co ban sao tren server tai VN | ND 53/2022 |
| BR-COMP-004 | Thong bao vi pham du lieu trong 72 gio | ND 13/2023 |
| BR-COMP-005 | Benh nhan co quyen truy cap va yeu cau chinh sua du lieu | ND 13/2023 |
| BR-COMP-006 | Chu ky dien tu tren phieu dong thuan | Luat GDDT 2023 |
| BR-COMP-007 | Danh muc don vi hanh chinh theo QCVN 01:2025/BYT Phu luc E | QCVN 01:2025 |

### 5.4 Multi-tenant

| Ma | Quy tac | Muc do |
|----|---------|--------|
| BR-MT-001 | Moi tenant su dung database rieng (emr_{clinic_slug}) | Critical |
| BR-MT-002 | Moi API request phai duoc xac dinh tenant truoc khi xu ly | Critical |
| BR-MT-003 | Ma benh nhan duy nhat trong pham vi tenant | Critical |
| BR-MT-004 | Elasticsearch index tach biet theo tenant | Critical |
| BR-MT-005 | File upload luu trong folder/bucket rieng theo tenant | High |

---

## 6. Mo ta Giao dien chinh (Wireframe Descriptions)

### 6.1 Man hinh Danh sach benh nhan

**URL**: `/patients`

**Layout**:
- **Header**: Thanh tim kiem chinh (search bar) voi placeholder "Tim theo ten, ma BN, CCCD, SĐT..."
- **Bo loc**: Gioi tinh, Trang thai, Khoang ngay dang ky, Nhan (tag)
- **Bang ket qua**:
  - Cot: Anh | Ma BN | Ho ten | Ngay sinh | Gioi tinh | SĐT | Trang thai | Nhan | Hanh dong
  - Phan trang: 20 ket qua/trang
  - Sap xep theo: Ngay tao (moi nhat), Ho ten (A-Z)
- **Nut hanh dong**: "Tao benh nhan moi" (goc phai tren)

### 6.2 Man hinh Tao/Sua benh nhan

**URL**: `/patients/new` hoac `/patients/:id/edit`

**Layout**: Form nhieu buoc (multi-step) hoac tabs
- **Tab 1 - Thong tin co ban**: Ho, Ten, Ngay sinh, Gioi tinh, CCCD, SĐT, Email
- **Tab 2 - Dia chi & Nhan khau**: Dia chi (cascading dropdown), Dan toc, Nghe nghiep, Trinh do, Hon nhan
- **Tab 3 - Bao hiem**: Danh sach the BH, Them the, Xac minh
- **Tab 4 - Lien he khan cap**: Danh sach nguoi lien he
- **Canh bao trung**: Banner vang "Tim thay ho so tuong tu" khi phat hien trung

### 6.3 Man hinh Chi tiet benh nhan

**URL**: `/patients/:id`

**Layout**: Header + Sidebar + Tabs
- **Header**:
  - Anh chan dung | Ma BN | Ho ten | Tuoi | Gioi tinh | SĐT
  - Banner canh bao di ung (mau do neu co di ung de doa tinh mang)
  - Nhan (tags) hien thi ben canh ten
  - Trang thai benh nhan (badge mau)
- **Sidebar trai**:
  - Thong tin nhanh: Nhom mau, BHYT, Nguoi lien he khan cap
- **Tabs noi dung**:
  - Tong quan (summary)
  - Thong tin ca nhan (demographics)
  - Bao hiem
  - Tien su benh
  - Tien su gia dinh
  - Di ung
  - Thuoc dang dung
  - Tai lieu
  - Dong thuan
  - Ghi chu
  - Timeline
- **Hanh dong nhanh**: Sua thong tin, In the kham benh, Tao luot kham moi, Dat lich hen

### 6.4 Man hinh Timeline

**URL**: `/patients/:id/timeline`

**Layout**: Dong thoi gian doc (vertical timeline)
- Moi su kien la 1 card: Icon loai su kien | Thoi diem | Tom tat | Link chi tiet
- Loc theo: Tat ca, Luot kham, Xet nghiem, Don thuoc, Thu thuat, Nhap/Xuat vien
- Loc theo khoang thoi gian
- Lazy loading khi cuon xuong

---

## 7. Diem Tich hop (Integration Points)

### 7.1 Tich hop noi bo (Giua cac Module EMR)

| Module | Diem tich hop | Chieu | Mo ta |
|--------|---------------|-------|-------|
| M2 - Lich hen | patient_id | M1 -> M2 | Dat lich hen cho benh nhan |
| M3 - Benh an | patient_id, allergies, medical_history | M1 -> M3 | Hien thi thong tin BN trong luot kham |
| M4 - Don thuoc | allergies, current_medications | M1 -> M4 | Kiem tra di ung va tuong tac thuoc |
| M5 - Xet nghiem | patient_id | M1 -> M5 | Lien ket ket qua XN voi BN |
| M6 - CDHA | patient_id | M1 -> M6 | Lien ket ket qua CDHA voi BN |
| M7 - Thanh toan | patient_id, insurance | M1 -> M7 | Tinh toan chi phi, dong chi tra BH |
| M10 - Quan tri | user roles, permissions | M10 -> M1 | Phan quyen truy cap du lieu BN |
| M12 - Cong BN | patient_portal_account | M1 -> M12 | Cap quyen dang nhap cong BN |
| M14 - Dieu duong | patient_id, allergies | M1 -> M14 | Thong tin BN cho dieu duong |
| M16 - Bao mat | audit_log, consent | M1 <-> M16 | Ghi audit, quan ly dong thuan |

### 7.2 Tich hop ben ngoai

| He thong | Giao thuc | Chieu | Mo ta | Sprint |
|----------|-----------|-------|-------|--------|
| Cong BHXH | REST API / XML 4210 | M1 -> BHXH | Tra cuu tinh trang the BHYT | Post-MVP |
| Keycloak | OIDC/REST | M1 <-> Keycloak | Tao tai khoan Patient Portal | Post-MVP |
| Elasticsearch | REST | M1 -> ES | Dong bo du lieu tim kiem | S3 |
| Redis | Redis Protocol | M1 <-> Redis | Cache ket qua tra cuu, session | S3 |
| Kafka | Kafka Protocol | M1 -> Kafka | Phat su kien patient.* | S3 |
| Object Storage (S3/MinIO) | REST/S3 API | M1 -> Storage | Luu anh, tai lieu | S4 |

### 7.3 Kafka Events

| Event | Payload | Consumer Modules |
|-------|---------|-----------------|
| `patient.created` | { patient_id, patient_code, tenant_id } | M2, M3, ES Sync |
| `patient.updated` | { patient_id, changed_fields, tenant_id } | M3, M4, ES Sync |
| `patient.allergy.updated` | { patient_id, allergies[], tenant_id } | M4 (drug interaction check) |
| `patient.status.changed` | { patient_id, old_status, new_status, tenant_id } | M2, M7, M14 |
| `patient.merged` | { surviving_id, deprecated_ids[], tenant_id } | All modules |
| `patient.insurance.updated` | { patient_id, insurance_id, tenant_id } | M7 |

---

## 8. Yeu cau Phi chuc nang (Non-functional Requirements)

### 8.1 Hieu nang (Performance)

| Chi so | Muc tieu | Ghi chu |
|--------|----------|---------|
| API response time (P95) | < 500ms | Cho moi endpoint |
| Tim kiem benh nhan (P95) | < 500ms | Full-text search via Elasticsearch |
| Tao benh nhan | < 1 giay | Bao gom duplicate check |
| Concurrent users per tenant | 50+ | Dong thoi |
| Database query time | < 100ms | Truy van don, co index |
| File upload | < 5 giay | Cho file 20MB |

### 8.2 Kha nang mo rong (Scalability)

| Chi so | Muc tieu |
|--------|----------|
| So benh nhan toi da / tenant | 1,000,000 |
| So tenant dong thoi | 1,000+ |
| So tai lieu / benh nhan | 500MB |

### 8.3 Tinh san sang (Availability)

| Chi so | Muc tieu |
|--------|----------|
| Uptime | 99.9% (8.76 gio downtime/nam) |
| RTO (Recovery Time Objective) | < 1 gio |
| RPO (Recovery Point Objective) | < 15 phut |

### 8.4 Bao mat (Security)

| Yeu cau | Chi tiet |
|---------|---------|
| Ma hoa at rest | AES-256-GCM cho truong PHI |
| Ma hoa in transit | TLS 1.3+ |
| Xac thuc | JWT via Keycloak, MFA bat buoc cho PHI access |
| Phan quyen | RBAC 8 roles, permission-based |
| Audit trail | Immutable, hash-chained, 10 nam luu tru |
| Tenant isolation | Database-per-tenant, moi query co tenant_id guard |
| Session management | Timeout 30 phut (co the cau hinh), max concurrent sessions |
| Password policy | Min 12 ky tu, uppercase, lowercase, number, special char |
| Brute force protection | Lock sau 5 lan sai, CAPTCHA sau 3 lan |

### 8.5 Tuan thu (Compliance)

| Quy dinh | Yeu cau |
|----------|---------|
| ND 13/2023 (PDPD) | Dong thuan, DPIA, thong bao vi pham 72h |
| ND 53/2022 | Data localization -- server tai VN |
| TT 46/2018 | Luu tru benh an 10 nam, chu ky dien tu |
| QCVN 01:2025/BYT | Cau truc thong diep du lieu EMR |
| Luat KCB 2023 | Dong thuan dieu tri, quyen benh nhan |
| Luat GDDT 2023 | Chu ky dien tu hop le |

---

## 9. FHIR Resource Mapping Tong hop

### 9.1 Patient -> FHIR Patient Resource

```json
{
  "resourceType": "Patient",
  "id": "uuid",
  "meta": {
    "versionId": "1",
    "lastUpdated": "2026-03-17T10:00:00+07:00",
    "tag": [
      { "system": "http://emr.vn/tags", "code": "VIP" }
    ]
  },
  "identifier": [
    {
      "use": "official",
      "system": "http://emr.vn/patient-id",
      "value": "PAT2603150001"
    },
    {
      "use": "official",
      "system": "http://emr.vn/national-id",
      "value": "001234567890"
    },
    {
      "use": "official",
      "system": "urn:oid:2.16.840.1.113883.4.56",
      "value": "DN4959801234567",
      "type": {
        "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/v2-0203", "code": "SB" }]
      }
    }
  ],
  "active": true,
  "name": [
    {
      "use": "official",
      "family": "Nguyen",
      "given": ["Van", "An"],
      "text": "Nguyen Van An"
    }
  ],
  "telecom": [
    { "system": "phone", "value": "+84901234567", "use": "mobile" },
    { "system": "email", "value": "an.nguyen@email.com", "use": "home" }
  ],
  "gender": "male",
  "birthDate": "1990-05-15",
  "address": [
    {
      "use": "home",
      "line": ["123 Nguyen Hue"],
      "district": "Quan 1",
      "city": "Ho Chi Minh",
      "country": "VN",
      "extension": [
        {
          "url": "http://emr.vn/fhir/StructureDefinition/address-ward",
          "valueString": "Phuong Ben Nghe"
        }
      ]
    }
  ],
  "maritalStatus": {
    "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/v3-MaritalStatus", "code": "M" }]
  },
  "contact": [
    {
      "relationship": [
        {
          "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/v2-0131", "code": "C" }]
        }
      ],
      "name": { "text": "Nguyen Thi Binh" },
      "telecom": [{ "system": "phone", "value": "+84907654321" }]
    }
  ],
  "communication": [
    {
      "language": {
        "coding": [{ "system": "urn:ietf:bcp:47", "code": "vi" }]
      },
      "preferred": true
    }
  ]
}
```

### 9.2 Allergy -> FHIR AllergyIntolerance

```json
{
  "resourceType": "AllergyIntolerance",
  "clinicalStatus": {
    "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical", "code": "active" }]
  },
  "verificationStatus": {
    "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-verification", "code": "confirmed" }]
  },
  "type": "allergy",
  "category": ["medication"],
  "criticality": "high",
  "code": {
    "coding": [{ "system": "http://snomed.info/sct", "code": "387517004", "display": "Paracetamol" }],
    "text": "Paracetamol"
  },
  "patient": { "reference": "Patient/uuid" },
  "onsetDateTime": "2020-01-15",
  "reaction": [
    {
      "manifestation": [
        { "coding": [{ "system": "http://snomed.info/sct", "code": "39579001", "display": "Anaphylaxis" }] }
      ],
      "severity": "severe"
    }
  ]
}
```

### 9.3 Medical History -> FHIR Condition

```json
{
  "resourceType": "Condition",
  "clinicalStatus": {
    "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/condition-clinical", "code": "active" }]
  },
  "category": [
    {
      "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/condition-category", "code": "problem-list-item" }]
    }
  ],
  "code": {
    "coding": [{ "system": "http://hl7.org/fhir/sid/icd-10", "code": "E11", "display": "Type 2 diabetes mellitus" }],
    "text": "Dai thao duong type 2"
  },
  "subject": { "reference": "Patient/uuid" },
  "onsetDateTime": "2018-06-01"
}
```

### 9.4 Insurance -> FHIR Coverage

```json
{
  "resourceType": "Coverage",
  "status": "active",
  "type": {
    "coding": [{ "system": "http://emr.vn/fhir/coverage-type", "code": "BHYT" }]
  },
  "beneficiary": { "reference": "Patient/uuid" },
  "period": {
    "start": "2026-01-01",
    "end": "2026-12-31"
  },
  "payor": [{ "reference": "Organization/bhxh-vn" }],
  "identifier": [
    {
      "system": "http://emr.vn/bhyt-card",
      "value": "DN4959801234567"
    }
  ]
}
```

---

## 10. Ma tran Phan quyen (RBAC Permission Matrix)

| Permission | Doctor | Nurse | Pharmacist | Lab Tech | Radiologist | Admin | Manager | Director |
|------------|--------|-------|------------|----------|-------------|-------|---------|----------|
| patient:create | - | X | - | - | - | X | X | - |
| patient:read | X | X | X | X | X | X | X | X |
| patient:update | - | X | - | - | - | X | X | - |
| patient:update_status | X | X | - | - | - | X | X | - |
| patient:merge | - | - | - | - | - | X | X | - |
| patient:delete (soft) | - | - | - | - | - | X | - | - |
| patient:tag | - | X | - | - | - | X | X | - |
| patient:add_note | X | X | X | X | X | X | X | X |
| patient:upload_document | X | X | - | - | - | X | X | - |
| patient:verify_insurance | - | - | - | - | - | X | X | - |
| medical_history:create | X | X | - | - | - | - | - | - |
| medical_history:update | X | X | - | - | - | - | - | - |
| allergy:create | X | X | X | - | - | - | - | - |
| allergy:update | X | X | X | - | - | - | - | - |
| medication:create | X | X | X | - | - | - | - | - |
| medication:update | X | X | X | - | - | - | - | - |
| consent:create | X | X | - | - | - | X | - | - |
| consent:update | X | X | - | - | - | X | - | - |
| admin:manage_tags | - | - | - | - | - | X | X | - |
| analytics:view | - | - | - | - | - | X | X | X |

**Ghi chu**:
- `X` = Co quyen
- `-` = Khong co quyen
- Doctor co the tao benh nhan trong truong hop cap cuu (override permission)
- Tat ca roles deu co `patient:read` nhung chi xem duoc du lieu thuoc scope cua minh (vd: Pharmacist chi xem di ung va thuoc, khong xem toan bo ho so)

---

## 11. Tieu chi Nghiem thu Tong the (Acceptance Criteria)

### 11.1 MVP Acceptance Criteria

| STT | Tieu chi | Muc do |
|-----|---------|--------|
| AC-001 | Le tan co the tao ho so benh nhan moi trong vong 2 phut | Must |
| AC-002 | He thong tu dong phat hien ho so trung khi tao moi (dua tren CCCD, SĐT, ho ten + ngay sinh) | Must |
| AC-003 | Ma benh nhan duy nhat duoc sinh tu dong, khong trung lap | Must |
| AC-004 | Tim kiem benh nhan theo ten, ma BN, CCCD, SĐT tra ket qua trong 500ms | Must |
| AC-005 | Tim kiem ho tro tieng Viet khong dau | Must |
| AC-006 | Thong tin bao hiem BHYT duoc nhap va hien thi dung | Must |
| AC-007 | Di ung thuoc hien thi banner canh bao do tren toan bo trang ho so | Must |
| AC-008 | Audit trail ghi nhan moi thay doi tren ho so benh nhan | Must |
| AC-009 | Du lieu PHI (ten, CCCD, SĐT, email) duoc ma hoa khi luu tru | Must |
| AC-010 | Tenant isolation: benh nhan cua tenant A khong truy cap duoc tu tenant B | Must |
| AC-011 | RBAC hoat dong dung: Le tan tao/sua, Bac si xem, roles khac theo ma tran | Must |
| AC-012 | Ho so benh nhan khong bi xoa vinh vien (soft delete) | Must |
| AC-013 | Tien su benh, tien su gia dinh, di ung duoc ghi nhan va hien thi dung | Should |
| AC-014 | Timeline hien thi lich su kham chua benh theo thoi gian | Should |
| AC-015 | Dong thuan dieu tri va quyen rieng tu duoc quan ly theo quy dinh | Should |
| AC-016 | Tai len anh chan dung va tai lieu hoat dong dung | Should |
| AC-017 | Ma QR benh nhan duoc tao va quet duoc | Should |
| AC-018 | He thong hoat dong on dinh voi 50 nguoi dung dong thoi/tenant | Must |

### 11.2 Test Scenarios chinh

| STT | Scenario | Buoc kiem tra |
|-----|----------|---------------|
| TS-001 | Tao benh nhan moi thanh cong | Nhap du thong tin -> Luu -> Xac nhan ma BN duoc tao -> Xac nhan audit log |
| TS-002 | Tao benh nhan trung CCCD | Nhap CCCD da ton tai -> He thong chan va hien thi ho so da co |
| TS-003 | Tim kiem benh nhan | Tim theo ten -> Xac nhan ket qua dung, < 500ms |
| TS-004 | Tim kiem tieng Viet khong dau | Tim "nguyen van a" -> Tim thay "Nguyen Van An" |
| TS-005 | Cap nhat truong nhay cam | Sua CCCD -> He thong yeu cau ly do va phe duyet Admin |
| TS-006 | Them di ung thuoc | Them di ung Penicillin -> Banner do hien thi -> Module 4 nhan event |
| TS-007 | Tenant isolation | Dang nhap tenant A -> Tim kiem -> Khong thay benh nhan tenant B |
| TS-008 | RBAC | Dang nhap Pharmacist -> Thu tao benh nhan -> Bi tu choi (403) |
| TS-009 | Dong thuan quyen rieng tu | Tao consent -> Rut consent -> Xac nhan lich su thay doi |
| TS-010 | Performance load test | 50 users dong thoi tim kiem + tao BN -> P95 < 500ms |

---

## 12. Cac Gia dinh va Rui ro

### 12.1 Gia dinh (Assumptions)

| STT | Gia dinh | Anh huong |
|-----|---------|-----------|
| A-001 | Danh muc don vi hanh chinh VN da duoc chuan hoa va co san | Neu chua co, can seed data truoc Sprint 3 |
| A-002 | Danh muc dan toc, nghe nghiep co san tu Phu luc QCVN | Can kiem tra va import |
| A-003 | Keycloak da duoc cau hinh multi-tenant realm truoc Sprint 3 | Phase 0 phai hoan thanh |
| A-004 | Elasticsearch da duoc setup va san sang truoc Sprint 3 | DevOps Phase 0 |
| A-005 | Kafka cluster da san sang truoc Sprint 3 | DevOps Phase 0 |
| A-006 | Benh nhan Viet Nam su dung CCCD 12 so (khong con CMND 9 so) | Van ho tro CMND cu |

### 12.2 Rui ro (Risks)

| STT | Rui ro | Xac suat | Anh huong | Giam thieu |
|-----|--------|----------|-----------|------------|
| R-001 | Du lieu nhan khau phuc tap (benh nhan nguoi nuoc ngoai, khong co CCCD) | Trung binh | Trung binh | Cho phep truong CCCD optional, ho tro passport |
| R-002 | Hieu nang tim kiem khi so luong BN lon (>500K) | Thap | Cao | Su dung Elasticsearch, index optimization |
| R-003 | Du lieu nhap sai tu le tan | Cao | Trung binh | Duplicate detection, validation rules chat |
| R-004 | Vi pham PHI encryption | Thap | Rat cao | AES-256, key rotation, audit access |
| R-005 | Gop ho so trung mat du lieu | Thap | Cao | Transaction atomic, dry-run truoc khi merge |

---

## 13. Phu luc

### 13.1 Danh sach Permission Keys

```
patient:create
patient:read
patient:update
patient:update_status
patient:merge
patient:delete
patient:tag
patient:add_note
patient:upload_document
patient:verify_insurance
medical_history:create
medical_history:update
allergy:create
allergy:update
medication:create
medication:update
consent:create
consent:update
admin:manage_tags
analytics:view
```

### 13.2 Danh sach Kafka Topics

```
patient.created
patient.updated
patient.status.changed
patient.allergy.updated
patient.insurance.updated
patient.merged
patient.document.uploaded
patient.consent.changed
```

### 13.3 Elasticsearch Index Mapping

```json
{
  "settings": {
    "analysis": {
      "analyzer": {
        "vietnamese_folding": {
          "type": "custom",
          "tokenizer": "standard",
          "filter": ["lowercase", "asciifolding", "vietnamese_stop"]
        }
      }
    }
  },
  "mappings": {
    "properties": {
      "patient_code": { "type": "keyword" },
      "full_name": {
        "type": "text",
        "analyzer": "vietnamese_folding",
        "fields": {
          "keyword": { "type": "keyword" },
          "folded": { "type": "text", "analyzer": "vietnamese_folding" }
        }
      },
      "national_id_hash": { "type": "keyword" },
      "phone_hash": { "type": "keyword" },
      "date_of_birth": { "type": "date", "format": "yyyy-MM-dd" },
      "gender": { "type": "keyword" },
      "status": { "type": "keyword" },
      "address_province": { "type": "keyword" },
      "tags": { "type": "keyword" },
      "created_at": { "type": "date" },
      "tenant_id": { "type": "keyword" }
    }
  }
}
```

### 13.4 Error Codes

| Ma loi | HTTP Status | Mo ta |
|--------|-------------|-------|
| ERR_PAT_001 | 400 | Du lieu benh nhan khong hop le |
| ERR_PAT_002 | 409 | CCCD da ton tai trong he thong |
| ERR_PAT_003 | 404 | Khong tim thay benh nhan |
| ERR_PAT_004 | 403 | Khong co quyen thuc hien hanh dong nay |
| ERR_PAT_005 | 409 | Benh nhan dang co luot kham dang hoat dong |
| ERR_PAT_006 | 400 | Trang thai chuyen doi khong hop le |
| ERR_PAT_007 | 400 | File upload vuot qua kich thuoc cho phep |
| ERR_PAT_008 | 400 | Dinh dang file khong duoc ho tro |
| ERR_PAT_009 | 409 | Khong the thay doi ho so da tu vong |
| ERR_PAT_010 | 400 | Bat buoc co nguoi giam ho cho benh nhan duoi 6 tuoi |
| ERR_PAT_011 | 422 | Bat buoc nhap ly do khi thay doi truong nhay cam |
| ERR_PAT_012 | 503 | Khong ket noi duoc cong BHXH |
| ERR_PAT_013 | 400 | Ma the BHYT khong dung dinh dang |

---

*Tai lieu nay duoc tao boi BA-EMR Agent. Cac agent khac (UX Designer, Backend Developer, Frontend Developer, QA) su dung tai lieu nay lam nguon yeu cau chinh thuc cho Module 1.*

*Tags: `ba-emr`, `patient-administration`, `ux-emr`, `requirements`, `be-emr`, `api-requirements`, `fe-emr`, `ui-requirements`, `qa-emr`, `acceptance-criteria`*
