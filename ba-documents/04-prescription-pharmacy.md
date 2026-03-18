# Module 4: Don thuoc & Duoc (Prescription & Pharmacy)

## 1. Tong quan

### 1.1. Mo ta module
Module Don thuoc & Duoc la mot trong nhung module quan trong nhat cua he thong EMR, truc tiep anh huong den **an toan benh nhan**. Module nay quan ly toan bo vong doi cua don thuoc tu khi bac si ke don, duoc si duyet va cap phat, den khi benh nhan nhan thuoc va theo doi tuan thu dieu tri.

- **So luong tinh nang**: 40
- **MVP features**: 15 (Sprint 7-8, theo project plan)
- **Post-MVP features**: 25

### 1.2. Stakeholders chinh

| Stakeholder | Role trong he thong | Moi quan tam chinh |
|-------------|--------------------|--------------------|
| Bac si dieu tri | Ke don, chon thuoc, xem lich su | Toc do ke don, goi y thong minh, canh bao tuong tac |
| Duoc si (Pharmacist) | Duyet don, cap phat, tu van | Kiem tra don, tich hop ton kho, quan ly thuoc kiem soat |
| Dieu duong (Nurse) | Thuc hien y lenh thuoc (MAR) | Xac nhan dung thuoc, dung lieu, dung gio |
| Benh nhan | Nhan thuoc, tuan thu dieu tri | Huong dan su dung, nhac uong thuoc |
| Quan ly duoc (Manager) | Bao cao, KPI, formulary | Thong ke, chi phi, kiem soat khang sinh |
| Giam doc (Director) | Tong quan tai chinh duoc | ROI, chi phi thuoc/luot kham |

### 1.3. Nguyen tac thiet ke cot loi

**AN TOAN BENH NHAN LA UU TIEN SO 1:**
1. Kiem tra tuong tac thuoc PHAI chay TRUOC khi luu don thuoc (blocking check)
2. Kiem tra di ung thuoc PHAI chay TRUOC khi luu don thuoc (blocking check)
3. Canh bao lam sang KHONG DUOC bi bo qua im lang — bat buoc xac nhan tuong minh (explicit acknowledgement)
4. Moi thay doi du lieu lam sang phai co audit trail bat bien (immutable)
5. Chi soft delete cho du lieu lam sang — khong bao gio hard delete

---

## 2. Danh sach tinh nang chi tiet

### 2.1. Nhom A: Ke don dien tu (Features 1-8)

---

#### F4-01: Ke don dien tu (ePrescription)

**Mo ta**: Bac si tao don thuoc dien tu cho benh nhan trong context cua mot luot kham (encounter). Don thuoc gom mot hoac nhieu dong thuoc (medication line items), moi dong gom thong tin thuoc, lieu dung, cach dung, so luong, thoi gian dieu tri.

**Actor chinh**: Doctor

**Pre-conditions**:
- Bac si da dang nhap va co quyen `prescription:create`
- Da co encounter dang hoat dong (status = `in-progress`)
- Benh nhan da co ho so trong he thong (Patient record exists)
- Chan doan (Diagnosis/ICD-10) da duoc ghi nhan cho encounter

**Post-conditions**:
- Don thuoc duoc luu voi status `draft` hoac `active`
- Kiem tra tuong tac thuoc da chay va ket qua duoc ghi nhan
- Kiem tra di ung thuoc da chay va ket qua duoc ghi nhan
- Audit log ghi nhan hanh dong tao don
- Event `prescription.created` duoc publish len Kafka

**Luong chinh (Main Flow)**:
1. Bac si mo man hinh ke don tu encounter hien tai
2. He thong hien thi: thong tin benh nhan, di ung, thuoc dang dung, chan doan
3. Bac si tim kiem thuoc (theo ten goc/ten thuong mai/ma ATC)
4. He thong hien thi danh sach thuoc tu Formulary + trang thai ton kho
5. Bac si chon thuoc, nhap: lieu dung, tan suat, duong dung, thoi gian dieu tri
6. He thong tu dong tinh so luong thuoc can cap
7. **He thong chay kiem tra tuong tac thuoc** (voi thuoc trong don + thuoc dang dung)
8. **He thong chay kiem tra di ung thuoc** (voi tien su di ung benh nhan)
9. **He thong chay kiem tra lieu dung** (qua lieu, duoi lieu theo can nang/tuoi)
10. Neu co canh bao: hien thi popup yeu cau bac si xac nhan hoac sua
11. Bac si xac nhan/sua cho den khi hop le
12. Bac si them thuoc tiep (lap lai buoc 3-11) hoac luu don
13. He thong luu don thuoc voi status `active`
14. He thong gui don den nha thuoc (queue)

**Luong thay the**:
- **4a.** Thuoc khong co trong Formulary: hien thi canh bao "Thuoc ngoai danh muc". Bac si co the tiep tuc nhung can ghi ly do
- **6a.** Bac si co the tu nhap so luong thay vi dung tinh tu dong
- **10a.** Canh bao muc do NGHIEM TRONG (Critical): KHONG cho phep bo qua, bac si PHAI sua don hoac chon thuoc khac
- **10b.** Canh bao muc do TRUNG BINH (Major): Hien thi canh bao, bac si phai nhap ly do neu muon tiep tuc
- **10c.** Canh bao muc do NHE (Minor): Hien thi thong tin, bac si co the xac nhan va tiep tuc

**Business Rules**:
- BR-RX-001: Moi don thuoc PHAI gan voi mot encounter dang hoat dong
- BR-RX-002: Moi don thuoc PHAI co it nhat 1 chan doan ICD-10
- BR-RX-003: Kiem tra tuong tac thuoc PHAI chay truoc khi luu (synchronous, blocking)
- BR-RX-004: Kiem tra di ung PHAI chay truoc khi luu (synchronous, blocking)
- BR-RX-005: Don thuoc thuoc gay nghien/huong than phai co mau rieng (TT 26/2025/TT-BYT)
- BR-RX-006: Don thuoc ngoai tru toi da 30 ngay dieu tri (theo TT 26/2025)
- BR-RX-007: Don thuoc gay nghien toi da 10 ngay, huong than toi da 30 ngay
- BR-RX-008: Mot don thuoc toi da 5 thuoc gay nghien (theo quy dinh)
- BR-RX-009: Bac si chi ke don trong pham vi chuyen khoa duoc cap phep

**Validation Rules**:
- Thuoc phai ton tai trong danh muc thuoc (medication_catalog)
- Lieu dung > 0
- So luong > 0
- Thoi gian dieu tri >= 1 ngay va <= 30 ngay (ngoai tru)
- Duong dung phai hop le cho dang bao che cua thuoc
- Tan suat dung phai hop le (VD: 1-4 lan/ngay)

**FHIR Mapping**: `MedicationRequest` resource
- status: active | cancelled | completed | entered-in-error
- intent: order
- medicationReference: Reference(Medication)
- subject: Reference(Patient)
- encounter: Reference(Encounter)
- requester: Reference(Practitioner)
- dosageInstruction: Dosage[]
- dispenseRequest: { numberOfRepeatsAllowed, quantity, expectedSupplyDuration }
- reasonReference: Reference(Condition) — lien ket chan doan ICD-10

---

#### F4-02: Danh muc thuoc (Medication Catalog)

**Mo ta**: Quan ly catalog thuoc toan he thong, bao gom thong tin thuoc theo ten goc (INN), ten thuong mai, hoat chat, ham luong, dang bao che, duong dung, ma ATC, nha san xuat, nuoc san xuat, so dang ky.

**Actor chinh**: Admin, Pharmacist (Manager)

**Pre-conditions**:
- Nguoi dung co quyen `medication_catalog:read` (xem) hoac `medication_catalog:manage` (quan ly)

**Post-conditions**:
- Danh muc thuoc duoc cap nhat
- Elasticsearch index duoc dong bo (async qua Kafka)

**Business Rules**:
- BR-CAT-001: Moi thuoc phai co MA_THUOC duy nhat (theo QCVN 03:2025/BYT)
- BR-CAT-002: Moi thuoc phai co it nhat 1 hoat chat (active ingredient)
- BR-CAT-003: Ma ATC phai hop le theo WHO ATC Classification
- BR-CAT-004: So dang ky (SO_DANG_KY) phai hop le va chua het han
- BR-CAT-005: Thuoc gay nghien/huong than phai duoc danh dau co (flag) rieng
- BR-CAT-006: Thuoc ke don (prescription-only) va thuoc OTC phai phan loai ro

**Data Sources**:
- Bo ma danh muc dung chung BYT (QD 7603/QD-BYT)
- Danh muc thuoc BHYT (danh muc thuoc thuoc pham vi chi tra BHYT)
- WHO ATC Classification System
- Drug interaction database (commercial license hoac open-source)

**FHIR Mapping**: `Medication` resource
- code: CodeableConcept (ATC code, national drug code)
- form: CodeableConcept (dang bao che)
- ingredient[]: { itemCodeableConcept, strength }
- batch: { lotNumber, expirationDate }

**QCVN 03:2025/BYT Mapping** (Thong diep THONGTIN_THUOC):
- MA_THUOC, TEN_THUOC, SO_DANG_KY, TEN_HOAT_CHAT
- DON_VI_TINH, HAM_LUONG, DANG_BAO_CHE
- MA_DUONG_DUNG, DUONG_DUNG, NHA_SX, NUOC_SX
- LOAI_THUOC, PHAN_LOAI_KE_DON

---

#### F4-03: Tinh lieu dung (Dosage Calculator)

**Mo ta**: Tu dong tinh lieu dung thuoc dua tren can nang, tuoi, chuc nang than (eGFR/CrCl), chuc nang gan, va cac yeu to lam sang khac. Dac biet quan trong cho nhi khoa va benh nhan suy than/suy gan.

**Actor chinh**: Doctor (duoc ho tro tu dong boi he thong)

**Business Rules**:
- BR-DOSE-001: Lieu nhi khoa PHAI tinh theo can nang (mg/kg/ngay) hoac dien tich co the (mg/m2/ngay)
- BR-DOSE-002: Canh bao khi lieu vuot qua lieu toi da cho phep (max daily dose)
- BR-DOSE-003: Canh bao khi lieu duoi lieu toi thieu hieu qua (sub-therapeutic)
- BR-DOSE-004: Dieu chinh lieu theo eGFR cho thuoc thai qua than
- BR-DOSE-005: Dieu chinh lieu theo chuc nang gan (Child-Pugh score) cho thuoc chuyen hoa qua gan
- BR-DOSE-006: Dieu chinh lieu cho nguoi cao tuoi (>= 65 tuoi) theo guideline
- BR-DOSE-007: Tinh lieu dua tren co so du lieu lieu chuan (dosage reference database)
- BR-DOSE-008: Lam tron lieu phu hop voi dang bao che (VD: vien 500mg khong the chia 3)

**Input Parameters**:
- Can nang benh nhan (kg)
- Tuoi benh nhan
- Chieu cao (de tinh BSA — Body Surface Area)
- eGFR hoac CrCl (neu co)
- Child-Pugh score (neu co)
- Thuoc duoc chon + lieu tieu chuan

**Output**:
- Lieu de xuat (suggested dose)
- Khoang lieu cho phep (min-max range)
- Canh bao neu vuot khoang cho phep
- So luong thuoc can cap phat (quantity calculation)

**FHIR Mapping**: `Dosage` element trong `MedicationRequest`
- doseAndRate[]: { doseQuantity, rateRatio }
- maxDosePerPeriod, maxDosePerAdministration, maxDosePerLifetime

---

#### F4-04: Kiem tra tuong tac thuoc (Drug Interaction Check)

