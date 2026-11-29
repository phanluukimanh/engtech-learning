# CHƯƠNG 6. THIẾT KẾ CHO CHỨC NĂNG 1: QUẢN LÝ LỚP HỌC MOS, ĐIỂM DANH VÀ HỌC LIỆU THỰC HÀNH

* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

---

## 6.1. Sơ đồ chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành
Trích nhánh chức năng quản lý lớp học, buổi học – điểm danh và học liệu thực hành từ Sơ đồ phân cấp chức năng tổng thể (Hình 4-2):

```mermaid
flowchart TB
    ROOT["1 & 2. Quản lý Lớp học MOS,<br/>Điểm danh & Học liệu thực hành"]

    F12["1.2. Quản lý Lớp học MOS<br/>& Xếp Học viên vào lớp"]
    F21["2.1. Quản lý Buổi học &<br/>Đăng tải Học liệu thực hành"]
    F22["2.2. Ghi nhận Điểm danh<br/>chuyên cần theo buổi học"]
    F23["2.3. Xem lịch buổi học,<br/>Nghe hướng dẫn & Tải học liệu"]

    ROOT --- F12
    ROOT --- F21
    ROOT --- F22
    ROOT --- F23
```
*Hình 6-1. Sơ đồ chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành*

---

## 6.2. Sơ đồ use-case chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành

```mermaid
flowchart LR
    Admin(("Quản trị viên"))
    Teacher(("Giảng viên"))
    Student(("Học viên"))

    subgraph UC_Group1["Chức năng 1 (Chương 6): Quản lý Lớp học MOS, Điểm danh & Học liệu thực hành"]
        UC12(["UC1.2: Quản lý Lớp học MOS & Xếp Học viên vào lớp"])
        UC21(["UC2.1: Quản lý Buổi học & Đăng tải Học liệu thực hành"])
        UC22(["UC2.2: Ghi nhận Điểm danh chuyên cần theo buổi học"])
        UC23(["UC2.3: Xem lịch buổi học, Nghe hướng dẫn & Tải học liệu"])

        INC_SISO(["Kiểm tra sĩ số & Chống trùng HV trong lớp"])
        INC_SINH(["Tự động sinh danh sách Buổi học 1..N"])
        EXT_RUT(["Cập nhật trạng thái Nghỉ học (-1 sĩ số)"])

        INC_FILE(["Kiểm tra định dạng Office/PDF/MP3 & <= 25MB"])
        INC_NGAY(["Kiểm tra ngày buổi học <= UTC+7 & Tích sẵn Có mặt"])
        EXT_CANHBAO(["Cảnh báo học viên vắng > 20% số buổi"])

        UC12 -.->|"<<include>>"| INC_SISO
        UC12 -.->|"<<include>>"| INC_SINH
        EXT_RUT -.->|"<<extend>>"| UC12

        UC21 -.->|"<<include>>"| INC_FILE
        UC22 -.->|"<<include>>"| INC_NGAY
        EXT_CANHBAO -.->|"<<extend>>"| UC22
    end

    Admin --- UC12
    Teacher --- UC21
    Teacher --- UC22
    Student --- UC23
```
*Hình 6-2. Sơ đồ Use Case chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành*

**Mã PlantUML để vẽ Hình 6-2 trên Draw.io (`Arrange -> Insert -> Advanced -> PlantUML...`):**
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

