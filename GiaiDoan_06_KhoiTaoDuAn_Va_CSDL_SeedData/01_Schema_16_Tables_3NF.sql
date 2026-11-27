-- =============================================================================
-- ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
-- Trung tâm Ngoại ngữ & Tin học Văn phòng
-- Tệp: 01_Schema_16_Tables_3NF.sql (Kịch bản khởi tạo 16 bảng CSDL chuẩn 1NF–3NF)
-- =============================================================================

-- 1. Bảng KHOAHOC (Danh mục đúng 02 Khóa học)
CREATE TABLE KHOAHOC (
    makhoahoc       VARCHAR(20)     PRIMARY KEY,
    tenkhoahoc      NVARCHAR(150)   NOT NULL UNIQUE,
    hedaotao        VARCHAR(30)     NOT NULL CHECK (hedaotao IN ('TIENG_ANH_2KN', 'TIN_HOC_VP')),
    mota            NVARCHAR(500)   NULL,
    trangthai       NVARCHAR(30)    NOT NULL DEFAULT N'Đang mở' CHECK (trangthai IN (N'Đang mở', N'Tạm ngưng'))
);

-- 2. Bảng GIAIDOAN_LOTRINH (02 Giai đoạn TOEIC của KH-ENG & 01 Lộ trình chuẩn của KH-THCB)
CREATE TABLE GIAIDOAN_LOTRINH (
    magiaidoan      VARCHAR(20)     PRIMARY KEY,
    makhoahoc       VARCHAR(20)     NOT NULL,
    tenlotrinh      NVARCHAR(150)   NOT NULL,
    loai_phanhe     VARCHAR(30)     NOT NULL CHECK (loai_phanhe IN ('GIAI_DOAN', 'LO_TRINH_CHUAN')),
    thutu           INT             NOT NULL CHECK (thutu >= 1),
    mucdiem_muctieu VARCHAR(30)     NULL,
    sobuoi          INT             NOT NULL CHECK (sobuoi > 0),
    trangthai       NVARCHAR(30)    NOT NULL DEFAULT N'Đang áp dụng',
    CONSTRAINT UQ_GIAIDOAN_KHOA_THUTU UNIQUE (makhoahoc, thutu),
    CONSTRAINT FK_GIAIDOAN_KHOAHOC FOREIGN KEY (makhoahoc) REFERENCES KHOAHOC(makhoahoc)
);

-- 3. Bảng KHUNG_BAIHOC (Khung Bài học chuẩn Buổi 1..N theo Giai đoạn / Lộ trình)
CREATE TABLE KHUNG_BAIHOC (
    makhung         VARCHAR(30)     PRIMARY KEY,
    magiaidoan      VARCHAR(20)     NOT NULL,
    buoithu         INT             NOT NULL CHECK (buoithu >= 1),
    tenbaihoc       NVARCHAR(200)   NOT NULL,
    kynang_trongtam VARCHAR(50)     NOT NULL CHECK (kynang_trongtam IN ('Listening', 'Reading', 'Listening & Reading', 'Word', 'Excel', 'PowerPoint', 'Word & Excel & PowerPoint')),
    tomtat_noidung  NVARCHAR(1000)  NULL,
    CONSTRAINT UQ_KHUNG_GIAIDOAN_BUOI UNIQUE (magiaidoan, buoithu),
    CONSTRAINT FK_KHUNG_GIAIDOAN FOREIGN KEY (magiaidoan) REFERENCES GIAIDOAN_LOTRINH(magiaidoan)
);

-- 4. Bảng PHONGHOC (Danh mục Phòng học cố định: Lý thuyết & Phòng Máy tính)
CREATE TABLE PHONGHOC (
    maphong         VARCHAR(20)     PRIMARY KEY,
    tenphong        NVARCHAR(100)   NOT NULL UNIQUE,
    loaiphong       VARCHAR(20)     NOT NULL CHECK (loaiphong IN ('PHONG_LT', 'PHONG_MAY')),
    succhua         INT             NOT NULL DEFAULT 25 CHECK (succhua > 0),
    trangthai       NVARCHAR(30)    NOT NULL DEFAULT N'Hoạt động' CHECK (trangthai IN (N'Hoạt động', N'Bảo trì'))
);

-- 5. Bảng CAHOC (Danh mục Ca học cố định trong tuần)
CREATE TABLE CAHOC (
    macahoc         VARCHAR(20)     PRIMARY KEY,
    tencahoc        NVARCHAR(100)   NOT NULL,
    cacthu          VARCHAR(20)     NOT NULL CHECK (cacthu IN ('2-4-6', '3-5-7')),
    khunggio        VARCHAR(30)     NOT NULL,
    sobuoi_tuan     INT             NOT NULL DEFAULT 3 CHECK (sobuoi_tuan = 3),
    CONSTRAINT UQ_CAHOC_THU_GIO UNIQUE (cacthu, khunggio)
);

