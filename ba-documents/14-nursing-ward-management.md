# Module 14: Dieu duong & Quan ly buong (Nursing & Ward Management)

## Overview

### Mo ta tong quan
Module Dieu duong & Quan ly buong la module cot loi cho hoat dong noi tru cua benh vien, quan ly toan bo quy trinh cham soc benh nhan tu khi nhap vien, phan giuong, theo doi hang ngay, den khi xuat vien. Module nay phuc vu truc tiep doi ngu dieu duong — luc luong dong nhat trong benh vien — voi muc tieu **giam ganh nang giay to, tang thoi gian cham soc truc tiep benh nhan, va dam bao an toan benh nhan 24/7**.

Module nay la cau noi giua cac y lenh cua bac si (Module 3: Clinical EMR, Module 4: Prescription & Pharmacy) va viec thuc hien tren benh nhan, dong thoi cung cap du lieu thuc te ve tinh trang benh nhan cho toan bo nhom dieu tri.

### So luong tinh nang
- Tong: **25 tinh nang**
- Phan loai theo phase: Post-MVP (Phase 7, du kien Nov-Dec 2026)
- Nhom tinh nang:
  - Quan ly giuong benh & buong benh: 5 tinh nang (F14-01 -> F14-05)
  - Danh gia & theo doi lam sang: 8 tinh nang (F14-06 -> F14-13)
  - Ban giao & quan ly cong viec: 4 tinh nang (F14-14 -> F14-17)
  - Van hanh & ho tro: 3 tinh nang (F14-18 -> F14-20)
  - Xuat vien & giao duc: 2 tinh nang (F14-21 -> F14-22)
  - Bao cao & phan tich: 3 tinh nang (F14-23 -> F14-25)

### Stakeholders chinh

| Stakeholder | Vai tro | Muc quan tam | Anh huong | Moi quan tam chinh |
|-------------|---------|--------------|-----------|---------------------|
| Dieu duong truong khoa (Head Nurse) | Key User | Cao | Cao | Phan cong cong viec, giam sat chat luong cham soc, bao cao KPI, quan ly giuong |
| Dieu duong lam sang (Staff Nurse) | End User chinh | Cao | Trung binh | Toc do nhap lieu, ghi nhan cham soc, theo doi thuoc, ban giao ca |
| Bac si dieu tri (Attending Doctor) | Stakeholder lam sang | Cao | Cao | Xem tinh trang benh nhan, y lenh duoc thuc hien dung, thong tin kip thoi |
| Truong khoa (Department Head) | Sponsor | Trung binh | Cao | Cong suat giuong, chat luong dieu tri, bao cao hoat dong khoa |
| Ho ly / Nhan vien ho tro (Nurse Aid) | Supporting User | Trung binh | Thap | Lich di buong, danh sach cong viec don gian |
| Phong Ke hoach tong hop | Supporting User | Trung binh | Trung binh | Thong ke giuong, cong suat noi tru, bao cao BYT |
| Ban Giam doc benh vien | Sponsor | Trung binh | Cao | Dashboard cong suat, KPI chat luong, chi phi noi tru |
| Benh nhan & Nguoi nha | Doi tuong phuc vu | Cao | Thap | Chat luong cham soc, thong tin xuat vien, giao duc suc khoe |

### Nguyen tac thiet ke module
1. **Patient Safety First**: Moi quy trinh phai co buoc xac minh danh tinh benh nhan (ten, ma benh nhan, ngay sinh). Canh bao lam sang khong duoc bo qua.
2. **Toi uu cho mobile/tablet**: Dieu duong lam viec di dong — giao dien phai hoat dong tot tren tablet tai giuong benh (bedside charting).
3. **Real-time Updates**: Trang thai giuong, sinh hieu, y lenh thuoc phai cap nhat real-time qua WebSocket.
4. **Shift-aware Design**: Moi tinh nang phai nhan biet ca truc hien tai (sang/chieu/dem) va dieu duong dang truc.
5. **Minimum Clicks**: Giam toi da so buoc nhap lieu — su dung quick-tap, smart defaults, barcode scan.
6. **Complete Traceability**: Moi hanh dong cham soc phai ghi nhan: ai lam, lam gi, luc nao, tren benh nhan nao.

---

## Business Requirements

### BR-14-001: Quan ly giuong benh (Bed Management)
- He thong phai ho tro cau hinh giuong theo cau truc phan cap: **Co so (Facility) > Khoa (Department) > Phong/Buong (Room/Ward) > Giuong (Bed)**
- Moi giuong co cac thuoc tinh: ma giuong, loai giuong (thuong, uu tien, cach ly, hoi suc), trang thai, thiet bi di kem
- Trang thai giuong real-time: Available (trong), Occupied (co benh nhan), Reserved (da dat), Cleaning (dang ve sinh), Maintenance (bao tri), Blocked (tam khoa)
- Ho tro multi-tenant: moi tenant co bo giuong rieng, cau truc khoa phong rieng
- Cau hinh thuoc tinh giuong: co oxy, co monitor, co may tho, loai dem (chong loet)
- Soft delete: giuong bi xoa chi an di, khong xoa du lieu lich su

### BR-14-002: Dashboard giuong trong (Bed Availability Dashboard)
- Hien thi real-time toan bo giuong benh theo dang board view (giong Kanban)
- Filter theo: khoa, phong, loai giuong, trang thai
- Color-coded theo trang thai: xanh la (trong), do (co benh nhan), vang (dat truoc), xam (bao tri), tim (cach ly)
- Hien thi thong tin tom tat benh nhan tren moi giuong: ten, ma BN, ngay nhap vien, chan doan chinh, canh bao (di ung, cach ly, nguy co te nga)
- Cap nhat real-time qua WebSocket (khong can refresh trang)
- Ho tro nhieu che do xem: board view, list view, floor plan view (ban do tang)

### BR-14-003: Phan giuong (Bed Assignment)
- Phan giuong cho benh nhan khi nhap vien hoac chuyen tu khoa khac
- He thong goi y giuong phu hop dua tren: gioi tinh (khong xep nam/nu chung phong), loai benh (cach ly, truyen nhiem), yeu cau dac biet (VIP, bao hiem), do tuoi (nhi khoa rieng)
- Kiem tra xung dot: giuong da co benh nhan, giuong dang bao tri, giuong da dat truoc
- Ghi nhan thoi diem nhap giuong (admission timestamp)
- In vong tay benh nhan khi phan giuong (lien ket F14-19)
- Lien thong Module 1 (Patient Administration): load thong tin benh nhan, bao hiem
- Lien thong Module 3 (Clinical EMR): tao encounter noi tru (inpatient encounter)
- Event `bed.assigned` publish len Kafka

### BR-14-004: Chuyen giuong (Bed Transfer)
- Chuyen benh nhan giua cac giuong trong cung phong, khac phong, hoac khac khoa
- Ly do chuyen: yeu cau dieu tri (chuyen ICU, chuyen khoa chuyen), yeu cau benh nhan, giai phong giuong, cach ly
- Workflow phe duyet: chuyen trong khoa (dieu duong truong duyet), chuyen khac khoa (truong khoa nhan duyet)
- Tu dong cap nhat trang thai giuong cu (Cleaning -> Available) va giuong moi (Occupied)
- Ghi nhan lich su chuyen giuong cua benh nhan (transfer history)
- Tao phieu ban giao benh nhan khi chuyen khac khoa (lien ket F14-14)
- Event `bed.transferred` publish len Kafka

### BR-14-005: Thong ke buong benh (Ward Census)
- Hien thi so lieu noi tru real-time: tong benh nhan dang nam, nhap vien trong ngay, xuat vien trong ngay, chuyen khoa, tu vong
- Tinh toan cong suat su dung giuong (bed occupancy rate) = benh nhan dang nam / tong giuong hoat dong
- Thong ke theo khoa, theo phong, theo ngay/tuan/thang
- Thoi gian nam vien trung binh (Average Length of Stay — ALOS)
- Du bao giuong trong 24-48 gio toi (dua tren ke hoach xuat vien)
- Bao cao theo mau Bo Y te: thong ke benh nhan noi tru dinh ky

### BR-14-006: Phieu danh gia dieu duong (Nursing Assessment)
- Form danh gia toan dien khi benh nhan nhap vien va dinh ky (configurable: mac dinh moi 8 gio hoac moi ca truc)
- Cac thanh phan danh gia:
  - Tinh trang y thuc (consciousness): Glasgow Coma Scale (GCS) hoac AVPU
  - Tinh trang ho hap: nhip tho, kieu tho, ho tro oxy
  - Tinh trang tuan hoan: mau da, refill mao mach, phu
  - Tinh trang dinh duong: BMI, kha nang an uong, Malnutrition Screening Tool (MST)
  - Tinh trang da: loet ty de (Braden Scale), vet thuong
  - Kha nang tu cham soc: Barthel Index
  - Tinh trang tam ly: lo au, tram cam, mat ngu
  - Nguy co te nga: Morse Fall Scale (lien ket F14-11)
  - Danh gia dau: Numeric Rating Scale (lien ket F14-12)
- Template danh gia theo chuyen khoa (noi, ngoai, san, nhi, ICU)
- Auto-load du lieu tu lan danh gia truoc de so sanh
- Chu ky so dieu duong thuc hien

### BR-14-007: Ke hoach cham soc (Nursing Care Plan)
- Tao ke hoach cham soc ca the hoa cho tung benh nhan dua tren ket qua danh gia dieu duong
- Cau truc ke hoach: Van de dieu duong (Nursing Diagnosis) -> Muc tieu (Goal) -> Can thiep (Intervention) -> Danh gia (Evaluation)
- Danh muc van de dieu duong theo NANDA-I (North American Nursing Diagnosis Association International)
- Danh muc can thiep theo NIC (Nursing Interventions Classification)
- Danh muc ket qua theo NOC (Nursing Outcomes Classification)
- Ke hoach duoc review va cap nhat moi ca truc hoac khi tinh trang benh nhan thay doi
- Lien ket voi y lenh bac si: ke hoach cham soc phai phu hop voi ke hoach dieu tri (Module 3)
- Chu ky so dieu duong lap ke hoach va dieu duong truong duyet

### BR-14-008: Phieu theo doi thuoc — MAR (Medication Administration Record)
- Hien thi danh sach tat ca y lenh thuoc cua benh nhan theo thoi gian (timeline view)
- Nguon du lieu: don thuoc tu Module 4 (Prescription & Pharmacy)
- Voi moi lan cho thuoc, dieu duong PHAI xac nhan 5 Rights:
  1. **Right Patient**: Quet ma vong tay benh nhan (barcode/QR)
  2. **Right Drug**: Quet barcode thuoc
  3. **Right Dose**: Hien thi lieu chi dinh, so sanh voi thuoc thuc te
  4. **Right Route**: Xac nhan duong dung (uong, tiem, truyen)
  5. **Right Time**: Canh bao neu qua gio cho thuoc (configurable: mac dinh +/- 30 phut)
- Ghi nhan trang thai cho thuoc: Given (da cho), Held (tam giu, ghi ly do), Refused (BN tu choi), Omitted (bo qua, ghi ly do), Late (tre)
- Canh bao: thuoc chua cho qua gio, thuoc tre, tuong tac thuoc
- Lien thong Module 4: cap nhat trang thai thuoc da cap phat
- Event `medication.administered` publish len Kafka
- **AN TOAN BENH NHAN**: kiem tra di ung truoc moi lan cho thuoc (auto-check tu Module 1)

### BR-14-009: Bieu do sinh hieu (Vital Signs Charting)
- Ghi nhan sinh hieu dinh ky: nhiet do, mach, huyet ap (tam thu/tam truong), nhip tho, SpO2, can nang
- Tan suat ghi nhan configurable theo y lenh bac si: moi 1h (ICU), moi 4h (cap cuu), moi 6-8h (thuong)
- Hien thi bieu do line chart theo thoi gian cho tung chi so
- Khoang tham chieu (reference range) theo do tuoi, gioi tinh (lien thong Module 3)
- Canh bao tu dong khi chi so ngoai khoang binh thuong:
  - **Critical alert** (do): chi so nguy hiem (VD: SpO2 < 90%, HA tam thu < 80 hoac > 200)
  - **Warning** (vang): chi so bat thuong (VD: nhiet do > 38.5, mach > 100)
