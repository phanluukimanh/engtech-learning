-- =============================================================================
-- ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
-- KỊCH BẢN CƠ SỞ DỮ LIỆU CHUẨN MYSQL / MARIADB (WAMPSERVER - PHPMYADMIN)
-- Tệp: database/EngTech_MySQL_WampServer_16_Tables.sql
-- Hướng dẫn:
--   1. Mở WampServer -> Truy cập http://localhost/phpmyadmin
--   2. Nhấn tab "Import" (Nhập) -> Chọn file này -> Nhấn "Import" (Thực hiện)
--   (File này sẽ tự động tạo Database `engtech_learning` và toàn bộ 16 bảng chuẩn 3NF)
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS `engtech_learning`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `engtech_learning`;

-- Xóa bảng cũ nếu chạy lại
DROP TABLE IF EXISTS `BAINOP_HV`;
DROP TABLE IF EXISTS `BAITAP`;
DROP TABLE IF EXISTS `DANGKY_TUVAN`;
DROP TABLE IF EXISTS `GHIDANH`;
DROP TABLE IF EXISTS `TAILIEU_BAIHOC`;
DROP TABLE IF EXISTS `BAIHOC_LOP`;
DROP TABLE IF EXISTS `LOPHOC`;
DROP TABLE IF EXISTS `HOCVIEN`;
DROP TABLE IF EXISTS `NHANVIEN_GIAOVU`;
DROP TABLE IF EXISTS `GIANGVIEN`;
DROP TABLE IF EXISTS `NGUOIDUNG`;
DROP TABLE IF EXISTS `CAHOC`;
DROP TABLE IF EXISTS `PHONGHOC`;
DROP TABLE IF EXISTS `KHUNG_BAIHOC`;
DROP TABLE IF EXISTS `GIAIDOAN_LOTRINH`;
DROP TABLE IF EXISTS `KHOAHOC`;

-- =============================================================================
-- PHẦN 1: KHỞI TẠO CẤU TRÚC 16 BẢNG DỮ LIỆU CHUẨN 1NF–3NF (MYSQL INNODB)
-- =============================================================================

