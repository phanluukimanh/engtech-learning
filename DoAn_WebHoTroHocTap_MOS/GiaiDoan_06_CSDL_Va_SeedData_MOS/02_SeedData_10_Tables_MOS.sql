-- =============================================================================
-- ĐỒ ÁN: XÂY DỰNG WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS
-- Tệp: 02_SeedData_10_Tables_MOS.sql
-- Mô tả: Dữ liệu mẫu thực tế cho 10 bảng (03 Môn MOS Word, MOS Excel, MOS PowerPoint)
-- Mật khẩu khởi tạo chung "123456" -> SHA-256: 8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92
-- =============================================================================

USE `web_hotro_hoctap_mos`;

-- 1. NGUOIDUNG (01 Quản trị viên, 02 Giảng viên MOS, 03 Học viên)
INSERT INTO `NGUOIDUNG` (`mand`, `tendangnhap`, `matkhau_hash`, `vaitro`, `trangthai`) VALUES
('ND-ADMIN', 'admin', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'QUAN_TRI', 'Hoạt động'),
('ND-GV001', 'gv.tuan', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'GIANG_VIEN', 'Hoạt động'),
('ND-GV002', 'gv.thao', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'GIANG_VIEN', 'Hoạt động'),
('ND-HV001', 'hv.minhanh', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động'),
('ND-HV002', 'hv.hoangnam', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động'),
('ND-HV003', 'hv.thanhha', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động');

-- 2. GIANGVIEN
INSERT INTO `GIANGVIEN` (`magv`, `mand`, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `bangcap`, `trangthai`) VALUES
('GV001', 'ND-GV001', 'ThS. Trần Minh Tuấn', '1990-05-14', 'Nam', '0908112233', 'tuan.tm@engtech.edu.vn', 'Thạc sĩ CNTT - Chứng chỉ MOS Master (Word, Excel, PowerPoint 2019/365)', 'Đang dạy'),
('GV002', 'ND-GV002', 'Cô Lê Thị Thanh Thảo', '1993-09-20', 'Nữ', '0908445566', 'thao.ltt@engtech.edu.vn', 'Cử nhân CNTT - Chứng chỉ MOS Expert Word & Excel 365', 'Đang dạy');

-- 3. HOCVIEN
INSERT INTO `HOCVIEN` (`mahv`, `mand`, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `diachi`, `ngaytao`) VALUES
('HV001', 'ND-HV001', 'Trần Ngọc Minh Anh', '2004-03-15', 'Nữ', '0912345601', 'minhanh.tran@gmail.com', 'Quận 8, TP. Hồ Chí Minh', '2026-09-01'),
('HV002', 'ND-HV002', 'Lê Hoàng Nam', '2004-07-22', 'Nam', '0912345602', 'hoangnam.le@gmail.com', 'Quận 5, TP. Hồ Chí Minh', '2026-09-02'),
('HV003', 'ND-HV003', 'Nguyễn Thị Thanh Hà', '2004-11-10', 'Nữ', '0912345603', 'thanhha.nt@gmail.com', 'Quận 7, TP. Hồ Chí Minh', '2026-09-03');

-- 4. KHOAHOC (03 Môn học Tin học Văn phòng chuẩn MOS)
INSERT INTO `KHOAHOC` (`makhoahoc`, `tenkhoahoc`, `phienban_office`, `sobuoi`, `mota`, `trangthai`) VALUES
('MOS-WORD', 'MOS Word 2019/365 (Soạn thảo & Định dạng Tài liệu Chuẩn Quốc tế)', 'Office 2019 / 365', 6, 'Thực hành quản lý tài liệu, định dạng Styles, bảng biểu, mục lục tự động References và trộn thư Mail Merge theo chuẩn bài thi MOS Word.', 'Đang mở'),
('MOS-EXCEL', 'MOS Excel 2019/365 (Bảng tính, Hàm Tra cứu & Phân tích Dữ liệu)', 'Office 2019 / 365', 6, 'Thực hành quản lý trang tính, Conditional Formatting, hàm thống kê SUMIFS/COUNTIFS, hàm tra cứu VLOOKUP/INDEX-MATCH và biểu đồ chuẩn MOS Excel.', 'Đang mở'),
('MOS-PPT', 'MOS PowerPoint 2019/365 (Thiết kế Trình chiếu & Slide Master)', 'Office 2019 / 365', 6, 'Thực hành thiết kế bố cục bản chiếu với Slide Master, xử lý đồ họa SmartArt, bảng biểu, hiệu ứng chuyển trang Transitions và hoạt ảnh Animations.', 'Đang mở');

-- 5. LOPHOC
INSERT INTO `LOPHOC` (`malop`, `tenlop`, `makhoahoc`, `magv`, `lichhoc`, `ngaykhaigiang`, `ngayketthuc`, `siso_toida`, `siso_hientai`, `trangthai`) VALUES
('LOP-EXCEL-01', 'Lớp Thực hành MOS Excel 2019/365 - Khóa 01', 'MOS-EXCEL', 'GV001', 'Tối Thứ 2-4-6 (18:00 - 19:30) - Phòng Máy Lab 201', '2026-10-05', '2026-10-20', 25, 3, 'Đang học'),
('LOP-WORD-01', 'Lớp Thực hành MOS Word 2019/365 - Khóa 01', 'MOS-WORD', 'GV002', 'Tối Thứ 3-5-7 (18:00 - 19:30) - Phòng Máy Lab 202', '2026-10-06', '2026-10-22', 25, 2, 'Đang học');

-- 6. GHIDANH
INSERT INTO `GHIDANH` (`maghidanh`, `ngaydangky`, `mahv`, `malop`, `trangthai`, `ghichu`) VALUES
('GD-2026-0001', '2026-10-01', 'HV001', 'LOP-EXCEL-01', 'Đang học', 'Xếp lớp thực hành MOS Excel K01'),
('GD-2026-0002', '2026-10-01', 'HV002', 'LOP-EXCEL-01', 'Đang học', 'Xếp lớp thực hành MOS Excel K01'),
('GD-2026-0003', '2026-10-02', 'HV003', 'LOP-EXCEL-01', 'Đang học', 'Xếp lớp thực hành MOS Excel K01'),
('GD-2026-0004', '2026-10-02', 'HV001', 'LOP-WORD-01', 'Đang học', 'Xếp lớp thực hành MOS Word K01'),
('GD-2026-0005', '2026-10-03', 'HV002', 'LOP-WORD-01', 'Đang học', 'Xếp lớp thực hành MOS Word K01');

-- 7. BAIHOC_LOP (Các buổi học chuyên đề của Lớp MOS Excel & MOS Word)
INSERT INTO `BAIHOC_LOP` (`mabaihoc`, `malop`, `buoithu`, `ngayhoc_dukien`, `ngayhoc_thucte`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`) VALUES
('BH-EX01-01', 'LOP-EXCEL-01', 1, '2026-10-05', '2026-10-05', 'Buổi 1: Quản lý Worksheets, Freeze Panes & Định dạng Bảng tính (Tables)', 'Lý thuyết MOS', 'Làm quen thuật ngữ giao diện Excel tiếng Anh (Freeze Panes, Print Area, Format as Table) và thực hành Project 1.'),
('BH-EX01-02', 'LOP-EXCEL-01', 2, '2026-10-07', '2026-10-07', 'Buổi 2: Định dạng có điều kiện (Conditional Formatting) & Nhóm hàm IF/SUMIFS/COUNTIFS', 'Thực hành Office', 'Thực hành thiết lập quy tắc Conditional Formatting và tính doanh số có điều kiện bằng hàm SUMIFS, COUNTIFS.'),
('BH-EX01-03', 'LOP-EXCEL-01', 3, '2026-10-09', '2026-10-09', 'Buổi 3: Nhóm hàm Tra cứu VLOOKUP, INDEX - MATCH & Xử lý chuỗi nâng cao', 'Thực hành Office', 'Thực hành dò tìm đơn giá theo mã hàng bằng VLOOKUP và INDEX/MATCH trên bộ đề chuẩn MOS Excel Project 3.'),
('BH-WD01-01', 'LOP-WORD-01', 1, '2026-10-06', '2026-10-06', 'Buổi 1: Quản lý Tài liệu, Định dạng Styles, Columns & Page Setup', 'Lý thuyết MOS', 'Nắm vững thuật ngữ thẻ Home, Layout (Margins, Orientation, Section Breaks) và áp dụng Heading Styles.');

-- 8. TAILIEU_BAIHOC (Tập tin thực hành gốc .xlsx, .pptx, .pdf, .mp3 có thật trong thư mục dự án)
INSERT INTO `TAILIEU_BAIHOC` (`matailieu`, `mabaihoc`, `ten_file`, `loai_file`, `duongdan_file`, `ngaytao`) VALUES
('TL-EX01-01', 'BH-EX01-03', 'Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx', 'PPTX', '/files/lop/LOP-THVP-01/Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx', '2026-10-09 08:00:00'),
('TL-EX01-02', 'BH-EX01-03', 'DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx', 'XLSX', '/files/lop/LOP-THVP-01/DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx', '2026-10-09 08:05:00'),
('TL-EX01-03', 'BH-EX01-03', 'Audio_HuongDan_ThuatNgu_MOS_Excel.mp3', 'MP3', '/files/khung/Audio_Mau_TOEIC_Part1_Photographs.mp3', '2026-10-09 08:10:00');

-- 9. BAITAP
INSERT INTO `BAITAP` (`mabaitap`, `mabaihoc`, `tenbaitap`, `loai_baitap`, `noidung_yeucau`, `file_debai`, `ngaygiao`, `hannop`) VALUES
('BT-EX01-03', 'BH-EX01-03', 'Project 3: Thực hành Hàm VLOOKUP, INDEX-MATCH & Định dạng Bảng hóa đơn MOS Excel', 'Thực hành Office', 'Tải tệp Excel mẫu đính kèm, hoàn thành 04 Task: (Task 1) Dùng VLOOKUP lấy Tên hàng; (Task 2) Dùng INDEX-MATCH tra Đơn giá; (Task 3) Tính Thành tiền và áp dụng Conditional Formatting; (Task 4) Thiết lập Print Titles.', '/files/baitap/BaiTap_Excel_Buoi3_VLOOKUP.xlsx', '2026-10-09 20:00:00', '2026-10-15 23:59:00');

-- 10. BAINOP_HV
INSERT INTO `BAINOP_HV` (`mabainop`, `mabaitap`, `mahv`, `ngaynop`, `file_bailam`, `ghichu_nop`, `trangthai_nop`, `diemso`, `nhanxet_gv`, `ngaynhanxet`) VALUES
('BN-EX01-001', 'BT-EX01-03', 'HV001', '2026-10-12 21:15:00', '/files/bainop/TranNgocMinhAnh_BT_THVP01_03_VLOOKUP.xlsx', 'Em nộp bài thực hành Project 3 MOS Excel ạ.', 'Đã chấm', 9.5, 'Điểm: 9.5/10 - Hoàn thành xuất sắc cả 4 Task chuẩn MOS Excel. Công thức VLOOKUP và INDEX/MATCH dùng địa chỉ tuyệt đối ($A$2:$D$20) rất chính xác; lưu ý chỉnh độ rộng cột Thành tiền thêm một chút trước khi xuất in.', '2026-10-13 10:30:00');