- Ho tro tinh diem canh bao som: **NEWS** (National Early Warning Score) hoac **MEWS** (Modified Early Warning Score)
  - NEWS >= 5: canh bao trung binh, thong bao dieu duong truong
  - NEWS >= 7: canh bao cao, thong bao bac si dieu tri ngay
- Ho tro nhap thu cong va tu dong (neu tich hop thiet bi monitoring)
- FHIR Mapping: `Observation` resource voi category `vital-signs`

### BR-14-010: Theo doi vao/ra (Intake/Output — I/O Monitoring)
- Ghi nhan dich vao (Intake): dich truyen IV (loai, luong, toc do), thuoc truyen, nuoc uong, thuc an
- Ghi nhan dich ra (Output): nuoc tieu (catheter/tu tieu), phan, non, dan luu, mat mau uoc tinh
- Tong hop can bang dich (fluid balance) theo ca truc, theo 24h
- Canh bao khi can bang dich bat thuong:
  - Positive balance > 1000ml/24h (qua tai dich)
  - Negative balance > 500ml/24h (mat nuoc)
  - Luong nuoc tieu < 0.5ml/kg/h trong 6h (thieu nieu)
- Bieu do I/O theo thoi gian
- Dac biet quan trong cho benh nhan: suy tim, suy than, hau phau, ICU

### BR-14-011: Danh gia nguy co te nga (Fall Risk Assessment)
- Su dung thang diem **Morse Fall Scale** (MFS):
  - Tien su te nga: 0/25
  - Chan doan phu: 0/15
  - Dung cu ho tro di lai: 0/15/30
  - Truyen tinh mach/Heparin lock: 0/20
  - Dang di: binh thuong (0), yeu (10), suy giam (20)
  - Tinh trang nhan thuc: binh thuong (0), quen gioi han (15)
- Phan loai nguy co:
  - MFS 0-24: Nguy co thap (Low Risk) -> Bien phap phong ngua co ban
  - MFS 25-50: Nguy co trung binh (Moderate Risk) -> Bien phap phong ngua nang cao
  - MFS >= 51: Nguy co cao (High Risk) -> Bien phap phong ngua toi da
- Tu dong tao canh bao tren dashboard giuong va vong tay benh nhan (bang mau: vang = trung binh, do = cao)
- Danh gia lai: khi nhap vien, moi ca truc, khi tinh trang thay doi (sau phau thuat, sau te nga, thay doi thuoc)
- Lien ket voi ke hoach cham soc (F14-07): tu dong de xuat can thiep phong te nga
- Ghi nhan su kien te nga (fall incident) neu xay ra: thoi diem, hoan canh, ton thuong, xu tri

### BR-14-012: Danh gia dau (Pain Assessment)
- Su dung thang diem dau phu hop theo doi tuong:
  - **NRS** (Numeric Rating Scale, 0-10): nguoi lon tinh tao
  - **VAS** (Visual Analog Scale): nguoi lon
  - **Wong-Baker FACES**: tre em 3-8 tuoi
  - **FLACC** (Face, Legs, Activity, Cry, Consolability): tre < 3 tuoi hoac khong giao tiep duoc
  - **BPS** (Behavioral Pain Scale): benh nhan ICU tho may
- Ghi nhan: vi tri dau (body map), tinh chat dau, yeu to tang/giam, thoi diem
- Danh gia dau truoc va sau can thiep giam dau (30 phut sau thuoc giam dau)
- Canh bao: dau >= 7/10 chua duoc xu tri, dau tang sau can thiep
- Lien ket Module 4: goi y thuoc giam dau theo bac thang WHO (WHO analgesic ladder)
- Bieu do xu huong dau theo thoi gian

### BR-14-013: Ghi nhan cham soc vet thuong (Wound Care Documentation)
- Ghi nhan toan bo quy trinh cham soc vet thuong:
  - Loai vet thuong: phau thuat, loet ty de, bong, chan thuong, loet tieu duong
  - Vi tri vet thuong (body map interactive)
  - Kich thuoc: dai x rong x sau (cm)
  - Tinh trang: mau mo trai giuong (color: do/vang/den/hong), dich tiet (loai, luong), mui
  - Giai doan loet ty de: Stage I-IV, Unstageable, Deep Tissue Injury (theo NPUAP/EPUAP)
  - Phuong phap cham soc: rua, sat trung, dap bang, VAC therapy
  - Vat tu su dung: loai bang, loai thuoc boi
- Chup anh vet thuong (camera tren tablet) de so sanh tien trien
- Lich cham soc vet thuong theo y lenh (configurable)
- Theo doi tien trien: so sanh kich thuoc, trang thai qua cac lan cham soc
- Lien thong Module 8 (Inventory): tru vat tu su dung

### BR-14-014: Phieu ban giao benh nhan (Patient Handoff Report)
- Phieu ban giao co cau truc theo **SBAR** framework:
  - **S** — Situation: ten benh nhan, giuong, chan doan, ly do ban giao
  - **B** — Background: tien su, thuoc dang dung, di ung, ket qua XN quan trong
  - **A** — Assessment: tinh trang hien tai, sinh hieu gan nhat, van de dang theo doi
  - **R** — Recommendation: ke hoach dieu tri, y lenh can thuc hien, diem can chu y
- Tu dong dien thong tin tu he thong: sinh hieu gan nhat, thuoc dang dung, ket qua XN, chan doan
- Dieu duong chi can bo sung nhan dinh va diem can chu y
- Su dung khi: chuyen khoa, chuyen giuong, chuyen vien, ban giao ca truc
- Ca hai ben (giao va nhan) phai ky xac nhan tren he thong
- In phieu ban giao theo mau benh vien
- Luu vao ho so benh an dien tu (lien thong Module 3)

### BR-14-015: Ban giao ca truc (Shift Handover)
- Quy trinh ban giao chinh thuc giua ca truc dieu duong (sang -> chieu -> dem)
- Danh sach benh nhan theo ca truc: hien thi tom tat tinh trang tung benh nhan
- Noi dung ban giao tung benh nhan: su dung SBAR tu F14-14
- Ghi nhan: dieu duong giao ca, dieu duong nhan ca, thoi gian ban giao, so luong benh nhan
- Checklist ban giao ca:
  - [ ] Da review toan bo benh nhan
  - [ ] Y lenh chua thuc hien da ban giao
  - [ ] Thuoc chua cho da ban giao
  - [ ] Van de dac biet da thong bao
  - [ ] Thiet bi y te da kiem tra
- Ca hai ben phai ky xac nhan hoan thanh ban giao
- Canh bao neu ca truc ket thuc ma chua hoan thanh ban giao
- Lich su ban giao ca truc co the truy xuat theo ngay, khoa, dieu duong

### BR-14-016: Quan ly cong viec dieu duong (Nursing Task Management)
- Danh sach cong viec (task list) cho tung dieu duong trong ca truc
- Nguon tao task:
  - Tu dong tu y lenh bac si (Module 3): do sinh hieu, cho thuoc, thay bang, lay mau XN
  - Tu dong tu ke hoach cham soc (F14-07): can thiep dieu duong
  - Thu cong: dieu duong truong phan cong them
- Trang thai task: Pending (cho), In Progress (dang lam), Completed (hoan thanh), Overdue (tre han), Cancelled (huy)
- Uu tien task: Urgent (khan), High (cao), Normal (thuong), Low (thap)
- Phan cong task cho dieu duong cu the hoac nhom dieu duong
- Canh bao task qua han
- Hoan thanh task: ghi nhan thoi gian, ket qua, ghi chu
- Dashboard hien thi tien do cong viec theo ca truc

### BR-14-017: Lich di buong (Patient Rounding Schedule)
- Tao lich di buong cho dieu duong theo ca truc
- Tan suat di buong configurable: moi 1h (ICU), moi 2h (noi tru thuong), moi 4h (benh nhan on dinh)
- Checklist di buong (Hourly Rounding — 4P):
  - **Pain**: Danh gia dau, xu tri neu can
  - **Position**: Thay doi tu the (phong loet)
  - **Personal needs**: Ve sinh, an uong, tieu tien
  - **Placement**: Do dung trong tam tay (chuong goi, nuoc uong, dien thoai)
- Ghi nhan thoi gian thuc hien di buong
- Canh bao neu qua gio di buong chua thuc hien
- Lien ket voi danh gia nguy co te nga (F14-11): benh nhan nguy co cao uu tien di buong thuong xuyen hon

### BR-14-018: Canh bao cach ly (Isolation Alert)
- Canh bao benh nhan can cach ly dua tren:
  - Chan doan benh truyen nhiem (ICD-10 codes lien quan)
  - Y lenh cach ly tu bac si
  - Ket qua xet nghiem duong tinh (Module 5)
- Loai cach ly:
  - **Contact** (tiep xuc): MRSA, VRE, C.diff
  - **Droplet** (giot ban): Influenza, COVID-19, Ho ga
  - **Airborne** (duong khi): Lao, Soi, Thuy dau
  - **Protective** (bao ve): benh nhan suy giam mien dich
- Hien thi icon canh bao tren dashboard giuong, ho so benh nhan, vong tay
- Tu dong de xuat phong cach ly khi phan giuong
- Checklist PPE (Personal Protective Equipment) khi vao phong cach ly
- Ghi nhan nguoi vao/ra phong cach ly (contact tracing)
- Thong bao phong kiem soat nhiem khuan (Infection Control)
- Lien thong Module 13 (Integration): bao cao benh truyen nhiem len CDC portal

### BR-14-019: In vong tay benh nhan (Patient Wristband Printing)
- In vong tay dinh danh khi nhap vien hoac khi can thay the
- Thong tin tren vong tay: Ten benh nhan, ma benh nhan, ngay sinh, gioi tinh, ma QR/barcode
- Mau sac vong tay theo canh bao:
  - **Trang**: Benh nhan thuong
  - **Do**: Di ung
  - **Vang**: Nguy co te nga
  - **Tim**: Cach ly
  - **Hong**: Han che (DNR — Do Not Resuscitate)
- Ma QR tren vong tay lien ket den ho so benh nhan — quet de xac nhan danh tinh
- Ho tro nhieu kich thuoc: nguoi lon, tre em, tre so sinh
- Tich hop may in vong tay (thermal wristband printer)

### BR-14-020: Dashboard khoi luong cong viec (Workload Dashboard)
- Hien thi khoi luong cong viec cua tung dieu duong trong ca truc:
  - So benh nhan duoc phan cong
  - So task pending/overdue
  - Muc do nang cua benh nhan (acuity level)
  - Ty le benh nhan nguy co cao (te nga, cach ly, ICU)
- Cong cu phan cong can bang: de xuat phan bo lai benh nhan khi khoi luong cong viec chenh lech
- Ty le dieu duong/benh nhan: hien thi va canh bao khi vuot nguong (configurable, VD: 1:6 noi thuong, 1:2 ICU)
- Xu huong khoi luong theo gio trong ngay (peak hours analysis)
- Ho tro dieu duong truong ra quyet dinh phan cong va dieu dong nhan su

### BR-14-021: Ke hoach xuat vien (Discharge Planning)
- Bat dau lap ke hoach xuat vien tu khi nhap vien (hoac som nhat co the)
- Checklist xuat vien:
  - [ ] Bac si ky ghi xuat vien
  - [ ] Don thuoc xuat vien da ke va cap phat (lien thong Module 4)
  - [ ] Huong dan cham soc tai nha da giao cho benh nhan (lien ket F14-22)
  - [ ] Hen tai kham da dat (lien thong Module 2)
  - [ ] Thanh toan vien phi hoan tat (lien thong Module 7)
  - [ ] Tom tat xuat vien da hoan thanh (lien thong Module 3)
  - [ ] Trang thiet bi y te (neu co) da thu hoi
  - [ ] Giao duc benh nhan da hoan thanh
- Canh bao cac hang muc chua hoan thanh
- Ghi nhan thoi diem xuat vien thuc te
- Tu dong cap nhat trang thai giuong: Occupied -> Cleaning -> Available
- Tu dong cap nhat trang thai benh nhan: Inpatient -> Discharged (Module 1)
- Event `patient.discharged` publish len Kafka
- Ho tro cac loai xuat: xuat vien thuong, chuyen vien, tron vien, tu vong

