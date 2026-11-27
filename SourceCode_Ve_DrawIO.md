# BỘ SOURCE CODE VẼ CHÍNH XÁC TRÊN DRAW.IO (APP.DIAGRAMS.NET)

**Cách nhập vào Draw.io cực nhanh (chỉ 3 giây mỗi sơ đồ):**
1. Mở **Draw.io** (`https://app.diagrams.net/` hoặc ứng dụng Draw.io Desktop).
2. Trên thanh menu trên cùng, bấm: **`Arrange`** $\rightarrow$ **`Insert`** $\rightarrow$ **`Advanced`** $\rightarrow$ chọn:
   * **`PlantUML...`** (dùng cho Use Case chuẩn UML, Activity Swimlane, Sequence Diagram)
   * **`Mermaid...`** (dùng cho Kiến trúc, BFD, Flowchart, State Diagram)
   * **`SQL...`** (dùng cho Sơ đồ Cơ sở dữ liệu 16 bảng chuẩn 3NF)
3. Dán đoạn code tương ứng bên dưới vào ô rồi bấm **`Insert`**.

---

## 1. SƠ ĐỒ USE CASE TỔNG QUÁT (Dùng `PlantUML...`)

```plantuml
@startuml
left to right direction
skinparam packageStyle rectangle

actor "Khách tìm hiểu" as Guest
actor "Học viên" as Student
actor "Giảng viên" as Teacher
actor "Nhân viên Giáo vụ" as Staff
actor "Quản trị viên" as Admin

Student -|> Guest

rectangle "Hệ thống Quản lý Đào tạo & Hỗ trợ Học tập (EngTech Learning)" {
  usecase "UC1. Quản lý Danh mục Đào tạo\n(Khóa, Bài khung, Phòng, Ca, Lễ, GV)" as UC1
  usecase "UC2. Quản lý Mở lớp cố định,\nTư vấn & Ghi danh xếp lớp" as UC2
  usecase "UC3. Quản lý Giảng dạy, Điểm danh\n& Hỗ trợ rèn luyện bài tập" as UC3
  usecase "UC4. Thống kê và Báo cáo Đào tạo\n(Tư vấn, Sĩ số, Phòng-Ca, Bài tập)" as UC4
  usecase "UC5. Quản trị Hệ thống và\nPhân quyền tài khoản" as UC5
}

Guest -- UC2
Student -- UC3
Student -- UC5
Teacher -- UC3
Teacher -- UC5

UC1 -- Staff
UC2 -- Staff
UC3 -- Staff
UC4 -- Staff
UC5 -- Staff

UC1 -- Admin
UC4 -- Admin
UC5 -- Admin
@enduml
```

---

## 2. SƠ ĐỒ USE CASE CHI TIẾT PHÂN HỆ 2: MỞ LỚP, TƯ VẤN & GHI DANH (Dùng `PlantUML...`)

```plantuml
@startuml
left to right direction
skinparam packageStyle rectangle

actor "Khách tìm hiểu" as Guest
actor "Học viên" as Student
actor "Nhân viên Giáo vụ" as Staff

Student -|> Guest

rectangle "Phân hệ 2: Mở lớp cố định, Tư vấn & Ghi danh" {
  usecase "UC2.2. Tra cứu lịch mở lớp\n& Gửi đăng ký tư vấn" as UC22
  usecase "Lọc lớp Đang tuyển sinh" as UC22_ext1
  usecase "Gửi phiếu tư vấn" as UC22_ext2

  usecase "UC2.3. Tiếp nhận, Tư vấn\n& Cấp tài khoản Email" as UC23
  usecase "Lọc phiếu Chờ liên lạc" as UC23_inc1
  usecase "Xác nhận CK & Tạo TK Email" as UC23_inc2

  usecase "UC2.1. Mở lớp cố định\n& Vận hành trạng thái" as UC21
  usecase "Kiểm tra 4 bước mở lớp" as UC21_inc1
  usecase "Sinh Buổi học & Bài học" as UC21_inc2
  usecase "Khai giảng / Dời ngày / Hủy lớp" as UC21_ext1
  usecase "Đổi Phòng/GV & Đóng lớp" as UC21_ext2

  usecase "UC2.4. Ghi danh xếp lớp,\nĐổi/Hủy & Thôi học" as UC24
  usecase "Tra cứu SĐT (HVxxx/HVyyy)" as UC24_inc1
  usecase "Kiểm tra 3 bước ghi danh" as UC24_inc2
  usecase "Đổi / Hủy lớp trước khai giảng" as UC24_ext1
  usecase "Cập nhật Thôi học giữa khóa" as UC24_ext2
}

Guest -- UC22
UC22_ext1 .> UC22 : <<extend>>
UC22_ext2 .> UC22 : <<extend>>

Staff -- UC23
UC23 ..> UC23_inc1 : <<include>>
UC23 ..> UC23_inc2 : <<include>>

Staff -- UC21
UC21 ..> UC21_inc1 : <<include>>
UC21 ..> UC21_inc2 : <<include>>
UC21_ext1 .> UC21 : <<extend>>
UC21_ext2 .> UC21 : <<extend>>

Staff -- UC24
UC24 ..> UC24_inc1 : <<include>>
UC24 ..> UC24_inc2 : <<include>>
UC24_ext1 .> UC24 : <<extend>>
UC24_ext2 .> UC24 : <<extend>>
@enduml
```

