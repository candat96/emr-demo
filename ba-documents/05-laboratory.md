# Module 5: Xet nghiem (Laboratory)

## 1. Tong quan

### 1.1 Mo ta module
Module Xet nghiem quan ly toan bo quy trinh xet nghiem tu khi bac si chi dinh den khi ket qua duoc tra ve benh an dien tu. Module nay la cau noi giua lam sang (bac si dieu tri) va can lam sang (ky thuat vien, bac si xet nghiem), dam bao ket qua xet nghiem chinh xac, kip thoi, va truy xuat duoc.

### 1.2 Pham vi
- **So luong tinh nang**: 30
- **FHIR Resources chinh**: ServiceRequest, Specimen, Observation, DiagnosticReport, Task
- **Ma hoa**: LOINC (xet nghiem), SNOMED CT (specimen type, body site)
- **Tich hop**: LIS (Laboratory Information System), thiet bi xet nghiem (analyzers), Module 3 (Clinical EMR), Module 7 (Billing), Module 12 (Patient Portal)

### 1.3 Stakeholders

| Stakeholder | Vai tro | Muc quan tam | Anh huong | Moi quan tam chinh |
|---|---|---|---|---|
| Bac si dieu tri | Nguoi chi dinh, nguoi nhan ket qua | Cao | Cao | Toc do tra ket qua, de chi dinh |
| Ky thuat vien xet nghiem (Lab Tech) | Nguoi thuc hien, nhap ket qua | Cao | Trung binh | Workflow hieu qua, ket noi thiet bi |
| Bac si xet nghiem | Duyet ket qua, kiem soat chat luong | Cao | Cao | Do chinh xac, QC, audit |
| Dieu duong | Thu mau benh pham | Cao | Trung binh | Quy trinh thu mau, barcode |
| Benh nhan | Nguoi nhan ket qua | Trung binh | Thap | Thoi gian cho, xem ket qua online |
| Quan ly lab | Giam sat hoat dong lab | Cao | Trung binh | TAT, nang suat, bao cao |
| Ke toan | Tinh phi xet nghiem | Trung binh | Thap | Lien ket vien phi chinh xac |
| IT Admin | Cau hinh, tich hop | Trung binh | Trung binh | Ket noi LIS, thiet bi |

### 1.4 Phan loai MVP vs Post-MVP

#### MVP (Phase 4 -- Aug-Sep 2026): 20 tinh nang
| # | Tinh nang | Ly do MVP |
|---|-----------|-----------|
| 1 | Tao chi dinh xet nghiem | Core workflow |
| 2 | Danh muc xet nghiem | Master data bat buoc |
| 3 | Theo doi mau benh pham | Traceability bat buoc |
| 4 | Dan barcode mau | An toan benh nhan |
| 5 | Thu mau benh pham | Core workflow |
| 6 | Quan ly quy trinh lab | Workflow chinh |
| 7 | Nhap ket qua | Core workflow |
| 8 | Xac nhan ket qua | Chat luong bat buoc |
| 9 | Duyet ket qua | Chat luong bat buoc |
| 10 | Canh bao ket qua bat thuong | An toan benh nhan |
| 14 | Quan ly khoang tham chieu | Bat buoc cho canh bao |
| 16 | Canh bao gia tri nguy hiem | An toan benh nhan -- critical |
| 18 | Uu tien xet nghiem | Cap cuu can |
| 20 | Theo doi trang thai chi dinh | Core tracking |
| 21 | Tich hop thanh toan lab | Revenue bat buoc |
| 22 | Chia se ket qua | Tra ket qua cho bac si |
| 23 | Tao bao cao xet nghiem | In phieu ket qua |
| 25 | Nhat ky kiem soat lab | Audit trail bat buoc |
| 29 | Huy chi dinh | Core workflow |
| 30 | Sua chi dinh | Core workflow |

#### Post-MVP: 10 tinh nang
| # | Tinh nang | Ly do Post-MVP |
|---|-----------|----------------|
| 11 | Dinh kem ket qua | Khong blocking workflow chinh |
| 12 | Tich hop thiet bi | Can phan cung, cau hinh phuc tap |
| 13 | Tich hop LIS | Can he thong ben ngoai |
| 15 | Bieu do xu huong | Enhancement, khong core |
| 17 | Theo doi thoi gian xu ly | KPI, khong core |
| 19 | Xu ly theo lo | Optimization |
| 24 | Kiem soat chat luong | QC noi/ngoai kiem nang cao |
| 26 | Xuat ket qua | Export enhancement |
| 27 | Dashboard phan tich lab | Analytics |
| 28 | Bao cao nang suat | Analytics |

---

## 2. Danh sach tinh nang chi tiet

### F5.01 -- Tao chi dinh xet nghiem

**Mo ta**: Bac si tao chi dinh (order) xet nghiem cho benh nhan tu man hinh kham benh. Ho tro chi dinh don le, nhom xet nghiem (panel/profile), va chi dinh tu template.

**Actor chinh**: Bac si dieu tri
**Actor phu**: Dieu duong (chi dinh theo y lenh)

**Dieu kien truoc (Preconditions)**:
- Benh nhan da co encounter dang hoat dong (status = `in-progress`)
- Bac si da dang nhap va co quyen `lab:order:create`
- Danh muc xet nghiem da duoc cau hinh cho tenant

**Luong chinh (Main Flow)**:
1. Bac si mo tab "Chi dinh xet nghiem" trong man hinh kham benh
2. He thong hien thi form chi dinh voi thong tin benh nhan va chan doan hien tai
3. Bac si tim kiem xet nghiem theo ten, ma LOINC, hoac chon tu nhom xet nghiem
4. Bac si chon 1 hoac nhieu xet nghiem, co the chon panel (VD: "Tong phan tich nuoc tieu", "Cong thuc mau")
5. Bac si chon muc uu tien: Thuong / Khan / Cap cuu
6. Bac si nhap ghi chu lam sang (clinical indication) -- khong bat buoc
7. Bac si chon chan doan lien quan (ICD-10 code)
8. He thong kiem tra trung lap: canh bao neu xet nghiem tuong tu da chi dinh trong 24h
9. Bac si xac nhan chi dinh
10. He thong tao ServiceRequest voi status = `active`, luu vao DB
11. He thong phat event `lab.order.created` qua Kafka
12. He thong tu dong tao cac Specimen can thu (dua tren cau hinh xet nghiem)
13. He thong gui thong bao den lab (realtime qua WebSocket)
14. He thong lien ket chi phi xet nghiem voi encounter de tinh vien phi

**Luong thay the (Alternative Flows)**:
- **A1 -- Chi dinh tu template**: Bac si chon template chi dinh (VD: "Xet nghiem tieu duong dinh ky") -> he thong tu dong dien danh sach xet nghiem
- **A2 -- Chi dinh lap lai (recurring)**: Bac si dat lich xet nghiem dinh ky (VD: moi 3 thang) -> he thong tao scheduled orders
- **A3 -- Chi dinh tu benh an cu**: Bac si copy chi dinh tu encounter truoc

**Luong loi (Exception Flows)**:
- **E1 -- Xet nghiem trung lap**: He thong canh bao, bac si co the override voi ly do
- **E2 -- Benh nhan co di ung lien quan**: He thong canh bao (VD: di ung chat can quang cho xet nghiem can tiem)
- **E3 -- Xet nghiem khong kha dung**: Xet nghiem tam ngung hoac khong co hoa chat -> thong bao bac si

**Dieu kien sau (Postconditions)**:
- ServiceRequest duoc tao voi status `active`
- Specimen record(s) duoc tao voi status `available` (chua thu mau)
- Chi phi duoc ghi nhan vao encounter billing
- Lab nhan duoc thong bao chi dinh moi
- Audit log ghi nhan hanh dong

**Business Rules**:
- BR-5.01.1: Moi chi dinh phai lien ket voi it nhat 1 chan doan (ICD-10)
- BR-5.01.2: Chi dinh cap cuu phai duoc highlight do va hien thi dau danh sach tai lab
- BR-5.01.3: Canh bao trung lap: cung xet nghiem, cung benh nhan, trong vong 24h (cau hinh duoc)
- BR-5.01.4: Xet nghiem bi tam ngung (inactive) khong duoc phep chi dinh
- BR-5.01.5: Chi bac si hoac dieu duong duoc uy quyen moi co quyen tao chi dinh
- BR-5.01.6: Sau khi chi dinh, khong tu dong bat dau -- phai cho den khi thu mau

**Validation Rules**:
- patient_id: bat buoc, phai ton tai
- encounter_id: bat buoc, encounter phai dang `in-progress`
- test_ids[]: bat buoc, it nhat 1 xet nghiem, moi test_id phai ton tai va active
- priority: bat buoc, enum [`routine`, `urgent`, `stat`]
- icd_codes[]: bat buoc, it nhat 1 ma ICD-10 hop le
- clinical_note: khong bat buoc, max 2000 ky tu

**FHIR Mapping**:
```
ServiceRequest {
  resourceType: "ServiceRequest"
  status: "active"
  intent: "order"
  category: [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/observation-category", code: "laboratory" }] }]
  priority: "routine" | "urgent" | "stat"
  code: { coding: [{ system: "http://loinc.org", code: "<LOINC_CODE>" }] }
  subject: { reference: "Patient/<patient_id>" }
  encounter: { reference: "Encounter/<encounter_id>" }
  requester: { reference: "Practitioner/<doctor_id>" }
  reasonCode: [{ coding: [{ system: "http://hl7.org/fhir/sid/icd-10", code: "<ICD_CODE>" }] }]
  note: [{ text: "<clinical_note>" }]
  authoredOn: "<ISO_DATETIME>"
}
```

---

### F5.02 -- Danh muc xet nghiem

**Mo ta**: Quan ly catalog xet nghiem cua co so y te, bao gom thong tin xet nghiem, gia, loai mau, khoang tham chieu, thoi gian du kien tra ket qua, va mapping voi ma LOINC.

**Actor chinh**: Admin lab / IT Admin
**Actor phu**: Bac si xet nghiem (review)

**Dieu kien truoc**:
- User co quyen `lab:catalog:manage`
- Tenant da duoc khoi tao

**Luong chinh**:
1. Admin truy cap man hinh "Danh muc xet nghiem"
2. He thong hien thi danh sach xet nghiem dang co (phan trang, tim kiem, loc)
3. Admin tao moi / chinh sua xet nghiem voi thong tin:
   - Ten xet nghiem (tieng Viet + tieng Anh)
   - Ma noi bo (unique per tenant)
   - Ma LOINC (mapping quoc te)
   - Nhom xet nghiem (Huyet hoc, Sinh hoa, Vi sinh, Nuoc tieu, Mien dich...)
   - Loai mau benh pham (Mau, Nuoc tieu, Phan, Dich nao tuy...)
   - Loai ong mau (EDTA tim, Heparin xanh la, Serum do...)
   - The tich mau toi thieu (ml)
   - Khoang tham chieu mac dinh (co the override theo tuoi/gioi)
   - Don vi do (mmol/L, g/dL, cells/uL...)
   - Gia dich vu (gia BHYT, gia dich vu)
   - Thoi gian tra ket qua du kien (TAT target)
   - Trang thai: active / inactive / discontinued
   - Ghi chu dac biet (VD: "Nhin an 8-12 gio truoc khi lay mau")
4. Admin co the tao nhom xet nghiem (panel/profile):
   - VD: "Cong thuc mau toan phan" = WBC + RBC + HGB + HCT + PLT + ...
   - VD: "Chuc nang gan" = AST + ALT + GGT + Bilirubin + Albumin + ...
5. He thong validate va luu

**Business Rules**:
- BR-5.02.1: Ma noi bo phai duy nhat trong tenant
- BR-5.02.2: Ma LOINC khong bat buoc nhung khuyen nghi cho lien thong
- BR-5.02.3: Xet nghiem co chi dinh dang xu ly khong duoc xoa, chi duoc set inactive
- BR-5.02.4: Moi xet nghiem phai co it nhat 1 loai mau benh pham
- BR-5.02.5: Gia dich vu phai >= 0, gia BHYT theo danh muc BHXH
- BR-5.02.6: Khi thay doi khoang tham chieu, chi ap dung cho ket qua moi (khong hoi to)
- BR-5.02.7: Panel phai chua it nhat 2 xet nghiem con

