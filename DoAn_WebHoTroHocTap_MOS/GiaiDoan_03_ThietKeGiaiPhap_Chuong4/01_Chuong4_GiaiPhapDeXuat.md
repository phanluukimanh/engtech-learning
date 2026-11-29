# CHƯƠNG 4. GIẢI PHÁP ĐỀ XUẤT

## 4.1. Kiến trúc tổng thể

```mermaid
flowchart TB
    subgraph Actors["TÁC NHÂN KHAI THÁC HỆ THỐNG (03 ACTORS)"]
        direction LR
        HV(("Học viên<br/>(HVxxx / Email)"))
        GV(("Giảng viên<br/>(GVxxx)"))
        QT(("Quản trị viên<br/>(NVxxx / admin)"))
    end

    UI["TRÌNH DUYỆT WEB – TẦNG GIAO DIỆN (client/: ReactJS + TypeScript + Tailwind CSS)<br/>Tương thích PC Phòng máy Tin học & Thiết bị di động (Chrome, Edge, Safari, Firefox – Phát trực tiếp MP3)"]

    subgraph Server["MÁY CHỦ ỨNG DỤNG WEB – TẦNG XỬ LÝ NGHIỆP VỤ (server/: Node.js + Express REST API)<br/>Xác thực SHA-256, Phân quyền RBAC 03 vai trò, Hàng đợi giao dịch writeQueue & Chuẩn giờ UTC+7"]
        direction LR
        M1["M1. Quản trị Danh mục,<br/>Lớp học & Tài khoản<br/>(03 Môn MOS, Bài khung,<br/>Lớp học, Xếp HV, Khóa mềm)"]
        M2["M2. Quản lý Giảng dạy,<br/>Điểm danh & Học liệu<br/>(Buổi học, Tệp mẫu Office,<br/>Điểm danh cảnh báo >20%)"]
        M3["M3. Giao – Nộp – Chấm<br/>Bài tập MOS & Thống kê<br/>(Xét Đúng/Trễ hạn, Điểm 10,<br/>Khóa nộp đè, ĐTB & Báo cáo)"]
    end

    DB[("CƠ SỞ DỮ LIỆU TẬP TRUNG (MySQL)<br/>WebHoTroHocTap_MOS (10 bảng 3NF)")]
    FS[("KHO LƯU TRỮ TỆP (File Storage)<br/>Học liệu & Đề bài (<= 25MB)<br/>Bài làm Học viên (<= 10MB)")]

    Actors <--> UI
    UI <-->|"HTTP / REST API (JSON)"| Server
    Server <-->|"SQL / Giao dịch tuần tự"| DB
    Server <-->|"Tải lên / Tải xuống an toàn"| FS
```
*Hình 4-1. Kiến trúc tổng thể Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS*

* **Các đối tượng tham gia khai thác:** **Học viên**, **Giảng viên** và **Quản trị viên** tương tác trực tiếp với hệ thống thông qua trình duyệt Web trên máy tính phòng thực hành hoặc thiết bị cá nhân.
* **Các module cần có:** Hệ thống được tổ chức thành **03 module nghiệp vụ độc lập** gồm:
  * **M1:** Quản trị Danh mục, Lớp học và Tài khoản.
  * **M2:** Quản lý Giảng dạy, Điểm danh và Học liệu Thực hành.
  * **M3:** Giao, Nộp, Chấm Bài tập Thực hành MOS và Thống kê Kết quả.
* **Cơ sở dữ liệu và lưu trữ:** Cơ sở dữ liệu quan hệ tập trung trên **MySQL** (gồm **10 bảng chuẩn 3NF**) kết hợp **Kho lưu trữ tệp riêng biệt (File Storage)** chứa tập tin thực hành mẫu Microsoft Office (`.docx`, `.xlsx`, `.pptx`), hướng dẫn (`.pdf`, `.mp3`) và bài nộp của học viên.

### 4.1.1. Mô tả Module M1 – Quản trị Danh mục, Lớp học và Tài khoản
* **Công dụng của module:** Thiết lập dữ liệu nền tảng gồm danh mục 03 môn học chuẩn MOS (*MOS Word, MOS Excel, MOS PowerPoint*) và 15 bài học khung chuẩn; quản lý hồ sơ giảng viên – học viên, khởi tạo lớp học, phân công giảng viên và xếp học viên vào lớp (kiểm tra chỗ trống và chống thêm trùng); đồng thời quản lý xác thực đăng nhập (`SHA-256`), đổi mật khẩu và phân quyền/khóa mềm tài khoản 03 vai trò.
* **Dữ liệu vào (Input data):** Thông tin môn học MOS, bài học khung kèm tệp mẫu gốc; hồ sơ giảng viên, học viên; thông tin mở lớp và thao tác thêm học viên vào lớp; mã đăng nhập/Email, mật khẩu và trạng thái tài khoản.
* **Dữ liệu ra (Output data):** Danh mục 03 môn MOS và khung bài học chuẩn hóa; danh sách lớp học kèm lộ trình buổi học (`Buổi 1..N`) và sĩ số đồng bộ tức thời; phiên làm việc phân luồng đúng vai trò (`RBAC`).
* **User sử dụng module này:** Quản trị viên (`FR1.1`, `FR1.2`, `FR1.3`) và cả 03 vai trò tài khoản khi đăng nhập / đổi mật khẩu (`FR1.3`).

