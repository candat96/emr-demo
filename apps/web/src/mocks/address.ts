// ============================================================
// Mock Data: Administrative Divisions (Don vi hanh chinh)
// 5 tinh/TP, moi tinh 3-5 quan, moi quan 3-5 phuong
// ============================================================

import type { Province, District, Ward } from '@/types/patient';

export const mockProvinces: Province[] = [
  { code: '01', name: 'Ha Noi' },
  { code: '79', name: 'TP. Ho Chi Minh' },
  { code: '48', name: 'Da Nang' },
  { code: '31', name: 'Hai Phong' },
  { code: '92', name: 'Can Tho' },
];

export const mockDistricts: District[] = [
  // Ha Noi
  { code: '001', name: 'Ba Dinh', provinceCode: '01' },
  { code: '002', name: 'Hoan Kiem', provinceCode: '01' },
  { code: '003', name: 'Tay Ho', provinceCode: '01' },
  { code: '004', name: 'Long Bien', provinceCode: '01' },
  { code: '005', name: 'Cau Giay', provinceCode: '01' },
  // TP.HCM
  { code: '760', name: 'Quan 1', provinceCode: '79' },
  { code: '761', name: 'Quan 3', provinceCode: '79' },
  { code: '762', name: 'Quan 7', provinceCode: '79' },
  { code: '763', name: 'Binh Thanh', provinceCode: '79' },
  { code: '764', name: 'Thu Duc', provinceCode: '79' },
  // Da Nang
  { code: '490', name: 'Hai Chau', provinceCode: '48' },
  { code: '491', name: 'Thanh Khe', provinceCode: '48' },
  { code: '492', name: 'Son Tra', provinceCode: '48' },
  // Hai Phong
  { code: '303', name: 'Hong Bang', provinceCode: '31' },
  { code: '304', name: 'Ngo Quyen', provinceCode: '31' },
  { code: '305', name: 'Le Chan', provinceCode: '31' },
  // Can Tho
  { code: '916', name: 'Ninh Kieu', provinceCode: '92' },
  { code: '917', name: 'Binh Thuy', provinceCode: '92' },
  { code: '918', name: 'Cai Rang', provinceCode: '92' },
];

