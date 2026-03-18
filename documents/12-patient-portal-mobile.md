# Module 12: Cổng bệnh nhân & Mobile (Patient Portal & Mobile)

## Overview

### Mô tả tổng quan
Module 12 cung cấp giao diện tự phục vụ (self-service) cho bệnh nhân thông qua ứng dụng mobile (iOS/Android) và web portal. Đây là kênh giao tiếp chính giữa bệnh nhân và cơ sở y tế, cho phép bệnh nhân chủ động quản lý sức khỏe cá nhân, đặt lịch khám, xem kết quả, thanh toán và tương tác với bác sĩ điều trị.

Trong mô hình EMR SaaS multi-tenant, mỗi tenant (bệnh viện/phòng khám) có thể cấu hình portal riêng với branding, tính năng bật/tắt, và chính sách truy cập phù hợp. Bệnh nhân có thể có tài khoản tại nhiều tenant nhưng dữ liệu được cách ly hoàn toàn giữa các tenant.

### Số lượng tính năng: 25

### Stakeholders chính

| Stakeholder | Vai trò | Mức quan tâm | Mức ảnh hưởng | Mối quan tâm chính |
|---|---|---|---|---|
| Bệnh nhân | Người dùng cuối chính | Cao | Cao | Dễ sử dụng, truy cập nhanh kết quả, bảo mật thông tin |
| Bác sĩ điều trị | Người nhận tương tác | Cao | Cao | Không bị làm phiền quá mức, thông tin chính xác từ bệnh nhân |
| Điều dưỡng | Hỗ trợ tương tác | Trung bình | Trung bình | Giảm tải công việc hướng dẫn, trả lời điện thoại |
| Lễ tân / CSKH | Hỗ trợ bệnh nhân | Cao | Trung bình | Giảm số cuộc gọi, giảm hàng đợi |
| IT Manager | Quản trị kỹ thuật | Cao | Trung bình | Bảo mật, hiệu năng, tích hợp |
| Giám đốc bệnh viện | Sponsor | Cao | Cao | Tăng trải nghiệm bệnh nhân, giảm chi phí vận hành |
| Phòng tài chính | Liên quan thanh toán | Trung bình | Thấp | Đối soát thanh toán online |
| Dược sĩ | Liên quan đơn thuốc | Trung bình | Thấp | Bệnh nhân hiểu đúng đơn thuốc |

### Phụ thuộc module khác

| Module phụ thuộc | Lý do |
|---|---|
| M1 - Quản lý bệnh nhân | Hồ sơ bệnh nhân, demographics, dị ứng |
| M2 - Lịch hẹn & Xếp lịch | Đặt lịch, hủy lịch, đổi lịch |
| M3 - Bệnh án điện tử | Xem hồ sơ sức khỏe, lịch sử khám |
| M4 - Đơn thuốc & Dược | Xem đơn thuốc, nhắc uống thuốc |
| M5 - Xét nghiệm | Xem kết quả xét nghiệm |
| M6 - Chẩn đoán hình ảnh | Xem kết quả CĐHA |
| M7 - Thanh toán | Thanh toán online, lịch sử hóa đơn |
| M10 - Quản trị hệ thống | RBAC, cấu hình tenant |
| M11 - Khám từ xa | Lịch sử khám từ xa, video call |
| M13 - Tích hợp | FHIR API, push notification gateway, payment gateway |
| M16 - Tuân thủ & Bảo mật | MFA, mã hóa, consent, audit trail |

---

## Business Requirements

### BR-12-001: Đăng ký và Xác thực bệnh nhân
- Bệnh nhân có thể tự tạo tài khoản bằng số điện thoại hoặc email
- Hỗ trợ đăng nhập bằng OTP (SMS/email), mật khẩu, hoặc sinh trắc học (vân tay, Face ID)
- Tích hợp Keycloak làm Identity Provider với realm riêng cho bệnh nhân (tách biệt với nhân viên y tế)
- Xác minh danh tính bệnh nhân trước khi liên kết với hồ sơ y tế (khớp tên, ngày sinh, CCCD/CMND, số điện thoại)
- Hỗ trợ Social Login (Zalo, Google) như phương thức đăng nhập phụ
- MFA bắt buộc khi truy cập dữ liệu y tế nhạy cảm (kết quả xét nghiệm, bệnh án)
- Session timeout cấu hình theo tenant (mặc định 30 phút, tối đa 60 phút)

### BR-12-002: Xem hồ sơ sức khỏe
- Bệnh nhân xem được thông tin cá nhân, tiền sử bệnh, dị ứng, thuốc đang dùng
- Hiển thị theo timeline (dòng thời gian) và theo danh mục (category)
- Chỉ hiển thị dữ liệu đã được bác sĩ phê duyệt (trạng thái "released")
- Bác sĩ có quyền tạm ẩn (withhold) thông tin nhất định trước khi công bố cho bệnh nhân (ví dụ: chẩn đoán ung thư cần tư vấn trực tiếp)
- Dữ liệu hiển thị theo chuẩn FHIR Patient, Condition, AllergyIntolerance, MedicationStatement resources
- Hỗ trợ xem đa ngôn ngữ (Tiếng Việt mặc định, Tiếng Anh)

### BR-12-003: Xem kết quả xét nghiệm
- Hiển thị kết quả xét nghiệm với giá trị, đơn vị, khoảng tham chiếu
- Đánh dấu trực quan kết quả bất thường (đỏ = cao, vàng = cảnh báo, xanh = bình thường)
- Biểu đồ xu hướng (trend chart) cho các chỉ số theo dõi qua nhiều lần xét nghiệm
- Chỉ hiển thị sau khi bác sĩ lab đã duyệt và release kết quả
- Cấu hình thời gian trễ (delay) trước khi kết quả hiển thị cho bệnh nhân (mặc định: 0 giờ, cấu hình theo tenant)
- Hỗ trợ tải về phiếu kết quả dạng PDF
- Gửi push notification khi có kết quả mới

### BR-12-004: Xem kết quả chẩn đoán hình ảnh (CĐHA)
- Hiển thị báo cáo CĐHA (X-quang, CT, MRI, siêu âm) đã được bác sĩ đọc kết quả
- Xem ảnh DICOM thông qua web viewer (chỉ chế độ xem, không cho phép chỉnh sửa)
- Hỗ trợ zoom, pan, điều chỉnh độ sáng/tương phản trên ảnh
- Tải về báo cáo dạng PDF
- Chỉ hiển thị sau khi bác sĩ CĐHA đã duyệt và release

### BR-12-005: Đặt lịch hẹn online
- Bệnh nhân chọn cơ sở, chuyên khoa, bác sĩ, ngày giờ khám
- Hiển thị slot trống theo thời gian thực (real-time availability)
- Hỗ trợ đặt lịch khám mới, tái khám, và khám từ xa (telemedicine)
- Đặt lịch cho bản thân hoặc thành viên gia đình (proxy booking)
- Xác nhận lịch hẹn qua push notification và SMS
- Hủy lịch hẹn với lý do (bắt buộc nhập lý do)
- Đổi lịch hẹn trong phạm vi cho phép (trước 24 giờ mặc định, cấu hình theo tenant)
- Kiểm tra trùng lịch tự động (không cho đặt 2 lịch cùng ngày giờ)
- Giới hạn số lượng đặt lịch tối đa/ngày/bệnh nhân (chống spam, mặc định 3 lịch/ngày)
- Tích hợp thanh toán trước (prepayment) nếu tenant bắt buộc

### BR-12-006: Lịch sử khám bệnh
- Hiển thị toàn bộ lịch sử khám bệnh tại cơ sở y tế đó
- Thông tin mỗi lượt khám: ngày, bác sĩ, chuyên khoa, chẩn đoán chính (ICD-10), trạng thái
- Xem chi tiết lượt khám: SOAP note (phần được phép), đơn thuốc, xét nghiệm, CĐHA
- Lọc theo khoảng thời gian, chuyên khoa, bác sĩ
- Hiển thị theo timeline hoặc danh sách

### BR-12-007: Xem đơn thuốc
- Hiển thị đơn thuốc đã kê với thông tin: tên thuốc, liều dùng, cách dùng, số lượng, thời gian
- Phân biệt đơn thuốc đang sử dụng và đơn thuốc đã kết thúc
- Hiển thị cảnh báo tương tác thuốc (nếu có)
- Hỗ trợ tải về đơn thuốc dạng PDF (theo mẫu Bộ Y tế)
- Liên kết với tính năng nhắc uống thuốc

### BR-12-008: Nhắc uống thuốc
- Tự động tạo lịch nhắc từ đơn thuốc đang hiệu lực
- Push notification nhắc trước giờ uống thuốc (thời gian nhắc cấu hình: 5/10/15/30 phút)
- Bệnh nhân xác nhận "đã uống" hoặc "bỏ qua" mỗi lần nhắc
- Biểu đồ tuân thủ uống thuốc (adherence tracking)
- Hỗ trợ nhắc cho nhiều đơn thuốc đồng thời
- Bệnh nhân có thể tự thêm nhắc thuốc cá nhân (thuốc mua ngoài)
- Dữ liệu tuân thủ được chia sẻ với bác sĩ điều trị (với consent của bệnh nhân)

### BR-12-009: Thanh toán online
- Hiển thị hóa đơn chưa thanh toán với chi tiết dịch vụ
- Phân tách rõ: tổng chi phí, phần BHYT chi trả, phần bệnh nhân đóng
- Tích hợp cổng thanh toán: VNPay, Momo, chuyển khoản ngân hàng, thẻ quốc tế (Visa/Mastercard)
- Xác nhận thanh toán thành công qua push notification và email
- Hỗ trợ thanh toán từng phần (partial payment) nếu tenant cho phép
- Xuất hóa đơn điện tử sau thanh toán
- Bảo mật: tokenization thẻ thanh toán, không lưu số thẻ gốc trên hệ thống

### BR-12-010: Lịch sử thanh toán
- Hiển thị toàn bộ hóa đơn, biên lai đã thanh toán
- Lọc theo khoảng thời gian, trạng thái (đã thanh toán, chưa thanh toán, hoàn tiền)
- Tải về hóa đơn/biên lai dạng PDF
- Hiển thị chi tiết từng giao dịch: phương thức, thời gian, số tiền, trạng thái