**Mo ta**: Tu dong kiem tra tuong tac thuoc-thuoc (Drug-Drug Interaction — DDI) giua cac thuoc trong don moi voi nhau VA voi cac thuoc benh nhan dang su dung. Day la tinh nang **an toan benh nhan QUAN TRONG NHAT** cua module.

**Actor chinh**: He thong (tu dong), Doctor (nhan canh bao)

**CRITICAL RULE**: Kiem tra tuong tac thuoc PHAI chay **DONG BO** (synchronous) **TRUOC** khi don thuoc duoc luu vao database. KHONG chap nhan async check.

**Business Rules**:
- BR-DDI-001: Kiem tra PHAI chay truoc khi luu don (pre-save validation)
- BR-DDI-002: Phan loai muc do tuong tac:
  - **Critical (Do)**: Chong chi dinh tuyet doi. KHONG cho phep bo qua. Bac si PHAI chon thuoc khac
  - **Major (Cam)**: Tuong tac nghiem trong. Hien thi canh bao do. Bac si phai nhap ly do cu the neu muon tiep tuc
  - **Moderate (Vang)**: Tuong tac trung binh. Hien thi canh bao vang. Bac si xac nhan da biet
  - **Minor (Xanh)**: Tuong tac nhe. Hien thi thong tin. Khong can xac nhan
- BR-DDI-003: Kiem tra tuong tac thuoc-thuc pham (drug-food interaction) — PostMVP
- BR-DDI-004: Kiem tra tuong tac thuoc-benh ly (drug-disease interaction) — PostMVP
- BR-DDI-005: Moi canh bao da duoc bac si override PHAI ghi nhan vao audit log gom: thoi gian, bac si, ly do, muc do tuong tac
- BR-DDI-006: Dashboard thong ke ti le override canh bao de phat hien lam dung

**Drug Interaction Severity Matrix**:

| Muc do | Hanh dong he thong | Hanh dong bac si |
|--------|-------------------|------------------|
| Critical | Block — khong cho luu | Phai chon thuoc khac |
| Major | Warn — popup do, yeu cau ly do | Nhap ly do cu the >= 20 ky tu |
| Moderate | Warn — popup vang | Click xac nhan "Da biet" |
| Minor | Info — hien thi thong tin | Khong can hanh dong |

**Data Source**:
- Drug interaction database: Drugbank, Medscape, hoac tuong duong
- Cap nhat dinh ky (it nhat moi 3 thang)

**FHIR Mapping**: `DetectedIssue` resource
- status: final
- code: drug-interaction
- severity: high | moderate | low
- implicated[]: Reference(MedicationRequest)
- mitigation[]: { action, date, author }

---

#### F4-05: Kiem tra di ung thuoc (Drug Allergy Check)

**Mo ta**: Tu dong kiem tra thuoc duoc ke co thuoc danh sach di ung cua benh nhan hay khong. Kiem tra theo hoat chat (active ingredient), nhom thuoc (drug class), va cross-reactivity.

**Actor chinh**: He thong (tu dong), Doctor (nhan canh bao)

**CRITICAL RULE**: Tuong tu F4-04, phai chay DONG BO truoc khi luu don.

**Business Rules**:
- BR-ALG-001: Kiem tra di ung theo hoat chat (exact match)
- BR-ALG-002: Kiem tra di ung theo nhom thuoc (class match) — VD: di ung Penicillin -> canh bao tat ca Beta-lactam
- BR-ALG-003: Kiem tra cross-reactivity giua cac nhom thuoc lien quan
- BR-ALG-004: Phan loai muc do di ung:
  - **Anaphylaxis/Severe**: Block tuyet doi, KHONG cho phep bo qua
  - **Moderate** (phat ban, phu): Canh bao manh, yeu cau ly do neu tiep tuc
  - **Mild** (buon non, dau dau): Canh bao thong tin
  - **Intolerance** (khong dung nap): Canh bao thong tin
- BR-ALG-005: Neu benh nhan co di ung "NKCT" (Khong ro), canh bao o muc moderate

**FHIR Mapping**: `AllergyIntolerance` resource (lien ket tu Module 1 — Patient)
- Check against: `AllergyIntolerance.code` vs `MedicationRequest.medication.ingredient`

---

#### F4-06: Mau don thuoc (Prescription Templates)

**Mo ta**: Tao va su dung mau don thuoc theo chan doan hoac phac do dieu tri. Giup bac si ke don nhanh hon cho cac benh thuong gap.

**Actor chinh**: Doctor, Admin

**Business Rules**:
- BR-TPL-001: Template co the la cua ca nhan (bac si tu tao) hoac cua co so (admin tao, dung chung)
- BR-TPL-002: Template phai gan voi ma ICD-10 (chan doan)
- BR-TPL-003: Khi ap dung template, van phai chay kiem tra tuong tac va di ung
- BR-TPL-004: Template co the chua nhieu dong thuoc
- BR-TPL-005: Bac si co the chinh sua sau khi ap dung template
- BR-TPL-006: Template cap co so phai duoc duoc si truong hoac admin phe duyet

**FHIR Mapping**: Khong co FHIR resource truc tiep. Luu noi bo, tao `MedicationRequest` khi ap dung.

---

#### F4-07: Ke don tiep (Prescription Refill)

**Mo ta**: Bac si ke lai don thuoc cu cho benh nhan man tinh (dai thao duong, tang huyet ap, v.v.) ma khong can nhap lai toan bo thong tin.

**Actor chinh**: Doctor

**Business Rules**:
- BR-REF-001: Chi refill don thuoc da hoan thanh (status = completed) hoac dang hoat dong
- BR-REF-002: Refill tao don MOI, tham chieu den don cu (priorPrescription)
- BR-REF-003: Van phai chay kiem tra tuong tac va di ung moi (thong tin benh nhan co the da thay doi)
- BR-REF-004: Bac si co the chinh sua lieu/so luong khi refill
- BR-REF-005: So lan refill toi da co the cau hinh theo co so (mac dinh: 3 lan)
- BR-REF-006: Thuoc gay nghien/huong than KHONG duoc refill — phai ke don moi

**FHIR Mapping**: `MedicationRequest` voi:
- priorPrescription: Reference(MedicationRequest) — lien ket don cu
- courseOfTherapyType: continuous (benh man tinh)

---

#### F4-08: Huy don thuoc (Cancel Prescription)

**Mo ta**: Huy bo don thuoc da ke. Chi huy duoc khi don chua duoc cap phat (dispensed).

**Actor chinh**: Doctor, Pharmacist

**Business Rules**:
- BR-CAN-001: Chi huy don chua cap phat (status != dispensed/completed)
- BR-CAN-002: Neu don da cap phat mot phan, chi huy phan chua phat
- BR-CAN-003: Bac si hoac duoc si deu co quyen huy (voi ly do khac nhau)
- BR-CAN-004: Ly do huy la bat buoc (reason cancellation required)
- BR-CAN-005: Don bi huy chuyen status sang `cancelled`, KHONG xoa khoi database
- BR-CAN-006: Audit log ghi nhan: ai huy, luc nao, ly do

**FHIR Mapping**: `MedicationRequest.status` = cancelled

---

### 2.2. Nhom B: Duyet va Cap phat (Features 9, 12, 14, 15)

---

#### F4-09: Duyet don thuoc (Pharmacist Review)

**Mo ta**: Duoc si xem xet va phe duyet don thuoc truoc khi cap phat. Duoc si co the tu choi don va gui lai bac si voi ghi chu.

**Actor chinh**: Pharmacist

**Pre-conditions**:
- Duoc si co quyen `prescription:review`
- Don thuoc co status `active` (da duoc bac si gui)

**Business Rules**:
- BR-REV-001: Duoc si kiem tra: dung thuoc, dung lieu, dung cach dung, tuong tac, di ung
- BR-REV-002: Duoc si co the DUYET (approve), TU CHOI (reject), hoac YEU CAU SUA (request-change)
- BR-REV-003: Khi tu choi, duoc si PHAI ghi ly do
- BR-REV-004: Don bi tu choi gui notification ve bac si ke don
- BR-REV-005: Don thuoc gay nghien/huong than PHAI co duoc si duyet truoc khi cap phat
- BR-REV-006: Thoi gian duyet trung binh la KPI cua nha thuoc

**FHIR Mapping**: `Task` resource voi:
- code: approve (duyet don)
- focus: Reference(MedicationRequest)
- status: accepted | rejected | completed

---

#### F4-12: Xu ly don tai nha thuoc (Pharmacy Processing)

**Mo ta**: Quy trinh xu ly don thuoc tai quay nha thuoc, tu khi nhan don den khi cap phat thuoc cho benh nhan.

**Actor chinh**: Pharmacist

**Workflow**:
1. Nha thuoc nhan don tu tu hang doi (prescription queue)
2. Duoc si mo don, kiem tra thong tin
3. Duoc si kiem tra ton kho cho tung thuoc
4. Neu thuoc het: de xuat thuoc thay the (-> F4-16)
5. Duoc si chuan bi thuoc (picking)
6. Quet barcode thuoc de xac nhan (-> F4-14)
7. Duoc si xac nhan hoan thanh chuan bi
8. Cap phat thuoc cho benh nhan (-> F4-15)
9. Tu van su dung thuoc (-> F4-23)

**Business Rules**:
- BR-PHR-001: Don thuoc duoc xu ly theo thu tu FIFO (vao truoc xu ly truoc)
- BR-PHR-002: Don thuoc gay nghien/huong than xu ly rieng, co so kiem soat rieng
- BR-PHR-003: Thoi gian xu ly don phai duoc tracking (turnaround time)
- BR-PHR-004: Thuoc phai duoc quet barcode truoc khi cap phat (double check)

---

#### F4-14: Quet barcode thuoc (Barcode Scanning)

**Mo ta**: Quet ma vach tren hop thuoc de xac nhan dung thuoc, dung lo, chua het han truoc khi cap phat.

**Actor chinh**: Pharmacist, Nurse

**Business Rules**:
- BR-BAR-001: Barcode phai khop voi thuoc tren don (ma thuoc, ten thuoc)
- BR-BAR-002: Kiem tra lo thuoc (batch/lot) chua het han
- BR-BAR-003: Neu barcode khong khop: CANH BAO DO, khong cho phep cap phat
- BR-BAR-004: Ho tro dinh dang barcode: EAN-13, GS1-128, DataMatrix, QR Code
- BR-BAR-005: Ghi nhan lo thuoc (batch number) vao ban ghi cap phat de truy xuat nguon goc

---

#### F4-15: Cap phat thuoc (Medication Dispensing)

**Mo ta**: Ghi nhan viec phat thuoc thuc te cho benh nhan, bao gom so luong thuc phat, lo thuoc, han dung.

**Actor chinh**: Pharmacist

**Business Rules**:
- BR-DIS-001: Cap phat phai lien ket voi don thuoc cu the
- BR-DIS-002: So luong cap phat khong vuot qua so luong ke
- BR-DIS-003: Cap phat tu dong tru ton kho tuong ung
- BR-DIS-004: Ghi nhan: nguoi phat, thoi gian, lo thuoc, han dung
- BR-DIS-005: Sau khi cap phat, don thuoc chuyen status `completed`
- BR-DIS-006: Cap phat mot phan (partial dispense) duoc ho tro

**FHIR Mapping**: `MedicationDispense` resource
- status: completed | in-progress
- medicationReference: Reference(Medication)
- subject: Reference(Patient)
- authorizingPrescription: Reference(MedicationRequest)
- quantity: SimpleQuantity
- daysSupply: SimpleQuantity
- whenHandedOver: dateTime
- performer[]: { actor: Reference(Practitioner) }

---

### 2.3. Nhom C: Lich su & Theo doi (Features 10, 11, 22, 40)

---

#### F4-10: Lich su dung thuoc (Medication History)

