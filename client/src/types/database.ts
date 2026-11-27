// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/types/database.ts
// Mô tả: Định nghĩa Schema 16 bảng CSDL chuẩn 1NF–3NF (Chương 5) & Kiểu dữ liệu BM-01..BM-07
// =============================================================================

export type HeDaoTao = 'TIENG_ANH_2KN' | 'TIN_HOC_VP';
export type LoaiPhanHe = 'GIAI_DOAN' | 'LO_TRINH_CHUAN';
export type KyNangTrongTam =
  | 'Listening'
  | 'Reading'
  | 'Listening & Reading'
  | 'Word'
  | 'Excel'
  | 'PowerPoint'
  | 'Word & Excel & PowerPoint';
export type LoaiPhong = 'PHONG_LT' | 'PHONG_MAY';
export type CacThuHoc = '2-4-6' | '3-5-7';
export type VaiTroNguoiDung = 'GIAO_VU' | 'GIANG_VIEN' | 'HOC_VIEN' | 'QUAN_TRI';
export type ChuyenMonGV = 'TIENG_ANH' | 'TIN_HOC';
export type TrangThaiLopHoc = 'Đang tuyển sinh' | 'Đang học' | 'Đã kết thúc' | 'Đã hủy';
export type TrangThaiGhiDanh = 'Đang học' | 'Hoàn thành' | 'Bảo lưu' | 'Đã hủy';
export type TrangThaiTuVan = 'Chờ liên lạc' | 'Đã liên lạc';
export type KenhLienLac = 'Zalo' | 'Facebook' | 'SĐT' | 'Email';
export type LoaiFileTaiLieu = '.mp3' | '.wav' | '.pdf' | '.docx' | '.xlsx' | '.pptx' | '.zip';
export type TrangThaiNopLuuTru = 'Đúng hạn' | 'Trễ hạn';
export type TrangThaiNopHienThi = 'Đúng hạn' | 'Trễ hạn' | 'Quá hạn' | 'Chưa nộp (Còn hạn)';

// 1. Bảng KHOAHOC (Danh mục đúng 02 Khóa học - Bảng 5-2)
export interface KhoaHoc {
  makhoahoc: string; // 'KH-ENG' | 'KH-THCB'
  tenkhoahoc: string;
  hedaotao: HeDaoTao;
  mota: string;
  trangthai: 'Đang mở' | 'Tạm ngưng';
}

// 2. Bảng GIAIDOAN_LOTRINH (Giai đoạn / Lộ trình trong Khóa học - Bảng 5-3)
export interface GiaiDoanLoTrinh {
  magiaidoan: string; // 'GD-ENG-450' | 'GD-ENG-650' | 'LT-THCB'
  makhoahoc: string; // FK -> KHOAHOC.makhoahoc
  tenlotrinh: string;
  loai_phanhe: LoaiPhanHe; // 'GIAI_DOAN' cho TOEIC, 'LO_TRINH_CHUAN' cho Tin học
  thutu: number; // 1, 2
  mucdiem_muctieu: string | null; // 'TOEIC 450+', 'TOEIC 650+', null
  sobuoi: number; // 24, 30, 18
  trangthai: 'Đang áp dụng' | 'Tạm ngưng';
}

// 3. Bảng KHUNG_BAIHOC (Khung Bài học chuẩn theo Giai đoạn / Lộ trình - Bảng 5-4)
export interface KhungBaiHoc {
  makhung: string; // 'KBH-ENG450-01'...
  magiaidoan: string; // FK -> GIAIDOAN_LOTRINH.magiaidoan
  buoithu: number; // 1..N
  tenbaihoc: string;
  kynang_trongtam: KyNangTrongTam;
  tomtat_noidung: string;
}

// 4. Bảng BAIHOC_LOP (Bài học thực tế theo từng buổi của Lớp - Bảng 5-5)
export interface BaiHocLop {
  mabaihoc: string; // 'BHL-ENG01-01'...
  malop: string; // FK -> LOPHOC.malop
  makhung: string | null; // FK -> KHUNG_BAIHOC.makhung
  buoithu: number; // 1..N
  ngayhoc_dukien: string; // YYYY-MM-DD
  ngayhoc_thucte: string | null; // YYYY-MM-DD
  tenbaihoc: string;
  kynang_trongtam: KyNangTrongTam;
  tomtat_noidung: string;
}

// 5. Bảng TAILIEU_BAIHOC (Kho Tài liệu đính kèm 1-N chuẩn 1NF theo Exclusive Arc - Bảng 5-6)
// Ràng buộc Exclusive Arc: (makhung !== null && mabaihoc === null) XOR (makhung === null && mabaihoc !== null)
export interface TaiLieuBaiHoc {
  matailieu: string; // 'TL-KHUNG-01' | 'TL-LOP-01'...
  makhung: string | null; // FK -> KHUNG_BAIHOC.makhung
  mabaihoc: string | null; // FK -> BAIHOC_LOP.mabaihoc
  ten_file: string;
  loai_file: LoaiFileTaiLieu;
  duongdan_file: string;
  ngaytao: string; // YYYY-MM-DD HH:mm:ss
}