### 4.1.2. Mô tả Module M2 – Quản lý Giảng dạy, Điểm danh và Học liệu Thực hành
* **Công dụng của module:** Hỗ trợ hoạt động dạy và học theo từng buổi học chuyên đề: giảng viên cập nhật nội dung buổi học, đăng tải đa tệp thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`) và thực hiện điểm danh chuyên cần theo ngày học thực tế (`UTC+7`, cảnh báo khi học viên vắng $> 20\%$); học viên theo dõi lộ trình buổi học, nghe hướng dẫn thuật ngữ và tải tập tin thực hành gốc về máy.
* **Dữ liệu vào (Input data):** Mã lớp phụ trách, mã buổi học, nội dung dặn dò, các tệp học liệu tải lên ($\le 25\text{MB}$), trạng thái điểm danh (`Có mặt` / `Vắng`) và thao tác tra cứu buổi học của học viên.
* **Dữ liệu ra (Output data):** Kho học liệu thực hành theo từng buổi của lớp, sổ điểm danh kèm tỷ lệ `% chuyên cần` cá nhân và danh sách cảnh báo học viên vắng nhiều.
* **User sử dụng module này:** Giảng viên (`FR2.1`, `FR2.2`) và Học viên (`FR2.3`).

### 4.1.3. Mô tả Module M3 – Giao, Nộp, Chấm Bài tập Thực hành MOS và Thống kê Kết quả
* **Công dụng của module:** Khép kín chu trình rèn luyện kỹ năng thực hành Office: giảng viên giao bài tập theo từng buổi học kèm tệp đề gốc và hạn nộp; học viên nộp tệp bài làm trực tuyến ($\le 10\text{MB}$, tự động xét `Đúng hạn` / `Trễ hạn`, cho phép nộp đè khi chưa chấm); giảng viên chấm điểm thang `0,0 – 10,0`, ghi nhận xét sửa bài theo từng Task (khóa nộp đè) và tổng hợp thống kê chuyên cần – kết quả bài tập của lớp.
* **Dữ liệu vào (Input data):** Thông tin đề bài tập, nhóm kỹ năng (*Lý thuyết MOS* / *Thực hành Office*), tệp đề bài, hạn nộp; tệp bài làm học viên tải lên; điểm số thang `10`, lời nhận xét sửa lỗi và bộ lọc lớp học cần thống kê.
* **Dữ liệu ra (Output data):** Danh sách bài nộp đã phân loại hạn nộp, điểm chấm kèm lời sửa bài chi tiết, Điểm trung bình rèn luyện của học viên và bảng báo cáo thống kê tình hình học tập theo lớp.
* **User sử dụng module này:** Giảng viên (`FR3.1`, `FR3.3`), Học viên (`FR3.2`, `FR3.3`) và Quản trị viên (`FR3.3`).

---

## 4.2. Giải pháp công nghệ

1. **Mô hình triển khai:** Hệ thống được xây dựng theo mô hình **Ứng dụng Web (Web Application)** kiến trúc **Client–Server tách biệt** (`client/` và `server/`), cho phép Học viên, Giảng viên và Quản trị viên truy cập trực tiếp qua trình duyệt Web (Chrome, Edge, Safari, Firefox) trên máy tính phòng máy thực hành hoặc thiết bị cá nhân mà không cần cài đặt phần mềm phụ trợ.
2. **Công nghệ phát triển:** Các công nghệ sử dụng cho từng tầng của hệ thống được tổng hợp tại **Bảng 4-1**:

| Thành phần | Công nghệ sử dụng | Mục đích sử dụng trong đề tài |
| :--- | :--- | :--- |
| **Front-end (`client/`)** | **ReactJS + TypeScript + Tailwind CSS (Vite)** | Xây dựng giao diện Web SPA phản hồi tức thời cho 03 vai trò, hiển thị cây lộ trình Timeline buổi học, phát trực tiếp Audio `.mp3` và kiểm tra kiểu dữ liệu chặt chẽ. |
| **Back-end / API (`server/`)** | **Node.js + Express (REST API)** | Xử lý nghiệp vụ trung tâm, xác thực đăng nhập băm mật khẩu `SHA-256`, phân quyền `RBAC`, tuần tự hóa giao dịch qua `writeQueue` và đồng bộ giờ chuẩn `UTC+7`. |
| **Cơ sở dữ liệu** | **MySQL (`InnoDB`, `utf8mb4`)** | Lưu trữ tập trung **10 bảng dữ liệu chuẩn 3NF**, đảm bảo toàn vẹn tham chiếu khóa ngoại (`FK`) và ràng buộc miền giá trị (`CHECK`). |
| **Lưu trữ tệp** | **Local / Static File Storage (`/files`, `/uploads`)** | Lưu trữ tách biệt tệp thực hành mẫu và đề bài ($\le 25\text{MB}$) với tệp bài làm học viên ($\le 10\text{MB}$), kiểm soát định dạng Office an toàn và khóa quyền thực thi. |

*Bảng 4-1: Giải pháp công nghệ đề xuất*

3. **Kiến trúc công nghệ:** Luồng trao đổi dữ liệu giữa các tầng được tổ chức theo chuỗi:
   `Người dùng (03 Actors)` $\rightarrow$ `Trình duyệt Web (ReactJS client/ cổng 5173)` $\rightarrow$ `HTTP / REST API (JSON)` $\rightarrow$ `Back-end (Node.js/Express server/ cổng 3001)` $\rightarrow$ `CSDL MySQL (10 bảng 3NF)` & `Kho lưu trữ tệp (/uploads)`.
4. **Môi trường và công cụ hỗ trợ:** Sử dụng **Visual Studio Code** để lập trình, **WampServer & phpMyAdmin** để quản trị MySQL, **Draw.io** để mô hình hóa các sơ đồ phân tích thiết kế (BPC, Use Case, ERD, Activity, Sequence) và **Git / GitHub + Vercel** để quản lý mã nguồn và triển khai trực tuyến.

---

## 4.3. Sơ đồ chức năng
Sơ đồ phân cấp chức năng (**BPC / BFD** – Hình 4-2) mô tả cấu trúc phân cấp tĩnh toàn bộ **03 nhóm chức năng và 09 chức năng nghiệp vụ (`1.1` $\rightarrow$ `3.3`)** dưới dạng hình cây (các đường nối phân cấp không có mũi tên và không gắn tác nhân theo đúng quy chuẩn lý thuyết):

```mermaid
flowchart TB
    ROOT["WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS"]

    G1["1. Quản trị Danh mục,<br/>Lớp học & Tài khoản"]
    G2["2. Quản lý Giảng dạy,<br/>Điểm danh & Học liệu"]
    G3["3. Giao – Nộp – Chấm<br/>Bài tập MOS & Thống kê"]

    ROOT --- G1
    ROOT --- G2
    ROOT --- G3

    G1 --- F11["1.1. Quản lý Môn học MOS<br/>& Bài học khung"]
    G1 --- F12["1.2. Quản lý Lớp học MOS<br/>& Xếp Học viên vào lớp"]
    G1 --- F13["1.3. Đăng nhập, Đổi mật khẩu<br/>& Phân quyền tài khoản"]

    G2 --- F21["2.1. Quản lý Buổi học &<br/>Đăng tải Học liệu thực hành"]
    G2 --- F22["2.2. Ghi nhận Điểm danh<br/>chuyên cần theo buổi học"]
    G2 --- F23["2.3. Xem lịch buổi học,<br/>Nghe hướng dẫn & Tải học liệu"]

    G3 --- F31["3.1. Giao Bài tập thực hành<br/>MOS theo bài học"]
    G3 --- F32["3.2. Nộp Bài tập thực hành<br/>trực tuyến"]
    G3 --- F33["3.3. Chấm điểm, Nhận xét sửa bài<br/>& Thống kê kết quả"]