**Mo ta**: Hien thi toan bo lich su thuoc benh nhan da su dung, bao gom don ke tai co so va thuoc tu bao cao (self-reported).

**Actor chinh**: Doctor, Pharmacist, Nurse

**Business Rules**:
- BR-HIS-001: Hien thi theo thoi gian (moi nhat truoc)
- BR-HIS-002: Phan biet: thuoc ke tai co so vs thuoc tu bao cao vs thuoc tu co so khac
- BR-HIS-003: Hien thi trang thai: dang dung, da ngung, hoan thanh
- BR-HIS-004: Ho tro loc theo: thoi gian, nhom thuoc, trang thai
- BR-HIS-005: Highlight thuoc hien tai dang dung (current medications)

**FHIR Mapping**: `MedicationStatement` resource
- status: active | completed | stopped
- medicationReference: Reference(Medication)
- subject: Reference(Patient)
- effectivePeriod: { start, end }
- informationSource: Reference(Patient | Practitioner | RelatedPerson)

---

#### F4-11: Theo doi tuan thu thuoc (Medication Adherence)

**Mo ta**: Do luong va theo doi muc do tuan thu dung thuoc cua benh nhan. Ket hop voi tinh nang nhac uong thuoc (F4-27).

**Actor chinh**: Doctor, Nurse, Patient (qua Patient Portal)

**Business Rules**:
- BR-ADH-001: Tinh ti le tuan thu = (so lieu da uong / so lieu phai uong) * 100%
- BR-ADH-002: Canh bao bac si khi ti le tuan thu < 80%
- BR-ADH-003: Du lieu tuan thu co the nhap tu: benh nhan tu bao cao (app), dieu duong ghi nhan (MAR), thiet bi IoT
- BR-ADH-004: Bao cao tuan thu theo thoi gian cho benh nhan man tinh

**Phan loai MVP**: Post-MVP

---

#### F4-22: Doi chieu thuoc (Medication Reconciliation)

**Mo ta**: So sanh va doi chieu danh sach thuoc benh nhan dang su dung tai cac thoi diem chuyen tiep (nhap vien, chuyen khoa, xuat vien) de phat hien sai sot, thieu sot, trung lap.

**Actor chinh**: Doctor, Pharmacist, Nurse

**Business Rules**:
- BR-REC-001: Medication reconciliation BAT BUOC tai 3 thoi diem: nhap vien, chuyen khoa, xuat vien
- BR-REC-002: So sanh: thuoc truoc nhap vien vs thuoc y lenh tai vien
- BR-REC-003: Phat hien: thuoc bi bo sot, thuoc trung lap, thay doi lieu khong co ly do
- BR-REC-004: Ket qua doi chieu phai duoc bac si xac nhan va ky
- BR-REC-005: Ghi nhan ly do moi su thay doi (tiep tuc, ngung, them, thay doi lieu)

**Phan loai MVP**: Post-MVP

---

#### F4-40: Lich su chi dinh thuoc (Medication Order History)

**Mo ta**: Toan bo lich su order thuoc da ke cho benh nhan, bao gom ca don da huy, da het han.

**Actor chinh**: Doctor, Pharmacist

**Business Rules**:
- BR-OHI-001: Khong duoc xoa lich su — chi hien thi trang thai (active, cancelled, completed, expired)
- BR-OHI-002: Hien thi: bac si ke, ngay ke, thuoc, lieu, trang thai, ly do huy (neu co)
- BR-OHI-003: Ho tro xuat PDF lich su thuoc

**FHIR Mapping**: Query `MedicationRequest` resource voi filter theo patient va date range

---

### 2.4. Nhom D: Canh bao & An toan (Features 4, 5, 17, 19)

---

#### F4-17: Canh bao thuoc (Drug Alerts)

**Mo ta**: He thong canh bao tong hop cho cac van de lien quan den thuoc: qua lieu, chong chi dinh, trung lap lieu tri, thuoc khong phu hop voi tuoi/gioi.

**Actor chinh**: He thong (tu dong), Doctor, Pharmacist

**Business Rules**:
- BR-ALR-001: Canh bao qua lieu: khi tong lieu/ngay vuot qua max daily dose
- BR-ALR-002: Canh bao chong chi dinh: thuoc vs benh ly (drug-disease contraindication)
- BR-ALR-003: Canh bao trung lap lieu tri: 2 thuoc cung nhom ATC level 4 duoc ke dong thoi
- BR-ALR-004: Canh bao thuoc khong phu hop tuoi: VD thuoc khong dung cho tre < 2 tuoi
- BR-ALR-005: Canh bao thuoc khong phu hop gioi: VD thuoc chong chi dinh phu nu mang thai
- BR-ALR-006: Canh bao thoi gian dieu tri qua dai
- BR-ALR-007: Tat ca canh bao phai ghi audit log bat ke bac si co override hay khong

---

#### F4-19: Quan ly thuoc kiem soat (Controlled Substance Management)

**Mo ta**: Quan ly dac biet cho thuoc gay nghien (Schedule II), thuoc huong than (Schedule III-IV), va tien chat. Tuan thu TT 26/2025/TT-BYT va Thong tu 19/2014/TT-BYT.

**Actor chinh**: Doctor, Pharmacist, Manager

**Business Rules**:
- BR-CTL-001: Thuoc gay nghien ke tren mau don rieng (mau don thuoc gay nghien theo BYT)
- BR-CTL-002: Don thuoc gay nghien toi da 7 ngay dieu tri (theo TT 26/2025)
- BR-CTL-003: Don thuoc huong than toi da 30 ngay dieu tri
- BR-CTL-004: Phai ghi ro: ho ten, tuoi, dia chi, so CCCD benh nhan
- BR-CTL-005: Bac si ke don phai co chung chi ke don thuoc gay nghien
- BR-CTL-006: So sach thuoc gay nghien phai doi chieu hang ngay
- BR-CTL-007: Bao cao su dung thuoc kiem soat dinh ky cho So Y te
- BR-CTL-008: Khong cho phep refill don thuoc gay nghien
- BR-CTL-009: Kiem tra lich su ke don thuoc kiem soat de phat hien lam dung (drug seeking behavior)
- BR-CTL-010: Duoc si phai ky xac nhan khi cap phat thuoc kiem soat

**QCVN 03:2025/BYT Mapping**:
- Thong diep Don hang mua thuoc gay nghien/huong than
- Bang Danh muc hoat chat gay nghien (TT 19/2014/TT-BYT)
- Bang Danh muc hoat chat huong tam than (TT 19/2014/TT-BYT)

---

### 2.5. Nhom E: Thay the & Ton kho (Features 13, 16, 25, 26, 28, 29, 30)

---

#### F4-13: Tich hop ton kho thuoc (Inventory Integration)

**Mo ta**: Kiem tra so luong ton kho thuoc theo thoi gian thuc khi bac si ke don va khi duoc si cap phat.

**Actor chinh**: He thong (tu dong), Doctor, Pharmacist

**Business Rules**:
- BR-INV-001: Hien thi ton kho ben canh moi thuoc khi bac si ke don
- BR-INV-002: Canh bao khi thuoc het ton kho (out of stock)
- BR-INV-003: Goi y thuoc thay the khi het hang
- BR-INV-004: Tu dong tru ton kho khi cap phat (realtime)
- BR-INV-005: Tich hop voi Module 8 (Inventory) qua internal API hoac event

**Integration Point**: Module 8 — Ton kho (inventory_service)

---

#### F4-16: Thay the thuoc (Drug Substitution)

**Mo ta**: Duoc si de xuat thuoc tuong duong (generic equivalent hoac therapeutic equivalent) khi thuoc goc het hang hoac benh nhan yeu cau.

**Actor chinh**: Pharmacist (de xuat), Doctor (phe duyet)

**Business Rules**:
- BR-SUB-001: Chi thay the bang thuoc co cung hoat chat, cung ham luong, cung duong dung (generic substitution)
- BR-SUB-002: Thay the bac dieu tri (therapeutic substitution) phai co bac si phe duyet
- BR-SUB-003: Ghi nhan ly do thay the va thuoc goc
- BR-SUB-004: Van phai chay kiem tra tuong tac va di ung cho thuoc thay the
- BR-SUB-005: Thong bao bac si ke don ve viec thay the

---

#### F4-25: Danh muc thuoc BV — Formulary

**Mo ta**: Quan ly danh muc thuoc duoc phep su dung tai co so kham chua benh. Thuoc ngoai formulary can quy trinh phe duyet dac biet.

**Actor chinh**: Pharmacist (Manager), Admin, Director

**Business Rules**:
- BR-FRM-001: Moi co so (tenant) co formulary rieng
- BR-FRM-002: Thuoc trong formulary moi hien thi mac dinh khi ke don
- BR-FRM-003: Thuoc ngoai formulary: hien thi canh bao, yeu cau bac si ghi ly do
- BR-FRM-004: Formulary duoc cap nhat dinh ky (it nhat moi quy)
- BR-FRM-005: Formulary tich hop danh muc thuoc BHYT

---

#### F4-26: Xac nhan thuoc BHYT (Insurance Drug Verification)

**Mo ta**: Kiem tra thuoc co thuoc danh muc BHYT hay khong, ti le chi tra, dieu kien chi tra.

**Actor chinh**: Doctor (xem khi ke don), Pharmacist

**Business Rules**:
- BR-INS-001: Hien thi trang thai BHYT ben canh moi thuoc: trong danh muc / ngoai danh muc
- BR-INS-002: Hien thi ti le dong chi tra BHYT (VD: BHYT tra 50%, 80%, 100%)
- BR-INS-003: Kiem tra dieu kien chi tra (VD: chi tra khi co chan doan cu the)
- BR-INS-004: Canh bao khi thuoc ngoai BHYT de benh nhan duoc thong bao
- BR-INS-005: Du lieu danh muc BHYT tu Bo ma danh muc dung chung BYT

**Integration Point**: Module 13 — BHXH Gateway (XML 4210)

---

#### F4-28: Kiem tra han dung (Expiry Date Check)

**Mo ta**: Canh bao thuoc gan het han hoac da het han trong quy trinh cap phat.

**Business Rules**:
- BR-EXP-001: Canh bao thuoc het han trong vong 3 thang (yellow alert)
- BR-EXP-002: Canh bao thuoc het han trong vong 1 thang (red alert)
- BR-EXP-003: KHONG cho phep cap phat thuoc da het han
- BR-EXP-004: Bao cao danh sach thuoc gan het han cho quan ly duoc

---

#### F4-29: Theo doi lo thuoc (Batch Tracking)

**Mo ta**: Truy xuat nguon goc thuoc theo so lo (batch/lot number) de phuc vu thu hoi thuoc khi can.

**Business Rules**:
- BR-BAT-001: Moi lan cap phat ghi nhan so lo thuoc
- BR-BAT-002: Khi co lenh thu hoi thuoc theo lo: he thong tim kiem tat ca benh nhan da nhan thuoc tu lo do
- BR-BAT-003: Gui thong bao cho bac si va benh nhan khi co thu hoi thuoc

---

#### F4-30: Canh bao ton kho duoc (Pharmacy Stock Alert)

**Mo ta**: He thong tu dong canh bao khi thuoc sap het ton kho (duoi nguong toi thieu).

**Business Rules**:
- BR-STK-001: Moi thuoc co muc ton toi thieu (reorder level) cau hinh duoc
- BR-STK-002: Gui alert khi ton <= reorder level
- BR-STK-003: Gui alert khan khi ton = 0
- BR-STK-004: Gui bao cao ton kho thap hang ngay cho quan ly duoc

---

### 2.6. Nhom F: In an & Chu ky so (Features 20, 21)

---

#### F4-20: In don thuoc (Print Prescription)

