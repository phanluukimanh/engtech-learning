# BỘ SOURCE CODE VẼ DRAW.IO CHO ĐỀ TÀI MỚI (03 ACTOR – 09 CHỨC NĂNG – 10 BẢNG)

* **Đề tài:** **Xây dựng Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS**
* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`
* **Giảng viên hướng dẫn:** Thạc sĩ Trịnh Thanh Duy

---

## 1. SƠ ĐỒ PHÂN CẤP CHỨC NĂNG BPC / BFD – 09 CHỨC NĂNG
*(Trên Draw.io: **`Arrange -> Insert -> Advanced -> Mermaid...`**)*

```text
flowchart TB
    ROOT["WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS"]
    G1["1. Quản trị Danh mục, Lớp học & Tài khoản"]
    G2["2. Quản lý Giảng dạy, Điểm danh & Học liệu"]
    G3["3. Giao - Nộp - Chấm Bài tập MOS & Thống kê"]
    ROOT --- G1
    ROOT --- G2
    ROOT --- G3
    G1 --- F11["1.1. Quản lý Môn học MOS & Bài học khung"]
    G1 --- F12["1.2. Quản lý Lớp học MOS & Xếp Học viên vào lớp"]
    G1 --- F13["1.3. Đăng nhập, Đổi mật khẩu & Phân quyền tài khoản"]
    G2 --- F21["2.1. Quản lý Buổi học & Đăng tải Học liệu thực hành"]
    G2 --- F22["2.2. Ghi nhận Điểm danh chuyên cần theo buổi học"]
    G2 --- F23["2.3. Xem lịch buổi học, Nghe hướng dẫn & Tải học liệu"]
    G3 --- F31["3.1. Giao Bài tập thực hành MOS theo bài học"]
    G3 --- F32["3.2. Nộp Bài tập thực hành trực tuyến"]
    G3 --- F33["3.3. Chấm điểm, Nhận xét sửa bài & Thống kê kết quả"]
```

---

## 2. SƠ ĐỒ USE CASE TỔNG QUÁT – 03 ACTORS
*(Trên Draw.io: **`Arrange -> Insert -> Advanced -> PlantUML...`**)*

```text
@startuml
left to right direction
skinparam packageStyle rectangle

actor "Học viên" as Student
actor "Giảng viên" as Teacher
actor "Quản trị viên" as Admin

rectangle "Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS" {
  usecase "UC1. Quản trị Danh mục Môn học MOS,\nLớp học & Phân quyền tài khoản" as UC1
  usecase "UC2. Quản lý Giảng dạy, Điểm danh\n& Học liệu thực hành theo buổi" as UC2
  usecase "UC3. Giao - Nộp - Chấm Bài tập\nthực hành MOS & Thống kê kết quả" as UC3
}

Student -- UC1
Student -- UC2
Student -- UC3

Teacher -- UC1
Teacher -- UC2
Teacher -- UC3

UC1 -- Admin
UC3 -- Admin
@enduml
```

---

## 3. SƠ ĐỒ USE CASE CHI TIẾT CHỨC NĂNG 1 (CHƯƠNG 6)
*(Trên Draw.io: **`Arrange -> Insert -> Advanced -> PlantUML...`**)*

```text
@startuml
left to right direction
skinparam packageStyle rectangle

actor "Quản trị viên" as Admin
actor "Giảng viên" as Teacher
actor "Học viên" as Student

rectangle "Chức năng 1 (Chương 6): Quản lý Lớp học MOS, Điểm danh & Học liệu thực hành" {
  usecase "UC1.2: Quản lý Lớp học MOS\n& Xếp Học viên vào lớp" as UC12
  usecase "UC2.1: Quản lý Buổi học &\nĐăng tải Học liệu thực hành" as UC21
  usecase "UC2.2: Ghi nhận Điểm danh\nchuyên cần theo buổi học" as UC22
  usecase "UC2.3: Xem lịch buổi học,\nNghe hướng dẫn & Tải học liệu" as UC23

  usecase "Kiểm tra sĩ số & Chống trùng HV" as INC_SISO
  usecase "Tự động sinh Buổi học 1..N" as INC_SINH
  usecase "Cập nhật Nghỉ học (-1 sĩ số)" as EXT_RUT

  usecase "Kiểm tra định dạng & <= 25MB" as INC_FILE
  usecase "Kiểm tra ngày <= UTC+7 & Tích sẵn Có mặt" as INC_NGAY
  usecase "Cảnh báo học viên vắng > 20%" as EXT_CANHBAO

  UC12 ..> INC_SISO : <<include>>
  UC12 ..> INC_SINH : <<include>>
  EXT_RUT ..> UC12 : <<extend>>

  UC21 ..> INC_FILE : <<include>>
  UC22 ..> INC_NGAY : <<include>>
  EXT_CANHBAO ..> UC22 : <<extend>>
}