```
*Hình 4-2. Sơ đồ phân cấp chức năng (BPC) – 03 nhóm, 09 chức năng*

---

## 4.4. Sơ đồ use-case tổng quát
Sơ đồ Use Case tổng quát (Hình 4-3) khái quát hóa kịch bản tương tác giữa **03 tác nhân** (`Học viên`, `Giảng viên`, `Quản trị viên`) với **03 nhóm Use Case tổng quát** (và 09 Use Case thành phần) của hệ thống:

```mermaid
flowchart LR
    subgraph LeftActors["Tác nhân dạy & học"]
        direction TB
        Student(("Học viên"))
        Teacher(("Giảng viên"))
    end

    subgraph System["Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS"]
        direction TB
        UC1(["1. Quản trị Danh mục Môn học MOS,<br/>Lớp học & Phân quyền tài khoản"])
        UC2(["2. Quản lý Giảng dạy, Điểm danh<br/>& Học liệu thực hành theo buổi"])
        UC3(["3. Giao – Nộp – Chấm Bài tập<br/>thực hành MOS & Thống kê kết quả"])
    end

    subgraph RightActors["Tác nhân quản trị"]
        direction TB
        Admin(("Quản trị viên"))
    end

    Student --- UC1
    Student --- UC2
    Student --- UC3

    Teacher --- UC1
    Teacher --- UC2
    Teacher --- UC3

    UC1 --- Admin
    UC3 --- Admin
```
*Hình 4-3. Sơ đồ Use Case tổng quát của Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS*

**Mã PlantUML chuẩn để vẽ lại Hình 4-3 trên Draw.io (`Arrange -> Insert -> Advanced -> PlantUML...`):**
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