### BR-12-011: Nhắn tin bác sĩ
- Chat async (không đồng bộ) giữa bệnh nhân và bác sĩ điều trị
- Hỗ trợ gửi text, hình ảnh, file đính kèm
- Bác sĩ nhận thông báo có tin nhắn mới trên EMR
- Chỉ cho phép nhắn tin với bác sĩ đã khám (có encounter trước đó)
- Giới hạn số lượng tin nhắn/ngày để tránh lạm dụng (mặc định 10 tin/ngày, cấu hình theo tenant)
- Đánh dấu tin nhắn đã đọc / chưa đọc
- Không thay thế khám bệnh trực tiếp - disclaimer rõ ràng
- Lưu trữ tin nhắn trong hồ sơ bệnh nhân (có thể xem lại)
- Mã hóa end-to-end cho nội dung tin nhắn

### BR-12-012: Upload tài liệu
- Bệnh nhân tải lên file cho bác sĩ: kết quả xét nghiệm ngoài, ảnh tổn thương, giấy chuyển tuyến
- Định dạng cho phép: PDF, JPG, PNG, HEIC (tối đa 10MB/file, 50MB/lần upload)
- Quét virus trước khi lưu trữ
- Bác sĩ xem tài liệu trong EMR, có thể gắn vào bệnh án
- Phân loại tài liệu: kết quả xét nghiệm, hình ảnh lâm sàng, giấy tờ hành chính, khác
- Giới hạn dung lượng lưu trữ theo tenant

### BR-12-013: Tóm tắt sức khỏe
- Dashboard tổng quan sức khỏe cá nhân của bệnh nhân
- Hiển thị: chỉ số BMI, huyết áp gần nhất, đường huyết, các chỉ số quan trọng
- Biểu đồ xu hướng các chỉ số sức khỏe theo thời gian
- Danh sách bệnh lý đang theo dõi (problem list)
- Danh sách thuốc đang dùng
- Lịch hẹn sắp tới
- Cảnh báo sức khỏe (lịch tiêm chủng sắp đến, tái khám định kỳ)
- Dữ liệu tổng hợp từ các module khác (M3, M4, M5)

### BR-12-014: Truy cập thành viên gia đình
- Bệnh nhân có thể quản lý hồ sơ sức khỏe của người thân (vợ/chồng, con, bố mẹ)
- Yêu cầu xác minh quan hệ gia đình (consent của người được quản lý, hoặc pháp lý với trẻ em)
- Quyền truy cập: xem hồ sơ, đặt lịch khám, thanh toán
- Trẻ em dưới 16 tuổi: bố/mẹ có quyền truy cập đầy đủ
- Người trưởng thành: cần consent bằng văn bản (ký điện tử trên app)
- Tối đa 10 thành viên gia đình/tài khoản
- Audit trail ghi nhận mọi thao tác của người đại diện

### BR-12-015: Góp ý và Khảo sát
- Gửi khảo sát hài lòng sau mỗi lượt khám (tự động gửi sau 24 giờ)
- Đánh giá theo sao (1-5) và nhận xét tự do
- Khảo sát theo nhiều tiêu chí: thái độ nhân viên, thời gian chờ, cơ sở vật chất, kết quả điều trị
- Kết quả khảo sát được tổng hợp vào Module 9 (Báo cáo & Phân tích)
- Bệnh nhân có thể gửi góp ý bất kỳ lúc nào (không chỉ sau khám)
- Hỗ trợ góp ý ẩn danh (anonymous feedback)

### BR-12-016: Cài đặt thông báo
- Bệnh nhân tùy chọn bật/tắt từng loại thông báo:
  - Nhắc lịch hẹn
  - Kết quả xét nghiệm/CĐHA
  - Nhắc uống thuốc
  - Tin nhắn từ bác sĩ
  - Khuyến mãi / thông báo chung từ bệnh viện
  - Nhắc tiêm chủng
- Chọn kênh thông báo: push notification, SMS, email
- Chọn thời gian "không làm phiền" (Do Not Disturb hours)
- Cấu hình tần suất nhắc (1 lần, 2 lần, hoặc cho đến khi xác nhận)

### BR-12-017: Kiến thức sức khỏe
- Hiển thị bài viết giáo dục sức khỏe do bệnh viện đăng tải (CMS)
- Phân loại theo chuyên khoa, bệnh lý, đối tượng (trẻ em, người cao tuổi, thai phụ)
- Hỗ trợ multimedia: text, hình ảnh, video
- Gợi ý bài viết liên quan đến bệnh lý của bệnh nhân (personalized content)
- Cho phép bệnh nhân lưu bài viết yêu thích (bookmark)
- Nội dung do bệnh viện kiểm duyệt, không phải UGC (user-generated content)

### BR-12-018: Sổ tiêm chủng
- Hiển thị lịch sử tiêm vaccine đã ghi nhận trong hệ thống
- Hiển thị lịch tiêm chủng theo lứa tuổi (chương trình tiêm chủng mở rộng)
- Nhắc lịch tiêm chủng sắp đến qua push notification
- Hỗ trợ thêm vaccine tiêm ngoài hệ thống (bệnh nhân tự khai báo)
- Dữ liệu tham chiếu: lịch tiêm chủng của Bộ Y tế Việt Nam
- Xuất sổ tiêm chủng dạng PDF

### BR-12-019: Trạng thái chuyển viện
- Bệnh nhân theo dõi trạng thái giấy chuyển tuyến đã cấp
- Hiển thị: ngày cấp, nơi chuyển đến, lý do chuyển, trạng thái (đã gửi, đã tiếp nhận, từ chối)
- Tải về giấy chuyển tuyến dạng PDF
- Nhận thông báo khi trạng thái thay đổi

### BR-12-020: Đồng bộ thiết bị đeo
- Kết nối với Apple Health, Google Fit, Samsung Health
- Đồng bộ dữ liệu: bước chân, nhịp tim, giấc ngủ, SpO2, huyết áp (từ thiết bị đo)
- Dữ liệu hiển thị trong mục "Tóm tắt sức khỏe"
- Bác sĩ có thể xem dữ liệu thiết bị đeo (với consent của bệnh nhân)
- Tần suất đồng bộ: cấu hình (mặc định mỗi 15 phút khi có kết nối)
- Không sử dụng dữ liệu thiết bị đeo để đưa ra quyết định lâm sàng tự động (chỉ tham khảo)
- Disclaimer rõ ràng: dữ liệu từ thiết bị đeo không thay thế đo lường y tế chuyên nghiệp

### BR-12-021: Liên hệ khẩn cấp
- Bệnh nhân cập nhật thông tin liên hệ khẩn cấp: tên, quan hệ, số điện thoại
- Tối thiểu 1 liên hệ khẩn cấp (bắt buộc)
- Hỗ trợ nhiều liên hệ khẩn cấp (tối đa 5)
- Dữ liệu đồng bộ với Module 1 (Quản lý bệnh nhân)
- Nút "Gọi khẩn cấp" trên app: gọi trực tiếp số cấp cứu bệnh viện hoặc 115

### BR-12-022: Quản lý đồng ý (Consent Management)
- Hiển thị các consent form cần ký: điều trị, chia sẻ dữ liệu, nghiên cứu
- Ký điện tử trên app (touch signature hoặc OTP xác nhận)
- Xem lại các consent đã ký
- Rút lại consent (withdraw) với hiệu lực từ thời điểm rút
- Consent riêng biệt cho từng mục đích xử lý dữ liệu (theo Nghị định 13/2023)
- Lưu trữ bản ghi consent bất biến (immutable consent record)
- Thông báo khi có consent form mới cần ký

### BR-12-023: Xuất dữ liệu (FHIR Export)
- Bệnh nhân tải về toàn bộ hồ sơ sức khỏe của mình theo chuẩn FHIR R4
- Định dạng xuất: FHIR Bundle (JSON), PDF tổng hợp
- FHIR Resources bao gồm: Patient, Encounter, Condition, Observation, MedicationRequest, DiagnosticReport, DocumentReference, Immunization, AllergyIntolerance
- Quyền của bệnh nhân theo 21st Century Cures Act và Nghị định 13/2023 (quyền truy cập dữ liệu cá nhân)
- Giới hạn tần suất xuất: tối đa 1 lần/ngày (tránh lạm dụng tải hệ thống)
- Xác thực MFA trước khi cho phép xuất dữ liệu
- Audit trail ghi nhận mỗi lần xuất dữ liệu

### BR-12-024: Push Notification
- Hệ thống thông báo đẩy (push) trên mobile và web browser
- Các loại thông báo:
  - Nhắc lịch hẹn (trước 24h, 2h, 30 phút)
  - Kết quả xét nghiệm/CĐHA đã có
  - Nhắc uống thuốc
  - Tin nhắn mới từ bác sĩ
  - Xác nhận thanh toán
  - Thay đổi trạng thái chuyển viện
  - Consent form cần ký
  - Thông báo chung từ bệnh viện
- Sử dụng Firebase Cloud Messaging (FCM) cho Android, APNs cho iOS
- Fallback sang SMS nếu push không thành công (cấu hình theo tenant)
- Tôn trọng cài đặt "không làm phiền" của bệnh nhân
- Ghi nhận trạng thái gửi/nhận/đọc của từng thông báo

### BR-12-025: Chatbot hỗ trợ
- Trợ lý ảo trả lời câu hỏi thường gặp (FAQ)
- Phạm vi hỗ trợ: hướng dẫn sử dụng app, thông tin phòng khám (giờ làm việc, địa chỉ, chuyên khoa), hướng dẫn đặt lịch, hướng dẫn thanh toán
- Không được tư vấn y tế, kê đơn, chẩn đoán bệnh
- Hỗ trợ xử lý ngôn ngữ tự nhiên tiếng Việt
- Chuyển tiếp sang nhân viên CSKH khi không trả lời được
- Nội dung FAQ do từng tenant cấu hình
- Ghi nhận các câu hỏi thường gặp để cải thiện knowledge base
- Hiển thị disclaimer: "Đây là trợ lý ảo, không thay thế tư vấn y tế chuyên nghiệp"

---

## User Stories

### US-12-001: Đăng ký tài khoản bệnh nhân
**As a** Bệnh nhân
**I want to** tạo tài khoản trên ứng dụng Patient Portal
**So that** tôi có thể truy cập hồ sơ sức khỏe và sử dụng các dịch vụ trực tuyến