**FHIR Mapping**: `ActivityDefinition` + `PlanDefinition` (cho panel)

---

### F5.03 -- Theo doi mau benh pham

**Mo ta**: Tracking toan bo vong doi specimen tu khi duoc tao (theo chi dinh), thu mau, van chuyen, nhan tai lab, xu ly, den khi hoan thanh hoac huy. Dam bao traceability va chain of custody.

**Actor chinh**: Dieu duong (thu mau), Ky thuat vien (nhan mau, xu ly)

**Dieu kien truoc**:
- Chi dinh xet nghiem da duoc tao (ServiceRequest status = `active`)
- Specimen record da duoc tu dong tao boi he thong

**Luong chinh**:
1. Specimen duoc tao tu dong khi bac si chi dinh xet nghiem
2. Specimen status ban dau: `available` (cho thu mau)
3. Dieu duong quet barcode benh nhan -> he thong hien thi danh sach mau can thu
4. Dieu duong thu mau -> cap nhat status: `collected`
   - Ghi nhan: nguoi thu, thoi gian thu, vi tri lay mau, so luong ong
5. Mau duoc van chuyen den lab -> status: `in-transit` (neu co tracking van chuyen)
6. Ky thuat vien nhan mau tai lab -> quet barcode -> status: `received`
   - Kiem tra chat luong mau: du luong, khong dong, khong tan huyet, dung loai ong
7. Neu mau khong dat -> status: `rejected` -> thong bao dieu duong thu lai
8. Mau dat chat luong -> status: `in-process` (dang xu ly)
9. Ket qua hoan thanh -> status: `completed`

**Trang thai Specimen**:
```
available -> collected -> in-transit -> received -> in-process -> completed
                                           |
                                           +-> rejected (-> available: thu lai)
         |
         +-> cancelled (huy chi dinh)
```

**Business Rules**:
- BR-5.03.1: Moi Specimen phai co barcode duy nhat
- BR-5.03.2: Chuyen trang thai phai tuan thu thu tu (khong nhay buoc)
- BR-5.03.3: Specimen bi reject phai co ly do (enum: tan huyet, dong mau, thieu luong, sai loai ong, sai nhan)
- BR-5.03.4: Thoi gian tu thu mau den nhan mau khong duoc vuot qua nguong (cau hinh, mac dinh 2 gio)
- BR-5.03.5: Moi thay doi trang thai phai ghi nhan nguoi thuc hien va thoi gian
- BR-5.03.6: Specimen completed khong the quay lai trang thai truoc

**FHIR Mapping**:
```
Specimen {
  resourceType: "Specimen"
  identifier: [{ system: "urn:tenant:<tenant_id>:specimen", value: "<barcode>" }]
  status: "available" | "unavailable" | "unsatisfactory" | "entered-in-error"
  type: { coding: [{ system: "http://snomed.info/sct", code: "<specimen_type>" }] }
  subject: { reference: "Patient/<patient_id>" }
  request: [{ reference: "ServiceRequest/<order_id>" }]
  collection: {
    collector: { reference: "Practitioner/<nurse_id>" },
    collectedDateTime: "<ISO_DATETIME>",
    bodySite: { coding: [{ system: "http://snomed.info/sct", code: "<body_site>" }] }
  }
  container: [{ type: { text: "<tube_type>" }, specimenQuantity: { value: <ml>, unit: "mL" } }]
}
```

---

### F5.04 -- Dan barcode mau

**Mo ta**: In nhan barcode dan len ong mau benh pham de dinh danh mau, dam bao truy xuat va tranh nham lan.

**Actor chinh**: Dieu duong / Ky thuat vien
**Dieu kien truoc**: Chi dinh xet nghiem da duoc tao

**Luong chinh**:
1. Sau khi chi dinh duoc tao, he thong tu dong sinh barcode cho tung ong mau
2. Dieu duong mo man hinh "In barcode mau" -> quet hoac nhap ma benh nhan
3. He thong hien thi danh sach mau can thu voi thong tin:
   - Barcode (Code 128 hoac QR Code)
   - Ten benh nhan, ma benh nhan, ngay sinh
   - Ten xet nghiem / nhom xet nghiem
   - Loai ong mau (ma mau: tim = EDTA, xanh = Heparin, do = Serum...)
   - Ngay gio chi dinh
4. Dieu duong chon mau can in -> nhan "In barcode"
5. He thong gui lenh in den may in nhan (label printer)
6. Nhan barcode duoc dan len ong mau tuong ung

**Business Rules**:
- BR-5.04.1: Barcode phai duy nhat toan he thong (format: `SP-{tenant_short}-{YYYYMMDD}-{sequence}`)
- BR-5.04.2: Nhan phai hien thi: barcode, ten benh nhan, ngay sinh, loai ong mau, ngay thu
- BR-5.04.3: Ho tro in lai barcode (truong hop nhan hu hong)
- BR-5.04.4: Ma barcode su dung Code 128 (tuong thich may phan tich) hoac QR Code
- BR-5.04.5: Kich thuoc nhan: 25mm x 50mm (cau hinh duoc)
- BR-5.04.6: Barcode phai quet duoc boi may phan tich xet nghiem tu dong

**FHIR Mapping**: `Specimen.identifier` (barcode la identifier cua Specimen)

---

### F5.05 -- Thu mau benh pham

**Mo ta**: Ghi nhan quy trinh lay mau benh pham tu benh nhan. Dam bao dung benh nhan, dung loai mau, dung so luong.

**Actor chinh**: Dieu duong / Ky thuat vien thu mau

**Dieu kien truoc**:
- Chi dinh da duoc tao va mau o trang thai `available`
- Barcode da duoc in

**Luong chinh**:
1. Dieu duong quet barcode mau HOAC quet barcode/QR benh nhan
2. He thong hien thi danh sach mau can thu cua benh nhan
3. He thong hien thi checklist thu mau:
   - Xac nhan danh tinh benh nhan (ten, ngay sinh -- xac nhan bang loi)
   - Kiem tra chi dinh nhin an (neu yeu cau)
   - Loai ong mau va so luong ong can lay
4. Dieu duong thuc hien thu mau
5. Dieu duong xac nhan da thu mau thanh cong:
   - Ghi nhan thoi gian thu mau
   - Ghi nhan vi tri lay mau (canh tay trai, canh tay phai, ...)
   - Ghi nhan kho khan (neu co: ven kho, lay lai lan 2, ...)
6. He thong cap nhat Specimen status -> `collected`
7. He thong phat event `specimen.collected`

**Luong thay the**:
- **A1 -- Thu mau that bai**: Dieu duong ghi nhan that bai va ly do -> hen thu lai
- **A2 -- Benh nhan tu choi**: Ghi nhan ly do -> thong bao bac si chi dinh

**Business Rules**:
- BR-5.05.1: Phai xac nhan danh tinh benh nhan truoc khi thu mau (2 yeu to: ten + ngay sinh hoac ten + ma BN)
- BR-5.05.2: He thong canh bao neu benh nhan chua nhin an du 8 gio (voi XN yeu cau fasting)
- BR-5.05.3: Thoi gian thu mau phai duoc ghi nhan chinh xac (anh huong den tinh on dinh mau)
- BR-5.05.4: 1 dieu duong chi co the thu mau cho 1 benh nhan tai 1 thoi diem (tranh nham)
- BR-5.05.5: Mau cap cuu (stat) phai duoc uu tien thu truoc

---

### F5.06 -- Quan ly quy trinh lab

**Mo ta**: Workflow toan bo quy trinh xet nghiem tu khi chi dinh den khi tra ket qua. He thong quan ly trang thai, phan phoi cong viec, va dam bao thu tu xu ly.

**Actor chinh**: Ky thuat vien, Bac si xet nghiem

**Workflow tong the**:
```
[Bac si chi dinh] -> [In barcode] -> [Thu mau] -> [Van chuyen] -> [Nhan mau tai lab]
    -> [Kiem tra chat luong mau] -> [Xu ly mau (ly tam, chiet...)]
    -> [Chay may / Lam thu cong] -> [Nhap ket qua]
    -> [Xac nhan ket qua (Tech lead)] -> [Duyet ket qua (BS Lab)]
    -> [Tra ket qua] -> [Thong bao BS dieu tri]
```

**Dieu kien truoc**: He thong da duoc cau hinh workflow cho tung loai xet nghiem

**Luong chinh**:
1. Lab Worklist hien thi danh sach chi dinh can xu ly, sap xep theo:
   - Uu tien: Cap cuu > Khan > Thuong
   - Thoi gian chi dinh (FIFO trong cung muc uu tien)
2. Ky thuat vien nhan mau va bat dau xu ly
3. He thong theo doi trang thai tung buoc (xem trang thai o F5.20)
4. Khi tat ca buoc hoan thanh -> ket qua san sang tra

**Business Rules**:
- BR-5.06.1: Moi buoc workflow phai co nguoi thuc hien va timestamp
- BR-5.06.2: Khong duoc bo qua buoc (VD: khong the nhap ket qua neu chua nhan mau)
- BR-5.06.3: Chi dinh cap cuu phai hoan thanh trong vong 1 gio (cau hinh duoc)
- BR-5.06.4: Chi dinh khan phai hoan thanh trong vong 4 gio (cau hinh duoc)
- BR-5.06.5: He thong tu dong escalate neu vuot qua nguong thoi gian

---

### F5.07 -- Nhap ket qua

**Mo ta**: Ky thuat vien nhap ket qua xet nghiem vao he thong. Ho tro nhap thu cong va tu dong (tu may phan tich).

**Actor chinh**: Ky thuat vien xet nghiem

**Dieu kien truoc**:
- Specimen da o trang thai `received` hoac `in-process`
- Chi dinh o trang thai `active`

**Luong chinh**:
1. Ky thuat vien mo man hinh "Nhap ket qua" hoac tu Lab Worklist
2. Ky thuat vien quet barcode mau hoac chon chi dinh tu danh sach
3. He thong hien thi form nhap ket qua voi:
   - Thong tin benh nhan, chi dinh
   - Danh sach chi so can nhap (theo cau hinh xet nghiem)
   - Khoang tham chieu tuong ung (theo tuoi, gioi benh nhan)
   - Don vi do
4. Ky thuat vien nhap gia tri cho tung chi so
5. He thong tu dong:
   - So sanh voi khoang tham chieu -> danh dau H (High), L (Low), C (Critical)
   - Kiem tra delta check: so sanh voi ket qua lan truoc cua benh nhan
   - Validate dinh dang (so, text, co cau truc)
6. Ky thuat vien luu ket qua -> Observation status = `preliminary`
7. He thong phat event `lab.result.entered`

**Luong thay the**:
- **A1 -- Ket qua tu dong tu may**: May phan tich gui ket qua qua interface -> he thong tu dong dien vao form -> KTV review va xac nhan
- **A2 -- Ket qua dinh tinh**: Nhap ket qua dang text (VD: "Am tinh", "Duong tinh", "Khong phat hien")
- **A3 -- Ket qua co hinh anh**: Dinh kem hinh anh (VD: xet nghiem nuoc tieu co hinh vi the)

**Business Rules**:
- BR-5.07.1: Gia tri so phai nam trong khoang hop ly (VD: Glucose 0-999 mg/dL) -- validation range rong hon reference range
- BR-5.07.2: Delta check: canh bao neu ket qua chenh lech > X% so voi lan truoc (cau hinh theo xet nghiem)
- BR-5.07.3: Ket qua nhap thu cong phai duoc xac nhan (F5.08) truoc khi duyet (F5.09)
- BR-5.07.4: Ket qua tu may phan tich van can KTV review truoc khi xac nhan
- BR-5.07.5: He thong ghi nhan nguon ket qua: `manual` hoac `instrument:<device_id>`
- BR-5.07.6: Cho phep nhap ket qua nhieu lan (re-run) -- chi ket qua cuoi cung duoc su dung

