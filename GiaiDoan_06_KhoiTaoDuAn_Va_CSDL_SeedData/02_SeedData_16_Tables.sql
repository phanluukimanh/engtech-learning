-- =============================================================================
-- ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
-- Tệp: 02_SeedData_16_Tables.sql
-- Mô tả: Dữ liệu mẫu thực tế cho 16 bảng chuẩn 1NF–3NF khớp 100% với BM-01 -> BM-07
-- =============================================================================

-- 1. Dữ liệu KHOAHOC (Đúng 02 khóa học)
INSERT INTO KHOAHOC (makhoahoc, tenkhoahoc, hedaotao, mota, trangthai) VALUES
('KH-ENG', N'Tiếng Anh TOEIC 2 kỹ năng (Nghe – Đọc)', 'TIENG_ANH_2KN', N'Khóa học luyện thi TOEIC 2 kỹ năng Listening & Reading, chia làm 02 giai đoạn theo 02 mốc điểm mục tiêu đầu ra: TOEIC 450+ (24 buổi) và TOEIC 650+ (30 buổi).', N'Đang mở'),
('KH-THCB', N'Tin học Văn phòng Chuẩn (Word – Excel – PowerPoint)', 'TIN_HOC_VP', N'Khóa học rèn luyện kỹ năng soạn thảo văn bản Word, bảng tính Excel và trình chiếu PowerPoint thực hành trực tiếp trên Phòng Máy tính (18 buổi).', N'Đang mở');

-- 2. Dữ liệu GIAIDOAN_LOTRINH (02 Giai đoạn TOEIC + 01 Lộ trình chuẩn Tin học)
INSERT INTO GIAIDOAN_LOTRINH (magiaidoan, makhoahoc, tenlotrinh, loai_phanhe, thutu, mucdiem_muctieu, sobuoi, trangthai) VALUES
('GD-ENG-450', 'KH-ENG', N'Giai đoạn 1: Luyện thi TOEIC Mốc 450+ (Nghe – Đọc nền tảng)', 'GIAI_DOAN', 1, 'TOEIC 450+', 24, N'Đang áp dụng'),
('GD-ENG-650', 'KH-ENG', N'Giai đoạn 2: Luyện thi TOEIC Mốc 650+ (Nghe – Đọc nâng cao)', 'GIAI_DOAN', 2, 'TOEIC 650+', 30, N'Đang áp dụng'),
('LT-THCB', 'KH-THCB', N'Lộ trình chuẩn: Tin học Văn phòng Word – Excel – PowerPoint', 'LO_TRINH_CHUAN', 1, NULL, 18, N'Đang áp dụng');