### BR-14-022: Giao duc benh nhan (Patient Education)
- Thu vien tai lieu giao duc suc khoe theo benh ly (ICD-10 linked)
- Loai tai lieu: huong dan su dung thuoc, che do an, bai tap phuc hoi chuc nang, cham soc vet thuong, dau hieu canh bao can tai kham
- Dinh dang: PDF, video, hinh anh minh hoa
- Tu dong goi y tai lieu dua tren chan doan benh nhan
- Ghi nhan tai lieu da cung cap cho benh nhan va nguoi nha
- Xac nhan benh nhan/nguoi nha da doc va hieu (digital acknowledgement)
- Ho tro nhieu ngon ngu (tieng Viet, tieng Anh)
- Gui tai lieu qua email/SMS/app (lien thong Module 12)

### BR-14-023: KPI dieu duong (Nursing KPIs)
- Cac chi so hieu suat:
  - Ty le tuan thu do sinh hieu dung gio (Vital Signs Compliance Rate)
  - Ty le tuan thu cho thuoc dung gio (Medication Timeliness Rate)
  - Ty le te nga (Fall Rate per 1000 patient-days)
  - Ty le loet ty de moi mac (Hospital-Acquired Pressure Injury Rate)
  - Ty le nhiem khuan benh vien (Hospital-Acquired Infection Rate)
  - Ty le ban giao ca hoan chinh (Shift Handover Completion Rate)
  - Ty le ke hoach cham soc duoc cap nhat (Care Plan Update Rate)
  - Thoi gian phan hoi canh bao (Alert Response Time)
  - Ty le di buong dung gio (Rounding Compliance Rate)
- Dashboard theo khoa, theo dieu duong, theo thoi gian
- Benchmark so sanh giua cac khoa
- Export bao cao ra Excel/PDF

### BR-14-024: Ghi chu dieu duong (Nursing Notes)
- Ghi chu tu do (free-text) hoac co cau truc theo SOAP/DAR:
  - **DAR** (Data — Action — Response): chuyen dung cho ghi chu dieu duong
  - **SOAP** (Subjective — Objective — Assessment — Plan): dung chung voi bac si
- Ghi chu theo thoi gian (chronological notes)
- Phan loai ghi chu: theo doi thuong quy, su co, thay doi tinh trang, thuc hien y lenh, giao duc benh nhan
- Ho tro smart macros: phim tat nhap nhanh cum tu thuong dung
- Chu ky so dieu duong
- Luu vao ho so benh an dien tu (lien thong Module 3)
- Tim kiem ghi chu theo benh nhan, thoi gian, tu khoa, dieu duong

### BR-14-025: Phan tich buong benh (Ward Analytics)
- Cac chi so phan tich:
  - Cong suat su dung giuong (Bed Occupancy Rate) theo ngay/tuan/thang
  - Thoi gian nam vien trung binh (Average Length of Stay — ALOS) theo khoa, chan doan
  - Ty le tai nhap vien trong 30 ngay (30-day Readmission Rate)
  - Bed Turnover Rate: so luot benh nhan/giuong/thang
  - Thoi gian giuong trong trung binh (Average Bed Turnaround Time)
  - Phan bo benh nhan theo khoa, do tuoi, gioi tinh, chan doan
- Dashboard truc quan voi chart: bar, line, pie, heatmap
- Filter theo khoa, thoi gian, loai benh
- Drill-down tu tong quan den chi tiet
- Du bao nhu cau giuong dua tren du lieu lich su (predictive analytics)
- Export bao cao ra Excel/PDF
- Tich hop Module 9 (Reporting & Analytics) de tao bao cao tuy chinh

---

## User Stories

### US-14-001: Xem dashboard giuong benh
**As a** Dieu duong truong khoa
**I want to** xem tong quan trang thai toan bo giuong benh trong khoa tren mot man hinh
**So that** toi biet ngay giuong nao trong, giuong nao co benh nhan, va benh nhan nao can chu y dac biet

**Acceptance Criteria:**
- [ ] Board view hien thi tat ca giuong trong khoa, nhom theo phong/buong
- [ ] Moi giuong hien thi: ma giuong, ten benh nhan (neu co), so ngay nam, icon canh bao (di ung, cach ly, nguy co te nga)
- [ ] Color-coded theo trang thai: xanh la (trong), do (co BN), vang (dat truoc), xam (bao tri), tim (cach ly)
- [ ] Click vao giuong de xem chi tiet nhanh: thong tin BN, chan doan, sinh hieu gan nhat, thuoc dang dung
- [ ] Filter theo trang thai giuong, loai giuong
- [ ] Real-time update qua WebSocket: khi co thay doi trang thai giuong, man hinh tu dong cap nhat
- [ ] Responsive: hien thi tot tren man hinh lon (treo tuong tai tram dieu duong) va tablet
- [ ] Hien thi tong hop: X/Y giuong trong (VD: 5/30 giuong trong)

### US-14-002: Phan giuong cho benh nhan nhap vien
**As a** Dieu duong tiep nhan
**I want to** phan giuong cho benh nhan moi nhap vien
**So that** benh nhan duoc bo tri giuong phu hop voi tinh trang benh va yeu cau

**Acceptance Criteria:**
- [ ] Tim kiem va chon benh nhan tu Module 1 (Patient Administration)
- [ ] He thong hien thi danh sach giuong trong phu hop: loc theo khoa chi dinh, gioi tinh, loai giuong
- [ ] Goi y giuong: uu tien giuong cung phong voi benh nhan cung gioi tinh, khong xep benh truyen nhiem chung phong benh thuong
- [ ] Canh bao xung dot: giuong da co benh nhan, giuong bao tri, giuong da dat truoc cho benh nhan khac
- [ ] Ghi nhan thoi diem nhap giuong tu dong
- [ ] Tu dong tao encounter noi tru (inpatient encounter) trong Module 3
- [ ] Option in vong tay ngay khi phan giuong
- [ ] Cap nhat trang thai giuong tu Available -> Occupied
- [ ] Ghi nhan vao audit log

### US-14-003: Chuyen giuong/chuyen khoa benh nhan
**As a** Dieu duong truong
**I want to** chuyen benh nhan tu giuong/khoa hien tai sang giuong/khoa khac
**So that** benh nhan duoc dieu tri tai don vi phu hop

**Acceptance Criteria:**
- [ ] Chon benh nhan can chuyen
- [ ] Nhap ly do chuyen: yeu cau dieu tri, yeu cau BN, giai phong giuong, cach ly
- [ ] Chon giuong dich: hien thi giuong trong phu hop tai khoa dich
- [ ] Chuyen trong khoa: dieu duong truong duyet
- [ ] Chuyen khac khoa: truong khoa nhan duyet (workflow approval)
- [ ] Tu dong tao phieu ban giao SBAR khi chuyen khac khoa
- [ ] Cap nhat trang thai giuong cu: Cleaning, sau do Available (theo thoi gian ve sinh cau hinh)
- [ ] Ghi nhan lich su chuyen giuong trong ho so benh nhan
- [ ] Thong bao cho dieu duong khoa nhan

### US-14-004: Ghi nhan sinh hieu
**As a** Dieu duong lam sang
**I want to** ghi nhan sinh hieu benh nhan tai giuong benh
**So that** tinh trang benh nhan duoc theo doi lien tuc va phat hien bat thuong som

**Acceptance Criteria:**
- [ ] Quet ma vong tay benh nhan (QR/barcode) de xac nhan dung benh nhan
- [ ] Form nhap nhanh: nhiet do, mach, HA (tam thu/tam truong), nhip tho, SpO2, (can nang neu can)
- [ ] Smart defaults: goi y gia tri binh thuong, nhap bang quick-tap (VD: chon khoang 36.5-37.0 nhanh)
- [ ] Tu dong tinh diem NEWS/MEWS tu gia tri nhap
- [ ] Hien thi canh bao ngay khi nhap: do (critical), vang (warning)
- [ ] Neu NEWS >= 7: popup bat buoc thong bao bac si dieu tri (ghi nhan da thong bao hoac chua)
- [ ] Bieu do sinh hieu line chart hien thi ngay sau khi luu
- [ ] Giao dien toi uu cho tablet (bedside charting)
- [ ] Ghi nhan vao audit log voi timestamp va dieu duong thuc hien

### US-14-005: Cho thuoc theo MAR
**As a** Dieu duong lam sang
**I want to** cho thuoc cho benh nhan theo phieu theo doi thuoc (MAR)
**So that** benh nhan nhan dung thuoc, dung lieu, dung gio va moi lan cho thuoc duoc ghi nhan day du

**Acceptance Criteria:**
- [ ] MAR hien thi tat ca thuoc cua benh nhan theo timeline (truc thoi gian theo ngay)
- [ ] Moi o thoi gian hien thi: ten thuoc, lieu, trang thai (chua cho/da cho/tre/tu choi)
- [ ] Quy trinh cho thuoc 5 Rights:
  - Quet ma vong tay benh nhan (Right Patient)
  - Quet barcode thuoc (Right Drug) — he thong doi chieu voi don thuoc
  - Hien thi lieu chi dinh (Right Dose)
  - Xac nhan duong dung (Right Route)
  - Kiem tra thoi gian cho phep (Right Time) — canh bao neu ngoai cua so +/- 30 phut
- [ ] Ghi nhan: da cho (Given), tam giu (Held + ly do), BN tu choi (Refused + ly do), bo qua (Omitted + ly do)
- [ ] **CANH BAO DI UNG**: he thong tu dong kiem tra di ung truoc khi xac nhan cho thuoc
- [ ] Canh bao thuoc tre chua cho: highlight do tren MAR
- [ ] Notification push khi den gio cho thuoc
- [ ] Lien thong Module 4: cap nhat trang thai medication administration

### US-14-006: Danh gia nguy co te nga
**As a** Dieu duong lam sang
**I want to** danh gia nguy co te nga cua benh nhan bang thang Morse Fall Scale
**So that** xac dinh duoc benh nhan co nguy co va ap dung bien phap phong ngua kip thoi

**Acceptance Criteria:**
- [ ] Form danh gia Morse Fall Scale voi 6 tieu chi va diem tuong ung
- [ ] Tu dong tinh tong diem va phan loai nguy co: Thap (0-24), Trung binh (25-50), Cao (>=51)
- [ ] Tu dong cap nhat icon canh bao tren dashboard giuong (vang = trung binh, do = cao)
- [ ] Tu dong de xuat can thiep phong te nga vao ke hoach cham soc:
  - Low: giao duc BN, giu lan can len
  - Moderate: + ga chong truot, den ngu dem, di kem khi di lai
  - High: + ha giuong thap nhat, tham bang bao ve, tang tan suat di buong
- [ ] In nhan dan tren giuong/phong cho benh nhan nguy co cao
- [ ] Danh gia lai tu dong nhac moi ca truc
- [ ] Ghi nhan su kien te nga neu xay ra: form bao cao su co

### US-14-007: Thuc hien ban giao ca truc
**As a** Dieu duong ket thuc ca truc
**I want to** ban giao toan bo benh nhan cho dieu duong ca sau
**So that** thong tin benh nhan duoc truyen dat day du, khong bo sot y lenh hoac van de quan trong

**Acceptance Criteria:**
- [ ] Danh sach tat ca benh nhan dang phu trach trong ca truc
- [ ] Moi benh nhan hien thi SBAR tom tat: tu dong dien tu he thong + phan dieu duong bo sung
- [ ] Highlight cac muc quan trong: thuoc chua cho, y lenh chua thuc hien, ket qua XN bat thuong, thay doi tinh trang
- [ ] Checklist ban giao ca: review BN, y lenh, thuoc, van de dac biet, thiet bi
- [ ] Dieu duong giao ca va nhan ca phai ky xac nhan dien tu
- [ ] Thoi gian ban giao duoc ghi nhan
- [ ] Canh bao neu ca truc sap ket thuc ma chua bat dau ban giao
- [ ] Sau khi ban giao: task list tu dong chuyen sang dieu duong nhan ca
- [ ] Lich su ban giao co the truy xuat

### US-14-008: Lap ke hoach xuat vien
**As a** Dieu duong lam sang
**I want to** lap va theo doi ke hoach xuat vien cho benh nhan
**So that** quy trinh xuat vien dien ra suon se, khong bo sot thu tuc, va benh nhan duoc huong dan day du