**Acceptance Criteria:**
- [ ] Đăng ký bằng số điện thoại với OTP xác minh
- [ ] Đăng ký bằng email với link xác nhận
- [ ] Hỗ trợ Social Login (Zalo, Google)
- [ ] Nhập thông tin cơ bản: họ tên, ngày sinh, giới tính, CCCD/CMND
- [ ] Hệ thống tự động tìm kiếm hồ sơ bệnh nhân trùng khớp trong EMR
- [ ] Nếu tìm thấy hồ sơ, yêu cầu xác minh thêm (CCCD + ngày sinh) trước khi liên kết
- [ ] Nếu không tìm thấy, tạo hồ sơ bệnh nhân mới trong M1
- [ ] Sau đăng ký, yêu cầu thiết lập MFA (OTP hoặc sinh trắc học)
- [ ] Hiển thị Terms of Service và Privacy Policy trước khi hoàn tất
- [ ] Bệnh nhân phải đồng ý consent xử lý dữ liệu y tế

### US-12-002: Đăng nhập bảo mật
**As a** Bệnh nhân đã có tài khoản
**I want to** đăng nhập nhanh và bảo mật vào ứng dụng
**So that** tôi có thể truy cập thông tin sức khỏe bất kỳ lúc nào

**Acceptance Criteria:**
- [ ] Đăng nhập bằng số điện thoại/email + mật khẩu
- [ ] Đăng nhập bằng OTP (passwordless)
- [ ] Đăng nhập bằng sinh trắc học (vân tay, Face ID) trên thiết bị đã đăng ký
- [ ] MFA bắt buộc cho lần đăng nhập đầu tiên trên thiết bị mới
- [ ] Khóa tài khoản sau 5 lần đăng nhập sai (mở khóa sau 30 phút hoặc qua CSKH)
- [ ] Session timeout sau 30 phút không hoạt động
- [ ] Hỗ trợ "Remember device" để giảm bước xác thực trên thiết bị tin cậy (tối đa 3 thiết bị)
- [ ] Hiển thị lịch sử đăng nhập (thời gian, thiết bị, IP)

### US-12-003: Xem kết quả xét nghiệm
**As a** Bệnh nhân
**I want to** xem kết quả xét nghiệm của tôi trên ứng dụng
**So that** tôi không cần đến bệnh viện để lấy kết quả

**Acceptance Criteria:**
- [ ] Hiển thị danh sách kết quả xét nghiệm theo ngày, mới nhất trước
- [ ] Mỗi kết quả hiển thị: tên xét nghiệm, giá trị, đơn vị, khoảng tham chiếu
- [ ] Chỉ số bất thường được đánh dấu màu đỏ (cao) hoặc màu vàng (cảnh báo)
- [ ] Biểu đồ xu hướng cho chỉ số đã làm nhiều lần (ví dụ: đường huyết qua 6 tháng)
- [ ] Chỉ hiển thị kết quả đã được bác sĩ lab duyệt (trạng thái "final")
- [ ] Tải về phiếu kết quả dạng PDF
- [ ] Push notification khi có kết quả mới
- [ ] MFA xác thực trước khi xem kết quả (nếu tenant cấu hình)

### US-12-004: Đặt lịch hẹn khám bệnh
**As a** Bệnh nhân
**I want to** tự đặt lịch hẹn khám qua ứng dụng
**So that** tôi không cần gọi điện hoặc đến trực tiếp để đăng ký

**Acceptance Criteria:**
- [ ] Chọn cơ sở khám (nếu tenant có nhiều cơ sở)
- [ ] Chọn chuyên khoa
- [ ] Chọn bác sĩ (hoặc để hệ thống tự phân công)
- [ ] Hiển thị slot trống theo ngày, thời gian thực
- [ ] Chọn ngày và giờ khám
- [ ] Nhập lý do khám (mô tả triệu chứng)
- [ ] Chọn loại khám: khám mới, tái khám, khám từ xa
- [ ] Kiểm tra trùng lịch tự động
- [ ] Xác nhận đặt lịch qua push notification và SMS
- [ ] Hiển thị tổng hợp phiếu hẹn với mã QR để check-in
- [ ] Đặt lịch cho thành viên gia đình (proxy booking)

### US-12-005: Nhắc uống thuốc
**As a** Bệnh nhân đang điều trị
**I want to** nhận nhắc uống thuốc đúng giờ
**So that** tôi tuân thủ phương pháp điều trị của bác sĩ

**Acceptance Criteria:**
- [ ] Tự động tạo lịch nhắc từ đơn thuốc hiệu lực
- [ ] Push notification trước giờ uống thuốc (thời gian cấu hình)
- [ ] Hiển thị tên thuốc, liều dùng, cách dùng trong thông báo
- [ ] Bệnh nhân bấm "Đã uống" hoặc "Bỏ qua" để ghi nhận
- [ ] Biểu đồ tuân thủ uống thuốc theo tuần/tháng
- [ ] Nhắc lại nếu bệnh nhân chưa xác nhận (sau 15 phút)
- [ ] Tự động tắt nhắc khi đơn thuốc hết hiệu lực
- [ ] Hỗ trợ thêm nhắc thuốc cá nhân (thuốc mua ngoài)

### US-12-006: Thanh toán viện phí online
**As a** Bệnh nhân
**I want to** thanh toán viện phí qua ứng dụng
**So that** tôi không cần xếp hàng tại quầy thu ngân

**Acceptance Criteria:**
- [ ] Hiển thị danh sách hóa đơn chưa thanh toán
- [ ] Chi tiết hóa đơn: dịch vụ, số tiền, phần BHYT, phần bệnh nhân đóng
- [ ] Chọn phương thức thanh toán: VNPay, Momo, chuyển khoản, thẻ quốc tế
- [ ] Redirect sang cổng thanh toán, xử lý kết quả callback
- [ ] Hiển thị trạng thái thanh toán: đang xử lý, thành công, thất bại
- [ ] Push notification xác nhận thanh toán thành công
- [ ] Xuất hóa đơn điện tử (e-invoice) sau thanh toán
- [ ] Hỗ trợ thanh toán từng phần (nếu tenant cho phép)
- [ ] Xử lý trường hợp thanh toán lỗi: retry, hoàn tiền tự động

### US-12-007: Nhắn tin với bác sĩ
**As a** Bệnh nhân
**I want to** gửi tin nhắn cho bác sĩ điều trị
**So that** tôi có thể hỏi thêm về tình trạng sức khỏe giữa các lần khám

**Acceptance Criteria:**
- [ ] Chỉ nhắn tin được với bác sĩ đã khám (có encounter trước đó)
- [ ] Gửi text, hình ảnh, file đính kèm
- [ ] Giới hạn 10 tin nhắn/ngày (cấu hình theo tenant)
- [ ] Hiển thị trạng thái: đã gửi, đã nhận, đã đọc
- [ ] Bác sĩ trả lời trên EMR, bệnh nhân nhận được trên app
- [ ] Push notification khi có tin nhắn mới từ bác sĩ
- [ ] Hiển thị disclaimer: "Nhắn tin không thay thế khám bệnh. Nếu cấp cứu, gọi 115"
- [ ] Lịch sử tin nhắn lưu trữ và có thể xem lại
- [ ] Mã hóa end-to-end nội dung tin nhắn

### US-12-008: Quản lý hồ sơ gia đình
**As a** Bệnh nhân (phụ huynh / người chăm sóc)
**I want to** quản lý hồ sơ sức khỏe của người thân
**So that** tôi có thể đặt lịch, xem kết quả và thanh toán hộ cho gia đình

**Acceptance Criteria:**
- [ ] Thêm thành viên gia đình: nhập tên, quan hệ, ngày sinh
- [ ] Trẻ em dưới 16 tuổi: phụ huynh có quyền truy cập đầy đủ (không cần consent trẻ em)
- [ ] Người trưởng thành: cần consent điện tử của người được quản lý
- [ ] Tối đa 10 thành viên gia đình/tài khoản
- [ ] Chuyển đổi giữa các hồ sơ gia đình trên app
- [ ] Đặt lịch khám hộ cho thành viên gia đình
- [ ] Xem kết quả xét nghiệm, đơn thuốc của thành viên gia đình
- [ ] Thanh toán hộ cho thành viên gia đình
- [ ] Audit trail ghi nhận người thực hiện thao tác

### US-12-009: Xuất dữ liệu sức khỏe (FHIR)
**As a** Bệnh nhân
**I want to** tải về toàn bộ hồ sơ sức khỏe của tôi
**So that** tôi có thể chia sẻ với bác sĩ khác hoặc lưu trữ cá nhân

**Acceptance Criteria:**
- [ ] Xác thực MFA trước khi cho phép xuất dữ liệu
- [ ] Chọn khoảng thời gian xuất (toàn bộ hoặc theo khoảng ngày)
- [ ] Xuất dạng FHIR Bundle (JSON) theo chuẩn FHIR R4
- [ ] Xuất dạng PDF tổng hợp (human-readable)
- [ ] Bao gồm: thông tin cá nhân, chẩn đoán, xét nghiệm, CĐHA, đơn thuốc, tiêm chủng, dị ứng
- [ ] Giới hạn 1 lần xuất/ngày
- [ ] Gửi file qua email bảo mật (link tải về có thời hạn 24h, mã hóa)
- [ ] Audit trail ghi nhận mỗi lần xuất dữ liệu

### US-12-010: Sử dụng Chatbot hỗ trợ
**As a** Bệnh nhân
**I want to** hỏi trợ lý ảo các câu hỏi về dịch vụ
**So that** tôi nhận được trả lời nhanh mà không cần gọi điện thoại

**Acceptance Criteria:**
- [ ] Chatbot xuất hiện ở góc màn hình (floating button)
- [ ] Xử lý ngôn ngữ tự nhiên tiếng Việt
- [ ] Trả lời các câu hỏi về: giờ làm việc, địa chỉ, hướng dẫn đặt lịch, hướng dẫn thanh toán
- [ ] Không tư vấn y tế, kê đơn thuốc, chẩn đoán bệnh
- [ ] Hiển thị disclaimer trước khi bắt đầu hội thoại
- [ ] Chuyển sang nhân viên CSKH khi không trả lời được (có nút "Nói chuyện với người thật")
- [ ] Lưu lịch sử hội thoại
- [ ] Hỗ trợ quick replies (nút trả lời nhanh)
- [ ] Nội dung FAQ cấu hình theo từng tenant