**FHIR Mapping**:
```
Observation {
  resourceType: "Observation"
  status: "preliminary"
  category: [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/observation-category", code: "laboratory" }] }]
  code: { coding: [{ system: "http://loinc.org", code: "<LOINC_CODE>", display: "<test_name>" }] }
  subject: { reference: "Patient/<patient_id>" }
  encounter: { reference: "Encounter/<encounter_id>" }
  effectiveDateTime: "<specimen_collection_time>"
  issued: "<result_entry_time>"
  performer: [{ reference: "Practitioner/<tech_id>" }]
  valueQuantity: { value: <result_value>, unit: "<unit>", system: "http://unitsofmeasure.org", code: "<ucum_code>" }
  referenceRange: [{
    low: { value: <low>, unit: "<unit>" },
    high: { value: <high>, unit: "<unit>" },
    appliesTo: [{ text: "<age_gender_condition>" }]
  }]
  interpretation: [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", code: "H|L|N|HH|LL" }] }]
}
```

---

### F5.08 -- Xac nhan ket qua

**Mo ta**: Ky thuat vien cap cao (senior tech) review va xac nhan ket qua do KTV nhap, dam bao do chinh xac truoc khi chuyen cho bac si duyet.

**Actor chinh**: Ky thuat vien cap cao / Truong nhom ky thuat

**Dieu kien truoc**:
- Ket qua da duoc nhap (Observation status = `preliminary`)
- Nguoi xac nhan khac nguoi nhap ket qua (4-eyes principle)

**Luong chinh**:
1. KTV cap cao mo danh sach ket qua cho xac nhan
2. He thong hien thi ket qua kem: khoang tham chieu, flag bat thuong, delta check
3. KTV cap cao review tung chi so:
   - Kiem tra tinh hop ly cua ket qua
   - Kiem tra tuong quan giua cac chi so (VD: WBC cao + Neutrophil cao = hop ly)
   - Kiem tra QC data (neu co)
4. Neu ket qua dat -> "Xac nhan" -> Observation status = `registered` (da xac nhan, cho duyet)
5. Neu ket qua nghi ngo -> "Yeu cau chay lai" -> thong bao KTV chay lai mau

**Business Rules**:
- BR-5.08.1: Nguoi xac nhan phai khac nguoi nhap ket qua (truong hop lab nho < 3 KTV: co the cau hinh cho phep self-verify)
- BR-5.08.2: Ket qua bat thuong (H/L) phai duoc review ky truoc khi xac nhan
- BR-5.08.3: Ket qua critical (HH/LL) phai duoc xac nhan trong vong 15 phut
- BR-5.08.4: Ly do yeu cau chay lai phai duoc ghi nhan
- BR-5.08.5: He thong ghi nhan thoi gian xac nhan va nguoi xac nhan

---

### F5.09 -- Duyet ket qua

**Mo ta**: Bac si xet nghiem (pathologist) phe duyet ket qua cuoi cung truoc khi tra ve cho bac si dieu tri. Day la buoc cuoi cung trong quy trinh kiem soat chat luong.

**Actor chinh**: Bac si xet nghiem

**Dieu kien truoc**:
- Ket qua da duoc xac nhan boi KTV cap cao (F5.08)

**Luong chinh**:
1. Bac si lab mo danh sach ket qua cho duyet
2. He thong hien thi ket qua day du kem nhan xet cua KTV
3. Bac si lab review:
   - Kiem tra tong the ket qua
   - Co the them nhan xet chuyen mon (VD: "De nghi lam lai sau 2 tuan")
   - Co the them chan doan huong den (VD: "Phu hop voi thieu mau thieu sat")
4. Bac si lab phe duyet -> Observation status = `final`, DiagnosticReport status = `final`
5. He thong phat event `lab.result.approved`
6. He thong tu dong gui ket qua cho bac si dieu tri (thong bao + hien thi trong benh an)
7. Neu co gia tri critical -> kich hoat canh bao F5.16

**Luong thay the**:
- **A1 -- Tu choi duyet**: Bac si lab yeu cau chay lai -> quay ve F5.07
- **A2 -- Duyet mot phan**: Duyet cac chi so dat, yeu cau chay lai chi so nghi ngo
- **A3 -- Auto-verify**: Cau hinh tu dong duyet cho ket qua binh thuong cua xet nghiem thuong quy (phai duoc bac si lab cau hinh truoc)

**Business Rules**:
- BR-5.09.1: Chi bac si xet nghiem (role `lab_doctor`) moi co quyen duyet
- BR-5.09.2: Ket qua da duyet (status `final`) khong the sua -- phai tao amended result
- BR-5.09.3: Auto-verify chi ap dung khi: tat ca chi so trong khoang binh thuong, QC dat, va khong co delta check flag
- BR-5.09.4: Ket qua critical khong duoc auto-verify
- BR-5.09.5: Thoi gian tu nhap ket qua den duyet khong qua 2 gio (thuong), 30 phut (khan), 15 phut (cap cuu)

**FHIR Mapping**:
```
DiagnosticReport {
  resourceType: "DiagnosticReport"
  status: "final"
  category: [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/v2-0074", code: "LAB" }] }]
  code: { coding: [{ system: "http://loinc.org", code: "<panel_code>" }] }
  subject: { reference: "Patient/<patient_id>" }
  encounter: { reference: "Encounter/<encounter_id>" }
  effectiveDateTime: "<specimen_collection_time>"
  issued: "<approval_time>"
  performer: [{ reference: "Practitioner/<lab_doctor_id>" }]
  resultsInterpreter: [{ reference: "Practitioner/<lab_doctor_id>" }]
  specimen: [{ reference: "Specimen/<specimen_id>" }]
  result: [{ reference: "Observation/<obs_id>" }]
  conclusion: "<doctor_comment>"
  basedOn: [{ reference: "ServiceRequest/<order_id>" }]
}
```

---

### F5.10 -- Canh bao ket qua bat thuong

**Mo ta**: He thong tu dong phat hien va canh bao khi ket qua xet nghiem nam ngoai khoang tham chieu binh thuong.

**Actor chinh**: He thong (tu dong)
**Nguoi nhan canh bao**: Ky thuat vien, Bac si lab, Bac si dieu tri

**Luong chinh**:
1. Khi ket qua duoc nhap (F5.07), he thong tu dong so sanh voi khoang tham chieu
2. Phan loai muc do bat thuong:
   - **Low (L)**: Duoi khoang binh thuong
   - **High (H)**: Tren khoang binh thuong
   - **Critical Low (LL)**: Duoi nguong nguy hiem -> chuyen sang F5.16
   - **Critical High (HH)**: Tren nguong nguy hiem -> chuyen sang F5.16
3. Ket qua bat thuong (H/L) duoc danh dau bang mau (do cho HH/LL, cam cho H/L)
4. Thong bao den nguoi lien quan theo muc do

**Business Rules**:
- BR-5.10.1: Khoang tham chieu phai duoc cau hinh theo: tuoi, gioi tinh, tinh trang (VD: mang thai)
- BR-5.10.2: Flag bat thuong phai hien thi ro rang tren moi man hinh co ket qua
- BR-5.10.3: Ket qua critical (HH/LL) phai co quy trinh canh bao rieng (F5.16)
- BR-5.10.4: He thong luu lai lich su canh bao va trang thai xu ly

---

### F5.14 -- Quan ly khoang tham chieu

**Mo ta**: Cau hinh reference range cho tung xet nghiem, ho tro phan chia theo tuoi, gioi tinh, va dieu kien dac biet.

**Actor chinh**: Bac si xet nghiem / Admin lab

**Dieu kien truoc**: Xet nghiem da duoc tao trong danh muc (F5.02)

**Luong chinh**:
1. Admin mo "Cau hinh khoang tham chieu" cho 1 xet nghiem
2. He thong hien thi danh sach khoang tham chieu hien tai
3. Admin tao / sua khoang tham chieu:
   - Gioi tinh: Nam / Nu / Tat ca
   - Nhom tuoi: Tu <age_from> den <age_to> (don vi: ngay/thang/nam)
   - Dieu kien dac biet: Mang thai, Nhin an, ...
   - Gia tri thap (low normal)
   - Gia tri cao (high normal)
   - Gia tri critical thap (critical low)
   - Gia tri critical cao (critical high)
   - Don vi do
   - Nguon tham chieu (VD: nha san xuat, huong dan BYT)
4. He thong validate khong trung lap dieu kien
5. Luu va ap dung cho cac ket qua moi

**Business Rules**:
- BR-5.14.1: Moi xet nghiem phai co it nhat 1 khoang tham chieu mac dinh
- BR-5.14.2: Khoang tham chieu theo tuoi/gioi uu tien hon mac dinh
- BR-5.14.3: Critical range phai rong hon hoac bang normal range (VD: Glucose normal 70-110, critical <40 hoac >500)
- BR-5.14.4: Thay doi khoang tham chieu khong anh huong ket qua da duyet (final)
- BR-5.14.5: Phai ghi nhan nguon tham chieu (evidence-based)
- BR-5.14.6: Ho tro don vi do khac nhau (he thong tu dong convert neu can)

---

### F5.16 -- Canh bao gia tri nguy hiem (Critical Value Alert)

**Mo ta**: Thong bao khan cap khi ket qua xet nghiem dat nguong nguy hiem (panic value), yeu cau bac si dieu tri phan hoi trong thoi gian quy dinh. Day la tinh nang AN TOAN BENH NHAN muc cao nhat.

**Actor chinh**: He thong (tu dong)
**Nguoi nhan**: Bac si dieu tri (bat buoc), Bac si lab, Dieu duong

**Dieu kien truoc**: Ket qua duoc nhap va nam trong khoang critical (HH hoac LL)

**Luong chinh**:
1. He thong phat hien gia tri critical khi nhap ket qua
2. He thong ngay lap tuc:
   a. Hien thi canh bao DO TREN man hinh KTV
   b. Gui thong bao push den bac si dieu tri
   c. Gui SMS/goi dien tu dong den bac si dieu tri (cau hinh)
   d. Hien thi canh bao tren man hinh kham benh cua bac si
   e. Gui email canh bao
3. Bac si dieu tri phai xac nhan da nhan duoc canh bao:
   - Nhan "Da nhan" tren he thong
   - HOAC he thong ghi nhan cuoc goi da ket noi
4. Neu bac si khong xac nhan trong 15 phut -> escalate:
   - Gui lai thong bao
   - Thong bao truong khoa
   - Thong bao bac si truc
5. He thong ghi nhan toan bo quy trinh canh bao va phan hoi

**Business Rules**:
- BR-5.16.1: Critical value KHONG DUOC tu dong duyet -- bat buoc co bac si lab xem xet
- BR-5.16.2: Bac si dieu tri PHAI xac nhan trong 15 phut (cau hinh duoc, mac dinh 15 phut)
- BR-5.16.3: Neu khong xac nhan -> escalation tu dong (3 cap: bac si -> truong khoa -> giam doc chuyen mon)
- BR-5.16.4: Toan bo quy trinh canh bao phai duoc luu audit trail (thoi gian phat hien, thoi gian thong bao, thoi gian xac nhan)
- BR-5.16.5: Danh sach critical value phai duoc hoi dong chuyen mon phe duyet
- BR-5.16.6: Thong bao phai bao gom: ten benh nhan, xet nghiem, ket qua, khoang tham chieu, vi tri benh nhan
- BR-5.16.7: Khong cho phep dismiss canh bao ma khong xac nhan

**Vi du Critical Values**:

| Xet nghiem | Don vi | Critical Low | Critical High |
|---|---|---|---|
| Glucose | mg/dL | < 40 | > 500 |
| Potassium (K+) | mEq/L | < 2.5 | > 6.5 |
| Sodium (Na+) | mEq/L | < 120 | > 160 |
| Hemoglobin | g/dL | < 5.0 | > 20.0 |
| Platelet | x10^3/uL | < 20 | > 1000 |
| WBC | x10^3/uL | < 1.0 | > 50.0 |
| Calcium | mg/dL | < 6.0 | > 14.0 |
| Troponin I | ng/mL | - | > 0.4 |

---

### F5.18 -- Uu tien xet nghiem

**Mo ta**: Phan loai cap do uu tien cho chi dinh xet nghiem de dam bao xu ly dung thu tu, dac biet cho truong hop cap cuu.

**Actor chinh**: Bac si (khi chi dinh), Ky thuat vien (khi xu ly)

**Muc uu tien**:

| Muc | Ten | Mau hien thi | TAT target | Mo ta |
|---|---|---|---|---|
| STAT | Cap cuu | Do | <= 1 gio | Xet nghiem cap cuu, can ket qua ngay |
| URGENT | Khan | Cam | <= 4 gio | Xet nghiem can uu tien |
| ROUTINE | Thuong | Xanh | <= 24 gio | Xet nghiem thuong quy |

**Business Rules**:
- BR-5.18.1: Chi dinh STAT phai duoc hien thi dau danh sach worklist tai lab
- BR-5.18.2: Chi dinh STAT phai co thong bao dac biet (am thanh, popup) tai lab
- BR-5.18.3: Chi bac si hoac dieu duong cap cuu moi co quyen dat muc STAT
- BR-5.18.4: Vuot TAT target phai co canh bao den truong lab
- BR-5.18.5: Lab co the nang cap uu tien (VD: ROUTINE -> URGENT) khi phat hien ket qua bat thuong ban dau

---

### F5.20 -- Theo doi trang thai chi dinh

**Mo ta**: Hien thi trang thai realtime cua chi dinh xet nghiem cho bac si dieu tri va benh nhan theo doi.

**Trang thai chi dinh (ServiceRequest)**:
```
draft -> active -> on-hold -> completed -> cancelled
                                             |
                                             +-> entered-in-error
```

**Mapping trang thai chi tiet**:

| Trang thai ServiceRequest | Trang thai noi bo | Mo ta | Ai thay doi |
|---|---|---|---|
| draft | DRAFT | Chi dinh nhap | Bac si |
| active | ORDERED | Da chi dinh, cho thu mau | Bac si |
| active | SPECIMEN_COLLECTED | Da thu mau | Dieu duong |
| active | SPECIMEN_RECEIVED | Lab da nhan mau | KTV |
| active | SPECIMEN_REJECTED | Mau bi tu choi | KTV |
| active | IN_PROCESS | Dang xu ly | KTV |
| active | RESULT_ENTERED | Da nhap ket qua | KTV |
| active | RESULT_VERIFIED | Da xac nhan ket qua | KTV cap cao |
| completed | RESULT_APPROVED | Da duyet, tra ket qua | BS lab |
| cancelled | CANCELLED | Da huy | Bac si |
| entered-in-error | ERROR | Nhap sai | Admin |

**Business Rules**:
- BR-5.20.1: Bac si dieu tri co the xem trang thai realtime tu man hinh kham benh
- BR-5.20.2: Benh nhan co the xem trang thai qua Patient Portal (don gian hoa: Dang cho / Dang xu ly / Co ket qua)
- BR-5.20.3: Moi thay doi trang thai phat event Kafka de cap nhat realtime qua WebSocket
- BR-5.20.4: Trang thai chi di tien, khong lui (tru truong hop reject -> thu lai)

---

### F5.21 -- Tich hop thanh toan lab

**Mo ta**: Tu dong lien ket chi phi xet nghiem voi he thong thanh toan (Module 7 Billing) khi chi dinh duoc tao.

**Actor chinh**: He thong (tu dong)
**Actor phu**: Ke toan (xem, dieu chinh)

**Luong chinh**:
1. Khi chi dinh duoc tao (F5.01), he thong tra cuu gia dich vu tu danh muc
2. He thong xac dinh loai thanh toan:
   - Benh nhan BHYT: ap dung gia BHYT + kiem tra danh muc BHYT
   - Benh nhan dich vu: ap dung gia dich vu
   - Benh nhan bao hiem tu nhan: ap dung gia bao hiem
3. He thong tao billing item lien ket voi encounter
4. Khi chi dinh bi huy (F5.29), he thong tu dong huy billing item tuong ung
5. Khi xet nghiem bi add-on (them xet nghiem tu mau da thu), tao them billing item

**Business Rules**:
- BR-5.21.1: Chi phi phai duoc ghi nhan ngay khi chi dinh (khong doi den khi co ket qua)
- BR-5.21.2: Huy chi dinh truoc khi thu mau -> hoan phi 100%
- BR-5.21.3: Huy chi dinh sau khi thu mau -> hoan phi theo chinh sach (cau hinh: 0% hoac 50%)
- BR-5.21.4: Gia BHYT phai theo danh muc do BHXH ban hanh (cap nhat dinh ky)
- BR-5.21.5: Chi phi phai bao gom: phi xet nghiem + phi lay mau (neu tinh rieng)
- BR-5.21.6: Xet nghiem panel: co the tinh gia panel (re hon) hoac gia tung mon (dat hon)

---

### F5.22 -- Chia se ket qua

**Mo ta**: Gui ket qua xet nghiem da duyet cho bac si dieu tri va benh nhan qua nhieu kenh.

**Actor chinh**: He thong (tu dong sau duyet) / Bac si lab (thu cong)

**Luong chinh**:
1. Sau khi ket qua duoc duyet (F5.09), he thong tu dong:
   a. Hien thi ket qua trong benh an dien tu cua benh nhan (Module 3)
   b. Gui thong bao push cho bac si dieu tri
   c. Gui thong bao cho benh nhan qua Patient Portal / App (Module 12) -- neu benh nhan da dang ky
2. Bac si dieu tri xem ket qua tu man hinh kham benh -> tab "Ket qua xet nghiem"
3. Benh nhan xem ket qua tu Patient Portal hoac nhan ban in

**Business Rules**:
- BR-5.22.1: Chi chia se ket qua da duyet (status = `final`)
- BR-5.22.2: Ket qua critical phai co canh bao kem theo khi chia se
- BR-5.22.3: Benh nhan chi xem duoc ket qua cua chinh minh (hoac nguoi duoc uy quyen)
- BR-5.22.4: Chia se ket qua phai tuan thu quy dinh bao mat du lieu (ND 13/2023)
- BR-5.22.5: Ghi nhan audit trail moi lan truy cap ket qua

---

### F5.23 -- Tao bao cao xet nghiem

**Mo ta**: Tao va in phieu ket qua xet nghiem theo mau quy dinh, bao gom thong tin benh nhan, ket qua, khoang tham chieu, va nhan xet cua bac si.

**Actor chinh**: Ky thuat vien / Bac si lab / Dieu duong (in phieu)

**Luong chinh**:
1. Nguoi dung chon chi dinh da co ket qua (status = `final`)
2. He thong tao phieu ket qua voi:
   - Header: Logo, ten co so y te, dia chi, so dien thoai
   - Thong tin benh nhan: Ho ten, ngay sinh, gioi tinh, ma BN
   - Thong tin chi dinh: Bac si chi dinh, ngay chi dinh, chan doan
   - Bang ket qua: Ten xet nghiem | Ket qua | Don vi | Khoang tham chieu | Flag
   - Nhan xet cua bac si lab (neu co)
   - Chu ky so: KTV thuc hien, Bac si duyet
   - Ngay gio in, ma barcode phieu
3. Ho tro xuat: PDF, in truc tiep
4. Ho tro mau phieu cau hinh theo tenant

**Business Rules**:
- BR-5.23.1: Phieu ket qua phai co chu ky so cua bac si duyet (theo TT 46/2018)
- BR-5.23.2: Ket qua bat thuong phai duoc in dam hoac danh dau ro rang
- BR-5.23.3: Moi phieu phai co ma dinh danh duy nhat (barcode/QR) de truy xuat
- BR-5.23.4: Phieu phai ghi ro phuong phap xet nghiem (neu can)
- BR-5.23.5: Luu ban dien tu cua phieu trong he thong (10 nam theo quy dinh)

---

### F5.25 -- Nhat ky kiem soat lab

**Mo ta**: Ghi nhan moi thao tac trong module lab de dam bao truy xuat va tuan thu quy dinh.

**Actor chinh**: He thong (tu dong ghi nhan)
**Nguoi xem**: Admin lab, Bac si xet nghiem, IT Admin

**Cac hanh dong ghi nhan**:

| Hanh dong | Du lieu ghi nhan |
|---|---|
| Tao chi dinh | order_id, patient_id, tests, requester, timestamp |
| Sua chi dinh | order_id, old_values, new_values, editor, timestamp, reason |
| Huy chi dinh | order_id, canceller, timestamp, reason |
| Thu mau | specimen_id, collector, patient_id, timestamp |
| Nhan mau | specimen_id, receiver, timestamp, quality_check |
| Tu choi mau | specimen_id, rejector, timestamp, reason |
| Nhap ket qua | observation_id, values, tech_id, timestamp, source |
| Sua ket qua | observation_id, old_values, new_values, editor, timestamp, reason |
| Xac nhan ket qua | observation_id, verifier, timestamp |
| Duyet ket qua | report_id, approver, timestamp |
| Xem ket qua | report_id, viewer, timestamp |
| In phieu | report_id, printer, timestamp |

**Business Rules**:
- BR-5.25.1: Audit log la IMMUTABLE -- khong the sua hoac xoa
- BR-5.25.2: Moi record phai co: user_id, action, timestamp, ip_address, tenant_id
- BR-5.25.3: Log phai luu tru toi thieu 10 nam (theo TT 46/2018)
- BR-5.25.4: Ho tro tim kiem va loc theo: thoi gian, nguoi dung, benh nhan, hanh dong
- BR-5.25.5: Audit log phai hash-chained de chong gia mao

---

### F5.29 -- Huy chi dinh

**Mo ta**: Huy bo chi dinh xet nghiem da tao khi khong con can thiet.

**Actor chinh**: Bac si dieu tri (nguoi chi dinh)
**Actor phu**: Admin lab (truong hop dac biet)

**Dieu kien truoc**: Chi dinh dang o trang thai cho phep huy

**Luong chinh**:
1. Bac si mo chi dinh can huy
2. He thong kiem tra trang thai hien tai
3. Bac si nhap ly do huy (bat buoc)
4. He thong xu ly huy theo trang thai:

| Trang thai hien tai | Cho phep huy? | Xu ly |
|---|---|---|
| ORDERED (chua thu mau) | Co | Huy chi dinh + huy billing 100% |
| SPECIMEN_COLLECTED | Co (can xac nhan) | Huy chi dinh + huy mau + hoan phi theo chinh sach |
| SPECIMEN_RECEIVED | Can duyet lab | Gui yeu cau huy den lab -> lab duyet -> huy |
| IN_PROCESS | Khong khuyen nghi | Canh bao: mau dang xu ly, co the mat phi |
| RESULT_ENTERED tro di | Khong | Khong the huy -- chi co the ghi nhan "khong su dung ket qua" |

5. ServiceRequest status -> `cancelled`
6. He thong phat event `lab.order.cancelled`
7. He thong cap nhat billing tuong ung

**Business Rules**:
- BR-5.29.1: Ly do huy la bat buoc
- BR-5.29.2: Chi nguoi chi dinh hoac bac si cap cao hon moi co quyen huy
- BR-5.29.3: Khong the huy chi dinh da co ket qua duyet (final)
- BR-5.29.4: Huy chi dinh phai ghi nhan audit trail
- BR-5.29.5: Mau da thu cua chi dinh bi huy phai duoc xu ly (huy mau)

---

### F5.30 -- Sua chi dinh

**Mo ta**: Chinh sua chi dinh xet nghiem da tao (them/bot xet nghiem, doi uu tien, sua ghi chu).

**Actor chinh**: Bac si dieu tri

