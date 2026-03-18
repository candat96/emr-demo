// ============================================================
// Module 16: Tuan thu & Bao mat — Mock Data
// Compliance & Security
// ============================================================

import type {
  SecurityIncident,
  DataBreach,
  ConsentRecord,
  PHIAccessLog,
  ComplianceChecklistItem,
  EncryptionStatus,
  SessionInfo,
  SecurityDashboardKPIs,
  ComplianceCategory,
} from '@/types/compliance';

// ============================================================
// Dashboard KPIs
// ============================================================

export const mockDashboardKPIs: SecurityDashboardKPIs = {
  incidentsThisMonth: 12,
  incidentsTrend: -8.3,
  phiViolations: 3,
  phiViolationsTrend: -25,
  complianceRate: 87,
  complianceTrend: 2.1,
  activeSessions: 48,
  activeSessionsTrend: 5.2,
  mfaCoverage: 94,
  encryptionStatus: 'active',
};

// ============================================================
// Security Incidents (12+)
// ============================================================

export const mockSecurityIncidents: SecurityIncident[] = [
  {
    id: 'inc-001',
    code: 'SC-001',
    type: 'brute_force',
    severity: 'high',
    status: 'resolved',
    title: 'Đăng nhập thất bại liên tiếp',
    description: 'Phát hiện 50 lần đăng nhập thất bại từ cùng một IP trong vòng 10 phút. Nghi ngờ tấn công brute force vào tài khoản BS Nguyễn Văn An.',
    detectedAt: '2026-03-18T08:23:00Z',
    resolvedAt: '2026-03-18T09:15:00Z',
    reportedBy: 'Hệ thống tự động',
    assignedTo: 'Trần Minh Đức',
    ipAddress: '103.45.67.89',
    userId: 'USR-0042',
    userName: 'Nguyễn Văn An',
    affectedSystems: ['Keycloak Auth'],
    actions: [
      { id: 'a1', timestamp: '2026-03-18T08:23:00Z', action: 'Phát hiện tự động qua Keycloak Brute Force Detection', performedBy: 'Hệ thống', notes: 'IP 103.45.67.89 bị block tự động' },
      { id: 'a2', timestamp: '2026-03-18T08:30:00Z', action: 'Xác minh tài khoản BS Nguyễn Văn An không bị xâm nhập', performedBy: 'Trần Minh Đức' },
      { id: 'a3', timestamp: '2026-03-18T09:15:00Z', action: 'Thêm IP vào blacklist vĩnh viễn, đóng sự cố', performedBy: 'Trần Minh Đức' },
    ],
  },
  {
    id: 'inc-002',
    code: 'SC-002',
    type: 'phi_violation',
    severity: 'critical',
    status: 'investigating',
    title: 'Truy cập PHI không có lý do chính đáng',
    description: 'Điều dưỡng Lê Thị Hoa truy cập hồ sơ bệnh nhân BN-0099 (không thuộc khoa điều trị) mà không có lý do chính đáng. Phát hiện qua PHI access log audit.',
    detectedAt: '2026-03-18T10:45:00Z',
    reportedBy: 'Hệ thống tự động',
    assignedTo: 'Phạm Quốc Hùng',
    ipAddress: '192.168.1.55',
    userId: 'USR-0118',
    userName: 'Lê Thị Hoa',
    affectedSystems: ['EMR Core', 'Patient Service'],
    actions: [
      { id: 'a4', timestamp: '2026-03-18T10:45:00Z', action: 'Alert tự động: Truy cập PHI bất thường', performedBy: 'Hệ thống' },
      { id: 'a5', timestamp: '2026-03-18T11:00:00Z', action: 'Tạm khóa quyền truy cập PHI của ĐD Lê Thị Hoa', performedBy: 'Phạm Quốc Hùng' },
    ],
  },
  {
    id: 'inc-003',
    code: 'SC-003',
    type: 'port_scan',
    severity: 'medium',
    status: 'resolved',
    title: 'Phát hiện quét cổng mạng',
    description: 'Phát hiện hoạt động quét cổng (port scan) từ IP ngoài vào dải mạng nội bộ của bệnh viện. Firewall đã chặn tự động.',
    detectedAt: '2026-03-17T22:15:00Z',
    resolvedAt: '2026-03-17T22:45:00Z',
    reportedBy: 'Firewall IDS',
    assignedTo: 'Trần Minh Đức',
    ipAddress: '185.220.101.45',
    affectedSystems: ['Network Infrastructure'],
    actions: [
      { id: 'a6', timestamp: '2026-03-17T22:15:00Z', action: 'Firewall IDS phát hiện và chặn tự động', performedBy: 'Hệ thống' },
      { id: 'a7', timestamp: '2026-03-17T22:45:00Z', action: 'Xác nhận không có xâm nhập, IP thuộc TOR exit node', performedBy: 'Trần Minh Đức' },
    ],
  },
  {
    id: 'inc-004',
    code: 'SC-004',
    type: 'unauthorized_access',
    severity: 'high',
    status: 'contained',
    title: 'Truy cập ngoài giờ làm việc',
    description: 'Tài khoản kỹ thuật viên XN Hoàng Văn Nam đăng nhập lúc 02:30 sáng, truy cập module kết quả xét nghiệm. Không có lịch trực đêm.',
    detectedAt: '2026-03-17T02:30:00Z',
    reportedBy: 'Hệ thống tự động',
    assignedTo: 'Phạm Quốc Hùng',
    ipAddress: '192.168.2.101',
    userId: 'USR-0085',
    userName: 'Hoàng Văn Nam',
    affectedSystems: ['Laboratory Service'],
    actions: [
      { id: 'a8', timestamp: '2026-03-17T02:30:00Z', action: 'Cảnh báo truy cập ngoài giờ', performedBy: 'Hệ thống' },
      { id: 'a9', timestamp: '2026-03-17T08:00:00Z', action: 'Liên hệ KTV Hoàng Văn Nam xác minh', performedBy: 'Phạm Quốc Hùng' },
    ],
  },
  {
    id: 'inc-005',
    code: 'SC-005',
    type: 'mfa_failure',
    severity: 'low',
    status: 'closed',
    title: 'Thất bại MFA nhiều lần',
    description: 'BS Trần Thị Mai nhập sai mã OTP 3 lần liên tiếp. Nguyên nhân: đồng bộ thời gian ứng dụng Authenticator bị lệch.',
    detectedAt: '2026-03-17T14:10:00Z',
    resolvedAt: '2026-03-17T14:30:00Z',
    reportedBy: 'Hệ thống tự động',
    assignedTo: 'Trần Minh Đức',
    ipAddress: '192.168.1.33',
    userId: 'USR-0021',
    userName: 'Trần Thị Mai',
    affectedSystems: ['Keycloak Auth'],
    actions: [
      { id: 'a10', timestamp: '2026-03-17T14:10:00Z', action: 'Tài khoản tạm khóa sau 3 lần sai MFA', performedBy: 'Hệ thống' },
      { id: 'a11', timestamp: '2026-03-17T14:30:00Z', action: 'Reset MFA, hướng dẫn đồng bộ lại Authenticator', performedBy: 'Trần Minh Đức' },
    ],
  },
  {
    id: 'inc-006',
    code: 'SC-006',
    type: 'malware',
    severity: 'critical',
    status: 'resolved',
    title: 'Phát hiện ransomware trên máy trạm',
    description: 'Phần mềm antivirus phát hiện ransomware "LockBit 3.0" trên máy trạm phòng tài chính. File bị cách ly trước khi mã hóa dữ liệu.',
    detectedAt: '2026-03-16T09:45:00Z',
    resolvedAt: '2026-03-16T15:30:00Z',
    reportedBy: 'Windows Defender ATP',
    assignedTo: 'Trần Minh Đức',
    ipAddress: '192.168.3.22',
    affectedSystems: ['Workstation-FIN-03'],
    actions: [
      { id: 'a12', timestamp: '2026-03-16T09:45:00Z', action: 'Antivirus phát hiện và cách ly file độc hại', performedBy: 'Hệ thống' },
      { id: 'a13', timestamp: '2026-03-16T10:00:00Z', action: 'Ngắt kết nối mạng máy trạm FIN-03', performedBy: 'Trần Minh Đức' },
      { id: 'a14', timestamp: '2026-03-16T15:30:00Z', action: 'Quét toàn bộ mạng, cài lại máy trạm, cập nhật AV signatures', performedBy: 'Trần Minh Đức' },
    ],
  },
  {
    id: 'inc-007',
    code: 'SC-007',
    type: 'phishing',
    severity: 'medium',
    status: 'resolved',
    title: 'Email lừa đảo giả mạo IT Support',
    description: 'Phát hiện 5 nhân viên nhận email giả mạo IT Support yêu cầu đổi mật khẩu qua link giả. 1 nhân viên đã click vào link nhưng chưa nhập thông tin.',
    detectedAt: '2026-03-15T11:20:00Z',
    resolvedAt: '2026-03-15T16:00:00Z',
    reportedBy: 'Nguyễn Thị Lan (Kế toán)',
    assignedTo: 'Phạm Quốc Hùng',
    affectedSystems: ['Email Gateway'],
    actions: [
      { id: 'a15', timestamp: '2026-03-15T11:20:00Z', action: 'Nhận báo cáo từ nhân viên về email đáng ngờ', performedBy: 'Nguyễn Thị Lan' },
      { id: 'a16', timestamp: '2026-03-15T11:45:00Z', action: 'Block domain phishing, gửi cảnh báo toàn bệnh viện', performedBy: 'Phạm Quốc Hùng' },
      { id: 'a17', timestamp: '2026-03-15T16:00:00Z', action: 'Đổi mật khẩu cho 1 nhân viên đã click link', performedBy: 'Trần Minh Đức' },
    ],
  },
  {
    id: 'inc-008',
    code: 'SC-008',
    type: 'policy_violation',
    severity: 'medium',
    status: 'resolved',
    title: 'Chia sẻ tài khoản giữa các nhân viên',
    description: 'Phát hiện tài khoản ĐD Nguyễn Thị Bích được sử dụng từ 2 IP khác nhau cùng lúc. Xác minh: ĐD Bích chia sẻ tài khoản cho ĐD thực tập.',
    detectedAt: '2026-03-14T16:30:00Z',
    resolvedAt: '2026-03-14T17:30:00Z',
    reportedBy: 'Hệ thống tự động',
    assignedTo: 'Phạm Quốc Hùng',
    ipAddress: '192.168.1.44',
    userId: 'USR-0092',
    userName: 'Nguyễn Thị Bích',
    affectedSystems: ['Keycloak Auth', 'EMR Core'],
    actions: [
      { id: 'a18', timestamp: '2026-03-14T16:30:00Z', action: 'Phát hiện concurrent session từ 2 IP', performedBy: 'Hệ thống' },
      { id: 'a19', timestamp: '2026-03-14T17:00:00Z', action: 'Khóa session, yêu cầu ĐD Bích giải trình', performedBy: 'Phạm Quốc Hùng' },
      { id: 'a20', timestamp: '2026-03-14T17:30:00Z', action: 'Tạo tài khoản riêng cho ĐD thực tập, cảnh cáo vi phạm', performedBy: 'Phạm Quốc Hùng' },
    ],
  },
  {
    id: 'inc-009',
    code: 'SC-009',
    type: 'data_leak',
    severity: 'critical',
    status: 'resolved',
    title: 'Xuất dữ liệu bệnh nhân ra USB',
    description: 'Camera an ninh và DLP ghi nhận nhân viên IT Vũ Đình Khoa copy file Excel chứa danh sách 200 bệnh nhân ra USB cá nhân.',
    detectedAt: '2026-03-13T15:00:00Z',
    resolvedAt: '2026-03-13T18:00:00Z',
    reportedBy: 'DLP System',
    assignedTo: 'Phạm Quốc Hùng',
    userId: 'USR-0145',
    userName: 'Vũ Đình Khoa',
    affectedSystems: ['Workstation', 'DLP'],
    actions: [
      { id: 'a21', timestamp: '2026-03-13T15:00:00Z', action: 'DLP chặn và ghi nhận copy USB', performedBy: 'Hệ thống' },
      { id: 'a22', timestamp: '2026-03-13T15:30:00Z', action: 'Thu hồi USB, tạm đình chỉ quyền truy cập', performedBy: 'Phạm Quốc Hùng' },
      { id: 'a23', timestamp: '2026-03-13T18:00:00Z', action: 'Xác nhận dữ liệu đã xóa khỏi USB, xử lý kỷ luật', performedBy: 'Phạm Quốc Hùng' },
    ],
  },
  {
    id: 'inc-010',
    code: 'SC-010',
    type: 'unauthorized_access',
    severity: 'low',
    status: 'closed',
    title: 'Truy cập module không có quyền',
    description: 'Nhân viên lễ tân Đặng Thị Hương cố gắng truy cập module Dược (Pharmacy). Hệ thống RBAC đã chặn thành công.',
    detectedAt: '2026-03-12T09:15:00Z',
    resolvedAt: '2026-03-12T09:30:00Z',
    reportedBy: 'Hệ thống tự động',
    ipAddress: '192.168.1.10',
    userId: 'USR-0155',
    userName: 'Đặng Thị Hương',
    affectedSystems: ['RBAC Gateway'],
    actions: [
      { id: 'a24', timestamp: '2026-03-12T09:15:00Z', action: 'RBAC chặn truy cập không có quyền', performedBy: 'Hệ thống' },
      { id: 'a25', timestamp: '2026-03-12T09:30:00Z', action: 'Xác minh: nhân viên nhầm menu, không có ý đồ xấu', performedBy: 'Trần Minh Đức' },
    ],
  },
  {
    id: 'inc-011',
    code: 'SC-011',
    type: 'phi_violation',
    severity: 'high',
    status: 'open',
    title: 'Break-glass access chưa được review',
    description: 'BS Lê Quốc Tuấn sử dụng break-glass access vào hồ sơ BN-0203 lúc 23:45. Lý do ghi nhận: "Cấp cứu". Chưa được review bởi quản lý.',
    detectedAt: '2026-03-18T06:00:00Z',
    reportedBy: 'Hệ thống tự động',
    assignedTo: 'Phạm Quốc Hùng',
    ipAddress: '192.168.1.77',
    userId: 'USR-0015',
    userName: 'Lê Quốc Tuấn',
    affectedSystems: ['EMR Core', 'Break-glass Module'],
    actions: [
      { id: 'a26', timestamp: '2026-03-18T06:00:00Z', action: 'Alert: Break-glass access cần review trong 24h', performedBy: 'Hệ thống' },
    ],
  },
  {
    id: 'inc-012',
    code: 'SC-012',
    type: 'other',
    severity: 'low',
    status: 'closed',
    title: 'Chứng chỉ SSL sắp hết hạn',
    description: 'Chứng chỉ SSL cho subdomain lab.emr.vn sẽ hết hạn trong 7 ngày. Cần gia hạn trước 25/03/2026.',
    detectedAt: '2026-03-18T00:00:00Z',
    resolvedAt: '2026-03-18T10:00:00Z',
    reportedBy: 'SSL Monitor',
    assignedTo: 'Trần Minh Đức',
    affectedSystems: ['SSL/TLS Certificates'],
    actions: [
      { id: 'a27', timestamp: '2026-03-18T00:00:00Z', action: 'Cảnh báo hết hạn SSL 7 ngày', performedBy: 'Hệ thống' },
      { id: 'a28', timestamp: '2026-03-18T10:00:00Z', action: 'Đã gia hạn SSL thêm 1 năm via Let\'s Encrypt', performedBy: 'Trần Minh Đức' },
    ],
  },
];