### US-12-011: Đồng bộ thiết bị đeo
**As a** Bệnh nhân
**I want to** kết nối smartwatch / fitness tracker với ứng dụng
**So that** dữ liệu sức khỏe của tôi được cập nhật tự động

**Acceptance Criteria:**
- [ ] Kết nối Apple Health (iOS), Google Fit (Android), Samsung Health
- [ ] Đồng bộ: bước chân, nhịp tim, giấc ngủ, SpO2, huyết áp
- [ ] Hiển thị dữ liệu trong mục "Tóm tắt sức khỏe"
- [ ] Biểu đồ theo ngày/tuần/tháng
- [ ] Consent riêng cho việc chia sẻ dữ liệu thiết bị đeo với bác sĩ
- [ ] Tần suất đồng bộ cấu hình (mặc định 15 phút)
- [ ] Disclaimer: "Dữ liệu từ thiết bị đeo chỉ mang tính tham khảo"
- [ ] Ngắt kết nối bất kỳ lúc nào

### US-12-012: Quản lý consent điện tử
**As a** Bệnh nhân
**I want to** xem và ký các phiếu đồng ý trên ứng dụng
**So that** tôi không cần ký giấy tại bệnh viện

**Acceptance Criteria:**
- [ ] Hiển thị danh sách consent form cần ký (mới trước)
- [ ] Nội dung consent hiển thị đầy đủ, rõ ràng, bằng tiếng Việt
- [ ] Ký bằng: touch signature (vẽ tay) hoặc OTP xác nhận
- [ ] Xem lại các consent đã ký
- [ ] Rút lại consent (withdraw) với xác nhận MFA
- [ ] Thông báo khi có consent mới cần ký
- [ ] Consent riêng cho từng mục đích: điều trị, chia sẻ dữ liệu, nghiên cứu, marketing
- [ ] Bản ghi consent bất biến (immutable), có timestamp và IP

---

## Business Rules

### Quy tắc xác thực và bảo mật

| Mã | Quy tắc | Mô tả |
|---|---|---|
| BRL-12-001 | MFA bắt buộc | Truy cập dữ liệu y tế nhạy cảm (bệnh án, kết quả XN, CĐHA) yêu cầu MFA |
| BRL-12-002 | Session timeout | Phiên làm việc tự động hết hạn sau 30 phút không hoạt động (cấu hình theo tenant, tối đa 60 phút) |
| BRL-12-003 | Khóa tài khoản | Sau 5 lần đăng nhập sai liên tiếp, tài khoản bị khóa 30 phút |
| BRL-12-004 | Giới hạn thiết bị | Tối đa 3 thiết bị tin cậy được phép "Remember device" |
| BRL-12-005 | Mật khẩu mạnh | Mật khẩu tối thiểu 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt |
| BRL-12-006 | Xác minh danh tính | Liên kết tài khoản app với hồ sơ EMR phải khớp tối thiểu 3 trường: họ tên + ngày sinh + (CCCD hoặc số điện thoại) |

### Quy tắc hiển thị dữ liệu lâm sàng

| Mã | Quy tắc | Mô tả |
|---|---|---|
| BRL-12-007 | Release gate | Kết quả XN/CĐHA chỉ hiển thị khi bác sĩ đã duyệt (trạng thái "final" hoặc "released") |
| BRL-12-008 | Withhold | Bác sĩ có quyền tạm ẩn (withhold) thông tin trước khi công bố cho bệnh nhân |
| BRL-12-009 | Delay cấu hình | Tenant cấu hình thời gian trễ (0-72h) trước khi kết quả hiển thị cho bệnh nhân |
| BRL-12-010 | Chỉ đọc | Bệnh nhân chỉ có quyền xem (read-only), không được chỉnh sửa dữ liệu lâm sàng |
| BRL-12-011 | Nguồn dữ liệu | Chỉ hiển thị dữ liệu từ cùng tenant, không cross-tenant |

### Quy tắc đặt lịch hẹn

| Mã | Quy tắc | Mô tả |
|---|---|---|
| BRL-12-012 | Giới hạn đặt lịch | Tối đa 3 lịch hẹn/ngày/bệnh nhân (cấu hình theo tenant) |
| BRL-12-013 | Không trùng lịch | Không cho phép đặt 2 lịch hẹn cùng khung giờ |
| BRL-12-014 | Hủy trước 24h | Bệnh nhân chỉ được hủy/đổi lịch trước giờ hẹn tối thiểu 24 giờ (cấu hình theo tenant) |
| BRL-12-015 | Slot real-time | Slot khả dụng phải kiểm tra thời gian thực, tránh double-booking |
| BRL-12-016 | Prepayment | Nếu tenant bật prepayment, lịch hẹn chỉ xác nhận sau khi thanh toán |

### Quy tắc nhắn tin

| Mã | Quy tắc | Mô tả |
|---|---|---|
| BRL-12-017 | Chỉ bác sĩ đã khám | Bệnh nhân chỉ nhắn tin được với bác sĩ có encounter trước đó |
| BRL-12-018 | Giới hạn tin nhắn | Tối đa 10 tin nhắn/ngày/bệnh nhân (cấu hình theo tenant) |
| BRL-12-019 | Kích thước file | File đính kèm tối đa 10MB/file, 50MB tổng/ngày |
| BRL-12-020 | Không tư vấn y tế | Tin nhắn không thay thế khám bệnh, phải hiển disclaimer |

### Quy tắc thanh toán

| Mã | Quy tắc | Mô tả |
|---|---|---|
| BRL-12-021 | Tokenization | Không lưu số thẻ thanh toán trên hệ thống, sử dụng token từ payment gateway |
| BRL-12-022 | Timeout giao dịch | Giao dịch thanh toán hết hạn sau 15 phút |
| BRL-12-023 | Đối soát | Mọi giao dịch phải đối soát với payment gateway trong 24h |
| BRL-12-024 | Hoàn tiền | Hoàn tiền chỉ thực hiện qua phương thức thanh toán gốc |

### Quy tắc gia đình

| Mã | Quy tắc | Mô tả |
|---|---|---|
| BRL-12-025 | Trẻ em | Trẻ em dưới 16 tuổi: phụ huynh có full access, không cần consent của trẻ |
| BRL-12-026 | Người trưởng thành | Truy cập hồ sơ người trưởng thành yêu cầu consent điện tử có chữ ký |
| BRL-12-027 | Giới hạn thành viên | Tối đa 10 thành viên gia đình/tài khoản |
| BRL-12-028 | Rút quyền | Người được quản lý (trưởng thành) có thể rút quyền truy cập bất kỳ lúc nào |

### Quy tắc consent

| Mã | Quy tắc | Mô tả |
|---|---|---|
| BRL-12-029 | Consent riêng biệt | Mỗi mục đích xử lý dữ liệu cần consent riêng (theo NĐ 13/2023) |
| BRL-12-030 | Bất biến | Bản ghi consent không được sửa/xóa, chỉ thêm mới (immutable log) |
| BRL-12-031 | Rút consent | Bệnh nhân có quyền rút consent, hiệu lực từ thời điểm rút |
| BRL-12-032 | MFA cho rút consent | Rút consent yêu cầu xác thực MFA |

---

## Data Requirements

### Entities chính

#### 1. PatientAccount (Tài khoản bệnh nhân)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| patient_id | UUID | Có | FK -> Patient (M1) |
| keycloak_user_id | UUID | Có | FK -> Keycloak user |
| phone_number | VARCHAR(20) | Có | Số điện thoại đăng ký |
| email | VARCHAR(255) | Không | Email đăng ký |
| status | ENUM | Có | active, suspended, locked, deactivated |
| mfa_enabled | BOOLEAN | Có | Trạng thái MFA |
| identity_verified | BOOLEAN | Có | Đã xác minh danh tính |
| last_login_at | TIMESTAMP | Không | Thời điểm đăng nhập gần nhất |
| failed_login_count | INT | Có | Số lần đăng nhập sai liên tiếp |
| locked_until | TIMESTAMP | Không | Thời điểm hết khóa tài khoản |
| preferred_language | VARCHAR(5) | Có | vi, en |
| created_at | TIMESTAMP | Có | Thời điểm tạo |
| updated_at | TIMESTAMP | Có | Thời điểm cập nhật |

#### 2. TrustedDevice (Thiết bị tin cậy)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| patient_account_id | UUID | Có | FK -> PatientAccount |
| device_fingerprint | VARCHAR(255) | Có | Device fingerprint hash |
| device_name | VARCHAR(100) | Có | Tên thiết bị (iPhone 15, Samsung S24...) |
| platform | ENUM | Có | ios, android, web |
| fcm_token | VARCHAR(500) | Không | Firebase Cloud Messaging token |
| apns_token | VARCHAR(500) | Không | Apple Push Notification token |
| is_active | BOOLEAN | Có | Còn hoạt động |
| last_used_at | TIMESTAMP | Có | Lần sử dụng gần nhất |
| created_at | TIMESTAMP | Có | Thời điểm đăng ký |

#### 3. FamilyAccess (Truy cập gia đình)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| guardian_account_id | UUID | Có | FK -> PatientAccount (người quản lý) |
| dependent_patient_id | UUID | Có | FK -> Patient (người được quản lý) |
| relationship | ENUM | Có | parent, spouse, child, sibling, other |
| access_level | ENUM | Có | full, view_only |
| consent_document_id | UUID | Không | FK -> ConsentRecord (consent của người trưởng thành) |
| is_minor | BOOLEAN | Có | Người được quản lý dưới 16 tuổi |
| status | ENUM | Có | active, revoked, expired |
| granted_at | TIMESTAMP | Có | Thời điểm cấp quyền |
| revoked_at | TIMESTAMP | Không | Thời điểm rút quyền |

#### 4. Appointment (mở rộng từ M2 cho portal)
Tái sử dụng entity Appointment từ Module 2 với các trường bổ sung:
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| booked_via | ENUM | Có | portal, mobile_app, phone, walk_in |
| booked_by_account_id | UUID | Không | FK -> PatientAccount (người đặt) |
| prepayment_status | ENUM | Không | pending, paid, waived |
| cancellation_reason | TEXT | Không | Lý do hủy (bắt buộc khi hủy qua app) |

