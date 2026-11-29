# CHƯƠNG 7. THIẾT KẾ CHO CHỨC NĂNG 2: GIAO, NỘP VÀ CHẤM BÀI TẬP THỰC HÀNH MOS

* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

---

## 7.1. Sơ đồ chức năng Giao, Nộp và Chấm bài tập thực hành MOS
Trích và phân rã nhánh Nhóm chức năng 3 từ Sơ đồ phân cấp chức năng tổng thể (Hình 4-2):

```mermaid
flowchart TB
    ROOT["3. Giao – Nộp – Chấm Bài tập<br/>thực hành MOS & Thống kê"]

    F31["3.1. Giao Bài tập thực hành<br/>MOS theo bài học"]
    F32["3.2. Nộp Bài tập thực hành<br/>trực tuyến (Đúng/Trễ hạn)"]
    F33["3.3. Chấm điểm (0-10), Nhận xét<br/>sửa bài & Thống kê kết quả"]

    ROOT --- F31
    ROOT --- F32
    ROOT --- F33
```
*Hình 7-1. Sơ đồ chức năng Giao, Nộp và Chấm bài tập thực hành MOS*

---

## 7.2. Sơ đồ use-case chức năng Giao, Nộp và Chấm bài tập thực hành MOS

```mermaid
flowchart LR
    Teacher(("Giảng viên"))
    Student(("Học viên"))
    Admin(("Quản trị viên"))

    subgraph UC_Group2["Chức năng 2 (Chương 7): Giao, Nộp và Chấm Bài tập thực hành MOS"]
        UC31(["UC3.1: Giao Bài tập thực hành MOS theo bài học"])
        UC32(["UC3.2: Nộp Bài tập thực hành trực tuyến"])
        UC33(["UC3.3: Chấm điểm, Nhận xét sửa bài & Thống kê kết quả"])

        INC_HAN(["Kiểm tra hạn nộp > hiện tại & Đính kèm tệp đề <= 25MB"])
        EXT_XOA(["Chặn xóa bài tập nếu đã có học viên nộp bài"])

        INC_NOP(["Kiểm tra tệp <= 10MB & Phân loại Đúng hạn / Trễ hạn (UTC+7)"])
        EXT_DE(["Nộp đè tệp bài làm mới (khi chưa chấm điểm)"])

        INC_KHOA(["Lưu điểm (0-10), Khóa nộp đè & Tính ĐTB rèn luyện"])
        EXT_TK(["Xem thống kê tiến độ nộp bài & Điểm rèn luyện lớp"])

        UC31 -.->|"<<include>>"| INC_HAN
        EXT_XOA -.->|"<<extend>>"| UC31

        UC32 -.->|"<<include>>"| INC_NOP
        EXT_DE -.->|"<<extend>>"| UC32

        UC33 -.->|"<<include>>"| INC_KHOA
        EXT_TK -.->|"<<extend>>"| UC33
    end

    Teacher --- UC31
    Student --- UC32
    Teacher --- UC33
    Student --- UC33
    Admin --- UC33
```
*Hình 7-2. Sơ đồ Use Case chức năng Giao, Nộp và Chấm bài tập thực hành MOS*

**Mã PlantUML để vẽ Hình 7-2 trên Draw.io (`Arrange -> Insert -> Advanced -> PlantUML...`):**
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

### Kịch bản Use Case `UC3.1` – Giao Bài tập thực hành MOS theo bài học
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Use Case ID** | `UC3.1` (tương ứng `FR3.1`) |
| **Tên Use case** | Giao Bài tập thực hành MOS theo bài học |
| **Actor** | Chính: Giảng viên \| Nhận đề: Học viên trong lớp |
| **Mô tả** | Cho phép Giảng viên khởi tạo đề bài tập thực hành gắn với từng buổi học chuyên đề của lớp MOS, đính kèm tập tin dữ liệu gốc (`.docx`, `.xlsx`, `.pptx`, `.pdf`) và thiết lập thời hạn nộp (`hannop`). |
| **Pre-conditions** | Giảng viên đã đăng nhập hợp lệ và chọn buổi học thuộc lớp MOS mình đang phụ trách. |
| **Post-conditions** | Bản ghi bài tập mới được lưu vào bảng `BAITAP` và hiển thị ngay trên giao diện học tập của các học viên trong lớp. |
| **Luồng sự kiện chính** | 1. Giảng viên chọn buổi học của lớp và nhấn nút *Giao bài tập mới*.<br>2. Giảng viên nhập Tên bài tập, chọn Nhóm kỹ năng (*Lý thuyết MOS* hoặc *Thực hành Office*), nhập mô tả các Task yêu cầu, chọn tệp đề bài và nhập Hạn chót nộp bài (`hannop`).<br>3. Giảng viên nhấn *Công bố bài tập*.<br>4. Hệ thống thực hiện `<<include>>` *Kiểm tra hạn nộp $>$ hiện tại & Đính kèm tệp đề $\le 25\text{MB}$* (`BR05`).<br>5. Hệ thống lưu tệp đề bài vào `/uploads`, thêm bản ghi mới vào bảng `BAITAP` và thông báo giao bài tập thành công. |
| **Luồng sự kiện phụ** | - **4a. Hạn nộp nhỏ hơn hoặc bằng thời điểm giao bài (Ngoại lệ):** Hệ thống từ chối lưu và báo *"Hạn nộp bài tập phải lớn hơn thời điểm giao bài"*.<br>- **5a. `<<extend>>` Xóa bài tập:** Nếu bài tập chưa có học viên nào nộp bài thì cho phép xóa; nếu đã có bản ghi trong `BAINOP_HV` thì chặn xóa cứng (`BR01`). |

