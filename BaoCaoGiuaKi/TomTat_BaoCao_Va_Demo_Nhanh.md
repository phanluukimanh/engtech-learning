# KỊCH BẢN BÁO CÁO TRỰC TIẾP: SƠ ĐỒ DRAW.IO & DEMO HỆ THỐNG (ĐI THẲNG VÀO VẤN ĐỀ)

**Đề tài:** Xây dựng Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng (**EngTech Learning**)  
**Sinh viên thực hiện:** Phan Lưu Kim Anh  
**Giảng viên hướng dẫn:** Thạc sĩ Trịnh Thanh Duy  

---

## PHẦN 1: CHUẨN BỊ MỞ SẴN TRƯỚC KHI VÀO BÁO CÁO (1 PHÚT)

1. Bật **WampServer** (biểu tượng dưới khay hệ thống chuyển sang **màu xanh lá**).
2. Chạy ứng dụng bằng file **`Chay_Ung_Dung_Web.bat`** trong `d:\11.Thực Tập Chuyên Nganh\` (hoặc chạy 2 terminal `server/` và `client/`):
   * **Backend REST API (`server/`):** `http://127.0.0.1:3001` (Node.js + Express)
   * **Frontend Giao diện (`client/`):** `http://localhost:5173` (ReactJS + TypeScript + Tailwind CSS)
3. Mở sẵn **3 tab trình duyệt** theo đúng thứ tự trình bày:
   * **Tab trình duyệt 1:** **Draw.io** mở sẵn file **`EngTechLearning.drawio`** (gồm 6 tab sơ đồ).
   * **Tab trình duyệt 2:** **`http://localhost:5173/`** (Giao diện Web EngTech Learning).
   * **Tab trình duyệt 3:** **`http://localhost/phpmyadmin`** $\rightarrow$ chọn CSDL **`engtech_learning`** (16 bảng MySQL).

---

## PHẦN 2: KỊCH BẢN TRÌNH BÀY 6 SƠ ĐỒ TRÊN DRAW.IO (~3 PHÚT)
*(Nguyên tắc nói: Không đọc lại chữ trên hình, mà nói thẳng **bài toán thực tế + lý do vì sao em thiết kế như vậy** để thầy biết mình làm chủ hệ thống).*

### 1. Mở đầu thẳng vào Bài toán & Kiến trúc (30 giây)
> *"Thưa thầy, đề tài **EngTech Learning** của em giải quyết quy trình vận hành thực tế tại trung tâm Ngoại ngữ & Tin học: từ khâu khách gửi thông tin tư vấn $\rightarrow$ mở lớp cố định $\rightarrow$ ghi danh xếp lớp $\rightarrow$ đến điểm danh và giao/chấm bài tập hàng ngày.
>
> *Về kiến trúc kỹ thuật, em tách độc lập 3 tầng: **Frontend React/TypeScript (`client/` chạy cổng 5173)**, **Backend REST API Node.js/Express (`server/` chạy cổng 3001)** và **CSDL MySQL gồm 16 bảng chuẩn 3NF**. Toàn bộ 6 sơ đồ em trình bày dưới đây đều khớp 1–1 với code và CSDL đang chạy thật."*

---

### 2. Mở Tab 1 (`UseCase_TongQuat.drawio`) & Tab 2 (`BFD_PhanCapChucNang`) (25 giây)
* **Thao tác:** Chiếu Tab 1 rồi chuyển sang Tab 2 trên Draw.io.
* **Lời nói đi thẳng vào vấn đề:**
> *"Hệ thống phục vụ **05 nhóm tác nhân** tương ứng với **05 nhóm Use Case lớn (UC1–UC5)** và phân rã thành **17 chức năng trên sơ đồ BFD**.*
> *Điểm em kiểm soát chặt ở đây là phân tách quyền: **Khách tìm hiểu** chỉ được tra cứu lịch khai giảng và gửi phiếu tư vấn; **Học viên** kế thừa quyền xem của Khách nhưng **không được tự tạo tài khoản trên web** — chỉ khi đã đóng học phí và được **Nhân viên Giáo vụ** ghi danh vào lớp thì mới có tài khoản đăng nhập vào không gian học tập."*

---

### 3. Bấm sang Tab 5 (`UseCase_ChiTiet_PhanHe2`) – Nghiệp vụ cốt lõi (35 giây)
* **Thao tác:** Mở Tab 5 (`UseCase_ChiTiet_PhanHe2`), zoom (`Ctrl + lăn chuột`) vào phần `<<include>>` bên phải.