#### 5. MedicationReminder (Nhắc uống thuốc)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| patient_account_id | UUID | Có | FK -> PatientAccount |
| prescription_id | UUID | Không | FK -> Prescription (M4), null nếu tự thêm |
| medication_name | VARCHAR(255) | Có | Tên thuốc |
| dosage | VARCHAR(100) | Có | Liều dùng |
| instruction | TEXT | Không | Cách dùng |
| frequency | JSONB | Có | Lịch nhắc (ví dụ: {"times": ["07:00", "12:00", "19:00"]}) |
| start_date | DATE | Có | Ngày bắt đầu |
| end_date | DATE | Không | Ngày kết thúc |
| reminder_before_minutes | INT | Có | Nhắc trước bao nhiêu phút (mặc định 10) |
| is_active | BOOLEAN | Có | Còn hiệu lực |
| source | ENUM | Có | prescription, manual |
| created_at | TIMESTAMP | Có | Thời điểm tạo |

#### 6. MedicationAdherenceLog (Ghi nhận tuân thủ)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| reminder_id | UUID | Có | FK -> MedicationReminder |
| scheduled_time | TIMESTAMP | Có | Thời điểm dự kiến uống |
| action | ENUM | Có | taken, skipped, missed |
| action_at | TIMESTAMP | Không | Thời điểm bệnh nhân xác nhận |
| note | TEXT | Không | Ghi chú |

#### 7. PatientMessage (Tin nhắn bệnh nhân - bác sĩ)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| conversation_id | UUID | Có | FK -> Conversation |
| sender_type | ENUM | Có | patient, provider |
| sender_id | UUID | Có | ID của người gửi |
| content_encrypted | TEXT | Có | Nội dung mã hóa |
| message_type | ENUM | Có | text, image, file |
| attachment_url | VARCHAR(500) | Không | URL file đính kèm (mã hóa) |
| attachment_size | INT | Không | Kích thước file (bytes) |
| status | ENUM | Có | sent, delivered, read |
| read_at | TIMESTAMP | Không | Thời điểm đọc |
| created_at | TIMESTAMP | Có | Thời điểm gửi |

#### 8. Conversation (Hội thoại)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| patient_account_id | UUID | Có | FK -> PatientAccount |
| provider_id | UUID | Có | FK -> User (bác sĩ) |
| encounter_id | UUID | Có | FK -> Encounter (liên kết lượt khám) |
| status | ENUM | Có | active, closed, archived |
| last_message_at | TIMESTAMP | Không | Tin nhắn gần nhất |
| patient_message_count_today | INT | Có | Số tin bệnh nhân gửi hôm nay |
| created_at | TIMESTAMP | Có | Thời điểm tạo |

#### 9. PatientDocument (Tài liệu bệnh nhân upload)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| patient_account_id | UUID | Có | FK -> PatientAccount |
| document_type | ENUM | Có | lab_result, clinical_image, administrative, other |
| file_name | VARCHAR(255) | Có | Tên file gốc |
| file_url | VARCHAR(500) | Có | URL lưu trữ (S3/MinIO) |
| file_size | INT | Có | Kích thước (bytes) |
| mime_type | VARCHAR(100) | Có | MIME type |
| virus_scan_status | ENUM | Có | pending, clean, infected |
| linked_encounter_id | UUID | Không | FK -> Encounter (nếu bác sĩ gắn vào bệnh án) |
| description | TEXT | Không | Mô tả tài liệu |
| uploaded_at | TIMESTAMP | Có | Thời điểm upload |

#### 10. NotificationPreference (Cài đặt thông báo)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| patient_account_id | UUID | Có | FK -> PatientAccount |
| notification_type | ENUM | Có | appointment, lab_result, medication, message, payment, general, vaccination |
| push_enabled | BOOLEAN | Có | Bật push notification |
| sms_enabled | BOOLEAN | Có | Bật SMS |
| email_enabled | BOOLEAN | Có | Bật email |
| dnd_start_time | TIME | Không | Giờ bắt đầu không làm phiền |
| dnd_end_time | TIME | Không | Giờ kết thúc không làm phiền |

#### 11. Notification (Thông báo)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| patient_account_id | UUID | Có | FK -> PatientAccount |
| notification_type | ENUM | Có | appointment, lab_result, imaging_result, medication, message, payment, consent, general |
| title | VARCHAR(255) | Có | Tiêu đề thông báo |
| body | TEXT | Có | Nội dung thông báo |
| data_payload | JSONB | Không | Dữ liệu kèm theo (deep link, ID tham chiếu) |
| channel | ENUM | Có | push, sms, email |
| status | ENUM | Có | pending, sent, delivered, read, failed |
| sent_at | TIMESTAMP | Không | Thời điểm gửi |
| read_at | TIMESTAMP | Không | Thời điểm đọc |
| created_at | TIMESTAMP | Có | Thời điểm tạo |

#### 12. ConsentRecord (Bản ghi đồng ý)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| patient_account_id | UUID | Có | FK -> PatientAccount |
| consent_type | ENUM | Có | treatment, data_sharing, research, marketing, family_access |
| consent_form_id | UUID | Có | FK -> ConsentForm (mẫu consent) |
| consent_form_version | INT | Có | Phiên bản mẫu consent tại thời điểm ký |
| status | ENUM | Có | granted, withdrawn |
| signature_type | ENUM | Có | touch_signature, otp_confirmation |
| signature_data | TEXT | Không | Dữ liệu chữ ký (touch signature base64) |
| ip_address | VARCHAR(45) | Có | IP tại thời điểm ký |
| user_agent | TEXT | Có | Thiết bị tại thời điểm ký |
| granted_at | TIMESTAMP | Có | Thời điểm đồng ý |
| withdrawn_at | TIMESTAMP | Không | Thời điểm rút đồng ý |
| withdrawal_reason | TEXT | Không | Lý do rút đồng ý |

#### 13. HealthArticle (Bài viết sức khỏe)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| title | VARCHAR(500) | Có | Tiêu đề bài viết |
| slug | VARCHAR(500) | Có | URL-friendly slug |
| content | TEXT | Có | Nội dung (HTML/Markdown) |
| category | VARCHAR(100) | Có | Chuyên khoa / chủ đề |
| target_audience | ENUM[] | Có | general, children, elderly, pregnant, chronic |
| related_icd_codes | VARCHAR[] | Không | Mã ICD-10 liên quan |
| thumbnail_url | VARCHAR(500) | Không | Ảnh đại diện |
| author_id | UUID | Có | FK -> User (bác sĩ viết bài) |
| status | ENUM | Có | draft, published, archived |
| published_at | TIMESTAMP | Không | Thời điểm đăng |
| view_count | INT | Có | Số lượt xem |

#### 14. WearableData (Dữ liệu thiết bị đeo)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| patient_account_id | UUID | Có | FK -> PatientAccount |
| source | ENUM | Có | apple_health, google_fit, samsung_health |
| data_type | ENUM | Có | steps, heart_rate, sleep, spo2, blood_pressure |
| value | DECIMAL | Có | Giá trị đo |
| unit | VARCHAR(20) | Có | Đơn vị |
| recorded_at | TIMESTAMP | Có | Thời điểm ghi nhận trên thiết bị |
| synced_at | TIMESTAMP | Có | Thời điểm đồng bộ lên hệ thống |

#### 15. SurveyResponse (Phản hồi khảo sát)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| patient_account_id | UUID | Không | Null nếu ẩn danh |
| encounter_id | UUID | Không | FK -> Encounter |
| survey_template_id | UUID | Có | FK -> SurveyTemplate |
| overall_rating | INT | Có | 1-5 sao |
| responses | JSONB | Có | Chi tiết trả lời theo tiêu chí |
| free_text | TEXT | Không | Nhận xét tự do |
| is_anonymous | BOOLEAN | Có | Góp ý ẩn danh |
| submitted_at | TIMESTAMP | Có | Thời điểm gửi |

#### 16. ChatbotSession (Phiên chatbot)
| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| id | UUID | Có | Primary key |
| tenant_id | UUID | Có | FK -> Organization |
| patient_account_id | UUID | Không | Null nếu chưa đăng nhập |
| messages | JSONB | Có | Lịch sử hội thoại [{role, content, timestamp}] |
| escalated_to_human | BOOLEAN | Có | Đã chuyển sang CSKH |
| escalated_at | TIMESTAMP | Không | Thời điểm chuyển |
| started_at | TIMESTAMP | Có | Thời điểm bắt đầu |
| ended_at | TIMESTAMP | Không | Thời điểm kết thúc |

### Entity Relationship Diagram (mô tả)

```
PatientAccount 1---1 Patient (M1)
PatientAccount 1---* TrustedDevice
PatientAccount 1---* FamilyAccess (as guardian)
PatientAccount 1---* MedicationReminder
PatientAccount 1---* Conversation
PatientAccount 1---* PatientDocument
PatientAccount 1---* NotificationPreference (per type)
PatientAccount 1---* Notification
PatientAccount 1---* ConsentRecord
PatientAccount 1---* WearableData
PatientAccount 1---* SurveyResponse
PatientAccount 1---* ChatbotSession

Conversation 1---* PatientMessage
Conversation *---1 User (bác sĩ, M10)
Conversation *---1 Encounter (M3)

MedicationReminder 1---* MedicationAdherenceLog
MedicationReminder *---1 Prescription (M4)

FamilyAccess *---1 Patient (dependent)
FamilyAccess *---1 ConsentRecord

HealthArticle *---1 User (author)
```

### Multi-tenant Data Isolation
- Mỗi tenant có schema riêng trong PostgreSQL (database-per-tenant pattern)
- PatientAccount chỉ tồn tại trong scope của tenant
- Một bệnh nhân (cùng CCCD) có thể có tài khoản tại nhiều tenant, nhưng dữ liệu hoàn toàn cách ly
- Cross-tenant data sharing chỉ thông qua FHIR API với consent của bệnh nhân
- tenant_id là trường bắt buộc trên mọi entity, enforce bởi middleware

---

## Workflow / Process Flow

### WF-12-001: Đăng ký và Liên kết tài khoản