### Kịch bản Use Case `UC1.2` – Quản lý Lớp học MOS và Xếp Học viên vào lớp
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Use Case ID** | `UC1.2` (tương ứng `FR1.2`) |
| **Tên Use case** | Quản lý Lớp học MOS và Xếp Học viên vào lớp |
| **Actor** | Quản trị viên |
| **Mô tả** | Cho phép Quản trị viên tạo lớp học mới theo môn MOS (*MOS Word, MOS Excel, MOS PowerPoint*), phân công Giảng viên phụ trách, tự động khởi tạo lộ trình các buổi học (`Buổi 1..N`) và thêm Học viên vào danh sách lớp chính thức. |
| **Pre-conditions** | 1. Quản trị viên đã đăng nhập thành công bằng tài khoản `QUAN_TRI`.<br>2. Danh mục môn học `KHOAHOC` và hồ sơ `GIANGVIEN`, `HOCVIEN` đã có trên hệ thống. |
| **Post-conditions** | 1. Lớp học mới được lưu vào `LOPHOC` kèm danh sách buổi học trong `BAIHOC_LOP`.<br>2. Bản ghi xếp lớp được lưu vào `GHIDANH` (`Đang học`) và cột `siso_hientai` của lớp được tăng thêm `1`. |
| **Luồng sự kiện chính** | 1. Quản trị viên chọn chức năng *Quản lý Lớp học & Xếp lớp*.<br>2. Quản trị viên nhập thông tin tạo lớp mới (Mã lớp, Tên lớp, chọn Môn học MOS, chọn Giảng viên phụ trách, Lịch học, Ngày khai giảng – kết thúc, Sĩ số tối đa) và nhấn *Lưu lớp học*.<br>3. Hệ thống thực hiện `<<include>>` *Tự động sinh danh sách Buổi học 1..N* vào bảng `BAIHOC_LOP` theo môn MOS đã chọn và lưu lớp mới.<br>4. Để xếp học viên vào lớp, Quản trị viên chọn lớp học, chọn hồ sơ Học viên (`HVxxx`) và nhấn *Thêm vào lớp*.<br>5. Hệ thống thực hiện `<<include>>` *Kiểm tra sĩ số & Chống trùng HV trong lớp*: xác nhận `siso_hientai < siso_toida` và học viên chưa có trong danh sách lớp này (`BR03`).<br>6. Hệ thống lưu bản ghi `GHIDANH` (`trangthai = 'Đang học'`), cập nhật `siso_hientai + 1` ở bảng `LOPHOC` và thông báo thành công. |
| **Luồng sự kiện phụ** | - **5a. Lớp đã đủ sĩ số hoặc Học viên đã có trong lớp (Ngoại lệ):** Hệ thống từ chối lưu và hiển thị thông báo *"Lớp đã đủ sĩ số tối đa"* hoặc *"Học viên này đã có trong danh sách lớp"*.<br>- **6a. `<<extend>>` Cập nhật trạng thái Nghỉ học:** Quản trị viên chuyển trạng thái của một học viên trong lớp sang `Đã nghỉ` $\rightarrow$ Hệ thống giảm `siso_hientai - 1` và ẩn học viên khỏi sổ điểm danh các buổi kế tiếp. |

*Bảng 6-1: Mô tả kịch bản Use Case UC1.2 – Quản lý Lớp học MOS và Xếp Học viên vào lớp*

### Kịch bản Use Case `UC2.1` – Quản lý Buổi học và Đăng tải Học liệu thực hành
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Use Case ID** | `UC2.1` (tương ứng `FR2.1`) |
| **Tên Use case** | Quản lý Buổi học và Đăng tải Học liệu thực hành |
| **Actor** | Giảng viên |
| **Mô tả** | Cho phép Giảng viên cập nhật nội dung bài giảng từng buổi và đăng tải nhiều tập tin thực hành mẫu Microsoft Office (`.docx`, `.xlsx`, `.pptx`), tài liệu hướng dẫn (`.pdf`) hoặc âm thanh thuật ngữ (`.mp3`) cho lớp phụ trách. |
| **Pre-conditions** | 1. Giảng viên đã đăng nhập hợp lệ bằng tài khoản `GIANG_VIEN`.<br>2. Lớp học được chọn do Giảng viên đó phụ trách và đã có danh sách buổi học trong `BAIHOC_LOP`. |
| **Post-conditions** | Thông tin buổi học được cập nhật và các tập tin học liệu mới được lưu vào bảng `TAILIEU_BAIHOC` để Học viên trong lớp tải về. |
| **Luồng sự kiện chính** | 1. Giảng viên mở lớp học MOS mình phụ trách và chọn một buổi học cụ thể từ `Buổi 1` đến `Buổi N`.<br>2. Giảng viên cập nhật tiêu đề chuyên đề, tóm tắt nội dung buổi học và chọn tập tin thực hành mẫu từ máy tính để tải lên.<br>3. Hệ thống thực hiện `<<include>>` *Kiểm tra định dạng Office/PDF/MP3 & $\le 25\text{MB}$* (`BR05`).<br>4. Hệ thống lưu tập tin vào thư mục `/uploads`, thêm bản ghi vào `TAILIEU_BAIHOC` gắn với `mabaihoc` và hiển thị ngay trên giao diện buổi học. |
| **Luồng sự kiện phụ** | - **3a. Tập tin sai định dạng hoặc vượt quá 25MB (Ngoại lệ):** Hệ thống chặn tải lên và hiển thị thông báo *"Chỉ chấp nhận tệp DOCX, XLSX, PPTX, PDF, MP3, ZIP có dung lượng tối đa 25MB"*. |

*Bảng 6-2: Mô tả kịch bản Use Case UC2.1 – Quản lý Buổi học và Đăng tải Học liệu thực hành*

