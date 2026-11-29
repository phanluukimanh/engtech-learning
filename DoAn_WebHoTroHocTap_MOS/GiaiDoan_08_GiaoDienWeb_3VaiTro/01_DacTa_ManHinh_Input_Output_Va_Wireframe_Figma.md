# ĐẶC TẢ GIAO DIỆN WEB 03 VAI TRÒ (INPUT / OUTPUT) & KHUNG WIREFRAME CHUẨN BỊ CHO FIGMA (GIAI ĐOẠN 8)

* **Đề tài:** **Xây dựng Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS**
* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

---

## 1. Sơ đồ Cây Menu Điều hướng theo 03 Vai trò (`RBAC`)

```mermaid
flowchart TB
    LOGIN["CỔNG ĐĂNG NHẬP TẬP TRUNG (/login)<br/>Nhập Email / Mã định danh (HVxxx, GVxxx, NVxxx) + Mật khẩu (SHA-256)"]

    subgraph ROLE1["1. KHÔNG GIAN QUẢN TRỊ VIÊN (QUAN_TRI)"]
        A1["1.1. Quản lý Danh mục 03 Môn học MOS<br/>(MOS Word, MOS Excel, MOS PowerPoint)"]
        A2["1.2. Quản lý Lớp học MOS &<br/>Xếp Học viên vào lớp"]
        A3["1.3. Quản lý Tài khoản 03 Vai trò<br/>(Khóa mềm Soft Delete & Reset MK)"]
        A4["1.4. Thống kê Sĩ số, Chuyên cần<br/>& Kết quả Bài tập toàn hệ thống"]
    end

    subgraph ROLE2["2. KHÔNG GIAN GIẢNG VIÊN (GIANG_VIEN)"]
        T1["2.1. Tổng quan Lớp học MOS phụ trách<br/>(Sĩ số, Lịch học, Tiến độ buổi)"]
        T2["2.2. Điểm danh Buổi học (<= UTC+7)<br/>& Cảnh báo vắng > 20%"]
        T3["2.3. Quản lý Buổi học & Đăng tải<br/>Tập tin thực hành (.docx, .xlsx, .pptx, .pdf, .mp3)"]
        T4["2.4. Giao Bài tập thực hành MOS<br/>& Chấm điểm (0-10) - Nhận xét sửa bài"]
    end

    subgraph ROLE3["3. KHÔNG GIAN HỌC VIÊN (HOC_VIEN)"]
        S1["3.1. Tổng quan Tiến độ Cá nhân<br/>(% Chuyên cần & Điểm trung bình MOS)"]
        S2["3.2. Lộ trình Buổi học (Timeline dọc)<br/>Nghe Audio .mp3 & Tải File thực hành mẫu"]
        S3["3.3. Nộp Bài tập thực hành trực tuyến<br/>(Xét Đúng/Trễ hạn, Nộp đè & Xem lời sửa bài)"]
        S4["3.4. Thông tin cá nhân &<br/>Đổi mật khẩu bảo mật (SHA-256)"]
    end

    LOGIN -->|"vaitro = QUAN_TRI"| ROLE1
    LOGIN -->|"vaitro = GIANG_VIEN"| ROLE2
    LOGIN -->|"vaitro = HOC_VIEN"| ROLE3
```
*Hình 8-1. Sơ đồ phân luồng Menu giao diện theo 03 vai trò người dùng*

---

## 2. Danh mục Biểu mẫu Nhập liệu (`Input F1` $\rightarrow$ `F6`)