```
[Bệnh nhân mở app]
    |
    v
[Chọn: Đăng ký mới / Đăng nhập]
    |
    v (Đăng ký)
[Nhập số điện thoại]
    |
    v
[Nhận OTP qua SMS] --> [Xác minh OTP]
    |
    v
[Nhập thông tin: Họ tên, Ngày sinh, Giới tính, CCCD]
    |
    v
[Hệ thống tìm kiếm hồ sơ trùng khớp trong EMR]
    |
    +--- Tìm thấy --> [Yêu cầu xác minh thêm: CCCD + SĐT]
    |                      |
    |                      v
    |                 [Khớp: Liên kết tài khoản <-> Hồ sơ]
    |                 [Không khớp: Thông báo liên hệ lễ tân]
    |
    +--- Không tìm thấy --> [Tạo hồ sơ bệnh nhân mới (M1)]
    |
    v
[Hiển thị Terms of Service + Privacy Policy]
    |
    v
[Bệnh nhân đồng ý consent xử lý dữ liệu y tế]
    |
    v
[Thiết lập MFA (OTP/Sinh trắc học)]
    |
    v
[Đăng ký thành công --> Vào trang chủ app]
```

### WF-12-002: Đặt lịch hẹn online

```
[Bệnh nhân vào mục "Đặt lịch khám"]
    |
    v
[Chọn người khám: Bản thân / Thành viên gia đình]
    |
    v
[Chọn cơ sở khám (nếu nhiều cơ sở)]
    |
    v
[Chọn chuyên khoa]
    |
    v
[Chọn bác sĩ (hoặc "Bất kỳ")]
    |
    v
[Hiển thị lịch trống: ngày + khung giờ]  <-- Real-time từ M2
    |
    v
[Chọn ngày và giờ]
    |
    v
[Kiểm tra trùng lịch] --> Trùng: [Thông báo, chọn lại]
    |
    v (Không trùng)
[Nhập lý do khám / triệu chứng]
    |
    v
[Chọn loại khám: Khám mới / Tái khám / Từ xa]
    |
    v
[Xác nhận thông tin lịch hẹn]
    |
    +--- Tenant yêu cầu prepayment --> [Chuyển sang thanh toán]
    |                                       |
    |                                       v
    |                                  [Thanh toán thành công]
    |
    v
[Tạo lịch hẹn trong M2 (trạng thái: confirmed)]
    |
    v
[Gửi push notification + SMS xác nhận]
    |
    v
[Hiển thị phiếu hẹn với mã QR]
```

### WF-12-003: Xem kết quả xét nghiệm

```
[Bệnh nhân nhận push notification "Có kết quả XN mới"]
    |
    v
[Mở app --> Mục "Kết quả xét nghiệm"]
    |
    v
[Kiểm tra MFA (nếu tenant yêu cầu)]
    |
    v
[Hiển thị danh sách kết quả XN (mới nhất trước)]
    |
    v
[Chọn một kết quả]
    |
    v
[Hiển thị chi tiết:]
  - Tên xét nghiệm
  - Giá trị | Đơn vị | Khoảng tham chiếu
  - Đánh dấu màu: Đỏ (bất thường cao), Vàng (cảnh báo), Xanh (bình thường)
    |
    v
[Tùy chọn:]
  +--- [Xem biểu đồ xu hướng] --> Trend chart qua nhiều lần XN
  +--- [Tải về PDF]
  +--- [Chia sẻ với bác sĩ khác (FHIR export)]
```

### WF-12-004: Thanh toán online

```
[Bệnh nhân vào "Thanh toán"]
    |
    v
[Hiển thị hóa đơn chưa thanh toán]
    |
    v
[Chọn hóa đơn cần thanh toán]
    |
    v
[Hiển thị chi tiết: Dịch vụ | Chi phí | BHYT | Bệnh nhân đóng]
    |
    v
[Chọn phương thức: VNPay / Momo / Chuyển khoản / Thẻ quốc tế]
    |
    v
[Redirect sang cổng thanh toán]
    |
    v
[Xử lý kết quả:]
  +--- Thành công --> [Cập nhật trạng thái hóa đơn (M7)]
  |                   [Push notification xác nhận]
  |                   [Xuất hóa đơn điện tử]
  |
  +--- Thất bại --> [Thông báo lỗi, cho phép thử lại]
  |
  +--- Timeout (15 phút) --> [Hủy giao dịch, thông báo]
```

### WF-12-005: Nhắn tin bác sĩ

```
[Bệnh nhân vào "Tin nhắn"]
    |
    v
[Hiển thị danh sách hội thoại (bác sĩ đã khám)]
    |
    v
[Chọn bác sĩ để nhắn tin]
    |
    v
[Kiểm tra giới hạn tin nhắn ngày] --> Vượt giới hạn: [Thông báo hết quota]
    |
    v (Chưa vượt)
[Soạn tin nhắn / Đính kèm file]
    |
    v
[Kiểm tra kích thước file] --> Quá lớn: [Thông báo giới hạn]
    |
    v
[Mã hóa nội dung --> Gửi tin nhắn]
    |
    v
[Cập nhật trạng thái: "Đã gửi"]
    |
    v
[Thông báo bác sĩ trên EMR (push/in-app notification)]
    |
    v
[Bác sĩ trả lời] --> [Push notification cho bệnh nhân]
    |
    v
[Bệnh nhân đọc trả lời, cập nhật trạng thái "Đã đọc"]
```

### WF-12-006: Nhắc uống thuốc

```
[Bác sĩ kê đơn thuốc (M4)]
    |
    v
[Hệ thống tự động tạo MedicationReminder]
    |
    v
[Cron job kiểm tra lịch nhắc mỗi phút]
    |
    v
[Đến giờ nhắc (trước X phút)]
    |
    v
[Gửi push notification: "Đến giờ uống [tên thuốc] - [liều dùng]"]
    |
    v
[Bệnh nhân tap vào thông báo]
    |
    v
[Hiển thị chi tiết thuốc + 2 nút: "Đã uống" / "Bỏ qua"]
    |
    +--- "Đã uống" --> [Ghi log: taken, timestamp]
    |
    +--- "Bỏ qua" --> [Ghi log: skipped, timestamp]
    |
    +--- Không phản hồi sau 15 phút --> [Nhắc lại lần 2]
    |
    +--- Không phản hồi sau 30 phút --> [Ghi log: missed]
    |
    v
[Cập nhật biểu đồ tuân thủ (adherence chart)]
```

---

## Integration Points

### Tích hợp nội bộ (Inter-module)

| Module | Điểm tích hợp | Giao thức | Mô tả |
|---|---|---|---|
| M1 - Patient | Patient FHIR API | REST/FHIR | Đọc thông tin bệnh nhân, demographics, dị ứng |
| M2 - Scheduling | Appointment API | REST | Tạo/hủy/đổi lịch hẹn, kiểm tra slot trống |
| M3 - Clinical EMR | Encounter, Condition, Observation API | REST/FHIR | Đọc lịch sử khám, SOAP note (phần cho phép), chẩn đoán |
| M4 - Prescription | MedicationRequest API | REST/FHIR | Đọc đơn thuốc, tạo nhắc uống thuốc |
| M5 - Laboratory | DiagnosticReport, Observation API | REST/FHIR | Đọc kết quả xét nghiệm |
| M6 - Imaging | ImagingStudy, DiagnosticReport API | REST/FHIR | Đọc kết quả CĐHA, xem ảnh DICOM |
| M7 - Billing | Invoice, Payment API | REST | Đọc hóa đơn, xử lý thanh toán |
| M10 - Admin | User, Role, Config API | REST | Xác thực, phân quyền, cấu hình tenant |
| M16 - Security | Audit, Consent API | REST | Ghi audit trail, quản lý consent |

### Tích hợp bên ngoài

| Hệ thống | Điểm tích hợp | Giao thức | Mô tả |
|---|---|---|---|
| Keycloak | Identity Provider | OpenID Connect / OAuth 2.0 | Xác thực, SSO, MFA, session management |
| Firebase (FCM) | Push Notification | HTTPS (FCM API v1) | Push notification cho Android và web |
| APNs | Push Notification | HTTP/2 | Push notification cho iOS |
| VNPay | Payment Gateway | REST API | Thanh toán trực tuyến |
| Momo | Payment Gateway | REST API | Thanh toán ví điện tử |
| SMS Gateway (Stringee/Twilio) | SMS | REST API | Gửi OTP, nhắc lịch hẹn, fallback notification |
| Email (SES/SMTP) | Email | SMTP/API | Gửi email xác nhận, báo cáo |
| Apple Health | Wearable Data | HealthKit SDK | Đồng bộ dữ liệu sức khỏe từ iOS |
| Google Fit | Wearable Data | Google Fit API | Đồng bộ dữ liệu sức khỏe từ Android |
| Samsung Health | Wearable Data | Samsung Health SDK | Đồng bộ dữ liệu Samsung |
| DICOM Web Viewer | Image Viewing | DICOMweb (WADO-RS) | Xem ảnh CĐHA trên portal |
| ClamAV / VirusTotal | File Scanning | API | Quét virus file upload |

### Event-driven Integration (Kafka Topics)

| Topic | Producer | Consumer (M12) | Mô tả |
|---|---|---|---|
| lab.result.released | M5 | Patient Portal | Kết quả XN đã duyệt -> gửi notification cho bệnh nhân |
| imaging.result.released | M6 | Patient Portal | Kết quả CĐHA đã duyệt -> gửi notification |
| prescription.created | M4 | Patient Portal | Đơn thuốc mới -> tạo medication reminder |
| prescription.updated | M4 | Patient Portal | Đơn thuốc cập nhật -> cập nhật reminder |
| appointment.confirmed | M2 | Patient Portal | Lịch hẹn xác nhận -> gửi notification |
| appointment.cancelled | M2 | Patient Portal | Lịch hẹn hủy -> gửi notification |
| appointment.reminder | M2 | Patient Portal | Nhắc lịch hẹn -> gửi push |
| billing.invoice.created | M7 | Patient Portal | Hóa đơn mới -> gửi notification |
| billing.payment.confirmed | M7 | Patient Portal | Thanh toán thành công -> gửi notification |
| consent.form.created | M16 | Patient Portal | Consent mới cần ký -> gửi notification |
| encounter.completed | M3 | Patient Portal | Lượt khám hoàn tất -> gửi khảo sát sau 24h |
| portal.message.sent | M12 | M3 (EMR) | Bệnh nhân gửi tin nhắn -> thông báo bác sĩ |

### FHIR R4 Resources sử dụng