### Kịch bản Use Case `UC2.2` – Ghi nhận Điểm danh chuyên cần theo buổi học
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Use Case ID** | `UC2.2` (tương ứng `FR2.2`) |
| **Tên Use case** | Ghi nhận Điểm danh chuyên cần theo buổi học |
| **Actor** | Giảng viên |
| **Mô tả** | Cho phép Giảng viên điểm danh nhanh học viên theo từng buổi học thực tế của lớp và tự động cảnh báo những học viên vắng mặt quá 20% tổng số buổi. |
| **Pre-conditions** | Giảng viên đã đăng nhập và chọn lớp học MOS đang diễn ra do mình phụ trách. |
| **Post-conditions** | Trạng thái chuyên cần của buổi học được lưu vào `BAIHOC_LOP`, tỷ lệ `% chuyên cần` cá nhân được cập nhật tức thời. |
| **Luồng sự kiện chính** | 1. Giảng viên bấm nút *Điểm Danh* trên thẻ lớp học và chọn buổi học cần điểm danh.<br>2. Hệ thống thực hiện `<<include>>` *Kiểm tra ngày buổi học $\le$ `UTC+7` & Tích sẵn Có mặt*: chỉ mở điểm danh cho buổi đã hoặc đang diễn ra, ẩn học viên `Đã nghỉ` và mặc định tích sẵn *Có mặt* cho cả lớp (`BR04`).<br>3. Giảng viên bỏ tích (chuyển sang *Vắng*) đối với các học viên nghỉ học và nhấn *Lưu điểm danh*.<br>4. Hệ thống lưu kết quả điểm danh kèm ngày điểm danh thực tế và tính lại tỷ lệ `% chuyên cần` của từng học viên. |
| **Luồng sự kiện phụ** | - **2a. Chọn buổi học có ngày trong tương lai ($>$ `UTC+7`):** Hệ thống khóa nút lưu điểm danh và báo *"Chưa tới ngày diễn ra buổi học"*.<br>- **4a. `<<extend>>` Cảnh báo học viên vắng $> 20\%$ số buổi:** Nếu tổng số buổi vắng của học viên vượt quá $20\%$ tổng số buổi của khóa, hệ thống tự động gắn nhãn cảnh báo màu đỏ bên cạnh tên học viên. |

*Bảng 6-3: Mô tả kịch bản Use Case UC2.2 – Ghi nhận Điểm danh chuyên cần theo buổi học*

---

## 6.3. Sơ đồ dữ liệu của chức năng 1
Sơ đồ dữ liệu phục vụ Chức năng 1 gồm 07 bảng liên kết trực tiếp (`KHOAHOC`, `GIANGVIEN`, `HOCVIEN`, `LOPHOC`, `GHIDANH`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`):

```mermaid
erDiagram
    KHOAHOC ||--o{ LOPHOC : "makhoahoc"
    GIANGVIEN ||--o{ LOPHOC : "magv"
    LOPHOC ||--o{ GHIDANH : "malop"
    HOCVIEN ||--o{ GHIDANH : "mahv"
    LOPHOC ||--|{ BAIHOC_LOP : "malop"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "mabaihoc"
```
*Hình 6-3. Sơ đồ dữ liệu của Chức năng 1 (Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành)*

---

## 6.4. Sơ đồ tuần tự của chức năng 1

```mermaid
sequenceDiagram
    autonumber
    actor GV as Giảng viên
    participant UI as client/ TeacherPortalPage
    participant API as server/ (/api/upload & /api/db)
    participant DB as MySQL (BAIHOC_LOP, TAILIEU_BAIHOC)

    GV->>UI: Chọn Buổi học (<= UTC+7), đánh dấu HV Vắng & bấm Lưu điểm danh
    UI->>API: POST /api/db (Cập nhật điểm danh BAIHOC_LOP)
    API->>DB: UPDATE BAIHOC_LOP SET ngayhoc_thucte, tomtat_noidung
    DB-->>API: Xác nhận lưu thành công
    API-->>UI: { ok: true }
    UI-->>GV: Hiển thị % chuyên cần & Cảnh báo đỏ nếu HV vắng > 20%

    GV->>UI: Chọn tệp thực hành mẫu (.xlsx / .docx / .pdf) & bấm Tải lên
    UI->>API: POST /api/upload { fileName, contentBase64 }
    API->>API: Kiểm tra định dạng cho phép & dung lượng <= 25MB
    API-->>UI: { ok: true, url: "/uploads/..." }
    UI->>API: POST /api/db (Thêm bản ghi TAILIEU_BAIHOC)
    API->>DB: INSERT INTO TAILIEU_BAIHOC
    DB-->>API: Hoàn tất lưu học liệu
    API-->>UI: { ok: true }
    UI-->>GV: Hiển thị tệp thực hành mới trong buổi học
```
*Hình 6-4. Sơ đồ tuần tự Chức năng 1 (Điểm danh buổi học và Đăng tải Học liệu thực hành MOS)*