**Dieu kien truoc**: Chi dinh chua bat dau xu ly tai lab

**Luong chinh**:
1. Bac si mo chi dinh can sua
2. He thong kiem tra trang thai: chi cho sua khi trang thai <= ORDERED
3. Bac si co the:
   - Them xet nghiem vao chi dinh
   - Bot xet nghiem (neu chua thu mau cho xet nghiem do)
   - Doi muc uu tien
   - Sua ghi chu lam sang
   - Sua chan doan lien quan
4. He thong luu phien ban moi, giu phien ban cu trong lich su
5. He thong cap nhat billing tuong ung (them/bot phi)
6. He thong thong bao lab ve thay doi

**Business Rules**:
- BR-5.30.1: Chi cho sua chi dinh khi chua thu mau (trang thai <= ORDERED)
- BR-5.30.2: Sau khi thu mau, muon thay doi phai huy chi dinh cu va tao chi dinh moi
- BR-5.30.3: Moi thay doi phai ghi nhan version va ly do thay doi
- BR-5.30.4: Them xet nghiem -> them billing, bot xet nghiem -> giam billing
- BR-5.30.5: Thay doi uu tien phai thong bao lab ngay lap tuc

---

### F5.11 -- Dinh kem ket qua (Post-MVP)

**Mo ta**: Gan file PDF, hinh anh, hoac tai lieu khac vao ket qua xet nghiem.

**Business Rules**:
- Ho tro dinh dang: PDF, JPG, PNG, DICOM
- Kich thuoc toi da: 20MB/file
- Luu tru tren object storage (S3-compatible), chi luu reference trong DB
- Dinh kem phai gan voi Observation hoac DiagnosticReport cu the
- Virus scan truoc khi luu

---

### F5.12 -- Tich hop thiet bi (Post-MVP)

**Mo ta**: Ket noi truc tiep voi may phan tich xet nghiem de nhan ket qua tu dong.

**Giao thuc ho tro**: ASTM/LIS2-A2, HL7 v2.5.1 (ORM/OUL/ORU messages), Serial/TCP/IP
**Luong**: EMR gui order -> Middleware -> Analyzer -> Middleware -> EMR nhan ket qua
**Middleware**: Ho tro MIRTH Connect hoac tuong duong

---

### F5.13 -- Tich hop LIS (Post-MVP)

**Mo ta**: Lien thong voi he thong Laboratory Information System ben ngoai qua HL7 v2 hoac FHIR.

**Giao thuc**: HL7 v2.5.1 (ORM^O01, ORU^R01), FHIR R4 (ServiceRequest, Observation, DiagnosticReport)
**Messages**:
- EMR -> LIS: ORM^O01 (Order) hoac FHIR ServiceRequest
- LIS -> EMR: ORU^R01 (Result) hoac FHIR Observation + DiagnosticReport

---

### F5.15 -- Bieu do xu huong (Post-MVP)

**Mo ta**: Hien thi trend chart theo doi chi so xet nghiem cua benh nhan theo thoi gian.

**Business Rules**:
- Hien thi toi thieu 3 ket qua tro len moi ve bieu do
- Khoang tham chieu hien thi bang vung mau (shaded area)
- Ho tro zoom timeline, chon khoang thoi gian
- Click vao diem du lieu -> xem chi tiet ket qua
- Ho tro so sanh nhieu chi so tren cung bieu do

---

### F5.17 -- Theo doi thoi gian xu ly (Post-MVP)

**Mo ta**: Do luong Turnaround Time (TAT) cho moi xet nghiem tu khi chi dinh den khi tra ket qua.

**Cac moc thoi gian**:
- T1: Thoi gian chi dinh (order time)
- T2: Thoi gian thu mau (collection time)
- T3: Thoi gian nhan mau tai lab (receipt time)
- T4: Thoi gian nhap ket qua (result entry time)
- T5: Thoi gian duyet ket qua (approval time)
- TAT = T5 - T1 (tong the) hoac T5 - T2 (lab TAT)

---

### F5.19 -- Xu ly theo lo (Post-MVP)

**Mo ta**: Xu ly nhieu mau cung luc theo batch tren may phan tich.

**Business Rules**:
- 1 batch gom nhieu mau chay cung loai xet nghiem tren cung may
- Ket qua batch duoc import dong loat
- QC sample phai chay dau va cuoi moi batch

---

### F5.24 -- Kiem soat chat luong (Post-MVP)

**Mo ta**: Quan ly QC noi kiem (Internal QC) va ngoai kiem (External QA).

**Noi kiem (IQC)**:
- Chay mau QC (known value) hang ngay truoc khi chay mau benh nhan
- Ve bieu do Levey-Jennings
- Ap dung quy tac Westgard (1-2s, 1-3s, 2-2s, R-4s, 4-1s, 10x)
- Canh bao khi vi pham quy tac -> lab phai xu ly truoc khi tiep tuc

**Ngoai kiem (EQA)**:
- Nhan mau ngoai kiem tu to chuc (VD: RANDOX, Bio-Rad)
- Nhap ket qua va so sanh voi gia tri dich
- Theo doi SDI (Standard Deviation Index)

---

### F5.26 -- Xuat ket qua (Post-MVP)

**Mo ta**: Export ket qua xet nghiem ra cac dinh dang khac nhau.

**Dinh dang**: PDF (phieu ket qua), CSV (du lieu tho), FHIR Bundle (lien thong), HL7 ORU (legacy)

---

### F5.27 -- Dashboard phan tich lab (Post-MVP)

**Mo ta**: Dashboard tong hop thong ke hoat dong lab.

**Chi so chinh**:
- Tong so chi dinh / ngay, tuan, thang
- Phan bo theo loai xet nghiem
- Ty le ket qua bat thuong / critical
- TAT trung binh theo loai xet nghiem
- Ty le mau bi reject
- So luong xet nghiem theo bac si chi dinh
- Ti le QC pass/fail

---

### F5.28 -- Bao cao nang suat (Post-MVP)

**Mo ta**: Bao cao hieu suat lam viec cua ky thuat vien va may moc.

**Chi so**:
- So luong ket qua nhap / KTV / ngay
- Thoi gian trung binh xu ly / KTV
- Ty le sai sot can chay lai
- Cong suat su dung may (so mau chay / cong suat toi da)
- Thoi gian chet cua may (downtime)

---

## 3. Data Model

### 3.1 Entity Relationship Diagram (Mo ta)

```
[Patient] 1---* [Encounter] 1---* [ServiceRequest (Lab Order)]
                                       |
                                       | 1---* [Specimen]
                                       | 1---* [Observation (Result)]
                                       | 1---1 [DiagnosticReport]
                                       | 1---1 [BillingItem]

[TestCatalog] 1---* [ServiceRequest]
[TestCatalog] 1---* [ReferenceRange]
[TestCatalog] *---* [TestPanel]

[Practitioner] ---< [ServiceRequest] (requester)
[Practitioner] ---< [Specimen] (collector)
[Practitioner] ---< [Observation] (performer)
[Practitioner] ---< [DiagnosticReport] (approver)
```

### 3.2 Database Tables

#### lab_test_catalog
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | ID xet nghiem |
| tenant_id | UUID | FK, NOT NULL | Tenant |
| code | VARCHAR(50) | UNIQUE per tenant | Ma noi bo |
| loinc_code | VARCHAR(20) | INDEX | Ma LOINC |
| name_vi | VARCHAR(255) | NOT NULL | Ten tieng Viet |
| name_en | VARCHAR(255) | | Ten tieng Anh |
| category | ENUM | NOT NULL | Nhom: HEMATOLOGY, BIOCHEMISTRY, MICROBIOLOGY, URINALYSIS, IMMUNOLOGY, COAGULATION |
| specimen_type | VARCHAR(100) | NOT NULL | Loai mau (SNOMED CT code) |
| tube_type | VARCHAR(50) | | Loai ong mau |
| min_volume_ml | DECIMAL(5,2) | | The tich mau toi thieu |
| unit | VARCHAR(50) | NOT NULL | Don vi do |
| result_type | ENUM | NOT NULL | QUANTITATIVE, QUALITATIVE, SEMI_QUANTITATIVE, TEXT |
| price_service | DECIMAL(12,2) | NOT NULL | Gia dich vu |
| price_insurance | DECIMAL(12,2) | | Gia BHYT |
| insurance_code | VARCHAR(50) | | Ma BHYT |
| tat_target_minutes | INTEGER | | TAT muc tieu (phut) |
| fasting_required | BOOLEAN | DEFAULT false | Yeu cau nhin an |
| special_instructions | TEXT | | Huong dan dac biet |
| method | VARCHAR(255) | | Phuong phap xet nghiem |
| status | ENUM | NOT NULL | ACTIVE, INACTIVE, DISCONTINUED |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |
| created_by | UUID | FK | |

#### lab_test_panel
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| tenant_id | UUID | FK, NOT NULL | |
| code | VARCHAR(50) | UNIQUE per tenant | Ma panel |
| name_vi | VARCHAR(255) | NOT NULL | Ten panel |
| name_en | VARCHAR(255) | | |
| price_service | DECIMAL(12,2) | | Gia panel (neu khac tong cac mon) |
| price_insurance | DECIMAL(12,2) | | |
| status | ENUM | NOT NULL | ACTIVE, INACTIVE |
| created_at | TIMESTAMPTZ | NOT NULL | |

#### lab_test_panel_item
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| panel_id | UUID | FK, NOT NULL | |
| test_id | UUID | FK, NOT NULL | |
| sort_order | INTEGER | | Thu tu hien thi |
| PK | (panel_id, test_id) | | |

#### lab_reference_range
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| test_id | UUID | FK, NOT NULL | Xet nghiem |
| gender | ENUM | | MALE, FEMALE, ALL |
| age_from | INTEGER | | Tuoi tu (don vi theo age_unit) |
| age_to | INTEGER | | Tuoi den |
| age_unit | ENUM | | DAYS, MONTHS, YEARS |
| condition | VARCHAR(100) | | Dieu kien dac biet (VD: PREGNANT) |
| low_normal | DECIMAL(12,4) | | Gioi han duoi binh thuong |
| high_normal | DECIMAL(12,4) | | Gioi han tren binh thuong |
| critical_low | DECIMAL(12,4) | | Nguong nguy hiem thap |
| critical_high | DECIMAL(12,4) | | Nguong nguy hiem cao |
| unit | VARCHAR(50) | NOT NULL | Don vi |
| source | VARCHAR(255) | | Nguon tham chieu |
| effective_from | DATE | | Ngay bat dau ap dung |
| created_at | TIMESTAMPTZ | NOT NULL | |

#### lab_order (ServiceRequest)
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| tenant_id | UUID | FK, NOT NULL, INDEX | |
| order_number | VARCHAR(50) | UNIQUE per tenant | Ma chi dinh |
| patient_id | UUID | FK, NOT NULL, INDEX | |
| encounter_id | UUID | FK, NOT NULL | |
| requester_id | UUID | FK, NOT NULL | Bac si chi dinh |
| priority | ENUM | NOT NULL | ROUTINE, URGENT, STAT |
| status | ENUM | NOT NULL, INDEX | DRAFT, ORDERED, IN_PROCESS, COMPLETED, CANCELLED, ERROR |
| internal_status | VARCHAR(50) | NOT NULL | Trang thai noi bo chi tiet |
| clinical_note | TEXT | | Ghi chu lam sang |
| icd_codes | JSONB | NOT NULL | Mang ma ICD-10 |
| ordered_at | TIMESTAMPTZ | NOT NULL | Thoi gian chi dinh |
| completed_at | TIMESTAMPTZ | | Thoi gian hoan thanh |
| cancelled_at | TIMESTAMPTZ | | Thoi gian huy |
| cancelled_by | UUID | FK | Nguoi huy |
| cancel_reason | TEXT | | Ly do huy |
| version | INTEGER | DEFAULT 1 | Phien ban |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