-- 6. Bảng NGUOIDUNG (Tài khoản đăng nhập & Phân quyền 04 vai trò)
CREATE TABLE NGUOIDUNG (
    mand            VARCHAR(20)     PRIMARY KEY,
    tendangnhap     VARCHAR(50)     NOT NULL UNIQUE,
    matkhau_hash    VARCHAR(255)    NOT NULL,
    vaitro          VARCHAR(30)     NOT NULL CHECK (vaitro IN ('GIAO_VU', 'GIANG_VIEN', 'HOC_VIEN', 'QUAN_TRI')),
    trangthai       NVARCHAR(30)    NOT NULL DEFAULT N'Hoạt động' CHECK (trangthai IN (N'Hoạt động', N'Đã khóa'))
);

-- 7. Bảng GIANGVIEN (Hồ sơ Giảng viên theo Tổ chuyên môn - mand UNIQUE FK -> NGUOIDUNG)
CREATE TABLE GIANGVIEN (
    magv            VARCHAR(20)     PRIMARY KEY,
    mand            VARCHAR(20)     NULL UNIQUE,
    hoten           NVARCHAR(100)   NOT NULL,
    ngaysinh        DATE            NULL,
    gioitinh        NVARCHAR(10)    NULL,
    sodienthoai     VARCHAR(15)     NOT NULL UNIQUE,
    email           VARCHAR(100)    NOT NULL UNIQUE,
    chuyenmon       VARCHAR(30)     NOT NULL CHECK (chuyenmon IN ('TIENG_ANH', 'TIN_HOC')),
    bangcap         NVARCHAR(250)   NOT NULL,
    trangthai       NVARCHAR(30)    NOT NULL DEFAULT N'Đang dạy' CHECK (trangthai IN (N'Đang dạy', N'Tạm nghỉ')),
    CONSTRAINT FK_GIANGVIEN_NGUOIDUNG FOREIGN KEY (mand) REFERENCES NGUOIDUNG(mand)
);

-- 8. Bảng NHANVIEN_GIAOVU (Nhân viên Giáo vụ - mand UNIQUE FK -> NGUOIDUNG)
CREATE TABLE NHANVIEN_GIAOVU (
    manv_giaovu     VARCHAR(20)     PRIMARY KEY,
    mand            VARCHAR(20)     NULL UNIQUE,
    hoten           NVARCHAR(100)   NOT NULL,
    sodienthoai     VARCHAR(15)     NOT NULL UNIQUE,
    email           VARCHAR(100)    NOT NULL UNIQUE,
    trangthai       NVARCHAR(30)    NOT NULL DEFAULT N'Đang làm việc',
    CONSTRAINT FK_GIAOVU_NGUOIDUNG FOREIGN KEY (mand) REFERENCES NGUOIDUNG(mand)
);

-- 9. Bảng HOCVIEN (Hồ sơ Học viên - sodienthoai NOT NULL, mand UNIQUE FK -> NGUOIDUNG)
CREATE TABLE HOCVIEN (
    mahv            VARCHAR(20)     PRIMARY KEY,
    mand            VARCHAR(20)     NULL UNIQUE,
    hoten           NVARCHAR(100)   NOT NULL,
    ngaysinh        DATE            NULL,
    gioitinh        NVARCHAR(10)    NULL,
    sodienthoai     VARCHAR(15)     NOT NULL,
    email           VARCHAR(100)    NULL,
    diachi          NVARCHAR(250)   NULL,
    ngaytao         DATE            NOT NULL DEFAULT CURRENT_DATE,
    CONSTRAINT FK_HOCVIEN_NGUOIDUNG FOREIGN KEY (mand) REFERENCES NGUOIDUNG(mand)
);