**Acceptance Criteria:**
- [ ] Checklist xuat vien voi tat ca hang muc bat buoc
- [ ] Trang thai tung hang muc: chua thuc hien, dang xu ly, hoan thanh
- [ ] Tu dong kiem tra: bac si da ky xuat vien? Don thuoc da ke? Vien phi da thanh toan? Tai kham da hen?
- [ ] Lien thong Module 2: tu dong tao lich tai kham khi xuat vien
- [ ] Lien thong Module 3: kiem tra tom tat xuat vien da hoan thanh
- [ ] Lien thong Module 4: kiem tra don thuoc xuat vien da cap phat
- [ ] Lien thong Module 7: kiem tra vien phi da thanh toan
- [ ] Ghi nhan thoi diem xuat vien thuc te
- [ ] Cap nhat trang thai giuong tu dong: Occupied -> Cleaning -> Available
- [ ] Cap nhat trang thai benh nhan trong Module 1
- [ ] In giay xuat vien, don thuoc, lich tai kham theo mau BYT

### US-14-009: Ghi nhan cham soc vet thuong
**As a** Dieu duong lam sang
**I want to** ghi nhan chi tiet quy trinh cham soc vet thuong moi lan thay bang
**So that** tien trien vet thuong duoc theo doi va phuong phap cham soc duoc dieu chinh phu hop

**Acceptance Criteria:**
- [ ] Chon vi tri vet thuong tren body map interactive (click vao vi tri tren hinh co the)
- [ ] Nhap kich thuoc: dai x rong x sau (cm)
- [ ] Chon tinh trang vet thuong: mo trai giuong (mau sac), dich tiet, mui
- [ ] Chon giai doan loet ty de (neu applicable): Stage I-IV
- [ ] Ghi nhan vat tu su dung (lien thong Module 8)
- [ ] Chup anh vet thuong bang camera tablet
- [ ] So sanh anh truoc/sau: hien thi timeline hinh anh vet thuong
- [ ] Bieu do xu huong: kich thuoc vet thuong thay doi theo thoi gian
- [ ] Chu ky so dieu duong thuc hien

### US-14-010: Giao duc benh nhan truoc xuat vien
**As a** Dieu duong lam sang
**I want to** cung cap tai lieu giao duc suc khoe phu hop cho benh nhan truoc khi xuat vien
**So that** benh nhan va nguoi nha biet cach tu cham soc tai nha va nhan biet dau hieu can tai kham

**Acceptance Criteria:**
- [ ] He thong goi y tai lieu dua tren chan doan benh nhan (ICD-10 mapping)
- [ ] Chon tai lieu tu thu vien: huong dan thuoc, che do an, bai tap, cham soc vet thuong, dau hieu canh bao
- [ ] Hien thi noi dung tai lieu de dieu duong giai thich cho benh nhan
- [ ] Benh nhan hoac nguoi nha ky xac nhan da duoc huong dan (digital signature)
- [ ] In tai lieu giay hoac gui qua email/SMS/app
- [ ] Ghi nhan vao ho so: tai lieu nao da cung cap, ai nhan, ai huong dan

### US-14-011: Theo doi vao/ra (I/O)
**As a** Dieu duong lam sang
**I want to** ghi nhan luong dich vao va luong dich ra cua benh nhan
**So that** can bang dich duoc theo doi chinh xac va phat hien bat thuong som

**Acceptance Criteria:**
- [ ] Form nhap Intake: loai dich (IV, oral, thuoc truyen), ten dich, luong (ml), thoi gian bat dau/ket thuc, toc do truyen
- [ ] Form nhap Output: loai (nuoc tieu, phan, non, dan luu, khac), luong (ml), dac diem (mau sac)
- [ ] Tong hop tu dong: tong Intake, tong Output, Balance = Intake - Output
- [ ] Hien thi theo ca truc va theo 24h
- [ ] Bieu do I/O theo thoi gian
- [ ] Canh bao: positive balance > 1000ml/24h, nuoc tieu < 0.5ml/kg/h trong 6h
- [ ] Lien thong voi dich truyen tu Module 4 (tu dong ghi nhan Intake khi bat dau truyen)

### US-14-012: Quan ly cong viec dieu duong
**As a** Dieu duong truong khoa
**I want to** xem va phan cong cong viec cho dieu duong trong ca truc
**So that** moi cong viec duoc phan cong ro rang, khong bi bo sot, va can bang giua cac dieu duong

**Acceptance Criteria:**
- [ ] Dashboard cong viec theo ca truc: danh sach task nhom theo benh nhan hoac theo dieu duong
- [ ] Filter theo trang thai (pending, overdue, completed), uu tien, loai task
- [ ] Drag-and-drop phan cong task cho dieu duong cu the
- [ ] Canh bao task qua han (overdue): highlight do, push notification
- [ ] Click vao task de xem chi tiet va ghi nhan ket qua
- [ ] Tong hop cuoi ca: so task hoan thanh / tong task, task bi tre
- [ ] Workload indicator: hien thi so task/so benh nhan cua tung dieu duong

### US-14-013: Xem KPI dieu duong
**As a** Dieu duong truong / Truong khoa
**I want to** xem dashboard KPI dieu duong cua khoa
**So that** danh gia duoc chat luong cham soc va xac dinh cac diem can cai thien

**Acceptance Criteria:**
- [ ] KPI cards: Fall Rate, Pressure Injury Rate, Medication Timeliness, Vital Signs Compliance, Handover Completion
- [ ] Trend chart theo thang
- [ ] So sanh giua cac khoa (benchmark)
- [ ] Drill-down: click KPI de xem chi tiet (VD: click Fall Rate -> danh sach su kien te nga)
- [ ] Filter theo khoa, thoi gian, dieu duong
- [ ] Export ra Excel/PDF
- [ ] Canh bao khi KPI vuot nguong (VD: Fall Rate > target)

### US-14-014: Canh bao cach ly benh nhan
**As a** Dieu duong lam sang
**I want to** nhan duoc canh bao khi benh nhan can cach ly
**So that** toi thuc hien dung quy trinh cach ly va bao ve benh nhan khac

**Acceptance Criteria:**
- [ ] Canh bao tu dong khi: bac si nhap y lenh cach ly, ket qua XN duong tinh (Module 5), chan doan benh truyen nhiem
- [ ] Hien thi loai cach ly: Contact, Droplet, Airborne, Protective
- [ ] Icon canh bao tren dashboard giuong, ho so BN, ngoai cua phong
- [ ] Checklist PPE truoc khi vao phong cach ly (ghi nhan hoan thanh)
- [ ] Ghi nhan nguoi vao/ra phong cach ly (ten, thoi gian, ly do)
- [ ] Tu dong de xuat chuyen benh nhan sang phong cach ly (neu chua o phong cach ly)
- [ ] Thong bao phong Kiem soat nhiem khuan

### US-14-015: In vong tay benh nhan
**As a** Dieu duong tiep nhan
**I want to** in vong tay dinh danh cho benh nhan nhap vien
**So that** benh nhan duoc xac dinh chinh xac tai moi thoi diem, giam nguy co nham lan

**Acceptance Criteria:**
- [ ] Chon benh nhan tu danh sach hoac tu quy trinh phan giuong
- [ ] Preview vong tay: ten BN, ma BN, ngay sinh, gioi tinh, ma QR/barcode
- [ ] Chon mau sac vong tay theo canh bao: trang (thuong), do (di ung), vang (te nga), tim (cach ly)
- [ ] Chon kich thuoc: nguoi lon, tre em, so sinh
- [ ] Gui lenh in den may in vong tay (thermal wristband printer)
- [ ] Ghi nhan vao audit log: in luc nao, cho ai, boi ai
- [ ] Ho tro in lai khi bi mat/hu vong tay

---

## Business Rules

### Quy tac an toan benh nhan (Patient Safety Rules)

| ID | Quy tac | Loai | Mo ta |
|----|---------|------|-------|
| BSR-14-001 | Patient Identification | Hard-stop | Moi hanh dong cham soc (cho thuoc, lay mau, thay bang) PHAI xac nhan danh tinh benh nhan bang quet vong tay (barcode/QR). Khong cho phep ghi nhan cham soc neu khong xac nhan danh tinh. |
| BSR-14-002 | 5 Rights Medication | Hard-stop | Moi lan cho thuoc PHAI hoan thanh 5 Rights verification. He thong KHONG cho phep ghi nhan "Given" neu chua quet vong tay BN va barcode thuoc. |
| BSR-14-003 | Allergy Check Before Medication | Hard-stop | He thong PHAI kiem tra di ung truoc moi lan cho thuoc. Neu phat hien di ung: CRITICAL ALERT, KHONG cho phep cho thuoc, yeu cau bao bac si. |
| BSR-14-004 | Critical Vital Signs Alert | Auto-escalation | Khi sinh hieu o muc nguy hiem (SpO2 < 90%, HA < 80/50, nhiet do > 40, mach > 150 hoac < 40), he thong PHAI tu dong thong bao bac si dieu tri va dieu duong truong. |
| BSR-14-005 | NEWS Score Escalation | Auto-escalation | NEWS >= 5: thong bao dieu duong truong. NEWS >= 7: thong bao bac si dieu tri ngay lap tuc. He thong ghi nhan thoi diem canh bao va thoi diem phan hoi. |
| BSR-14-006 | Fall Risk High Alert | Warning | Benh nhan Morse >= 51 PHAI co icon canh bao tren dashboard, vong tay vang, va ke hoach phong ngua trong care plan. |
| BSR-14-007 | Isolation Compliance | Mandatory | Benh nhan co y lenh cach ly PHAI duoc xep phong cach ly. Neu khong co phong cach ly trong, PHAI canh bao dieu duong truong va phong KSNK. |
| BSR-14-008 | Overdue Task Alert | Warning | Task qua han 30 phut PHAI canh bao dieu duong. Task qua han 60 phut PHAI escalate len dieu duong truong. |

### Quy tac nghiep vu (Business Logic Rules)

| ID | Quy tac | Loai | Mo ta |
|----|---------|------|-------|
| BBR-14-001 | Gender Separation | Validation | Khong duoc xep benh nhan nam va nu chung phong (tru phong cap cuu, ICU, nhi khoa < 12 tuoi). Configurable theo tenant. |
| BBR-14-002 | Bed Conflict Prevention | Validation | KHONG cho phep phan 2 benh nhan vao cung 1 giuong. He thong phai su dung optimistic locking de tranh race condition. |
| BBR-14-003 | Transfer Approval | Workflow | Chuyen khoa PHAI duoc phe duyet boi truong khoa nhan. Chuyen trong khoa chi can dieu duong truong duyet. |
| BBR-14-004 | Shift Handover Mandatory | Mandatory | Ca truc KHONG duoc ket thuc (clock-out) neu chua hoan thanh ban giao ca. Ngoai le: truong hop khan cap voi phe duyet dieu duong truong. |
| BBR-14-005 | Discharge Checklist Complete | Validation | Benh nhan KHONG duoc xuat vien neu checklist xuat vien chua hoan thanh 100%. Ngoai le: tron vien, tu vong. |
| BBR-14-006 | MAR Source of Truth | Data Integrity | Du lieu MAR PHAI dong bo voi don thuoc tu Module 4. Moi thay doi don thuoc (them/sua/huy) PHAI tu dong cap nhat MAR. |
| BBR-14-007 | Vital Signs Frequency | Validation | Tan suat do sinh hieu PHAI tuan theo y lenh bac si. He thong canh bao neu qua gio do ma chua ghi nhan. |
| BBR-14-008 | Bed Cleaning Time | Automation | Sau khi benh nhan roi giuong (xuat vien, chuyen giuong), trang thai giuong tu dong chuyen sang Cleaning. Sau thoi gian ve sinh (configurable, mac dinh 60 phut), tu dong chuyen sang Available. |
| BBR-14-009 | Nurse-Patient Ratio | Warning | He thong PHAI canh bao khi ty le dieu duong/benh nhan vuot nguong cau hinh (mac dinh: 1:6 noi thuong, 1:2 ICU, 1:4 nhi). |
| BBR-14-010 | Multi-tenant Isolation | Security | Du lieu buong benh cua moi tenant hoan toan cach ly. Giuong, phong, khoa thuoc scope tenant. |
| BBR-14-011 | Audit Immutability | Security | Moi audit log trong module dieu duong PHAI immutable (append-only). Khong co API/endpoint nao cho phep DELETE hoac UPDATE audit log. |
| BBR-14-012 | Soft Delete Only | Data Integrity | Du lieu lam sang (sinh hieu, MAR, ghi chu, danh gia) chi soft delete. Khong bao gio hard delete. Ghi nhan ly do va nguoi xoa vao audit log. |