**Mo ta**: In don thuoc theo mau quy dinh cua Bo Y te (TT 26/2025/TT-BYT). Ho tro nhieu mau: don thuoc thuong, don thuoc gay nghien, don thuoc huong than.

**Actor chinh**: Doctor, Pharmacist

**Business Rules**:
- BR-PRT-001: Mau in tuan thu TT 26/2025/TT-BYT
- BR-PRT-002: Don thuoc thuong: mau chung
- BR-PRT-003: Don thuoc gay nghien: mau rieng, co danh dau dac biet
- BR-PRT-004: Don thuoc huong than: mau rieng
- BR-PRT-005: Thong tin bat buoc tren don: ten co so, bac si ke, so GPHN, thong tin benh nhan, chan doan, danh sach thuoc, ngay ke, chu ky
- BR-PRT-006: In duoc nhieu ban: ban goc cho benh nhan, ban sao luu co so
- BR-PRT-007: Don dien tu co chu ky so co gia tri phap ly tuong duong don giay (TT 46/2018)

---

#### F4-21: Chu ky so don thuoc (Digital Signature)

**Mo ta**: Bac si ky dien tu xac nhan don thuoc. Chu ky so tuan thu Luat Giao dich dien tu 2023.

**Actor chinh**: Doctor

**Business Rules**:
- BR-SIG-001: Chu ky so phai su dung chung thu so (digital certificate) hop le
- BR-SIG-002: Chung thu so do CA (Certificate Authority) duoc BYT cong nhan cap
- BR-SIG-003: Don thuoc sau khi ky khong duoc sua doi (tamper-proof)
- BR-SIG-004: Hash cua don thuoc duoc luu vao audit trail
- BR-SIG-005: Ho tro ca USB Token va Remote Signing (cloud HSM)
- BR-SIG-006: Timestamp server (TSA) xac nhan thoi gian ky

**Phan loai MVP**: Post-MVP (MVP su dung electronic signature don gian — click to sign)

---

### 2.7. Nhom G: Bao cao & Phan tich (Features 24, 33, 35, 36, 37, 38)

---

#### F4-24: Phan tich don thuoc (Prescription Analytics)

**Mo ta**: Thong ke xu huong ke don: thuoc thuong ke nhat, chi phi thuoc trung binh, ti le thuoc BHYT vs ngoai BHYT, ti le generic vs brand.

**Phan loai MVP**: Post-MVP

---

#### F4-33: KPI nha thuoc (Pharmacy KPIs)

**Mo ta**: Do luong hieu suat hoat dong nha thuoc.

**KPIs**:
- Thoi gian xu ly don trung binh (average dispensing time)
- So don xu ly/ngay/duoc si
- Ti le loi cap phat (dispensing error rate)
- Ti le thuoc het hang khi ke don
- Ti le override canh bao
- Ti le don bi tu choi boi duoc si

**Phan loai MVP**: Post-MVP

---

#### F4-35: Bao cao duoc (Pharmacy Reports)

**Mo ta**: Bao cao su dung thuoc dinh ky: hang ngay, hang tuan, hang thang, hang quy.

**Bao cao gom**:
- Bao cao ton kho thuoc
- Bao cao su dung thuoc gay nghien/huong than (bat buoc gui So Y te)
- Bao cao chi phi thuoc theo khoa/bac si
- Bao cao thuoc BHYT vs ngoai BHYT
- Bao cao thuoc gan/het han

**Phan loai MVP**: Post-MVP

---

#### F4-36: Dashboard tuong tac thuoc (Drug Interaction Dashboard)

**Mo ta**: Tong quan canh bao tuong tac thuoc: tong so canh bao, ti le override, top tuong tac thuong gap.

**Phan loai MVP**: Post-MVP

---

#### F4-37: Quan ly khang sinh (Antibiotic Stewardship)

**Mo ta**: Theo doi va kiem soat viec su dung khang sinh de chong khang thuoc.

**Business Rules**:
- BR-ABS-001: Canh bao khi ke khang sinh pho rong khi chua co ket qua khang sinh do
- BR-ABS-002: Canh bao khi thoi gian dung khang sinh vuot qua guideline (VD: > 7 ngay)
- BR-ABS-003: Tu van de-escalation khi co ket qua khang sinh do
- BR-ABS-004: Bao cao DDD (Defined Daily Dose) khang sinh theo khoa
- BR-ABS-005: Dashboard ti le khang sinh/tong don thuoc
- BR-ABS-006: Tich hop guideline khang sinh quoc gia (neu co)

**Phan loai MVP**: Post-MVP

---

#### F4-38: Phan tich chi phi thuoc (Drug Cost Analysis)

**Mo ta**: So sanh chi phi thuoc theo chan doan, bac si, khoa. Ho tro quyet dinh ve formulary va chinh sach thuoc.

**Phan loai MVP**: Post-MVP

---

### 2.8. Nhom H: Tinh nang bo sung (Features 18, 23, 27, 31, 32, 34, 39)

---

#### F4-18: Phac do dung thuoc (Treatment Protocols)

**Mo ta**: Tich hop guideline/phac do dieu tri quoc te va quoc gia lien quan den thuoc. Goi y phac do khi bac si ke don dua tren chan doan.

**Phan loai MVP**: Post-MVP

---

#### F4-23: Ghi nhan tu van thuoc (Counseling Documentation)

**Mo ta**: Duoc si ghi nhan noi dung tu van su dung thuoc cho benh nhan: cach dung, tac dung phu can chu y, tuong tac voi thuc pham.

**Business Rules**:
- BR-CNS-001: Ghi nhan: noi dung tu van, duoc si tu van, thoi gian
- BR-CNS-002: Benh nhan xac nhan da duoc tu van (ky hoac tick)
- BR-CNS-003: Tu van bat buoc cho: thuoc moi su dung lan dau, thuoc co nguy co cao, thuoc kiem soat

**Phan loai MVP**: Post-MVP

---

#### F4-27: Nhac uong thuoc (Medication Reminders)

**Mo ta**: Gui push notification nhac benh nhan uong thuoc dung gio qua app benh nhan.

**Business Rules**:
- BR-RMD-001: Tao lich nhac tu don thuoc: theo lieu dung va tan suat
- BR-RMD-002: Benh nhan co the bat/tat nhac
- BR-RMD-003: Ghi nhan viec benh nhan xac nhan da uong (adherence tracking)

**Integration Point**: Module 12 — Patient Portal & Mobile

**Phan loai MVP**: Post-MVP

---

#### F4-31: Tra thuoc (Medication Return)

**Mo ta**: Quy trinh benh nhan tra thuoc chua su dung. Thuoc tra duoc nhap lai ton kho neu con hop le.

**Business Rules**:
- BR-RET-001: Chi tra thuoc con nguyen ven, con han dung
- BR-RET-002: Ly do tra la bat buoc
- BR-RET-003: Duoc si kiem tra chat luong thuoc tra
- BR-RET-004: Thuoc dat tieu chuan -> nhap lai ton kho
- BR-RET-005: Lien ket voi Module 7 (Billing) de hoan tien

**Phan loai MVP**: Post-MVP

---

#### F4-32: Xu ly thuoc huy (Drug Disposal)

**Mo ta**: Quan ly thuoc huy, het han, hu hong. Lap bien ban huy thuoc theo quy dinh.

**Business Rules**:
- BR-DSP-001: Thuoc het han phai duoc tach rieng khoi ton kho hoat dong
- BR-DSP-002: Lap bien ban huy thuoc co chu ky hoi dong huy
- BR-DSP-003: Bao cao thuoc huy cho quan ly

**Phan loai MVP**: Post-MVP

---

#### F4-34: Kiem soat doi chieu thuoc (Reconciliation Audit)

**Mo ta**: Audit quy trinh medication reconciliation: ti le hoan thanh, kip thoi, do chinh xac.

**Phan loai MVP**: Post-MVP

---

#### F4-39: Giao duc benh nhan ve thuoc (Patient Drug Education)

**Mo ta**: Cung cap tai lieu huong dan su dung thuoc cho benh nhan: cach dung, tac dung phu, tuong tac thuc pham, bao quan.

**Business Rules**:
- BR-EDU-001: Tai lieu giao duc gan voi tung thuoc trong danh muc
- BR-EDU-002: Ho tro tieng Viet, co the them tieng Anh
- BR-EDU-003: Gui tu dong qua Patient Portal sau khi nhan don

**Phan loai MVP**: Post-MVP

---

## 3. Data Model

### 3.1. Entity Relationship Overview

```
medication_catalog (1) ----< (N) prescription_item
prescription (1) ----< (N) prescription_item
prescription (1) ----< (N) prescription_interaction_check
prescription (1) ----< (N) prescription_allergy_check
prescription (1) ----< (N) dispensing_record
prescription (N) >---- (1) encounter
prescription (N) >---- (1) patient
prescription (N) >---- (1) practitioner (prescriber)
dispensing_record (N) >---- (1) practitioner (pharmacist)
medication_catalog (1) ----< (N) drug_interaction_rule
medication_catalog (N) >----< (N) formulary
medication_catalog (1) ----< (N) medication_ingredient
prescription_template (1) ----< (N) prescription_template_item
```

### 3.2. Chi tiet Entity

#### 3.2.1. medication_catalog

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| ma_thuoc | VARCHAR(50) | NOT NULL | Ma thuoc theo BYT (QCVN) |
| ten_thuoc | VARCHAR(500) | NOT NULL | Ten thuoc thuong mai |
| ten_goc | VARCHAR(500) | NULL | Ten goc (INN — International Nonproprietary Name) |
| ten_hoat_chat | VARCHAR(500) | NOT NULL | Ten hoat chat chinh |
| ma_atc | VARCHAR(10) | NULL | Ma ATC (Anatomical Therapeutic Chemical) |
| ham_luong | VARCHAR(200) | NOT NULL | Ham luong (VD: 500mg, 250mg/5ml) |
| don_vi_tinh | VARCHAR(50) | NOT NULL | Don vi tinh (vien, ong, chai, ...) |
| dang_bao_che | VARCHAR(100) | NOT NULL | Dang bao che (vien nen, siro, tiem, ...) |
| ma_duong_dung | VARCHAR(20) | NOT NULL | Ma duong dung (uong, tiem TM, ...) |
| duong_dung | VARCHAR(100) | NOT NULL | Duong dung mo ta |
| so_dang_ky | VARCHAR(50) | NOT NULL | So dang ky luu hanh |
| nha_san_xuat | VARCHAR(300) | NULL | Ten nha san xuat |
| nuoc_san_xuat | VARCHAR(100) | NULL | Nuoc san xuat |
| loai_thuoc | SMALLINT | NOT NULL | 1=Hoa duoc, 2=Co truyen, 3=Sinh pham |
| phan_loai_ke_don | SMALLINT | NOT NULL | 1=Ke don (Rx), 2=OTC |
| thuoc_gay_nghien | BOOLEAN | NOT NULL | Co/Khong la thuoc gay nghien |
| thuoc_huong_than | BOOLEAN | NOT NULL | Co/Khong la thuoc huong than |
| thuoc_tien_chat | BOOLEAN | NOT NULL | Co/Khong la tien chat |
| thuoc_bhyt | BOOLEAN | NOT NULL | Co/Khong thuoc danh muc BHYT |
| ti_le_bhyt | DECIMAL(5,2) | NULL | Ti le BHYT chi tra (%) |
| lieu_toi_da_ngay | DECIMAL(10,2) | NULL | Lieu toi da cho phep/ngay |
| lieu_toi_thieu | DECIMAL(10,2) | NULL | Lieu toi thieu hieu qua |
| gia_tham_khao | DECIMAL(15,2) | NULL | Gia tham khao (VND) |
| trang_thai | VARCHAR(20) | NOT NULL | active, inactive, recalled |
| fhir_medication_id | VARCHAR(100) | NULL | FHIR Medication resource ID |
| elasticsearch_indexed_at | TIMESTAMPTZ | NULL | Thoi gian index ES gan nhat |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |
| created_by | UUID | NOT NULL | FK -> users |
| updated_by | UUID | NOT NULL | FK -> users |

