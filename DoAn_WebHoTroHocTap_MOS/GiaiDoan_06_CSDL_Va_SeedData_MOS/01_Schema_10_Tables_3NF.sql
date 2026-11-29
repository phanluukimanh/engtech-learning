-- =============================================================================
-- ĐỒ ÁN: XÂY DỰNG WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS
-- Sinh viên thực hiện: Phan Lưu Kim Anh - MSSV: DH52300071
-- Giảng viên hướng dẫn: Thạc sĩ Trịnh Thanh Duy
-- Tệp: 01_Schema_10_Tables_3NF.sql
-- Mô tả: Kịch bản khởi tạo 10 bảng CSDL chuẩn 3NF trên MySQL (InnoDB, utf8mb4)
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `web_hotro_hoctap_mos`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `web_hotro_hoctap_mos`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `BAINOP_HV`;
DROP TABLE IF EXISTS `BAITAP`;
DROP TABLE IF EXISTS `TAILIEU_BAIHOC`;
DROP TABLE IF EXISTS `BAIHOC_LOP`;
DROP TABLE IF EXISTS `GHIDANH`;
DROP TABLE IF EXISTS `LOPHOC`;
DROP TABLE IF EXISTS `KHOAHOC`;
DROP TABLE IF EXISTS `HOCVIEN`;
DROP TABLE IF EXISTS `GIANGVIEN`;
DROP TABLE IF EXISTS `NGUOIDUNG`;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Bảng NGUOIDUNG (Tài khoản đăng nhập & Phân quyền 03 vai trò)
CREATE TABLE `NGUOIDUNG` (
  `mand` VARCHAR(20) NOT NULL,
  `tendangnhap` VARCHAR(50) NOT NULL,
  `matkhau_hash` VARCHAR(255) NOT NULL,
  `vaitro` VARCHAR(30) NOT NULL,
  `trangthai` VARCHAR(30) NOT NULL DEFAULT 'Hoạt động',
  PRIMARY KEY (`mand`),
  UNIQUE KEY `UQ_NGUOIDUNG_USERNAME` (`tendangnhap`),
  CONSTRAINT `CK_NGUOIDUNG_VAITRO` CHECK (`vaitro` IN ('QUAN_TRI', 'GIANG_VIEN', 'HOC_VIEN'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Bảng GIANGVIEN (Hồ sơ Giảng viên dạy Tin học Văn phòng chuẩn MOS)
CREATE TABLE `GIANGVIEN` (
  `magv` VARCHAR(20) NOT NULL,
  `mand` VARCHAR(20) NULL,
  `hoten` VARCHAR(100) NOT NULL,
  `ngaysinh` DATE NULL,
  `gioitinh` VARCHAR(10) NULL,
  `sodienthoai` VARCHAR(15) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `bangcap` VARCHAR(250) NOT NULL,
  `trangthai` VARCHAR(30) NOT NULL DEFAULT 'Đang dạy',
  PRIMARY KEY (`magv`),
  UNIQUE KEY `UQ_GIANGVIEN_MAND` (`mand`),
  UNIQUE KEY `UQ_GIANGVIEN_EMAIL` (`email`),
  CONSTRAINT `FK_GIANGVIEN_NGUOIDUNG` FOREIGN KEY (`mand`) REFERENCES `NGUOIDUNG`(`mand`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Bảng HOCVIEN (Hồ sơ Học viên theo học các lớp MOS)
CREATE TABLE `HOCVIEN` (
  `mahv` VARCHAR(20) NOT NULL,
  `mand` VARCHAR(20) NULL,
  `hoten` VARCHAR(100) NOT NULL,
  `ngaysinh` DATE NULL,
  `gioitinh` VARCHAR(10) NULL,
  `sodienthoai` VARCHAR(15) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `diachi` VARCHAR(250) NULL,
  `ngaytao` DATE NOT NULL,
  PRIMARY KEY (`mahv`),
  UNIQUE KEY `UQ_HOCVIEN_MAND` (`mand`),
  UNIQUE KEY `UQ_HOCVIEN_EMAIL` (`email`),
  CONSTRAINT `FK_HOCVIEN_NGUOIDUNG` FOREIGN KEY (`mand`) REFERENCES `NGUOIDUNG`(`mand`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Bảng KHOAHOC (Danh mục 03 Môn học Tin học Văn phòng chuẩn MOS)
CREATE TABLE `KHOAHOC` (
  `makhoahoc` VARCHAR(20) NOT NULL,
  `tenkhoahoc` VARCHAR(150) NOT NULL,
  `phienban_office` VARCHAR(30) NOT NULL DEFAULT 'Office 2019 / 365',
  `sobuoi` INT NOT NULL DEFAULT 6,
  `mota` VARCHAR(500) NULL,
  `trangthai` VARCHAR(30) NOT NULL DEFAULT 'Đang mở',
  PRIMARY KEY (`makhoahoc`),
  UNIQUE KEY `UQ_KHOAHOC_TEN` (`tenkhoahoc`),
  CONSTRAINT `CK_KHOAHOC_SOBUOI` CHECK (`sobuoi` > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Bảng LOPHOC (Lớp học mở theo từng môn MOS & Giảng viên phụ trách)
CREATE TABLE `LOPHOC` (
  `malop` VARCHAR(20) NOT NULL,
  `tenlop` VARCHAR(150) NOT NULL,
  `makhoahoc` VARCHAR(20) NOT NULL,
  `magv` VARCHAR(20) NOT NULL,
  `lichhoc` VARCHAR(100) NOT NULL,
  `ngaykhaigiang` DATE NOT NULL,
  `ngayketthuc` DATE NOT NULL,
  `siso_toida` INT NOT NULL DEFAULT 25,
  `siso_hientai` INT NOT NULL DEFAULT 0,
  `trangthai` VARCHAR(30) NOT NULL DEFAULT 'Đang học',
  PRIMARY KEY (`malop`),
  CONSTRAINT `CK_LOPHOC_SISO` CHECK (`siso_toida` > 0 AND `siso_hientai` >= 0 AND `siso_hientai` <= `siso_toida`),
  CONSTRAINT `CK_LOPHOC_NGAY` CHECK (`ngayketthuc` >= `ngaykhaigiang`),
  CONSTRAINT `FK_LOPHOC_KHOAHOC` FOREIGN KEY (`makhoahoc`) REFERENCES `KHOAHOC`(`makhoahoc`),
  CONSTRAINT `FK_LOPHOC_GIANGVIEN` FOREIGN KEY (`magv`) REFERENCES `GIANGVIEN`(`magv`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Bảng GHIDANH (Danh sách Học viên trong từng Lớp học MOS)
CREATE TABLE `GHIDANH` (
  `maghidanh` VARCHAR(20) NOT NULL,
  `ngaydangky` DATE NOT NULL,
  `mahv` VARCHAR(20) NOT NULL,
  `malop` VARCHAR(20) NOT NULL,
  `trangthai` VARCHAR(30) NOT NULL DEFAULT 'Đang học',
  `ghichu` VARCHAR(250) NULL,
  PRIMARY KEY (`maghidanh`),
  UNIQUE KEY `UQ_GHIDANH_HV_LOP` (`mahv`, `malop`),
  CONSTRAINT `FK_GHIDANH_HOCVIEN` FOREIGN KEY (`mahv`) REFERENCES `HOCVIEN`(`mahv`),
  CONSTRAINT `FK_GHIDANH_LOPHOC` FOREIGN KEY (`malop`) REFERENCES `LOPHOC`(`malop`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Bảng BAIHOC_LOP (Lộ trình các buổi học chuyên đề & Sổ điểm danh buổi học)
CREATE TABLE `BAIHOC_LOP` (
  `mabaihoc` VARCHAR(30) NOT NULL,
  `malop` VARCHAR(20) NOT NULL,
  `buoithu` INT NOT NULL,
  `ngayhoc_dukien` DATE NOT NULL,
  `ngayhoc_thucte` DATE NULL,
  `tenbaihoc` VARCHAR(200) NOT NULL,
  `kynang_trongtam` VARCHAR(50) NOT NULL,
  `tomtat_noidung` VARCHAR(1000) NULL,
  PRIMARY KEY (`mabaihoc`),
  CONSTRAINT `FK_BAIHOC_LOPHOC` FOREIGN KEY (`malop`) REFERENCES `LOPHOC`(`malop`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Bảng TAILIEU_BAIHOC (Kho tập tin thực hành mẫu .docx/.xlsx/.pptx, đề .pdf, audio .mp3)
CREATE TABLE `TAILIEU_BAIHOC` (
  `matailieu` VARCHAR(30) NOT NULL,
  `mabaihoc` VARCHAR(30) NOT NULL,
  `ten_file` VARCHAR(200) NOT NULL,
  `loai_file` VARCHAR(20) NOT NULL,
  `duongdan_file` VARCHAR(300) NOT NULL,
  `ngaytao` DATETIME NOT NULL,
  PRIMARY KEY (`matailieu`),
  CONSTRAINT `FK_TAILIEU_BAIHOC` FOREIGN KEY (`mabaihoc`) REFERENCES `BAIHOC_LOP`(`mabaihoc`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Bảng BAITAP (Đề bài tập thực hành MOS giao theo từng buổi học)
CREATE TABLE `BAITAP` (
  `mabaitap` VARCHAR(20) NOT NULL,
  `mabaihoc` VARCHAR(30) NOT NULL,
  `tenbaitap` VARCHAR(200) NOT NULL,
  `loai_baitap` VARCHAR(100) NOT NULL,
  `noidung_yeucau` VARCHAR(1000) NOT NULL,
  `file_debai` VARCHAR(255) NULL,
  `ngaygiao` DATETIME NOT NULL,
  `hannop` DATETIME NOT NULL,
  PRIMARY KEY (`mabaitap`),
  CONSTRAINT `CK_BAITAP_HANNOP` CHECK (`hannop` >= `ngaygiao`),
  CONSTRAINT `FK_BAITAP_BAIHOC` FOREIGN KEY (`mabaihoc`) REFERENCES `BAIHOC_LOP`(`mabaihoc`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Bảng BAINOP_HV (Bài làm trực tuyến của học viên, điểm số 0-10 & nhận xét sửa bài)
CREATE TABLE `BAINOP_HV` (
  `mabainop` VARCHAR(20) NOT NULL,
  `mabaitap` VARCHAR(20) NOT NULL,
  `mahv` VARCHAR(20) NOT NULL,
  `ngaynop` DATETIME NOT NULL,
  `file_bailam` VARCHAR(255) NOT NULL,
  `ghichu_nop` VARCHAR(500) NULL,
  `trangthai_nop` VARCHAR(30) NOT NULL,
  `diemso` DECIMAL(4,1) NULL,
  `nhanxet_gv` VARCHAR(2000) NULL,
  `ngaynhanxet` DATETIME NULL,
  PRIMARY KEY (`mabainop`),
  UNIQUE KEY `UQ_BAINOP_BT_HV` (`mabaitap`, `mahv`),
  CONSTRAINT `CK_BAINOP_DIEM` CHECK (`diemso` IS NULL OR (`diemso` >= 0.0 AND `diemso` <= 10.0)),
  CONSTRAINT `FK_BAINOP_BAITAP` FOREIGN KEY (`mabaitap`) REFERENCES `BAITAP`(`mabaitap`),
  CONSTRAINT `FK_BAINOP_HOCVIEN` FOREIGN KEY (`mahv`) REFERENCES `HOCVIEN`(`mahv`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