#### lab_order_item
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| order_id | UUID | FK, NOT NULL | Chi dinh |
| test_id | UUID | FK, NOT NULL | Xet nghiem |
| panel_id | UUID | FK | Panel (neu chi dinh theo panel) |
| status | ENUM | NOT NULL | ORDERED, IN_PROCESS, COMPLETED, CANCELLED |
| created_at | TIMESTAMPTZ | NOT NULL | |

#### lab_specimen
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| tenant_id | UUID | FK, NOT NULL | |
| barcode | VARCHAR(50) | UNIQUE, NOT NULL | Ma barcode |
| order_id | UUID | FK, NOT NULL | Chi dinh |
| patient_id | UUID | FK, NOT NULL, INDEX | |
| specimen_type | VARCHAR(100) | NOT NULL | Loai mau (SNOMED code) |
| tube_type | VARCHAR(50) | | Loai ong |
| status | ENUM | NOT NULL | AVAILABLE, COLLECTED, IN_TRANSIT, RECEIVED, REJECTED, IN_PROCESS, COMPLETED, CANCELLED |
| collected_at | TIMESTAMPTZ | | Thoi gian thu mau |
| collected_by | UUID | FK | Nguoi thu mau |
| collection_site | VARCHAR(100) | | Vi tri lay mau |
| collection_note | TEXT | | Ghi chu thu mau |
| received_at | TIMESTAMPTZ | | Thoi gian lab nhan |
| received_by | UUID | FK | Nguoi nhan |
| rejected_at | TIMESTAMPTZ | | |
| rejected_by | UUID | FK | |
| reject_reason | ENUM | | HEMOLYZED, CLOTTED, INSUFFICIENT, WRONG_TUBE, WRONG_LABEL, OTHER |
| reject_note | TEXT | | |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

#### lab_result (Observation)
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| tenant_id | UUID | FK, NOT NULL | |
| order_id | UUID | FK, NOT NULL | |
| order_item_id | UUID | FK, NOT NULL | |
| specimen_id | UUID | FK, NOT NULL | |
| patient_id | UUID | FK, NOT NULL, INDEX | |
| encounter_id | UUID | FK, NOT NULL | |
| test_id | UUID | FK, NOT NULL | |
| loinc_code | VARCHAR(20) | | Ma LOINC tai thoi diem nhap |
| value_quantity | DECIMAL(12,4) | | Gia tri so |
| value_string | TEXT | | Gia tri text (dinh tinh) |
| value_codeable | VARCHAR(100) | | Gia tri co ma hoa |
| unit | VARCHAR(50) | | Don vi |
| reference_range_low | DECIMAL(12,4) | | Khoang tham chieu ap dung |
| reference_range_high | DECIMAL(12,4) | | |
| critical_low | DECIMAL(12,4) | | |
| critical_high | DECIMAL(12,4) | | |
| interpretation | ENUM | | N, L, H, LL, HH, A (abnormal) |
| status | ENUM | NOT NULL | PRELIMINARY, REGISTERED, FINAL, AMENDED, CANCELLED |
| result_source | ENUM | NOT NULL | MANUAL, INSTRUMENT |
| instrument_id | VARCHAR(100) | | Ma thiet bi (neu tu may) |
| entered_by | UUID | FK, NOT NULL | KTV nhap |
| entered_at | TIMESTAMPTZ | NOT NULL | |
| verified_by | UUID | FK | KTV xac nhan |
| verified_at | TIMESTAMPTZ | | |
| approved_by | UUID | FK | BS duyet |
| approved_at | TIMESTAMPTZ | | |
| comment | TEXT | | Nhan xet |
| delta_check_flag | BOOLEAN | DEFAULT false | |
| delta_check_detail | TEXT | | |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

#### lab_diagnostic_report (DiagnosticReport)
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| tenant_id | UUID | FK, NOT NULL | |
| report_number | VARCHAR(50) | UNIQUE per tenant | Ma phieu |
| order_id | UUID | FK, NOT NULL | |
| patient_id | UUID | FK, NOT NULL, INDEX | |
| encounter_id | UUID | FK, NOT NULL | |
| status | ENUM | NOT NULL | PARTIAL, PRELIMINARY, FINAL, AMENDED, CANCELLED |
| category | VARCHAR(50) | NOT NULL | LAB |
| conclusion | TEXT | | Nhan xet cua BS lab |
| issued_at | TIMESTAMPTZ | | Thoi gian phat hanh |
| approved_by | UUID | FK | BS duyet |
| digital_signature | TEXT | | Chu ky so |
| pdf_url | VARCHAR(500) | | Duong dan file PDF |
| created_at | TIMESTAMPTZ | NOT NULL | |
| updated_at | TIMESTAMPTZ | NOT NULL | |

#### lab_audit_log
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL, INDEX | |
| entity_type | VARCHAR(50) | NOT NULL | order, specimen, result, report |
| entity_id | UUID | NOT NULL, INDEX | |
| action | VARCHAR(50) | NOT NULL, INDEX | CREATE, UPDATE, DELETE, VIEW, PRINT, VERIFY, APPROVE, CANCEL |
| actor_id | UUID | NOT NULL | Nguoi thuc hien |
| actor_role | VARCHAR(50) | NOT NULL | |
| ip_address | INET | | |
| user_agent | VARCHAR(500) | | |
| old_values | JSONB | | Gia tri cu |
| new_values | JSONB | | Gia tri moi |
| reason | TEXT | | Ly do thay doi |
| hash | VARCHAR(64) | NOT NULL | SHA-256 hash (chain) |
| previous_hash | VARCHAR(64) | | Hash cua record truoc |
| created_at | TIMESTAMPTZ | NOT NULL, INDEX | |

#### lab_critical_alert
| Column | Type | Constraints | Mo ta |
|---|---|---|---|
| id | UUID | PK | |
| tenant_id | UUID | FK, NOT NULL | |
| result_id | UUID | FK, NOT NULL | |
| patient_id | UUID | FK, NOT NULL | |
| order_id | UUID | FK, NOT NULL | |
| test_name | VARCHAR(255) | NOT NULL | |
| result_value | VARCHAR(100) | NOT NULL | |
| critical_range | VARCHAR(100) | NOT NULL | |
| target_doctor_id | UUID | FK, NOT NULL | BS dieu tri |
| alert_status | ENUM | NOT NULL | SENT, ACKNOWLEDGED, ESCALATED, EXPIRED |
| sent_at | TIMESTAMPTZ | NOT NULL | |
| acknowledged_at | TIMESTAMPTZ | | |
| acknowledged_by | UUID | FK | |
| escalation_level | INTEGER | DEFAULT 0 | 0=initial, 1=resend, 2=head, 3=director |
| escalated_at | TIMESTAMPTZ | | |
| channels | JSONB | | ["push","sms","call","email"] |
| created_at | TIMESTAMPTZ | NOT NULL | |

### 3.3 Indexes

```sql
-- Performance indexes
CREATE INDEX idx_lab_order_patient_date ON lab_order(tenant_id, patient_id, ordered_at DESC);
CREATE INDEX idx_lab_order_status ON lab_order(tenant_id, status, priority, ordered_at);
CREATE INDEX idx_lab_specimen_barcode ON lab_specimen(barcode);
CREATE INDEX idx_lab_specimen_status ON lab_specimen(tenant_id, status);
CREATE INDEX idx_lab_result_patient ON lab_result(tenant_id, patient_id, test_id, created_at DESC);
CREATE INDEX idx_lab_result_status ON lab_result(tenant_id, status);
CREATE INDEX idx_lab_audit_entity ON lab_audit_log(tenant_id, entity_type, entity_id, created_at DESC);
CREATE INDEX idx_lab_critical_alert_status ON lab_critical_alert(tenant_id, alert_status);
```

---

## 4. API Endpoints

### 4.1 Lab Orders

| Method | Endpoint | Mo ta | Actor | Auth |
|---|---|---|---|---|
| POST | /v1/lab/orders | Tao chi dinh xet nghiem | Doctor, Nurse | lab:order:create |
| GET | /v1/lab/orders | Danh sach chi dinh (phan trang, loc) | Doctor, LabTech, LabDoctor | lab:order:read |
| GET | /v1/lab/orders/:id | Chi tiet chi dinh | Doctor, LabTech, LabDoctor | lab:order:read |
| PATCH | /v1/lab/orders/:id | Sua chi dinh | Doctor | lab:order:update |
| POST | /v1/lab/orders/:id/cancel | Huy chi dinh | Doctor | lab:order:cancel |
| GET | /v1/lab/orders/patient/:patientId | Chi dinh theo benh nhan | Doctor | lab:order:read |
| GET | /v1/lab/orders/encounter/:encounterId | Chi dinh theo encounter | Doctor | lab:order:read |

**POST /v1/lab/orders -- Request Body**:
```json
{
  "encounter_id": "uuid",
  "patient_id": "uuid",
  "priority": "routine|urgent|stat",
  "clinical_note": "string (optional)",
  "icd_codes": ["Z00.0", "R73.09"],
  "items": [
    { "test_id": "uuid" },
    { "panel_id": "uuid" }
  ]
}
```

**POST /v1/lab/orders -- Response 201**:
```json
{
  "id": "uuid",
  "order_number": "LAB-2026-000123",
  "status": "ORDERED",
  "patient": { "id": "uuid", "name": "Nguyen Van A", "dob": "1990-01-01" },
  "requester": { "id": "uuid", "name": "BS. Tran B" },
  "priority": "routine",
  "items": [
    { "id": "uuid", "test": { "id": "uuid", "code": "CBC", "name_vi": "Cong thuc mau" }, "status": "ORDERED" }
  ],
  "specimens": [
    { "id": "uuid", "barcode": "SP-TN-20260801-0001", "tube_type": "EDTA_PURPLE", "status": "AVAILABLE" }
  ],
  "ordered_at": "2026-08-01T10:30:00+07:00",
  "created_at": "2026-08-01T10:30:00+07:00"
}
```

### 4.2 Specimens

| Method | Endpoint | Mo ta | Actor | Auth |
|---|---|---|---|---|
| GET | /v1/lab/specimens | Danh sach mau (worklist thu mau) | Nurse, LabTech | lab:specimen:read |
| GET | /v1/lab/specimens/:id | Chi tiet mau | Nurse, LabTech | lab:specimen:read |
| POST | /v1/lab/specimens/:id/collect | Ghi nhan thu mau | Nurse | lab:specimen:collect |
| POST | /v1/lab/specimens/:id/receive | Ghi nhan nhan mau | LabTech | lab:specimen:receive |
| POST | /v1/lab/specimens/:id/reject | Tu choi mau | LabTech | lab:specimen:reject |
| GET | /v1/lab/specimens/:barcode/lookup | Tra cuu theo barcode | Nurse, LabTech | lab:specimen:read |
| POST | /v1/lab/specimens/:id/print-label | In nhan barcode | Nurse, LabTech | lab:specimen:print |

**POST /v1/lab/specimens/:id/collect -- Request Body**:
```json
{
  "collected_at": "2026-08-01T10:45:00+07:00",
  "collection_site": "LEFT_ARM",
  "note": "Ven kho, lay lan 2"
}
```

### 4.3 Results

| Method | Endpoint | Mo ta | Actor | Auth |
|---|---|---|---|---|
| POST | /v1/lab/results | Nhap ket qua | LabTech | lab:result:create |
| PATCH | /v1/lab/results/:id | Sua ket qua (preliminary) | LabTech | lab:result:update |
| POST | /v1/lab/results/:id/verify | Xac nhan ket qua | SeniorLabTech | lab:result:verify |
| POST | /v1/lab/results/:id/approve | Duyet ket qua | LabDoctor | lab:result:approve |
| GET | /v1/lab/results/patient/:patientId | Ket qua theo benh nhan | Doctor | lab:result:read |
| GET | /v1/lab/results/patient/:patientId/trend | Bieu do xu huong | Doctor | lab:result:read |