| FHIR Resource | Thao tác | Mô tả |
|---|---|---|
| Patient | READ | Đọc thông tin bệnh nhân |
| Encounter | READ, SEARCH | Đọc lịch sử lượt khám |
| Condition | READ, SEARCH | Đọc danh sách chẩn đoán |
| Observation | READ, SEARCH | Đọc sinh hiệu, kết quả XN |
| DiagnosticReport | READ, SEARCH | Đọc báo cáo XN, CĐHA |
| MedicationRequest | READ, SEARCH | Đọc đơn thuốc |
| AllergyIntolerance | READ, SEARCH | Đọc danh sách dị ứng |
| Immunization | READ, SEARCH | Đọc lịch sử tiêm chủng |
| Appointment | READ, CREATE, UPDATE | Đọc/tạo/cập nhật lịch hẹn |
| DocumentReference | READ, CREATE | Đọc/upload tài liệu |
| Consent | READ, CREATE, UPDATE | Đọc/tạo/cập nhật consent |
| Bundle | READ | Xuất toàn bộ hồ sơ (FHIR Export) |

---

## Compliance & Regulations

### Luật và Quy định Việt Nam

| Quy định | Áp dụng cho Module 12 | Yêu cầu cụ thể |
|---|---|---|
| Nghị định 13/2023/NĐ-CP (PDPD) | Dữ liệu sức khỏe là dữ liệu nhạy cảm | DPIA bắt buộc; Consent riêng biệt cho từng mục đích xử lý; Thông báo vi phạm trong 72h; Đăng ký xử lý dữ liệu với Bộ Công an (A05) |
| Nghị định 53/2022/NĐ-CP | Lưu trữ dữ liệu | Dữ liệu bệnh nhân Việt Nam phải có bản sao trên server tại Việt Nam |
| Thông tư 46/2018/TT-BYT | Hồ sơ bệnh án điện tử | Bệnh nhân có quyền xem hồ sơ bệnh án của mình; Yêu cầu chữ ký số cho tài liệu y tế |
| Luật Khám bệnh, chữa bệnh 2023 | Quyền bệnh nhân | Quyền được thông tin, quyền từ chối điều trị, quyền bảo mật thông tin |
| Luật An toàn thông tin mạng 2015 | Bảo vệ thông tin cá nhân | Khung pháp lý bảo vệ thông tin cá nhân |
| Luật An ninh mạng 2018 | Lưu trữ dữ liệu | Yêu cầu lưu trữ dữ liệu trong nước |

### Chuẩn quốc tế

| Chuẩn | Áp dụng | Yêu cầu cụ thể |
|---|---|---|
| HIPAA Security Rule | Truy cập ePHI qua portal | MFA bắt buộc; Mã hóa AES-256 at rest, TLS 1.3 in transit; Audit trail bất biến; Session timeout |
| HIPAA Privacy Rule | Hiển thị dữ liệu y tế | Bệnh nhân có quyền truy cập hồ sơ; Minimum necessary rule; Break-the-glass cho tình huống khẩn cấp |
| 21st Century Cures Act | FHIR Export | Bệnh nhân có quyền tải về dữ liệu sức khỏe; Không chặn thông tin (information blocking) |
| GDPR (nếu áp dụng) | Dữ liệu công dân EU | Quyền truy cập, quyền xóa, quyền di động dữ liệu; DPIA; Consent rõ ràng |
| ISO 27001:2022 | Toàn module | Hệ thống quản lý an toàn thông tin |
| SOC 2 Type II | Toàn module | Security, availability, confidentiality |

### Yêu cầu bảo mật cụ thể cho Module 12

| Yêu cầu | Chi tiết kỹ thuật |
|---|---|
| Xác thực | Keycloak realm riêng cho bệnh nhân; OAuth 2.0 + PKCE (mobile); MFA bắt buộc cho dữ liệu nhạy cảm |
| Mã hóa | TLS 1.3 cho mọi API call; AES-256 cho dữ liệu lưu trữ; E2E encryption cho tin nhắn bác sĩ-bệnh nhân |
| Tokenization | Số thẻ thanh toán không lưu gốc, chỉ lưu token từ payment gateway (PCI DSS) |
| Audit trail | Ghi nhận mọi thao tác: xem hồ sơ, đặt lịch, thanh toán, xuất dữ liệu, ký consent |
| Consent management | Consent riêng biệt theo mục đích; Bản ghi bất biến; Rút consent có hiệu lực |
| File upload security | Quét virus (ClamAV); Giới hạn kích thước; Whitelist định dạng file; Lưu trữ trên S3 với encryption |
| Rate limiting | API rate limit theo account: 100 request/phút; Giới hạn đặt lịch: 3/ngày; Giới hạn tin nhắn: 10/ngày; Giới hạn FHIR export: 1/ngày |
| Device management | Tối đa 3 thiết bị tin cậy; Revoke thiết bị từ xa; Device fingerprint |

### DPIA (Data Protection Impact Assessment) cho Module 12

Module 12 xử lý dữ liệu sức khỏe (dữ liệu nhạy cảm) của bệnh nhân qua kênh mobile/web, cần DPIA riêng:

| Hạng mục | Đánh giá |
|---|---|
| Dữ liệu xử lý | Hồ sơ y tế, kết quả XN/CĐHA, đơn thuốc, thanh toán, vị trí (nếu bật), sinh trắc học (Face ID) |
| Mục đích xử lý | Cung cấp dịch vụ y tế tự phục vụ, nâng cao trải nghiệm bệnh nhân |
| Cơ sở pháp lý | Consent của bệnh nhân + Hợp đồng dịch vụ y tế |
| Rủi ro | Rò rỉ dữ liệu y tế qua mobile; Truy cập trái phép; Man-in-the-middle; Thiết bị mất/bị đánh cắp |
| Biện pháp giảm thiểu | MFA, E2E encryption, session timeout, device management, remote wipe |
| Thời gian lưu trữ | Theo quy định lưu trữ hồ sơ bệnh án (tối thiểu 10 năm theo TT 46/2018) |
| Chuyển dữ liệu | Không chuyển dữ liệu ra nước ngoài; Server tại Việt Nam |

---

## Acceptance Criteria

### Tiêu chí nghiệm thu tổng thể Module 12

#### Chức năng (Functional)

| STT | Tiêu chí | Phương pháp kiểm tra |
|---|---|---|
| AC-001 | Bệnh nhân đăng ký tài khoản mới thành công qua số điện thoại và email | Test E2E |
| AC-002 | Hệ thống tự động liên kết tài khoản với hồ sơ EMR khi thông tin khớp | Test E2E |
| AC-003 | Đăng nhập thành công bằng mật khẩu, OTP, sinh trắc học | Test E2E |
| AC-004 | MFA hoạt động đúng khi truy cập dữ liệu nhạy cảm | Test E2E |
| AC-005 | Hiển thị hồ sơ sức khỏe đầy đủ và chính xác | Test so sánh dữ liệu với EMR |
| AC-006 | Kết quả XN chỉ hiển thị sau khi bác sĩ duyệt | Test với dữ liệu chưa duyệt |
| AC-007 | Kết quả CĐHA hiển thị đúng báo cáo và ảnh (DICOM viewer hoạt động) | Test E2E |
| AC-008 | Đặt lịch hẹn thành công với kiểm tra trùng lịch | Test E2E, test double-booking |
| AC-009 | Hủy/đổi lịch hẹn hoạt động đúng theo business rules | Test với các khung thời gian khác nhau |
| AC-010 | Đơn thuốc hiển thị đầy đủ thông tin và liên kết nhắc thuốc | Test E2E |
| AC-011 | Nhắc uống thuốc gửi đúng giờ và ghi nhận tuân thủ | Test timing, test adherence log |
| AC-012 | Thanh toán online hoàn tất qua VNPay, Momo | Test E2E với sandbox payment |
| AC-013 | Hóa đơn điện tử xuất đúng sau thanh toán | Test E2E |
| AC-014 | Nhắn tin bác sĩ hoạt động với E2E encryption | Test gửi/nhận tin, kiểm tra mã hóa |
| AC-015 | Upload tài liệu thành công với quét virus | Test upload clean file và infected file |
| AC-016 | Dashboard tóm tắt sức khỏe hiển thị chính xác | Test so sánh dữ liệu |
| AC-017 | Quản lý gia đình với consent và phân quyền đúng | Test từng loại quan hệ và độ tuổi |
| AC-018 | Khảo sát hài lòng gửi thành công và tổng hợp đúng | Test E2E |
| AC-019 | Cài đặt thông báo hoạt động đúng cho từng loại và kênh | Test bật/tắt từng loại |
| AC-020 | Kiến thức sức khỏe hiển thị và gợi ý phù hợp | Test CMS + personalization |
| AC-021 | Sổ tiêm chủng hiển thị chính xác và nhắc lịch | Test dữ liệu + notification |
| AC-022 | Trạng thái chuyển viện cập nhật real-time | Test thay đổi trạng thái |
| AC-023 | Đồng bộ thiết bị đeo hoạt động với Apple Health, Google Fit | Test trên thiết bị thật |
| AC-024 | Liên hệ khẩn cấp lưu và đồng bộ thành công | Test CRUD |
| AC-025 | Consent điện tử ký và rút thành công | Test ký, test rút, kiểm tra immutability |
| AC-026 | FHIR Export xuất dữ liệu đầy đủ và đúng chuẩn | Validate FHIR Bundle với FHIR Validator |
| AC-027 | Push notification gửi đúng, đúng loại, tôn trọng DND | Test từng loại notification |
| AC-028 | Chatbot trả lời FAQ chính xác và chuyển CSKH khi cần | Test các kịch bản hỏi đáp |

#### Phi chức năng (Non-functional)

| STT | Tiêu chí | Ngưỡng chấp nhận |
|---|---|---|
| NF-001 | Thời gian tải trang | < 2 giây (3G), < 1 giây (4G/WiFi) |
| NF-002 | API response time | < 500ms (P95) cho mọi API |
| NF-003 | Push notification delivery | < 5 giây từ lúc trigger |
| NF-004 | Concurrent users | 10.000 bệnh nhân đồng thời/tenant |
| NF-005 | App crash rate | < 0.5% |
| NF-006 | Uptime | 99.9% (tối đa 8.76h downtime/năm) |
| NF-007 | Offline support | Xem dữ liệu đã cache khi mất mạng; Đồng bộ khi có mạng |
| NF-008 | Kích thước app | < 50MB (iOS), < 30MB (Android) |
| NF-009 | Hỗ trợ thiết bị | iOS 15+, Android 10+ |
| NF-010 | Accessibility | WCAG 2.1 Level AA |
| NF-011 | Multi-tenant isolation | 0 trường hợp data leak giữa tenant (penetration test) |
| NF-012 | Encryption | TLS 1.3 (transit), AES-256 (rest), E2E (messaging) |
| NF-013 | Audit trail completeness | 100% thao tác truy cập dữ liệu y tế được ghi nhận |