---

## Data Requirements

### Entities & Relationships

```
┌──────────────────┐     ┌────────────────────┐     ┌──────────────────┐
│      Ward         │     │       Room          │     │       Bed        │
│──────────────────│     │────────────────────│     │──────────────────│
│ id (PK)          │◄────│ wardId (FK)         │◄────│ roomId (FK)      │
│ tenantId (FK)    │     │ tenantId (FK)       │     │ tenantId (FK)    │
│ departmentId(FK) │     │ name                │     │ code             │
│ name             │     │ roomNumber          │     │ bedType          │
│ floor            │     │ roomType            │     │ status           │
│ bedCount         │     │ gender (M/F/Mixed)  │     │ equipment[]      │
│ isActive         │     │ isIsolation         │     │ isActive         │
└──────────────────┘     │ maxBeds             │     └────────┬─────────┘
                         └────────────────────┘              │
                                                             │ 1:N
                                                             ▼
┌───────────────────────────────────────────────────────────────────────┐
│                         BedAssignment                                  │
│───────────────────────────────────────────────────────────────────────│
│ id (PK)                                                                │
│ tenantId (FK)                                                          │
│ bedId (FK)                                                             │
│ patientId (FK) ──────────────────► Patient (Module 1)                 │
│ encounterId (FK) ────────────────► Encounter (Module 3)               │
│ assignedAt (TIMESTAMP)                                                 │
│ dischargedAt (TIMESTAMP, nullable)                                     │
│ assignedBy (FK -> Staff)                                               │
│ status: ACTIVE | DISCHARGED | TRANSFERRED                             │
└───────────────────────────────────────────────────────────────────────┘

┌─────────────────────────┐    ┌────────────────────────┐
│   BedTransfer            │    │   NursingAssessment    │
│─────────────────────────│    │────────────────────────│
│ id (PK)                  │    │ id (PK)                │
│ tenantId (FK)            │    │ tenantId (FK)          │
│ patientId (FK)           │    │ patientId (FK)         │
│ fromBedId (FK)           │    │ encounterId (FK)       │
│ toBedId (FK)             │    │ assessmentType         │
│ reason                   │    │ shiftId (FK)           │
│ transferType             │    │ gcsScore               │
│ requestedBy (FK)         │    │ respiratoryStatus      │
│ approvedBy (FK)          │    │ circulatoryStatus      │
│ approvedAt               │    │ nutritionScreening     │
│ status: PENDING |        │    │ bradenScore            │
│  APPROVED | REJECTED     │    │ barthelIndex           │
│ transferredAt            │    │ psychologicalStatus    │
│ handoffReportId (FK)     │    │ notes                  │
└─────────────────────────┘    │ assessedBy (FK)        │
                                │ signedAt               │
                                └────────────────────────┘

┌─────────────────────────┐    ┌────────────────────────┐
│   NursingCarePlan        │    │   CarePlanIntervention │
│─────────────────────────│    │────────────────────────│
│ id (PK)                  │    │ id (PK)                │
│ tenantId (FK)            │    │ carePlanId (FK)        │
│ patientId (FK)           │    │ interventionCode (NIC) │
│ encounterId (FK)         │    │ description            │
│ nursingDiagnosis (NANDA) │    │ frequency              │
│ goal                     │    │ status                 │
│ outcomeCode (NOC)        │    │ startDate              │
│ status: ACTIVE |         │    │ endDate                │
│  RESOLVED | REVISED      │    │ lastEvaluatedAt        │
│ createdBy (FK)           │    │ evaluationNotes        │
│ approvedBy (FK)          │    └────────────────────────┘
│ createdAt                │
│ updatedAt                │
└─────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                  MedicationAdministration (MAR)                       │
│─────────────────────────────────────────────────────────────────────│
│ id (PK)                                                              │
│ tenantId (FK)                                                        │
│ patientId (FK)                                                       │
│ encounterId (FK)                                                     │
│ prescriptionId (FK) ─────────────► MedicationRequest (Module 4)     │
│ prescriptionItemId (FK)                                              │
│ scheduledTime (TIMESTAMP)                                            │
│ administeredTime (TIMESTAMP, nullable)                               │
│ status: SCHEDULED | GIVEN | HELD | REFUSED | OMITTED | LATE         │
│ reasonNotGiven (TEXT, nullable)                                      │
│ patientVerified (BOOLEAN) — quet vong tay                           │
│ drugVerified (BOOLEAN) — quet barcode thuoc                         │
│ doseVerified (BOOLEAN)                                               │
│ routeVerified (BOOLEAN)                                              │
│ administeredBy (FK -> Staff)                                         │
│ witnessedBy (FK -> Staff, nullable) — cho thuoc kiem soat            │
│ notes (TEXT)                                                         │
│ createdAt, updatedAt                                                 │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────┐    ┌────────────────────────┐
│   VitalSign              │    │   IntakeOutput         │
│─────────────────────────│    │────────────────────────│
│ id (PK)                  │    │ id (PK)                │
│ tenantId (FK)            │    │ tenantId (FK)          │
│ patientId (FK)           │    │ patientId (FK)         │
│ encounterId (FK)         │    │ encounterId (FK)       │
│ temperature              │    │ type: INTAKE | OUTPUT  │
│ heartRate                │    │ category               │
│ systolicBP               │    │ itemName               │
│ diastolicBP              │    │ volume (ml)            │
│ respiratoryRate          │    │ rate (ml/h, nullable)  │
│ spO2                     │    │ startTime              │
│ weight (nullable)        │    │ endTime (nullable)     │
│ newsScore                │    │ characteristics        │
│ newsCategory             │    │ recordedBy (FK)        │
│ painScore (nullable)     │    │ recordedAt             │
│ recordedBy (FK)          │    └────────────────────────┘
│ recordedAt               │
│ method: MANUAL | AUTO    │
└─────────────────────────┘

┌─────────────────────────┐    ┌────────────────────────┐
│   FallRiskAssessment     │    │   PainAssessment       │
│─────────────────────────│    │────────────────────────│
│ id (PK)                  │    │ id (PK)                │
│ tenantId (FK)            │    │ tenantId (FK)          │
│ patientId (FK)           │    │ patientId (FK)         │
│ encounterId (FK)         │    │ encounterId (FK)       │
│ fallHistory (0/25)       │    │ scaleType: NRS | VAS | │
│ secondaryDiagnosis(0/15) │    │  FACES | FLACC | BPS   │
│ ambulatoryAid (0/15/30)  │    │ score                  │
│ ivTherapy (0/20)         │    │ location (body map)    │
│ gait (0/10/20)           │    │ painCharacter          │
│ mentalStatus (0/15)      │    │ aggravatingFactors     │
│ totalScore               │    │ relievingFactors       │
│ riskLevel: LOW |         │    │ interventionGiven      │
│  MODERATE | HIGH         │    │ postInterventionScore  │
│ assessedBy (FK)          │    │ postInterventionTime   │
│ assessedAt               │    │ assessedBy (FK)        │
│ nextAssessmentDue        │    │ assessedAt             │
└─────────────────────────┘    └────────────────────────┘

┌─────────────────────────┐    ┌────────────────────────┐
│   WoundAssessment        │    │   WoundImage           │
│─────────────────────────│    │────────────────────────│
│ id (PK)                  │    │ id (PK)                │
│ tenantId (FK)            │    │ woundAssessmentId (FK) │
│ patientId (FK)           │    │ imageUrl               │
│ encounterId (FK)         │    │ capturedAt             │
│ woundType                │    │ capturedBy (FK)        │
│ location (body map data) │    └────────────────────────┘
│ length (cm)              │
│ width (cm)               │    ┌────────────────────────┐
│ depth (cm)               │    │   PatientHandoff       │
│ woundBedColor            │    │────────────────────────│
│ exudate (type, amount)   │    │ id (PK)                │
│ odor (BOOLEAN)           │    │ tenantId (FK)          │
│ pressureUlcerStage       │    │ patientId (FK)         │
│ treatmentDescription     │    │ encounterId (FK)       │
│ materialsUsed (JSONB)    │    │ handoffType: SHIFT |   │
│ assessedBy (FK)          │    │  TRANSFER | DISCHARGE  │
│ assessedAt               │    │ situation              │
│ nextCareDate             │    │ background             │
└─────────────────────────┘    │ assessment             │
                                │ recommendation         │
┌─────────────────────────┐    │ fromNurseId (FK)       │
│   ShiftHandover          │    │ toNurseId (FK)         │
│─────────────────────────│    │ fromNurseSignedAt      │
│ id (PK)                  │    │ toNurseSignedAt        │
│ tenantId (FK)            │    │ status: DRAFT |        │
│ wardId (FK)              │    │  SIGNED | ACKNOWLEDGED │
│ shiftType: MORNING |     │    └────────────────────────┘
│  AFTERNOON | NIGHT       │
│ shiftDate                │    ┌────────────────────────┐
│ fromNurseId (FK)         │    │   NursingTask          │
│ toNurseId (FK)           │    │────────────────────────│
│ totalPatients            │    │ id (PK)                │
│ checklistCompleted       │    │ tenantId (FK)          │
│ fromNurseSignedAt        │    │ patientId (FK)         │
│ toNurseSignedAt          │    │ encounterId (FK)       │
│ handoverStartedAt        │    │ shiftId (FK)           │
│ handoverCompletedAt      │    │ assignedToNurseId (FK) │
│ status: IN_PROGRESS |    │    │ taskType               │
│  COMPLETED               │    │ description            │
│ notes                    │    │ priority: URGENT |     │
└─────────────────────────┘    │  HIGH | NORMAL | LOW   │
                                │ sourceType: ORDER |    │
┌─────────────────────────┐    │  CARE_PLAN | MANUAL    │
│   RoundingRecord         │    │ sourceId (FK)          │
│─────────────────────────│    │ scheduledTime          │
│ id (PK)                  │    │ completedTime          │
│ tenantId (FK)            │    │ status: PENDING |      │
│ patientId (FK)           │    │  IN_PROGRESS |         │
│ encounterId (FK)         │    │  COMPLETED | OVERDUE | │
│ scheduledTime            │    │  CANCELLED             │
│ completedTime            │    │ completedBy (FK)       │
│ pain (BOOLEAN)           │    │ resultNotes            │
│ position (BOOLEAN)       │    └────────────────────────┘
│ personalNeeds (BOOLEAN)  │
│ placement (BOOLEAN)      │    ┌────────────────────────┐
│ notes                    │    │   IsolationAlert       │
│ roundedBy (FK)           │    │────────────────────────│
└─────────────────────────┘    │ id (PK)                │
                                │ tenantId (FK)          │
┌─────────────────────────┐    │ patientId (FK)         │
│   DischargePlan          │    │ encounterId (FK)       │
│─────────────────────────│    │ isolationType: CONTACT │
│ id (PK)                  │    │  | DROPLET | AIRBORNE  │
│ tenantId (FK)            │    │  | PROTECTIVE          │
│ patientId (FK)           │    │ reason                 │
│ encounterId (FK)         │    │ sourceOrderId (FK)     │
│ plannedDischargeDate     │    │ startedAt              │
│ actualDischargeDate      │    │ endedAt (nullable)     │
│ dischargeType: NORMAL |  │    │ status: ACTIVE | ENDED │
│  TRANSFER | AMA | DEATH  │    │ createdBy (FK)         │
│ doctorSignedOff          │    └────────────────────────┘
│ medicationReady          │
│ educationCompleted       │    ┌────────────────────────┐
│ billingCleared           │    │   NursingNote          │
│ followUpScheduled        │    │────────────────────────│
│ summaryCompleted         │    │ id (PK)                │
│ equipmentReturned        │    │ tenantId (FK)          │
│ status: PLANNING |       │    │ patientId (FK)         │
│  READY | COMPLETED       │    │ encounterId (FK)       │
│ completedBy (FK)         │    │ noteType: DAR | SOAP | │
│ completedAt              │    │  ROUTINE | INCIDENT    │
└─────────────────────────┘    │ data (TEXT)            │
                                │ action (TEXT)          │
┌─────────────────────────┐    │ response (TEXT)        │
│   WristbandPrint         │    │ category               │
│─────────────────────────│    │ signedBy (FK)          │
│ id (PK)                  │    │ signedAt               │
│ tenantId (FK)            │    │ isDeleted (soft)       │
│ patientId (FK)           │    │ createdAt              │
│ encounterId (FK)         │    └────────────────────────┘
│ color: WHITE | RED |     │
│  YELLOW | PURPLE | PINK  │    ┌────────────────────────┐
│ size: ADULT | CHILD |    │    │   NursingAuditLog      │
│  INFANT                  │    │────────────────────────│
│ printedAt                │    │ id (PK)                │
│ printedBy (FK)           │    │ tenantId               │
│ reason: ADMISSION |      │    │ entityType             │
│  REPLACEMENT | ALERT_CHG │    │ entityId               │
└─────────────────────────┘    │ patientId              │
                                │ userId                 │
┌─────────────────────────┐    │ action                 │
│   FallIncident           │    │ resource               │
│─────────────────────────│    │ oldValue (JSONB)       │
│ id (PK)                  │    │ newValue (JSONB)       │
│ tenantId (FK)            │    │ ipAddress              │
│ patientId (FK)           │    │ userAgent              │
│ encounterId (FK)         │    │ createdAt              │
│ occurredAt               │    └────────────────────────┘
│ location                 │
│ circumstances            │
│ injuryDescription        │
│ injurySeverity           │
│ immediateAction          │
│ doctorNotified           │
│ doctorNotifiedAt         │
│ reportedBy (FK)          │
│ incidentReportId         │
└─────────────────────────┘
```