// ============================================================
// Data Breaches (3)
// ============================================================

export const mockDataBreaches: DataBreach[] = [
  {
    id: 'br-001',
    code: 'BR-001',
    status: 'reported',
    currentStep: 'closure',
    detectedAt: '2026-02-20T14:00:00Z',
    deadlineAt: '2026-02-23T14:00:00Z',
    breachType: 'Rò rỉ dữ liệu qua email',
    description: 'Nhân viên hành chính gửi nhầm file Excel chứa danh sách 50 bệnh nhân (họ tên, SĐT, chẩn đoán) qua email cá nhân.',
    affectedPatients: 50,
    affectedDataTypes: ['Họ tên', 'Số điện thoại', 'Chẩn đoán'],
    rootCause: 'Gửi nhầm email, không mã hóa file đính kèm',
    responsiblePerson: 'Phạm Quốc Hùng',
    responsibleTitle: 'CISO',
    workflowSteps: [
      { step: 'detection', label: 'Phát hiện', completedAt: '2026-02-20T14:00:00Z', completedBy: 'Hệ thống DLP', notes: 'DLP phát hiện gửi file chứa PHI ra ngoài' },
      { step: 'assessment', label: 'Đánh giá', completedAt: '2026-02-20T16:00:00Z', completedBy: 'Phạm Quốc Hùng', notes: '50 BN bị ảnh hưởng, dữ liệu PII + PHI' },
      { step: 'containment', label: 'Ngăn chặn', completedAt: '2026-02-20T17:00:00Z', completedBy: 'Trần Minh Đức', notes: 'Thu hồi email, yêu cầu người nhận xóa' },
      { step: 'internal_notification', label: 'Thông báo nội bộ', completedAt: '2026-02-20T18:00:00Z', completedBy: 'Phạm Quốc Hùng', notes: 'Thông báo Ban Giám đốc' },
      { step: 'authority_notification', label: 'Thông báo cơ quan', completedAt: '2026-02-21T09:00:00Z', completedBy: 'Phạm Quốc Hùng', notes: 'Báo cáo Bộ Công an A05 theo NĐ 13/2023' },
      { step: 'patient_notification', label: 'Thông báo bệnh nhân', completedAt: '2026-02-22T10:00:00Z', completedBy: 'Phòng CSKH', notes: 'Gọi điện và gửi thư cho 50 BN' },
      { step: 'remediation', label: 'Khắc phục', completedAt: '2026-02-25T14:00:00Z', completedBy: 'Trần Minh Đức', notes: 'Cài DLP chặn gửi file PHI, đào tạo nhân viên' },
      { step: 'closure', label: 'Đóng', completedAt: '2026-03-01T09:00:00Z', completedBy: 'Phạm Quốc Hùng', notes: 'Hoàn tất xử lý, lưu hồ sơ' },
    ],
    attachments: [
      { id: 'att-1', fileName: 'Bao_cao_vi_pham_BR001.pdf', fileSize: '2.3 MB', uploadedAt: '2026-02-21T09:00:00Z', uploadedBy: 'Phạm Quốc Hùng' },
    ],
  },
  {
    id: 'br-002',
    code: 'BR-002',
    status: 'resolved',
    currentStep: 'remediation',
    detectedAt: '2026-03-10T08:30:00Z',
    deadlineAt: '2026-03-13T08:30:00Z',
    breachType: 'Truy cập trái phép dữ liệu bệnh nhân',
    description: 'Phát hiện nhân viên IT Vũ Đình Khoa truy cập và copy danh sách 200 bệnh nhân. Dữ liệu đã được thu hồi từ USB.',
    affectedPatients: 200,
    affectedDataTypes: ['Họ tên', 'Ngày sinh', 'Số CCCD', 'Chẩn đoán', 'Số điện thoại'],
    rootCause: 'Nhân viên IT lạm dụng quyền truy cập database',
    responsiblePerson: 'Phạm Quốc Hùng',
    responsibleTitle: 'CISO',
    workflowSteps: [
      { step: 'detection', label: 'Phát hiện', completedAt: '2026-03-10T08:30:00Z', completedBy: 'DLP System', notes: 'DLP phát hiện copy USB chứa dữ liệu PHI' },
      { step: 'assessment', label: 'Đánh giá', completedAt: '2026-03-10T10:00:00Z', completedBy: 'Phạm Quốc Hùng', notes: '200 BN, dữ liệu PII đầy đủ' },
      { step: 'containment', label: 'Ngăn chặn', completedAt: '2026-03-10T11:00:00Z', completedBy: 'Phạm Quốc Hùng', notes: 'Thu hồi USB, đình chỉ tài khoản' },
      { step: 'internal_notification', label: 'Thông báo nội bộ', completedAt: '2026-03-10T14:00:00Z', completedBy: 'Phạm Quốc Hùng', notes: 'Báo cáo BGĐ' },
      { step: 'authority_notification', label: 'Thông báo cơ quan', completedAt: '2026-03-11T09:00:00Z', completedBy: 'Phạm Quốc Hùng', notes: 'Báo cáo A05' },
      { step: 'patient_notification', label: 'Thông báo bệnh nhân' },
      { step: 'remediation', label: 'Khắc phục', completedAt: '2026-03-15T09:00:00Z', completedBy: 'Trần Minh Đức', notes: 'Hạn chế quyền IT, audit định kỳ' },
      { step: 'closure', label: 'Đóng' },
    ],
    attachments: [
      { id: 'att-2', fileName: 'Bien_ban_thu_hoi_USB.pdf', fileSize: '1.1 MB', uploadedAt: '2026-03-10T12:00:00Z', uploadedBy: 'Phạm Quốc Hùng' },
      { id: 'att-3', fileName: 'Screenshot_DLP_alert.png', fileSize: '540 KB', uploadedAt: '2026-03-10T08:45:00Z', uploadedBy: 'Hệ thống' },
    ],
  },
  {
    id: 'br-003',
    code: 'BR-003',
    status: 'investigating',
    currentStep: 'containment',
    detectedAt: '2026-03-17T14:15:00Z',
    deadlineAt: '2026-03-20T14:15:00Z',
    breachType: 'Rò rỉ dữ liệu qua lỗ hổng API',
    description: 'Phát hiện lỗ hổng SQL injection trên endpoint /api/v1/patients/search cho phép truy vấn dữ liệu không giới hạn. Ước tính 150 bệnh nhân bị ảnh hưởng.',
    affectedPatients: 150,
    affectedDataTypes: ['Họ tên', 'Số điện thoại', 'Chẩn đoán', 'Kết quả xét nghiệm'],
    rootCause: 'SQL injection chưa được patch',
    responsiblePerson: 'Phạm Quốc Hùng',
    responsibleTitle: 'CISO',
    workflowSteps: [
      { step: 'detection', label: 'Phát hiện', completedAt: '2026-03-17T14:15:00Z', completedBy: 'WAF Alert', notes: 'WAF phát hiện SQL injection pattern' },
      { step: 'assessment', label: 'Đánh giá', completedAt: '2026-03-17T16:30:00Z', completedBy: 'Phạm Quốc Hùng', notes: '~150 BN, dữ liệu PHI qua API' },
      { step: 'containment', label: 'Ngăn chặn', notes: 'Đang thực hiện patch và WAF rule' },
      { step: 'internal_notification', label: 'Thông báo nội bộ' },
      { step: 'authority_notification', label: 'Thông báo cơ quan' },
      { step: 'patient_notification', label: 'Thông báo bệnh nhân' },
      { step: 'remediation', label: 'Khắc phục' },
      { step: 'closure', label: 'Đóng' },
    ],
    attachments: [
      { id: 'att-4', fileName: 'WAF_alert_log.pdf', fileSize: '890 KB', uploadedAt: '2026-03-17T14:20:00Z', uploadedBy: 'Hệ thống' },
    ],
  },
];