Admin -- UC12
Teacher -- UC21
Teacher -- UC22
Student -- UC23
@enduml
```

---

## 4. SƠ ĐỒ USE CASE CHI TIẾT CHỨC NĂNG 2 (CHƯƠNG 7)
*(Trên Draw.io: **`Arrange -> Insert -> Advanced -> PlantUML...`**)*

```text
@startuml
left to right direction
skinparam packageStyle rectangle

actor "Giảng viên" as Teacher
actor "Học viên" as Student
actor "Quản trị viên" as Admin

rectangle "Chức năng 2 (Chương 7): Giao, Nộp và Chấm Bài tập thực hành MOS" {
  usecase "UC3.1: Giao Bài tập thực hành\nMOS theo bài học" as UC31
  usecase "UC3.2: Nộp Bài tập thực hành\ntrực tuyến" as UC32
  usecase "UC3.3: Chấm điểm, Nhận xét sửa bài\n& Thống kê kết quả" as UC33

  usecase "Kiểm tra hạn nộp > hiện tại\n& Đính kèm tệp đề <= 25MB" as INC_HAN
  usecase "Chặn xóa nếu đã có bài nộp" as EXT_XOA

  usecase "Kiểm tra tệp <= 10MB &\nPhân loại Đúng/Trễ hạn (UTC+7)" as INC_NOP
  usecase "Nộp đè tệp mới (khi chưa chấm)" as EXT_DE

  usecase "Lưu điểm (0-10), Khóa nộp đè\n& Tính ĐTB rèn luyện" as INC_KHOA
  usecase "Xem thống kê tiến độ lớp" as EXT_TK

  UC31 ..> INC_HAN : <<include>>
  EXT_XOA ..> UC31 : <<extend>>

  UC32 ..> INC_NOP : <<include>>
  EXT_DE ..> UC32 : <<extend>>

  UC33 ..> INC_KHOA : <<include>>
  EXT_TK ..> UC33 : <<extend>>
}

Teacher -- UC31
Student -- UC32
Teacher -- UC33
Student -- UC33
Admin -- UC33
@enduml
```

---

## 5. SƠ ĐỒ TUẦN TỰ (SEQUENCE DIAGRAM)
*(Trên Draw.io: **`Arrange -> Insert -> Advanced -> PlantUML...`**)*

```text
@startuml
actor "Học viên" as HV
actor "Giảng viên" as GV
boundary "client/ Portal UI" as UI
control "server/ REST API" as API
database "MySQL (10 Bảng 3NF)" as DB

HV -> UI : 1. Chọn tệp bài làm (.xlsx/.docx/.pptx <= 10MB) & bấm Nộp bài
UI -> API : 2. POST /api/upload & POST /api/db
API -> API : 3. Kiểm tra định dạng, dung lượng & xét Đúng hạn / Trễ hạn (UTC+7)
API -> DB : 4. INSERT / UPDATE BAINOP_HV
DB --> API : 5. Xác nhận lưu bài nộp
API --> UI : 6. Trả về trạng thái Đúng hạn / Trễ hạn
UI --> HV : 7. Hiển thị trạng thái bài nộp