**POST /v1/lab/results -- Request Body**:
```json
{
  "order_item_id": "uuid",
  "specimen_id": "uuid",
  "values": [
    {
      "test_id": "uuid",
      "value_quantity": 12.5,
      "unit": "g/dL",
      "result_source": "MANUAL"
    },
    {
      "test_id": "uuid",
      "value_string": "Negative",
      "result_source": "MANUAL"
    }
  ]
}
```

### 4.4 Diagnostic Reports

| Method | Endpoint | Mo ta | Actor | Auth |
|---|---|---|---|---|
| GET | /v1/lab/reports | Danh sach phieu ket qua | Doctor, LabDoctor | lab:report:read |
| GET | /v1/lab/reports/:id | Chi tiet phieu | Doctor, LabDoctor | lab:report:read |
| GET | /v1/lab/reports/:id/pdf | Xuat PDF | Doctor, LabDoctor, Patient | lab:report:read |
| POST | /v1/lab/reports/:id/share | Chia se ket qua | LabDoctor | lab:report:share |

### 4.5 Catalog & Configuration

| Method | Endpoint | Mo ta | Actor | Auth |
|---|---|---|---|---|
| GET | /v1/lab/catalog/tests | Danh sach xet nghiem | All clinical | lab:catalog:read |
| POST | /v1/lab/catalog/tests | Tao xet nghiem | LabAdmin | lab:catalog:manage |
| PATCH | /v1/lab/catalog/tests/:id | Sua xet nghiem | LabAdmin | lab:catalog:manage |
| GET | /v1/lab/catalog/panels | Danh sach panel | All clinical | lab:catalog:read |
| POST | /v1/lab/catalog/panels | Tao panel | LabAdmin | lab:catalog:manage |
| GET | /v1/lab/catalog/tests/:id/reference-ranges | Khoang tham chieu | LabAdmin | lab:catalog:read |
| POST | /v1/lab/catalog/tests/:id/reference-ranges | Tao khoang tham chieu | LabAdmin | lab:catalog:manage |

### 4.6 Critical Alerts

| Method | Endpoint | Mo ta | Actor | Auth |
|---|---|---|---|---|
| GET | /v1/lab/alerts/critical | Danh sach canh bao critical | Doctor, LabDoctor | lab:alert:read |
| POST | /v1/lab/alerts/critical/:id/acknowledge | Xac nhan da nhan | Doctor | lab:alert:acknowledge |

### 4.7 Audit & Analytics (Post-MVP)

| Method | Endpoint | Mo ta | Actor | Auth |
|---|---|---|---|---|
| GET | /v1/lab/audit-logs | Nhat ky lab | LabAdmin, Admin | lab:audit:read |
| GET | /v1/lab/analytics/dashboard | Dashboard lab | LabAdmin, Manager | lab:analytics:read |
| GET | /v1/lab/analytics/tat | Bao cao TAT | LabAdmin | lab:analytics:read |
| GET | /v1/lab/analytics/productivity | Bao cao nang suat | LabAdmin, Manager | lab:analytics:read |

### 4.8 Kafka Events

| Event | Producer | Consumer | Payload |
|---|---|---|---|
| lab.order.created | Lab Service | Billing Service, Notification Service | { order_id, patient_id, items, priority } |
| lab.order.cancelled | Lab Service | Billing Service, Notification Service | { order_id, reason } |
| lab.specimen.collected | Lab Service | Lab Service (worklist update) | { specimen_id, order_id } |
| lab.specimen.received | Lab Service | Lab Service | { specimen_id } |
| lab.specimen.rejected | Lab Service | Notification Service | { specimen_id, reason } |
| lab.result.entered | Lab Service | Lab Service (verification queue) | { result_id, order_id } |
| lab.result.verified | Lab Service | Lab Service (approval queue) | { result_id } |
| lab.result.approved | Lab Service | Clinical Service, Notification Service, Patient Portal | { report_id, patient_id, has_critical } |
| lab.critical.detected | Lab Service | Notification Service | { alert_id, patient_id, doctor_id, test, value } |
| lab.critical.escalated | Lab Service | Notification Service | { alert_id, escalation_level } |

---

## 5. Business Rules tong hop

### 5.1 An toan benh nhan
| ID | Rule | Muc do |
|---|---|---|
| BR-SAFE-01 | Xac nhan danh tinh benh nhan truoc thu mau (2 yeu to) | CRITICAL |
| BR-SAFE-02 | Canh bao gia tri critical phai den bac si trong 15 phut | CRITICAL |
| BR-SAFE-03 | Khong cho dismiss critical alert ma khong acknowledge | CRITICAL |
| BR-SAFE-04 | Ket qua final khong the sua -- phai tao amended | CRITICAL |
| BR-SAFE-05 | 4-eyes principle: nguoi xac nhan khac nguoi nhap ket qua | HIGH |
| BR-SAFE-06 | Delta check canh bao thay doi bat thuong so voi ket qua truoc | HIGH |
| BR-SAFE-07 | Canh bao trung lap chi dinh trong 24h | MEDIUM |

### 5.2 Workflow
| ID | Rule | Muc do |
|---|---|---|
| BR-WF-01 | Specimen status chuyen tuan tu, khong nhay buoc | HIGH |
| BR-WF-02 | Chi dinh cap cuu (STAT) luon hien dau danh sach | HIGH |
| BR-WF-03 | TAT target: STAT <= 1h, URGENT <= 4h, ROUTINE <= 24h | HIGH |
| BR-WF-04 | Auto-verify chi ap dung khi tat ca chi so binh thuong + QC dat | HIGH |
| BR-WF-05 | Huy chi dinh bat buoc co ly do | MEDIUM |

### 5.3 Du lieu & Tich hop
| ID | Rule | Muc do |
|---|---|---|
| BR-DATA-01 | Barcode specimen duy nhat toan he thong | CRITICAL |
| BR-DATA-02 | Audit log bat bien (immutable), hash-chained | CRITICAL |
| BR-DATA-03 | Du lieu luu tru 10 nam theo TT 46/2018 | HIGH |
| BR-DATA-04 | Ma LOINC khuyen nghi cho moi xet nghiem (lien thong) | MEDIUM |
| BR-DATA-05 | Chu ky so tren phieu ket qua (TT 46/2018) | HIGH |

### 5.4 Thanh toan
| ID | Rule | Muc do |
|---|---|---|
| BR-BILL-01 | Chi phi ghi nhan ngay khi chi dinh | HIGH |
| BR-BILL-02 | Huy truoc thu mau -> hoan 100% | HIGH |
| BR-BILL-03 | Huy sau thu mau -> hoan theo chinh sach tenant | MEDIUM |
| BR-BILL-04 | Gia BHYT theo danh muc BHXH ban hanh | HIGH |

---

## 6. Mo ta Wireframe

### 6.1 Man hinh chi dinh xet nghiem (cho Bac si)
- **Vi tri**: Tab "Xet nghiem" trong man hinh kham benh
- **Layout**:
  - **Trai**: Thong tin benh nhan (ten, tuoi, gioi, chan doan, di ung)
  - **Giua - Tren**: Thanh tim kiem xet nghiem (autocomplete) + nut "Nhom XN" (dropdown panel)
  - **Giua - Duoi**: Danh sach xet nghiem da chon (bang: ten XN, loai mau, gia, nut xoa)
  - **Phai**: Lich su xet nghiem gan day (5 lan gan nhat), canh bao trung lap
  - **Footer**: Chon uu tien (radio: Thuong/Khan/Cap cuu), ghi chu, nut "Gui chi dinh"

### 6.2 Man hinh Lab Worklist (cho Ky thuat vien)
- **Vi tri**: Man hinh chinh cua module Lab
- **Layout**:
  - **Header**: Bo loc (ngay, trang thai, uu tien, nhom XN) + tim kiem (barcode, ten BN)
  - **Body**: Bang danh sach chi dinh:
    - Cot: STT | Uu tien (icon mau) | Ma chi dinh | Ten BN | XN | Trang thai | Thoi gian | Hanh dong
    - Sap xep: STAT (do) > URGENT (cam) > ROUTINE, roi theo thoi gian
    - Row expandable: hien thi chi tiet cac chi so, nut nhap ket qua
  - **Sidebar phai**: Thong ke nhanh (tong cho xu ly, tong cap cuu, TAT trung binh hom nay)

### 6.3 Man hinh nhap ket qua
- **Vi tri**: Mo tu worklist hoac quet barcode
- **Layout**:
  - **Header**: Thong tin benh nhan, ma chi dinh, barcode, uu tien
  - **Body**: Form nhap ket qua dang bang:
    - Cot: Ten chi so | Ket qua (input) | Don vi | Khoang tham chieu | Flag | Ket qua truoc
    - Input tu dong danh mau: do (critical), cam (bat thuong), xanh (binh thuong)
    - Delta check icon (neu vuot nguong)
  - **Footer**: Nut "Luu nhap" (preliminary) | "Gui xac nhan" | "Huy"

### 6.4 Man hinh duyet ket qua (cho BS Lab)
- **Vi tri**: Danh sach cho duyet
- **Layout**: Tuong tu nhap ket qua nhung:
  - Hien thi them: QC data, nhan xet KTV
  - Input: nhan xet BS lab, checkbox duyet tung chi so
  - Nut: "Duyet tat ca" | "Duyet tung chi so" | "Tu choi - yeu cau chay lai"

### 6.5 Man hinh xem ket qua (cho Bac si dieu tri)
- **Vi tri**: Tab "Ket qua XN" trong man hinh kham benh
- **Layout**:
  - **Tren**: Timeline ket qua (moi phieu la 1 card tren timeline)
  - **Giua**: Chi tiet phieu ket qua (bang ket qua voi flag mau)
  - **Duoi**: Bieu do xu huong (chon chi so -> ve trend chart)
  - **Nut**: In phieu | Xuat PDF | Chia se

### 6.6 Man hinh canh bao Critical Value
- **Dang**: Modal popup do, khong the dong bang click ngoai
- **Noi dung**:
  - Icon canh bao do, am thanh canh bao
  - "CANH BAO GIA TRI NGUY HIEM"
  - Ten benh nhan, vi tri (phong/giuong)
  - Xet nghiem: [ten] = [gia tri] [don vi] (Khoang BT: [low]-[high])
  - Nut: "Da nhan va se xu ly" (bat buoc click)
  - Khong co nut "Dong" hoac "X"

---

## 7. Integration Points

### 7.1 Tich hop noi bo (Module-to-Module)

| Tu Module | Den Module | Mo ta | Giao thuc |
|---|---|---|---|
| M3 (Clinical EMR) | M5 (Lab) | Bac si tao chi dinh tu man hinh kham | Internal API + Kafka event |
| M5 (Lab) | M3 (Clinical EMR) | Tra ket qua ve benh an | Kafka event `lab.result.approved` |
| M5 (Lab) | M7 (Billing) | Ghi nhan/huy chi phi xet nghiem | Kafka event `lab.order.created/cancelled` |
| M5 (Lab) | M12 (Patient Portal) | Benh nhan xem ket qua | Kafka event -> Portal DB |
| M5 (Lab) | M10 (Admin) | Phan quyen, cau hinh | Keycloak RBAC |
| M5 (Lab) | M16 (Compliance) | Audit trail, encryption | Shared audit service |
| M1 (Patient) | M5 (Lab) | Thong tin benh nhan, di ung | Internal API |
| M9 (Analytics) | M5 (Lab) | Lay du lieu thong ke lab | Read API / DB read replica |

### 7.2 Tich hop ben ngoai

| He thong ngoai | Giao thuc | Huong | Mo ta |
|---|---|---|---|
| LIS (Lab Information System) | HL7 v2.5.1 / FHIR R4 | Bidirectional | Gui order, nhan ket qua |
| May phan tich (Analyzers) | ASTM/LIS2-A2 | Bidirectional | Gui worklist, nhan ket qua |
| BHXH Gateway | XML 4210 | Outbound | Gui du lieu xet nghiem BHYT |
| CDC Reporting | API | Outbound | Bao cao benh truyen nhiem (neu XN duong tinh) |
| Middleware (MIRTH Connect) | TCP/IP, HL7 | Bidirectional | Trung gian ket noi thiet bi |