// 6. Bảng PHONGHOC (Danh mục Phòng học cố định - Bảng 5-7)
export interface PhongHoc {
  maphong: string; // 'P101', 'P102', 'PM201', 'PM202'
  tenphong: string;
  loaiphong: LoaiPhong; // 'PHONG_LT' | 'PHONG_MAY'
  succhua: number; // 25
  trangthai: 'Hoạt động' | 'Bảo trì';
}

// 7. Bảng CAHOC (Danh mục Ca học cố định - Bảng 5-8)
export interface CaHoc {
  macahoc: string; // 'CA-246-TOI', 'CA-357-TOI', 'CA-246-SANG'...
  tencahoc: string;
  cacthu: CacThuHoc; // '2-4-6' | '3-5-7'
  khunggio: string; // '08:00–10:00', '14:00–16:00', '18:00–20:00'
  sobuoi_tuan: number; // 3
}

// 8. Bảng NGUOIDUNG (Tài khoản đăng nhập & Phân quyền 04 vai trò - Bảng 5-9)
export interface NguoiDung {
  mand: string; // 'ND-ADMIN', 'ND-GVU01', 'ND-GV001', 'ND-HV001'...
  tendangnhap: string;
  matkhau_hash: string;
  vaitro: VaiTroNguoiDung;
  trangthai: 'Hoạt động' | 'Đã khóa';
}

// 9. Bảng GIANGVIEN (Hồ sơ Giảng viên theo Tổ chuyên môn - Bảng 5-10)
export interface GiangVien {
  magv: string; // 'GV001', 'GV002', 'GV003'
  mand: string | null; // UNIQUE FK -> NGUOIDUNG.mand
  hoten: string;
  ngaysinh: string;
  gioitinh: 'Nam' | 'Nữ';
  sodienthoai: string;
  email: string;
  chuyenmon: ChuyenMonGV; // 'TIENG_ANH' | 'TIN_HOC'
  bangcap: string;
  trangthai: 'Đang dạy' | 'Tạm nghỉ';
}

// 10. Bảng NHANVIEN_GIAOVU (Nhân viên Giáo vụ - Bảng 5-11)
export interface NhanVienGiaoVu {
  manv_giaovu: string; // 'NV01', 'NV02'
  mand: string | null; // UNIQUE FK -> NGUOIDUNG.mand
  hoten: string;
  sodienthoai: string;
  email: string;
  trangthai: 'Đang làm việc' | 'Tạm nghỉ';
}

// 11. Bảng HOCVIEN (Hồ sơ Học viên - Bảng 5-12)
// sodienthoai NOT NULL (không UNIQUE cứng ở DB để hỗ trợ phụ huynh/người thân, UI cảnh báo trùng)
export interface HocVien {
  mahv: string; // 'HV001', 'HV002', 'HV015'...
  mand: string | null; // UNIQUE FK -> NGUOIDUNG.mand
  hoten: string;
  ngaysinh: string;
  gioitinh: 'Nam' | 'Nữ';
  sodienthoai: string; // NOT NULL
  email: string | null;
  diachi: string;
  ngaytao: string;
}

// 12. Bảng LOPHOC (Lớp học cố định - Bảng trung tâm chuẩn 3NF - Bảng 5-13)
// Chỉ giữ magiaidoan (bỏ makhoahoc thừa vì suy được qua GIAIDOAN_LOTRINH)
export interface LopHoc {
  malop: string; // 'LOP-ENG-01', 'LOP-ENG-02', 'LOP-THVP-01'
  tenlop: string;
  magiaidoan: string; // FK -> GIAIDOAN_LOTRINH.magiaidoan
  maphong: string; // FK -> PHONGHOC.maphong
  macahoc: string; // FK -> CAHOC.macahoc
  magv: string; // FK -> GIANGVIEN.magv
  ngaykhaigiang: string; // YYYY-MM-DD
  ngayketthuc: string; // YYYY-MM-DD
  siso_toida: number; // <= PHONGHOC.succhua
  siso_hientai: number; // Tự động +1 khi GHIDANH 'Đang học', -1 khi 'Bảo lưu' / 'Đã hủy'
  trangthai: TrangThaiLopHoc;
}

// 13. Bảng GHIDANH (Phiếu Đăng ký Ghi danh Xếp lớp - BM-05 - Bảng 5-14)
export interface GhiDanh {
  maghidanh: string; // 'GD-2026-0115'...
  ngaydangky: string; // YYYY-MM-DD
  mahv: string; // FK -> HOCVIEN.mahv
  malop: string; // FK -> LOPHOC.malop
  manv_giaovu: string; // FK -> NHANVIEN_GIAOVU.manv_giaovu
  trangthai: TrangThaiGhiDanh;
  ghichu: string;
}