GV -> UI : 8. Tải bài làm về kiểm tra, nhập Điểm (0-10) & Nhận xét sửa bài
UI -> API : 9. POST /api/db (Cập nhật chấm điểm BAINOP_HV)
API -> DB : 10. UPDATE BAINOP_HV SET diemso, nhanxet_gv, trangthai_nop = 'Đã chấm'
DB --> API : 11. Xác nhận cập nhật & Khóa nộp đè
API --> UI : 12. Trả về kết quả & Điểm trung bình mới
UI --> GV : 13. Hiển thị trạng thái Đã chấm & cập nhật thống kê lớp
@enduml
```

---

## 6. SƠ ĐỒ QUAN HỆ CƠ SỞ DỮ LIỆU ERD – 10 BẢNG CHUẨN 3NF
*(Trên Draw.io: **`Arrange -> Insert -> Advanced -> SQL...`**)*

```sql
CREATE TABLE NGUOIDUNG (
  mand VARCHAR(20) PRIMARY KEY,
  tendangnhap VARCHAR(50) NOT NULL,
  matkhau_hash VARCHAR(255) NOT NULL,
  vaitro VARCHAR(30) NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE GIANGVIEN (
  magv VARCHAR(20) PRIMARY KEY,
  mand VARCHAR(20) REFERENCES NGUOIDUNG(mand),
  hoten VARCHAR(100) NOT NULL,
  sodienthoai VARCHAR(15) NOT NULL,
  email VARCHAR(100) NOT NULL,
  bangcap VARCHAR(250) NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE HOCVIEN (
  mahv VARCHAR(20) PRIMARY KEY,
  mand VARCHAR(20) REFERENCES NGUOIDUNG(mand),
  hoten VARCHAR(100) NOT NULL,
  ngaysinh DATE,
  sodienthoai VARCHAR(15) NOT NULL,
  email VARCHAR(100) NOT NULL,
  ngaytao DATE NOT NULL
);

CREATE TABLE KHOAHOC (
  makhoahoc VARCHAR(20) PRIMARY KEY,
  tenkhoahoc VARCHAR(150) NOT NULL,
  phienban_office VARCHAR(30) NOT NULL,
  sobuoi INT NOT NULL,
  mota VARCHAR(500),
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE LOPHOC (
  malop VARCHAR(20) PRIMARY KEY,
  tenlop VARCHAR(150) NOT NULL,
  makhoahoc VARCHAR(20) NOT NULL REFERENCES KHOAHOC(makhoahoc),
  magv VARCHAR(20) NOT NULL REFERENCES GIANGVIEN(magv),
  lichhoc VARCHAR(100) NOT NULL,
  ngaykhaigiang DATE NOT NULL,
  ngayketthuc DATE NOT NULL,
  siso_toida INT NOT NULL,
  siso_hientai INT NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE GHIDANH (
  maghidanh VARCHAR(20) PRIMARY KEY,
  ngaydangky DATE NOT NULL,
  mahv VARCHAR(20) NOT NULL REFERENCES HOCVIEN(mahv),
  malop VARCHAR(20) NOT NULL REFERENCES LOPHOC(malop),
  trangthai VARCHAR(30) NOT NULL,
  ghichu VARCHAR(250)
);

CREATE TABLE BAIHOC_LOP (
  mabaihoc VARCHAR(30) PRIMARY KEY,
  malop VARCHAR(20) NOT NULL REFERENCES LOPHOC(malop),
  buoithu INT NOT NULL,
  ngayhoc_dukien DATE NOT NULL,
  ngayhoc_thucte DATE,
  tenbaihoc VARCHAR(200) NOT NULL,
  kynang_trongtam VARCHAR(50) NOT NULL,
  tomtat_noidung VARCHAR(1000)
);

CREATE TABLE TAILIEU_BAIHOC (
  matailieu VARCHAR(30) PRIMARY KEY,
  mabaihoc VARCHAR(30) NOT NULL REFERENCES BAIHOC_LOP(mabaihoc),
  ten_file VARCHAR(200) NOT NULL,
  loai_file VARCHAR(20) NOT NULL,
  duongdan_file VARCHAR(300) NOT NULL,
  ngaytao DATETIME NOT NULL
);

CREATE TABLE BAITAP (
  mabaitap VARCHAR(20) PRIMARY KEY,
  mabaihoc VARCHAR(30) NOT NULL REFERENCES BAIHOC_LOP(mabaihoc),
  tenbaitap VARCHAR(200) NOT NULL,
  loai_baitap VARCHAR(100) NOT NULL,
  noidung_yeucau VARCHAR(1000) NOT NULL,
  file_debai VARCHAR(255),
  ngaygiao DATETIME NOT NULL,
  hannop DATETIME NOT NULL
);

CREATE TABLE BAINOP_HV (
  mabainop VARCHAR(20) PRIMARY KEY,
  mabaitap VARCHAR(20) NOT NULL REFERENCES BAITAP(mabaitap),
  mahv VARCHAR(20) NOT NULL REFERENCES HOCVIEN(mahv),
  ngaynop DATETIME NOT NULL,
  file_bailam VARCHAR(255) NOT NULL,
  trangthai_nop VARCHAR(30) NOT NULL,
  diemso DECIMAL(4,1),
  nhanxet_gv VARCHAR(2000),
  ngaynhanxet DATETIME
);
```