**Indexes**: ma_thuoc (UNIQUE), so_dang_ky, ma_atc, ten_thuoc (GIN trigram for search), ten_hoat_chat (GIN trigram)

---

#### 3.2.2. medication_ingredient

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| medication_id | UUID | NOT NULL | FK -> medication_catalog |
| ma_hoat_chat | VARCHAR(50) | NOT NULL | Ma hoat chat |
| ten_hoat_chat | VARCHAR(300) | NOT NULL | Ten hoat chat |
| ham_luong | VARCHAR(100) | NOT NULL | Ham luong thanh phan |
| la_hoat_chat_chinh | BOOLEAN | NOT NULL | Co phai hoat chat chinh |
| created_at | TIMESTAMPTZ | NOT NULL | |

---

#### 3.2.3. prescription

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| ma_don_thuoc | VARCHAR(50) | NOT NULL | Ma don thuoc (auto-generated, unique per tenant) |
| patient_id | UUID | NOT NULL | FK -> patients |
| encounter_id | UUID | NOT NULL | FK -> encounters |
| prescriber_id | UUID | NOT NULL | FK -> practitioners (bac si ke) |
| reviewer_id | UUID | NULL | FK -> practitioners (duoc si duyet) |
| diagnosis_codes | JSONB | NOT NULL | [{code: "J06.9", display: "..."}] |
| prescription_type | VARCHAR(30) | NOT NULL | normal, narcotic, psychotropic |
| status | VARCHAR(20) | NOT NULL | draft, active, on-hold, cancelled, completed, entered-in-error |
| priority | VARCHAR(20) | NOT NULL | routine, urgent, stat |
| treatment_duration_days | INTEGER | NOT NULL | So ngay dieu tri |
| is_refill | BOOLEAN | NOT NULL | DEFAULT false |
| prior_prescription_id | UUID | NULL | FK -> prescription (don cu neu la refill) |
| refill_number | INTEGER | NULL | Lan refill thu may |
| notes | TEXT | NULL | Ghi chu cua bac si |
| review_status | VARCHAR(20) | NULL | pending, approved, rejected, change-requested |
| review_notes | TEXT | NULL | Ghi chu cua duoc si |
| reviewed_at | TIMESTAMPTZ | NULL | Thoi gian duyet |
| cancelled_reason | TEXT | NULL | Ly do huy |
| cancelled_at | TIMESTAMPTZ | NULL | Thoi gian huy |
| cancelled_by | UUID | NULL | Nguoi huy |
| digital_signature | TEXT | NULL | Chu ky so (base64) |
| signature_hash | VARCHAR(256) | NULL | SHA-256 hash cua don thuoc |
| signed_at | TIMESTAMPTZ | NULL | Thoi gian ky |
| printed_at | TIMESTAMPTZ | NULL | Thoi gian in |
| printed_by | UUID | NULL | Nguoi in |
| fhir_medication_request_id | VARCHAR(100) | NULL | FHIR MedicationRequest ID |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |
| created_by | UUID | NOT NULL | |
| updated_by | UUID | NOT NULL | |

**Indexes**: ma_don_thuoc (UNIQUE), patient_id, encounter_id, prescriber_id, status, created_at

**Constraints**:
- CHECK: status IN ('draft','active','on-hold','cancelled','completed','entered-in-error')
- CHECK: prescription_type IN ('normal','narcotic','psychotropic')
- CHECK: treatment_duration_days BETWEEN 1 AND 90
- CHECK: treatment_duration_days <= 7 WHEN prescription_type = 'narcotic'
- CHECK: treatment_duration_days <= 30 WHEN prescription_type = 'psychotropic'

---

#### 3.2.4. prescription_item

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| prescription_id | UUID | NOT NULL | FK -> prescription |
| medication_id | UUID | NOT NULL | FK -> medication_catalog |
| ma_thuoc | VARCHAR(50) | NOT NULL | Ma thuoc (denormalized) |
| ten_thuoc | VARCHAR(500) | NOT NULL | Ten thuoc (denormalized) |
| hoat_chat | VARCHAR(500) | NOT NULL | Hoat chat (denormalized) |
| ham_luong | VARCHAR(200) | NOT NULL | Ham luong (denormalized) |
| don_vi_tinh | VARCHAR(50) | NOT NULL | Don vi tinh |
| duong_dung | VARCHAR(100) | NOT NULL | Duong dung |
| dang_bao_che | VARCHAR(100) | NOT NULL | Dang bao che |
| lieu_dung | VARCHAR(200) | NOT NULL | Mo ta lieu dung (VD: "1 vien x 3 lan/ngay") |
| lieu_moi_lan | DECIMAL(10,3) | NOT NULL | Lieu moi lan dung |
| lieu_don_vi | VARCHAR(30) | NOT NULL | Don vi lieu (mg, ml, vien, ...) |
| tan_suat | VARCHAR(50) | NOT NULL | Tan suat (VD: "3 lan/ngay", "sang-trua-toi") |
| tan_suat_code | VARCHAR(20) | NULL | FHIR timing code (BID, TID, QID, ...) |
| thoi_diem_dung | VARCHAR(100) | NULL | Truoc/sau bua an, truoc khi ngu, ... |
| so_ngay_dung | INTEGER | NOT NULL | So ngay su dung |
| so_luong | DECIMAL(10,2) | NOT NULL | Tong so luong thuoc |
| so_luong_da_phat | DECIMAL(10,2) | NOT NULL | DEFAULT 0 — so luong da cap phat |
| cach_dung | TEXT | NOT NULL | Huong dan cach dung chi tiet |
| ghi_chu | TEXT | NULL | Ghi chu them |
| is_bhyt | BOOLEAN | NOT NULL | Thuoc BHYT hay khong |
| don_gia | DECIMAL(15,2) | NULL | Don gia |
| thanh_tien | DECIMAL(15,2) | NULL | Thanh tien |
| sort_order | INTEGER | NOT NULL | Thu tu hien thi |
| status | VARCHAR(20) | NOT NULL | active, cancelled |
| substituted_from_id | UUID | NULL | FK -> prescription_item (thuoc goc neu bi thay the) |
| substitution_reason | TEXT | NULL | Ly do thay the |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

---

#### 3.2.5. drug_interaction_rule

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| drug_a_code | VARCHAR(50) | NOT NULL | Ma thuoc/hoat chat A |
| drug_a_name | VARCHAR(300) | NOT NULL | Ten A |
| drug_b_code | VARCHAR(50) | NOT NULL | Ma thuoc/hoat chat B |
| drug_b_name | VARCHAR(300) | NOT NULL | Ten B |
| interaction_type | VARCHAR(20) | NOT NULL | drug-drug, drug-food, drug-disease |
| severity | VARCHAR(20) | NOT NULL | critical, major, moderate, minor |
| description_vi | TEXT | NOT NULL | Mo ta tuong tac (tieng Viet) |
| description_en | TEXT | NULL | Mo ta tuong tac (tieng Anh) |
| clinical_effect | TEXT | NOT NULL | Tac dong lam sang |
| management | TEXT | NOT NULL | Cach xu tri |
| evidence_level | VARCHAR(20) | NULL | established, theoretical, probable |
| reference_source | VARCHAR(200) | NOT NULL | Nguon tham khao |
| is_active | BOOLEAN | NOT NULL | DEFAULT true |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

**Indexes**: (drug_a_code, drug_b_code) UNIQUE, severity

---

#### 3.2.6. prescription_interaction_check

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| prescription_id | UUID | NOT NULL | FK -> prescription |
| interaction_rule_id | UUID | NOT NULL | FK -> drug_interaction_rule |
| drug_a_item_id | UUID | NOT NULL | FK -> prescription_item hoac current_medication |
| drug_b_item_id | UUID | NOT NULL | FK -> prescription_item hoac current_medication |
| severity | VARCHAR(20) | NOT NULL | critical, major, moderate, minor |
| was_overridden | BOOLEAN | NOT NULL | DEFAULT false |
| override_reason | TEXT | NULL | Ly do bo qua canh bao |
| overridden_by | UUID | NULL | FK -> practitioners |
| overridden_at | TIMESTAMPTZ | NULL | |
| created_at | TIMESTAMPTZ | NOT NULL | |

---

#### 3.2.7. prescription_allergy_check

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| prescription_id | UUID | NOT NULL | FK -> prescription |
| prescription_item_id | UUID | NOT NULL | FK -> prescription_item |
| allergy_id | UUID | NOT NULL | FK -> patient_allergies |
| match_type | VARCHAR(20) | NOT NULL | exact, class, cross-reactivity |
| severity | VARCHAR(20) | NOT NULL | severe, moderate, mild |
| was_overridden | BOOLEAN | NOT NULL | DEFAULT false |
| override_reason | TEXT | NULL | |
| overridden_by | UUID | NULL | FK -> practitioners |
| overridden_at | TIMESTAMPTZ | NULL | |
| created_at | TIMESTAMPTZ | NOT NULL | |

---

#### 3.2.8. dispensing_record

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| prescription_id | UUID | NOT NULL | FK -> prescription |
| prescription_item_id | UUID | NOT NULL | FK -> prescription_item |
| medication_id | UUID | NOT NULL | FK -> medication_catalog |
| patient_id | UUID | NOT NULL | FK -> patients |
| pharmacist_id | UUID | NOT NULL | FK -> practitioners |
| quantity_dispensed | DECIMAL(10,2) | NOT NULL | So luong cap phat |
| batch_number | VARCHAR(100) | NULL | So lo thuoc |
| expiry_date | DATE | NULL | Han dung thuoc |
| barcode_scanned | BOOLEAN | NOT NULL | DEFAULT false |
| barcode_value | VARCHAR(200) | NULL | Gia tri barcode da quet |
| dispensed_at | TIMESTAMPTZ | NOT NULL | Thoi gian cap phat |
| status | VARCHAR(20) | NOT NULL | dispensed, returned, cancelled |
| return_reason | TEXT | NULL | Ly do tra thuoc |
| returned_at | TIMESTAMPTZ | NULL | |
| returned_quantity | DECIMAL(10,2) | NULL | So luong tra |
| fhir_medication_dispense_id | VARCHAR(100) | NULL | |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

---

#### 3.2.9. prescription_template

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| name | VARCHAR(200) | NOT NULL | Ten template |
| description | TEXT | NULL | Mo ta |
| diagnosis_codes | JSONB | NOT NULL | Ma ICD-10 lien quan |
| template_type | VARCHAR(20) | NOT NULL | personal, organization |
| owner_id | UUID | NULL | FK -> practitioners (neu personal) |
| specialty | VARCHAR(100) | NULL | Chuyen khoa |
| is_approved | BOOLEAN | NOT NULL | Da duoc phe duyet (chi cho org template) |
| approved_by | UUID | NULL | |
| is_active | BOOLEAN | NOT NULL | DEFAULT true |
| usage_count | INTEGER | NOT NULL | DEFAULT 0 |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

---

#### 3.2.10. prescription_template_item

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| template_id | UUID | NOT NULL | FK -> prescription_template |
| medication_id | UUID | NOT NULL | FK -> medication_catalog |
| lieu_dung | VARCHAR(200) | NOT NULL | |
| lieu_moi_lan | DECIMAL(10,3) | NOT NULL | |
| lieu_don_vi | VARCHAR(30) | NOT NULL | |
| tan_suat | VARCHAR(50) | NOT NULL | |
| duong_dung | VARCHAR(100) | NOT NULL | |
| so_ngay_dung | INTEGER | NOT NULL | |
| cach_dung | TEXT | NOT NULL | |
| sort_order | INTEGER | NOT NULL | |

