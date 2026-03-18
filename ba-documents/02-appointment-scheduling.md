# Module 2: Lich hen & Xep lich (Appointment & Scheduling)

## Lich su phien ban

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | BA-EMR Agent | Tao tai lieu lan dau |

---

## 1. Tong quan Module

### 1.1 Muc dich
Module Lich hen & Xep lich quan ly toan bo quy trinh dat lich kham, hang doi cho kham, nhan hen tu dong, theo doi trang thai lich hen tu khi benh nhan dat hen den khi hoan thanh luot kham. Module nay la diem vao (entry point) cua toan bo workflow lam sang -- moi luot kham bat dau tu mot lich hen hoac walk-in check-in.

### 1.2 Pham vi
- **Trong pham vi**: Quan ly lich bac si, lich phong kham, dat/huy/doi lich hen, hang doi, check-in/check-out, nhan hen SMS/email, lich hen dinh ky, dat lich online, telemedicine scheduling, phan tich & bao cao lich hen
- **Ngoai pham vi**: Video call telemedicine (Module 11), thanh toan (Module 7), ho so benh an (Module 3), patient portal UI (Module 12)

### 1.3 Stakeholders chinh

| Stakeholder | Vai tro | Muc quan tam | Moi quan tam chinh |
|-------------|---------|--------------|---------------------|
| Le tan / Receptionist | End User chinh | Cao | Toc do dat lich, de su dung, xu ly hang doi |
| Bac si (Doctor) | End User | Cao | Lich lam viec chinh xac, khong bi qua tai |
| Dieu duong (Nurse) | End User | Trung binh | Goi so, triage, check-in |
| Quan ly phong kham (Manager) | Power User | Cao | Cong suat, bao cao, toi uu lich |
| Giam doc (Director) | Sponsor | Trung binh | KPI, doanh thu, hieu suat |
| Admin | Cau hinh he thong | Cao | Cai dat slot, lich bac si, mau thong bao |
| Benh nhan (Patient) | End User ngoai | Cao | Dat lich nhanh, nhan nhan hen, thoi gian cho ngan |

### 1.4 FHIR R4 Resource Mapping tong quan

| FHIR Resource | Muc dich trong Module |
|---------------|----------------------|
| `Schedule` | Lich lam viec cua bac si/phong kham |
| `Slot` | Khung gio kham kha dung |
| `Appointment` | Lich hen kham cua benh nhan |
| `AppointmentResponse` | Xac nhan/tu choi lich hen |
| `Patient` | Tham chieu benh nhan (Module 1) |
| `Practitioner` | Tham chieu bac si |
| `Location` | Phong kham, co so |
| `Encounter` | Luot kham (tao khi check-in, Module 3) |

### 1.5 Dependency voi cac Module khac

| Module | Dependency | Huong |
|--------|-----------|-------|
| M1 - Patient Administration | Thong tin benh nhan, so dien thoai, email | Inbound |
| M3 - Clinical EMR | Tao Encounter khi check-in | Outbound |
| M7 - Billing | Tao hoa don khi check-out | Outbound |
| M10 - Administration | User/role, cau hinh to chuc, phong kham | Inbound |
| M11 - Telemedicine | Dat lich kham tu xa, tao phong cho ao | Outbound |
| M12 - Patient Portal | Dat lich online, xac nhan lich hen | Inbound |
| M13 - Integration | SMS gateway, email service | Outbound |
| M16 - Compliance & Security | RBAC, audit trail | Inbound |

---

## 2. Danh sach Tinh nang Chi tiet

### 2.1 F01 - Quan ly lich bac si

**Mo ta**: Cho phep Admin/Manager cai dat lich lam viec (working hours), nghi phep, nghi le cho tung bac si. Lich bac si la co so de he thong tinh toan slot kha dung.

**Actor**: Admin, Manager

**Preconditions**:
- Bac si da duoc tao tai khoan trong he thong (M10)
- Bac si duoc gan vao it nhat 1 phong kham/khoa

**Postconditions**:
- Lich lam viec duoc luu va cac slot tu dong duoc tao/cap nhat
- Cac lich hen bi anh huong boi thay doi lich duoc canh bao

**Business Rules**:
- BR-F01-01: Moi bac si co the co nhieu lich lam viec tai nhieu co so khac nhau
- BR-F01-02: Gio lam viec phai nam trong gio hoat dong cua phong kham
- BR-F01-03: Khi bac si dang ky nghi phep, he thong phai kiem tra va canh bao cac lich hen da dat trong khoang thoi gian do
- BR-F01-04: Thay doi lich lam viec chi ap dung tu ngay tuong lai, khong duoc thay doi qua khu
- BR-F01-05: Lich dinh ky (recurring) ho tro: hang tuan, hang thang, tuy chinh
- BR-F01-06: He thong phai gui thong bao cho bac si khi Admin thay doi lich cua ho

**Validation Rules**:
- VR-F01-01: Thoi gian bat dau < thoi gian ket thuc
- VR-F01-02: Khong duoc tao lich trung lap cho cung bac si cung co so
- VR-F01-03: Ngay nghi phep phai >= ngay hien tai
- VR-F01-04: Ly do nghi phep bat buoc khi dang ky nghi

**FHIR Mapping**:
- `Schedule` resource: `actor` = Practitioner reference, `planningHorizon` = khoang thoi gian, `active` = trang thai
- Extension: `working-hours`, `leave-type`, `recurring-pattern`

**API Endpoints**:
```
POST   /v1/schedules                          # Tao lich lam viec moi
GET    /v1/schedules                          # Lay danh sach lich (filter: practitioner, location, date range)
GET    /v1/schedules/:id                      # Chi tiet lich
PUT    /v1/schedules/:id                      # Cap nhat lich
DELETE /v1/schedules/:id                      # Xoa lich (soft delete)
POST   /v1/schedules/:id/leaves              # Dang ky nghi phep
GET    /v1/practitioners/:id/availability     # Kiem tra kha dung cua bac si
```

---

### 2.2 F02 - Quan ly lich phong kham

**Mo ta**: Cai dat gio hoat dong cua tung phong kham/co so theo ngay trong tuan, ngay le, ngay dac biet. Lich phong kham la rang buoc tren (upper bound) cho lich bac si.

**Actor**: Admin, Manager

**Preconditions**:
- Phong kham/co so da duoc tao trong he thong (M10)
- Co so co dia chi va thong tin lien lac day du

**Postconditions**:
- Gio hoat dong phong kham duoc luu
- Cac slot ngoai gio hoat dong tu dong bi vo hieu hoa

**Business Rules**:
- BR-F02-01: Moi co so co lich hoat dong doc lap
- BR-F02-02: He thong tu dong ap dung lich nghi le quoc gia (tham chieu tu master data)
- BR-F02-03: Cho phep cai dat ngay hoat dong dac biet (vd: lam bu ngay le)
- BR-F02-04: Khi thay doi gio hoat dong, canh bao cac lich hen bi anh huong
- BR-F02-05: Ho tro cau hinh rieng cho tung phong kham trong cung co so (vd: phong kham mat hoat dong khac phong kham noi)

**Validation Rules**:
- VR-F02-01: Gio mo cua < gio dong cua
- VR-F02-02: It nhat 1 ngay hoat dong trong tuan
- VR-F02-03: Gio hoat dong phai la boi so cua 15 phut

**FHIR Mapping**:
- `Schedule` resource: `actor` = Location reference
- `Location.hoursOfOperation`: mo ta gio hoat dong

**API Endpoints**:
```
POST   /v1/locations/:id/operating-hours      # Cai dat gio hoat dong
GET    /v1/locations/:id/operating-hours      # Lay gio hoat dong
PUT    /v1/locations/:id/operating-hours      # Cap nhat gio hoat dong
POST   /v1/locations/:id/special-days         # Them ngay dac biet (nghi le, lam bu)
GET    /v1/locations/:id/special-days         # Lay danh sach ngay dac biet
```

---

### 2.3 F03 - Dat lich hen

**Mo ta**: Tinh nang cot loi -- cho phep le tan, bac si, hoac benh nhan (qua patient portal) dat lich hen kham. He thong kiem tra kha dung cua bac si, phong kham, va slot truoc khi tao lich hen.

**Actor**: Receptionist, Doctor, Nurse, Patient (qua Portal)

**Preconditions**:
- Benh nhan da co ho so trong he thong (M1) hoac dang ky moi dong thoi
- Bac si co lich lam viec vao thoi diem duoc chon
- Slot con kha dung

**Postconditions**:
- Lich hen duoc tao voi trang thai `booked`
- Slot tuong ung duoc danh dau `busy`
- Thong bao duoc gui cho benh nhan (SMS/email tuy cau hinh)
- Thong bao duoc gui cho bac si (in-app notification)
- Audit log ghi nhan thao tac tao lich hen