### 7.3 So do tich hop

```
+-------------------+     Kafka      +-------------------+
|  Clinical EMR     | ------------> |   Lab Service      |
|  (Module 3)       | <------------ |                    |
+-------------------+               +-------------------+
                                         |   |   |
                              +---------+   |   +----------+
                              |             |              |
                              v             v              v
                    +----------+   +-----------+   +----------+
                    | Billing  |   | Middleware |   | Notif    |
                    | (Mod 7)  |   | (MIRTH)   |   | Service  |
                    +----------+   +-----------+   +----------+
                                        |
                              +---------+---------+
                              |                   |
                              v                   v
                    +----------+         +----------+
                    | Analyzer |         | External |
                    | (Devices)|         | LIS      |
                    +----------+         +----------+
```

---

## 8. Non-Functional Requirements

### 8.1 Hieu nang (Performance)

| Chi so | Yeu cau | Ghi chu |
|---|---|---|
| API Response Time | P95 < 500ms | Cho CRUD operations |
| Worklist Load Time | < 2 giay | Voi 500 chi dinh/ngay |
| Barcode Scan to Display | < 1 giay | Realtime lookup |
| Concurrent Lab Users | >= 50 | Dong thoi tren 1 tenant |
| Search Autocomplete | < 300ms | Tim kiem xet nghiem |
| Report Generation (PDF) | < 5 giay | Phieu ket qua |
| Critical Alert Delivery | < 10 giay | Tu phat hien den thong bao |

### 8.2 Kha dung (Availability)
- SLA: 99.9% uptime (downtime toi da ~8.7 gio/nam)
- Lab module KHONG co planned downtime trong gio hanh chinh (6:00-22:00)
- Failover tu dong khi primary DB down (PostgreSQL streaming replication)

### 8.3 Bao mat (Security)
- RBAC: 8 roles voi permissions chi tiet cho lab
- MFA bat buoc cho truy cap ket qua benh nhan
- Encryption at rest: AES-256 cho cac truong nhay cam
- Encryption in transit: TLS 1.3+
- Audit log bat bien, hash-chained
- PHI fields: `patient_name_encrypted`, result values stored encrypted
- Session timeout: 30 phut (cau hinh duoc)

### 8.4 Kha nang mo rong (Scalability)
- Database-per-tenant: moi tenant co DB rieng
- Lab Service co the scale horizontally (stateless)
- Kafka cho event processing (xu ly async)
- Redis cache cho: danh muc XN, khoang tham chieu, session

### 8.5 Tin cay (Reliability)
- Data backup: moi 6 gio (incremental), moi ngay (full)
- Retention: 10 nam cho du lieu lam sang (TT 46/2018)
- Idempotent API: chi dinh trung khong tao duplicate
- Kafka retry: 3 lan voi exponential backoff

### 8.6 Kha nang quan sat (Observability)
- Structured logging (JSON) voi correlation ID
- Distributed tracing (OpenTelemetry)
- Metrics: Prometheus + Grafana
- Alert: TAT vuot nguong, error rate > 1%, critical alert chua acknowledge

### 8.7 Da ngon ngu (i18n)
- Giao dien: Tieng Viet (mac dinh) + Tieng Anh
- Danh muc XN: song ngu (name_vi, name_en)
- Phieu ket qua: theo ngon ngu cau hinh cua tenant

---

## 9. FHIR Resource Mapping tong hop

### 9.1 Mapping Overview

| Khai niem EMR | FHIR Resource | FHIR Status Values |
|---|---|---|
| Chi dinh xet nghiem | ServiceRequest | draft, active, on-hold, completed, cancelled, entered-in-error |
| Mau benh pham | Specimen | available, unavailable, unsatisfactory, entered-in-error |
| Ket qua tung chi so | Observation | registered, preliminary, final, amended, cancelled, entered-in-error |
| Phieu ket qua tong hop | DiagnosticReport | registered, partial, preliminary, final, amended, cancelled, entered-in-error |
| Cong viec lab | Task | draft, requested, received, accepted, in-progress, completed, cancelled |

### 9.2 FHIR Bundle vi du (DiagnosticReport hoan chinh)

```json
{
  "resourceType": "Bundle",
  "type": "document",
  "entry": [
    {
      "resource": {
        "resourceType": "DiagnosticReport",
        "id": "report-001",
        "status": "final",
        "category": [{ "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/v2-0074", "code": "LAB", "display": "Laboratory" }] }],
        "code": { "coding": [{ "system": "http://loinc.org", "code": "58410-2", "display": "Complete blood count" }] },
        "subject": { "reference": "Patient/patient-001" },
        "encounter": { "reference": "Encounter/enc-001" },
        "effectiveDateTime": "2026-08-01T10:45:00+07:00",
        "issued": "2026-08-01T14:30:00+07:00",
        "performer": [{ "reference": "Practitioner/lab-doctor-001" }],
        "specimen": [{ "reference": "Specimen/spec-001" }],
        "result": [
          { "reference": "Observation/obs-wbc-001" },
          { "reference": "Observation/obs-rbc-001" },
          { "reference": "Observation/obs-hgb-001" },
          { "reference": "Observation/obs-plt-001" }
        ],
        "conclusion": "Cong thuc mau trong gioi han binh thuong."
      }
    },
    {
      "resource": {
        "resourceType": "Observation",
        "id": "obs-wbc-001",
        "status": "final",
        "code": { "coding": [{ "system": "http://loinc.org", "code": "6690-2", "display": "Leukocytes [#/volume] in Blood" }] },
        "subject": { "reference": "Patient/patient-001" },
        "valueQuantity": { "value": 7.5, "unit": "10*3/uL", "system": "http://unitsofmeasure.org", "code": "10*3/uL" },
        "referenceRange": [{ "low": { "value": 4.0 }, "high": { "value": 10.0 } }],
        "interpretation": [{ "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", "code": "N", "display": "Normal" }] }]
      }
    },
    {
      "resource": {
        "resourceType": "Observation",
        "id": "obs-hgb-001",
        "status": "final",
        "code": { "coding": [{ "system": "http://loinc.org", "code": "718-7", "display": "Hemoglobin [Mass/volume] in Blood" }] },
        "subject": { "reference": "Patient/patient-001" },
        "valueQuantity": { "value": 4.2, "unit": "g/dL", "system": "http://unitsofmeasure.org", "code": "g/dL" },
        "referenceRange": [{ "low": { "value": 12.0 }, "high": { "value": 16.0 } }],
        "interpretation": [{ "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", "code": "LL", "display": "Critical low" }] }]
      }
    }
  ]
}
```

### 9.3 Mapping voi QCVN 01:2025/BYT

Module Lab phai xuat du lieu xet nghiem theo cau truc QCVN 01:2025/BYT khi gui len Co so du lieu quoc gia ve benh an dien tu. Cac truong bat buoc:
- Ma xet nghiem (theo danh muc dung chung BYT)
- Ten xet nghiem
- Ket qua
- Don vi
- Khoang tham chieu
- Phuong phap xet nghiem
- Nguoi thuc hien
- Nguoi duyet
- Thoi gian thuc hien
- Thoi gian tra ket qua

### 9.4 Mapping voi BHXH XML 4210

Khi benh nhan BHYT, du lieu xet nghiem phai duoc gui len cong BHXH theo QD 130/QD-BYT:
- Ma dich vu (theo danh muc BHXH)
- Ten dich vu
- So luong
- Don gia BHYT
- Thanh tien
- Ma benh (ICD-10)
- Ket qua xet nghiem (text)

---

## 10. Compliance & Regulations

### 10.1 Quy dinh Viet Nam

| Quy dinh | Yeu cau lien quan den Lab | Tuan thu |
|---|---|---|
| TT 46/2018/TT-BYT | Ket qua XN la thanh phan benh an dien tu, luu tru 10 nam, chu ky so | Bat buoc |
| ND 13/2023/NĐ-CP (PDPD) | Ket qua XN la du lieu suc khoe (nhay cam), can consent, DPIA | Bat buoc |
| ND 53/2022/NĐ-CP | Du lieu XN phai luu tren server tai VN | Bat buoc |
| QD 130/QD-BYT | Du lieu XN BHYT phai gui theo chuan XML 4210 | Bat buoc (BHYT) |
| QCVN 01:2025/BYT | Cau truc du lieu XN khi gui len CSDL quoc gia | Bat buoc |
| TT 13/2025/TT-BYT | Huong dan trien khai HSBA dien tu (bao gom ket qua XN) | Bat buoc |

### 10.2 Chuan quoc te

| Chuan | Ap dung |
|---|---|
| HL7 FHIR R4 | ServiceRequest, Specimen, Observation, DiagnosticReport |
| LOINC | Ma hoa xet nghiem |
| SNOMED CT | Ma hoa loai mau, vi tri lay mau |
| ISO 15189 | Chuan phong xet nghiem y hoc (tham chieu cho QC) |
| CLSI | Clinical and Laboratory Standards Institute guidelines |

---

## 11. Acceptance Criteria tong the

### 11.1 MVP Acceptance Criteria

- [ ] Bac si co the tao chi dinh xet nghiem tu man hinh kham benh trong < 30 giay (3 click)
- [ ] Dieu duong co the in barcode va thu mau voi xac nhan danh tinh 2 yeu to
- [ ] KTV co the nhap ket qua voi tu dong so sanh khoang tham chieu
- [ ] Ket qua critical kich hoat canh bao den bac si trong < 10 giay
- [ ] Bac si dieu tri nhan duoc canh bao critical va phai acknowledge trong 15 phut
- [ ] BS lab co the duyet ket qua va tu dong tra ve benh an
- [ ] Phieu ket qua co chu ky so va in duoc theo mau quy dinh
- [ ] Chi phi xet nghiem tu dong ghi nhan vao vien phi
- [ ] Huy chi dinh hoat dong dung voi chinh sach hoan phi
- [ ] Audit trail ghi nhan moi thao tac, bat bien, hash-chained
- [ ] Toan bo workflow hoat dong end-to-end: chi dinh -> thu mau -> nhap KQ -> xac nhan -> duyet -> tra KQ
- [ ] Multi-tenant isolation: du lieu lab cua tenant A khong truy cap duoc tu tenant B
- [ ] API response time P95 < 500ms
- [ ] Ho tro 50 concurrent users / tenant

### 11.2 Test Scenarios uu tien

| # | Scenario | Loai test |
|---|---|---|
| 1 | Happy path: chi dinh -> thu mau -> nhap KQ binh thuong -> duyet -> tra KQ | E2E |
| 2 | Critical value: nhap KQ critical -> canh bao -> acknowledge -> escalation | E2E |
| 3 | Reject specimen -> thu lai -> nhap KQ | E2E |
| 4 | Huy chi dinh truoc thu mau -> hoan phi 100% | E2E |
| 5 | Huy chi dinh sau thu mau -> hoan phi theo chinh sach | E2E |
| 6 | Trung lap chi dinh -> canh bao -> override | Integration |
| 7 | Concurrent result entry boi 2 KTV khac nhau | Concurrency |
| 8 | Multi-tenant isolation: tenant A khong thay du lieu tenant B | Security |
| 9 | Audit log integrity: verify hash chain | Security |
| 10 | Barcode scan -> lookup < 1 giay | Performance |

---

*Tai lieu nay duoc tao boi BA-EMR Agent. Phien ban 1.0 -- Ngay 2026-03-17.*
*Cac agent khac tham khao tai lieu nay:*
- *UX Designer: Wireframe descriptions (Muc 6)*
- *Backend Developer: Data model (Muc 3), API Endpoints (Muc 4), Business Rules (Muc 5), FHIR Mapping (Muc 9)*
- *Frontend Developer: Wireframe descriptions (Muc 6), API Endpoints (Muc 4)*
- *QA Engineer: Acceptance Criteria (Muc 11), Business Rules (Muc 5)*
- *Integration Engineer: Integration Points (Muc 7), FHIR Mapping (Muc 9), Kafka Events (Muc 4.8)*