-- 10. Bảng LOPHOC (Lớp học cố định - Bảng trung tâm, chuẩn 3NF chỉ giữ magiaidoan)
CREATE TABLE LOPHOC (
    malop           VARCHAR(20)     PRIMARY KEY,
    tenlop          NVARCHAR(150)   NOT NULL,
    magiaidoan      VARCHAR(20)     NOT NULL,
    maphong         VARCHAR(20)     NOT NULL,
    macahoc         VARCHAR(20)     NOT NULL,
    magv            VARCHAR(20)     NOT NULL,
    ngaykhaigiang   DATE            NOT NULL,
    ngayketthuc     DATE            NOT NULL,
    siso_toida      INT             NOT NULL DEFAULT 25 CHECK (siso_toida > 0),
    siso_hientai    INT             NOT NULL DEFAULT 0 CHECK (siso_hientai >= 0),
    trangthai       NVARCHAR(30)    NOT NULL DEFAULT N'Đang tuyển sinh'
                    CHECK (trangthai IN (N'Đang tuyển sinh', N'Đang học', N'Đã kết thúc', N'Đã hủy')),
    CONSTRAINT CK_LOPHOC_NGAY CHECK (ngayketthuc >= ngaykhaigiang),
    CONSTRAINT CK_LOPHOC_SISO CHECK (siso_hientai <= siso_toida),
    CONSTRAINT FK_LOPHOC_GIAIDOAN FOREIGN KEY (magiaidoan) REFERENCES GIAIDOAN_LOTRINH(magiaidoan),
    CONSTRAINT FK_LOPHOC_PHONGHOC FOREIGN KEY (maphong) REFERENCES PHONGHOC(maphong),
    CONSTRAINT FK_LOPHOC_CAHOC FOREIGN KEY (macahoc) REFERENCES CAHOC(macahoc),
    CONSTRAINT FK_LOPHOC_GIANGVIEN FOREIGN KEY (magv) REFERENCES GIANGVIEN(magv)
);

-- 11. Bảng BAIHOC_LOP (Bài học thực tế từng buổi của Lớp)
CREATE TABLE BAIHOC_LOP (
    mabaihoc        VARCHAR(30)     PRIMARY KEY,
    malop           VARCHAR(20)     NOT NULL,
    makhung         VARCHAR(30)     NULL,
    buoithu         INT             NOT NULL CHECK (buoithu >= 1),
    ngayhoc_dukien  DATE            NOT NULL,
    ngayhoc_thucte  DATE            NULL,
    tenbaihoc       NVARCHAR(200)   NOT NULL,
    kynang_trongtam VARCHAR(50)     NOT NULL,
    tomtat_noidung  NVARCHAR(1000)  NULL,
    CONSTRAINT UQ_BAIHOC_LOP_BUOI UNIQUE (malop, buoithu),
    CONSTRAINT FK_BAIHOC_LOP FOREIGN KEY (malop) REFERENCES LOPHOC(malop),
    CONSTRAINT FK_BAIHOC_KHUNG FOREIGN KEY (makhung) REFERENCES KHUNG_BAIHOC(makhung)
);

-- 12. Bảng TAILIEU_BAIHOC (Kho Tài liệu đính kèm 1-N chuẩn 1NF theo Exclusive Arc: makhung XOR mabaihoc)
CREATE TABLE TAILIEU_BAIHOC (
    matailieu       VARCHAR(30)     PRIMARY KEY,
    makhung         VARCHAR(30)     NULL,
    mabaihoc        VARCHAR(30)     NULL,
    ten_file        NVARCHAR(200)   NOT NULL,
    loai_file       VARCHAR(20)     NOT NULL CHECK (loai_file IN ('.mp3', '.wav', '.pdf', '.docx', '.xlsx', '.pptx', '.zip')),
    duongdan_file   NVARCHAR(300)   NOT NULL,
    ngaytao         DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT CK_TAILIEU_EXCLUSIVE_ARC CHECK (
        (makhung IS NOT NULL AND mabaihoc IS NULL) OR
        (makhung IS NULL AND mabaihoc IS NOT NULL)
    ),
    CONSTRAINT FK_TAILIEU_KHUNG FOREIGN KEY (makhung) REFERENCES KHUNG_BAIHOC(makhung),
    CONSTRAINT FK_TAILIEU_BAIHOC FOREIGN KEY (mabaihoc) REFERENCES BAIHOC_LOP(mabaihoc)
);

-- 13. Bảng GHIDANH (Phiếu Đăng ký Ghi danh Xếp lớp - BM-05)
CREATE TABLE GHIDANH (
    maghidanh       VARCHAR(20)     PRIMARY KEY,
    ngaydangky      DATE            NOT NULL DEFAULT CURRENT_DATE,
    mahv            VARCHAR(20)     NOT NULL,
    malop           VARCHAR(20)     NOT NULL,
    manv_giaovu     VARCHAR(20)     NOT NULL,
    trangthai       NVARCHAR(30)    NOT NULL DEFAULT N'Đang học'
                    CHECK (trangthai IN (N'Đang học', N'Hoàn thành', N'Bảo lưu', N'Đã hủy')),
    ghichu          NVARCHAR(250)   NULL,
    CONSTRAINT UQ_GHIDANH_HV_LOP UNIQUE (mahv, malop),
    CONSTRAINT FK_GHIDANH_HOCVIEN FOREIGN KEY (mahv) REFERENCES HOCVIEN(mahv),
    CONSTRAINT FK_GHIDANH_LOPHOC FOREIGN KEY (malop) REFERENCES LOPHOC(malop),
    CONSTRAINT FK_GHIDANH_GIAOVU FOREIGN KEY (manv_giaovu) REFERENCES NHANVIEN_GIAOVU(manv_giaovu)
);