### Data Dictionary (Bang du lieu chinh)

#### Ward (Khoa/Khu)
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| departmentId | UUID | Co | FK -> Department (Module 10) |
| name | VARCHAR(100) | Co | Ten khoa (VD: Noi tong hop, Ngoai chan thuong) |
| floor | VARCHAR(20) | Khong | Tang |
| bedCount | INT | Co | Tong so giuong |
| isActive | BOOLEAN | Co | Trang thai hoat dong |
| createdAt | TIMESTAMP | Co | Ngay tao |
| updatedAt | TIMESTAMP | Co | Ngay cap nhat |

#### Room (Phong/Buong)
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| wardId | UUID | Co | FK -> Ward |
| name | VARCHAR(100) | Co | Ten phong |
| roomNumber | VARCHAR(20) | Co | So phong |
| roomType | ENUM | Co | STANDARD, ISOLATION, ICU, VIP, PEDIATRIC |
| gender | ENUM | Co | MALE, FEMALE, MIXED |
| isIsolation | BOOLEAN | Co | Phong cach ly |
| maxBeds | INT | Co | So giuong toi da |
| isActive | BOOLEAN | Co | Trang thai hoat dong |

#### Bed (Giuong)
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| roomId | UUID | Co | FK -> Room |
| code | VARCHAR(20) | Co | Ma giuong (VD: NOI-P301-B01) |
| bedType | ENUM | Co | STANDARD, PRIORITY, ISOLATION, ICU, PEDIATRIC |
| status | ENUM | Co | AVAILABLE, OCCUPIED, RESERVED, CLEANING, MAINTENANCE, BLOCKED |
| equipment | JSONB | Khong | Thiet bi di kem: oxygen, monitor, ventilator, anti-decubitus_mattress |
| isActive | BOOLEAN | Co | Trang thai hoat dong |
| createdAt | TIMESTAMP | Co | Ngay tao |
| updatedAt | TIMESTAMP | Co | Ngay cap nhat |
| version | INT | Co | Optimistic locking version |

#### BedAssignment (Phan giuong)
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| bedId | UUID | Co | FK -> Bed |
| patientId | UUID | Co | FK -> Patient (Module 1) |
| encounterId | UUID | Co | FK -> Encounter (Module 3) |
| assignedAt | TIMESTAMP | Co | Thoi diem nhap giuong |
| dischargedAt | TIMESTAMP | Khong | Thoi diem roi giuong |
| assignedBy | UUID | Co | FK -> Staff |
| status | ENUM | Co | ACTIVE, DISCHARGED, TRANSFERRED |

#### VitalSign (Sinh hieu)
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| patientId | UUID | Co | FK -> Patient |
| encounterId | UUID | Co | FK -> Encounter |
| temperature | DECIMAL(4,1) | Khong | Nhiet do (°C) |
| heartRate | INT | Khong | Mach (bpm) |
| systolicBP | INT | Khong | HA tam thu (mmHg) |
| diastolicBP | INT | Khong | HA tam truong (mmHg) |
| respiratoryRate | INT | Khong | Nhip tho (lan/phut) |
| spO2 | DECIMAL(4,1) | Khong | Do bao hoa oxy (%) |
| weight | DECIMAL(5,1) | Khong | Can nang (kg) |
| newsScore | INT | Khong | Diem NEWS tu dong tinh |
| newsCategory | ENUM | Khong | LOW, LOW_MEDIUM, MEDIUM, HIGH |
| painScore | INT | Khong | Diem dau (0-10) |
| recordedBy | UUID | Co | FK -> Staff |
| recordedAt | TIMESTAMP | Co | Thoi diem ghi nhan |
| method | ENUM | Co | MANUAL, AUTO |

#### MedicationAdministration (MAR)
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| patientId | UUID | Co | FK -> Patient |
| encounterId | UUID | Co | FK -> Encounter |
| prescriptionId | UUID | Co | FK -> MedicationRequest (Module 4) |
| prescriptionItemId | UUID | Co | FK -> MedicationRequest line item |
| scheduledTime | TIMESTAMP | Co | Gio cho thuoc theo y lenh |
| administeredTime | TIMESTAMP | Khong | Gio cho thuoc thuc te |
| status | ENUM | Co | SCHEDULED, GIVEN, HELD, REFUSED, OMITTED, LATE |
| reasonNotGiven | TEXT | Khong | Ly do khong cho (bat buoc neu Held/Refused/Omitted) |
| patientVerified | BOOLEAN | Co | Da quet vong tay BN |
| drugVerified | BOOLEAN | Co | Da quet barcode thuoc |
| doseVerified | BOOLEAN | Co | Da xac nhan lieu |
| routeVerified | BOOLEAN | Co | Da xac nhan duong dung |
| administeredBy | UUID | Khong | FK -> Staff (dieu duong cho thuoc) |
| witnessedBy | UUID | Khong | FK -> Staff (nguoi chung kien, cho thuoc kiem soat) |
| notes | TEXT | Khong | Ghi chu |

---

## Workflow / Process Flow

### Workflow tong the noi tru (Inpatient Nursing Workflow)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    PHASE 1: NHAP VIEN (ADMISSION)                       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Y lenh nhap vien ──► Phan giuong ──► In vong tay ──► Danh gia nhap  │
│  (tu Module 3)        (F14-03)        (F14-19)         vien (F14-06)  │
│                           │                                 │          │
│                           ▼                                 ▼          │
│                    Dashboard cap nhat              Morse Fall Scale     │
│                    (giuong -> Occupied)             Pain Assessment     │
│                    Event: bed.assigned              Braden Scale        │
│                                                    Nursing Care Plan   │
│                                                    (F14-07)            │
│                                                                         │
│  Song song: Tao task list ──► MAR tu dong tao tu don thuoc (Module 4)  │
│             (F14-16)                                                    │
└─────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────────┐
│              PHASE 2: CHAM SOC HANG NGAY (DAILY CARE)                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Moi ca truc:                                                           │
│  ┌─────────────────────────────────────────────────────────────┐       │
│  │ Ban giao nhan ca ──► Review task list ──► Thuc hien tasks   │       │
│  │ (F14-15)              (F14-16)              │                │       │
│  │                                             ├── Do sinh hieu │       │
│  │                                             │   (F14-09)     │       │
│  │                                             ├── Cho thuoc MAR│       │
│  │                                             │   (F14-08)     │       │
│  │                                             ├── Theo doi I/O │       │
│  │                                             │   (F14-10)     │       │
│  │                                             ├── Di buong 4P  │       │
│  │                                             │   (F14-17)     │       │
│  │                                             ├── Cham soc VT  │       │
│  │                                             │   (F14-13)     │       │
│  │                                             └── Ghi chu DD   │       │
│  │                                                 (F14-24)     │       │
│  │                                                              │       │
│  │ Cuoi ca: Danh gia lai ──► Cap nhat care plan ──► Ban giao   │       │
│  │          (F14-06)         (F14-07)                ca (F14-15)│       │
│  └─────────────────────────────────────────────────────────────┘       │
│                                                                         │
│  Canh bao bat thuong (bat ky luc nao):                                  │
│  ├── Sinh hieu nguy hiem ──► NEWS >= 7 ──► Thong bao BS ngay           │
│  ├── Thuoc tre chua cho ──► Escalate dieu duong truong                  │
│  ├── Te nga xay ra ──► Bao cao su co ──► Danh gia lai Morse            │
│  └── Cach ly can thiet ──► Canh bao + de xuat phong cach ly            │
└─────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    PHASE 3: XUAT VIEN (DISCHARGE)                       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  BS ky xuat vien ──► Ke hoach xuat vien ──► Checklist xuat vien        │
│  (Module 3)          (F14-21)                     │                     │
│                                                   ├── Don thuoc? (M4)   │
│                                                   ├── Thanh toan? (M7)  │
│                                                   ├── Tai kham? (M2)    │
│                                                   ├── Tom tat? (M3)     │
│                                                   ├── Giao duc? (F14-22)│
│                                                   └── Thiet bi? (M8)    │
│                                                                         │
│  Tat ca OK ──► Xac nhan xuat vien ──► Cap nhat giuong ──► Event       │
│                                        Occupied -> Cleaning  discharged │
│                                        -> Available                     │
└─────────────────────────────────────────────────────────────────────────┘
```

### Workflow cho thuoc MAR (Medication Administration Flow)

```
Don thuoc tu Module 4 ──► MAR tu dong tao scheduled entries
                              │
                              ▼
                    Den gio cho thuoc
                    (notification push)
                              │
                              ▼
               ┌──────────────────────────┐
               │  5 Rights Verification    │
               │──────────────────────────│
               │ 1. Quet vong tay BN      │──► FAIL: Sai BN -> STOP
               │ 2. Quet barcode thuoc    │──► FAIL: Sai thuoc -> STOP
               │ 3. Kiem tra lieu         │──► WARNING neu chenh lech
               │ 4. Xac nhan duong dung   │
               │ 5. Kiem tra thoi gian    │──► WARNING neu ngoai cua so
               └──────────────┬───────────┘
                              │
                              ▼
               ┌──────────────────────────┐
               │  Allergy Check (auto)     │
               │──────────────────────────│
               │ Di ung? ──Yes──► CRITICAL │──► STOP, bao BS
               │         └─No──► Continue  │
               └──────────────┬───────────┘
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
              Cho thuoc OK        Khong cho thuoc
              Status: GIVEN       Status: HELD/REFUSED/OMITTED
              Ghi nhan thoi gian  Ghi nhan ly do (bat buoc)
                    │                   │
                    ▼                   ▼
              Event: medication.    Canh bao dieu duong truong
              administered          (neu thuoc quan trong)
```

### Workflow ban giao ca truc (Shift Handover Flow)

```
30 phut truoc ket thuc ca
         │
         ▼
  He thong nhac: "Chua ban giao ca"
         │
         ▼
  DD giao ca mo man hinh ban giao
         │
         ▼
  ┌────────────────────────────────┐
  │ Danh sach BN trong ca          │
  │ (SBAR tu dong dien)            │
  │                                │
  │ BN 1: [S][B][A][R] + Note     │
  │ BN 2: [S][B][A][R] + Note     │
  │ BN 3: [S][B][A][R] + Note     │
  │ ...                            │
  │                                │
  │ Highlight: thuoc tre, y lenh   │
  │ chua thuc hien, XN bat thuong  │
  └────────────┬───────────────────┘
               │
               ▼
  Checklist ban giao
  [ ] Review toan bo BN
  [ ] Y lenh chua thuc hien
  [ ] Thuoc chua cho
  [ ] Van de dac biet
  [ ] Thiet bi da kiem tra
               │
               ▼
  DD giao ca ky ──► DD nhan ca ky
  (chu ky so)       (chu ky so)
               │
               ▼
  Ban giao hoan tat
  Task list chuyen sang DD nhan ca
  Event: shift.handover.completed