-- 3. Dữ liệu KHUNG_BAIHOC (Tiêu biểu theo BM-02 Phần B)
INSERT INTO KHUNG_BAIHOC (makhung, magiaidoan, buoithu, tenbaihoc, kynang_trongtam, tomtat_noidung) VALUES
('KBH-ENG450-01', 'GD-ENG-450', 1, N'Listening Part 1: Mô tả tranh người & vật (Photographs)', 'Listening', N'Chiến thuật nhận diện động từ hành động, giới từ chỉ vị trí và tránh bẫy chủ ngữ trong TOEIC Part 1.'),
('KBH-ENG450-02', 'GD-ENG-450', 2, N'Reading Part 5: Từ loại & Cấu trúc câu cơ bản (Incomplete Sentences)', 'Reading', N'Phân biệt vị trí Danh từ, Động từ, Tính từ, Trạng từ và các hậu tố nhận biết nhanh.'),
('KBH-ENG450-03', 'GD-ENG-450', 3, N'Listening Part 2: Câu hỏi Wh-Questions & Bẫy từ đồng âm', 'Listening', N'Kỹ thuật bắt từ khóa đầu câu (Who, Where, When, Why, How) và nhận diện bẫy từ đồng âm / gần âm.'),
('KBH-ENG450-04', 'GD-ENG-450', 4, N'Reading Part 5 & 6: Thì động từ & Sự hòa hợp Chủ ngữ - Động từ', 'Reading', N'Hệ thống 6 thì trọng tâm trong TOEIC và quy tắc chia động từ theo chủ ngữ số ít/số nhiều.'),
('KBH-ENG650-01', 'GD-ENG-650', 1, N'Listening Part 3: Hội thoại ngắn & Kỹ thuật Paraphrasing', 'Listening', N'Kỹ năng đọc trước câu hỏi (Previewing) và bắt từ đồng nghĩa trong đoạn hội thoại 2-3 người.'),
('KBH-ENG650-02', 'GD-ENG-650', 2, N'Reading Part 7: Đọc hiểu đoạn đơn (Single Passages - Email & Memo)', 'Reading', N'Chiến thuật Skimming & Scanning tìm thông tin chi tiết và suy luận mục đích văn bản.'),
('KBH-THCB-01', 'LT-THCB', 1, N'Microsoft Word: Định dạng văn bản hành chính & Thiết lập Tab, Styles', 'Word', N'Chuẩn hóa trang in A4, căn lề Nghị định 30, tạo mục lục tự động bằng Heading Styles.'),
('KBH-THCB-02', 'LT-THCB', 2, N'Microsoft Excel: Nhập liệu chuẩn & Các hàm thống kê IF, SUMIFS, COUNTIFS', 'Excel', N'Quy tắc địa chỉ tương đối/tuyệt đối ($A$1) và ứng dụng hàm thống kê có điều kiện.'),
('KBH-THCB-03', 'LT-THCB', 3, N'Microsoft Excel: Hàm dò tìm VLOOKUP, HLOOKUP, INDEX - MATCH', 'Excel', N'Kết hợp VLOOKUP với LEFT/RIGHT/MID, xử lý lỗi #N/A và dò tìm 2 chiều với INDEX-MATCH.'),
('KBH-THCB-04', 'LT-THCB', 4, N'Microsoft PowerPoint: Thiết kế Slide Master, Hiệu ứng & Trình chiếu chuyên nghiệp', 'PowerPoint', N'Xây dựng bố cục đồng nhất bằng Slide Master, chèn biểu đồ và hiệu ứng chuyển cảnh tinh gọn.');

-- 4. Dữ liệu PHONGHOC (BM-03)
INSERT INTO PHONGHOC (maphong, tenphong, loaiphong, succhua, trangthai) VALUES
('P101', N'Phòng Lý thuyết 101 (Tầng 1)', 'PHONG_LT', 25, N'Hoạt động'),
('P102', N'Phòng Lý thuyết 102 (Tầng 1)', 'PHONG_LT', 25, N'Hoạt động'),
('PM201', N'Phòng Thực hành Máy tính 201 (Tầng 2)', 'PHONG_MAY', 25, N'Hoạt động'),
('PM202', N'Phòng Thực hành Máy tính 202 (Tầng 2)', 'PHONG_MAY', 25, N'Hoạt động');

-- 5. Dữ liệu CAHOC (BM-03)
INSERT INTO CAHOC (macahoc, tencahoc, cacthu, khunggio, sobuoi_tuan) VALUES
('CA-246-SANG', N'Ca Sáng Thứ 2-4-6 (08:00–10:00)', '2-4-6', '08:00–10:00', 3),
('CA-246-CHIEU', N'Ca Chiều Thứ 2-4-6 (14:00–16:00)', '2-4-6', '14:00–16:00', 3),
('CA-246-TOI', N'Ca Tối Thứ 2-4-6 (18:00–20:00)', '2-4-6', '18:00–20:00', 3),
('CA-357-SANG', N'Ca Sáng Thứ 3-5-7 (08:00–10:00)', '3-5-7', '08:00–10:00', 3),
('CA-357-TOI', N'Ca Tối Thứ 3-5-7 (18:00–20:00)', '3-5-7', '18:00–20:00', 3);