-- 1. Bảng KHOAHOC
CREATE TABLE `KHOAHOC` (
    `makhoahoc`     VARCHAR(20)     NOT NULL,
    `tenkhoahoc`    VARCHAR(150)    NOT NULL,
    `hedaotao`      VARCHAR(30)     NOT NULL,
    `mota`          VARCHAR(500)    NULL,
    `trangthai`     VARCHAR(30)     NOT NULL DEFAULT 'Đang mở',
    PRIMARY KEY (`makhoahoc`),
    UNIQUE KEY `UQ_KHOAHOC_TEN` (`tenkhoahoc`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Bảng GIAIDOAN_LOTRINH
CREATE TABLE `GIAIDOAN_LOTRINH` (
    `magiaidoan`      VARCHAR(20)   NOT NULL,
    `makhoahoc`       VARCHAR(20)   NOT NULL,
    `tenlotrinh`      VARCHAR(150)  NOT NULL,
    `loai_phanhe`     VARCHAR(30)   NOT NULL,
    `thutu`           INT           NOT NULL,
    `mucdiem_muctieu` VARCHAR(30)   NULL,
    `sobuoi`          INT           NOT NULL,
    `trangthai`       VARCHAR(30)   NOT NULL DEFAULT 'Đang áp dụng',
    PRIMARY KEY (`magiaidoan`),
    UNIQUE KEY `UQ_GIAIDOAN_KHOA_THUTU` (`makhoahoc`, `thutu`),
    CONSTRAINT `CK_GIAIDOAN_SOBUOI` CHECK (`sobuoi` > 0),
    CONSTRAINT `FK_GIAIDOAN_KHOAHOC` FOREIGN KEY (`makhoahoc`) REFERENCES `KHOAHOC`(`makhoahoc`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Bảng KHUNG_BAIHOC
CREATE TABLE `KHUNG_BAIHOC` (
    `makhung`         VARCHAR(30)   NOT NULL,
    `magiaidoan`      VARCHAR(20)   NOT NULL,
    `buoithu`         INT           NOT NULL,
    `tenbaihoc`       VARCHAR(200)  NOT NULL,
    `kynang_trongtam` VARCHAR(50)   NOT NULL,
    `tomtat_noidung`  VARCHAR(1000) NULL,
    PRIMARY KEY (`makhung`),
    UNIQUE KEY `UQ_KHUNG_GIAIDOAN_BUOI` (`magiaidoan`, `buoithu`),
    CONSTRAINT `FK_KHUNG_GIAIDOAN` FOREIGN KEY (`magiaidoan`) REFERENCES `GIAIDOAN_LOTRINH`(`magiaidoan`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Bảng PHONGHOC
CREATE TABLE `PHONGHOC` (
    `maphong`   VARCHAR(20)   NOT NULL,
    `tenphong`  VARCHAR(100)  NOT NULL,
    `loaiphong` VARCHAR(20)   NOT NULL,
    `succhua`   INT           NOT NULL DEFAULT 25,
    `trangthai` VARCHAR(30)   NOT NULL DEFAULT 'Hoạt động',
    PRIMARY KEY (`maphong`),
    UNIQUE KEY `UQ_PHONGHOC_TEN` (`tenphong`),
    CONSTRAINT `CK_PHONGHOC_SUCCHUA` CHECK (`succhua` > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Bảng CAHOC
CREATE TABLE `CAHOC` (
    `macahoc`     VARCHAR(20)   NOT NULL,
    `tencahoc`    VARCHAR(100)  NOT NULL,
    `cacthu`      VARCHAR(20)   NOT NULL,
    `khunggio`    VARCHAR(30)   NOT NULL,
    `sobuoi_tuan` INT           NOT NULL DEFAULT 3,
    PRIMARY KEY (`macahoc`),
    UNIQUE KEY `UQ_CAHOC_THU_GIO` (`cacthu`, `khunggio`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Bảng NGUOIDUNG
CREATE TABLE `NGUOIDUNG` (
    `mand`         VARCHAR(20)   NOT NULL,
    `tendangnhap`  VARCHAR(50)   NOT NULL,
    `matkhau_hash` VARCHAR(255)  NOT NULL,
    `vaitro`       VARCHAR(30)   NOT NULL,
    `trangthai`    VARCHAR(30)   NOT NULL DEFAULT 'Hoạt động',
    PRIMARY KEY (`mand`),
    UNIQUE KEY `UQ_NGUOIDUNG_USERNAME` (`tendangnhap`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Bảng GIANGVIEN
CREATE TABLE `GIANGVIEN` (
    `magv`        VARCHAR(20)   NOT NULL,
    `mand`        VARCHAR(20)   NULL,
    `hoten`       VARCHAR(100)  NOT NULL,
    `ngaysinh`    DATE          NULL,
    `gioitinh`    VARCHAR(10)   NULL,
    `sodienthoai` VARCHAR(15)   NOT NULL,
    `email`       VARCHAR(100)  NOT NULL,
    `chuyenmon`   VARCHAR(30)   NOT NULL,
    `bangcap`     VARCHAR(250)  NOT NULL,
    `trangthai`   VARCHAR(30)   NOT NULL DEFAULT 'Đang dạy',
    PRIMARY KEY (`magv`),
    UNIQUE KEY `UQ_GIANGVIEN_MAND` (`mand`),
    UNIQUE KEY `UQ_GIANGVIEN_SDT` (`sodienthoai`),
    UNIQUE KEY `UQ_GIANGVIEN_EMAIL` (`email`),
    CONSTRAINT `FK_GIANGVIEN_NGUOIDUNG` FOREIGN KEY (`mand`) REFERENCES `NGUOIDUNG`(`mand`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Bảng NHANVIEN_GIAOVU
CREATE TABLE `NHANVIEN_GIAOVU` (
    `manv_giaovu` VARCHAR(20)   NOT NULL,
    `mand`        VARCHAR(20)   NULL,
    `hoten`       VARCHAR(100)  NOT NULL,
    `sodienthoai` VARCHAR(15)   NOT NULL,
    `email`       VARCHAR(100)  NOT NULL,
    `trangthai`   VARCHAR(30)   NOT NULL DEFAULT 'Đang làm việc',
    PRIMARY KEY (`manv_giaovu`),
    UNIQUE KEY `UQ_GIAOVU_MAND` (`mand`),
    UNIQUE KEY `UQ_GIAOVU_SDT` (`sodienthoai`),
    UNIQUE KEY `UQ_GIAOVU_EMAIL` (`email`),
    CONSTRAINT `FK_GIAOVU_NGUOIDUNG` FOREIGN KEY (`mand`) REFERENCES `NGUOIDUNG`(`mand`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Bảng HOCVIEN
CREATE TABLE `HOCVIEN` (
    `mahv`        VARCHAR(20)   NOT NULL,
    `mand`        VARCHAR(20)   NULL,
    `hoten`       VARCHAR(100)  NOT NULL,
    `ngaysinh`    DATE          NULL,
    `gioitinh`    VARCHAR(10)   NULL,
    `sodienthoai` VARCHAR(15)   NOT NULL,
    `email`       VARCHAR(100)  NULL,
    `diachi`      VARCHAR(250)  NULL,
    `ngaytao`     DATE          NOT NULL,
    PRIMARY KEY (`mahv`),
    UNIQUE KEY `UQ_HOCVIEN_MAND` (`mand`),
    UNIQUE KEY `UQ_HOCVIEN_EMAIL` (`email`),
    CONSTRAINT `FK_HOCVIEN_NGUOIDUNG` FOREIGN KEY (`mand`) REFERENCES `NGUOIDUNG`(`mand`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Bảng LOPHOC
CREATE TABLE `LOPHOC` (
    `malop`         VARCHAR(20)   NOT NULL,
    `tenlop`        VARCHAR(150)  NOT NULL,
    `magiaidoan`    VARCHAR(20)   NOT NULL,
    `maphong`       VARCHAR(20)   NOT NULL,
    `macahoc`       VARCHAR(20)   NOT NULL,
    `magv`          VARCHAR(20)   NOT NULL,
    `ngaykhaigiang` DATE          NOT NULL,
    `ngayketthuc`   DATE          NOT NULL,
    `siso_toida`    INT           NOT NULL DEFAULT 25,
    `siso_hientai`  INT           NOT NULL DEFAULT 0,
    `trangthai`     VARCHAR(30)   NOT NULL DEFAULT 'Đang tuyển sinh',
    PRIMARY KEY (`malop`),
    CONSTRAINT `CK_LOPHOC_SISO` CHECK (`siso_toida` > 0 AND `siso_hientai` >= 0 AND `siso_hientai` <= `siso_toida`),
    CONSTRAINT `CK_LOPHOC_NGAY` CHECK (`ngayketthuc` >= `ngaykhaigiang`),
    CONSTRAINT `FK_LOPHOC_GIAIDOAN` FOREIGN KEY (`magiaidoan`) REFERENCES `GIAIDOAN_LOTRINH`(`magiaidoan`),
    CONSTRAINT `FK_LOPHOC_PHONGHOC` FOREIGN KEY (`maphong`) REFERENCES `PHONGHOC`(`maphong`),
    CONSTRAINT `FK_LOPHOC_CAHOC` FOREIGN KEY (`macahoc`) REFERENCES `CAHOC`(`macahoc`),
    CONSTRAINT `FK_LOPHOC_GIANGVIEN` FOREIGN KEY (`magv`) REFERENCES `GIANGVIEN`(`magv`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Bảng BAIHOC_LOP
CREATE TABLE `BAIHOC_LOP` (
    `mabaihoc`        VARCHAR(30)   NOT NULL,
    `malop`           VARCHAR(20)   NOT NULL,
    `makhung`         VARCHAR(30)   NULL,
    `buoithu`         INT           NOT NULL,
    `ngayhoc_dukien`  DATE          NOT NULL,
    `ngayhoc_thucte`  DATE          NULL,
    `tenbaihoc`       VARCHAR(200)  NOT NULL,
    `kynang_trongtam` VARCHAR(50)   NOT NULL,
    `tomtat_noidung`  VARCHAR(1000) NULL,
    PRIMARY KEY (`mabaihoc`),
    UNIQUE KEY `UQ_BAIHOC_LOP_BUOI` (`malop`, `buoithu`),
    CONSTRAINT `FK_BAIHOC_LOP` FOREIGN KEY (`malop`) REFERENCES `LOPHOC`(`malop`),
    CONSTRAINT `FK_BAIHOC_KHUNG` FOREIGN KEY (`makhung`) REFERENCES `KHUNG_BAIHOC`(`makhung`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Bảng TAILIEU_BAIHOC
CREATE TABLE `TAILIEU_BAIHOC` (
    `matailieu`     VARCHAR(30)   NOT NULL,
    `makhung`       VARCHAR(30)   NULL,
    `mabaihoc`      VARCHAR(30)   NULL,
    `ten_file`      VARCHAR(200)  NOT NULL,
    `loai_file`     VARCHAR(20)   NOT NULL,
    `duongdan_file` VARCHAR(300)  NOT NULL,
    `ngaytao`       DATETIME      NOT NULL,
    PRIMARY KEY (`matailieu`),
    CONSTRAINT `CK_TAILIEU_EXCLUSIVE_ARC` CHECK ((`makhung` IS NOT NULL AND `mabaihoc` IS NULL) OR (`makhung` IS NULL AND `mabaihoc` IS NOT NULL)),
    CONSTRAINT `FK_TAILIEU_KHUNG` FOREIGN KEY (`makhung`) REFERENCES `KHUNG_BAIHOC`(`makhung`),
    CONSTRAINT `FK_TAILIEU_BAIHOC` FOREIGN KEY (`mabaihoc`) REFERENCES `BAIHOC_LOP`(`mabaihoc`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Bảng GHIDANH
CREATE TABLE `GHIDANH` (
    `maghidanh`   VARCHAR(20)   NOT NULL,
    `ngaydangky`  DATE          NOT NULL,
    `mahv`        VARCHAR(20)   NOT NULL,
    `malop`       VARCHAR(20)   NOT NULL,
    `manv_giaovu` VARCHAR(20)   NOT NULL,
    `trangthai`   VARCHAR(30)   NOT NULL DEFAULT 'Đang học',
    `ghichu`      VARCHAR(250)  NULL,
    PRIMARY KEY (`maghidanh`),
    UNIQUE KEY `UQ_GHIDANH_HV_LOP` (`mahv`, `malop`),
    CONSTRAINT `FK_GHIDANH_HOCVIEN` FOREIGN KEY (`mahv`) REFERENCES `HOCVIEN`(`mahv`),
    CONSTRAINT `FK_GHIDANH_LOPHOC` FOREIGN KEY (`malop`) REFERENCES `LOPHOC`(`malop`),
    CONSTRAINT `FK_GHIDANH_GIAOVU` FOREIGN KEY (`manv_giaovu`) REFERENCES `NHANVIEN_GIAOVU`(`manv_giaovu`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. Bảng DANGKY_TUVAN
CREATE TABLE `DANGKY_TUVAN` (
    `maphieu`            VARCHAR(20)   NOT NULL,
    `ngaygui`            DATETIME      NOT NULL,
    `hoten`              VARCHAR(100)  NOT NULL,
    `sodienthoai`        VARCHAR(15)   NULL,
    `email`              VARCHAR(100)  NULL,
    `facebook_zalo`      VARCHAR(150)  NULL,
    `nhucau`             VARCHAR(100)  NOT NULL,
    `makhoahoc_quantam`  VARCHAR(20)   NOT NULL,
    `magiaidoan_quantam` VARCHAR(20)   NULL,
    `noidung_cauhoi`     VARCHAR(1000) NULL,
    `trangthai`          VARCHAR(30)   NOT NULL DEFAULT 'Chờ liên lạc',
    `manv_giaovu`        VARCHAR(20)   NULL,
    `kenh_lienlac`       VARCHAR(30)   NULL,
    `ngaylienlac`        DATETIME      NULL,
    `ghichu_tuvan`       VARCHAR(1000) NULL,
    `mahv_chuyendoi`     VARCHAR(20)   NULL,
    PRIMARY KEY (`maphieu`),
    CONSTRAINT `CK_TUVAN_IT_NHAT_1_KENH` CHECK (`sodienthoai` IS NOT NULL OR `email` IS NOT NULL OR `facebook_zalo` IS NOT NULL),
    CONSTRAINT `FK_TUVAN_KHOAHOC` FOREIGN KEY (`makhoahoc_quantam`) REFERENCES `KHOAHOC`(`makhoahoc`),
    CONSTRAINT `FK_TUVAN_GIAIDOAN` FOREIGN KEY (`magiaidoan_quantam`) REFERENCES `GIAIDOAN_LOTRINH`(`magiaidoan`),
    CONSTRAINT `FK_TUVAN_GIAOVU` FOREIGN KEY (`manv_giaovu`) REFERENCES `NHANVIEN_GIAOVU`(`manv_giaovu`),
    CONSTRAINT `FK_TUVAN_HOCVIEN` FOREIGN KEY (`mahv_chuyendoi`) REFERENCES `HOCVIEN`(`mahv`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. Bảng BAITAP
CREATE TABLE `BAITAP` (
    `mabaitap`       VARCHAR(20)   NOT NULL,
    `mabaihoc`       VARCHAR(30)   NOT NULL,
    `tenbaitap`      VARCHAR(200)  NOT NULL,
    `loai_baitap`    VARCHAR(100)  NOT NULL,
    `noidung_yeucau` VARCHAR(1000) NOT NULL,
    `file_debai`     VARCHAR(255)  NULL,
    `ngaygiao`       DATETIME      NOT NULL,
    `hannop`         DATETIME      NOT NULL,
    PRIMARY KEY (`mabaitap`),
    CONSTRAINT `CK_BAITAP_HANNOP` CHECK (`hannop` >= `ngaygiao`),
    CONSTRAINT `FK_BAITAP_BAIHOC` FOREIGN KEY (`mabaihoc`) REFERENCES `BAIHOC_LOP`(`mabaihoc`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. Bảng BAINOP_HV
CREATE TABLE `BAINOP_HV` (
    `mabainop`      VARCHAR(20)   NOT NULL,
    `mabaitap`      VARCHAR(20)   NOT NULL,
    `mahv`          VARCHAR(20)   NOT NULL,
    `ngaynop`       DATETIME      NOT NULL,
    `file_bailam`   VARCHAR(255)  NOT NULL,
    `ghichu_nop`    VARCHAR(500)  NULL,
    `trangthai_nop` VARCHAR(30)   NOT NULL,
    `nhanxet_gv`    VARCHAR(2000) NULL,
    `ngaynhanxet`   DATETIME      NULL,
    PRIMARY KEY (`mabainop`),
    UNIQUE KEY `UQ_BAINOP_BT_HV` (`mabaitap`, `mahv`),
    CONSTRAINT `FK_BAINOP_BAITAP` FOREIGN KEY (`mabaitap`) REFERENCES `BAITAP`(`mabaitap`),
    CONSTRAINT `FK_BAINOP_HOCVIEN` FOREIGN KEY (`mahv`) REFERENCES `HOCVIEN`(`mahv`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- PHẦN 2: NẠP DỮ LIỆU MẪU THỰC TẾ CHO 16 BẢNG (SEED DATA)
-- =============================================================================

INSERT INTO `KHOAHOC` (`makhoahoc`, `tenkhoahoc`, `hedaotao`, `mota`, `trangthai`) VALUES
('KH-ENG', 'Tiếng Anh TOEIC 2 kỹ năng (Nghe – Đọc)', 'TIENG_ANH_2KN', 'Khóa học luyện thi TOEIC 2 kỹ năng Listening & Reading, bên trong chia thành 02 giai đoạn theo 02 mốc điểm mục tiêu đầu ra: TOEIC 450+ (24 buổi) và TOEIC 650+ (30 buổi).', 'Đang mở'),
('KH-THCB', 'Tin học Văn phòng Chuẩn (Word – Excel – PowerPoint)', 'TIN_HOC_VP', 'Khóa học rèn luyện kỹ năng soạn thảo văn bản hành chính Word, xử lý bảng tính Excel và thiết kế trình chiếu PowerPoint thực hành 100% trên Phòng Máy tính (18 buổi).', 'Đang mở');

INSERT INTO `GIAIDOAN_LOTRINH` (`magiaidoan`, `makhoahoc`, `tenlotrinh`, `loai_phanhe`, `thutu`, `mucdiem_muctieu`, `sobuoi`, `trangthai`) VALUES
('GD-ENG-450', 'KH-ENG', 'Giai đoạn 1: Luyện thi TOEIC Mốc 450+ (Nghe – Đọc nền tảng)', 'GIAI_DOAN', 1, 'TOEIC 450+', 24, 'Đang áp dụng'),
('GD-ENG-650', 'KH-ENG', 'Giai đoạn 2: Luyện thi TOEIC Mốc 650+ (Nghe – Đọc nâng cao)', 'GIAI_DOAN', 2, 'TOEIC 650+', 30, 'Đang áp dụng'),
('LT-THCB', 'KH-THCB', 'Lộ trình chuẩn: Tin học Văn phòng Word – Excel – PowerPoint', 'LO_TRINH_CHUAN', 1, NULL, 18, 'Đang áp dụng');

INSERT INTO `KHUNG_BAIHOC` (`makhung`, `magiaidoan`, `buoithu`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`) VALUES
('KBH-ENG450-01', 'GD-ENG-450', 1, 'Listening Part 1: Mô tả tranh người & vật (Photographs)', 'Listening', 'Chiến thuật nhận diện động từ hành động, giới từ chỉ vị trí và tránh bẫy chủ ngữ trong TOEIC Part 1.'),
('KBH-ENG450-02', 'GD-ENG-450', 2, 'Reading Part 5: Từ loại & Cấu trúc câu cơ bản (Incomplete Sentences)', 'Reading', 'Phân biệt vị trí Danh từ, Động từ, Tính từ, Trạng từ và các hậu tố nhận biết nhanh.'),
('KBH-ENG450-03', 'GD-ENG-450', 3, 'Listening Part 2: Câu hỏi Wh-Questions & Bẫy từ đồng âm', 'Listening', 'Kỹ thuật bắt từ khóa đầu câu (Who, Where, When, Why, How) và nhận diện bẫy từ đồng âm / gần âm.'),
('KBH-ENG450-04', 'GD-ENG-450', 4, 'Reading Part 5 & 6: Thì động từ & Sự hòa hợp Chủ ngữ – Động từ', 'Reading', 'Hệ thống 6 thì trọng tâm trong TOEIC và quy tắc chia động từ theo chủ ngữ số ít/số nhiều.'),
('KBH-ENG650-01', 'GD-ENG-650', 1, 'Listening Part 3: Hội thoại ngắn & Kỹ thuật Paraphrasing', 'Listening', 'Kỹ năng đọc trước câu hỏi (Previewing) và bắt từ đồng nghĩa trong đoạn hội thoại 2-3 người.'),
('KBH-ENG650-02', 'GD-ENG-650', 2, 'Reading Part 7: Đọc hiểu đoạn đơn (Single Passages – Email & Memo)', 'Reading', 'Chiến thuật Skimming & Scanning tìm thông tin chi tiết và suy luận mục đích văn bản.'),
('KBH-ENG650-03', 'GD-ENG-650', 3, 'Listening Part 4: Bài nói ngắn (Short Talks – Announcements & Voicemails)', 'Listening', 'Xử lý câu hỏi suy luận người nói/người nghe và câu hỏi gắn bảng biểu (Graphic Questions).'),
('KBH-THCB-01', 'LT-THCB', 1, 'Microsoft Word: Định dạng văn bản hành chính & Thiết lập Tab, Styles', 'Word', 'Chuẩn hóa trang in A4, căn lề Nghị định 30, tạo mục lục tự động bằng Heading Styles.'),
('KBH-THCB-02', 'LT-THCB', 2, 'Microsoft Excel: Nhập liệu chuẩn & Các hàm thống kê IF, SUMIFS, COUNTIFS', 'Excel', 'Quy tắc địa chỉ tương đối/tuyệt đối ($A$1) và ứng dụng hàm thống kê có điều kiện.'),
('KBH-THCB-03', 'LT-THCB', 3, 'Microsoft Excel: Hàm dò tìm VLOOKUP, HLOOKUP, INDEX – MATCH', 'Excel', 'Kết hợp VLOOKUP với LEFT/RIGHT/MID, xử lý lỗi #N/A và dò tìm 2 chiều với INDEX-MATCH.'),
('KBH-THCB-04', 'LT-THCB', 4, 'Microsoft PowerPoint: Thiết kế Slide Master, Hiệu ứng & Trình chiếu chuyên nghiệp', 'PowerPoint', 'Xây dựng bố cục đồng nhất bằng Slide Master, chèn biểu đồ và hiệu ứng chuyển cảnh tinh gọn.');

INSERT INTO `PHONGHOC` (`maphong`, `tenphong`, `loaiphong`, `succhua`, `trangthai`) VALUES
('P101', 'Phòng Lý thuyết 101 (Tầng 1)', 'PHONG_LT', 25, 'Hoạt động'),
('P102', 'Phòng Lý thuyết 102 (Tầng 1)', 'PHONG_LT', 25, 'Hoạt động'),
('PM201', 'Phòng Thực hành Máy tính 201 (Tầng 2)', 'PHONG_MAY', 25, 'Hoạt động'),
('PM202', 'Phòng Thực hành Máy tính 202 (Tầng 2)', 'PHONG_MAY', 25, 'Hoạt động');

INSERT INTO `CAHOC` (`macahoc`, `tencahoc`, `cacthu`, `khunggio`, `sobuoi_tuan`) VALUES
('CA-246-SANG', 'Ca Sáng Thứ 2-4-6 (08:00–10:00)', '2-4-6', '08:00–10:00', 3),
('CA-246-CHIEU', 'Ca Chiều Thứ 2-4-6 (14:00–16:00)', '2-4-6', '14:00–16:00', 3),
('CA-246-TOI', 'Ca Tối Thứ 2-4-6 (18:00–20:00)', '2-4-6', '18:00–20:00', 3),
('CA-357-SANG', 'Ca Sáng Thứ 3-5-7 (08:00–10:00)', '3-5-7', '08:00–10:00', 3),
('CA-357-TOI', 'Ca Tối Thứ 3-5-7 (18:00–20:00)', '3-5-7', '18:00–20:00', 3);

INSERT INTO `NGUOIDUNG` (`mand`, `tendangnhap`, `matkhau_hash`, `vaitro`, `trangthai`) VALUES
('ND-ADMIN', 'admin', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'QUAN_TRI', 'Hoạt động'),
('ND-GVU01', 'giaovu.mai', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'GIAO_VU', 'Hoạt động'),
('ND-GVU02', 'giaovu.lan', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'GIAO_VU', 'Hoạt động'),
('ND-GV001', 'gv.hung', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'GIANG_VIEN', 'Hoạt động'),
('ND-GV002', 'gv.thao', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'GIANG_VIEN', 'Hoạt động'),
('ND-GV003', 'gv.tuan', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'GIANG_VIEN', 'Hoạt động'),
('ND-HV001', 'hv.minhanh', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động'),
('ND-HV002', 'hv.quockhanh', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động'),
('ND-HV003', 'hv.minhkhoi', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động'),
('ND-HV004', 'hv.baongoc', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động'),
('ND-HV015', 'hv.hoangnam', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động'),
('ND-HV016', 'hv.thanhha', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 'HOC_VIEN', 'Hoạt động');

INSERT INTO `GIANGVIEN` (`magv`, `mand`, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `chuyenmon`, `bangcap`, `trangthai`) VALUES
('GV001', 'ND-GV001', 'ThS. Nguyễn Văn Hùng', '1990-05-14', 'Nam', '0908112233', 'hung.nv@trungtam.edu.vn', 'TIENG_ANH', 'Thạc sĩ TESOL, Chứng chỉ TOEIC 965/990', 'Đang dạy'),
('GV002', 'ND-GV002', 'Cô Lê Thị Thanh Thảo', '1993-08-20', 'Nữ', '0909334455', 'thao.ltt@trungtam.edu.vn', 'TIENG_ANH', 'Cử nhân Sư phạm Anh, Chứng chỉ TOEIC 950/990', 'Đang dạy'),
('GV003', 'ND-GV003', 'ThS. Trần Minh Tuấn', '1991-11-02', 'Nam', '0918556677', 'tuan.tm@trungtam.edu.vn', 'TIN_HOC', 'Thạc sĩ CNTT, Chứng chỉ MOS Master (Word, Excel, PowerPoint)', 'Đang dạy');

INSERT INTO `NHANVIEN_GIAOVU` (`manv_giaovu`, `mand`, `hoten`, `sodienthoai`, `email`, `trangthai`) VALUES
('NV01', 'ND-GVU01', 'Cô Trần Thị Mai', '0903889900', 'mai.tt@trungtam.edu.vn', 'Đang làm việc'),
('NV02', 'ND-GVU02', 'Cô Phạm Ngọc Lan', '0903776655', 'lan.pn@trungtam.edu.vn', 'Đang làm việc');

INSERT INTO `HOCVIEN` (`mahv`, `mand`, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `diachi`, `ngaytao`) VALUES
('HV001', 'ND-HV001', 'Trần Ngọc Minh Anh', '2004-03-18', 'Nữ', '0938112233', 'minhanh.tran@gmail.com', 'Nguyễn Thị Minh Khai, Quận 1, TP.HCM', '2026-09-01'),
('HV002', 'ND-HV002', 'Phạm Quốc Khánh', '2004-07-22', 'Nam', '0938223344', 'quockhanh.pham@gmail.com', 'Lê Văn Sỹ, Quận 3, TP.HCM', '2026-09-01'),
('HV003', 'ND-HV003', 'Đỗ Minh Khôi', '2004-02-14', 'Nam', '0938556677', 'minhkhoi.do@gmail.com', 'Điện Biên Phủ, Bình Thạnh, TP.HCM', '2026-10-15'),
('HV004', 'ND-HV004', 'Võ Thị Bảo Ngọc', '2004-09-25', 'Nữ', '0938667788', 'baongoc.vo@gmail.com', 'Nguyễn Văn Cừ, Quận 5, TP.HCM', '2026-10-16'),
('HV015', 'ND-HV015', 'Lê Hoàng Nam', '2004-10-12', 'Nam', '0912345678', 'hoangnam.le@gmail.com', 'Nguyễn Thị Thập, Quận 7, TP.HCM', '2026-10-01'),
('HV016', 'ND-HV016', 'Nguyễn Thị Thanh Hà', '2004-06-05', 'Nữ', '0977112233', 'thanhha.nt@gmail.com', 'Phạm Hùng, Bình Chánh, TP.HCM', '2026-10-02');

INSERT INTO `LOPHOC` (`malop`, `tenlop`, `magiaidoan`, `maphong`, `macahoc`, `magv`, `ngaykhaigiang`, `ngayketthuc`, `siso_toida`, `siso_hientai`, `trangthai`) VALUES
('LOP-ENG-01', 'Lớp TOEIC 450+ Khóa 01 (Tối 2-4-6)', 'GD-ENG-450', 'P101', 'CA-246-TOI', 'GV001', '2026-10-05', '2026-11-27', 25, 3, 'Đang học'),
('LOP-ENG-02', 'Lớp TOEIC 650+ Khóa 01 (Tối 3-5-7)', 'GD-ENG-650', 'P102', 'CA-357-TOI', 'GV002', '2026-11-17', '2027-01-23', 25, 2, 'Đang tuyển sinh'),
('LOP-THVP-01', 'Lớp Tin học Văn phòng Chuẩn K01 (Tối 3-5-7)', 'LT-THCB', 'PM201', 'CA-357-TOI', 'GV003', '2026-10-06', '2026-11-14', 25, 2, 'Đang học');

INSERT INTO `BAIHOC_LOP` (`mabaihoc`, `malop`, `makhung`, `buoithu`, `ngayhoc_dukien`, `ngayhoc_thucte`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`) VALUES
('BHL-ENG01-01', 'LOP-ENG-01', 'KBH-ENG450-01', 1, '2026-10-05', '2026-10-05', 'Listening Part 1: Mô tả tranh người & vật (Photographs)', 'Listening', 'Đã hoàn thành lý thuyết & luyện nghe 20 tranh mẫu tại phòng P101.'),
('BHL-ENG01-02', 'LOP-ENG-01', 'KBH-ENG450-02', 2, '2026-10-07', '2026-10-07', 'Reading Part 5: Từ loại & Cấu trúc câu cơ bản (Incomplete Sentences)', 'Reading', 'Đã giải 30 câu trắc nghiệm từ loại Part 5 và chữa chi tiết các hậu tố.'),
('BHL-ENG01-03', 'LOP-ENG-01', 'KBH-ENG450-03', 3, '2026-10-09', '2026-10-09', 'Listening Part 2: Câu hỏi Wh-Questions & Bẫy từ đồng âm', 'Listening', 'Luyện phản xạ 25 câu hỏi Part 2, đính kèm Audio + Handout và giao bài tập BT-ENG01-03.'),
('BHL-ENG01-04', 'LOP-ENG-01', 'KBH-ENG450-04', 4, '2026-10-12', '2026-10-12', 'Reading Part 5 & 6: Thì động từ & Sự hòa hợp Chủ ngữ – Động từ', 'Reading', 'Ôn tập 6 thì TOEIC trọng tâm và làm Mini-Test Part 5 & 6.'),
('BHL-ENG02-01', 'LOP-ENG-02', 'KBH-ENG650-01', 1, '2026-11-17', NULL, 'Listening Part 3: Hội thoại ngắn & Kỹ thuật Paraphrasing', 'Listening', 'Buổi học khai giảng dự kiến của lớp TOEIC 650+.'),
('BHL-THVP01-01', 'LOP-THVP-01', 'KBH-THCB-01', 1, '2026-10-06', '2026-10-06', 'Microsoft Word: Định dạng văn bản hành chính & Thiết lập Tab, Styles', 'Word', 'Thực hành soạn thảo công văn và tạo mục lục tự động trên Phòng máy PM201.'),
('BHL-THVP01-02', 'LOP-THVP-01', 'KBH-THCB-02', 2, '2026-10-08', '2026-10-08', 'Microsoft Excel: Nhập liệu chuẩn & Các hàm thống kê IF, SUMIFS, COUNTIFS', 'Excel', 'Thực hành hàm thống kê doanh số nhiều điều kiện trên Excel.'),
('BHL-THVP01-03', 'LOP-THVP-01', 'KBH-THCB-03', 3, '2026-10-10', '2026-10-10', 'Microsoft Excel: Hàm dò tìm VLOOKUP, HLOOKUP, INDEX – MATCH', 'Excel', 'Thực hành hàm dò tìm trên Phòng máy PM201, đính kèm Slide + File mẫu và giao bài tập BT-THVP01-03.');

INSERT INTO `TAILIEU_BAIHOC` (`matailieu`, `makhung`, `mabaihoc`, `ten_file`, `loai_file`, `duongdan_file`, `ngaytao`) VALUES
('TL-KHUNG-01', 'KBH-ENG450-01', NULL, 'Audio_Mau_TOEIC_Part1_Photographs.mp3', '.mp3', '/files/khung/Audio_Mau_TOEIC_Part1_Photographs.mp3', '2026-09-01 08:00:00'),
('TL-KHUNG-02', 'KBH-ENG450-01', NULL, 'Handout_TuVung_DongTuHanhDong_Part1.pdf', '.pdf', '/files/khung/Handout_TuVung_DongTuHanhDong_Part1.pdf', '2026-09-01 08:02:00'),
('TL-KHUNG-03', 'KBH-ENG450-03', NULL, 'Audio_Mau_TOEIC_Part2_WhQuestions.mp3', '.mp3', '/files/khung/Audio_Mau_TOEIC_Part2_WhQuestions.mp3', '2026-09-01 08:05:00'),
('TL-KHUNG-04', 'KBH-ENG450-03', NULL, 'Slide_ChienThuat_Part2_Homophones.pdf', '.pdf', '/files/khung/Slide_ChienThuat_Part2_Homophones.pdf', '2026-09-01 08:06:00'),
('TL-KHUNG-05', 'KBH-THCB-03', NULL, 'Slide_Chuan_VLOOKUP_INDEX_MATCH.pptx', '.pptx', '/files/khung/Slide_Chuan_VLOOKUP_INDEX_MATCH.pptx', '2026-09-02 09:00:00'),
('TL-KHUNG-06', 'KBH-THCB-03', NULL, 'BaiMau_ThucHanh_VLOOKUP.xlsx', '.xlsx', '/files/khung/BaiMau_ThucHanh_VLOOKUP.xlsx', '2026-09-02 09:05:00'),
('TL-LOP-01', NULL, 'BHL-ENG01-01', 'Track01_Part1_20Photos_Practice.mp3', '.mp3', '/files/lop/LOP-ENG-01/Track01_Part1_20Photos_Practice.mp3', '2026-10-05 17:30:00'),
('TL-LOP-02', NULL, 'BHL-ENG01-01', 'DeIn_20Tranh_Listening_Part1_Buoi1.pdf', '.pdf', '/files/lop/LOP-ENG-01/DeIn_20Tranh_Listening_Part1_Buoi1.pdf', '2026-10-05 17:32:00'),
('TL-LOP-03', NULL, 'BHL-ENG01-03', 'Track03_Part2_WhQuestions_Full.mp3', '.mp3', '/files/lop/LOP-ENG-01/Track03_Part2_WhQuestions_Full.mp3', '2026-10-09 17:30:00'),
('TL-LOP-04', NULL, 'BHL-ENG01-03', 'Handout_Transcript_And_TrapWords_Buoi3.pdf', '.pdf', '/files/lop/LOP-ENG-01/Handout_Transcript_And_TrapWords_Buoi3.pdf', '2026-10-09 17:32:00'),
('TL-LOP-05', NULL, 'BHL-THVP01-03', 'Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx', '.pptx', '/files/lop/LOP-THVP-01/Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx', '2026-10-10 17:15:00'),
('TL-LOP-06', NULL, 'BHL-THVP01-03', 'DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx', '.xlsx', '/files/lop/LOP-THVP-01/DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx', '2026-10-10 17:16:00');

INSERT INTO `GHIDANH` (`maghidanh`, `ngaydangky`, `mahv`, `malop`, `manv_giaovu`, `trangthai`, `ghichu`) VALUES
('GD-2026-0101', '2026-09-25', 'HV001', 'LOP-ENG-01', 'NV01', 'Đang học', 'Đã chuyển khoản học phí 2.800.000đ; [x] Sĩ số hợp lệ; [x] Không trùng Ca học cố định.'),
('GD-2026-0102', '2026-09-26', 'HV002', 'LOP-ENG-01', 'NV01', 'Đang học', 'Đã chuyển khoản học phí 2.800.000đ; [x] Sĩ số hợp lệ; [x] Không trùng Ca học cố định.'),
('GD-2026-0115', '2026-10-01', 'HV015', 'LOP-ENG-01', 'NV01', 'Đang học', 'Chuyển đổi từ phiếu tư vấn TV-2026-008 (Đã CK 2.800.000đ): Xếp lớp TOEIC 450+ Ca Tối 2-4-6 Phòng P101.'),
('GD-2026-0116', '2026-10-15', 'HV003', 'LOP-ENG-02', 'NV02', 'Đang học', 'Đã chuyển khoản học phí 3.500.000đ: Xếp lớp TOEIC 650+ Ca Tối 3-5-7 Phòng P102.'),
('GD-2026-0117', '2026-10-16', 'HV004', 'LOP-ENG-02', 'NV02', 'Đang học', 'Đã chuyển khoản học phí 3.500.000đ: Xếp lớp TOEIC 650+ Ca Tối 3-5-7 Phòng P102.'),
('GD-2026-0118', '2026-10-02', 'HV001', 'LOP-THVP-01', 'NV01', 'Đang học', 'Đã chuyển khoản 2.200.000đ - Học đồng thời Tiếng Anh (Tối 2-4-6) và Tin học (Tối 3-5-7).'),
('GD-2026-0119', '2026-10-03', 'HV016', 'LOP-THVP-01', 'NV02', 'Đang học', 'Đã chuyển khoản học phí 2.200.000đ; [x] Sĩ số hợp lệ; [x] Không trùng Ca học cố định.');

INSERT INTO `DANGKY_TUVAN` (`maphieu`, `ngaygui`, `hoten`, `sodienthoai`, `email`, `facebook_zalo`, `nhucau`, `makhoahoc_quantam`, `magiaidoan_quantam`, `noidung_cauhoi`, `trangthai`, `manv_giaovu`, `kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`, `mahv_chuyendoi`) VALUES
('TV-2026-008', '2026-10-01 09:15:00', 'Lê Hoàng Nam', '0912345678', 'hoangnam.le@gmail.com', 'Zalo: 0912345678', 'Tư vấn lộ trình TOEIC', 'KH-ENG', 'GD-ENG-450', 'Mình mất gốc tiếng Anh muốn đạt mốc TOEIC 450+ để xét tốt nghiệp thì học lớp tối 2-4-6 còn chỗ không ạ?', 'Đã liên lạc', 'NV01', 'Zalo', '2026-10-01 10:05:00', 'Đã liên hệ qua Zalo 0912345678 tư vấn Giai đoạn 1 TOEIC 450+ (24 buổi), khách đồng ý học lớp LOP-ENG-01 và đã chuyển đổi thành học viên HV015.', 'HV015'),
('TV-2026-009', '2026-11-12 14:20:00', 'Đặng Ngọc Minh Anh', NULL, 'minhanh.dang@gmail.com', 'fb.com/minhanh.dang26', 'Hỏi lịch khai giảng', 'KH-ENG', 'GD-ENG-650', 'Em đã có nền 450+, muốn hỏi lịch khai giảng Giai đoạn 2 TOEIC 650+ buổi tối 3-5-7.', 'Chờ liên lạc', NULL, NULL, NULL, NULL, NULL),
('TV-2026-010', '2026-11-13 16:45:00', 'Võ Quốc Huy', '0987654321', NULL, 'Zalo: 0987654321', 'Tư vấn Tin học VP', 'KH-THCB', 'LT-THCB', 'Trung tâm cho mình hỏi khóa Tin học văn phòng có được thực hành 1 người 1 máy tính không?', 'Chờ liên lạc', NULL, NULL, NULL, NULL, NULL);

INSERT INTO `BAITAP` (`mabaitap`, `mabaihoc`, `tenbaitap`, `loai_baitap`, `noidung_yeucau`, `file_debai`, `ngaygiao`, `hannop`) VALUES
('BT-ENG01-03', 'BHL-ENG01-03', 'Bài tập rèn luyện Buổi 3: Nghe 25 câu hỏi TOEIC Part 2 & Giải thích bẫy từ đồng âm', 'Luyện nghe TOEIC (Listening)', 'Học viên nghe file Audio đính kèm, điền đáp án A/B/C cho 25 câu hỏi Part 2 và ghi chú lại các cặp từ đồng âm/gần âm xuất hiện trong câu.', 'DeBai_BT_ENG01_03_Part2_25Cau.pdf', '2026-10-09 20:15:00', '2026-10-11 23:59:00'),
('BT-THVP01-03', 'BHL-THVP01-03', 'Bài tập thực hành Buổi 3: Lập công thức VLOOKUP & INDEX-MATCH cho Bảng tính lương', 'Thực hành Excel (.xlsx)', 'Hoàn thiện các cột Phụ cấp chức vụ, Đơn giá theo ngạch bậc bằng hàm VLOOKUP kết hợp IF và xử lý lỗi #N/A.', 'BaiTap_Excel_Buoi3_VLOOKUP.xlsx', '2026-10-10 20:15:00', '2026-10-13 23:59:00');

INSERT INTO `BAINOP_HV` (`mabainop`, `mabaitap`, `mahv`, `ngaynop`, `file_bailam`, `ghichu_nop`, `trangthai_nop`, `nhanxet_gv`, `ngaynhanxet`) VALUES
('BN-2026-001', 'BT-ENG01-03', 'HV001', '2026-10-11 19:30:00', 'TranNgocMinhAnh_BT_ENG01_03_Part2.docx', 'Em nộp bài tập nghe buổi 3 đúng hạn ạ.', 'Đúng hạn', 'Em đạt 22/25 câu rất tốt! Cần lưu ý Câu 14 và Câu 19: câu hỏi bắt đầu bằng "Where" nhưng đáp án đúng dùng cách trả lời gián tiếp "Ask Ms. Parker", em bị mắc bẫy từ đồng âm "wear / where" ở đáp án A. Hãy nghe lại Track 03 phút 04:15 nhé.', '2026-10-12 09:00:00'),
('BN-2026-002', 'BT-ENG01-03', 'HV015', '2026-10-12 08:45:00', 'LeHoangNam_BT_ENG01_03_Part2.docx', 'Em xin phép nộp trễ do tối qua mất mạng ạ.', 'Trễ hạn', 'Em làm đúng 18/25 câu. Các câu hỏi "When" và "Who" em bắt từ khóa tốt, tuy nhiên còn sai 4 câu hỏi "Why" do chưa nhận ra cấu trúc chỉ mục đích "To + V0". Em xem lại file Handout trang 3 thầy đã khoanh kỹ.', '2026-10-12 10:15:00'),
('BN-2026-003', 'BT-THVP01-03', 'HV001', '2026-10-13 21:10:00', 'TranNgocMinhAnh_BT_THVP01_03_VLOOKUP.xlsx', 'Em nộp file thực hành VLOOKUP buổi 3 (chưa chấm nên vẫn có thể nộp lại).', 'Đúng hạn', NULL, NULL);

SET FOREIGN_KEY_CHECKS = 1;