> *"Đây là phân hệ xương sống của trung tâm (Mở lớp, Tư vấn & Ghi danh).*
> *Khi Giáo vụ mở lớp cố định (`UC2.1`), em **không cho lưu tự do** mà bắt buộc đi qua `<<include>>` **Kiểm tra 4 bước mở lớp**: (1) Lớp Tin học bắt buộc phải xếp vào Phòng Máy, (2) Sĩ số tối đa không vượt sức chứa phòng, (3) Giảng viên phải đúng chuyên môn, và (4) Không trùng Phòng hoặc trùng Giảng viên trong cùng Ca học. Đạt đủ 4 bước thì hệ thống mới tự động trừ các ngày nghỉ lễ để sinh ra danh sách các Buổi học và Bài học.*
> *Tương tự ở `UC2.4` (Ghi danh xếp lớp), hệ thống tự động **Kiểm tra 3 bước ghi danh**: lớp còn chỗ trống, học viên không bị trùng ca với lớp khác đang học, và lớp đang ở trạng thái mở."*

---

### 4. Bấm sang Tab 6 (`Activity_DiemDanh_BaiTap`) – Phối hợp 3 bên (35 giây)
* **Thao tác:** Mở Tab 6 (`Activity_DiemDanh_BaiTap`), chỉ theo 3 làn dọc (*Giảng viên/Giáo vụ* – *Hệ thống Server & MySQL* – *Học viên*).

> *"Sơ đồ Activity Swimlane này thể hiện cách em chặn dữ liệu rác trong quá trình dạy và học:*
> * **Ở khâu Điểm danh:** Server đối chiếu ngày buổi học với giờ chuẩn **UTC+7**. Nếu buổi học chưa tới ngày thì **khóa cứng không cho điểm danh trước**; nếu hợp lệ thì tự động **ẩn các học viên đã Thôi học** và tích sẵn 'Có mặt' để giảng viên chỉ cần tích những người vắng. Khi lưu, nếu học viên nào vắng vượt **20%** số buổi thì hệ thống tự bật cảnh báo.*
> * **Ở khâu Bài tập:** Giảng viên tải học liệu/đề bài tối đa **25MB**; Học viên nộp bài tối đa **10MB**. Em cho phép học viên **nộp đè để sửa bài** khi còn hạn, nhưng ngay khi Giảng viên đã chấm điểm $(0\text{–}10)$ thì hệ thống **khóa nộp đè** và tự tính lại điểm trung bình 2 kỹ năng."*

---

### 5. Bấm sang Tab 4 (`Sequence_DangNhap_GhiDanh`) – Xử lý kỹ thuật dưới Backend (35 giây)
* **Thao tác:** Mở Tab 4 (`Sequence_DangNhap_GhiDanh`), chỉ sơ đồ trên (Đăng nhập) rồi kéo xuống sơ đồ dưới (Ghi danh).
* **Lời nói đi thẳng vào vấn đề:**
> *"Ở tầng tương tác `client/` – `server/` – `MySQL`, em giải quyết 2 bài toán kỹ thuật quan trọng:*
> 1. ***Sơ đồ trên – Đăng nhập (`/api/auth/login`):** Mật khẩu không lưu thuần mà băm **SHA-256** để đối chiếu với bảng `NGUOIDUNG`. Ngoài việc kiểm tra tài khoản có bị khóa hay không, nếu là Học viên thì Server kiểm tra tiếp bảng `GHIDANH`: phải có ít nhất 1 lớp hợp lệ mới trả dữ liệu về và phân luồng đúng giao diện theo vai trò (RBAC).*
> 2. ***Sơ đồ dưới – Ghi danh (`/api/db`):** Khi Giáo vụ bấm xác nhận ghi danh, yêu cầu được đẩy vào hàng đợi tuần tự **`writeQueue`** trên Server và bọc trong **`BEGIN TRANSACTION ... COMMIT`** của MySQL. Lý do em dùng `writeQueue` + Transaction là để chống xung đột (race condition): nếu nhiều thao tác ghi danh cùng lúc vào một lớp chỉ còn 1 chỗ cuối, hệ thống sẽ xử lý tuần tự, kiểm tra `siso_hientai < siso_toida`, chèn `GHIDANH` và cập nhật lại sĩ số `LOPHOC` đồng bộ tuyệt đối."*

---