---

## 3. SƠ ĐỒ HOẠT ĐỘNG SWIMLANE: ĐIỂM DANH & BÀI TẬP LMS (Dùng `PlantUML...`)

```plantuml
@startuml
|Giảng viên / Giáo vụ|
start
:Mở thẻ Lớp học phụ trách;
:Bấm nút Điểm Danh buổi học;
|Hệ thống Server & MySQL|
if (Ngày buổi học <= UTC+7?) then (Hợp lệ)
  :Ẩn HV Thôi học & tích sẵn Có mặt;
else (Chưa tới ngày)
  :Khóa điểm danh buổi tương lai;
  stop
endif
|Giảng viên / Giáo vụ|
:Đánh dấu Vắng (nếu có) & Lưu;
|Hệ thống Server & MySQL|
:Cảnh báo nếu HV vắng > 20%;
|Giảng viên / Giáo vụ|
:Đăng học liệu & Giao bài tập (<= 25MB);
|Học viên|
:Đăng nhập bằng Email cá nhân;
:Nghe Audio MP3, Tải tài liệu;
:Nộp tệp bài làm (<= 10MB);
|Hệ thống Server & MySQL|
if (Trước hạn & Chưa chấm?) then (Đúng hạn)
  :Lưu bài nộp (Cho phép nộp đè);
else (Sau hạn)
  :Gắn nhãn Trễ hạn;
endif
|Giảng viên / Giáo vụ|
:Chấm điểm (0-10) & Ghi nhận xét;
|Hệ thống Server & MySQL|
:Khóa nộp đè & Tính ĐTB 2 kỹ năng;
|Học viên|
:Xem nhận xét & Tiến độ cá nhân;
stop
@enduml
```

---

## 4. SƠ ĐỒ TUẦN TỰ 1: ĐĂNG NHẬP XÁC THỰC SHA-256 & PHÂN LUỒNG RBAC (Dùng `PlantUML...`)

```plantuml
@startuml
actor "Người dùng" as User
boundary "client/ LoginPage" as UI
control "server/ /api/auth/login" as Ctrl
database "MySQL (NGUOIDUNG, GHIDANH)" as DB

User -> UI : Nhập Email hoặc Mã định danh + Mật khẩu
UI -> Ctrl : POST /api/auth/login (JSON)
Ctrl -> DB : Truy vấn tài khoản theo tendangnhap / Email
DB --> Ctrl : Trả về bản ghi NGUOIDUNG (matkhau_hash, vaitro, trangthai)
Ctrl -> Ctrl : Băm SHA-256 mật khẩu & đối chiếu matkhau_hash

alt Sai mật khẩu hoặc Tài khoản Đã khóa
  Ctrl --> UI : { success: false, message: "Lỗi xác thực" }
  UI --> User : Hiển thị thông báo từ chối đăng nhập
else Học viên chưa ghi danh lớp nào
  Ctrl -> DB : Kiểm tra phiếu GHIDANH theo mahv
  DB --> Ctrl : 0 lớp hợp lệ
  Ctrl --> UI : { success: false, message: "Chưa được xếp lớp" }
  UI --> User : Thông báo liên hệ Giáo vụ xếp lớp
else Xác thực thành công
  Ctrl --> UI : { success: true, user, db }
  UI -> UI : Tự phân luồng theo vaitro (HV / GV / GVU / ADMIN)
  UI --> User : Mở đúng không gian làm việc
end
@enduml
```

---

## 5. SƠ ĐỒ TUẦN TỰ 2: GHI DANH XẾP LỚP & TUẦN TỰ HÓA SĨ SỐ (Dùng `PlantUML...`)