-- 14. Bảng DANGKY_TUVAN (Phiếu Đăng ký Tư vấn Khách truy cập Web - BM-01)
CREATE TABLE DANGKY_TUVAN (
    maphieu             VARCHAR(20)     PRIMARY KEY,
    ngaygui             DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    hoten               NVARCHAR(100)   NOT NULL,
    sodienthoai         VARCHAR(15)     NULL,
    email               VARCHAR(100)    NULL,
    facebook_zalo       NVARCHAR(150)   NULL,
    nhucau              NVARCHAR(100)   NOT NULL,
    makhoahoc_quantam   VARCHAR(20)     NOT NULL,
    magiaidoan_quantam  VARCHAR(20)     NULL,
    noidung_cauhoi      NVARCHAR(1000)  NULL,
    trangthai           NVARCHAR(30)    NOT NULL DEFAULT N'Chờ liên lạc'
                        CHECK (trangthai IN (N'Chờ liên lạc', N'Đã liên lạc')),
    manv_giaovu         VARCHAR(20)     NULL,
    kenh_lienlac        NVARCHAR(30)    NULL CHECK (kenh_lienlac IN (N'Zalo', N'Facebook', N'SĐT', N'Email')),
    ngaylienlac         DATETIME        NULL,
    ghichu_tuvan        NVARCHAR(1000)  NULL,
    mahv_chuyendoi      VARCHAR(20)     NULL,
    CONSTRAINT CK_TUVAN_IT_NHAT_1_KENH CHECK (
        sodienthoai IS NOT NULL OR email IS NOT NULL OR facebook_zalo IS NOT NULL
    ),
    CONSTRAINT FK_TUVAN_KHOAHOC FOREIGN KEY (makhoahoc_quantam) REFERENCES KHOAHOC(makhoahoc),
    CONSTRAINT FK_TUVAN_GIAIDOAN FOREIGN KEY (magiaidoan_quantam) REFERENCES GIAIDOAN_LOTRINH(magiaidoan),
    CONSTRAINT FK_TUVAN_GIAOVU FOREIGN KEY (manv_giaovu) REFERENCES NHANVIEN_GIAOVU(manv_giaovu),
    CONSTRAINT FK_TUVAN_HOCVIEN FOREIGN KEY (mahv_chuyendoi) REFERENCES HOCVIEN(mahv)
);

-- 15. Bảng BAITAP (Bài tập rèn luyện theo buổi học - BM-06 Phần A, chuẩn 3NF chỉ nối mabaihoc)
CREATE TABLE BAITAP (
    mabaitap        VARCHAR(20)     PRIMARY KEY,
    mabaihoc        VARCHAR(30)     NOT NULL,
    tenbaitap       NVARCHAR(200)   NOT NULL,
    loai_baitap     NVARCHAR(100)   NOT NULL,
    noidung_yeucau  NVARCHAR(1000)  NOT NULL,
    file_debai      NVARCHAR(255)   NULL,
    ngaygiao        DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    hannop          DATETIME        NOT NULL,
    CONSTRAINT CK_BAITAP_HANNOP CHECK (hannop >= ngaygiao),
    CONSTRAINT FK_BAITAP_BAIHOC FOREIGN KEY (mabaihoc) REFERENCES BAIHOC_LOP(mabaihoc)
);

-- 16. Bảng BAINOP_HV (Bài nộp của Học viên & Nhận xét sửa bài chi tiết - BM-06 Phần B)
CREATE TABLE BAINOP_HV (
    mabainop        VARCHAR(20)     PRIMARY KEY,
    mabaitap        VARCHAR(20)     NOT NULL,
    mahv            VARCHAR(20)     NOT NULL,
    ngaynop         DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    file_bailam     NVARCHAR(255)   NOT NULL,
    ghichu_nop      NVARCHAR(500)   NULL,
    trangthai_nop   NVARCHAR(30)    NOT NULL CHECK (trangthai_nop IN (N'Đúng hạn', N'Trễ hạn')),
    nhanxet_gv      NVARCHAR(2000)  NULL,
    ngaynhanxet     DATETIME        NULL,
    CONSTRAINT UQ_BAINOP_BT_HV UNIQUE (mabaitap, mahv),
    CONSTRAINT FK_BAINOP_BAITAP FOREIGN KEY (mabaitap) REFERENCES BAITAP(mabaitap),
    CONSTRAINT FK_BAINOP_HOCVIEN FOREIGN KEY (mahv) REFERENCES HOCVIEN(mahv)
);