// 14. Bảng DANGKY_TUVAN (Phiếu Đăng ký Tư vấn Khách tìm hiểu trên Web - BM-01 - Bảng 5-15)
// Ràng buộc CHECK: sodienthoai !== null || email !== null || facebook_zalo !== null
export interface DangKyTuVan {
  maphieu: string; // 'TV-2026-008'...
  ngaygui: string; // YYYY-MM-DD HH:mm:ss
  hoten: string;
  sodienthoai: string | null;
  email: string | null;
  facebook_zalo: string | null;
  nhucau:
    | 'Tìm hiểu khóa học'
    | 'Tư vấn lộ trình TOEIC'
    | 'Tư vấn Tin học VP'
    | 'Hỏi lịch khai giảng';
  makhoahoc_quantam: string; // FK -> KHOAHOC.makhoahoc
  magiaidoan_quantam: string | null; // FK -> GIAIDOAN_LOTRINH.magiaidoan
  noidung_cauhoi: string;
  trangthai: TrangThaiTuVan; // 'Chờ liên lạc' | 'Đã liên lạc'
  manv_giaovu: string | null; // FK -> NHANVIEN_GIAOVU.manv_giaovu
  kenh_lienlac: KenhLienLac | null; // 'Zalo' | 'Facebook' | 'SĐT' | 'Email'
  ngaylienlac: string | null;
  ghichu_tuvan: string | null;
  mahv_chuyendoi: string | null; // FK -> HOCVIEN.mahv (chuyển đổi 1 chạm thành Học viên)
}

// 15. Bảng BAITAP (Bài tập rèn luyện theo buổi học - BM-06 Phần A - Bảng 5-16)
// Chuẩn 3NF: chỉ nối mabaihoc -> BAIHOC_LOP (bỏ FK tam giác thừa malop)
export interface BaiTap {
  mabaitap: string; // 'BT-ENG01-03'...
  mabaihoc: string; // FK -> BAIHOC_LOP.mabaihoc
  tenbaitap: string;
  loai_baitap: string;
  noidung_yeucau: string;
  file_debai: string | null;
  ngaygiao: string; // YYYY-MM-DD HH:mm:ss
  hannop: string; // YYYY-MM-DD HH:mm:ss
}

// 16. Bảng BAINOP_HV (Bài nộp của Học viên & Nhận xét sửa bài - BM-06 Phần B - Bảng 5-17)
// Chỉ lưu lượt đã nộp ('Đúng hạn' | 'Trễ hạn'); cho phép nộp lại khi nhanxet_gv === null;
// Học viên đang học chưa nộp khi qua hannop được tính động là 'Quá hạn' (GHIDANH LEFT JOIN BAINOP_HV)
export interface BaiNopHocVien {
  mabainop: string; // 'BN-2026-001'...
  mabaitap: string; // FK -> BAITAP.mabaitap
  mahv: string; // FK -> HOCVIEN.mahv
  ngaynop: string; // YYYY-MM-DD HH:mm:ss
  file_bailam: string;
  ghichu_nop: string;
  trangthai_nop: TrangThaiNopLuuTru; // 'Đúng hạn' | 'Trễ hạn'
  nhanxet_gv: string | null; // Nhận xét / sửa bài chi tiết của Giảng viên (không dùng điểm số)
  ngaynhanxet: string | null;
}

// Cấu trúc toàn bộ Cơ sở dữ liệu 16 bảng chuẩn 1NF–3NF trong bộ nhớ / LocalStorage
export interface DatabaseSchema16Tables {
  KHOAHOC: KhoaHoc[];
  GIAIDOAN_LOTRINH: GiaiDoanLoTrinh[];
  KHUNG_BAIHOC: KhungBaiHoc[];
  BAIHOC_LOP: BaiHocLop[];
  TAILIEU_BAIHOC: TaiLieuBaiHoc[];
  PHONGHOC: PhongHoc[];
  CAHOC: CaHoc[];
  NGUOIDUNG: NguoiDung[];
  GIANGVIEN: GiangVien[];
  NHANVIEN_GIAOVU: NhanVienGiaoVu[];
  HOCVIEN: HocVien[];
  LOPHOC: LopHoc[];
  GHIDANH: GhiDanh[];
  DANGKY_TUVAN: DangKyTuVan[];
  BAITAP: BaiTap[];
  BAINOP_HV: BaiNopHocVien[];
}

// Kết quả kiểm tra 04 ràng buộc mở lớp (Validation 1 -> 4 - BR04..BR07)
export interface ValidationStepResult {
  code: string; // 'V1' | 'V2' | 'V3' | 'V4'
  ruleCode: string; // 'BR04' | 'BR05' | 'BR06' | 'BR07'
  title: string;
  passed: boolean;
  message: string;
}

export interface OpenClassValidationResult {
  isValid: boolean;
  steps: ValidationStepResult[];
}

// Kết quả kiểm tra 03 ràng buộc ghi danh (Validation 1 -> 3 - BR08..BR10)
export interface EnrollmentValidationResult {
  isValid: boolean;
  duplicatePhoneWarning: string | null;
  steps: ValidationStepResult[];
}