-- 6. Dữ liệu NGUOIDUNG (04 Vai trò)
INSERT INTO NGUOIDUNG (mand, tendangnhap, matkhau_hash, vaitro, trangthai) VALUES
('ND-ADMIN', 'admin', 'hashed_admin_2026', 'QUAN_TRI', N'Hoạt động'),
('ND-GVU01', 'giaovu.mai', 'hashed_gvumai_2026', 'GIAO_VU', N'Hoạt động'),
('ND-GVU02', 'giaovu.lan', 'hashed_gvulan_2026', 'GIAO_VU', N'Hoạt động'),
('ND-GV001', 'gv.hung', 'hashed_gvhung_2026', 'GIANG_VIEN', N'Hoạt động'),
('ND-GV002', 'gv.thao', 'hashed_gvthao_2026', 'GIANG_VIEN', N'Hoạt động'),
('ND-GV003', 'gv.tuan', 'hashed_gvtuan_2026', 'GIANG_VIEN', N'Hoạt động'),
('ND-HV001', 'hv.minhanh', 'hashed_hv01_2026', 'HOC_VIEN', N'Hoạt động'),
('ND-HV002', 'hv.quockhanh', 'hashed_hv02_2026', 'HOC_VIEN', N'Hoạt động'),
('ND-HV015', 'hv.hoangnam', 'hashed_hv15_2026', 'HOC_VIEN', N'Hoạt động');

-- 7. Dữ liệu GIANGVIEN (BM-04 - mand UNIQUE FK -> NGUOIDUNG)
INSERT INTO GIANGVIEN (magv, mand, hoten, ngaysinh, gioitinh, sodienthoai, email, chuyenmon, bangcap, trangthai) VALUES
('GV001', 'ND-GV001', N'ThS. Nguyễn Văn Hùng', '1990-05-14', N'Nam', '0908112233', 'hung.nv@trungtam.edu.vn', 'TIENG_ANH', N'Thạc sĩ TESOL, Chứng chỉ TOEIC 965/990', N'Đang dạy'),
('GV002', 'ND-GV002', N'Cô Lê Thị Thanh Thảo', '1993-08-20', N'Nữ', '0909334455', 'thao.ltt@trungtam.edu.vn', 'TIENG_ANH', N'Cử nhân Sư phạm Anh, Chứng chỉ TOEIC 950/990', N'Đang dạy'),
('GV003', 'ND-GV003', N'ThS. Trần Minh Tuấn', '1991-11-02', N'Nam', '0918556677', 'tuan.tm@trungtam.edu.vn', 'TIN_HOC', N'Thạc sĩ CNTT, Chứng chỉ MOS Master (Word, Excel, PowerPoint)', N'Đang dạy');

-- 8. Dữ liệu NHANVIEN_GIAOVU
INSERT INTO NHANVIEN_GIAOVU (manv_giaovu, mand, hoten, sodienthoai, email, trangthai) VALUES
('NV01', 'ND-GVU01', N'Trần Thị Mai', '0903889900', 'mai.tt@trungtam.edu.vn', N'Đang làm việc'),
('NV02', 'ND-GVU02', N'Phạm Ngọc Lan', '0903776655', 'lan.pn@trungtam.edu.vn', N'Đang làm việc');

-- 9. Dữ liệu HOCVIEN (BM-05)
INSERT INTO HOCVIEN (mahv, mand, hoten, ngaysinh, gioitinh, sodienthoai, email, diachi, ngaytao) VALUES
('HV001', 'ND-HV001', N'Trần Ngọc Minh Anh', '2004-03-18', N'Nữ', '0938112233', 'minhanh.tran@gmail.com', N'Nguyễn Thị Minh Khai, Quận 1, TP.HCM', '2026-09-01'),
('HV002', 'ND-HV002', N'Phạm Quốc Khánh', '2004-07-22', N'Nam', '0938223344', 'quockhanh.pham@gmail.com', N'Lê Văn Sỹ, Quận 3, TP.HCM', '2026-09-01'),
('HV015', 'ND-HV015', N'Lê Hoàng Nam', '2004-10-12', N'Nam', '0912345678', 'hoangnam.le@gmail.com', N'Quận 7, TP.HCM', '2026-09-10');