---

#### 3.2.11. formulary

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| medication_id | UUID | NOT NULL | FK -> medication_catalog |
| is_preferred | BOOLEAN | NOT NULL | Thuoc uu tien |
| restriction_notes | TEXT | NULL | Ghi chu gioi han |
| requires_approval | BOOLEAN | NOT NULL | Can phe duyet dac biet |
| effective_from | DATE | NOT NULL | |
| effective_to | DATE | NULL | |
| is_active | BOOLEAN | NOT NULL | DEFAULT true |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

**Note**: formulary la per-tenant (moi co so co formulary rieng trong database rieng)

---

#### 3.2.12. controlled_substance_log

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NOT NULL | PK |
| medication_id | UUID | NOT NULL | FK -> medication_catalog |
| prescription_id | UUID | NULL | FK -> prescription |
| dispensing_id | UUID | NULL | FK -> dispensing_record |
| action_type | VARCHAR(30) | NOT NULL | prescribed, dispensed, returned, destroyed |
| quantity | DECIMAL(10,2) | NOT NULL | So luong |
| balance_after | DECIMAL(10,2) | NOT NULL | So du sau thao tac |
| batch_number | VARCHAR(100) | NULL | |
| patient_id | UUID | NULL | FK -> patients |
| practitioner_id | UUID | NOT NULL | FK -> practitioners |
| witness_id | UUID | NULL | FK -> practitioners (nguoi chung kien) |
| notes | TEXT | NULL | |
| created_at | TIMESTAMPTZ | NOT NULL | |

---

## 4. API Endpoints

### 4.1. Prescription APIs

| Method | Endpoint | Description | Actor | MVP |
|--------|----------|-------------|-------|-----|
| POST | /v1/prescriptions | Tao don thuoc moi | Doctor | Yes |
| GET | /v1/prescriptions | Danh sach don thuoc (filter) | Doctor, Pharmacist | Yes |
| GET | /v1/prescriptions/:id | Chi tiet don thuoc | Doctor, Pharmacist | Yes |
| PATCH | /v1/prescriptions/:id | Cap nhat don thuoc (draft only) | Doctor | Yes |
| POST | /v1/prescriptions/:id/cancel | Huy don thuoc | Doctor, Pharmacist | Yes |
| POST | /v1/prescriptions/:id/refill | Ke don tiep tu don cu | Doctor | Yes |
| POST | /v1/prescriptions/:id/review | Duyet/Tu choi don | Pharmacist | Yes |
| POST | /v1/prescriptions/:id/sign | Ky so don thuoc | Doctor | PostMVP |
| GET | /v1/prescriptions/:id/print | Lay ban in PDF | Doctor, Pharmacist | Yes |
| GET | /v1/patients/:patientId/prescriptions | Lich su don cua benh nhan | Doctor, Pharmacist | Yes |
| GET | /v1/encounters/:encounterId/prescriptions | Don thuoc cua luot kham | Doctor | Yes |

### 4.2. Drug Interaction & Safety APIs

| Method | Endpoint | Description | Actor | MVP |
|--------|----------|-------------|-------|-----|
| POST | /v1/drug-interactions/check | Kiem tra tuong tac thuoc (bulk) | System, Doctor | Yes |
| POST | /v1/drug-allergies/check | Kiem tra di ung thuoc | System, Doctor | Yes |
| POST | /v1/dosage/calculate | Tinh lieu dung | System, Doctor | Yes |
| GET | /v1/drug-interactions/rules | Danh sach quy tac tuong tac | Pharmacist, Admin | PostMVP |

### 4.3. Medication Catalog APIs

| Method | Endpoint | Description | Actor | MVP |
|--------|----------|-------------|-------|-----|
| GET | /v1/medications | Tim kiem thuoc (Elasticsearch) | Doctor, Pharmacist | Yes |
| GET | /v1/medications/:id | Chi tiet thuoc | Doctor, Pharmacist | Yes |
| POST | /v1/medications | Them thuoc vao danh muc | Admin, Pharmacist | Yes |
| PATCH | /v1/medications/:id | Cap nhat thong tin thuoc | Admin, Pharmacist | Yes |
| GET | /v1/medications/:id/interactions | Danh sach tuong tac cua thuoc | Doctor, Pharmacist | Yes |
| GET | /v1/medications/search | Full-text search (ES) | Doctor | Yes |

### 4.4. Dispensing APIs

| Method | Endpoint | Description | Actor | MVP |
|--------|----------|-------------|-------|-----|
| POST | /v1/dispensing | Cap phat thuoc | Pharmacist | Yes |
| GET | /v1/dispensing | Danh sach cap phat | Pharmacist | Yes |
| GET | /v1/dispensing/:id | Chi tiet cap phat | Pharmacist | Yes |
| POST | /v1/dispensing/:id/return | Tra thuoc | Pharmacist | PostMVP |
| POST | /v1/dispensing/scan-barcode | Quet barcode xac nhan thuoc | Pharmacist | Yes |

### 4.5. Formulary APIs

| Method | Endpoint | Description | Actor | MVP |
|--------|----------|-------------|-------|-----|
| GET | /v1/formulary | Danh muc thuoc co so | Doctor, Pharmacist | Yes |
| POST | /v1/formulary | Them thuoc vao formulary | Admin, Pharmacist(Mgr) | Yes |
| PATCH | /v1/formulary/:id | Cap nhat formulary | Admin, Pharmacist(Mgr) | Yes |
| DELETE | /v1/formulary/:id | Xoa khoi formulary | Admin, Pharmacist(Mgr) | Yes |

### 4.6. Template APIs

| Method | Endpoint | Description | Actor | MVP |
|--------|----------|-------------|-------|-----|
| GET | /v1/prescription-templates | Danh sach template | Doctor | Yes |
| POST | /v1/prescription-templates | Tao template | Doctor, Admin | Yes |
| GET | /v1/prescription-templates/:id | Chi tiet template | Doctor | Yes |
| PATCH | /v1/prescription-templates/:id | Cap nhat template | Doctor, Admin | Yes |
| DELETE | /v1/prescription-templates/:id | Xoa template | Doctor, Admin | Yes |
| POST | /v1/prescription-templates/:id/apply | Ap dung template vao don | Doctor | Yes |

### 4.7. Report APIs (Post-MVP)

| Method | Endpoint | Description | Actor | MVP |
|--------|----------|-------------|-------|-----|
| GET | /v1/pharmacy/dashboard | Dashboard nha thuoc | Pharmacist(Mgr) | PostMVP |
| GET | /v1/pharmacy/reports/usage | Bao cao su dung thuoc | Manager, Director | PostMVP |
| GET | /v1/pharmacy/reports/controlled-substances | Bao cao thuoc kiem soat | Pharmacist(Mgr) | PostMVP |
| GET | /v1/pharmacy/reports/antibiotic-stewardship | Bao cao khang sinh | Pharmacist(Mgr) | PostMVP |
| GET | /v1/pharmacy/kpi | KPI nha thuoc | Manager | PostMVP |

### 4.8. API Request/Response Examples

#### POST /v1/prescriptions — Tao don thuoc

**Request Body**:
```json
{
  "encounter_id": "uuid-encounter",
  "patient_id": "uuid-patient",
  "diagnosis_codes": [
    {"code": "J06.9", "system": "ICD-10", "display": "Nhiem trung duong ho hap tren cap"}
  ],
  "prescription_type": "normal",
  "priority": "routine",
  "treatment_duration_days": 7,
  "notes": "Tai kham sau 7 ngay neu khong giam",
  "items": [
    {
      "medication_id": "uuid-medication-amoxicillin",
      "lieu_dung": "1 vien x 3 lan/ngay sau an",
      "lieu_moi_lan": 500,
      "lieu_don_vi": "mg",
      "tan_suat": "3 lan/ngay",
      "tan_suat_code": "TID",
      "thoi_diem_dung": "sau an",
      "duong_dung": "uong",
      "so_ngay_dung": 7,
      "cach_dung": "Uong sau bua an 30 phut voi nhieu nuoc"
    },
    {
      "medication_id": "uuid-medication-paracetamol",
      "lieu_dung": "1 vien x 3 lan/ngay khi sot",
      "lieu_moi_lan": 500,
      "lieu_don_vi": "mg",
      "tan_suat": "3 lan/ngay",
      "tan_suat_code": "TID",
      "thoi_diem_dung": "khi sot >= 38.5 do",
      "duong_dung": "uong",
      "so_ngay_dung": 5,
      "cach_dung": "Uong khi sot, cach moi lan it nhat 4-6 gio"
    }
  ]
}
```

**Response (201 Created)**:
```json
{
  "id": "uuid-prescription",
  "ma_don_thuoc": "RX-2026-0001234",
  "status": "active",
  "safety_checks": {
    "drug_interactions": {
      "checked_at": "2026-03-17T10:00:00Z",
      "results": [],
      "status": "clear"
    },
    "allergy_checks": {
      "checked_at": "2026-03-17T10:00:00Z",
      "results": [],
      "status": "clear"
    },
    "dosage_checks": {
      "checked_at": "2026-03-17T10:00:00Z",
      "results": [
        {
          "medication": "Amoxicillin 500mg",
          "status": "within_range",
          "daily_dose": 1500,
          "max_daily_dose": 3000,
          "unit": "mg"
        }
      ],
      "status": "clear"
    }
  },
  "items": ["..."],
  "created_at": "2026-03-17T10:00:00Z"
}
```

#### POST /v1/drug-interactions/check — Kiem tra tuong tac

**Request Body**:
```json
{
  "patient_id": "uuid-patient",
  "new_medications": [
    {"medication_id": "uuid-warfarin", "code": "B01AA03"},
    {"medication_id": "uuid-aspirin", "code": "N02BA01"}
  ],
  "include_current_medications": true
}
```

**Response (200)**:
```json
{
  "checked_at": "2026-03-17T10:00:00Z",
  "interactions": [
    {
      "severity": "major",
      "drug_a": {"code": "B01AA03", "name": "Warfarin"},
      "drug_b": {"code": "N02BA01", "name": "Aspirin"},
      "description": "Tang nguy co xuat huyet khi dung dong thoi Warfarin va Aspirin",
      "clinical_effect": "Tang INR, tang nguy co xuat huyet tieu hoa va noi so",
      "management": "Tranh phoi hop. Neu bat buoc, giam lieu va theo doi INR chat che",
      "evidence_level": "established",
      "requires_override_reason": true
    }
  ],
  "has_critical": false,
  "has_major": true,
  "can_proceed_with_override": true
}
```

---

## 5. Business Rules Tong hop

### 5.1. Quy tac An toan Benh nhan (PATIENT SAFETY — KHONG DUOC VI PHAM)

| Ma | Quy tac | Muc do |
|----|---------|--------|
| PS-001 | Drug interaction check PHAI chay TRUOC khi luu don thuoc (synchronous) | CRITICAL |
| PS-002 | Drug allergy check PHAI chay TRUOC khi luu don thuoc (synchronous) | CRITICAL |
| PS-003 | Canh bao muc Critical KHONG duoc bo qua — bac si PHAI chon thuoc khac | CRITICAL |
| PS-004 | Canh bao muc Major yeu cau ly do bang van ban >= 20 ky tu | HIGH |
| PS-005 | Moi override canh bao PHAI ghi audit log (ai, khi nao, ly do, muc do) | CRITICAL |
| PS-006 | Thuoc da het han KHONG duoc cap phat | CRITICAL |
| PS-007 | Barcode thuoc PHAI khop voi don thuoc truoc khi cap phat | HIGH |
| PS-008 | Lieu vuot max daily dose phai bi chan hoac canh bao do | CRITICAL |
| PS-009 | Thuoc gay nghien KHONG duoc refill | HIGH |
| PS-010 | Moi thay doi du lieu don thuoc phai co audit trail bat bien | CRITICAL |