```plantuml
@startuml
actor "Nhân viên Giáo vụ" as Staff
boundary "client/ EnrollmentPage" as UI
control "server/ /api/db (writeQueue)" as Ctrl
database "MySQL (LOPHOC, GHIDANH)" as DB

Staff -> UI : Chọn Học viên (HVxxx) & Lớp Đang tuyển sinh
UI -> UI : Kiểm tra 3 bước (Chỗ trống, Trùng lớp, Trùng Ca)
Staff -> UI : Nhấn Xác nhận Ghi danh (+1 Sĩ số)
UI -> Ctrl : POST /api/db (GHIDANH + LOPHOC)
Ctrl -> Ctrl : Xếp vào hàng đợi tuần tự writeQueue
Ctrl -> DB : BEGIN TRANSACTION
Ctrl -> DB : Kiểm tra siso_hientai < siso_toida & INSERT GHIDANH
Ctrl -> DB : UPDATE LOPHOC SET siso_hientai = COUNT(Đang học)
Ctrl -> DB : COMMIT
DB --> Ctrl : Xác nhận ghi thành công
Ctrl --> UI : { ok: true, syncedToMySql: true }
UI --> Staff : Xuất Phiếu Ghi danh (Có thể in)
@enduml
```

---

## 6. SƠ ĐỒ PHÂN CẤP CHỨC NĂNG BFD – 17 CHỨC NĂNG (Dùng `Mermaid...`)

```mermaid
flowchart TD
    ROOT["HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP (ENGTECH LEARNING)"]
    G1["1. Quản lý Danh mục Đào tạo"]
    G2["2. Quản lý Mở lớp, Tư vấn và Ghi danh"]
    G3["3. Quản lý Giảng dạy, Điểm danh và Rèn luyện"]
    G4["4. Thống kê và Báo cáo Đào tạo"]
    G5["5. Quản trị Hệ thống và Phân quyền"]
    ROOT --- G1
    ROOT --- G2
    ROOT --- G3
    ROOT --- G4
    ROOT --- G5
    G1 --- F11["1.1. Quản lý Khóa học & Bài học khung"]
    G1 --- F12["1.2. Quản lý Phòng, Ca & Lịch nghỉ Lễ"]
    G1 --- F13["1.3. Quản lý Hồ sơ Giảng viên"]
    G2 --- F21["2.1. Mở lớp cố định & Vận hành trạng thái"]
    G2 --- F22["2.2. Tra cứu lớp & Gửi đăng ký tư vấn"]
    G2 --- F23["2.3. Tiếp nhận, Tư vấn & Cấp TK qua Email"]
    G2 --- F24["2.4. Ghi danh xếp lớp, Đổi/Hủy & Thôi học"]
    G3 --- F31["3.1. Xem lịch dạy & Đăng học liệu lớp"]
    G3 --- F32["3.2. Điểm danh theo buổi ngày học"]
    G3 --- F33["3.3. Giao bài tập theo bài học & kỹ năng"]
    G3 --- F34["3.4. Chấm điểm, Sửa bài & ĐTB 2 kỹ năng"]
    G3 --- F35["3.5. Nộp bài tập trực tuyến"]
    G3 --- F36["3.6. Xem TKB, Tài liệu & Tiến độ cá nhân"]
    G4 --- F41["4.1. Thống kê tư vấn, Sĩ số & Phòng - Ca"]
    G4 --- F42["4.2. Thống kê chuyên cần & Kết quả bài tập"]
    G5 --- F51["5.1. Đăng nhập, Đổi MK & Tài khoản cá nhân"]
    G5 --- F52["5.2. Quản lý Nhân sự & Phân quyền tài khoản"]
```

---

## 7. SƠ ĐỒ KIẾN TRÚC TỔNG THỂ & LƯU ĐỒ FLOWCHART (Dùng `Mermaid...`)

### 7.1. Kiến trúc Tổng thể (`client/` – `server/` – `MySQL`)
```mermaid
flowchart TD
    U["05 Tác nhân: Khách, Học viên, Giảng viên, Giáo vụ, Quản trị"] --> C["client/: ReactJS + TypeScript + Tailwind CSS (5173)"]
    C -- "HTTP / JSON (Vite Proxy)" --> S["server/: Node.js + Express REST API (3001)"]
    S --> A["Xác thực SHA-256 & Phân quyền RBAC"]
    S --> Q["Khóa tuần tự Giao dịch & UTC+7"]
    S --> F["Kiểm soát Upload <= 25MB"]
    A --> DB[("MySQL WampServer - 16 Bảng 3NF (3306)")]
    Q --> DB
    F --> FS[("Kho tệp tĩnh /uploads & /files")]
```