-- 10. Dữ liệu LOPHOC (BM-03, BM-04, BM-07)
INSERT INTO LOPHOC (malop, tenlop, magiaidoan, maphong, macahoc, magv, ngaykhaigiang, ngayketthuc, siso_toida, siso_hientai, trangthai) VALUES
('LOP-ENG-01', N'Lớp TOEIC 450+ Khóa 01 (Tối 2-4-6)', 'GD-ENG-450', 'P101', 'CA-246-TOI', 'GV001', '2026-10-05', '2026-11-27', 25, 25, N'Đang học'),
('LOP-ENG-02', N'Lớp TOEIC 650+ Khóa 01 (Tối 3-5-7)', 'GD-ENG-650', 'P102', 'CA-357-TOI', 'GV002', '2026-11-17', '2027-01-23', 25, 18, N'Đang tuyển sinh'),
('LOP-THVP-01', N'Lớp Tin học Văn phòng Chuẩn K01 (Tối 3-5-7)', 'LT-THCB', 'PM201', 'CA-357-TOI', 'GV003', '2026-10-06', '2026-11-14', 25, 22, N'Đang học');

-- 11. Dữ liệu BAIHOC_LOP (Các buổi học thực tế của LOP-ENG-01 & LOP-THVP-01)
INSERT INTO BAIHOC_LOP (mabaihoc, malop, makhung, buoithu, ngayhoc_dukien, ngayhoc_thucte, tenbaihoc, kynang_trongtam, tomtat_noidung) VALUES
('BHL-ENG01-01', 'LOP-ENG-01', 'KBH-ENG450-01', 1, '2026-10-05', '2026-10-05', N'Listening Part 1: Mô tả tranh người & vật (Photographs)', 'Listening', N'Đã hoàn thành lý thuyết & luyện nghe 20 tranh mẫu.'),
('BHL-ENG01-02', 'LOP-ENG-01', 'KBH-ENG450-02', 2, '2026-10-07', '2026-10-07', N'Reading Part 5: Từ loại & Cấu trúc câu cơ bản', 'Reading', N'Đã giải 30 câu trắc nghiệm từ loại Part 5.'),
('BHL-ENG01-03', 'LOP-ENG-01', 'KBH-ENG450-03', 3, '2026-10-09', '2026-10-09', N'Listening Part 2: Câu hỏi Wh-Questions & Bẫy từ đồng âm', 'Listening', N'Luyện phản xạ 25 câu hỏi Part 2 & giao bài tập BT-ENG01-03.'),
('BHL-THVP01-03', 'LOP-THVP-01', 'KBH-THCB-03', 3, '2026-10-10', '2026-10-10', N'Microsoft Excel: Hàm dò tìm VLOOKUP, HLOOKUP, INDEX - MATCH', 'Excel', N'Thực hành trên phòng máy PM201 & giao bài tập bảng lương Excel.');