// ============================================================
// Consent Records (20+)
// ============================================================

export const mockConsentRecords: ConsentRecord[] = [
  { id: 'cst-001', patientId: 'BN-0001', patientName: 'Nguyễn Văn Minh', patientMRN: 'MRN-0001', consentType: 'treatment', status: 'active', method: 'electronic', signedAt: '2026-03-18T08:00:00Z', expiresAt: '2027-03-18T08:00:00Z', doctorName: 'BS. Trần Quốc Bảo', description: 'Đồng ý điều trị nội khoa viêm phổi', witnessName: 'ĐD. Lê Thị Hà' },
  { id: 'cst-002', patientId: 'BN-0002', patientName: 'Trần Thị Lan', patientMRN: 'MRN-0002', consentType: 'surgery', status: 'active', method: 'paper', signedAt: '2026-03-17T10:30:00Z', expiresAt: '2026-04-17T10:30:00Z', doctorName: 'BS. Nguyễn Hoàng Anh', description: 'Đồng ý phẫu thuật cắt ruột thừa', witnessName: 'ĐD. Phạm Thị Tuyết' },
  { id: 'cst-003', patientId: 'BN-0003', patientName: 'Lê Quốc Hùng', patientMRN: 'MRN-0003', consentType: 'data_sharing', status: 'active', method: 'electronic', signedAt: '2026-03-16T14:00:00Z', expiresAt: '2027-03-16T14:00:00Z', description: 'Đồng ý chia sẻ dữ liệu với BV Đa khoa Trung ương', doctorName: 'BS. Vũ Đình Long' },
  { id: 'cst-004', patientId: 'BN-0004', patientName: 'Phạm Thị Hạnh', patientMRN: 'MRN-0004', consentType: 'anesthesia', status: 'active', method: 'paper', signedAt: '2026-03-17T07:00:00Z', expiresAt: '2026-03-18T07:00:00Z', doctorName: 'BS. Gây mê Hoàng Văn Tú', description: 'Đồng ý gây mê toàn thân cho phẫu thuật', witnessName: 'ĐD. Nguyễn Thị Bình' },
  { id: 'cst-005', patientId: 'BN-0005', patientName: 'Hoàng Đức Thắng', patientMRN: 'MRN-0005', consentType: 'blood_transfusion', status: 'active', method: 'paper', signedAt: '2026-03-15T16:00:00Z', expiresAt: '2026-03-16T16:00:00Z', doctorName: 'BS. Trần Minh Tuấn', description: 'Đồng ý truyền máu nhóm O Rh+', witnessName: 'ĐD. Lê Văn Đạt' },
  { id: 'cst-006', patientId: 'BN-0006', patientName: 'Vũ Thị Mai Anh', patientMRN: 'MRN-0006', consentType: 'research', status: 'active', method: 'electronic', signedAt: '2026-03-10T09:00:00Z', expiresAt: '2027-03-10T09:00:00Z', description: 'Đồng ý tham gia nghiên cứu thử nghiệm lâm sàng thuốc mới', doctorName: 'PGS.TS. Nguyễn Văn Khánh' },
  { id: 'cst-007', patientId: 'BN-0007', patientName: 'Đặng Văn Phú', patientMRN: 'MRN-0007', consentType: 'telemedicine', status: 'active', method: 'electronic', signedAt: '2026-03-14T13:00:00Z', expiresAt: '2027-03-14T13:00:00Z', description: 'Đồng ý khám bệnh từ xa qua video call', doctorName: 'BS. Lê Thị Phương' },
  { id: 'cst-008', patientId: 'BN-0008', patientName: 'Bùi Thị Ngọc', patientMRN: 'MRN-0008', consentType: 'imaging', status: 'active', method: 'paper', signedAt: '2026-03-18T09:30:00Z', expiresAt: '2026-03-19T09:30:00Z', doctorName: 'BS. Phạm Văn Hải', description: 'Đồng ý chụp CT scan bụng có cản quang', witnessName: 'KTV. Trần Văn Bình' },
  { id: 'cst-009', patientId: 'BN-0009', patientName: 'Ngô Văn Tài', patientMRN: 'MRN-0009', consentType: 'treatment', status: 'expired', method: 'paper', signedAt: '2025-12-01T08:00:00Z', expiresAt: '2026-03-01T08:00:00Z', doctorName: 'BS. Hoàng Thị Linh', description: 'Đồng ý điều trị hoá chất ung thư phổi giai đoạn 3' },
  { id: 'cst-010', patientId: 'BN-0010', patientName: 'Lý Văn Hào', patientMRN: 'MRN-0010', consentType: 'discharge', status: 'active', method: 'electronic', signedAt: '2026-03-17T15:00:00Z', doctorName: 'BS. Nguyễn Quốc Đạt', description: 'Đồng ý xuất viện trước thời hạn theo yêu cầu', witnessName: 'ĐD. Trần Thị Hương' },
  { id: 'cst-011', patientId: 'BN-0011', patientName: 'Đinh Thị Thu', patientMRN: 'MRN-0011', consentType: 'treatment', status: 'revoked', method: 'electronic', signedAt: '2026-03-05T10:00:00Z', revokedAt: '2026-03-12T14:00:00Z', description: 'Đồng ý điều trị nội khoa (đã thu hồi — chuyển phác đồ)', doctorName: 'BS. Lê Minh Trí' },
  { id: 'cst-012', patientId: 'BN-0012', patientName: 'Cao Văn Đức', patientMRN: 'MRN-0012', consentType: 'data_sharing', status: 'pending', method: 'electronic', description: 'Chờ ký đồng ý chia sẻ dữ liệu với BHXH cho quyết toán', doctorName: 'BS. Phạm Thị Lan' },
  { id: 'cst-013', patientId: 'BN-0013', patientName: 'Tô Thị Hồng', patientMRN: 'MRN-0013', consentType: 'surgery', status: 'active', method: 'paper', signedAt: '2026-03-16T06:30:00Z', expiresAt: '2026-03-17T06:30:00Z', doctorName: 'BS. Nguyễn Thanh Sơn', description: 'Đồng ý phẫu thuật nội soi lấy sỏi thận', witnessName: 'ĐD. Vũ Thị Hoa' },
  { id: 'cst-014', patientId: 'BN-0014', patientName: 'Phan Văn Lộc', patientMRN: 'MRN-0014', consentType: 'treatment', status: 'active', method: 'electronic', signedAt: '2026-03-18T07:45:00Z', expiresAt: '2027-03-18T07:45:00Z', doctorName: 'BS. Đỗ Thị Mai', description: 'Đồng ý điều trị đái tháo đường type 2', witnessName: 'ĐD. Lê Thị Hồng' },
  { id: 'cst-015', patientId: 'BN-0015', patientName: 'Mai Văn Khánh', patientMRN: 'MRN-0015', consentType: 'blood_transfusion', status: 'expired', method: 'paper', signedAt: '2026-02-28T12:00:00Z', expiresAt: '2026-03-01T12:00:00Z', doctorName: 'BS. Hoàng Văn Tú', description: 'Đồng ý truyền máu (đã hết hạn)' },
  { id: 'cst-016', patientId: 'BN-0016', patientName: 'Dương Thị Yến', patientMRN: 'MRN-0016', consentType: 'imaging', status: 'active', method: 'electronic', signedAt: '2026-03-18T10:00:00Z', expiresAt: '2026-03-19T10:00:00Z', doctorName: 'BS. Lê Văn Hải', description: 'Đồng ý chụp MRI não có tiêm thuốc tương phản' },
  { id: 'cst-017', patientId: 'BN-0017', patientName: 'Trịnh Văn Quang', patientMRN: 'MRN-0017', consentType: 'research', status: 'pending', method: 'electronic', description: 'Chờ ký tham gia nghiên cứu gene ung thư vú', doctorName: 'PGS.TS. Trần Văn Hùng' },
  { id: 'cst-018', patientId: 'BN-0018', patientName: 'Hà Thị Phương', patientMRN: 'MRN-0018', consentType: 'telemedicine', status: 'active', method: 'electronic', signedAt: '2026-03-15T08:00:00Z', expiresAt: '2027-03-15T08:00:00Z', doctorName: 'BS. Nguyễn Thị Hằng', description: 'Đồng ý tái khám từ xa' },
  { id: 'cst-019', patientId: 'BN-0019', patientName: 'Lương Văn Sơn', patientMRN: 'MRN-0019', consentType: 'anesthesia', status: 'active', method: 'paper', signedAt: '2026-03-18T05:30:00Z', expiresAt: '2026-03-18T17:30:00Z', doctorName: 'BS. Gây mê Phạm Thị Ngân', description: 'Đồng ý gây tê tủy sống', witnessName: 'ĐD. Trần Thị Liên' },
  { id: 'cst-020', patientId: 'BN-0020', patientName: 'Đỗ Văn Thành', patientMRN: 'MRN-0020', consentType: 'discharge', status: 'pending', method: 'electronic', description: 'Chờ ký đồng ý xuất viện', doctorName: 'BS. Vũ Quốc Huy' },
  { id: 'cst-021', patientId: 'BN-0001', patientName: 'Nguyễn Văn Minh', patientMRN: 'MRN-0001', consentType: 'data_sharing', status: 'active', method: 'electronic', signedAt: '2026-03-18T08:15:00Z', expiresAt: '2027-03-18T08:15:00Z', description: 'Đồng ý chia sẻ dữ liệu với cơ quan BHXH', doctorName: 'BS. Trần Quốc Bảo' },
  { id: 'cst-022', patientId: 'BN-0003', patientName: 'Lê Quốc Hùng', patientMRN: 'MRN-0003', consentType: 'surgery', status: 'revoked', method: 'paper', signedAt: '2026-03-10T07:00:00Z', revokedAt: '2026-03-10T09:00:00Z', description: 'Đồng ý phẫu thuật (thu hồi — bệnh nhân từ chối)', doctorName: 'BS. Nguyễn Hoàng Anh', witnessName: 'ĐD. Phạm Thị Tuyết' },
];