```

---

## Integration Points

### Lien thong voi cac module noi bo

| Module lien thong | Diem tich hop | Chieu du lieu | Mo ta |
|-------------------|---------------|---------------|-------|
| **Module 1: Patient Administration** | Patient demographics, allergies, medical history, insurance | Read | Load thong tin benh nhan khi phan giuong, kiem tra di ung khi cho thuoc, in vong tay |
| **Module 2: Appointment & Scheduling** | Follow-up appointment | Write | Tao lich tai kham khi xuat vien |
| **Module 3: Clinical EMR** | Encounter, diagnosis, orders, clinical notes | Read/Write | Tao encounter noi tru khi nhap vien; doc y lenh bac si de tao task; luu ghi chu dieu duong vao benh an |
| **Module 4: Prescription & Pharmacy** | MedicationRequest, drug catalog, allergy check | Read/Write | Doc don thuoc de tao MAR; cap nhat trang thai cho thuoc; kiem tra di ung truoc khi cho thuoc |
| **Module 5: Laboratory** | Lab orders, lab results | Read | Doc ket qua xet nghiem cho SBAR handoff; canh bao ket qua bat thuong |
| **Module 7: Billing** | Invoice, payment status | Read | Kiem tra vien phi da thanh toan truoc khi xuat vien |
| **Module 8: Inventory** | Medical supplies | Read/Write | Tru vat tu khi cham soc vet thuong; kiem tra thiet bi y te khi xuat vien |
| **Module 9: Reporting & Analytics** | KPI data, ward statistics | Write | Cung cap du lieu cho bao cao tong hop benh vien |
| **Module 10: Administration** | Staff, roles, departments, shifts | Read | Load danh sach dieu duong theo khoa va ca truc; kiem tra phan quyen |
| **Module 12: Patient Portal & Mobile** | Patient education, notifications | Write | Gui tai lieu giao duc suc khoe; thong bao lich tai kham |
| **Module 13: Integration** | BHXH XML 4210, CDC reporting | Write | Gui du lieu noi tru len cong BHXH; bao cao benh truyen nhiem len CDC |
| **Module 15: Operating Room & Surgery** | PACU handoff, post-op orders | Read/Write | Nhan benh nhan tu PACU ve buong benh; doc chi dinh hau phau de tao task |
| **Module 16: Compliance & Security** | RBAC, audit trail, encryption | Read/Write | Phan quyen truy cap; ghi audit log bat bien |

### Lien thong voi he thong ben ngoai

| He thong | Chuan giao tiep | Mo ta |
|----------|-----------------|-------|
| Cong BHXH | XML 4210 | Gui du lieu noi tru: ngay nhap/xuat vien, chan doan, thuoc, vat tu |
| CDC Portal | API BYT | Bao cao benh truyen nhiem (khi co canh bao cach ly) |
| Thiet bi monitoring (Patient Monitor) | HL7 v2 ORU | Nhan sinh hieu tu dong tu monitor tai giuong (phase 2) |
| May in vong tay (Wristband Printer) | Thermal print protocol | Gui lenh in vong tay |
| Thiet bi quet barcode | HID / Bluetooth | Quet ma vong tay benh nhan va barcode thuoc |

### Event-Driven Integration (Kafka Topics)

| Topic | Producer | Consumer(s) | Mo ta |
|-------|----------|-------------|-------|
| `bed.assigned` | Module 14 | Module 3 (encounter update), Module 7 (billing start) | Benh nhan da duoc phan giuong |
| `bed.transferred` | Module 14 | Module 3 (encounter update), Module 10 (staff reassign) | Benh nhan da chuyen giuong/khoa |
| `bed.released` | Module 14 | Module 9 (analytics), Module 7 (billing) | Giuong da duoc giai phong |
| `patient.discharged` | Module 14 | Module 1 (status update), Module 7 (final billing), Module 2 (follow-up) | Benh nhan da xuat vien |
| `medication.administered` | Module 14 | Module 4 (pharmacy update), Module 9 (analytics) | Thuoc da duoc cho cho benh nhan |
| `vitalsigns.recorded` | Module 14 | Module 3 (EMR update), Module 9 (analytics) | Sinh hieu da duoc ghi nhan |
| `vitalsigns.critical` | Module 14 | Module 3 (alert to doctor), Module 16 (incident log) | Sinh hieu o muc nguy hiem |
| `fall.incident` | Module 14 | Module 16 (incident report), Module 9 (analytics) | Su kien te nga xay ra |
| `isolation.activated` | Module 14 | Module 13 (CDC report), Module 16 (compliance) | Canh bao cach ly duoc kich hoat |
| `shift.handover.completed` | Module 14 | Module 10 (shift tracking), Module 9 (analytics) | Ban giao ca truc hoan tat |
| `nursing.task.overdue` | Module 14 | Module 16 (compliance alert) | Task dieu duong bi tre han |

---

## Compliance & Regulations

### Quy dinh Viet Nam

| Quy dinh | Noi dung lien quan | Yeu cau cu the cho Module 14 |
|----------|--------------------|------------------------------|
| **Luat Kham benh, chua benh 2023** (Luat 15/2023/QH15) | Dieu 59: Ho so benh an; Dieu 69: Luu tru ho so benh an; Dieu 15: Quyen duoc thong tin | Phieu theo doi dieu duong, phieu cham soc, sinh hieu, MAR la thanh phan bat buoc cua ho so benh an dien tu. Giao duc benh nhan truoc xuat vien la nghia vu phap ly. |
| **Thong tu 13/2025/TT-BYT** (hoac Thong tu 46/2018/TT-BYT) | Huong dan trien khai ho so benh an dien tu | Phieu theo doi dieu duong, phieu theo doi truyen dich, phieu ban giao benh nhan phai luu trong BADT voi chu ky so hop le. Luu tru toi thieu 10 nam (benh thuong), 20 nam (benh nang), vinh vien (nghien cuu). |
| **QCVN 01:2025/BYT** | Cau truc thong diep du lieu trao doi voi CSDL quoc gia ve BADT | Du lieu noi tru (ngay nhap/xuat vien, chan doan, dieu tri) phai tuan thu cau truc QCVN khi gui len CSDL quoc gia |
| **QD 130/QD-BYT & QD 4750/QD-BYT** | Chuan du lieu dau ra BHXH | Du lieu noi tru gui cong BHXH: ngay vao, ngay ra, chan doan, thuoc, vat tu, dich vu theo dung format XML 4210 |
| **Nghi dinh 13/2023/ND-CP** (PDPD) | Bao ve du lieu ca nhan | Du lieu suc khoe la du lieu nhay cam; DPIA bat buoc; Consent xu ly du lieu ro rang; Thong bao vi pham trong 72 gio |
| **Nghi dinh 53/2022/ND-CP** | Data localization | Du lieu benh nhan noi tru phai co ban sao luu tren server tai Viet Nam |
| **Thong tu 19/2013/TT-BYT** | Huong dan quan ly chat luong benh vien | KPI dieu duong (ty le te nga, loet ty de, nhiem khuan BV) la chi so chat luong bat buoc bao cao |
| **Thong tu 31/2021/TT-BYT** | Quy dinh hoat dong dieu duong trong benh vien | Quy trinh ban giao ca, ghi chep dieu duong, ke hoach cham soc la bat buoc. Ty le dieu duong/benh nhan co quy dinh toi thieu. |

### Chuan quoc te

| Chuan | Ap dung | Chi tiet |
|-------|---------|----------|
| **HL7 FHIR R4** | Encounter, Observation, MedicationAdministration, CarePlan, Flag | Du lieu noi tru map voi FHIR resources. Vital signs theo FHIR Observation profile. MAR theo MedicationAdministration. |
| **LOINC** | Ma hoa sinh hieu | Nhiet do (8310-5), Mach (8867-4), HA tam thu (8480-6), HA tam truong (8462-4), Nhip tho (9279-1), SpO2 (2708-6) |
| **SNOMED CT** | Ma hoa van de dieu duong, can thiep | Nursing diagnosis, interventions, outcomes coding |
| **NANDA-I** | Nursing diagnosis taxonomy | Phan loai van de dieu duong chuan quoc te |
| **NIC / NOC** | Nursing interventions & outcomes | Phan loai can thiep va ket qua dieu duong |
| **NEWS / MEWS** | Early Warning Score | He thong diem canh bao som: phat hien benh nhan co nguy co suy giam |
| **Morse Fall Scale** | Danh gia nguy co te nga | Thang diem 6 tieu chi, phan loai 3 muc nguy co |
| **Braden Scale** | Danh gia nguy co loet ty de | 6 tieu chi: cam nhan, do am, hoat dong, di dong, dinh duong, ma sat |
| **NPUAP/EPUAP** | Phan loai loet ty de | Stage I-IV, Unstageable, Deep Tissue Injury |
| **SBAR** | Communication framework | Situation-Background-Assessment-Recommendation cho ban giao |
| **HIPAA Security Rule** | Bao mat du lieu | Ma hoa TLS 1.3 in transit, AES-256 at rest; MFA cho truy cap du lieu benh nhan; Audit trail bat bien |
| **ISO/IEC 27001:2022** | ISMS | Quan ly an toan thong tin cho du lieu dieu duong |
| **JCI (Joint Commission International)** | IPSG (International Patient Safety Goals) | IPSG.1: Patient identification; IPSG.3: Medication safety; IPSG.6: Fall risk reduction |

### RBAC - Phan quyen truy cap Module 14

| Role | Quyen | Chi tiet |
|------|-------|----------|
| **Head Nurse (Dieu duong truong)** | Full Read/Write + Approve | Xem toan bo benh nhan trong khoa, phan cong dieu duong, duyet chuyen giuong, xem KPI, quan ly ca truc. |
| **Staff Nurse (Dieu duong lam sang)** | Read/Write (assigned patients) | Ghi sinh hieu, cho thuoc MAR, ghi chu, danh gia, cham soc vet thuong, ban giao ca. Chi truy cap benh nhan duoc phan cong. |
| **Doctor (Bac si dieu tri)** | Read + Limited Write | Xem sinh hieu, MAR, ghi chu dieu duong, ke hoach cham soc. Khong sua du lieu dieu duong. |
| **Department Head (Truong khoa)** | Full Read + Approve | Xem toan bo du lieu, duyet chuyen khoa, xem analytics. |
| **Nurse Aid (Ho ly)** | Limited Read/Write | Ghi nhan di buong, I/O don gian. Khong truy cap thuoc, danh gia lam sang. |
| **Admin** | Configuration | Cau hinh giuong/phong/khoa, template danh gia, tan suat, nguong canh bao. |
| **Finance** | Read (billing-related only) | Xem thong tin xuat vien, ngay nam vien. KHONG xem du lieu lam sang. |
| **Auditor** | Read-only audit logs | Xem nhat ky dieu duong. KHONG sua bat ky du lieu nao. |

---

## Acceptance Criteria

### Tieu chi nghiem thu tong the cho Module 14

#### Chuc nang cot loi (Core Functionality)
- [ ] AC-001: Cau hinh Ward > Room > Bed theo cau truc phan cap voi multi-tenant isolation
- [ ] AC-002: Dashboard giuong benh real-time voi color-coded trang thai, cap nhat qua WebSocket
- [ ] AC-003: Phan giuong cho benh nhan voi goi y thong minh (gioi tinh, cach ly, loai giuong)
- [ ] AC-004: Chuyen giuong/chuyen khoa voi workflow phe duyet va ban giao SBAR tu dong
- [ ] AC-005: Thong ke buong benh (census) real-time: tong BN, nhap/xuat trong ngay, cong suat
- [ ] AC-006: Phieu danh gia dieu duong toan dien voi template theo chuyen khoa
- [ ] AC-007: Ke hoach cham soc NANDA-NIC-NOC voi review dinh ky
- [ ] AC-008: MAR hien thi timeline thuoc voi 5 Rights verification (barcode scan BN + thuoc)
- [ ] AC-009: Bieu do sinh hieu line chart voi tu dong tinh NEWS/MEWS va canh bao
- [ ] AC-010: Theo doi I/O voi can bang dich tu dong va canh bao bat thuong
- [ ] AC-011: Danh gia nguy co te nga Morse Fall Scale voi tu dong de xuat can thiep
- [ ] AC-012: Danh gia dau da thang diem (NRS, FACES, FLACC, BPS) voi truoc/sau can thiep
- [ ] AC-013: Ghi nhan cham soc vet thuong voi body map, chup anh, theo doi tien trien
- [ ] AC-014: Phieu ban giao SBAR tu dong dien tu he thong voi ky xac nhan hai ben
- [ ] AC-015: Ban giao ca truc co checklist, ky so hai ben, canh bao chua ban giao
- [ ] AC-016: Quan ly task dieu duong voi tu dong tao tu y lenh, phan cong, theo doi tien do
- [ ] AC-017: Lich di buong 4P voi ghi nhan va canh bao qua gio
- [ ] AC-018: Canh bao cach ly tu dong tu chan doan/XN voi loai cach ly va PPE checklist
- [ ] AC-019: In vong tay dinh danh voi QR/barcode, mau sac theo canh bao, nhieu kich thuoc
- [ ] AC-020: Dashboard khoi luong cong viec voi nurse-patient ratio va de xuat can bang
- [ ] AC-021: Ke hoach xuat vien voi checklist lien thong Module 2, 3, 4, 7 va tu dong cap nhat giuong
- [ ] AC-022: Giao duc benh nhan voi thu vien tai lieu ICD-10 linked va digital acknowledgement
- [ ] AC-023: KPI dieu duong dashboard voi trend, benchmark, drill-down
- [ ] AC-024: Ghi chu dieu duong DAR/SOAP voi smart macros va chu ky so
- [ ] AC-025: Phan tich buong benh: occupancy rate, ALOS, readmission rate, turnover rate

#### An toan benh nhan (Patient Safety)
- [ ] AC-PS-001: 5 Rights verification bat buoc truoc moi lan cho thuoc — khong the bypass
- [ ] AC-PS-002: Kiem tra di ung tu dong truoc cho thuoc — CRITICAL ALERT neu phat hien
- [ ] AC-PS-003: NEWS >= 7 tu dong thong bao bac si dieu tri — ghi nhan thoi diem canh bao va phan hoi
- [ ] AC-PS-004: Sinh hieu critical (SpO2 < 90%, HA < 80/50) tu dong escalate
- [ ] AC-PS-005: Benh nhan Morse >= 51 co canh bao tren dashboard, vong tay vang, care plan phong te nga
- [ ] AC-PS-006: Canh bao cach ly hien thi tren dashboard, ho so BN, vong tay — khong the tat
- [ ] AC-PS-007: Xac nhan danh tinh benh nhan bang quet vong tay truoc moi can thiep

#### Bao mat & Tuan thu (Security & Compliance)
- [ ] AC-SEC-001: Multi-tenant data isolation: du lieu buong benh hoan toan cach ly giua cac tenant
- [ ] AC-SEC-002: RBAC enforcement: dieu duong chi truy cap benh nhan duoc phan cong
- [ ] AC-SEC-003: Audit log bat bien: khong co API nao cho phep DELETE/UPDATE audit log
- [ ] AC-SEC-004: Du lieu ma hoa AES-256 at rest, TLS 1.3 in transit
- [ ] AC-SEC-005: Chu ky so tren phieu ban giao, danh gia, ghi chu tuan thu Luat Giao dich dien tu 2023
- [ ] AC-SEC-006: Soft delete cho toan bo du lieu lam sang — khong hard delete

#### Hieu suat (Performance)
- [ ] AC-PERF-001: Dashboard giuong benh load < 2 giay cho 200 giuong
- [ ] AC-PERF-002: WebSocket update trang thai giuong < 500ms
- [ ] AC-PERF-003: MAR timeline load < 1 giay cho 20 thuoc x 7 ngay
- [ ] AC-PERF-004: Bieu do sinh hieu render < 1 giay cho 30 ngay du lieu
- [ ] AC-PERF-005: Tim kiem benh nhan/giuong < 500ms
- [ ] AC-PERF-006: Ban giao ca load < 2 giay cho 30 benh nhan
- [ ] AC-PERF-007: KPI dashboard load < 3 giay cho du lieu 1 nam

#### Tich hop (Integration)
- [ ] AC-INT-001: Lien thong Module 1: auto-load patient demographics, allergies khi phan giuong va cho thuoc
- [ ] AC-INT-002: Lien thong Module 2: tu dong tao lich tai kham khi xuat vien
- [ ] AC-INT-003: Lien thong Module 3: tao encounter noi tru, luu ghi chu vao benh an, doc y lenh
- [ ] AC-INT-004: Lien thong Module 4: MAR dong bo voi don thuoc, kiem tra di ung, cap nhat trang thai cho thuoc
- [ ] AC-INT-005: Lien thong Module 5: doc ket qua XN cho SBAR, canh bao XN bat thuong
- [ ] AC-INT-006: Lien thong Module 7: kiem tra vien phi truoc xuat vien
- [ ] AC-INT-007: Lien thong Module 8: tru vat tu cham soc vet thuong
- [ ] AC-INT-008: Lien thong Module 13: gui du lieu noi tru len cong BHXH
- [ ] AC-INT-009: Lien thong Module 15: nhan benh nhan tu PACU, doc chi dinh hau phau
- [ ] AC-INT-010: Kafka events phat dung cho: bed.assigned, bed.transferred, patient.discharged, medication.administered, vitalsigns.critical, fall.incident, isolation.activated, shift.handover.completed

---

## Phu luc

### A. FHIR Resource Mapping

| Entity trong Module 14 | FHIR R4 Resource | Ghi chu |
|-------------------------|-------------------|---------|
| Ward / Room / Bed | Location | Location.type: ward / room / bed. Location.physicalType hierarchy. |
| BedAssignment | Encounter (inpatient) | Encounter.class: IMP (inpatient). Location reference. |
| VitalSign | Observation | Category: vital-signs. LOINC codes cho tung chi so. |
| MedicationAdministration (MAR) | MedicationAdministration | Status: completed / not-done. Medication reference. |
| NursingAssessment | Observation / QuestionnaireResponse | Custom profile cho danh gia dieu duong. |
| NursingCarePlan | CarePlan | Category: nursing. Activity = intervention. |
| FallRiskAssessment | RiskAssessment | Prediction: fall risk. Morse score. |
| PainAssessment | Observation | Code: 72514-3 (pain severity). |
| WoundAssessment | Observation | Code: wound assessment panel. BodySite reference. |
| PatientHandoff | Communication | Category: handoff-communication. |
| IsolationAlert | Flag | Category: safety. Code: isolation type. |
| NursingNote | DocumentReference | Type: nursing-note. |
| NursingTask | Task | Status: requested / in-progress / completed. |
| DischargePlan | CarePlan | Category: discharge. Intent: plan. |
| IntakeOutput | Observation | Code: intake/output panel. Component for each entry. |

### B. Glossary (Thuat ngu)

| Thuat ngu | Tieng Viet | Mo ta |
|-----------|------------|-------|
| ALOS | Thoi gian nam vien trung binh | Average Length of Stay |
| Barthel Index | Chi so Barthel | Thang diem danh gia kha nang tu cham soc (0-100) |
| Braden Scale | Thang Braden | Danh gia nguy co loet ty de (6-23, diem thap = nguy co cao) |
| Census | Thong ke buong benh | So benh nhan dang nam vien tai mot thoi diem |
| DAR | Du lieu — Hanh dong — Phan hoi | Phuong phap ghi chu dieu duong: Data-Action-Response |
| Fall Incident | Su kien te nga | Benh nhan bi te trong qua trinh dieu tri noi tru |
| GCS | Thang diem Glasgow | Glasgow Coma Scale — danh gia y thuc (3-15) |
| I/O | Vao/Ra | Intake/Output — theo doi can bang dich |
| MAR | Phieu theo doi thuoc | Medication Administration Record |
| Morse Fall Scale | Thang Morse | Danh gia nguy co te nga (0-125) |
| NANDA-I | Phan loai chan doan dieu duong | North American Nursing Diagnosis Association International |
| NEWS | Diem canh bao som | National Early Warning Score (0-20) |
| NIC | Phan loai can thiep dieu duong | Nursing Interventions Classification |
| NOC | Phan loai ket qua dieu duong | Nursing Outcomes Classification |
| NPO | Nhin an | Nil Per Os — nhin an truoc phau thuat |
| NPUAP/EPUAP | Hoi loet ty de My/Chau Au | National/European Pressure Ulcer Advisory Panel |
| NRS | Thang diem so | Numeric Rating Scale — danh gia dau (0-10) |
| PPE | Trang bi bao ho ca nhan | Personal Protective Equipment |
| SBAR | Khung giao tiep ban giao | Situation-Background-Assessment-Recommendation |
| Shift Handover | Ban giao ca truc | Quy trinh chuyen giao trach nhiem giua 2 ca dieu duong |
| 5 Rights | 5 Dung | Right Patient, Right Drug, Right Dose, Right Route, Right Time |

### C. Assumptions & Risks

#### Assumptions (Gia dinh)
1. Benh vien da co thiet bi tablet/PC tai cac tram dieu duong va tai giuong benh (bedside charting)
2. Benh vien da co he thong chu ky so hop le theo Luat Giao dich dien tu 2023
3. Module 1 (Patient), Module 3 (Clinical EMR), Module 4 (Pharmacy), Module 7 (Billing), Module 10 (Administration) da duoc trien khai truoc Module 14
4. Benh vien da co may in vong tay (thermal wristband printer) va may quet barcode
5. Ket noi mang Wi-Fi tai cac khoa noi tru on dinh (co offline fallback cho sinh hieu va MAR)
6. Dieu duong duoc dao tao su dung thiet bi di dong va he thong EMR

#### Risks (Rui ro)

| # | Rui ro | Tac dong | Xac suat | Giai phap |
|---|--------|----------|----------|-----------|
| 1 | Mang Wi-Fi mat ket noi tai khoa noi tru | Cao | Trung binh | Offline mode cho sinh hieu, MAR, ghi chu. Sync khi co mang lai. Progressive Web App (PWA) caching. |
| 2 | Dieu duong khang cu chuyen doi tu giay sang dien tu | Cao | Cao | Training plan chi tiet; Giao dien toi gian, quick-tap; Chung minh giam thoi gian giay to; Champion user tai moi khoa |
| 3 | Barcode scanner/tablet hong giua ca truc | Trung binh | Trung binh | Cho phep manual override voi ghi nhan ly do vao audit log; Du phong thiet bi |
| 4 | Du lieu MAR khong dong bo kip voi don thuoc moi | Cao | Thap | Kafka event-driven real-time; Retry mechanism; Reconciliation check dinh ky |
| 5 | Qua nhieu canh bao gay "alert fatigue" cho dieu duong | Cao | Trung binh | Configurable alert thresholds theo tenant; Phan loai muc do canh bao ro rang; Chi CRITICAL la hard-stop |
| 6 | Ty le dieu duong/benh nhan thuc te vuot xa cau hinh | Trung binh | Cao | Warning chi mang tinh tham khao; Khong block hoat dong; Escalate len ban giam doc |

### D. Dependencies (Phu thuoc)

```
Module 14 (Nursing & Ward Management)
    │
    ├── DEPENDS ON (phai co truoc):
    │   ├── Module 1: Patient Administration (patient data, allergies)
    │   ├── Module 3: Clinical EMR (encounter, diagnosis, orders)
    │   ├── Module 4: Prescription & Pharmacy (medication orders for MAR)
    │   ├── Module 7: Billing (payment status for discharge)
    │   ├── Module 10: Administration (staff, roles, departments, shifts)
    │   └── Module 16: Compliance & Security (RBAC, audit, encryption)
    │
    ├── INTEGRATES WITH (song song):
    │   ├── Module 2: Appointment & Scheduling (follow-up scheduling)
    │   ├── Module 5: Laboratory (lab results for handoff, isolation triggers)
    │   ├── Module 8: Inventory (wound care supplies, equipment tracking)
    │   ├── Module 12: Patient Portal & Mobile (patient education delivery)
    │   ├── Module 13: Integration (BHXH, CDC reporting)
    │   └── Module 15: Operating Room & Surgery (PACU handoff, post-op orders)
    │
    └── CONSUMED BY (module khac doc):
        └── Module 9: Reporting & Analytics (ward KPIs, nursing quality metrics)
```