-- 12. Dữ liệu TAILIEU_BAIHOC (Đa file chuẩn 1NF theo Exclusive Arc: makhung XOR mabaihoc)
INSERT INTO TAILIEU_BAIHOC (matailieu, makhung, mabaihoc, ten_file, loai_file, duongdan_file, ngaytao) VALUES
('TL-KHUNG-01', 'KBH-ENG450-03', NULL, N'Audio_Mau_TOEIC_Part2_WhQuestions.mp3', '.mp3', '/files/khung/Audio_Mau_TOEIC_Part2_WhQuestions.mp3', '2026-09-01 08:00:00'),
('TL-KHUNG-02', 'KBH-ENG450-03', NULL, N'Slide_ChienThuat_Part2_Homophones.pdf', '.pdf', '/files/khung/Slide_ChienThuat_Part2_Homophones.pdf', '2026-09-01 08:05:00'),
('TL-LOP-01', NULL, 'BHL-ENG01-03', N'Track03_Part2_WhQuestions_Full.mp3', '.mp3', '/files/lop/LOP-ENG-01/Track03_Part2_WhQuestions_Full.mp3', '2026-10-09 17:30:00'),
('TL-LOP-02', NULL, 'BHL-ENG01-03', N'Handout_Transcript_And_TrapWords_Buoi3.pdf', '.pdf', '/files/lop/LOP-ENG-01/Handout_Transcript_And_TrapWords_Buoi3.pdf', '2026-10-09 17:32:00'),
('TL-LOP-03', NULL, 'BHL-THVP01-03', N'Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx', '.pptx', '/files/lop/LOP-THVP-01/Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx', '2026-10-10 17:15:00'),
('TL-LOP-04', NULL, 'BHL-THVP01-03', N'DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx', '.xlsx', '/files/lop/LOP-THVP-01/DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx', '2026-10-10 17:16:00');

-- 13. Dữ liệu GHIDANH (BM-05)
INSERT INTO GHIDANH (maghidanh, ngaydangky, mahv, malop, manv_giaovu, trangthai, ghichu) VALUES
('GD-2026-0101', '2026-09-25', 'HV001', 'LOP-ENG-01', 'NV01', N'Đang học', N'Sĩ số hợp lệ; Không trùng Ca học cố định.'),
('GD-2026-0102', '2026-09-26', 'HV002', 'LOP-ENG-01', 'NV01', N'Đang học', N'Sĩ số hợp lệ; Không trùng Ca học cố định.'),
('GD-2026-0115', '2026-10-01', 'HV015', 'LOP-ENG-01', 'NV01', N'Đang học', N'Phiếu mẫu BM-05: Xếp lớp TOEIC 450+ Ca Tối 2-4-6 Phòng P101.'),
('GD-2026-0118', '2026-10-02', 'HV001', 'LOP-THVP-01', 'NV01', N'Đang học', N'Học đồng thời Tiếng Anh (2-4-6) và Tin học (3-5-7), không trùng Ca.');

-- 14. Dữ liệu DANGKY_TUVAN (BM-01 - Thuần khách tìm hiểu trên Web)
INSERT INTO DANGKY_TUVAN (maphieu, ngaygui, hoten, sodienthoai, email, facebook_zalo, nhucau, makhoahoc_quantam, magiaidoan_quantam, noidung_cauhoi, trangthai, manv_giaovu, kenh_lienlac, ngaylienlac, ghichu_tuvan, mahv_chuyendoi) VALUES
('TV-2026-008', '2026-10-01 09:15:00', N'Lê Hoàng Nam', '0912345678', 'hoangnam.le@gmail.com', 'Zalo: 0912345678', N'Tư vấn lộ trình TOEIC', 'KH-ENG', 'GD-ENG-450', N'Mình mất gốc tiếng Anh muốn đạt mốc TOEIC 450+ để xét tốt nghiệp thì học lớp tối 2-4-6 còn chỗ không ạ?', N'Đã liên lạc', 'NV01', N'Zalo', '2026-10-01 10:05:00', N'Đã tư vấn qua Zalo lộ trình Giai đoạn 1 TOEIC 450+ (24 buổi), khách chốt đăng ký lớp LOP-ENG-01 và đã chuyển đổi thành học viên HV015.', 'HV015'),
('TV-2026-009', '2026-11-12 14:20:00', N'Đặng Ngọc Minh Anh', NULL, 'minhanh.dang@gmail.com', 'fb.com/minhanh.dang26', N'Hỏi lịch khai giảng', 'KH-ENG', 'GD-ENG-650', N'Em đã có nền 450+, muốn hỏi lịch khai giảng giai đoạn 2 TOEIC 650+ buổi tối 3-5-7.', N'Chờ liên lạc', NULL, NULL, NULL, NULL, NULL),
('TV-2026-010', '2026-11-13 16:45:00', N'Võ Quốc Huy', '0987654321', NULL, 'Zalo: 0987654321', N'Tư vấn Tin học VP', 'KH-THCB', 'LT-THCB', N'Trung tâm cho mình hỏi khóa Tin học văn phòng có được thực hành 1 người 1 máy tính không?', N'Chờ liên lạc', NULL, NULL, NULL, NULL, NULL);