### 5.2. Quy tac Thuoc kiem soat (theo TT 26/2025/TT-BYT & TT 19/2014/TT-BYT)

| Ma | Quy tac |
|----|---------|
| CS-001 | Don thuoc gay nghien toi da 7 ngay |
| CS-002 | Don thuoc huong than toi da 30 ngay |
| CS-003 | Mau don rieng cho thuoc gay nghien va huong than |
| CS-004 | Bac si ke don phai co chung chi ke thuoc gay nghien |
| CS-005 | Duoc si phai duyet truoc khi cap phat thuoc kiem soat |
| CS-006 | So kiem soat thuoc gay nghien/huong than doi chieu hang ngay |
| CS-007 | Bao cao su dung thuoc kiem soat gui So Y te dinh ky |
| CS-008 | Khong cho phep refill thuoc gay nghien |
| CS-009 | Toi da 5 thuoc gay nghien trong mot don |

### 5.3. Quy tac Don thuoc (theo TT 26/2025/TT-BYT)

| Ma | Quy tac |
|----|---------|
| RX-001 | Don thuoc ngoai tru toi da 30 ngay dieu tri |
| RX-002 | Don thuoc phai co chan doan ICD-10 |
| RX-003 | Don thuoc phai ghi ro: ten thuoc, ham luong, so luong, lieu dung, cach dung |
| RX-004 | Don thuoc in phai co: ten co so, bac si, so GPHN, thong tin benh nhan |
| RX-005 | Don thuoc dien tu co chu ky so co gia tri phap ly tuong duong don giay |
| RX-006 | Don thuoc phai luu tru toi thieu 10 nam (theo TT 46/2018) |

### 5.4. Quy tac Lieu dung (Dosage Calculation)

| Ma | Quy tac |
|----|---------|
| DS-001 | Nhi khoa: tinh lieu theo mg/kg/ngay |
| DS-002 | Suy than (eGFR < 30): dieu chinh lieu |
| DS-003 | Suy gan (Child-Pugh B/C): dieu chinh lieu |
| DS-004 | Nguoi cao tuoi >= 65: xem xet giam lieu |
| DS-005 | So luong = (lieu moi lan x so lan/ngay x so ngay) / ham luong moi don vi |
| DS-006 | Lam tron so luong len don vi nguyen (khong cap 0.5 vien) |

---

## 6. Mo ta Wireframe

### 6.1. Man hinh Ke don (Prescription Form)

**Layout**: 2 columns
- **Cot trai (60%)**: Form ke don
  - Header: Thong tin benh nhan (ten, tuoi, can nang, di ung, chan doan)
  - Thanh tim kiem thuoc (autocomplete, search by ten/hoat chat/ATC)
  - Danh sach thuoc da them (table)
    - Moi dong: ten thuoc | ham luong | lieu | tan suat | so ngay | so luong | ton kho | BHYT | [Xoa]
  - Nut: [Ap dung mau don] [Luu nhap] [Gui don]
  - Khu vuc ghi chu
- **Cot phai (40%)**: Thong tin ho tro
  - Tab 1: Thuoc dang dung (current medications)
  - Tab 2: Tien su di ung
  - Tab 3: Lich su don thuoc gan day
  - Tab 4: Thong tin BHYT

### 6.2. Man hinh Duyet don (Pharmacist Review)

**Layout**: Full width
- Header: Thong tin benh nhan + bac si ke
- Table don thuoc: ten thuoc, lieu, so luong, ton kho (realtime), lo/han dung
- Panel canh bao (neu co): tuong tac, di ung, qua lieu
- Nut hanh dong: [Duyet] [Tu choi] [Yeu cau sua] + text box ly do

### 6.3. Man hinh Cap phat (Dispensing)

**Layout**: Full width
- Hang doi don thuoc (prescription queue) — danh sach don cho xu ly
- Chi tiet don dang xu ly
- Cho moi dong thuoc:
  - Nut [Quet barcode] — mo camera hoac ket noi scanner
  - Trang thai: chua quet / da quet / khong khop
  - Nhap so lo, han dung
- Nut: [Xac nhan cap phat] [In nhan dan]

### 6.4. Man hinh Lich su thuoc (Medication History)

**Layout**: Full width
- Timeline thuoc theo thoi gian
- Bo loc: thoi gian, nhom thuoc, trang thai, bac si ke
- Moi entry: ngay ke | ten thuoc | lieu | bac si | trang thai | [Xem chi tiet] [Ke don tiep]

---

## 7. Diem tich hop (Integration Points)

### 7.1. Tich hop noi bo (Internal)

| Module | Huong | Muc dich | Phuong thuc |
|--------|-------|----------|-------------|
| M1 — Patient | Prescription -> Patient | Lay thong tin benh nhan, di ung, thuoc dang dung | gRPC / REST |
| M3 — Clinical EMR | Prescription <- Encounter | Tao don tu encounter, lay chan doan | gRPC / REST |
| M7 — Billing | Prescription -> Billing | Gui thong tin thuoc de tinh vien phi | Kafka event |
| M8 — Inventory | Prescription <-> Inventory | Kiem tra ton, tru ton khi cap phat | gRPC / REST |
| M10 — Admin | Prescription <- Admin | Lay thong tin bac si, quyen han | gRPC / REST |
| M12 — Patient Portal | Prescription -> Portal | Benh nhan xem don, nhac thuoc | Kafka event + REST |
| M14 — Nursing (MAR) | Prescription -> Nursing | Y lenh thuoc cho dieu duong thuc hien | Kafka event |
| M16 — Compliance | Prescription -> Audit | Ghi audit trail | Kafka event |

### 7.2. Tich hop ben ngoai (External)

| He thong | Huong | Muc dich | Chuan |
|----------|-------|----------|-------|
| BHXH Gateway | EMR -> BHXH | Gui thong tin thuoc BHYT, don thuoc | XML 4210 |
| Drug Interaction DB | EMR <- DrugDB | Du lieu tuong tac thuoc | REST API / Batch import |
| So Y te | EMR -> SYT | Bao cao thuoc kiem soat | XML / API |
| CSDL Quoc gia Duoc | EMR <-> CSDLQG | Dong bo danh muc thuoc | QCVN 03:2025/BYT (XML) |

### 7.3. Kafka Events

| Event | Publisher | Consumers | Payload |
|-------|-----------|-----------|---------|
| prescription.created | Pharmacy Service | Billing, Notification, Audit | {prescriptionId, patientId, items[]} |
| prescription.cancelled | Pharmacy Service | Billing, Notification, Audit | {prescriptionId, reason, cancelledBy} |
| prescription.reviewed | Pharmacy Service | Notification, Audit | {prescriptionId, reviewStatus, reviewerId} |
| prescription.dispensed | Pharmacy Service | Inventory, Billing, Notification, Audit | {prescriptionId, dispensingId, items[]} |
| prescription.interaction-alert | Pharmacy Service | Audit, Analytics | {prescriptionId, interactions[], overrides[]} |
| inventory.stock-updated | Inventory Service | Pharmacy Service | {medicationId, newQuantity} |
| patient.allergy-updated | Patient Service | Pharmacy Service (cache invalidation) | {patientId, allergies[]} |

---

## 8. Yeu cau phi chuc nang (Non-Functional Requirements)

### 8.1. Hieu nang (Performance)

| Metric | Target | Ly do |
|--------|--------|-------|
| API response time — ke don | < 500ms (P95) | Bac si khong cho lau |
| Drug interaction check | < 200ms | Pre-save blocking check, phai nhanh |
| Drug allergy check | < 100ms | Pre-save blocking check |
| Medication search (ES) | < 300ms | Autocomplete real-time |
| Print PDF generation | < 2s | In don tai cho |
| Prescription queue load | < 500ms | Nha thuoc can xem nhanh |

### 8.2. Do tin cay (Reliability)

| Metric | Target |
|--------|--------|
| Drug interaction check availability | 99.99% (downtime = don bi luu khong kiem tra = NGUY HIEM) |
| Pharmacy service uptime | 99.9% |
| Data durability | 99.999999999% (11 nines — luu tru 10 nam) |

### 8.3. Bao mat (Security)

- RBAC: Doctor (ke don), Pharmacist (duyet + cap phat), Nurse (xem), Admin (quan ly danh muc)
- Don thuoc la PHI — ma hoa AES-256 at rest
- MFA bat buoc khi truy cap lich su thuoc benh nhan
- Audit trail bat bien (immutable, hash-chained) cho moi thao tac tren don thuoc
- TLS 1.3+ cho moi API call
- Rate limiting: 100 req/min/user cho prescription APIs

### 8.4. Kha nang mo rong (Scalability)

- Database per tenant — moi phong kham/benh vien co DB rieng
- Drug interaction database: shared across tenants (central service)
- Medication catalog: per-tenant formulary + shared national catalog
- Elasticsearch: shared cluster voi index per tenant

### 8.5. Kha nang kiem toan (Auditability)

- Moi thay doi don thuoc: ghi WHO, WHAT, WHEN, WHY, FROM_VALUE, TO_VALUE
- Audit log luu tru toi thieu 10 nam (theo TT 46/2018)
- Audit log la immutable — khong sua, khong xoa
- Hash chain: moi record ghi hash cua record truoc (tamper detection)

---

## 9. FHIR Resource Mapping

### 9.1. Tong quan Mapping

| FHIR Resource | Entity trong EMR | Muc dich |
|---------------|-----------------|----------|
| Medication | medication_catalog | Thong tin thuoc |
| MedicationRequest | prescription + prescription_item | Don thuoc / y lenh thuoc |
| MedicationDispense | dispensing_record | Cap phat thuoc |
| MedicationStatement | (derived from prescription history) | Lich su dung thuoc benh nhan |
| MedicationKnowledge | medication_catalog (extended) | Kien thuc ve thuoc |
| DetectedIssue | prescription_interaction_check | Tuong tac thuoc |
| AllergyIntolerance | (from Module 1 — Patient) | Di ung |

### 9.2. MedicationRequest Mapping Chi tiet

```
MedicationRequest:
  id                          -> prescription.fhir_medication_request_id
  status                      -> prescription.status (mapped)
  intent                      -> "order"
  category                    -> "outpatient" | "inpatient"
  priority                    -> prescription.priority
  medicationReference         -> Reference(Medication/{medication_catalog.id})
  subject                     -> Reference(Patient/{patient_id})
  encounter                   -> Reference(Encounter/{encounter_id})
  authoredOn                  -> prescription.created_at
  requester                   -> Reference(Practitioner/{prescriber_id})
  reasonCode                  -> prescription.diagnosis_codes -> CodeableConcept(ICD-10)
  dosageInstruction[]:
    text                      -> prescription_item.lieu_dung
    timing.repeat.frequency   -> prescription_item.tan_suat_code
    timing.repeat.period      -> 1
    timing.repeat.periodUnit  -> "d"
    route                     -> prescription_item.duong_dung (coded)
    doseAndRate[0]:
      doseQuantity.value      -> prescription_item.lieu_moi_lan
      doseQuantity.unit       -> prescription_item.lieu_don_vi
  dispenseRequest:
    numberOfRepeatsAllowed    -> prescription.refill_number (max)
    quantity.value            -> prescription_item.so_luong
    quantity.unit             -> prescription_item.don_vi_tinh
    expectedSupplyDuration    -> prescription.treatment_duration_days
  priorPrescription           -> Reference(MedicationRequest/{prior_prescription_id})
  note[].text                 -> prescription.notes
```

### 9.3. QCVN 03:2025/BYT Mapping (XML 4210 — Don thuoc)