// ============================================================
// PHI Access Logs (30+)
// ============================================================

export const mockPHIAccessLogs: PHIAccessLog[] = [
  { id: 'phi-001', timestamp: '2026-03-18T10:45:00Z', userId: 'USR-0118', userName: 'Lê Thị Hoa', userRole: 'Điều dưỡng', patientId: 'BN-0099', patientName: 'Trần Văn Tâm', patientMRN: 'MRN-0099', dataType: 'medical_record', action: 'read', justification: 'none', ipAddress: '192.168.1.55', isAbnormal: true, abnormalReason: 'Không có lý do, BN không thuộc khoa' },
  { id: 'phi-002', timestamp: '2026-03-18T10:30:00Z', userId: 'USR-0015', userName: 'BS. Lê Quốc Tuấn', userRole: 'Bác sĩ', patientId: 'BN-0203', patientName: 'Nguyễn Thị Kim', patientMRN: 'MRN-0203', dataType: 'medical_record', action: 'read', justification: 'break_glass', ipAddress: '192.168.1.77', isAbnormal: true, abnormalReason: 'Break-glass access lúc 23:45' },
  { id: 'phi-003', timestamp: '2026-03-18T10:20:00Z', userId: 'USR-0042', userName: 'BS. Nguyễn Văn An', userRole: 'Bác sĩ', patientId: 'BN-0012', patientName: 'Cao Văn Đức', patientMRN: 'MRN-0012', dataType: 'medical_record', action: 'write', justification: 'treating_physician', ipAddress: '192.168.1.33', isAbnormal: false },
  { id: 'phi-004', timestamp: '2026-03-18T10:15:00Z', userId: 'USR-0055', userName: 'ĐD. Trần Thị Hương', userRole: 'Điều dưỡng', patientId: 'BN-0012', patientName: 'Cao Văn Đức', patientMRN: 'MRN-0012', dataType: 'vital_signs', action: 'write', justification: 'nursing_care', ipAddress: '192.168.1.40', isAbnormal: false },
  { id: 'phi-005', timestamp: '2026-03-18T10:00:00Z', userId: 'USR-0085', userName: 'KTV. Hoàng Văn Nam', userRole: 'KTV Xét nghiệm', patientId: 'BN-0045', patientName: 'Phạm Thị Loan', patientMRN: 'MRN-0045', dataType: 'lab_result', action: 'write', justification: 'lab_order', ipAddress: '192.168.2.101', isAbnormal: false },
  { id: 'phi-006', timestamp: '2026-03-18T09:50:00Z', userId: 'USR-0072', userName: 'DS. Nguyễn Hữu Tâm', userRole: 'Dược sĩ', patientId: 'BN-0012', patientName: 'Cao Văn Đức', patientMRN: 'MRN-0012', dataType: 'prescription', action: 'read', justification: 'pharmacy_dispensing', ipAddress: '192.168.1.60', isAbnormal: false },
  { id: 'phi-007', timestamp: '2026-03-18T09:45:00Z', userId: 'USR-0042', userName: 'BS. Nguyễn Văn An', userRole: 'Bác sĩ', patientId: 'BN-0045', patientName: 'Phạm Thị Loan', patientMRN: 'MRN-0045', dataType: 'imaging', action: 'read', justification: 'treating_physician', ipAddress: '192.168.1.33', isAbnormal: false },
  { id: 'phi-008', timestamp: '2026-03-18T09:30:00Z', userId: 'USR-0110', userName: 'NV. Lê Thị Thu', userRole: 'Kế toán', patientId: 'BN-0033', patientName: 'Hoàng Minh Đức', patientMRN: 'MRN-0033', dataType: 'billing_info', action: 'read', justification: 'billing', ipAddress: '192.168.3.15', isAbnormal: false },
  { id: 'phi-009', timestamp: '2026-03-18T09:15:00Z', userId: 'USR-0042', userName: 'BS. Nguyễn Văn An', userRole: 'Bác sĩ', patientId: 'BN-0078', patientName: 'Vũ Đức Trung', patientMRN: 'MRN-0078', dataType: 'diagnosis', action: 'write', justification: 'treating_physician', ipAddress: '192.168.1.33', isAbnormal: false },
  { id: 'phi-010', timestamp: '2026-03-18T09:00:00Z', userId: 'USR-0145', userName: 'Vũ Đình Khoa', userRole: 'IT Admin', patientId: 'BN-0001', patientName: 'Nguyễn Văn Minh', patientMRN: 'MRN-0001', dataType: 'personal_info', action: 'export', justification: 'none', ipAddress: '192.168.3.22', isAbnormal: true, abnormalReason: 'IT Admin xuất dữ liệu PHI không có lý do' },
  { id: 'phi-011', timestamp: '2026-03-18T08:45:00Z', userId: 'USR-0021', userName: 'BS. Trần Thị Mai', userRole: 'Bác sĩ', patientId: 'BN-0055', patientName: 'Đặng Quốc Việt', patientMRN: 'MRN-0055', dataType: 'medical_record', action: 'read', justification: 'treating_physician', ipAddress: '192.168.1.35', isAbnormal: false },
  { id: 'phi-012', timestamp: '2026-03-18T08:30:00Z', userId: 'USR-0092', userName: 'ĐD. Nguyễn Thị Bích', userRole: 'Điều dưỡng', patientId: 'BN-0055', patientName: 'Đặng Quốc Việt', patientMRN: 'MRN-0055', dataType: 'vital_signs', action: 'write', justification: 'nursing_care', ipAddress: '192.168.1.44', isAbnormal: false },
  { id: 'phi-013', timestamp: '2026-03-18T08:15:00Z', userId: 'USR-0085', userName: 'KTV. Hoàng Văn Nam', userRole: 'KTV Xét nghiệm', patientId: 'BN-0022', patientName: 'Trịnh Thị Nga', patientMRN: 'MRN-0022', dataType: 'lab_result', action: 'write', justification: 'lab_order', ipAddress: '192.168.2.101', isAbnormal: false },
  { id: 'phi-014', timestamp: '2026-03-18T08:00:00Z', userId: 'USR-0042', userName: 'BS. Nguyễn Văn An', userRole: 'Bác sĩ', patientId: 'BN-0088', patientName: 'Lý Văn Hoàng', patientMRN: 'MRN-0088', dataType: 'allergy', action: 'read', justification: 'treating_physician', ipAddress: '192.168.1.33', isAbnormal: false },
  { id: 'phi-015', timestamp: '2026-03-18T07:45:00Z', userId: 'USR-0063', userName: 'BS. Phạm Văn Hải', userRole: 'Bác sĩ CĐHA', patientId: 'BN-0008', patientName: 'Bùi Thị Ngọc', patientMRN: 'MRN-0008', dataType: 'imaging', action: 'write', justification: 'treating_physician', ipAddress: '192.168.2.50', isAbnormal: false },
  { id: 'phi-016', timestamp: '2026-03-17T23:45:00Z', userId: 'USR-0015', userName: 'BS. Lê Quốc Tuấn', userRole: 'Bác sĩ', patientId: 'BN-0203', patientName: 'Nguyễn Thị Kim', patientMRN: 'MRN-0203', dataType: 'medical_record', action: 'read', justification: 'emergency', ipAddress: '192.168.1.77', isAbnormal: true, abnormalReason: 'Truy cập ngoài giờ - 23:45' },
  { id: 'phi-017', timestamp: '2026-03-17T22:00:00Z', userId: 'USR-0055', userName: 'ĐD. Trần Thị Hương', userRole: 'Điều dưỡng', patientId: 'BN-0112', patientName: 'Nguyễn Thị Hà', patientMRN: 'MRN-0112', dataType: 'vital_signs', action: 'write', justification: 'nursing_care', ipAddress: '192.168.1.40', isAbnormal: false },
  { id: 'phi-018', timestamp: '2026-03-17T20:30:00Z', userId: 'USR-0042', userName: 'BS. Nguyễn Văn An', userRole: 'Bác sĩ', patientId: 'BN-0145', patientName: 'Trần Quốc Khánh', patientMRN: 'MRN-0145', dataType: 'prescription', action: 'write', justification: 'treating_physician', ipAddress: '192.168.1.33', isAbnormal: false },
  { id: 'phi-019', timestamp: '2026-03-17T18:15:00Z', userId: 'USR-0072', userName: 'DS. Nguyễn Hữu Tâm', userRole: 'Dược sĩ', patientId: 'BN-0145', patientName: 'Trần Quốc Khánh', patientMRN: 'MRN-0145', dataType: 'prescription', action: 'read', justification: 'pharmacy_dispensing', ipAddress: '192.168.1.60', isAbnormal: false },
  { id: 'phi-020', timestamp: '2026-03-17T17:00:00Z', userId: 'USR-0021', userName: 'BS. Trần Thị Mai', userRole: 'Bác sĩ', patientId: 'BN-0167', patientName: 'Lê Thị Thanh', patientMRN: 'MRN-0167', dataType: 'medical_record', action: 'write', justification: 'treating_physician', ipAddress: '192.168.1.35', isAbnormal: false },
  { id: 'phi-021', timestamp: '2026-03-17T16:30:00Z', userId: 'USR-0130', userName: 'NV. Đặng Thị Hương', userRole: 'Lễ tân', patientId: 'BN-0188', patientName: 'Phạm Văn Đông', patientMRN: 'MRN-0188', dataType: 'personal_info', action: 'read', justification: 'administrative', ipAddress: '192.168.1.10', isAbnormal: false },
  { id: 'phi-022', timestamp: '2026-03-17T15:45:00Z', userId: 'USR-0085', userName: 'KTV. Hoàng Văn Nam', userRole: 'KTV Xét nghiệm', patientId: 'BN-0190', patientName: 'Cao Thị Phượng', patientMRN: 'MRN-0190', dataType: 'lab_result', action: 'write', justification: 'lab_order', ipAddress: '192.168.2.101', isAbnormal: false },
  { id: 'phi-023', timestamp: '2026-03-17T14:00:00Z', userId: 'USR-0100', userName: 'BS. Nguyễn Quốc Đạt', userRole: 'Bác sĩ', patientId: 'BN-0010', patientName: 'Lý Văn Hào', patientMRN: 'MRN-0010', dataType: 'medical_record', action: 'write', justification: 'treating_physician', ipAddress: '192.168.1.45', isAbnormal: false },
  { id: 'phi-024', timestamp: '2026-03-17T13:00:00Z', userId: 'USR-0042', userName: 'BS. Nguyễn Văn An', userRole: 'Bác sĩ', patientId: 'BN-0200', patientName: 'Huỳnh Văn Tài', patientMRN: 'MRN-0200', dataType: 'diagnosis', action: 'write', justification: 'treating_physician', ipAddress: '192.168.1.33', isAbnormal: false },
  { id: 'phi-025', timestamp: '2026-03-17T11:30:00Z', userId: 'USR-0150', userName: 'Admin. Trần Minh Đức', userRole: 'IT Admin', patientId: 'BN-0050', patientName: 'Đỗ Thanh Long', patientMRN: 'MRN-0050', dataType: 'personal_info', action: 'read', justification: 'administrative', ipAddress: '192.168.3.10', isAbnormal: false },
  { id: 'phi-026', timestamp: '2026-03-17T10:00:00Z', userId: 'USR-0092', userName: 'ĐD. Nguyễn Thị Bích', userRole: 'Điều dưỡng', patientId: 'BN-0077', patientName: 'Lê Văn Tùng', patientMRN: 'MRN-0077', dataType: 'vital_signs', action: 'write', justification: 'nursing_care', ipAddress: '192.168.1.44', isAbnormal: false },
  { id: 'phi-027', timestamp: '2026-03-17T09:00:00Z', userId: 'USR-0063', userName: 'BS. Phạm Văn Hải', userRole: 'Bác sĩ CĐHA', patientId: 'BN-0033', patientName: 'Hoàng Minh Đức', patientMRN: 'MRN-0033', dataType: 'imaging', action: 'read', justification: 'treating_physician', ipAddress: '192.168.2.50', isAbnormal: false },
  { id: 'phi-028', timestamp: '2026-03-17T08:00:00Z', userId: 'USR-0042', userName: 'BS. Nguyễn Văn An', userRole: 'Bác sĩ', patientId: 'BN-0155', patientName: 'Trần Thị Hoa', patientMRN: 'MRN-0155', dataType: 'medical_record', action: 'read', justification: 'quality_review', ipAddress: '192.168.1.33', isAbnormal: false },
  { id: 'phi-029', timestamp: '2026-03-17T02:30:00Z', userId: 'USR-0085', userName: 'KTV. Hoàng Văn Nam', userRole: 'KTV Xét nghiệm', patientId: 'BN-0060', patientName: 'Mai Quang Huy', patientMRN: 'MRN-0060', dataType: 'lab_result', action: 'read', justification: 'none', ipAddress: '192.168.2.101', isAbnormal: true, abnormalReason: 'Truy cập lúc 02:30 sáng, không có lịch trực' },
  { id: 'phi-030', timestamp: '2026-03-16T23:00:00Z', userId: 'USR-0021', userName: 'BS. Trần Thị Mai', userRole: 'Bác sĩ', patientId: 'BN-0170', patientName: 'Ngô Thị Hạnh', patientMRN: 'MRN-0170', dataType: 'medical_record', action: 'read', justification: 'emergency', ipAddress: '192.168.1.35', isAbnormal: false },
  { id: 'phi-031', timestamp: '2026-03-16T16:00:00Z', userId: 'USR-0110', userName: 'NV. Lê Thị Thu', userRole: 'Kế toán', patientId: 'BN-0090', patientName: 'Phan Thị Ngọc', patientMRN: 'MRN-0090', dataType: 'billing_info', action: 'read', justification: 'billing', ipAddress: '192.168.3.15', isAbnormal: false },
  { id: 'phi-032', timestamp: '2026-03-16T14:00:00Z', userId: 'USR-0055', userName: 'ĐD. Trần Thị Hương', userRole: 'Điều dưỡng', patientId: 'BN-0130', patientName: 'Bùi Văn Thành', patientMRN: 'MRN-0130', dataType: 'vital_signs', action: 'write', justification: 'nursing_care', ipAddress: '192.168.1.40', isAbnormal: false },
];