-- 15. Dữ liệu BAITAP (BM-06 Phần A - Nối trực tiếp mabaihoc -> BAIHOC_LOP)
INSERT INTO BAITAP (mabaitap, mabaihoc, tenbaitap, loai_baitap, noidung_yeucau, file_debai, ngaygiao, hannop) VALUES
('BT-ENG01-03', 'BHL-ENG01-03', N'Bài tập rèn luyện Buổi 3: Nghe 25 câu hỏi TOEIC Part 2 & Giải thích bẫy từ đồng âm', N'Luyện nghe TOEIC (Listening)', N'Học viên nghe file Audio đính kèm, điền đáp án A/B/C cho 25 câu hỏi Part 2 và ghi chú lại các cặp từ đồng âm/gần âm xuất hiện trong câu.', 'DeBai_BT_ENG01_03_Part2_25Cau.pdf', '2026-10-09 20:15:00', '2026-10-11 23:59:00'),
('BT-THVP01-03', 'BHL-THVP01-03', N'Bài tập thực hành Buổi 3: Lập công thức VLOOKUP & INDEX-MATCH cho Bảng tính lương', N'Thực hành Excel (.xlsx)', N'Hoàn thiện các cột Phụ cấp chức vụ, Đơn giá theo ngạch bậc bằng hàm VLOOKUP kết hợp IF và xử lý lỗi #N/A.', 'BaiTap_Excel_Buoi3_VLOOKUP.xlsx', '2026-10-10 20:15:00', '2026-10-13 23:59:00');

-- 16. Dữ liệu BAINOP_HV (BM-06 Phần B - Đúng hạn, Trễ hạn & Nhận xét sửa bài chi tiết)
INSERT INTO BAINOP_HV (mabainop, mabaitap, mahv, ngaynop, file_bailam, ghichu_nop, trangthai_nop, nhanxet_gv, ngaynhanxet) VALUES
('BN-2026-001', 'BT-ENG01-03', 'HV001', '2026-10-11 19:30:00', 'TranNgocMinhAnh_BT_ENG01_03_Part2.docx', N'Em nộp bài tập nghe buổi 3 đúng hạn ạ.', N'Đúng hạn', N'Em đạt 22/25 câu rất tốt! Cần lưu ý Câu 14 và Câu 19: câu hỏi bắt đầu bằng "Where" nhưng đáp án đúng dùng cách trả lời gián tiếp "Ask Ms. Parker", em bị mắc bẫy từ đồng âm "wear / where" ở đáp án A. Hãy nghe lại Track 03 phút 04:15 nhé.', '2026-10-12 09:00:00'),
('BN-2026-002', 'BT-ENG01-03', 'HV015', '2026-10-12 08:45:00', 'LeHoangNam_BT_ENG01_03_Part2.docx', N'Em xin phép nộp trễ do tối qua mất mạng ạ.', N'Trễ hạn', N'Em làm đúng 18/25 câu. Các câu hỏi "When" và "Who" em bắt từ khóa tốt, tuy nhiên còn sai 4 câu hỏi "Why" do chưa nhận ra cấu trúc chỉ mục đích "To + V0". Em xem lại file Handout trang 3 thầy đã khoanh kỹ.', '2026-10-12 10:15:00');
-- Lưu ý: Học viên HV002 (Phạm Quốc Khánh) thuộc lớp LOP-ENG-01 chưa có bản ghi trong BAINOP_HV cho BT-ENG01-03 khi đã qua hạn nộp -> Hệ thống tự động tính động (GHIDANH LEFT JOIN BAINOP_HV) trạng thái 'Quá hạn'.
