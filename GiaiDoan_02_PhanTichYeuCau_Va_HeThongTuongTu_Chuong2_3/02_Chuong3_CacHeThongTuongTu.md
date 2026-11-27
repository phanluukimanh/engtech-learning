# Chương 3. CÁC HỆ THỐNG TƯƠNG TỰ

Để có cơ sở thực tiễn cho việc phân tích và thiết kế giải pháp đề xuất, nhóm tiến hành khảo sát 02 hệ thống phần mềm tiêu biểu đại diện cho hai mảng nghiệp vụ cốt lõi của đề tài: **Phần mềm quản lý trung tâm đào tạo (EasyEdu)** và **Hệ thống quản lý học tập trực tuyến (Canvas LMS / Google Classroom)**.

### 3.1 Hệ thống tương tự 1: Phần mềm Quản lý Trung tâm EasyEdu
* **Thông tin giới thiệu chung:**
  * **Tên hệ thống:** Phần mềm quản lý trung tâm ngoại ngữ và tin học EasyEdu.
  * **Đơn vị phát triển:** Công ty Cổ phần EMSO Việt Nam.
  * **Địa chỉ website:** `https://easyedu.vn`
  * **Đối tượng sử dụng:** Quản lý trung tâm, nhân viên giáo vụ/tuyển sinh, giảng viên và học viên.
  * **Mục đích chính của hệ thống:** Hỗ trợ các trung tâm đào tạo quản lý thông tin khách hàng tiềm năng, danh mục khóa học, mở lớp học, phân bổ phòng học – ca học – giảng viên, ghi danh xếp lớp và thống kê sĩ số đào tạo.
* **Các chức năng liên quan đến đề tài:**

| STT | Chức năng trên EasyEdu | Mô tả hoạt động |
| :---: | :--- | :--- |
| **1** | Tiếp nhận thông tin đăng ký tư vấn (CRM) | Lưu trữ thông tin người quan tâm để bộ phận giáo vụ/tư vấn chủ động liên hệ lại giới thiệu khóa học và theo dõi trạng thái liên lạc. |
| **2** | Quản lý danh mục khóa học, phòng học và ca học | Thiết lập danh mục khóa học, phòng học, khung ca học trong tuần và hồ sơ giảng viên. |
| **3** | Mở lớp học và phân công giảng dạy | Khởi tạo lớp học mới, gán phòng học, ca học và giảng viên phụ trách kèm kiểm tra trùng lịch cơ bản. |
| **4** | Ghi danh xếp lớp học viên | Xếp học viên vào danh sách lớp chính thức, kiểm soát sĩ số hiện tại so với sức chứa tối đa của lớp. |
| **5** | Báo cáo thống kê giáo vụ | Thống kê số lượng phiếu tư vấn, số lớp đang mở và tỷ lệ lấp đầy sĩ số học viên từng lớp. |

*Bảng 3‑1: Chức năng liên quan đến đề tài của Hệ thống EasyEdu*

---

### 3.2 Hệ thống tương tự 2: Hệ thống Quản lý Học tập Trực tuyến Canvas LMS
* **Thông tin giới thiệu chung:**
  * **Tên hệ thống:** Hệ thống hỗ trợ học tập trực tuyến Canvas LMS (tương tự Google Classroom).
  * **Đơn vị phát triển:** Instructure Inc.
  * **Địa chỉ website:** `https://www.instructure.com/canvas`
  * **Đối tượng sử dụng:** Giảng viên, học viên và quản trị viên đào tạo.
  * **Mục đích chính của hệ thống:** Cung cấp không gian lớp học trực tuyến giúp giảng viên tổ chức khung bài học theo từng buổi (`Modules`), đăng tải tài liệu học tập, giao bài tập rèn luyện có hạn nộp, thu bài làm trực tuyến của học viên và ghi lời nhận xét sửa bài chi tiết.
* **Các chức năng liên quan đến đề tài:**