// ============================================================
// Encryption Status
// ============================================================

export const mockEncryptionStatuses: EncryptionStatus[] = [
  { id: 'enc-001', system: 'Patient Database', algorithm: 'AES-256', keyStatus: 'active', lastRotated: '2026-03-11T00:00:00Z', nextRotation: '2026-04-10T00:00:00Z', keyLength: 256, description: 'Mã hoá cột PHI trong database bệnh nhân' },
  { id: 'enc-002', system: 'Backup Storage', algorithm: 'AES-256', keyStatus: 'active', lastRotated: '2026-03-05T00:00:00Z', nextRotation: '2026-04-04T00:00:00Z', keyLength: 256, description: 'Mã hoá backup files tại rest' },
  { id: 'enc-003', system: 'API Gateway (TLS)', algorithm: 'RSA-4096', keyStatus: 'active', lastRotated: '2026-01-15T00:00:00Z', nextRotation: '2026-07-15T00:00:00Z', keyLength: 4096, description: 'TLS 1.3 cho toàn bộ API communication' },
  { id: 'enc-004', system: 'Inter-service gRPC', algorithm: 'RSA-2048', keyStatus: 'rotating', lastRotated: '2026-03-18T02:00:00Z', nextRotation: '2026-06-18T02:00:00Z', keyLength: 2048, description: 'mTLS cho gRPC giữa các microservices' },
  { id: 'enc-005', system: 'Redis Cache', algorithm: 'AES-256', keyStatus: 'active', lastRotated: '2026-03-01T00:00:00Z', nextRotation: '2026-03-31T00:00:00Z', keyLength: 256, description: 'Mã hoá dữ liệu PHI trong Redis cache' },
  { id: 'enc-006', system: 'Elasticsearch Index', algorithm: 'AES-256', keyStatus: 'active', lastRotated: '2026-02-15T00:00:00Z', nextRotation: '2026-05-15T00:00:00Z', keyLength: 256, description: 'Mã hoá index chứa audit log' },
];