#### Bảo mật (Security)

| STT | Tiêu chí | Phương pháp kiểm tra |
|---|---|---|
| SEC-001 | Không có lỗ hổng OWASP Top 10 (mobile + web) | Penetration test |
| SEC-002 | MFA hoạt động đúng cho mọi tình huống yêu cầu | Security test |
| SEC-003 | Session timeout tự động sau thời gian quy định | Automated test |
| SEC-004 | Khóa tài khoản sau 5 lần sai mật khẩu | Automated test |
| SEC-005 | Data encryption at rest và in transit | Infrastructure audit |
| SEC-006 | Không lưu sensitive data trên device (no plaintext PII in local storage) | Mobile security scan |
| SEC-007 | Certificate pinning hoạt động trên mobile app | MITM test |
| SEC-008 | File upload không chứa malware | Upload test với EICAR test file |
| SEC-009 | API rate limiting hoạt động đúng | Load test |
| SEC-010 | Multi-tenant data isolation | Cross-tenant access test |

---

## Phụ lục

### A. API Endpoints chính (REST)

```
# Authentication
POST   /api/v1/patient/auth/register
POST   /api/v1/patient/auth/login
POST   /api/v1/patient/auth/verify-otp
POST   /api/v1/patient/auth/refresh-token
POST   /api/v1/patient/auth/logout
POST   /api/v1/patient/auth/forgot-password
POST   /api/v1/patient/auth/biometric-login

# Profile
GET    /api/v1/patient/profile
PUT    /api/v1/patient/profile
GET    /api/v1/patient/profile/health-summary

# Health Records
GET    /api/v1/patient/health-records
GET    /api/v1/patient/health-records/encounters
GET    /api/v1/patient/health-records/encounters/:id
GET    /api/v1/patient/health-records/conditions
GET    /api/v1/patient/health-records/allergies
GET    /api/v1/patient/health-records/medications
GET    /api/v1/patient/health-records/immunizations

# Lab Results
GET    /api/v1/patient/lab-results
GET    /api/v1/patient/lab-results/:id
GET    /api/v1/patient/lab-results/:id/trend
GET    /api/v1/patient/lab-results/:id/pdf

# Imaging Results
GET    /api/v1/patient/imaging-results
GET    /api/v1/patient/imaging-results/:id
GET    /api/v1/patient/imaging-results/:id/viewer
GET    /api/v1/patient/imaging-results/:id/pdf

# Appointments
GET    /api/v1/patient/appointments
POST   /api/v1/patient/appointments
PUT    /api/v1/patient/appointments/:id
DELETE /api/v1/patient/appointments/:id
GET    /api/v1/patient/appointments/available-slots

# Prescriptions & Medication Reminders
GET    /api/v1/patient/prescriptions
GET    /api/v1/patient/prescriptions/:id
GET    /api/v1/patient/prescriptions/:id/pdf
GET    /api/v1/patient/medication-reminders
POST   /api/v1/patient/medication-reminders
PUT    /api/v1/patient/medication-reminders/:id
POST   /api/v1/patient/medication-reminders/:id/acknowledge

# Payments
GET    /api/v1/patient/invoices
GET    /api/v1/patient/invoices/:id
POST   /api/v1/patient/payments
GET    /api/v1/patient/payments/history
GET    /api/v1/patient/payments/:id/receipt

# Messaging
GET    /api/v1/patient/conversations
GET    /api/v1/patient/conversations/:id/messages
POST   /api/v1/patient/conversations/:id/messages

# Documents
GET    /api/v1/patient/documents
POST   /api/v1/patient/documents
GET    /api/v1/patient/documents/:id

# Family
GET    /api/v1/patient/family-members
POST   /api/v1/patient/family-members
DELETE /api/v1/patient/family-members/:id
PUT    /api/v1/patient/family-members/:id/switch

# Notifications
GET    /api/v1/patient/notifications
PUT    /api/v1/patient/notifications/:id/read
GET    /api/v1/patient/notification-preferences
PUT    /api/v1/patient/notification-preferences

# Consent
GET    /api/v1/patient/consents
POST   /api/v1/patient/consents/:id/sign
POST   /api/v1/patient/consents/:id/withdraw

# Health Articles
GET    /api/v1/patient/articles
GET    /api/v1/patient/articles/:id
POST   /api/v1/patient/articles/:id/bookmark

# Wearable
POST   /api/v1/patient/wearable/sync
GET    /api/v1/patient/wearable/data

# Surveys
GET    /api/v1/patient/surveys
POST   /api/v1/patient/surveys/:id/submit

# Chatbot
POST   /api/v1/patient/chatbot/message
GET    /api/v1/patient/chatbot/sessions

# FHIR Export
POST   /api/v1/patient/export/fhir
GET    /api/v1/patient/export/fhir/:id/status
GET    /api/v1/patient/export/fhir/:id/download

# Emergency Contact
GET    /api/v1/patient/emergency-contacts
POST   /api/v1/patient/emergency-contacts
PUT    /api/v1/patient/emergency-contacts/:id
DELETE /api/v1/patient/emergency-contacts/:id

# Referral Status
GET    /api/v1/patient/referrals
GET    /api/v1/patient/referrals/:id
```

### B. Cấu hình theo Tenant

| Cấu hình | Kiểu | Mặc định | Mô tả |
|---|---|---|---|
| portal.enabled | boolean | true | Bật/tắt Patient Portal |
| portal.registration.enabled | boolean | true | Cho phép bệnh nhân tự đăng ký |
| portal.registration.social_login | boolean | true | Cho phép Social Login |
| portal.session_timeout_minutes | int | 30 | Session timeout (phút) |
| portal.mfa_required_for_records | boolean | true | MFA khi xem dữ liệu y tế |
| portal.lab_result_delay_hours | int | 0 | Thời gian trễ hiển thị kết quả XN |
| portal.imaging_result_delay_hours | int | 0 | Thời gian trễ hiển thị kết quả CĐHA |
| portal.appointment.max_per_day | int | 3 | Số lịch hẹn tối đa/ngày |
| portal.appointment.min_cancel_hours | int | 24 | Hủy lịch trước tối thiểu (giờ) |
| portal.appointment.prepayment_required | boolean | false | Bắt buộc thanh toán trước |
| portal.messaging.enabled | boolean | true | Bật/tắt nhắn tin bác sĩ |
| portal.messaging.max_per_day | int | 10 | Số tin nhắn tối đa/ngày |
| portal.messaging.file_max_size_mb | int | 10 | Kích thước file tối đa (MB) |
| portal.document.max_size_mb | int | 10 | Kích thước file upload tối đa |
| portal.document.total_storage_mb | int | 500 | Dung lượng lưu trữ tối đa/bệnh nhân |
| portal.family.max_members | int | 10 | Số thành viên gia đình tối đa |
| portal.fhir_export.enabled | boolean | true | Cho phép xuất FHIR |
| portal.fhir_export.max_per_day | int | 1 | Số lần xuất tối đa/ngày |
| portal.chatbot.enabled | boolean | true | Bật/tắt chatbot |
| portal.wearable.enabled | boolean | true | Bật/tắt đồng bộ thiết bị đeo |
| portal.wearable.sync_interval_minutes | int | 15 | Tần suất đồng bộ (phút) |
| portal.notification.sms_fallback | boolean | true | Fallback sang SMS khi push thất bại |
| portal.survey.auto_send_after_hours | int | 24 | Gửi khảo sát sau bao nhiêu giờ |
| portal.branding.logo_url | string | null | Logo bệnh viện trên app |
| portal.branding.primary_color | string | #1976D2 | Màu chủ đạo của app |
| portal.branding.app_name | string | null | Tên hiển thị trên app |

### C. Mapping tính năng với User Stories

| # | Tính năng | User Story | Business Rules |
|---|---|---|---|
| 1 | Đăng nhập/đăng ký | US-12-001, US-12-002 | BRL-12-001 ~ 006 |
| 2 | Xem hồ sơ sức khỏe | US-12-003 (tổng quát) | BRL-12-007 ~ 011 |
| 3 | Xem kết quả xét nghiệm | US-12-003 | BRL-12-007 ~ 009 |
| 4 | Xem kết quả CĐHA | (tương tự US-12-003) | BRL-12-007 ~ 009 |
| 5 | Đặt lịch hẹn online | US-12-004 | BRL-12-012 ~ 016 |
| 6 | Lịch sử khám bệnh | US-12-003 (tổng quát) | BRL-12-010, 011 |
| 7 | Xem đơn thuốc | US-12-005 | BRL-12-010 |
| 8 | Nhắc uống thuốc | US-12-005 | - |
| 9 | Thanh toán online | US-12-006 | BRL-12-021 ~ 024 |
| 10 | Lịch sử thanh toán | US-12-006 | - |
| 11 | Nhắn tin bác sĩ | US-12-007 | BRL-12-017 ~ 020 |
| 12 | Upload tài liệu | (trong US-12-007) | BRL-12-019 |
| 13 | Tóm tắt sức khỏe | (dashboard) | - |
| 14 | Truy cập thành viên gia đình | US-12-008 | BRL-12-025 ~ 028 |
| 15 | Góp ý/khảo sát | (survey) | - |
| 16 | Cài đặt thông báo | (settings) | - |
| 17 | Kiến thức sức khỏe | (CMS) | - |
| 18 | Sổ tiêm chủng | (immunization) | - |
| 19 | Trạng thái chuyển viện | (referral) | - |
| 20 | Đồng bộ thiết bị đeo | US-12-011 | - |
| 21 | Liên hệ khẩn cấp | (emergency contact) | - |
| 22 | Quản lý đồng ý | US-12-012 | BRL-12-029 ~ 032 |
| 23 | Xuất dữ liệu (FHIR) | US-12-009 | - |
| 24 | Push notification | (cross-cutting) | - |
| 25 | Chatbot hỗ trợ | US-12-010 | - |