export const mockWards: Ward[] = [
  // Ba Dinh, Ha Noi
  { code: '00001', name: 'Phuc Xa', districtCode: '001' },
  { code: '00002', name: 'Truc Bach', districtCode: '001' },
  { code: '00003', name: 'Vinh Phuc', districtCode: '001' },
  { code: '00004', name: 'Cong Vi', districtCode: '001' },
  // Hoan Kiem, Ha Noi
  { code: '00010', name: 'Phuc Tan', districtCode: '002' },
  { code: '00011', name: 'Dong Xuan', districtCode: '002' },
  { code: '00012', name: 'Hang Ma', districtCode: '002' },
  { code: '00013', name: 'Hang Buom', districtCode: '002' },
  // Tay Ho, Ha Noi
  { code: '00020', name: 'Phu Thuong', districtCode: '003' },
  { code: '00021', name: 'Nhat Tan', districtCode: '003' },
  { code: '00022', name: 'Tu Lien', districtCode: '003' },
  // Long Bien, Ha Noi
  { code: '00030', name: 'Thuong Thanh', districtCode: '004' },
  { code: '00031', name: 'Ngoc Thuy', districtCode: '004' },
  { code: '00032', name: 'Giang Bien', districtCode: '004' },
  // Cau Giay, Ha Noi
  { code: '00040', name: 'Nghia Do', districtCode: '005' },
  { code: '00041', name: 'Nghia Tan', districtCode: '005' },
  { code: '00042', name: 'Mai Dich', districtCode: '005' },
  { code: '00043', name: 'Dich Vong', districtCode: '005' },
  // Quan 1, TP.HCM
  { code: '26734', name: 'Ben Nghe', districtCode: '760' },
  { code: '26735', name: 'Ben Thanh', districtCode: '760' },
  { code: '26736', name: 'Da Kao', districtCode: '760' },
  { code: '26737', name: 'Nguyen Thai Binh', districtCode: '760' },
  // Quan 3, TP.HCM
  { code: '26740', name: 'Phuong 1', districtCode: '761' },
  { code: '26741', name: 'Phuong 2', districtCode: '761' },
  { code: '26742', name: 'Phuong 3', districtCode: '761' },
  // Quan 7, TP.HCM
  { code: '26750', name: 'Tan Phong', districtCode: '762' },
  { code: '26751', name: 'Tan Phu', districtCode: '762' },
  { code: '26752', name: 'Phu My', districtCode: '762' },
  // Binh Thanh, TP.HCM
  { code: '26760', name: 'Phuong 1', districtCode: '763' },
  { code: '26761', name: 'Phuong 2', districtCode: '763' },
  { code: '26762', name: 'Phuong 3', districtCode: '763' },
  // Thu Duc, TP.HCM
  { code: '26770', name: 'Linh Trung', districtCode: '764' },
  { code: '26771', name: 'Linh Xuan', districtCode: '764' },
  { code: '26772', name: 'Hiep Binh Chanh', districtCode: '764' },
  // Hai Chau, Da Nang
  { code: '20194', name: 'Hai Chau 1', districtCode: '490' },
  { code: '20195', name: 'Hai Chau 2', districtCode: '490' },
  { code: '20196', name: 'Thach Thang', districtCode: '490' },
  // Thanh Khe, Da Nang
  { code: '20200', name: 'Tan Chinh', districtCode: '491' },
  { code: '20201', name: 'Thac Gian', districtCode: '491' },
  { code: '20202', name: 'An Khe', districtCode: '491' },
  // Son Tra, Da Nang
  { code: '20210', name: 'Tho Quang', districtCode: '492' },
  { code: '20211', name: 'An Hai Bac', districtCode: '492' },
  { code: '20212', name: 'Phuoc My', districtCode: '492' },
  // Hong Bang, Hai Phong
  { code: '11320', name: 'Hoang Van Thu', districtCode: '303' },
  { code: '11321', name: 'Phan Boi Chau', districtCode: '303' },
  { code: '11322', name: 'Quang Trung', districtCode: '303' },
  // Ngo Quyen, Hai Phong
  { code: '11330', name: 'May To', districtCode: '304' },
  { code: '11331', name: 'Cau Dat', districtCode: '304' },
  { code: '11332', name: 'Lach Tray', districtCode: '304' },
  // Le Chan, Hai Phong
  { code: '11340', name: 'An Bien', districtCode: '305' },
  { code: '11341', name: 'An Duong', districtCode: '305' },
  { code: '11342', name: 'Tran Nguyen Han', districtCode: '305' },
  // Ninh Kieu, Can Tho
  { code: '31117', name: 'Cai Khe', districtCode: '916' },
  { code: '31118', name: 'An Hoa', districtCode: '916' },
  { code: '31119', name: 'Tan An', districtCode: '916' },
  // Binh Thuy, Can Tho
  { code: '31130', name: 'Binh Thuy', districtCode: '917' },
  { code: '31131', name: 'Tra An', districtCode: '917' },
  { code: '31132', name: 'Tra Noc', districtCode: '917' },
  // Cai Rang, Can Tho
  { code: '31140', name: 'Le Binh', districtCode: '918' },
  { code: '31141', name: 'Hung Phu', districtCode: '918' },
  { code: '31142', name: 'Hung Thanh', districtCode: '918' },
];

/**
 * Get districts by province code
 */
export function getDistrictsByProvince(provinceCode: string): District[] {
  return mockDistricts.filter((d) => d.provinceCode === provinceCode);
}

/**
 * Get wards by district code
 */
export function getWardsByDistrict(districtCode: string): Ward[] {
  return mockWards.filter((w) => w.districtCode === districtCode);
}

/**
 * Vietnamese ethnicities (54 dan toc)
 */
export const ethnicities: string[] = [
  'Kinh',
  'Tay',
  'Thai',
  'Muong',
  'Khmer',
  'Hoa',
  'Nung',
  'H\'Mong',
  'Dao',
  'Gia Rai',
  'E De',
  'Ba Na',
  'Xo Dang',
  'San Chay',
  'Co Ho',
  'Cham',
  'San Diu',
  'Hre',
  'Ra Glai',
  'Mnong',
  'Tho',
  'Stieng',
  'Kho Mu',
  'Bru Van Kieu',
  'Co Tu',
  'Giay',
  'Ta Oi',
  'Ma',
  'Co',
  'Cho Ro',
  'Xinh Mun',
  'Ha Nhi',
  'Chu Ru',
  'Lao',
  'Khang',
  'La Chi',
  'Phu La',
  'La Hu',
  'Lu',
  'La Ha',
  'Pa Then',
  'Chut',
  'Lo Lo',
  'Mang',
  'Co Lao',
  'Bo Y',
  'Cong',
  'Ngai',
  'Si La',
  'Pu Peo',
  'Ro Mam',
  'Brau',
  'O Du',
  'Dan toc khac',
];

/**
 * Occupations
 */
export const occupations: string[] = [
  'Bac si',
  'Dieu duong',
  'Duoc si',
  'Giao vien',
  'Ky su',
  'Cong nhan',
  'Nong dan',
  'Kinh doanh',
  'Nhan vien van phong',
  'Lam tu do',
  'Sinh vien',
  'Hoc sinh',
  'Nghi huu',
  'Noi tro',
  'Tai xe',
  'Tho',
  'Bao ve',
  'Nhan vien y te',
  'Luat su',
  'Ke toan',
  'Khac',
];