// ============================================================
// Active Sessions
// ============================================================

export const mockSessions: SessionInfo[] = [
  { id: 'ses-001', userId: 'USR-0042', userName: 'BS. Nguyễn Văn An', userRole: 'Bác sĩ', status: 'active', ipAddress: '192.168.1.33', device: 'Windows 11', browser: 'Chrome 122', loginAt: '2026-03-18T07:30:00Z', lastActivityAt: '2026-03-18T10:45:00Z', expiresAt: '2026-03-18T15:30:00Z', location: 'Phòng khám 3' },
  { id: 'ses-002', userId: 'USR-0021', userName: 'BS. Trần Thị Mai', userRole: 'Bác sĩ', status: 'active', ipAddress: '192.168.1.35', device: 'macOS 14', browser: 'Safari 17', loginAt: '2026-03-18T08:00:00Z', lastActivityAt: '2026-03-18T10:30:00Z', expiresAt: '2026-03-18T16:00:00Z', location: 'Phòng khám 5' },
  { id: 'ses-003', userId: 'USR-0055', userName: 'ĐD. Trần Thị Hương', userRole: 'Điều dưỡng', status: 'active', ipAddress: '192.168.1.40', device: 'Windows 10', browser: 'Edge 122', loginAt: '2026-03-18T06:45:00Z', lastActivityAt: '2026-03-18T10:40:00Z', expiresAt: '2026-03-18T14:45:00Z', location: 'Khoa Nội' },
  { id: 'ses-004', userId: 'USR-0072', userName: 'DS. Nguyễn Hữu Tâm', userRole: 'Dược sĩ', status: 'idle', ipAddress: '192.168.1.60', device: 'Windows 11', browser: 'Chrome 122', loginAt: '2026-03-18T07:00:00Z', lastActivityAt: '2026-03-18T09:50:00Z', expiresAt: '2026-03-18T15:00:00Z', location: 'Phòng Dược' },
  { id: 'ses-005', userId: 'USR-0085', userName: 'KTV. Hoàng Văn Nam', userRole: 'KTV Xét nghiệm', status: 'active', ipAddress: '192.168.2.101', device: 'Windows 10', browser: 'Firefox 123', loginAt: '2026-03-18T07:15:00Z', lastActivityAt: '2026-03-18T10:00:00Z', expiresAt: '2026-03-18T15:15:00Z', location: 'Phòng XN' },
  { id: 'ses-006', userId: 'USR-0150', userName: 'Admin. Trần Minh Đức', userRole: 'IT Admin', status: 'active', ipAddress: '192.168.3.10', device: 'Ubuntu 22.04', browser: 'Chrome 122', loginAt: '2026-03-18T08:30:00Z', lastActivityAt: '2026-03-18T10:50:00Z', expiresAt: '2026-03-18T16:30:00Z', location: 'Phòng IT' },
  { id: 'ses-007', userId: 'USR-0110', userName: 'NV. Lê Thị Thu', userRole: 'Kế toán', status: 'idle', ipAddress: '192.168.3.15', device: 'Windows 11', browser: 'Chrome 122', loginAt: '2026-03-18T08:00:00Z', lastActivityAt: '2026-03-18T09:30:00Z', expiresAt: '2026-03-18T16:00:00Z', location: 'Phòng Tài chính' },
  { id: 'ses-008', userId: 'USR-0063', userName: 'BS. Phạm Văn Hải', userRole: 'Bác sĩ CĐHA', status: 'active', ipAddress: '192.168.2.50', device: 'macOS 14', browser: 'Chrome 122', loginAt: '2026-03-18T07:45:00Z', lastActivityAt: '2026-03-18T10:15:00Z', expiresAt: '2026-03-18T15:45:00Z', location: 'Phòng CĐHA' },
];