### 6. Bấm sang Tab 3 (`ERD_16Bang_3NF`) – Thiết kế CSDL (25 giây)
* **Thao tác:** Mở Tab 3 (`ERD_16Bang_3NF`), zoom vào cụm `KHOAHOC -> GIAIDOAN_LOTRINH -> KHUNG_BAIHOC` và `LOPHOC -> BUOIHOC / GHIDANH`.
* **Lời nói đi thẳng vào vấn đề:**
> *"Cuối cùng là sơ đồ **ERD 16 bảng chuẩn 3NF** trên MySQL. Lý do em tách 3 bảng danh mục `KHOAHOC` $\rightarrow$ `GIAIDOAN_LOTRINH` $\rightarrow$ `KHUNG_BAIHOC` độc lập với bảng vận hành `LOPHOC` và `BUOIHOC` là để **tái sử dụng khung chương trình**: Giáo vụ chỉ cần thiết lập đề cương chuẩn một lần, sau đó mở bao nhiêu lớp mới thì hệ thống tự nhân bản lịch buổi học và bài tập từ khung đó sang `BUOIHOC` và `BAITAP`, đảm bảo không dư thừa dữ liệu."*

---

## PHẦN 3: CHUYỂN SANG DEMO WEB CHẠY THẬT KHỚP VỚI SƠ ĐỒ (~4 PHÚT)

> **Câu chuyển tiếp:** *"Bây giờ em xin chuyển sang Tab Web chạy thực tế ở cổng `5173` và `phpMyAdmin` để chứng minh các ràng buộc trên sơ đồ hoạt động đúng trong code ạ."*

### Bước 1: Giao diện Khách tìm hiểu (`http://localhost:5173/` – chưa đăng nhập)
1. Cho thầy xem danh sách khóa học (*TOEIC 2 kỹ năng 450+/650+* và *Tin học Văn phòng*), bấm **"Chi tiết & Đề cương"** tải thử file `.pdf`.
2. Kéo xuống **Lịch khai giảng**, bấm **"Đăng ký tư vấn lớp này →"**, nhập Họ tên + SĐT + Email mới (VD: `svtest@gmail.com`) $\rightarrow$ gửi phiếu (khớp `UC2.2`).

### Bước 2: Giao diện Giáo vụ (`giaovu.mai` / `123456`) – Chứng minh `UC2.1`, `UC2.3`, `UC2.4`
1. Đăng nhập `giaovu.mai` / `123456`.
2. **Mục 1 – Tiếp nhận Tư vấn (`UC2.3`):** Chọn phiếu vừa gửi $\rightarrow$ đổi sang `Đã liên lạc` $\rightarrow$ tích **"Đã nhận chuyển khoản học phí"**, nhập Email `svtest@gmail.com`, chọn lớp $\rightarrow$ bấm **"Tạo Tài khoản cho Học viên & Xếp vào Lớp"**.
3. **Mục 5 – Mở Lớp học (`UC2.1`):** Chọn thử khóa *Tin học Văn phòng* xếp vào *Phòng Lý thuyết P101* để thầy thấy hệ thống **chặn lỗi ngay lập tức theo đúng 4 bước kiểm tra trên sơ đồ**.
4. **Mục 6 – Ghi danh Xếp lớp (`UC2.4`):** Chỉ hộp kiểm tra **3 điều kiện tự động** và bấm xuất **Phiếu ghi danh**.

### Bước 3: Giao diện Giảng viên (`gv.hung` / `123456`) – Chứng minh `Activity Swimlane`
1. Đăng nhập `gv.hung` / `123456`.
2. Trên thẻ lớp `LOP-ENG-01` (sĩ số khớp bảng `GHIDANH`), bấm nút **Điểm Danh** (chỉ cho thầy thấy mặc định tích sẵn Có mặt, khóa buổi tương lai theo UTC+7) và nút **Danh sách điểm danh** (cảnh báo vắng $> 20\%$).
3. Mở thanh chuyên đề $\rightarrow$ chỉ mục **Upload File Học liệu ($\le 25\text{MB}$)** và **Chấm bài & Nhận xét $(0\text{–}10)$**.

### Bước 4: Giao diện Học viên (`minhanh.tran@gmail.com` / `123456`) & `phpMyAdmin`
1. Đăng nhập `minhanh.tran@gmail.com` / `123456`.
2. Mở **Lộ trình học chi tiết $\rightarrow$ Buổi 3** $\rightarrow$ bấm **Play nghe Audio `.mp3`** trực tiếp và xem nơi nộp bài ($\le 10\text{MB}$).
3. Vào **Thông tin cá nhân** đổi mật khẩu $\rightarrow$ mở Tab **`phpMyAdmin`** bảng `NGUOIDUNG` chỉ cột `matkhau_hash` đã băm **SHA-256** đúng như trên **Sequence Diagram**.