### 7.2. Flowchart 1: Tư vấn $\rightarrow$ Chuyển khoản $\rightarrow$ Cấp TK Email & Xếp lớp
```mermaid
flowchart TD
    A(["Bắt đầu: Khách vào Trang chủ"]) --> B["Nhập Form tư vấn (Họ tên + >= 1 kênh liên hệ)"]
    B --> C{"Hợp lệ & <= 3 phiếu/15p?"}
    C -- "Không" --> C1["Báo lỗi & giữ lại dữ liệu"] --> B
    C -- "Có" --> D["Lưu DANGKY_TUVAN (Chờ liên lạc)"]
    D --> E["Giáo vụ liên hệ Zalo tư vấn & báo giá"]
    E --> F["Cập nhật ghi chú -> Đã liên lạc"]
    F --> G{"Đã chuyển khoản & gửi Email?"}
    G -- "Chưa" --> Z1(["Kết thúc"])
    G -- "Đã CK" --> H["Tích Đã nhận CK, nhập Email & chọn Lớp"]
    H --> I{"Email chưa trùng & còn chỗ?"}
    I -- "Không" --> I1["Báo lỗi trùng Email / Hết chỗ"] --> H
    I -- "Có" --> J["Tạo HOCVIEN + NGUOIDUNG (SHA-256) + GHIDANH (+1 sĩ số)"]
    J --> K["Học viên đăng nhập Email & đổi mật khẩu"] --> Z2(["Kết thúc"])
```

### 7.3. Flowchart 2: Mở lớp cố định 4 bước kiểm tra
```mermaid
flowchart TD
    A(["Bắt đầu: Giáo vụ mở lớp"]) --> B["Chọn Lộ trình, Phòng, Ca, GV, Ngày KG, Sĩ số"]
    B --> C{"1. Tin học đúng Phòng Máy?"}
    C -- "Sai" --> ERR["Báo lỗi chi tiết"] --> B
    C -- "Đạt" --> D{"2. Sĩ số <= Sức chứa?"}
    D -- "Vượt" --> ERR
    D -- "Đạt" --> E{"3. GV đúng chuyên môn?"}
    E -- "Sai" --> ERR
    E -- "Đạt" --> F{"4. Không trùng Phòng/GV cùng Ca?"}
    F -- "Trùng" --> ERR
    F -- "Đạt" --> G["Trừ Ngày nghỉ Lễ -> Lưu LOPHOC + Sinh Buổi học & Bài học"] --> Z(["Kết thúc"])
```

---

## 8. SƠ ĐỒ QUAN HỆ CƠ SỞ DỮ LIỆU 16 BẢNG CHUẨN 3NF (Dùng `SQL...`)