| STT | Chức năng trên Canvas LMS | Mô tả hoạt động |
| :---: | :--- | :--- |
| **1** | Tổ chức bài học & tài liệu theo buổi (Modules / Files) | Sắp xếp tuần tự các bài học theo từng buổi học; giảng viên đính kèm file nghe âm thanh (`.mp3`), đề đọc (`.pdf`) hoặc file mẫu thực hành (`.docx`, `.xlsx`, `.pptx`) để học viên tải về. |
| **2** | Giao bài tập rèn luyện có hạn nộp (Assignments) | Giảng viên tạo bài tập rèn luyện gắn với bài học, đính kèm đề bài và quy định hạn chót nộp bài (`Due Date`). |
| **3** | Nộp bài tập trực tuyến & theo dõi hạn nộp (Submissions) | Học viên tải file bài làm trực tuyến lên hệ thống; hệ thống tự động ghi nhận thời gian nộp và đánh dấu nộp đúng hạn hay trễ hạn. |
| **4** | Nhận xét và sửa bài chi tiết (Submission Comments) | Giảng viên mở bài làm của từng học viên để kiểm tra và nhập lời nhận xét, hướng dẫn sửa lỗi chi tiết cho học viên xem lại. |
| **5** | Thống kê tiến độ nộp bài tập của lớp | Hỗ trợ giảng viên và người quản lý theo dõi số lượng học viên đã nộp bài hoặc chưa nộp bài quá hạn theo từng bài tập. |

*Bảng 3‑2: Chức năng liên quan đến đề tài của Hệ thống Canvas LMS*

---

### 3.3 Nhận xét và định hướng cho hệ thống đề xuất
Qua khảo sát và đối chiếu hai hệ thống thực tế trên với nhu cầu vận hành tại Trung tâm Ngoại ngữ và Tin học Văn phòng (chuẩn hóa tại Báo cáo Tuần 3), nhóm rút ra nhận xét và định hướng thiết kế như sau:

1. **Những ưu điểm phù hợp sẽ tham khảo và kế thừa:**
   * **Kế thừa từ EasyEdu:** Quy trình quản lý đào tạo chặt chẽ từ khâu tiếp nhận phiếu đăng ký tư vấn để Nhân viên Giáo vụ liên lạc lại $\rightarrow$ Thiết lập Danh mục Khóa học, Phòng học cố định, Ca học cố định $\rightarrow$ Mở lớp kiểm tra chống trùng Phòng/Giảng viên $\rightarrow$ Ghi danh xếp học viên vào lớp chính thức và thống kê tỷ lệ lấp đầy sĩ số.
   * **Kế thừa từ Canvas LMS:** Cách tổ chức **Khung bài học chuẩn theo từng buổi (`Buổi 1` $\rightarrow$ `Buổi N`)** kèm học liệu số (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`), luồng giao – nộp bài tập trực tuyến tự động phân loại trạng thái hạn nộp (`Đúng hạn` / `Trễ hạn` / `Quá hạn`) và cơ chế ghi **Nhận xét sửa bài chi tiết (`nhanxet_gv`)** cho từng học viên.

2. **Những hạn chế của các hệ thống hiện có đối với bài toán thực tế tại Trung tâm:**
   * **Hạn chế của EasyEdu:** Nặng về quản trị tài chính – kế toán đa chi nhánh phức tạp nhưng lại thiếu không gian bài học theo buổi và thiếu tính năng giao – thu file bài tập rèn luyện TOEIC Nghe – Đọc / Thực hành Word – Excel – PowerPoint kèm nhận xét sửa lỗi chi tiết của giảng viên.
   * **Hạn chế của Canvas LMS:** Thuần túy là công cụ LMS, hoàn toàn **không có nghiệp vụ giáo vụ đặc thù của trung tâm** như: hộp thư tiếp nhận đăng ký tư vấn trên Web (`Email`, `Facebook / Zalo`, `SĐT`) để Giáo vụ liên hệ tư vấn (`BM-01`); kiểm tra **04 ràng buộc mở lớp cố định** (đặc biệt là bắt buộc `PHONG_MAY` cho lớp Tin học văn phòng và chống trùng Phòng/Giảng viên cùng Ca học cố định); hay kiểm tra **03 ràng buộc ghi danh** (chống vượt sức chứa và chống trùng Ca học cố định khi học viên học đồng thời cả Tiếng Anh và Tin học).

3. **Định hướng thiết kế cho Hệ thống đề xuất của Đồ án:**
   Hệ thống của **Nhóm 528** được thiết kế **tinh gọn, đúng trọng tâm nghiệp vụ**, hợp nhất liền mạch **Quản lý Giáo vụ lịch cố định** và **Hỗ trợ Học tập theo buổi (LMS)** phục vụ 04 Actors và 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`) như tổng hợp tại Bảng 3‑3:

| Tiêu chí nghiệp vụ cốt lõi (Theo Báo cáo Tuần 3) | Hệ thống 1 (EasyEdu) | Hệ thống 2 (Canvas LMS) | Hệ thống Đề xuất (Đồ án Nhóm 528) |
| :--- | :---: | :---: | :---: |
| **1. Đăng ký Tư vấn trên Web & Giáo vụ liên hệ qua Zalo/FB/SĐT/Email (`BM-01`)** *(Khách tìm hiểu 02 khóa: 02 giai đoạn TOEIC & lộ trình Tin học VP; quản lý `Chờ liên lạc` / `Đã liên lạc`)* | Có CRM nhưng cồng kềnh | Không có | **Có (Tinh gọn, lưu `ghichu_tuvan`, chuyển đổi 1 chạm thành Học viên)** |
| **2. Khung Bài học chuẩn & Đa file Tài liệu theo từng buổi `Buổi 1..N` (`BM-02`)** *(Tách `KHUNG_BAIHOC` – `BAIHOC_LOP` & hỗ trợ nhiều file `.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx` trong `TAILIEU_BAIHOC`)* | Không hỗ trợ chi tiết | Có (Modules) | **Có (Tự động sao chép khung Bài học & Tài liệu mẫu `1..N` khi mở lớp)** |
| **3. Mở lớp cố định & Kiểm tra tự động 04 ràng buộc (`BM-03`, `BM-04`)** *(Bắt buộc `PHONG_MAY` cho Tin học, Sức chứa `25`, Chống trùng Phòng & Giảng viên cùng Ca)* | Kiểm tra lịch cơ bản | Không có | **Có (Kiểm tra tự động chặt chẽ cả 04 Validation trước khi mở lớp)** |
| **4. Ghi danh xếp lớp & Kiểm tra tự động 03 ràng buộc (`BM-05`)** *(Kiểm tra còn chỗ trống, không trùng lặp & không trùng Ca học cố định của Học viên)* | Có kiểm tra sĩ số | Không có | **Có (Kiểm tra tự động cả 03 Validation & xuất Phiếu Ghi danh `BM-05`)** |
| **5. Giao – Nộp/Nộp lại Bài tập trực tuyến & Ghi nhận xét sửa bài chi tiết (`BM-06`)** *(Tự động gắn `Đúng hạn` / `Trễ hạn` / `Quá hạn`, cho phép nộp lại trước khi chấm & lưu `nhanxet_gv`)* | Rất hạn chế | Có (nặng về chấm điểm số) | **Có (Tập trung theo dõi tiến độ nộp bài & Nhận xét sửa bài chi tiết)** |
| **6. Bộ 03 Báo cáo Thống kê Đào tạo tự động (`BM-07`)** *(Thống kê Tư vấn + Tỷ lệ lấp đầy lớp & Phòng/Ca cố định + Tình hình nộp bài tập)* | Thiếu thống kê bài tập LMS | Thiếu thống kê tư vấn & phòng/ca | **Có (Tích hợp đầy đủ cả 03 báo cáo thống kê trên cùng một hệ thống)** |

*Bảng 3‑3: Bảng đối chiếu và định hướng kế thừa cho hệ thống đề xuất (Cập nhật theo Báo cáo Tuần 3)*