// ============================================================
// Compliance Checklist
// ============================================================

export const mockComplianceChecklist: ComplianceChecklistItem[] = [
  // ND 13/2023
  { id: 'chk-001', regulation: 'NĐ 13/2023/NĐ-CP', category: 'Bảo vệ dữ liệu cá nhân', requirement: 'Mã hoá dữ liệu PHI tại rest (AES-256)', status: 'compliant', weight: 10, lastChecked: '2026-03-18T03:00:00Z' },
  { id: 'chk-002', regulation: 'NĐ 13/2023/NĐ-CP', category: 'Bảo vệ dữ liệu cá nhân', requirement: 'Mã hoá dữ liệu PHI trong transit (TLS 1.3+)', status: 'compliant', weight: 10, lastChecked: '2026-03-18T03:00:00Z' },
  { id: 'chk-003', regulation: 'NĐ 13/2023/NĐ-CP', category: 'Thông báo vi phạm', requirement: 'Thông báo vi phạm dữ liệu trong 72 giờ', status: 'compliant', weight: 10, lastChecked: '2026-03-18T03:00:00Z' },
  { id: 'chk-004', regulation: 'NĐ 13/2023/NĐ-CP', category: 'Đồng thuận', requirement: 'Thu thập đồng thuận trước khi xử lý DLCN', status: 'warning', weight: 8, lastChecked: '2026-03-18T03:00:00Z', notes: 'Còn 2% bệnh nhân chưa ký đồng thuận' },
  { id: 'chk-005', regulation: 'NĐ 13/2023/NĐ-CP', category: 'Quyền chủ thể', requirement: 'Hỗ trợ quyền truy cập/xoá dữ liệu của bệnh nhân (DSAR)', status: 'compliant', weight: 7, lastChecked: '2026-03-17T10:00:00Z' },
  { id: 'chk-006', regulation: 'NĐ 13/2023/NĐ-CP', category: 'DPIA', requirement: 'Thực hiện DPIA cho mọi tính năng xử lý PHI', status: 'compliant', weight: 8, lastChecked: '2026-03-15T09:00:00Z' },
  { id: 'chk-007', regulation: 'NĐ 13/2023/NĐ-CP', category: 'Lưu trữ nội địa', requirement: 'Dữ liệu BN lưu trữ trên server tại Việt Nam', status: 'compliant', weight: 10, lastChecked: '2026-03-18T03:00:00Z' },

  // TT 46/2018
  { id: 'chk-008', regulation: 'TT 46/2018/TT-BYT', category: 'Bệnh án điện tử', requirement: 'Lưu trữ bệnh án tối thiểu 10 năm', status: 'compliant', weight: 9, lastChecked: '2026-03-18T03:00:00Z' },
  { id: 'chk-009', regulation: 'TT 46/2018/TT-BYT', category: 'Chữ ký số', requirement: 'Chữ ký số cho bệnh án điện tử (TT 46/2018)', status: 'warning', weight: 9, lastChecked: '2026-03-17T10:00:00Z', notes: 'Đang triển khai cho 3 khoa còn lại' },
  { id: 'chk-010', regulation: 'TT 46/2018/TT-BYT', category: 'Kiểm toán', requirement: 'Audit trail bất biến (hash chain)', status: 'compliant', weight: 10, lastChecked: '2026-03-18T03:00:00Z' },
  { id: 'chk-011', regulation: 'TT 46/2018/TT-BYT', category: 'Sao lưu', requirement: 'Sao lưu dữ liệu định kỳ hàng ngày', status: 'compliant', weight: 8, lastChecked: '2026-03-18T03:00:00Z' },

  // Bao mat chung
  { id: 'chk-012', regulation: 'Chính sách nội bộ', category: 'Kiểm soát truy cập', requirement: 'Thực thi RBAC trên mọi endpoint', status: 'compliant', weight: 10, lastChecked: '2026-03-18T03:00:00Z' },
  { id: 'chk-013', regulation: 'Chính sách nội bộ', category: 'Xác thực', requirement: 'MFA bắt buộc cho >= 95% người dùng', status: 'warning', weight: 8, lastChecked: '2026-03-18T03:00:00Z', notes: 'Hiện tại 94%, còn 12 user chưa bật MFA' },
  { id: 'chk-014', regulation: 'Chính sách nội bộ', category: 'Mật khẩu', requirement: 'Chính sách mật khẩu mạnh (12+ ký tự, phức tạp)', status: 'compliant', weight: 7, lastChecked: '2026-03-18T03:00:00Z' },
  { id: 'chk-015', regulation: 'Chính sách nội bộ', category: 'Phiên đăng nhập', requirement: 'Idle timeout 15 phút, max session 8 giờ', status: 'compliant', weight: 7, lastChecked: '2026-03-18T03:00:00Z' },
];

// ============================================================
// Compliance Categories (for reports)
// ============================================================

export const mockComplianceCategories: ComplianceCategory[] = [
  {
    id: 'cat-001',
    name: 'Bảo vệ dữ liệu cá nhân (NĐ 13/2023)',
    regulation: 'NĐ 13/2023/NĐ-CP',
    score: 91,
    totalItems: 7,
    compliantItems: 6,
    items: mockComplianceChecklist.filter(c => c.regulation === 'NĐ 13/2023/NĐ-CP'),
  },
  {
    id: 'cat-002',
    name: 'Bệnh án điện tử (TT 46/2018)',
    regulation: 'TT 46/2018/TT-BYT',
    score: 84,
    totalItems: 4,
    compliantItems: 3,
    items: mockComplianceChecklist.filter(c => c.regulation === 'TT 46/2018/TT-BYT'),
  },
  {
    id: 'cat-003',
    name: 'Chính sách bảo mật nội bộ',
    regulation: 'Chính sách nội bộ',
    score: 88,
    totalItems: 4,
    compliantItems: 3,
    items: mockComplianceChecklist.filter(c => c.regulation === 'Chính sách nội bộ'),
  },
];