```sql
CREATE TABLE KHOAHOC (
  makhoahoc VARCHAR(20) PRIMARY KEY,
  tenkhoahoc VARCHAR(150) NOT NULL,
  hedaotao VARCHAR(30) NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE GIAIDOAN_LOTRINH (
  magiaidoan VARCHAR(20) PRIMARY KEY,
  makhoahoc VARCHAR(20) NOT NULL REFERENCES KHOAHOC(makhoahoc),
  tenlotrinh VARCHAR(150) NOT NULL,
  loai_phanhe VARCHAR(30) NOT NULL,
  mucdiem_muctieu VARCHAR(30),
  sobuoi INT NOT NULL
);

CREATE TABLE KHUNG_BAIHOC (
  makhung VARCHAR(30) PRIMARY KEY,
  magiaidoan VARCHAR(20) NOT NULL REFERENCES GIAIDOAN_LOTRINH(magiaidoan),
  buoithu INT NOT NULL,
  tenbaihoc VARCHAR(200) NOT NULL,
  kynang_trongtam VARCHAR(50) NOT NULL
);

CREATE TABLE PHONGHOC (
  maphong VARCHAR(20) PRIMARY KEY,
  tenphong VARCHAR(100) NOT NULL,
  loaiphong VARCHAR(20) NOT NULL,
  succhua INT NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE CAHOC (
  macahoc VARCHAR(20) PRIMARY KEY,
  tencahoc VARCHAR(100) NOT NULL,
  cacthu VARCHAR(20) NOT NULL,
  khunggio VARCHAR(30) NOT NULL
);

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
  chuyenmon VARCHAR(30) NOT NULL
);

CREATE TABLE NHANVIEN_GIAOVU (
  manv_giaovu VARCHAR(20) PRIMARY KEY,
  mand VARCHAR(20) REFERENCES NGUOIDUNG(mand),
  hoten VARCHAR(100) NOT NULL,
  sodienthoai VARCHAR(15) NOT NULL,
  email VARCHAR(100) NOT NULL
);

CREATE TABLE HOCVIEN (
  mahv VARCHAR(20) PRIMARY KEY,
  mand VARCHAR(20) REFERENCES NGUOIDUNG(mand),
  hoten VARCHAR(100) NOT NULL,
  sodienthoai VARCHAR(15) NOT NULL,
  email VARCHAR(100),
  ngaytao DATE NOT NULL
);

CREATE TABLE LOPHOC (
  malop VARCHAR(20) PRIMARY KEY,
  tenlop VARCHAR(150) NOT NULL,
  magiaidoan VARCHAR(20) NOT NULL REFERENCES GIAIDOAN_LOTRINH(magiaidoan),
  maphong VARCHAR(20) NOT NULL REFERENCES PHONGHOC(maphong),
  macahoc VARCHAR(20) NOT NULL REFERENCES CAHOC(macahoc),
  magv VARCHAR(20) NOT NULL REFERENCES GIANGVIEN(magv),
  ngaykhaigiang DATE NOT NULL,
  ngayketthuc DATE NOT NULL,
  siso_toida INT NOT NULL,
  siso_hientai INT NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE BAIHOC_LOP (
  mabaihoc VARCHAR(30) PRIMARY KEY,
  malop VARCHAR(20) NOT NULL REFERENCES LOPHOC(malop),
  makhung VARCHAR(30) REFERENCES KHUNG_BAIHOC(makhung),
  buoithu INT NOT NULL,
  ngayhoc_dukien DATE NOT NULL,
  ngayhoc_thucte DATE,
  tenbaihoc VARCHAR(200) NOT NULL
);

CREATE TABLE TAILIEU_BAIHOC (
  matailieu VARCHAR(30) PRIMARY KEY,
  makhung VARCHAR(30) REFERENCES KHUNG_BAIHOC(makhung),
  mabaihoc VARCHAR(30) REFERENCES BAIHOC_LOP(mabaihoc),
  ten_file VARCHAR(200) NOT NULL,
  loai_file VARCHAR(20) NOT NULL,
  duongdan_file VARCHAR(300) NOT NULL
);

CREATE TABLE GHIDANH (
  maghidanh VARCHAR(20) PRIMARY KEY,
  ngaydangky DATE NOT NULL,
  mahv VARCHAR(20) NOT NULL REFERENCES HOCVIEN(mahv),
  malop VARCHAR(20) NOT NULL REFERENCES LOPHOC(malop),
  manv_giaovu VARCHAR(20) NOT NULL REFERENCES NHANVIEN_GIAOVU(manv_giaovu),
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE DANGKY_TUVAN (
  maphieu VARCHAR(20) PRIMARY KEY,
  hoten VARCHAR(100) NOT NULL,
  sodienthoai VARCHAR(15),
  email VARCHAR(100),
  facebook_zalo VARCHAR(150),
  makhoahoc_quantam VARCHAR(20) NOT NULL REFERENCES KHOAHOC(makhoahoc),
  magiaidoan_quantam VARCHAR(20) REFERENCES GIAIDOAN_LOTRINH(magiaidoan),
  trangthai VARCHAR(30) NOT NULL,
  manv_giaovu VARCHAR(20) REFERENCES NHANVIEN_GIAOVU(manv_giaovu),
  mahv_chuyendoi VARCHAR(20) REFERENCES HOCVIEN(mahv)
);

CREATE TABLE BAITAP (
  mabaitap VARCHAR(20) PRIMARY KEY,
  mabaihoc VARCHAR(30) NOT NULL REFERENCES BAIHOC_LOP(mabaihoc),
  tenbaitap VARCHAR(200) NOT NULL,
  loai_baitap VARCHAR(100) NOT NULL,
  hannop DATETIME NOT NULL
);

CREATE TABLE BAINOP_HV (
  mabainop VARCHAR(20) PRIMARY KEY,
  mabaitap VARCHAR(20) NOT NULL REFERENCES BAITAP(mabaitap),
  mahv VARCHAR(20) NOT NULL REFERENCES HOCVIEN(mahv),
  ngaynop DATETIME NOT NULL,
  file_bailam VARCHAR(255) NOT NULL,
  trangthai_nop VARCHAR(30) NOT NULL,
  nhanxet_gv VARCHAR(2000)
);
```