| Mã Form | Tên màn hình nhập liệu (`Input`) | Actor thao tác | Các trường nhập liệu & Ràng buộc kiểm tra trên giao diện |
| :-: | :--- | :--- | :--- |
| **F1** | **Màn hình Đăng nhập & Đổi mật khẩu** | Cả 3 vai trò | `Email / Tên đăng nhập`, `Mật khẩu` (ẩn/hiện ký tự); form đổi mật khẩu kiểm tra `Mật khẩu mới` $\ge 6$ ký tự và khớp `Xác nhận mật khẩu mới` (`BR02`). |
| **F2** | **Form Quản lý Môn học MOS & Lớp học** | Quản trị viên | `Mã môn` (`MOS-WORD`, `MOS-EXCEL`, `MOS-PPT`), `Tên môn`, `Phiên bản Office`, `Số buổi`; Form tạo lớp gồm `Mã lớp`, `Tên lớp`, chọn `Môn học MOS`, chọn `Giảng viên`, `Lịch học`, `Ngày khai giảng – kết thúc`, `Sĩ số tối đa` (`BR01`, `BR03`). |
| **F3** | **Form Thêm Học viên & Xếp vào Lớp MOS** | Quản trị viên | `Họ tên`, `Ngày sinh`, `SĐT`, `Email cá nhân` (`UQ_HOCVIEN_EMAIL`, tự sinh tài khoản `NGUOIDUNG`); chọn `Lớp học MOS` cần xếp (kiểm tra `siso_hientai < siso_toida` và không trùng trong cùng lớp – `BR03`). |
| **F4** | **Form Điểm danh Buổi học** | Giảng viên | Chọn `Buổi học` ($\le$ `UTC+7`), danh sách học viên đang học mặc định tích sẵn `Có mặt`, cho phép chuyển sang `Vắng` và lưu trong 1 chạm (`BR04`). |
| **F5** | **Form Đăng Học liệu & Giao Bài tập MOS** | Giảng viên | Chọn `Buổi học`, nhập `Tiêu đề bài tập`, chọn `Nhóm kỹ năng` (*Lý thuyết MOS* / *Thực hành Office*), nhập `Mô tả các Task`, chọn tệp đính kèm (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3` $\le 25\text{MB}$), chọn `Hạn nộp` (`hannop > ngaygiao` – `BR05`). |
| **F6** | **Form Nộp Bài làm & Form Chấm điểm – Nhận xét** | Học viên & Giảng viên | *Học viên:* Chọn tệp bài làm Office ($\le 10\text{MB}$), `Ghi chú nộp` (khóa nút nộp đè khi đã chấm).<br>*Giảng viên:* Nhập `Điểm số (0,0 – 10,0)` và `Nhận xét sửa lỗi từng Task` (`BR06`). |

*Bảng 8-1: Danh mục 06 màn hình nhập liệu (Input Forms)*

---

## 3. Danh mục Màn hình Hiển thị & Kết xuất (`Output R1` $\rightarrow$ `R4` khớp `BM-01` $\rightarrow$ `BM-04`)

| Mã Output | Tên màn hình kết xuất (`Output`) | Khớp Biểu mẫu | Actor xem | Nội dung hiển thị chính |
| :-: | :--- | :-: | :--- | :--- |
| **R1** | **Bảng Danh sách Môn học MOS & Lớp học** | `BM-01` | Quản trị viên, Giảng viên | Danh sách 03 môn MOS, các lớp đang mở, giảng viên phụ trách, lịch học, sĩ số `siso_hientai / siso_toida` và danh sách học viên trong lớp. |
| **R2** | **Sổ Điểm danh & Cây Lộ trình Học liệu Buổi học** | `BM-02` | Giảng viên, Học viên | Timeline buổi học `Buổi 1..N`, trình phát Audio `.mp3`, danh sách tệp thực hành `.docx`/`.xlsx`/`.pptx` tải về, bảng chuyên cần và nhãn cảnh báo đỏ nếu học viên **vắng $> 20\%$**. |
| **R3** | **Bảng Theo dõi Bài nộp & Kết quả Chấm sửa bài** | `BM-03` | Giảng viên, Học viên | Trạng thái bài nộp (`Đúng hạn`, `Trễ hạn`, `Đã chấm`), tệp bài làm đã nộp, điểm chấm thang `10` và hộp thoại lời nhận xét sửa lỗi từng Task của giảng viên. |
| **R4** | **Dashboard Thống kê Chuyên cần & Kết quả Lớp MOS** | `BM-04` | Quản trị viên, Giảng viên | Biểu đồ tròn SVG & bảng tổng hợp tỷ lệ chuyên cần trung bình, tỷ lệ hoàn thành bài tập thực hành (`Đúng hạn` / `Trễ hạn` / `Chưa nộp`) và Điểm trung bình rèn luyện của từng lớp MOS. |

*Bảng 8-2: Danh mục 04 màn hình kết xuất thông tin (Outputs)*

---

## 4. Bản thiết kế Bố cục Khung màn hình (Wireframe dùng cho Figma)

### 4.1. Frame 1 trên Figma: Màn hình Giảng viên (`TeacherPortalPage`)
```text
+-----------------------------------------------------------------------------------+
| [Logo MOS Learning]   LỚP HỌC PHỤ TRÁCH  |  THỐNG KÊ LỚP     [ThS. Trần Minh Tuấn]|
+-----------------------------------------------------------------------------------+
|  THẺ TỔNG QUAN LỚP: LOP-EXCEL-01 (Lớp Thực hành MOS Excel 2019/365 - Khóa 01)     |
|  Sĩ số: 3/25 Học viên | Lịch: Tối 2-4-6 (Lab 201)     [Điểm Danh] [DS Điểm danh] |
+-----------------------------------------------------------------------------------+
|  DANH SÁCH CHUYÊN ĐỀ BUỔI HỌC (ACCORDION)                                         |
|  v Buổi 1: Quản lý Worksheets, Freeze Panes & Định dạng Bảng tính (Tables)        |
|  v Buổi 2: Conditional Formatting & Nhóm hàm IF / SUMIFS / COUNTIFS               |
|  v Buổi 3: Nhóm hàm Tra cứu VLOOKUP, INDEX - MATCH & Xử lý chuỗi nâng cao         |
|    +---------------------------------------------------------------------------+  |
|    | [Tài liệu thực hành buổi 3]                      [+ Tải lên Học liệu <=25M]|  |
|    |  - Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx                      [Tải về]  |  |
|    |  - DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx                       [Tải về]  |  |
|    |  - Audio_HuongDan_ThuatNgu_MOS_Excel.mp3             [ (>) Phát Audio ]   |  |
|    +---------------------------------------------------------------------------+  |
|    | [Bài tập Project 3: Thực hành VLOOKUP & INDEX-MATCH]  Hạn: 15/10/2026     |  |
|    |  HV001 - Trần Ngọc Minh Anh | Bài nộp: ...VLOOKUP.xlsx | [Đã chấm: 9.5/10]|  |
|    |  Nhận xét GV: Hoàn thành xuất sắc 4 Task, cố định địa chỉ $A$2:$D$20 đúng.|  |
|    +---------------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------------+
```

### 4.2. Frame 2 trên Figma: Màn hình Học viên (`StudentPortalPage`)
```text
+-----------------------------------------------------------------------------------+
| [Logo MOS Learning]  Chào, Trần Ngọc Minh Anh (HV001)   [Chọn lớp: LOP-EXCEL-01 v]|
+-----------------------------------------------------------------------------------+
| (!) Nhắc nhở: Bạn đang dùng mật khẩu mặc định 123456. [Đổi mật khẩu ngay ->]      |
+-----------------------------------------------------------------------------------+
| [Tab 1: Tổng quan Tiến độ]  [Tab 2: Lộ trình & Bài tập MOS]  [Tab 3: Hồ sơ & MK]  |
+------------------------+----------------------------------------------------------+
| CÂY TIMELINE BUỔI HỌC  | CHI TIẾT BUỔI 3: VLOOKUP & INDEX-MATCH TRONG MOS EXCEL   |
|                        |                                                          |
| (x) Buổi 1 (05/10)     | 1. Nghe hướng dẫn thuật ngữ tiếng Anh trên Excel:        |
|     Có mặt             |    [ (>) Play Audio_HuongDan_ThuatNgu_MOS_Excel.mp3 ]    |
|                        |                                                          |
| (x) Buổi 2 (07/10)     | 2. Tải tập tin thực hành gốc (Starter Files):            |
|     Có mặt             |    [Tải DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx]          |
|                        |    [Tải Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx]         |
| (*) Buổi 3 (09/10)     |                                                          |
|     Đang chọn          | 3. Nộp Bài tập Thực hành Project 3 (<= 10MB):            |
|                        |    Trạng thái: [ĐÃ CHẤM - Đã khóa nộp đè]                |
|                        |    Điểm số: 9.5 / 10                                     |
|                        |    Lời sửa bài của GV: Hoàn thành tốt cả 4 Task...       |
+------------------------+----------------------------------------------------------+
```