---

## PHẦN 4: CÂU TRẢ LỜI NHANH KHI THẦY HỎI XOÁY & BẢNG TÀI KHOẢN

### 5 Câu hỏi thầy hay hỏi nhất (Trả lời gọn, đúng trọng tâm)

1. **"Tại sao đã dùng MySQL rồi còn thêm `writeQueue` trên Server?"**
   $\rightarrow$ *"Thưa thầy, để tránh race condition khi nhiều request ghi danh hoặc đổi trạng thái lớp gửi lên cùng một thời điểm. `writeQueue` xếp hàng tuần tự các thao tác ghi ở tầng Node.js kết hợp với `BEGIN TRANSACTION ... COMMIT` dưới MySQL giúp sĩ số `siso_hientai` luôn khớp tuyệt đối với số lượng bản ghi `Đang học` trong bảng `GHIDANH`."*
2. **"Tại sao Học viên không có nút Đăng ký tài khoản ngoài trang chủ?"**
   $\rightarrow$ *"Vì theo nghiệp vụ thực tế của trung tâm đào tạo, trung tâm chỉ cấp tài khoản học tập cho học viên đã đóng học phí và được xếp lớp. Khách bên ngoài chỉ gửi phiếu tư vấn (`DANGKY_TUVAN`), khi Giáo vụ xác nhận chuyển khoản thì hệ thống mới tự sinh hồ sơ `HOCVIEN`, tài khoản `NGUOIDUNG` theo Email và phiếu `GHIDANH` trong cùng một luồng."*
3. **"Nếu học viên nghỉ học giữa khóa thì xử lý sĩ số và điểm danh thế nào?"**
   $\rightarrow$ *"Giáo vụ chuyển trạng thái phiếu ghi danh sang `Thôi học`. Hệ thống lập tức giảm `siso_hientai` của lớp đi 1 để nhường chỗ (nếu còn hạn), đồng thời tự động ẩn học viên đó khỏi danh sách điểm danh các buổi kế tiếp để giảng viên không điểm danh nhầm."*
4. **"Làm sao chặn giảng viên điểm danh khống cho các buổi chưa học?"**
   $\rightarrow$ *"Em so sánh ngày của `BUOIHOC` với ngày hiện tại chuẩn hóa theo múi giờ **UTC+7**. Mọi buổi học có ngày lớn hơn ngày hiện tại đều bị khóa thao tác điểm danh."*
5. **"Khi xóa tài khoản nhân sự hoặc học viên thì dữ liệu lịch sử có mất không?"**
   $\rightarrow$ *"Em không dùng lệnh `DELETE` cứng đối với tài khoản mà dùng cơ chế **Khóa mềm (Soft Delete)** qua cột `trangthai = 'Đã khóa'` trong bảng `NGUOIDUNG`, vừa chặn đăng nhập ngay lập tức vừa giữ nguyên toàn bộ lịch sử điểm danh, điểm số và phiếu ghi danh."*

---

### Bảng tra nhanh Tài khoản Demo (Mật khẩu chung: `123456`)

| Vai trò                   | Tên đăng nhập / Email                          | Dùng để demo nhanh                                                 |
| :------------------------ | :--------------------------------------------- | :----------------------------------------------------------------- |
| **Giáo vụ**               | `giaovu.mai` *(hoặc `NV01`)*                   | Duyệt tư vấn, Mở lớp (4 bước), Ghi danh (3 bước), Thống kê         |
| **Giảng viên TOEIC 450+** | `gv.hung` *(hoặc `GV001`)*                     | Điểm danh UTC+7, Cảnh báo vắng $>20\%$, Upload học liệu, Chấm bài  |
| **Giảng viên Tin học VP** | `gv.tuan` *(hoặc `GV003`)*                     | Lớp Tin học Văn phòng `LOP-THVP-01` (Phòng Máy)                    |
| **Học viên (Học 2 lớp)**  | `minhanh.tran@gmail.com` *(hoặc `hv.minhanh`)* | Chuyển đổi 2 lớp, Nghe Audio `.mp3`, Nộp bài, Đổi MK SHA-256       |
| **Quản trị viên**         | `admin`                                        | Khóa mềm tài khoản (Soft Delete), Reset mật khẩu, Quản trị 16 bảng |