```
DON_THUOC_THONGDIEP:
  MA_LK            -> prescription.encounter_id (ma lien ket)
  MA_THUOC          -> prescription_item.ma_thuoc
  MA_CSKCB_THUOC    -> (cau hinh tenant — ma co so KCB)
  MA_NHOM           -> (nhom thau — derived from medication_catalog)
  TEN_THUOC         -> prescription_item.ten_thuoc
  DON_VI_TINH       -> prescription_item.don_vi_tinh
  HAM_LUONG         -> prescription_item.ham_luong
  DUONG_DUNG        -> prescription_item.duong_dung
  DANG_BAO_CHE      -> prescription_item.dang_bao_che
  LIEU_DUNG         -> prescription_item.lieu_dung
  CACH_DUNG         -> prescription_item.cach_dung
  SO_DANG_KY        -> medication_catalog.so_dang_ky
  SO_LUONG          -> prescription_item.so_luong
  MA_KHOA           -> (ma khoa kham — from encounter)
  MA_BAC_SI         -> prescription.prescriber_id -> practitioner.ma_cchn
  MA_DICH_VU        -> (ma dich vu — from medication_catalog.ma_dvkt)
  NGAY_YL           -> prescription.created_at (format: yyyyMMddHHmm)
```

---

## 10. Phan loai MVP vs Post-MVP

### 10.1. MVP Features (15 features — Sprint 7-8)

| # | Feature | Sprint | Priority |
|---|---------|--------|----------|
| 1 | F4-01: Ke don dien tu | S7 | Must Have |
| 2 | F4-02: Danh muc thuoc | S7 | Must Have |
| 3 | F4-03: Tinh lieu dung | S7 | Must Have |
| 4 | F4-04: Kiem tra tuong tac thuoc | S7 | Must Have |
| 5 | F4-05: Kiem tra di ung thuoc | S7 | Must Have |
| 6 | F4-06: Mau don thuoc | S8 | Must Have |
| 7 | F4-07: Ke don tiep (Refill) | S8 | Must Have |
| 8 | F4-08: Huy don thuoc | S8 | Must Have |
| 9 | F4-09: Duyet don thuoc | S8 | Must Have |
| 10 | F4-10: Lich su dung thuoc | S8 | Should Have |
| 11 | F4-12: Xu ly don tai nha thuoc | S8 | Must Have |
| 12 | F4-13: Tich hop ton kho | S8 | Should Have |
| 13 | F4-15: Cap phat thuoc | S8 | Must Have |
| 14 | F4-20: In don thuoc | S8 | Must Have |
| 15 | F4-25: Danh muc thuoc BV (Formulary) | S7 | Should Have |

### 10.2. Post-MVP Features (25 features — Phase 4+)

| # | Feature | Phase | Priority |
|---|---------|-------|----------|
| 1 | F4-11: Theo doi tuan thu thuoc | Phase 5 | Should Have |
| 2 | F4-14: Quet barcode thuoc | Phase 4 | Should Have |
| 3 | F4-16: Thay the thuoc | Phase 4 | Should Have |
| 4 | F4-17: Canh bao thuoc (mo rong) | Phase 4 | Should Have |
| 5 | F4-18: Phac do dung thuoc | Phase 5 | Could Have |
| 6 | F4-19: Quan ly thuoc kiem soat | Phase 4 | Must Have |
| 7 | F4-21: Chu ky so don thuoc | Phase 4 | Must Have |
| 8 | F4-22: Doi chieu thuoc | Phase 5 | Should Have |
| 9 | F4-23: Ghi nhan tu van thuoc | Phase 5 | Could Have |
| 10 | F4-24: Phan tich don thuoc | Phase 5 | Could Have |
| 11 | F4-26: Xac nhan thuoc BHYT | Phase 4 | Should Have |
| 12 | F4-27: Nhac uong thuoc | Phase 6 | Could Have |
| 13 | F4-28: Kiem tra han dung | Phase 4 | Should Have |
| 14 | F4-29: Theo doi lo thuoc | Phase 4 | Should Have |
| 15 | F4-30: Canh bao ton kho duoc | Phase 4 | Should Have |
| 16 | F4-31: Tra thuoc | Phase 5 | Could Have |
| 17 | F4-32: Xu ly thuoc huy | Phase 5 | Could Have |
| 18 | F4-33: KPI nha thuoc | Phase 5 | Should Have |
| 19 | F4-34: Kiem soat doi chieu thuoc | Phase 5 | Could Have |
| 20 | F4-35: Bao cao duoc | Phase 5 | Should Have |
| 21 | F4-36: Dashboard tuong tac thuoc | Phase 5 | Could Have |
| 22 | F4-37: Quan ly khang sinh | Phase 5 | Should Have |
| 23 | F4-38: Phan tich chi phi thuoc | Phase 6 | Could Have |
| 24 | F4-39: Giao duc benh nhan ve thuoc | Phase 6 | Could Have |
| 25 | F4-40: Lich su chi dinh thuoc | Phase 4 | Should Have |

### 10.3. MVP Definition of Done

Tat ca tieu chi sau phai dat truoc khi Module 4 MVP duoc coi la hoan thanh:

- [ ] Bac si ke duoc don thuoc dien tu tu man hinh encounter
- [ ] Kiem tra tuong tac thuoc chay tu dong truoc khi luu don (blocking)
- [ ] Kiem tra di ung thuoc chay tu dong truoc khi luu don (blocking)
- [ ] Canh bao Critical khong the bi bo qua
- [ ] Canh bao Major yeu cau ly do khi override
- [ ] Tinh lieu tu dong theo can nang cho nhi khoa
- [ ] Duoc si duyet don truoc khi cap phat
- [ ] Cap phat thuoc va tru ton kho
- [ ] In don thuoc theo mau BYT
- [ ] Audit trail ghi nhan moi thao tac tren don thuoc
- [ ] API response time < 500ms (P95)
- [ ] Drug interaction check < 200ms
- [ ] Unit test coverage > 80%
- [ ] E2E test cho full flow: ke don -> duyet -> cap phat -> in don
- [ ] Multi-tenant isolation verified (don thuoc tenant A khong xem duoc tu tenant B)
- [ ] RBAC verified: Doctor ke don, Pharmacist duyet + cap phat, Nurse chi xem

---

## 11. Tuan thu Phap luat & Quy dinh

### 11.1. Van ban phap luat ap dung

| Van ban | Noi dung lien quan |
|---------|-------------------|
| TT 26/2025/TT-BYT | Quy dinh ve don thuoc va viec ke don thuoc hoa duoc, sinh pham |
| TT 46/2018/TT-BYT | Quy dinh ho so benh an dien tu — luu tru 10 nam |
| TT 19/2014/TT-BYT | Danh muc hoat chat gay nghien, huong tam than |
| TT 13/2025/TT-BYT | Huong dan trien khai ho so benh an dien tu |
| Luat Duoc 105/2016 + sua doi 44/2024 | Quy dinh ve san xuat, dang ky, luu hanh thuoc |
| ND 13/2023/ND-CP (PDPD) | Bao ve du lieu ca nhan — DPIA, 72h breach notification |
| QCVN 01:2025/BYT | Cau truc thong diep du lieu benh an dien tu |
| QCVN 03:2025/BYT | Cau truc thong diep du lieu danh muc duoc |
| QD 130/QD-BYT | Chuan va dinh dang du lieu BHXH (XML 4210) |
| QD 7603/QD-BYT | Bo ma danh muc dung chung BYT |
| Luat Giao dich dien tu 2023 | Gia tri phap ly cua don thuoc dien tu co chu ky so |

### 11.2. Yeu cau tuan thu cu the

1. **Don thuoc dien tu** co gia tri phap ly tuong duong don giay khi co chu ky so hop le (Luat GDDT 2023)
2. **Luu tru don thuoc** toi thieu 10 nam (TT 46/2018)
3. **Mau don thuoc** phai tuan thu TT 26/2025/TT-BYT
4. **Du lieu thuoc gui BHXH** phai theo chuan XML 4210 (QD 130/QD-BYT)
5. **Du lieu thuoc gui CSDL quoc gia** phai theo QCVN 03:2025/BYT
6. **Thuoc kiem soat** phai tuan thu TT 19/2014 va cac van ban sua doi
7. **Du lieu benh nhan** tren don thuoc la du lieu nhay cam — can bao ve theo ND 13/2023
8. **Audit trail** bat bien, khong duoc sua/xoa — giu 10 nam

---

## 12. Gia dinh va Rui ro

### 12.1. Gia dinh (Assumptions)

| # | Gia dinh | Anh huong neu sai |
|---|----------|-------------------|
| A1 | Co the su dung drug interaction database (Drugbank hoac tuong duong) | Khong co kiem tra tuong tac -> nguy hiem |
| A2 | Danh muc thuoc BYT (QD 7603) co san dang import duoc | Phai nhap tay -> cham trien khai |
| A3 | Bac si co chung thu so hoac co so co dich vu ky so | Chu ky so PostMVP, MVP dung click-to-sign |
| A4 | Phong kham/BV co may quet barcode | Barcode PostMVP, MVP nhap tay |
| A5 | Internet on dinh de giao tiep giua cac microservices | Can fallback mechanism |

### 12.2. Rui ro (Risks)

| # | Rui ro | Muc do | Xac suat | Giam thieu |
|---|--------|--------|----------|------------|
| R1 | Drug interaction DB khong co ban tieng Viet | High | Medium | Du phong: dich noi dung + cau hinh bilingual |
| R2 | Drug interaction check qua cham (>200ms) | High | Low | Cache thuong dung, optimize query, pre-compute |
| R3 | Bac si bo qua canh bao qua nhieu (alert fatigue) | High | High | Tinh chinh severity, dashboard monitor override rate |
| R4 | Du lieu danh muc thuoc khong day du | Medium | Medium | Cho phep them thuoc thu cong + review quy trinh |
| R5 | Multi-tenant data leak (benh nhan tenant A xem duoc tu tenant B) | Critical | Low | Tenant guard on every query, automated testing |
| R6 | Don thuoc bi sua sau khi ky (tamper) | Critical | Low | Hash chain, digital signature, immutable audit |

---

## 13. Thuat ngu

| Thuat ngu | Giai thich |
|-----------|-----------|
| ePrescription | Don thuoc dien tu |
| DDI (Drug-Drug Interaction) | Tuong tac thuoc-thuoc |
| ATC | Anatomical Therapeutic Chemical — he thong phan loai thuoc WHO |
| INN | International Nonproprietary Name — ten goc quoc te |
| Formulary | Danh muc thuoc duoc phep su dung tai co so |
| MAR | Medication Administration Record — phieu theo doi thuoc |
| Refill | Ke lai don thuoc cu |
| Dispensing | Cap phat thuoc |
| Medication Reconciliation | Doi chieu thuoc khi chuyen tiep |
| Controlled Substance | Thuoc kiem soat dac biet (gay nghien, huong than) |
| Antibiotic Stewardship | Chuong trinh kiem soat su dung khang sinh |
| DDD | Defined Daily Dose — lieu xac dinh hang ngay |
| eGFR | Estimated Glomerular Filtration Rate — chi so chuc nang than |
| BSA | Body Surface Area — dien tich be mat co the |

---

> **Tai lieu nay phuc vu cac agent tiep theo:**
> - UX Designer (ux-emr): Thiet ke UI cho man hinh ke don, duyet don, cap phat, lich su thuoc
> - Backend Developer (be-emr): Implement API, data model, business rules, drug interaction engine
> - Frontend Developer (fe-emr): Implement UI components, form validation, barcode scanner
> - QA Engineer (qa-emr): Viet test cases tu acceptance criteria va business rules
>
> **Nguoi tao**: BA-EMR Agent | **Ngay**: 2026-03-17 | **Phien ban**: 1.0