**Business Rules**:
- BR-F03-01: Khong duoc dat lich vao thoi gian bac si da co lich hen khac (conflict check)
- BR-F03-02: Khong duoc dat lich ngoai gio lam viec cua bac si
- BR-F03-03: Khong duoc dat lich ngoai gio hoat dong cua phong kham
- BR-F03-04: Benh nhan khong duoc dat 2 lich hen trung gio voi nhau
- BR-F03-05: Lich hen phai duoc dat it nhat X phut truoc gio hen (X cau hinh duoc, mac dinh: 30 phut)
- BR-F03-06: Lich hen toi da dat truoc Y ngay (Y cau hinh duoc, mac dinh: 90 ngay)
- BR-F03-07: Moi lich hen phai co loai (kham moi, tai kham, cap cuu, tu van, telemedicine)
- BR-F03-08: Khi dat lich, hien thi canh bao neu benh nhan co tien su no-show > 3 lan
- BR-F03-09: Lich hen cap cuu duoc phep vuot qua gioi han slot
- BR-F03-10: He thong tu dong gan thoi luong kham dua tren loai lich hen (cau hinh tai F23)
- BR-F03-11: Benh nhan trong danh sach chan (M1 #21) khong duoc dat lich online, chi le tan dat duoc
- BR-F03-12: Dat lich phai kem theo ly do kham / trieu chung chinh

**Validation Rules**:
- VR-F03-01: patient_id bat buoc va phai ton tai
- VR-F03-02: practitioner_id bat buoc va phai ton tai
- VR-F03-03: location_id bat buoc va phai ton tai
- VR-F03-04: start_time bat buoc, phai la thoi gian tuong lai
- VR-F03-05: appointment_type bat buoc, thuoc danh sach enum
- VR-F03-06: reason_for_visit bat buoc, toi thieu 10 ky tu
- VR-F03-07: Dinh dang thoi gian: ISO 8601 voi timezone Asia/Ho_Chi_Minh

**FHIR Mapping**:
```
Appointment {
  status: "booked",
  serviceType: [...],           // Loai dich vu kham
  appointmentType: {...},       // Kham moi, tai kham, cap cuu...
  reasonCode: [...],            // Ly do kham (SNOMED CT)
  priority: 0-9,                // 0 = routine, 1 = urgent, 9 = emergency
  start: "2026-03-20T09:00:00+07:00",
  end: "2026-03-20T09:30:00+07:00",
  minutesDuration: 30,
  slot: [Reference(Slot)],
  participant: [
    { actor: Reference(Patient), status: "accepted" },
    { actor: Reference(Practitioner), status: "accepted" },
    { actor: Reference(Location), status: "accepted" }
  ],
  comment: "Ghi chu dac biet",
  patientInstruction: "Nhin an truoc khi kham"
}
```

**API Endpoints**:
```
POST   /v1/appointments                       # Tao lich hen moi
GET    /v1/appointments                       # Lay danh sach lich hen (filter: date, practitioner, patient, status, type)
GET    /v1/appointments/:id                   # Chi tiet lich hen
GET    /v1/appointments/availability          # Kiem tra slot kha dung (query: practitioner, location, date, service_type)
```

---

### 2.4 F04 - Huy lich hen

**Mo ta**: Cho phep le tan, bac si, hoac benh nhan huy lich hen da dat. He thong ghi nhan ly do huy va tu dong giai phong slot.

**Actor**: Receptionist, Doctor, Manager, Patient (qua Portal)

**Preconditions**:
- Lich hen ton tai va dang o trang thai `booked` hoac `pending`
- Lich hen chua den gio kham (chua check-in)

**Postconditions**:
- Trang thai lich hen chuyen thanh `cancelled`
- Slot duoc giai phong (chuyen ve `free`)
- Thong bao huy gui cho benh nhan va bac si
- Neu co benh nhan trong waitlist, tu dong thong bao co slot trong
- Audit log ghi nhan thao tac huy + ly do

**Business Rules**:
- BR-F04-01: Phai co ly do huy bat buoc
- BR-F04-02: Benh nhan chi duoc huy truoc gio hen toi thieu X gio (X cau hinh duoc, mac dinh: 2 gio)
- BR-F04-03: Le tan/Manager co the huy bat ky luc nao truoc gio kham
- BR-F04-04: Bac si co the huy lich hen cua minh bat ky luc nao
- BR-F04-05: Lich hen da check-in khong duoc huy, chi duoc check-out
- BR-F04-06: Ghi nhan nguoi huy (benh nhan tu huy hay nhan vien huy)
- BR-F04-07: Khi bac si huy, he thong de xuat doi sang bac si khac cung chuyen khoa

**Validation Rules**:
- VR-F04-01: appointment_id bat buoc va phai ton tai
- VR-F04-02: cancellation_reason bat buoc, toi thieu 5 ky tu
- VR-F04-03: cancelled_by bat buoc (user_id)

**API Endpoints**:
```
PUT    /v1/appointments/:id/cancel            # Huy lich hen
```

---

### 2.5 F05 - Doi lich hen

**Mo ta**: Cho phep chuyen doi ngay/gio hoac bac si cho lich hen da dat ma khong can huy roi dat lai.

**Actor**: Receptionist, Doctor, Patient (qua Portal)

**Preconditions**:
- Lich hen ton tai va dang o trang thai `booked` hoac `pending`
- Slot moi kha dung

**Postconditions**:
- Lich hen duoc cap nhat voi thoi gian/bac si moi
- Slot cu duoc giai phong, slot moi duoc danh dau `busy`
- Thong bao doi lich gui cho benh nhan va bac si (ca cu va moi)
- Audit log ghi nhan thay doi (truoc/sau)

**Business Rules**:
- BR-F05-01: Ap dung tat ca business rules cua F03 cho slot moi
- BR-F05-02: Ghi nhan ly do doi lich
- BR-F05-03: Gioi han so lan doi lich: toi da 3 lan/lich hen (cau hinh duoc)
- BR-F05-04: Benh nhan chi duoc doi lich truoc gio hen toi thieu X gio (cau hinh duoc)
- BR-F05-05: Luu toan bo lich su doi lich (reschedule history)

**API Endpoints**:
```
PUT    /v1/appointments/:id/reschedule        # Doi lich hen
```

---

### 2.6 F06 - Nhac hen qua SMS

**Mo ta**: He thong tu dong gui SMS nhac lich hen cho benh nhan truoc gio kham. Ho tro nhieu moc nhac cau hinh duoc.

**Actor**: System (tu dong), Admin (cau hinh)

**Preconditions**:
- Benh nhan co so dien thoai hop le
- Benh nhan dong y nhan thong bao SMS (consent - M1 #29)
- SMS gateway da duoc cau hinh (M13)

**Postconditions**:
- SMS duoc gui thanh cong
- Trang thai gui SMS duoc ghi nhan (sent, delivered, failed)
- Neu gui that bai, he thong retry theo chinh sach

**Business Rules**:
- BR-F06-01: Mac dinh nhac truoc: 24 gio va 2 gio truoc gio hen
- BR-F06-02: Cac moc nhac cau hinh duoc (vd: 48h, 24h, 2h, 30 phut)
- BR-F06-03: Noi dung SMS theo mau template, bao gom: ten benh nhan, ngay gio hen, ten bac si, dia chi phong kham
- BR-F06-04: Khong gui SMS cho lich hen da huy hoac da kham
- BR-F06-05: Khong gui SMS ngoai gio 7:00 - 21:00 (gio Viet Nam)
- BR-F06-06: Gioi han toi da 5 SMS/benh nhan/ngay de tranh spam
- BR-F06-07: SMS phai bao gom link xac nhan (F14) va link huy (F04)
- BR-F06-08: Ghi nhan chi phi SMS cho muc dich bao cao

**FHIR Mapping**:
- `Communication` resource: medium = "sms", payload = noi dung, recipient = Patient reference

**API Endpoints**:
```
POST   /v1/appointments/:id/reminders/sms     # Gui SMS thu cong
GET    /v1/reminders/sms/logs                 # Xem lich su gui SMS
PUT    /v1/reminders/sms/config               # Cau hinh SMS reminder
```

---

### 2.7 F07 - Nhac hen qua Email

**Mo ta**: Tuong tu F06 nhung qua kenh email. Email co the chua nhieu thong tin hon SMS (ban do, huong dan, tai lieu can mang).

**Actor**: System (tu dong), Admin (cau hinh)

**Preconditions**:
- Benh nhan co dia chi email hop le
- Benh nhan dong y nhan thong bao email (consent)

**Postconditions**:
- Email duoc gui thanh cong
- Trang thai gui email duoc ghi nhan

**Business Rules**:
- BR-F07-01: Mac dinh nhac truoc: 48 gio va 24 gio
- BR-F07-02: Email su dung HTML template co brand cua phong kham (multi-tenant branding)
- BR-F07-03: Email bao gom: thong tin lich hen, huong dan di chuyen, tai lieu can mang theo, nut xac nhan/huy/doi lich
- BR-F07-04: Khong gui email cho lich hen da huy
- BR-F07-05: Ho tro attach file (vd: phieu kham truoc, dong y dieu tri)

**API Endpoints**:
```
POST   /v1/appointments/:id/reminders/email   # Gui email thu cong
GET    /v1/reminders/email/logs               # Xem lich su gui email
PUT    /v1/reminders/email/config             # Cau hinh email reminder
```

---

### 2.8 F08 - Danh sach cho (Waitlist)

**Mo ta**: Khi tat ca slot cua bac si/khung gio mong muon da day, benh nhan duoc them vao danh sach cho. Khi co slot trong (do huy hoac doi lich), he thong tu dong thong bao cho benh nhan trong waitlist theo thu tu uu tien.

**Actor**: Receptionist, Patient (qua Portal)

**Preconditions**:
- Benh nhan da co ho so (M1)
- Tat ca slot mong muon da duoc dat

**Postconditions**:
- Benh nhan duoc them vao waitlist voi vi tri/uu tien
- Khi co slot trong, benh nhan dau tien trong waitlist duoc thong bao

**Business Rules**:
- BR-F08-01: Thu tu waitlist dua tren: (1) Muc do uu tien y te, (2) Thoi gian dang ky
- BR-F08-02: Benh nhan co quyen tu xoa minh khoi waitlist
- BR-F08-03: Khi slot trong, thong bao benh nhan dau tien; cho toi da 2 gio de xac nhan; qua 2 gio thi chuyen sang benh nhan tiep theo
- BR-F08-04: Toi da 20 benh nhan/waitlist cho 1 bac si/ngay (cau hinh duoc)
- BR-F08-05: Waitlist tu dong het hieu luc khi qua ngay hen mong muon
- BR-F08-06: Benh nhan chi duoc o toi da 3 waitlist dong thoi

**API Endpoints**:
```
POST   /v1/waitlists                          # Them benh nhan vao waitlist
GET    /v1/waitlists                          # Lay danh sach waitlist (filter: practitioner, date, status)
DELETE /v1/waitlists/:id                      # Xoa khoi waitlist
PUT    /v1/waitlists/:id/promote              # Chuyen benh nhan len vi tri uu tien
```

---

### 2.9 F09 - Dat lich online

**Mo ta**: Benh nhan tu dat lich kham qua website/app patient portal ma khong can goi dien hoac den truc tiep. Giao dien than thien, hien thi slot kha dung realtime.

**Actor**: Patient

**Preconditions**:
- Benh nhan co tai khoan tren Patient Portal (M12)
- Phong kham bat tinh nang dat lich online (cau hinh)

**Postconditions**:
- Lich hen duoc tao voi trang thai `pending` (cho le tan xac nhan) hoac `booked` (tu dong xac nhan, tuy cau hinh)
- Benh nhan nhan email/SMS xac nhan
- Le tan nhan thong bao co lich hen moi tu online

**Business Rules**:
- BR-F09-01: Phong kham co the bat/tat tinh nang dat lich online
- BR-F09-02: Co the gioi han loai dich vu duoc dat online (vd: chi kham moi va tai kham, khong cho cap cuu)
- BR-F09-03: Co the yeu cau le tan duyet lich online truoc khi xac nhan (pending mode)
- BR-F09-04: Co the gioi han so lich online/ngay (de dam bao cong suat cho walk-in)
- BR-F09-05: Hien thi chi slot kha dung (da tru di slot da dat va slot offline-only)
- BR-F09-06: Benh nhan moi (chua co ho so) co the dat lich va dang ky dong thoi
- BR-F09-07: Rate limiting: toi da 5 lan dat lich/benh nhan/ngay de chong abuse
- BR-F09-08: CAPTCHA bat buoc cho dat lich online

**API Endpoints**:
```
GET    /v1/public/locations                   # Danh sach co so (public)
GET    /v1/public/practitioners               # Danh sach bac si (public, filtered)
GET    /v1/public/availability                # Slot kha dung (public)
POST   /v1/public/appointments                # Dat lich (public, rate-limited)
```

---

### 2.10 F10 - Quan ly hang doi

**Mo ta**: Quan ly so thu tu cho kham tai phong kham. Bao gom phat so, goi so tren man hinh, va theo doi thoi gian cho.

**Actor**: Receptionist, Nurse, Doctor

**Preconditions**:
- Benh nhan da check-in (F15)

**Postconditions**:
- Benh nhan co so thu tu trong hang doi
- Man hinh goi so cap nhat realtime
- Thoi gian cho duoc ghi nhan

**Business Rules**:
- BR-F10-01: So thu tu tu dong tang theo thu tu check-in trong ngay
- BR-F10-02: Hang doi rieng cho tung bac si/phong kham
- BR-F10-03: Ho tro uu tien: cap cuu > nguoi gia (>= 65 tuoi) > tre em (< 6 tuoi) > phu nu co thai > thuong
- BR-F10-04: Bac si/dieu duong co the goi so tiep theo (next), goi lai (recall), hoac bo qua (skip)
- BR-F10-05: Khi goi so, he thong phat am ten benh nhan tren man hinh va loa (TTS - text to speech, optional)
- BR-F10-06: Neu benh nhan khong co mat sau 3 lan goi (moi lan cach 2 phut), chuyen xuong cuoi hang doi
- BR-F10-07: Hang doi reset moi ngay luc 00:00
- BR-F10-08: Hien thi thoi gian cho trung binh de benh nhan du tinh
- BR-F10-09: Realtime update qua WebSocket/SSE

**Validation Rules**:
- VR-F10-01: Moi benh nhan chi co 1 so thu tu dang hoat dong tai 1 thoi diem

**API Endpoints**:
```
POST   /v1/queues                             # Them benh nhan vao hang doi (tu dong khi check-in)
GET    /v1/queues                             # Lay hang doi (filter: practitioner, location, date)
PUT    /v1/queues/:id/call                    # Goi so
PUT    /v1/queues/:id/recall                  # Goi lai
PUT    /v1/queues/:id/skip                    # Bo qua
PUT    /v1/queues/:id/complete                # Hoan thanh (benh nhan vao phong kham)
GET    /v1/queues/display                     # Man hinh goi so (WebSocket endpoint)
GET    /v1/queues/stats                       # Thong ke hang doi hien tai (tong cho, trung binh cho)
```

---

### 2.11 F11 - Tinh trang bac si

**Mo ta**: Hien thi trang thai hien tai cua bac si: dang ranh, dang kham, dang nghi, nghi phep. Giup le tan va benh nhan biet bac si nao co the tiep nhan.

**Actor**: Receptionist, Nurse, Manager, Patient (qua Portal - xem gioi han)

**Preconditions**:
- Bac si da duoc cai dat lich lam viec (F01)

**Postconditions**:
- Trang thai bac si duoc hien thi realtime

**Business Rules**:
- BR-F11-01: Trang thai tu dong cap nhat dua tren: lich lam viec, lich hen hien tai, va trang thai thu cong
- BR-F11-02: Cac trang thai: `available` (ranh), `in_consultation` (dang kham), `on_break` (nghi giai lao), `on_leave` (nghi phep), `off_duty` (het gio lam)
- BR-F11-03: Bac si co the tu chuyen trang thai thu cong (vd: bat dau nghi giai lao)
- BR-F11-04: Trang thai tu dong chuyen `in_consultation` khi bat dau kham (F15 check-in)
- BR-F11-05: Trang thai tu dong chuyen `available` khi ket thuc kham (F16 check-out)
- BR-F11-06: Patient Portal chi hien thi: co lich / khong co lich, khong hien thi trang thai chi tiet

**API Endpoints**:
```
GET    /v1/practitioners/status               # Lay trang thai tat ca bac si
GET    /v1/practitioners/:id/status           # Trang thai 1 bac si
PUT    /v1/practitioners/:id/status           # Cap nhat trang thai thu cong
```

---

### 2.12 F12 - Xep lich da co so

**Mo ta**: Cho phep dat lich hen tai nhieu co so/chi nhanh cua phong kham tu mot giao dien duy nhat. Ho tro bac si lam viec nhieu co so.

**Actor**: Receptionist, Manager, Patient (qua Portal)

**Preconditions**:
- Phong kham co nhieu co so (multi-location) duoc cau hinh (M10)
- Bac si duoc gan vao nhieu co so

**Postconditions**:
- Lich hen duoc tao tai co so cu the

**Business Rules**:
- BR-F12-01: Hien thi slot kha dung cua bac si tai tat ca co so
- BR-F12-02: Benh nhan co the chon co so truoc roi chon bac si, hoac chon bac si truoc roi chon co so
- BR-F12-03: Kiem tra khong duoc trung lich bac si giua cac co so (ke ca thoi gian di chuyen)
- BR-F12-04: Cau hinh thoi gian di chuyen giua cac co so (buffer time)
- BR-F12-05: Moi co so co the co gia dich vu khac nhau

**API Endpoints**:
```
GET    /v1/appointments/multi-location/availability  # Slot kha dung da co so
```

---

### 2.13 F13 - Lich hen dinh ky

**Mo ta**: Tu dong tao chuoi lich hen tai kham dinh ky cho benh nhan mac benh man tinh hoac can theo doi dai han.

**Actor**: Doctor, Receptionist

**Preconditions**:
- Benh nhan da co lich hen dau tien hoac dang trong qua trinh dieu tri

**Postconditions**:
- Chuoi lich hen dinh ky duoc tao
- Moi lich hen trong chuoi co trang thai rieng

**Business Rules**:
- BR-F13-01: Ho tro tan suat: hang tuan, 2 tuan, hang thang, 2 thang, 3 thang, 6 thang, hang nam, tuy chinh
- BR-F13-02: Gioi han toi da so lich trong 1 chuoi: 52 lich (1 nam)
- BR-F13-03: Cac lich hen trong chuoi co the duoc huy/doi rieng le
- BR-F13-04: Neu slot dang ky khong kha dung, he thong de xuat slot gan nhat
- BR-F13-05: Tu dong gui nhac hen cho tung lich trong chuoi (ap dung F06, F07)
- BR-F13-06: Lien ket voi ke hoach dieu tri (M3 #15) de dong bo tan suat tai kham
- BR-F13-07: Khi bac si thay doi lich lam viec, canh bao cac lich dinh ky bi anh huong
- BR-F13-08: Ho tro end date hoac so lan (vd: 6 lan tai kham)

**API Endpoints**:
```
POST   /v1/appointments/recurring             # Tao chuoi lich hen dinh ky
GET    /v1/appointments/recurring/:seriesId   # Lay thong tin chuoi
PUT    /v1/appointments/recurring/:seriesId   # Cap nhat toan bo chuoi
DELETE /v1/appointments/recurring/:seriesId   # Huy toan bo chuoi
```

---

### 2.14 F14 - Xac nhan lich hen

**Mo ta**: Benh nhan xac nhan se den kham qua SMS link, email link, hoac app. Giup phong kham du bao luong benh nhan chinh xac hon.

**Actor**: Patient

**Preconditions**:
- Lich hen o trang thai `booked`
- Benh nhan nhan duoc thong bao nhac hen (F06/F07)

**Postconditions**:
- Trang thai lich hen chuyen thanh `confirmed`
- Le tan thay duoc lich hen da xac nhan

**Business Rules**:
- BR-F14-01: Link xac nhan co thoi han (24 gio)
- BR-F14-02: Link xac nhan la one-time use + signed token (bao mat)
- BR-F14-03: Benh nhan co the xac nhan hoac huy tu link
- BR-F14-04: Neu benh nhan khong xac nhan truoc 2 gio, gui nhac lan cuoi
- BR-F14-05: Lich hen chua xac nhan van duoc giu slot (khong tu dong huy)
- BR-F14-06: Thong ke ty le xac nhan phuc vu bao cao (F17)

**API Endpoints**:
```
POST   /v1/appointments/:id/confirm           # Xac nhan lich hen
GET    /v1/public/appointments/confirm/:token # Xac nhan qua link (public, token-based)
```

---

### 2.15 F15 - Check-in benh nhan

**Mo ta**: Ghi nhan benh nhan da co mat tai phong kham. Day la buoc khoi dong luot kham, chuyen benh nhan vao hang doi.

**Actor**: Receptionist, Nurse, Patient (tu check-in qua kiosk/app)

**Preconditions**:
- Benh nhan co lich hen trong ngay hoac la walk-in
- Benh nhan chua check-in cho lich hen nay

**Postconditions**:
- Trang thai lich hen chuyen thanh `arrived`
- Benh nhan duoc them vao hang doi (F10)
- Thoi diem check-in duoc ghi nhan
- Encounter duoc tao tu dong hoac chuan bi tao (M3)

**Business Rules**:
- BR-F15-01: Ho tro check-in cho benh nhan co hen va walk-in (khong co hen)
- BR-F15-02: Walk-in benh nhan duoc yeu cau dang ky lich hen ngay (tao lich hen voi trang thai `arrived`)
- BR-F15-03: Check-in chi duoc thuc hien trong khoang: 60 phut truoc gio hen den gio hen + 30 phut (cau hinh duoc)
- BR-F15-04: Xac minh benh nhan: quet QR (M1 #24), quet CCCD, hoac tim kiem bang ten/ma benh nhan
- BR-F15-05: Hien thi canh bao di ung, ghi chu dac biet khi check-in
- BR-F15-06: Kiem tra thong tin bao hiem con hieu luc (M1 #6, #26)
- BR-F15-07: Tu dong hoi cap nhat thong tin neu ho so qua 6 thang chua cap nhat
- BR-F15-08: In so thu tu cho benh nhan (giay hoac dien tu)
- BR-F15-09: Ghi nhan nguon den: dat lich truoc, walk-in, gioi thieu

**API Endpoints**:
```
POST   /v1/appointments/:id/check-in          # Check-in cho benh nhan co hen
POST   /v1/check-ins                          # Check-in walk-in (tao lich hen + check-in)
GET    /v1/check-ins                          # Danh sach da check-in trong ngay
```

---

### 2.16 F16 - Check-out benh nhan

**Mo ta**: Ket thuc luot kham, chuyen benh nhan sang quy trinh thanh toan hoac hen tai kham.

**Actor**: Receptionist, Nurse

**Preconditions**:
- Benh nhan dang o trang thai `in_consultation` hoac `arrived`
- Bac si da hoan thanh ghi nhan lam sang (khuyen nghi nhung khong bat buoc)

**Postconditions**:
- Trang thai lich hen chuyen thanh `fulfilled`
- Encounter duoc dong (M3)
- Hoa don duoc tao (M7)
- De xuat hen tai kham neu bac si chi dinh (F13)

**Business Rules**:
- BR-F16-01: Canh bao neu bac si chua hoan thanh ghi nhan lam sang (SOAP note)
- BR-F16-02: Tu dong tinh tong chi phi dich vu da su dung
- BR-F16-03: Ghi nhan thoi gian kham thuc te (tu check-in den check-out)
- BR-F16-04: Hoi benh nhan ve muc do hai long (optional, rating 1-5)
- BR-F16-05: Neu bac si chi dinh tai kham, de xuat tao lich hen moi (F03 hoac F13)
- BR-F16-06: In bien lai tam tinh truoc khi chuyen sang quay thu

**API Endpoints**:
```
POST   /v1/appointments/:id/check-out         # Check-out benh nhan
```

---

### 2.17 F17 - Phan tich lich hen

**Mo ta**: Thong ke va phan tich du lieu lich hen phuc vu quan ly va toi uu hoa cong suat phong kham.

**Actor**: Manager, Director

**Preconditions**:
- Co du lieu lich hen it nhat 1 thang

**Postconditions**:
- Bao cao duoc tao/hien thi

**Business Rules**:
- BR-F17-01: Cac chi so KPI:
  - Ty le huy lich (cancellation rate)
  - Ty le no-show
  - Ty le tai kham (return visit rate)
  - Thoi gian cho trung binh
  - Thoi gian kham trung binh
  - Ty le su dung slot (slot utilization)
  - Ty le dat lich online vs offline
  - Ty le xac nhan lich hen
- BR-F17-02: Filter theo: khoang thoi gian, bac si, phong kham, co so, loai lich hen
- BR-F17-03: Ho tro xuat bao cao: PDF, Excel
- BR-F17-04: So sanh giua cac giai doan (vd: thang nay vs thang truoc)
- BR-F17-05: Phan tich xu huong theo thoi gian (trend analysis)
- BR-F17-06: Du lieu phan tich tuong thich voi Module 9 (Bao cao & Phan tich)

**API Endpoints**:
```
GET    /v1/appointments/analytics              # Dashboard phan tich
GET    /v1/appointments/analytics/reports      # Xuat bao cao
```

---

### 2.18 F18 - Lich hen dang Calendar

**Mo ta**: Hien thi lich hen duoi dang calendar truc quan voi cac che do xem: ngay, tuan, thang. Ho tro drag-and-drop de doi lich nhanh.

**Actor**: Receptionist, Doctor, Manager

**Preconditions**:
- Khong

**Postconditions**:
- Khong (chi la tinh nang hien thi)

**Business Rules**:
- BR-F18-01: 3 che do xem: ngay (day view), tuan (week view), thang (month view)
- BR-F18-02: Ma mau theo trang thai: xanh la = confirmed, xanh duong = booked, vang = pending, do = cancelled, xam = no-show
- BR-F18-03: Ma mau theo loai lich hen: kham moi, tai kham, cap cuu, telemedicine
- BR-F18-04: Filter theo: bac si, phong kham, loai lich hen, trang thai
- BR-F18-05: Click vao lich hen de xem chi tiet / thao tac nhanh (huy, doi, check-in)
- BR-F18-06: Drag-and-drop de doi lich (ap dung business rules F05)
- BR-F18-07: Hien thi slot trong / slot da dat tren calendar
- BR-F18-08: Ho tro xem lich nhieu bac si dong thoi (side-by-side view)
- BR-F18-09: Responsive tren mobile (hien thi day view tren man hinh nho)

**API Endpoints**:
- Su dung lai API cua F03, F01, F02 voi filter theo date range

---

### 2.19 F19 - Quan ly Slot

**Mo ta**: Cai dat so luong slot kham va thoi luong moi slot cho tung bac si, tung phong kham, tung loai dich vu.

**Actor**: Admin, Manager

**Preconditions**:
- Lich bac si (F01) va lich phong kham (F02) da duoc cai dat

**Postconditions**:
- Slot duoc tao tu dong dua tren cau hinh
- Thay doi slot anh huong den slot tuong lai, khong anh huong slot qua khu

**Business Rules**:
- BR-F19-01: Slot duoc tu dong tao dua tren: gio lam viec cua bac si / thoi luong kham
- BR-F19-02: Thoi luong slot mac dinh: 15 phut, 20 phut, hoac 30 phut (cau hinh theo bac si/dich vu)
- BR-F19-03: Cho phep tao slot thu cong (override tu dong)
- BR-F19-04: Cho phep khoa/mo slot cu the (vd: khoa slot 11:00-12:00 de bac si hop)
- BR-F19-05: Slot co trang thai: `free`, `busy`, `busy-unavailable`, `busy-tentative`, `entered-in-error`
- BR-F19-06: Ho tro overbooking co kiem soat: toi da 2 benh nhan/slot cho truong hop dac biet (cau hinh duoc)
- BR-F19-07: Thoi gian nghi giua cac slot (buffer): 0-15 phut (cau hinh duoc)

**FHIR Mapping**:
```
Slot {
  schedule: Reference(Schedule),
  status: "free" | "busy" | "busy-unavailable" | "busy-tentative" | "entered-in-error",
  start: "2026-03-20T09:00:00+07:00",
  end: "2026-03-20T09:30:00+07:00",
  overbooked: false,
  comment: "Ghi chu"
}
```

**API Endpoints**:
```
GET    /v1/slots                              # Lay danh sach slot (filter: schedule, date, status)
POST   /v1/slots                              # Tao slot thu cong
PUT    /v1/slots/:id                          # Cap nhat slot (khoa/mo)
PUT    /v1/slots/:id/block                    # Khoa slot
PUT    /v1/slots/:id/unblock                  # Mo khoa slot
POST   /v1/slots/generate                     # Tao slot tu dong tu lich bac si
```

---

### 2.20 F20 - Phat hien xung dot

**Mo ta**: Tu dong phat hien va canh bao khi co xung dot lich giua bac si, phong kham, hoac benh nhan.

**Actor**: System (tu dong), Receptionist (nhan canh bao)

**Preconditions**:
- Khong (chay tu dong khi dat/doi lich)

**Postconditions**:
- Canh bao xung dot duoc hien thi
- Nguoi dung quyet dinh xu ly xung dot

**Business Rules**:
- BR-F20-01: Kiem tra xung dot truoc khi tao lich hen (realtime validation)
- BR-F20-02: Cac loai xung dot:
  - Bac si trung lich (double-booking)
  - Phong kham trung lich
  - Benh nhan trung lich
  - Bac si ngoai gio lam viec
  - Phong kham ngoai gio hoat dong
  - Bac si dang nghi phep
- BR-F20-03: Muc do xung dot: `error` (khong cho phep), `warning` (cho phep nhung canh bao)
- BR-F20-04: Bac si trung lich = error (khong cho phep)
- BR-F20-05: Benh nhan trung lich = warning (cho phep nhung canh bao -- benh nhan co the kham nhieu chuyen khoa)
- BR-F20-06: Overbooking = warning neu duoi gioi han overbooking (F19)

**API Endpoints**:
```
POST   /v1/appointments/conflicts/check       # Kiem tra xung dot truoc khi dat lich
```

---

### 2.21 F21 - Ghi chu lich hen

**Mo ta**: Cho phep them ghi chu, yeu cau dac biet cua benh nhan vao lich hen.

**Actor**: Receptionist, Doctor, Nurse, Patient (qua Portal)

**Preconditions**:
- Lich hen ton tai

**Postconditions**:
- Ghi chu duoc luu vao lich hen

**Business Rules**:
- BR-F21-01: Ho tro 2 loai ghi chu: (1) Note cho nhan vien y te (noi bo), (2) Huong dan cho benh nhan (patient instruction)
- BR-F21-02: Ghi chu noi bo: chi nhan vien y te thay
- BR-F21-03: Huong dan benh nhan: hien thi cho benh nhan qua SMS/email/portal
- BR-F21-04: Ghi chu toi da 1000 ky tu
- BR-F21-05: Luu lich su chinh sua ghi chu (audit trail)
- BR-F21-06: Canh bao ghi chu dac biet hien thi noi bat (vd: benh nhan can xe lan, can phien dich)

**FHIR Mapping**:
- `Appointment.comment`: ghi chu noi bo
- `Appointment.patientInstruction`: huong dan benh nhan

**API Endpoints**:
```
PUT    /v1/appointments/:id/notes             # Cap nhat ghi chu
GET    /v1/appointments/:id/notes             # Lay ghi chu
```

---

### 2.22 F22 - Phan loai lich hen

**Mo ta**: Phan loai lich hen theo loai dich vu kham de ap dung thoi luong, quy trinh, va gia phu hop.

**Actor**: Receptionist, Doctor, Admin (cau hinh)

**Preconditions**:
- Danh muc loai lich hen da duoc cau hinh

**Postconditions**:
- Lich hen duoc gan loai phu hop
- Thoi luong kham tu dong dieu chinh theo loai

**Business Rules**:
- BR-F22-01: Cac loai lich hen mac dinh:
  - `new_visit` - Kham moi (lan dau)
  - `follow_up` - Tai kham
  - `emergency` - Cap cuu
  - `consultation` - Tu van
  - `telemedicine` - Kham tu xa
  - `procedure` - Thu thuat
  - `health_check` - Kham suc khoe tong quat
  - `vaccination` - Tiem chung
- BR-F22-02: Admin co the tao them loai lich hen tuy chinh
- BR-F22-03: Moi loai co thoi luong mac dinh (F23) va gia mac dinh (M7)
- BR-F22-04: Moi loai co ma mau rieng tren calendar (F18)
- BR-F22-05: Phan loai anh huong den thu tu uu tien trong hang doi (F10)

**API Endpoints**:
```
GET    /v1/appointment-types                  # Lay danh sach loai lich hen
POST   /v1/appointment-types                  # Tao loai lich hen moi
PUT    /v1/appointment-types/:id              # Cap nhat loai lich hen
```

---

### 2.23 F23 - Thoi luong kham

**Mo ta**: Cai dat thoi gian kham mac dinh cho tung loai lich hen, tung bac si, tung chuyen khoa.

**Actor**: Admin, Manager

**Preconditions**:
- Loai lich hen da duoc cau hinh (F22)

**Postconditions**:
- Thoi luong kham duoc ap dung khi tao lich hen va tao slot

**Business Rules**:
- BR-F23-01: Thoi luong mac dinh theo loai:
  - Kham moi: 30 phut
  - Tai kham: 15 phut
  - Cap cuu: 60 phut (khong gioi han)
  - Tu van: 20 phut
  - Telemedicine: 20 phut
  - Thu thuat: 45 phut
  - Kham suc khoe: 60 phut
  - Tiem chung: 15 phut
- BR-F23-02: Thoi luong co the override theo bac si (vd: bac si A kham moi 45 phut)
- BR-F23-03: Thoi luong phai la boi so cua 5 phut
- BR-F23-04: Thoi luong toi thieu: 5 phut, toi da: 240 phut

**API Endpoints**:
```
GET    /v1/appointment-durations              # Lay cau hinh thoi luong
PUT    /v1/appointment-durations              # Cap nhat cau hinh thoi luong
```

---

### 2.24 F24 - Theo doi No-show

**Mo ta**: Ghi nhan va theo doi benh nhan vang mat khong bao truoc (no-show). Phuc vu phan tich va ap dung chinh sach.

**Actor**: Receptionist, System (tu dong)

**Preconditions**:
- Lich hen da qua gio kham ma benh nhan chua check-in

**Postconditions**:
- Lich hen duoc danh dau `noshow`
- No-show count cua benh nhan tang len
- Slot duoc giai phong

**Business Rules**:
- BR-F24-01: He thong tu dong danh dau no-show sau gio hen + X phut (X cau hinh duoc, mac dinh: 30 phut) neu benh nhan chua check-in
- BR-F24-02: Le tan co the thu cong danh dau no-show hoac dao nguoc (neu benh nhan den tre)
- BR-F24-03: Ghi nhan so lan no-show cua benh nhan (lifetime count)
- BR-F24-04: Canh bao khi dat lich neu benh nhan co >= 3 lan no-show
- BR-F24-05: Phong kham co the cau hinh chinh sach: sau 5 lan no-show, yeu cau dat coc hoac khong cho dat online
- BR-F24-06: Gui SMS thong bao da ghi nhan no-show cho benh nhan
- BR-F24-07: No-show lien tuc 3 lan => tu dong flag benh nhan de le tan xac nhan khi dat lich

**API Endpoints**:
```
PUT    /v1/appointments/:id/noshow            # Danh dau no-show
PUT    /v1/appointments/:id/noshow/reverse    # Dao nguoc no-show
GET    /v1/patients/:id/noshow-history        # Lich su no-show cua benh nhan
```

---

### 2.25 F25 - Hen kham tu xa (Telemedicine Scheduling)

**Mo ta**: Dat lich hen kham tu xa qua video call. Tich hop voi Module 11 (Kham tu xa) de tao phong kham ao.

**Actor**: Receptionist, Doctor, Patient (qua Portal)

**Preconditions**:
- Bac si duoc phep kham tu xa (cap phep cau hinh)
- Phong kham bat tinh nang telemedicine

**Postconditions**:
- Lich hen telemedicine duoc tao
- Link phong kham ao duoc tao va gui cho benh nhan va bac si
- Dong y kham tu xa (consent) duoc yeu cau tu benh nhan

**Business Rules**:
- BR-F25-01: Loai lich hen = `telemedicine`
- BR-F25-02: Benh nhan phai dong y consent kham tu xa truoc khi dat lich (M1 #14)
- BR-F25-03: Link phong kham ao tu dong gui truoc 15 phut khi bat dau
- BR-F25-04: Lich hen telemedicine co the co gia khac lich hen truc tiep
- BR-F25-05: Chi cho phep dat lich telemedicine cho cac benh ly duoc phep kham tu xa theo TT 30/2023/TT-BYT
- BR-F25-06: Bac si phai co chung chi hanh nghe con hieu luc de kham tu xa
- BR-F25-07: Luu tru thong tin ky thuat: thiet bi, ket noi, phien ban app cua benh nhan

**API Endpoints**:
```
POST   /v1/appointments/telemedicine          # Dat lich kham tu xa
GET    /v1/appointments/:id/telemedicine-link # Lay link phong kham ao
```

---

### 2.26 F26 - Dat nhieu bac si

**Mo ta**: Hen kham voi nhieu bac si/chuyen khoa trong 1 luot den phong kham. He thong toi uu thu tu kham de giam thoi gian cho.

**Actor**: Receptionist, Doctor

**Preconditions**:
- Benh nhan can kham nhieu chuyen khoa
- Cac bac si co slot kha dung

**Postconditions**:
- Nhieu lich hen duoc tao va lien ket trong 1 nhom (appointment group)
- Benh nhan co 1 ma QR/so thu tu chung

**Business Rules**:
- BR-F26-01: Tao nhom lich hen (appointment group) voi 1 group ID
- BR-F26-02: He thong toi uu thu tu kham de giam thoi gian cho tong
- BR-F26-03: Canh bao xung dot giua cac lich hen trong nhom
- BR-F26-04: Check-in 1 lan cho toan bo nhom
- BR-F26-05: Check-out khi hoan thanh lich hen cuoi cung trong nhom
- BR-F26-06: Huy 1 lich hen trong nhom khong anh huong cac lich hen khac
- BR-F26-07: Toi da 5 bac si trong 1 nhom lich hen

**API Endpoints**:
```
POST   /v1/appointment-groups                 # Tao nhom lich hen
GET    /v1/appointment-groups/:groupId        # Lay thong tin nhom
PUT    /v1/appointment-groups/:groupId        # Cap nhat nhom
```

---

### 2.27 F27 - Dashboard lich hen

**Mo ta**: Man hinh tong quan lich hen trong ngay cho le tan va quan ly. Hien thi cac so lieu quan trong va danh sach lich hen.

**Actor**: Receptionist, Manager, Director

**Preconditions**:
- Khong

**Postconditions**:
- Khong (chi la tinh nang hien thi)

**Business Rules**:
- BR-F27-01: Hien thi realtime cac so lieu:
  - Tong lich hen trong ngay
  - Da den (checked-in)
  - Dang cho
  - Dang kham
  - Da kham xong
  - Da huy
  - No-show
  - Thoi gian cho trung binh hien tai
- BR-F27-02: Danh sach lich hen sap toi (next 2 hours)
- BR-F27-03: Canh bao: benh nhan cho qua lau (> 30 phut), bac si tre gio
- BR-F27-04: Quick actions: check-in, goi so, huy lich
- BR-F27-05: Filter theo bac si, phong kham
- BR-F27-06: Auto-refresh moi 30 giay hoac realtime qua WebSocket

**API Endpoints**:
```
GET    /v1/appointments/dashboard              # Dashboard tong quan
GET    /v1/appointments/dashboard/upcoming     # Lich hen sap toi
```

---

### 2.28 F28 - Theo doi trang thai

**Mo ta**: Theo doi va hien thi trang thai cua lich hen theo toan bo vong doi.

**Actor**: Receptionist, Nurse, Doctor, Manager

**Preconditions**:
- Lich hen ton tai

**Postconditions**:
- Trang thai duoc cap nhat va hien thi

**Business Rules**:
- BR-F28-01: Cac trang thai lich hen (FHIR AppointmentStatus):
  - `proposed` - De xuat (tu waitlist)
  - `pending` - Cho xac nhan (tu dat lich online)
  - `booked` - Da dat
  - `confirmed` - Da xac nhan (benh nhan xac nhan)
  - `arrived` - Da den (check-in)
  - `in_consultation` - Dang kham
  - `fulfilled` - Da hoan thanh (check-out)
  - `cancelled` - Da huy
  - `noshow` - Vang mat
  - `entered-in-error` - Nhap sai
- BR-F28-02: Luo trang thai hop le (state machine):
  ```
  proposed -> pending -> booked -> confirmed -> arrived -> in_consultation -> fulfilled
  proposed -> cancelled
  pending -> cancelled
  booked -> cancelled | noshow
  confirmed -> cancelled | noshow | arrived
  arrived -> in_consultation -> fulfilled
  * -> entered-in-error
  ```
- BR-F28-03: Khong duoc quay lai trang thai truoc (ngoai tru entered-in-error)
- BR-F28-04: Moi chuyen doi trang thai phai ghi audit log (ai, luc nao, tu trang thai nao sang trang thai nao)
- BR-F28-05: Thong bao benh nhan khi trang thai thay doi (cau hinh duoc)

**API Endpoints**:
```
PUT    /v1/appointments/:id/status            # Cap nhat trang thai
GET    /v1/appointments/:id/status-history    # Lich su trang thai
```

---

### 2.29 F29 - Quan ly cong suat

**Mo ta**: Gioi han so benh nhan toi da moi ngay/moi khung gio cho tung bac si va tung phong kham de dam bao chat luong kham.

**Actor**: Admin, Manager

**Preconditions**:
- Bac si va phong kham da duoc cau hinh

**Postconditions**:
- Gioi han cong suat duoc ap dung khi dat lich

**Business Rules**:
- BR-F29-01: Gioi han cong suat co the dat theo: bac si/ngay, phong kham/ngay, co so/ngay
- BR-F29-02: Khi dat gioi han, khong cho dat them lich khi da dat gioi han (ngoai tru cap cuu)
- BR-F29-03: Hien thi canh bao khi cong suat dat 80% va 90%
- BR-F29-04: Bao gom ca benh nhan co hen va walk-in
- BR-F29-05: Cho phep override boi Manager/Director voi ghi nhan ly do
- BR-F29-06: Khong tinh benh nhan da huy hoac no-show vao cong suat

**API Endpoints**:
```
GET    /v1/capacity                           # Lay cau hinh cong suat
PUT    /v1/capacity                           # Cap nhat cau hinh cong suat
GET    /v1/capacity/utilization               # Xem ty le su dung cong suat hien tai
```

---

### 2.30 F30 - Bao cao lich hen

**Mo ta**: Bao cao chi tiet hoat dong lich hen theo bac si, phong kham, khoang thoi gian. Xuat duoc PDF/Excel.

**Actor**: Manager, Director

**Preconditions**:
- Co du lieu lich hen

**Postconditions**:
- Bao cao duoc tao va xuat file

**Business Rules**:
- BR-F30-01: Cac loai bao cao:
  - Bao cao lich hen theo bac si (so luot, ty le huy, ty le no-show)
  - Bao cao lich hen theo phong kham/co so
  - Bao cao lich hen theo loai dich vu
  - Bao cao thoi gian cho trung binh
  - Bao cao cong suat su dung
  - Bao cao dat lich online vs offline
  - Bao cao hieu suat le tan (so benh nhan xu ly/ngay)
- BR-F30-02: Filter: khoang thoi gian, bac si, phong kham, co so, loai lich hen
- BR-F30-03: Dinh dang xuat: PDF, Excel (XLSX), CSV
- BR-F30-04: Ho tro gui bao cao tu dong qua email dinh ky (hang ngay, hang tuan, hang thang)
- BR-F30-05: Bao cao tuan thu: so lich hen kham tu xa theo TT 30/2023/TT-BYT
- BR-F30-06: Du lieu bao cao dong bo voi Module 9 (Bao cao & Phan tich)

**API Endpoints**:
```
GET    /v1/appointments/reports                # Lay bao cao
POST   /v1/appointments/reports/export        # Xuat bao cao (PDF/Excel)
POST   /v1/appointments/reports/schedule      # Cai dat gui bao cao tu dong
```

---

## 3. Data Model

### 3.1 Entity Relationship Overview

```
Organization (M10)
  |
  +-- Location (co so / phong kham)
  |     |
  |     +-- OperatingHours
  |     +-- SpecialDay
  |     +-- Room
  |
  +-- Practitioner (M10)
        |
        +-- Schedule (lich lam viec)
        |     |
        |     +-- Leave (nghi phep)
        |     +-- Slot (khung gio kham)
        |           |
        |           +-- Appointment (lich hen)
        |                 |
        |                 +-- AppointmentNote (ghi chu)
        |                 +-- AppointmentStatusHistory (lich su trang thai)
        |                 +-- AppointmentReminder (nhac hen)
        |
        +-- PractitionerStatus (trang thai hien tai)

Patient (M1)
  |
  +-- Appointment
  +-- WaitlistEntry
  +-- NoShowRecord
  +-- QueueEntry

AppointmentGroup
  |
  +-- Appointment (1..N)

RecurringAppointmentSeries
  |
  +-- Appointment (1..N)

AppointmentType (danh muc loai lich hen)
CapacityConfig (cau hinh cong suat)
ReminderConfig (cau hinh nhac hen)
```

### 3.2 Cac Entity chinh va Attributes

#### 3.2.1 Schedule (Lich lam viec)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier (multi-tenant isolation) |
| practitioner_id | UUID | Co | FK -> Practitioner |
| location_id | UUID | Co | FK -> Location |
| day_of_week | SMALLINT (0-6) | Co | 0=CN, 1=T2... 6=T7 |
| start_time | TIME | Co | Gio bat dau |
| end_time | TIME | Co | Gio ket thuc |
| slot_duration_minutes | SMALLINT | Co | Thoi luong slot (phut) |
| buffer_minutes | SMALLINT | Co | Thoi gian nghi giua slot |
| is_recurring | BOOLEAN | Co | Lich dinh ky? |
| recurrence_pattern | JSONB | Khong | Pattern dinh ky |
| effective_from | DATE | Co | Hieu luc tu ngay |
| effective_to | DATE | Khong | Hieu luc den ngay |
| is_active | BOOLEAN | Co | Trang thai hoat dong |
| created_at | TIMESTAMPTZ | Co | Thoi diem tao |
| updated_at | TIMESTAMPTZ | Co | Thoi diem cap nhat |
| created_by | UUID | Co | Nguoi tao |

#### 3.2.2 Slot (Khung gio kham)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| schedule_id | UUID | Co | FK -> Schedule |
| practitioner_id | UUID | Co | FK -> Practitioner |
| location_id | UUID | Co | FK -> Location |
| start_time | TIMESTAMPTZ | Co | Thoi gian bat dau |
| end_time | TIMESTAMPTZ | Co | Thoi gian ket thuc |
| status | ENUM | Co | free, busy, busy-unavailable, busy-tentative, entered-in-error |
| is_overbooked | BOOLEAN | Co | Da overbooking? |
| overbooking_count | SMALLINT | Co | So benh nhan overbooking |
| is_blocked | BOOLEAN | Co | Bi khoa thu cong? |
| block_reason | VARCHAR(500) | Khong | Ly do khoa |
| created_at | TIMESTAMPTZ | Co | Thoi diem tao |

**Index**: (tenant_id, practitioner_id, start_time), (tenant_id, location_id, start_time, status)

#### 3.2.3 Appointment (Lich hen)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| appointment_number | VARCHAR(20) | Co | Ma lich hen (YYYYMMDD-XXXX) |
| patient_id | UUID | Co | FK -> Patient |
| practitioner_id | UUID | Co | FK -> Practitioner |
| location_id | UUID | Co | FK -> Location |
| slot_id | UUID | Khong | FK -> Slot |
| appointment_type_id | UUID | Co | FK -> AppointmentType |
| appointment_group_id | UUID | Khong | FK -> AppointmentGroup |
| recurring_series_id | UUID | Khong | FK -> RecurringAppointmentSeries |
| status | ENUM | Co | proposed, pending, booked, confirmed, arrived, in_consultation, fulfilled, cancelled, noshow, entered_in_error |
| priority | SMALLINT | Co | 0=routine, 1=urgent, 9=emergency |
| start_time | TIMESTAMPTZ | Co | Thoi gian bat dau hen |
| end_time | TIMESTAMPTZ | Co | Thoi gian ket thuc hen |
| duration_minutes | SMALLINT | Co | Thoi luong kham (phut) |
| reason_for_visit | TEXT | Co | Ly do kham / trieu chung |
| reason_code | VARCHAR(20) | Khong | Ma SNOMED CT cho ly do |
| comment | TEXT | Khong | Ghi chu noi bo |
| patient_instruction | TEXT | Khong | Huong dan cho benh nhan |
| source | ENUM | Co | walk_in, phone, online, referral, recurring |
| check_in_time | TIMESTAMPTZ | Khong | Thoi diem check-in |
| check_out_time | TIMESTAMPTZ | Khong | Thoi diem check-out |
| actual_start_time | TIMESTAMPTZ | Khong | Thoi diem bat dau kham thuc te |
| actual_end_time | TIMESTAMPTZ | Khong | Thoi diem ket thuc kham thuc te |
| cancellation_reason | TEXT | Khong | Ly do huy |
| cancelled_by | UUID | Khong | Nguoi huy |
| cancelled_at | TIMESTAMPTZ | Khong | Thoi diem huy |
| reschedule_count | SMALLINT | Co | So lan doi lich (mac dinh 0) |
| encounter_id | UUID | Khong | FK -> Encounter (M3) |
| is_telemedicine | BOOLEAN | Co | Lich hen kham tu xa? |
| telemedicine_link | VARCHAR(500) | Khong | Link phong kham ao |
| satisfaction_rating | SMALLINT | Khong | Diem hai long (1-5) |
| created_at | TIMESTAMPTZ | Co | Thoi diem tao |
| updated_at | TIMESTAMPTZ | Co | Thoi diem cap nhat |
| created_by | UUID | Co | Nguoi tao |

**Index**: (tenant_id, patient_id, start_time), (tenant_id, practitioner_id, start_time), (tenant_id, status, start_time), (tenant_id, appointment_number)

**Unique**: (tenant_id, appointment_number)

#### 3.2.4 AppointmentStatusHistory

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| appointment_id | UUID | Co | FK -> Appointment |
| from_status | ENUM | Khong | Trang thai truoc |
| to_status | ENUM | Co | Trang thai moi |
| changed_by | UUID | Co | Nguoi thay doi |
| changed_at | TIMESTAMPTZ | Co | Thoi diem thay doi |
| reason | TEXT | Khong | Ly do thay doi |

#### 3.2.5 AppointmentType (Loai lich hen)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| code | VARCHAR(50) | Co | Ma loai (new_visit, follow_up...) |
| name | VARCHAR(100) | Co | Ten hien thi |
| default_duration_minutes | SMALLINT | Co | Thoi luong mac dinh |
| color_code | VARCHAR(7) | Co | Ma mau (#HEX) |
| priority_boost | SMALLINT | Co | Diem uu tien them vao hang doi |
| is_online_bookable | BOOLEAN | Co | Cho phep dat online? |
| requires_referral | BOOLEAN | Co | Yeu cau giay gioi thieu? |
| is_active | BOOLEAN | Co | Dang hoat dong? |
| sort_order | SMALLINT | Co | Thu tu hien thi |

#### 3.2.6 QueueEntry (Hang doi)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| queue_number | SMALLINT | Co | So thu tu trong ngay |
| appointment_id | UUID | Co | FK -> Appointment |
| patient_id | UUID | Co | FK -> Patient |
| practitioner_id | UUID | Co | FK -> Practitioner |
| location_id | UUID | Co | FK -> Location |
| queue_date | DATE | Co | Ngay |
| priority | SMALLINT | Co | Uu tien (cao = uu tien hon) |
| status | ENUM | Co | waiting, called, in_progress, completed, skipped |
| called_count | SMALLINT | Co | So lan goi (mac dinh 0) |
| last_called_at | TIMESTAMPTZ | Khong | Lan goi cuoi |
| entered_at | TIMESTAMPTZ | Co | Thoi diem vao hang doi |
| called_at | TIMESTAMPTZ | Khong | Thoi diem duoc goi |
| completed_at | TIMESTAMPTZ | Khong | Thoi diem hoan thanh |
| wait_time_minutes | SMALLINT | Khong | Thoi gian cho (tinh khi complete) |

**Index**: (tenant_id, queue_date, practitioner_id, status), (tenant_id, queue_date, queue_number)

#### 3.2.7 WaitlistEntry (Danh sach cho)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| patient_id | UUID | Co | FK -> Patient |
| practitioner_id | UUID | Co | FK -> Practitioner (mong muon) |
| location_id | UUID | Khong | FK -> Location (mong muon) |
| desired_date | DATE | Co | Ngay mong muon |
| desired_time_range | JSONB | Khong | Khung gio mong muon |
| appointment_type_id | UUID | Co | FK -> AppointmentType |
| priority | SMALLINT | Co | Uu tien (y te) |
| position | SMALLINT | Co | Vi tri trong danh sach |
| status | ENUM | Co | waiting, notified, expired, converted, cancelled |
| notified_at | TIMESTAMPTZ | Khong | Thoi diem thong bao |
| expires_at | TIMESTAMPTZ | Co | Het han |
| reason | TEXT | Khong | Ly do kham |
| created_at | TIMESTAMPTZ | Co | Thoi diem tao |

#### 3.2.8 RecurringAppointmentSeries

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| patient_id | UUID | Co | FK -> Patient |
| practitioner_id | UUID | Co | FK -> Practitioner |
| location_id | UUID | Co | FK -> Location |
| appointment_type_id | UUID | Co | FK -> AppointmentType |
| frequency | ENUM | Co | weekly, biweekly, monthly, bimonthly, quarterly, biannual, annual, custom |
| custom_interval_days | SMALLINT | Khong | So ngay giua cac lan (neu custom) |
| start_date | DATE | Co | Ngay bat dau |
| end_date | DATE | Khong | Ngay ket thuc |
| max_occurrences | SMALLINT | Khong | So lan toi da |
| preferred_time | TIME | Co | Gio uu tien |
| total_created | SMALLINT | Co | Tong so lich da tao |
| total_completed | SMALLINT | Co | Tong so lich da kham |
| status | ENUM | Co | active, paused, completed, cancelled |
| created_at | TIMESTAMPTZ | Co | Thoi diem tao |
| created_by | UUID | Co | Nguoi tao |

#### 3.2.9 AppointmentGroup (Nhom lich hen)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| patient_id | UUID | Co | FK -> Patient |
| group_date | DATE | Co | Ngay kham |
| total_appointments | SMALLINT | Co | Tong so lich hen trong nhom |
| status | ENUM | Co | active, partially_completed, completed, cancelled |
| created_at | TIMESTAMPTZ | Co | Thoi diem tao |
| created_by | UUID | Co | Nguoi tao |

#### 3.2.10 NoShowRecord

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| patient_id | UUID | Co | FK -> Patient |
| appointment_id | UUID | Co | FK -> Appointment |
| recorded_at | TIMESTAMPTZ | Co | Thoi diem ghi nhan |
| recorded_by | UUID | Co | Nguoi ghi nhan |
| is_reversed | BOOLEAN | Co | Da dao nguoc? |
| reversed_at | TIMESTAMPTZ | Khong | Thoi diem dao nguoc |
| reversed_by | UUID | Khong | Nguoi dao nguoc |

#### 3.2.11 CapacityConfig (Cau hinh cong suat)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| entity_type | ENUM | Co | practitioner, location, organization |
| entity_id | UUID | Co | FK -> entity tuong ung |
| max_per_day | SMALLINT | Co | So luong toi da/ngay |
| max_per_hour | SMALLINT | Khong | So luong toi da/gio |
| warning_threshold_percent | SMALLINT | Co | Nguong canh bao (%) |
| is_active | BOOLEAN | Co | Dang ap dung? |

#### 3.2.12 ReminderLog (Lich su nhac hen)

| Thuoc tinh | Kieu du lieu | Bat buoc | Mo ta |
|-----------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | Tenant identifier |
| appointment_id | UUID | Co | FK -> Appointment |
| patient_id | UUID | Co | FK -> Patient |
| channel | ENUM | Co | sms, email, push, in_app |
| content | TEXT | Co | Noi dung da gui |
| recipient | VARCHAR(255) | Co | SDT hoac email |
| status | ENUM | Co | pending, sent, delivered, failed |
| sent_at | TIMESTAMPTZ | Khong | Thoi diem gui |
| delivered_at | TIMESTAMPTZ | Khong | Thoi diem nhan |
| failure_reason | TEXT | Khong | Ly do that bai |
| retry_count | SMALLINT | Co | So lan gui lai |
| cost | DECIMAL(10,2) | Khong | Chi phi SMS |

---

## 4. Tong hop Business Rules

### 4.1 Rules chung toan Module

| ID | Rule | Muc do |
|----|------|--------|
| BR-GEN-01 | Moi thao tac phai duoc ghi audit log (ai, lam gi, luc nao, tu IP nao) | Bat buoc |
| BR-GEN-02 | Multi-tenant isolation: moi truy van phai filter theo tenant_id | Bat buoc |
| BR-GEN-03 | Soft delete cho tat ca entity (khong hard delete) | Bat buoc |
| BR-GEN-04 | Timezone mac dinh: Asia/Ho_Chi_Minh (UTC+7) | Bat buoc |
| BR-GEN-05 | Ngon ngu mac dinh: Tieng Viet. Ho tro i18n (Anh) | Bat buoc |
| BR-GEN-06 | Moi entity phai co created_at, updated_at, created_by | Bat buoc |
| BR-GEN-07 | Pagination mac dinh: 20 items/page, toi da 100 items/page | Bat buoc |
| BR-GEN-08 | API response time < 500ms cho cac thao tac CRUD thong thuong | Bat buoc |

### 4.2 Rules ve State Machine (Trang thai lich hen)

| Trang thai hien tai | Chuyen duoc sang | Actor co quyen |
|---------------------|------------------|----------------|
| proposed | pending, booked, cancelled | Receptionist, System |
| pending | booked, cancelled | Receptionist, Manager |
| booked | confirmed, cancelled, noshow | Patient, Receptionist, System |
| confirmed | arrived, cancelled, noshow | Receptionist, Nurse, System |
| arrived | in_consultation | Doctor, Nurse |
| in_consultation | fulfilled | Doctor, Nurse, Receptionist |
| fulfilled | (terminal) | - |
| cancelled | (terminal) | - |
| noshow | arrived (reverse) | Receptionist |
| * | entered_in_error | Admin, Manager |

### 4.3 Rules ve Quyen truy cap (RBAC)

| Chuc nang | Doctor | Nurse | Receptionist | Admin | Manager | Director | Patient |
|-----------|--------|-------|-------------|-------|---------|----------|---------|
| Xem lich bac si | R (cua minh) | R | R | R | R | R | R (gioi han) |
| Quan ly lich bac si | - | - | - | CRU | CRU | R | - |
| Dat lich hen | CR | CR | CRUD | CRUD | CRUD | R | CR (online) |
| Huy lich hen | U (cua minh) | - | U | U | U | - | U (cua minh) |
| Check-in | - | CU | CU | CU | CU | - | - |
| Check-out | U | U | U | U | U | - | - |
| Quan ly hang doi | U | CRU | CRU | CRU | CRU | R | - |
| Xem bao cao | - | - | R (gioi han) | R | R | R | - |
| Cau hinh slot/cong suat | - | - | - | CRU | CRU | R | - |
| Dashboard | R (cua minh) | R (phong minh) | R | R | R | R | - |

(R=Read, C=Create, U=Update, D=Delete)

---

## 5. Mo ta Giao dien chinh (Wireframe Descriptions)

### 5.1 Man hinh Dashboard lich hen (F27)

**Layout**: Full-width, chia thanh 3 phan chinh

**Phan tren - Summary Cards (1 row, 7 cards)**:
- Card 1: Tong lich hen hom nay (so, icon calendar)
- Card 2: Da check-in (so, icon check-circle, mau xanh la)
- Card 3: Dang cho (so, icon clock, mau vang)
- Card 4: Dang kham (so, icon stethoscope, mau xanh duong)
- Card 5: Da kham xong (so, icon check-double, mau xam)
- Card 6: Da huy (so, icon x-circle, mau do)
- Card 7: Thoi gian cho TB (so phut, icon hourglass)

**Phan giua - Danh sach lich hen sap toi (table)**:
- Columns: STT | Gio hen | Benh nhan | Bac si | Loai | Trang thai | Thao tac
- Thao tac nhanh: buttons Check-in, Goi so, Huy
- Ma mau theo trang thai
- Filter bar: chon bac si, chon phong kham, chon trang thai

**Phan duoi - Bieu do nho**:
- Bar chart: so lich hen theo gio (hien thi peak hours)
- Pie chart: phan bo theo loai lich hen

### 5.2 Man hinh Calendar (F18)

**Layout**: Sidebar trai + Calendar chinh

**Sidebar trai**:
- Mini calendar (date picker)
- Filter: chon bac si (multi-select), chon phong kham, chon loai lich hen
- Legend: ma mau theo trang thai

**Calendar chinh**:
- Tab bar: Ngay | Tuan | Thang
- Day view: timeline dung tu 7:00 - 21:00, moi slot la 1 block mau
- Week view: 7 cot (T2-CN), moi cot la timeline nhu day view
- Month view: grid 7x5, moi ngay hien thi so lich hen va dot mau
- Click vao slot trong -> popup dat lich nhanh
- Click vao lich hen -> popup chi tiet voi quick actions
- Drag-and-drop lich hen de doi gio (ap dung validation F05)

### 5.3 Man hinh Dat lich hen (F03)

**Layout**: Form multi-step hoac single page voi sections

**Section 1 - Chon benh nhan**:
- Search box: tim theo ten, ma BN, CCCD, SDT
- Hien thi ket qua tim kiem dang card nho: avatar, ten, tuoi, gioi tinh, ma BN
- Nut "Dang ky benh nhan moi" (mo form M1 inline hoac modal)
- Canh bao hien thi neu benh nhan co: di ung, no-show history, ghi chu dac biet

**Section 2 - Chon dich vu va bac si**:
- Dropdown loai lich hen (F22)
- Dropdown chuyen khoa
- Dropdown bac si (loc theo chuyen khoa, hien thi trang thai kha dung)
- Dropdown co so (neu multi-location)

**Section 3 - Chon thoi gian**:
- Calendar date picker (chi hien thi ngay co slot)
- Grid cac slot kha dung (hien thi theo gio, mau xanh = trong, xam = da dat)
- Thoi luong tu dong dien theo loai lich hen
- Canh bao xung dot (F20) hien thi inline

**Section 4 - Thong tin bo sung**:
- Textarea: ly do kham / trieu chung chinh (bat buoc)
- Textarea: ghi chu cho nhan vien (tuy chon)
- Textarea: huong dan cho benh nhan (tuy chon)
- Checkbox: gui nhac hen SMS / Email

**Nut hanh dong**: "Dat lich" (primary), "Huy bo" (secondary)

### 5.4 Man hinh Check-in (F15)

**Layout**: Chia doi man hinh

**Ben trai - Tim benh nhan**:
- Search box lon, noi bat
- Tab: "Co hen" | "Walk-in"
- Tab "Co hen": danh sach lich hen chua check-in trong ngay, sort theo gio hen
- Tab "Walk-in": form dat lich nhanh + check-in dong thoi
- Quet QR: icon camera de quet QR code benh nhan

**Ben phai - Thong tin benh nhan (khi chon)**:
- Avatar, ten, tuoi, gioi tinh, ma BN
- Canh bao do: di ung, benh nen, ghi chu dac biet
- Thong tin bao hiem: trang thai the, han su dung
- Lich hen hom nay: gio, bac si, loai
- Nut "Check-in" (primary, lon)
- Checkbox: "In so thu tu"

### 5.5 Man hinh Hang doi / Goi so (F10)

**Layout**: Chia lam 2 phan

**Man hinh nhan vien (Receptionist/Nurse view)**:
- Dropdown chon bac si/phong kham
- Danh sach hang doi: STT | Ten BN | Gio check-in | Thoi gian cho | Uu tien | Trang thai
- Nut "Goi tiep" (goi so tiep theo tu dong)
- Nut "Goi lai" (goi lai so hien tai)
- Nut "Bo qua" (skip sang so tiep)
- Realtime update khi bac si hoan thanh kham

**Man hinh hien thi (TV display / Patient-facing)**:
- Font lon, ro rang
- Hien thi: "So XX - [Ten BN] - Moi vao phong [Y]"
- Danh sach 5-10 so dang cho
- Logo phong kham (multi-tenant branding)
- Thoi gian cho uoc tinh

---

## 6. Integration Points

### 6.1 Tich hop noi bo (Inter-Module)

| Diem tich hop | Module | Loai | Mo ta |
|--------------|--------|------|-------|
| Patient lookup | M1 | Synchronous API | Tim kiem, xac minh benh nhan khi dat lich |
| Insurance verification | M1 | Synchronous API | Kiem tra BHYT khi check-in |
| Create Encounter | M3 | Kafka Event | Publish event `appointment.checked_in` -> M3 tao Encounter |
| Create Invoice | M7 | Kafka Event | Publish event `appointment.checked_out` -> M7 tao hoa don |
| User/Role check | M10 | Synchronous API | Kiem tra quyen cua nguoi dung |
| Send SMS | M13 | Kafka Event | Publish event `reminder.sms.send` -> M13 gui SMS |
| Send Email | M13 | Kafka Event | Publish event `reminder.email.send` -> M13 gui email |
| Telemedicine room | M11 | Synchronous API | Tao phong kham ao khi dat lich telemedicine |
| Audit log | M16 | Kafka Event | Publish event `audit.log` -> M16 ghi nhan |

### 6.2 Kafka Events (Publish)

| Event Name | Payload | Consumer |
|-----------|---------|----------|
| `appointment.created` | { appointmentId, patientId, practitionerId, startTime, type } | M3, M7, Notification |
| `appointment.cancelled` | { appointmentId, patientId, reason, cancelledBy } | M7, Notification, Waitlist |
| `appointment.rescheduled` | { appointmentId, patientId, oldTime, newTime } | Notification |
| `appointment.checked_in` | { appointmentId, patientId, practitionerId, checkInTime } | M3 (tao Encounter) |
| `appointment.checked_out` | { appointmentId, patientId, encounterData } | M7 (tao Invoice) |
| `appointment.noshow` | { appointmentId, patientId, scheduledTime } | Notification |
| `appointment.status_changed` | { appointmentId, fromStatus, toStatus, changedBy } | Dashboard, Notification |
| `slot.freed` | { slotId, practitionerId, startTime } | Waitlist Service |
| `queue.called` | { queueId, patientId, queueNumber } | Display Service (WebSocket) |

### 6.3 Kafka Events (Subscribe)

| Event Name | Publisher | Action |
|-----------|----------|--------|
| `practitioner.schedule_changed` | M10 | Cap nhat slot kha dung |
| `practitioner.leave_approved` | M10 | Canh bao lich hen bi anh huong |
| `location.hours_changed` | M10 | Cap nhat lich phong kham |
| `patient.blocked` | M1 | Cap nhat trang thai dat lich online |
| `encounter.completed` | M3 | Tu dong check-out neu chua check-out |

### 6.4 WebSocket Channels

| Channel | Mo ta | Subscriber |
|---------|-------|-----------|
| `ws://queue/{locationId}/display` | Man hinh goi so | TV display, patient app |
| `ws://appointments/{practitionerId}/updates` | Cap nhat lich hen realtime | Doctor dashboard |
| `ws://dashboard/{locationId}/stats` | Thong ke realtime | Receptionist dashboard |

---

## 7. Non-functional Requirements

### 7.1 Performance

| Chi so | Yeu cau | Ghi chu |
|--------|---------|---------|
| API response time | < 500ms (P95) cho CRUD | < 200ms cho GET endpoints |
| Availability check | < 300ms | Tim slot kha dung |
| Calendar render | < 1s | Hien thi calendar thang voi 1000+ lich hen |
| Queue update latency | < 500ms | Realtime qua WebSocket |
| Dashboard refresh | < 2s | Tong hop du lieu realtime |
| Concurrent users | 200+ users/tenant | Dong thoi |
| SMS delivery | < 30s | Tu khi trigger den khi gui |

### 7.2 Scalability

| Chi so | Yeu cau |
|--------|---------|
| Lich hen/ngay/tenant | 10,000+ |
| Slot/thang/bac si | 2,000+ |
| Bac si/tenant | 500+ |
| Co so/tenant | 50+ |

### 7.3 Security

| Yeu cau | Chi tiet |
|---------|---------|
| Authentication | JWT (Keycloak), token expiry 15 phut, refresh token 7 ngay |
| Authorization | RBAC - kiem tra moi API endpoint |
| Multi-tenant isolation | tenant_id filter tren moi query, Row Level Security (RLS) trong PostgreSQL |
| Audit trail | Bat bien (immutable), luu toan bo thay doi, retention 10 nam (TT 46/2018) |
| PHI protection | Thong tin suc khoe benh nhan ma hoa AES-256 at rest |
| Transport security | TLS 1.3+ bat buoc |
| Rate limiting | API public: 100 req/phut/IP. API authenticated: 1000 req/phut/user |
| CSRF protection | CSRF token cho web sessions |
| XSS prevention | Content Security Policy headers, input sanitization |
| SQL injection | Parameterized queries (TypeORM/Prisma) |

### 7.4 Reliability

| Yeu cau | Chi tiet |
|---------|---------|
| Uptime SLA | 99.9% (toi da ~8.7 gio downtime/nam) |
| Backup | Daily full backup, point-in-time recovery |
| Disaster recovery | RTO < 4 gio, RPO < 1 gio |
| Data consistency | ACID transactions cho dat/huy/doi lich |
| Retry mechanism | SMS/Email gui lai toi da 3 lan, backoff 1-5-15 phut |

### 7.5 Compliance (Tuan thu quy dinh)

| Quy dinh | Yeu cau |
|----------|---------|
| ND 13/2023 (PDPD) | Dong y (consent) truoc khi gui SMS/email marketing; DPIA cho module scheduling |
| ND 53/2022 | Du lieu lich hen luu tren server tai Viet Nam |
| TT 46/2018 | Audit trail bat bien, luu tru 10 nam, chu ky so khi can |
| TT 30/2023/TT-BYT | Chi cho phep dat lich telemedicine cho benh ly trong danh muc |
| QCVN 01:2025/BYT | Du lieu lich hen tuong thich voi cau truc thong diep EMR quoc gia |

---

## 8. FHIR R4 Resource Mapping chi tiet

### 8.1 Schedule Resource

```json
{
  "resourceType": "Schedule",
  "id": "schedule-123",
  "meta": {
    "profile": ["http://hl7.org/fhir/StructureDefinition/Schedule"]
  },
  "active": true,
  "serviceType": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/service-type",
          "code": "124",
          "display": "General Practice"
        }
      ]
    }
  ],
  "actor": [
    {
      "reference": "Practitioner/doctor-456",
      "display": "BS. Nguyen Van A"
    },
    {
      "reference": "Location/clinic-789",
      "display": "Phong kham Da khoa ABC - CS1"
    }
  ],
  "planningHorizon": {
    "start": "2026-03-17T08:00:00+07:00",
    "end": "2026-06-17T17:00:00+07:00"
  },
  "comment": "Lich kham sang T2-T6"
}
```

### 8.2 Slot Resource

```json
{
  "resourceType": "Slot",
  "id": "slot-001",
  "schedule": {
    "reference": "Schedule/schedule-123"
  },
  "status": "free",
  "start": "2026-03-20T09:00:00+07:00",
  "end": "2026-03-20T09:30:00+07:00",
  "overbooked": false
}
```

### 8.3 Appointment Resource

```json
{
  "resourceType": "Appointment",
  "id": "apt-001",
  "status": "booked",
  "serviceType": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/service-type",
          "code": "124",
          "display": "General Practice"
        }
      ]
    }
  ],
  "appointmentType": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/v2-0276",
        "code": "FOLLOWUP",
        "display": "Tai kham"
      }
    ]
  },
  "reasonCode": [
    {
      "coding": [
        {
          "system": "http://snomed.info/sct",
          "code": "386661006",
          "display": "Fever"
        }
      ],
      "text": "Sot cao 3 ngay"
    }
  ],
  "priority": 0,
  "start": "2026-03-20T09:00:00+07:00",
  "end": "2026-03-20T09:30:00+07:00",
  "minutesDuration": 30,
  "slot": [
    {
      "reference": "Slot/slot-001"
    }
  ],
  "participant": [
    {
      "actor": {
        "reference": "Patient/patient-001",
        "display": "Nguyen Van B"
      },
      "required": "required",
      "status": "accepted"
    },
    {
      "actor": {
        "reference": "Practitioner/doctor-456",
        "display": "BS. Nguyen Van A"
      },
      "required": "required",
      "status": "accepted"
    },
    {
      "actor": {
        "reference": "Location/room-101",
        "display": "Phong kham 101"
      },
      "required": "required",
      "status": "accepted"
    }
  ],
  "comment": "Benh nhan can xe lan",
  "patientInstruction": "Vui long den truoc 15 phut. Mang theo the BHYT."
}
```

---

## 9. Phan loai MVP vs Post-MVP

### 9.1 MVP (Sprint 4-5, thang 4-5/2026) -- 15 tinh nang

| # | Tinh nang | Sprint | Uu tien | Ly do MVP |
|---|-----------|--------|---------|-----------|
| F01 | Quan ly lich bac si | S4 | Must Have | Co so de tinh slot |
| F02 | Quan ly lich phong kham | S4 | Must Have | Rang buoc gio hoat dong |
| F03 | Dat lich hen | S4 | Must Have | Core feature |
| F04 | Huy lich hen | S5 | Must Have | Core feature |
| F05 | Doi lich hen | S5 | Must Have | Core feature |
| F10 | Quan ly hang doi | S5 | Must Have | Quy trinh cho kham |
| F15 | Check-in benh nhan | S5 | Must Have | Bat dau luot kham |
| F16 | Check-out benh nhan | S5 | Must Have | Ket thuc luot kham |
| F18 | Lich hen dang calendar | S5 | Should Have | Hien thi truc quan |
| F19 | Quan ly slot | S4 | Must Have | Co so cho dat lich |
| F20 | Phat hien xung dot | S4 | Must Have | An toan dat lich |
| F22 | Phan loai lich hen | S4 | Should Have | Phan loai dich vu |
| F28 | Theo doi trang thai | S5 | Should Have | Workflow trang thai |
| F06 | Nhac hen qua SMS | S5 | Should Have | Giam no-show |
| F14 | Xac nhan lich hen | S5 | Should Have | Du bao luong BN |

### 9.2 Post-MVP (sau thang 7/2026) -- 15 tinh nang

| # | Tinh nang | Phase | Uu tien | Ly do Post-MVP |
|---|-----------|-------|---------|----------------|
| F07 | Nhac hen qua Email | Phase 4 | Should Have | SMS du cho MVP |
| F08 | Danh sach cho (Waitlist) | Phase 4 | Should Have | Can co du lieu su dung |
| F09 | Dat lich online | Phase 4 | Should Have | Can Patient Portal (M12) |
| F11 | Tinh trang bac si | Phase 4 | Could Have | Enhancement |
| F12 | Xep lich da co so | Phase 5 | Could Have | Can nhieu co so |
| F13 | Lich hen dinh ky | Phase 4 | Should Have | Can ke hoach dieu tri (M3) |
| F17 | Phan tich lich hen | Phase 5 | Should Have | Can du lieu tich luy |
| F21 | Ghi chu lich hen | Phase 4 | Could Have | Enhancement |
| F23 | Thoi luong kham | Phase 4 | Could Have | Dung mac dinh truoc |
| F24 | Theo doi No-show | Phase 4 | Should Have | Enhancement |
| F25 | Hen kham tu xa | Phase 5 | Could Have | Can M11 Telemedicine |
| F26 | Dat nhieu bac si | Phase 5 | Could Have | Use case nang cao |
| F27 | Dashboard lich hen | Phase 4 | Should Have | Enhancement |
| F29 | Quan ly cong suat | Phase 5 | Could Have | Toi uu hoa |
| F30 | Bao cao lich hen | Phase 5 | Should Have | Can M9 Bao cao |

---

## 10. Acceptance Criteria tong the Module

### 10.1 MVP Acceptance Criteria

| # | Tieu chi | Ket qua mong doi |
|---|---------|------------------|
| AC-01 | Le tan co the dat lich hen cho benh nhan trong < 2 phut | Pass |
| AC-02 | He thong canh bao khi dat lich trung gio bac si | Pass |
| AC-03 | Benh nhan check-in va vao hang doi thanh cong | Pass |
| AC-04 | Man hinh goi so cap nhat realtime | Pass |
| AC-05 | Check-out tao duoc event cho M3 (Encounter) va M7 (Billing) | Pass |
| AC-06 | Calendar hien thi dung lich hen theo ngay/tuan/thang | Pass |
| AC-07 | SMS nhac hen duoc gui truoc 24h va 2h | Pass |
| AC-08 | Huy va doi lich giai phong slot dung | Pass |
| AC-09 | Multi-tenant: 2 tenant khac nhau khong thay du lieu cua nhau | Pass |
| AC-10 | Audit log ghi nhan moi thay doi trang thai lich hen | Pass |
| AC-11 | API response time < 500ms cho tat ca endpoint | Pass |
| AC-12 | RBAC: le tan, bac si, admin co quyen khac nhau dung | Pass |

### 10.2 Kich ban kiem thu chinh (Test Scenarios)

| # | Kich ban | Mo ta |
|---|---------|-------|
| TS-01 | Dat lich thanh cong | Le tan tim BN -> chon bac si -> chon slot -> dat lich -> BN nhan SMS |
| TS-02 | Dat lich trung gio | Le tan dat lich vao slot da co BN khac -> he thong bao loi |
| TS-03 | Huy lich hen | Le tan huy lich -> slot duoc giai phong -> BN nhan thong bao huy |
| TS-04 | Doi lich hen | Le tan doi lich sang slot khac -> slot cu giai phong, slot moi busy |
| TS-05 | Check-in co hen | Le tan quet QR BN -> xac nhan check-in -> BN vao hang doi |
| TS-06 | Check-in walk-in | Le tan tao lich hen nhanh + check-in cho BN khong co hen |
| TS-07 | Goi so | Dieu duong goi so tiep theo -> man hinh hien thi so va ten BN |
| TS-08 | Check-out | BN kham xong -> check-out -> event gui sang Billing |
| TS-09 | No-show tu dong | BN khong den sau 30 phut -> he thong tu dong danh dau no-show |
| TS-10 | Multi-tenant isolation | User tenant A khong truy cap duoc lich hen tenant B |
| TS-11 | Concurrent booking | 2 le tan dat cung slot cung luc -> chi 1 thanh cong, 1 bao loi |
| TS-12 | Bac si nghi phep | Admin dang ky nghi phep bac si -> canh bao lich hen bi anh huong |

---

## 11. Giai thich thuat ngu

| Thuat ngu | Giai thich |
|-----------|-----------|
| Slot | Khung gio kham kha dung cua bac si tai phong kham |
| Check-in | Xac nhan benh nhan da co mat tai phong kham |
| Check-out | Ket thuc luot kham, chuyen sang thanh toan |
| No-show | Benh nhan vang mat khong bao truoc |
| Walk-in | Benh nhan den kham khong dat lich truoc |
| Waitlist | Danh sach cho khi het slot |
| Overbooking | Dat them benh nhan vuot qua so slot (co kiem soat) |
| Recurring | Lich hen dinh ky (lap lai theo chu ky) |
| Buffer time | Thoi gian nghi giua cac slot kham |
| Encounter | Luot kham (duoc tao khi bat dau kham, thuoc M3) |
| Tenant | Phong kham/benh vien -- don vi doc lap trong he thong SaaS |
| FHIR | Fast Healthcare Interoperability Resources -- chuan trao doi du lieu y te |

---

## 12. Phu luc

### 12.1 SMS Template mau

**Nhac hen (24h truoc)**:
```
[TEN_PHONG_KHAM] Xin chao [TEN_BN], ban co lich hen kham luc [GIO] ngay [NGAY] voi BS. [TEN_BS] tai [DIA_CHI]. Xac nhan: [LINK_XAC_NHAN]. Huy: [LINK_HUY]. Hotline: [SDT_PK]
```

**Nhac hen (2h truoc)**:
```
[TEN_PHONG_KHAM] Nhac lich hen: [GIO] hom nay voi BS. [TEN_BS]. Vui long den truoc 15 phut. Hotline: [SDT_PK]
```

**Xac nhan dat lich**:
```
[TEN_PHONG_KHAM] Dat lich thanh cong! [TEN_BN] hen kham luc [GIO] ngay [NGAY] voi BS. [TEN_BS]. Ma lich hen: [MA_LH]. Huy/Doi: [LINK]
```

**Thong bao huy**:
```
[TEN_PHONG_KHAM] Lich hen ngay [NGAY] luc [GIO] da duoc huy. Ly do: [LY_DO]. Dat lich moi: [LINK]. Hotline: [SDT_PK]
```

### 12.2 Error Codes

| Code | Mo ta | HTTP Status |
|------|-------|-------------|
| ERR_SLOT_UNAVAILABLE | Slot da duoc dat hoac bi khoa | 409 Conflict |
| ERR_PRACTITIONER_UNAVAILABLE | Bac si khong lam viec vao thoi gian nay | 422 |
| ERR_LOCATION_CLOSED | Phong kham dong cua vao thoi gian nay | 422 |
| ERR_PATIENT_DOUBLE_BOOKING | Benh nhan da co lich hen trung gio | 409 |
| ERR_CAPACITY_EXCEEDED | Vuot qua gioi han cong suat | 422 |
| ERR_BOOKING_TOO_SOON | Dat lich qua gan gio hen | 422 |
| ERR_BOOKING_TOO_FAR | Dat lich qua xa (vuot qua gioi han ngay) | 422 |
| ERR_INVALID_STATUS_TRANSITION | Chuyen trang thai khong hop le | 422 |
| ERR_APPOINTMENT_NOT_FOUND | Khong tim thay lich hen | 404 |
| ERR_MAX_RESCHEDULE_EXCEEDED | Vuot qua so lan doi lich cho phep | 422 |
| ERR_PATIENT_BLOCKED | Benh nhan bi chan, khong cho dat lich online | 403 |
| ERR_TELEMEDICINE_NOT_ALLOWED | Benh ly khong duoc phep kham tu xa | 422 |
| ERR_CONCURRENT_MODIFICATION | Xung dot cap nhat dong thoi (optimistic locking) | 409 |

### 12.3 Cau hinh mac dinh (Tenant-level Configurable)

| Cau hinh | Gia tri mac dinh | Mo ta |
|---------|------------------|-------|
| min_booking_lead_time_minutes | 30 | Thoi gian toi thieu truoc gio hen |
| max_booking_advance_days | 90 | So ngay toi da dat truoc |
| default_slot_duration_minutes | 30 | Thoi luong slot mac dinh |
| buffer_between_slots_minutes | 0 | Thoi gian nghi giua slot |
| max_reschedules_per_appointment | 3 | So lan doi lich toi da |
| noshow_auto_mark_minutes | 30 | Thoi gian tu dong danh dau no-show |
| noshow_warning_threshold | 3 | So lan no-show de canh bao |
| waitlist_expiry_hours | 2 | Thoi gian cho xac nhan tu waitlist |
| waitlist_max_per_practitioner | 20 | So BN toi da trong waitlist/bac si/ngay |
| sms_reminder_times | [1440, 120] | Thoi gian nhac hen (phut truoc gio hen) |
| email_reminder_times | [2880, 1440] | Thoi gian nhac hen email |
| sms_quiet_hours_start | 21:00 | Gio bat dau khong gui SMS |
| sms_quiet_hours_end | 07:00 | Gio ket thuc khong gui SMS |
| max_sms_per_patient_per_day | 5 | Gioi han SMS/BN/ngay |
| online_booking_enabled | true | Bat/tat dat lich online |
| online_booking_auto_confirm | false | Tu dong xac nhan lich online |
| online_booking_daily_limit | 50 | Gioi han lich online/ngay |
| overbooking_max | 2 | So BN overbooking toi da/slot |
| check_in_window_before_minutes | 60 | Thoi gian cho phep check-in truoc gio hen |
| check_in_window_after_minutes | 30 | Thoi gian cho phep check-in sau gio hen |
| queue_max_recall_count | 3 | So lan goi lai toi da |
| queue_recall_interval_minutes | 2 | Thoi gian giua cac lan goi |
| capacity_warning_percent | 80 | Nguong canh bao cong suat (%) |