*Bảng 7-1: Mô tả kịch bản Use Case UC3.1 – Giao Bài tập thực hành MOS theo bài học*

### Kịch bản Use Case `UC3.2` – Nộp Bài tập thực hành trực tuyến
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Use Case ID** | `UC3.2` (tương ứng `FR3.2`) |
| **Tên Use case** | Nộp Bài tập thực hành trực tuyến |
| **Actor** | Học viên |
| **Mô tả** | Cho phép Học viên tải tập tin bài làm đã thực hành trên Word, Excel, PowerPoint lên hệ thống, tự động phân loại trạng thái `Đúng hạn` hoặc `Trễ hạn` theo giờ máy chủ (`UTC+7`) và cho phép nộp đè bản mới khi giảng viên chưa chấm điểm. |
| **Pre-conditions** | Học viên đã đăng nhập, thuộc danh sách lớp `GHIDANH` (`Đang học`) và lớp đã có bài tập được giao trong `BAITAP`. |
| **Post-conditions** | Tập tin bài làm được lưu trữ an toàn và bản ghi `BAINOP_HV` được tạo mới hoặc cập nhật kèm dấu thời gian `ngaynop`. |
| **Luồng sự kiện chính** | 1. Học viên mở buổi học trong *Lộ trình học chi tiết* và xem yêu cầu bài tập thực hành.<br>2. Học viên chọn tập tin bài làm từ máy tính (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.zip`), nhập ghi chú (nếu có) và nhấn *Nộp bài*.<br>3. Hệ thống thực hiện `<<include>>` *Kiểm tra tệp $\le 10\text{MB}$ & Phân loại Đúng hạn / Trễ hạn (`UTC+7`)*: nếu `ngaynop <= hannop` thì gán `trangthai_nop = 'Đúng hạn'`, ngược lại gán `'Trễ hạn'` (`BR05`, `BR06`).<br>4. Hệ thống lưu bản ghi vào bảng `BAINOP_HV` và hiển thị thông báo nộp bài thành công. |
| **Luồng sự kiện phụ** | - **3a. Tập tin vượt quá 10MB hoặc sai định dạng (Ngoại lệ):** Hệ thống từ chối nhận tệp và báo lỗi dung lượng/định dạng.<br>- **4a. `<<extend>>` Nộp đè tệp bài làm mới:** Khi bài nộp chưa được giảng viên chấm điểm (`trangthai_nop <> 'Đã chấm'`), học viên có thể chọn tệp mới để nộp đè thay thế bản cũ; nếu bài nộp đã ở trạng thái `Đã chấm`, hệ thống khóa nút nộp lại (`BR06`). |

*Bảng 7-2: Mô tả kịch bản Use Case UC3.2 – Nộp Bài tập thực hành trực tuyến*

### Kịch bản Use Case `UC3.3` – Chấm điểm, Nhận xét sửa bài và Thống kê kết quả
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Use Case ID** | `UC3.3` (tương ứng `FR3.3`) |
| **Tên Use case** | Chấm điểm, Nhận xét sửa bài và Thống kê kết quả |
| **Actor** | Giảng viên, Quản trị viên, Học viên |
| **Mô tả** | Cho phép Giảng viên chấm điểm thang `0,0 – 10,0` kèm lời nhận xét sửa lỗi từng Task cho bài nộp của học viên (đồng thời khóa nộp đè), tự động tính Điểm trung bình rèn luyện và xuất bảng thống kê kết quả học tập của lớp. |
| **Pre-conditions** | Đã có bài nộp của học viên trong bảng `BAINOP_HV`. |
| **Post-conditions** | Bản ghi `BAINOP_HV` chuyển sang `trangthai_nop = 'Đã chấm'`, lưu `diemso`, `nhanxet_gv`, `ngaynhanxet` và cập nhật bảng thống kê lớp. |
| **Luồng sự kiện chính** | 1. Giảng viên mở mục *Chấm bài & Nhận xét* của buổi học, tải tập tin bài làm của học viên về kiểm tra.<br>2. Giảng viên nhập Điểm số (`0,0 – 10,0`) và nội dung Nhận xét sửa lỗi chi tiết rồi nhấn *Lưu kết quả chấm*.<br>3. Hệ thống thực hiện `<<include>>` *Lưu điểm (`0–10`), Khóa nộp đè & Tính ĐTB rèn luyện*: cập nhật `BAINOP_HV` (`trangthai_nop = 'Đã chấm'`), khóa quyền nộp lại của bài tập đó và tính lại Điểm trung bình rèn luyện cho học viên (`BR06`).<br>4. Học viên mở màn hình cá nhân xem điểm số và lời nhận xét sửa bài của giảng viên. |
| **Luồng sự kiện phụ** | - **2a. Nhập điểm ngoài khoảng `0,0 – 10,0` (Ngoại lệ):** Hệ thống báo lỗi yêu cầu nhập điểm hợp lệ từ `0` đến `10`.<br>- **4a. `<<extend>>` Xem thống kê tiến độ nộp bài & Điểm rèn luyện lớp:** Giảng viên hoặc Quản trị viên mở màn hình *Thống kê Đào tạo* để xem tổng hợp tỷ lệ nộp bài (`Đúng hạn`, `Trễ hạn`, `Chưa nộp`), tỷ lệ chuyên cần và mặt bằng điểm rèn luyện của từng lớp MOS. |

*Bảng 7-3: Mô tả kịch bản Use Case UC3.3 – Chấm điểm, Nhận xét sửa bài và Thống kê kết quả*

---

## 7.3. Sơ đồ dữ liệu của chức năng 2
Sơ đồ dữ liệu phục vụ Chức năng 2 gồm 05 bảng (`LOPHOC`, `BAIHOC_LOP`, `BAITAP`, `HOCVIEN`, `BAINOP_HV`):

```mermaid
erDiagram
    LOPHOC ||--|{ BAIHOC_LOP : "malop"
    BAIHOC_LOP ||--o{ BAITAP : "mabaihoc"
    BAITAP ||--o{ BAINOP_HV : "mabaitap"
    HOCVIEN ||--o{ BAINOP_HV : "mahv"
```
*Hình 7-3. Sơ đồ dữ liệu của Chức năng 2 (Giao, Nộp và Chấm bài tập thực hành MOS)*

---

## 7.4. Sơ đồ tuần tự của chức năng 2

```mermaid
sequenceDiagram
    autonumber
    actor HV as Học viên
    actor GV as Giảng viên
    participant UI as client/ (Student & Teacher Portal)
    participant API as server/ (/api/upload & /api/db)
    participant DB as MySQL (BAITAP, BAINOP_HV)

    HV->>UI: Chọn tệp bài làm (.xlsx / .docx / .pptx <= 10MB) & bấm Nộp bài
    UI->>API: POST /api/upload { fileName, contentBase64 }
    API-->>UI: { ok: true, url: "/uploads/..." }
    UI->>API: POST /api/db (Lưu BAINOP_HV)
    API->>API: So sánh ngaynop (UTC+7) với hannop -> Đúng hạn / Trễ hạn
    API->>DB: INSERT / UPDATE BAINOP_HV
    DB-->>API: Lưu bài nộp thành công
    API-->>UI: { ok: true }
    UI-->>HV: Hiển thị trạng thái Đúng hạn / Trễ hạn

    GV->>UI: Tải bài làm về chấm, nhập Điểm (0-10) & Nhận xét sửa lỗi
    UI->>API: POST /api/db (Cập nhật chấm điểm BAINOP_HV)
    API->>DB: UPDATE BAINOP_HV SET diemso, nhanxet_gv, trangthai_nop = 'Đã chấm'
    DB-->>API: Xác nhận cập nhật
    API-->>UI: { ok: true }
    UI-->>GV: Khóa nộp đè & Cập nhật Điểm trung bình rèn luyện của Học viên
```
*Hình 7-4. Sơ đồ tuần tự Chức năng 2 (Nộp bài tập thực hành trực tuyến và Chấm điểm – Nhận xét)*
