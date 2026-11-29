# CHƯƠNG 3. CÁC HỆ THỐNG TƯƠNG TỰ

*(Lưu ý: Tài liệu này phục vụ đối chiếu các hệ thống thực tế cùng lĩnh vực hỗ trợ học tập LMS; nếu mẫu báo cáo môn PTTKHTTT bỏ qua Chương 3 thì phần này vẫn là cơ sở thực tiễn để dùng cho Chương 2 Báo cáo Thực tập Chuyên ngành).*

Để thiết kế **Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS** vừa trực quan, dễ sử dụng vừa bám sát đặc thù thực hành trên tệp Microsoft Office, em khảo sát 02 nền tảng tiêu biểu là **Google Classroom** và **CyberSoft LMS**.

---

## 3.1. Hệ thống tương tự 1: Nền tảng Quản lý Lớp học Google Classroom
* **Đơn vị phát triển:** Google LLC (`https://classroom.google.com`).
* **Đối tượng sử dụng:** Giảng viên và học viên/sinh viên.
* **Các chức năng chính liên quan đến đề tài:**
  1. Tạo lớp học trực tuyến và thêm học viên vào lớp.
  2. Đăng tải thông báo và đính kèm tệp tài liệu bài học.
  3. Giao bài tập có hạn chót nộp bài (`Due Date`), thu tệp bài làm trực tuyến của học viên và tự động ghi nhận nộp muộn (`Turned in late`).
  4. Chấm điểm số và phản hồi nhận xét dưới từng bài nộp.
* **Ưu điểm:** Giao diện tối giản, luồng giao – nộp tệp `.docx`, `.xlsx`, `.pptx` ổn định và phân biệt rõ bài nộp đúng hạn / trễ hạn.
* **Hạn chế đối với bài toán dạy – học MOS:**
  * Không có **Khung bài học chuẩn cố định theo môn MOS** để tự động nhân bản lộ trình `Buổi 1..N` khi mở lớp mới (giảng viên phải tự đăng thủ công lại từ đầu cho mỗi lớp).
  * Không tích hợp **Sổ điểm danh chuyên cần theo buổi học** và không có cơ chế tự động cảnh báo học viên nghỉ quá $20\%$ số buổi.
  * Cho phép học viên tự hủy nộp (`Unsubmit`) ngay cả sau khi giảng viên đã chấm điểm nếu không khóa thủ công.

---

## 3.2. Hệ thống tương tự 2: Hệ thống Hỗ trợ Học tập CyberSoft LMS
* **Đơn vị phát triển:** Học viện Đào tạo Công nghệ CyberSoft.
* **Đối tượng sử dụng:** Học viên, giảng viên và quản trị viên đào tạo.
* **Các chức năng chính liên quan đến đề tài:**
  1. Cổng đăng nhập tập trung tự động phân luồng giao diện theo vai trò (`RBAC`).
  2. Màn hình Học viên hiển thị thẻ tổng quan tiến độ lớp học, cây lộ trình buổi học dạng **Timeline dọc** bên trái kết hợp vùng xem bài giảng/nghe âm thanh và tải tài liệu bên phải.
  3. Màn hình Giảng viên hiển thị thẻ lớp phụ trách, nút **Điểm danh nhanh** theo buổi học và các thanh chuyên đề dạng **Accordion** để quản lý tài liệu – chấm nhận xét bài tập.
* **Ưu điểm:** Trải nghiệm giao diện (UI/UX) rất trực quan, gom gọn học liệu – điểm danh – bài tập theo đúng từng buổi học trong lộ trình, giúp người học theo dõi rõ tiến độ hoàn thành.
* **Hạn chế đối với bài toán của đề tài:** Hệ thống gốc được thiết kế chuyên biệt cho các khóa lập trình dài hạn nhiều phân hệ lớn, chưa tinh gọn riêng cho bộ 03 môn **Tin học Văn phòng chuẩn MOS (`Word`, `Excel`, `PowerPoint`)**.

---

## 3.3. Tổng kết đối chiếu và định hướng kế thừa cho hệ thống đề xuất

| Tiêu chí nghiệp vụ | Google Classroom | CyberSoft LMS | Website Hỗ trợ Học tập MOS (Đề xuất) |
| :--- | :---: | :---: | :--- |
| **1. Khung bài học chuẩn 03 môn MOS (`Word`, `Excel`, `PowerPoint`)** | Không có khung mẫu | Chuyên về lập trình | **Có (Tự động sao chép lộ trình `Buổi 1..N` khi tạo lớp mới)** |
| **2. Cây lộ trình buổi học Timeline & Phát trực tiếp `.mp3`** | Dạng luồng tin (Stream) dễ trôi | Rất tốt (Timeline & Accordion) | **Kế thừa giao diện Timeline dọc & Accordion chuyên đề trực quan** |
| **3. Điểm danh buổi học (`UTC+7`) & Cảnh báo vắng $> 20\%$** | Không tích hợp sẵn | Có điểm danh buổi | **Tích hợp sẵn (Tích mặc định Có mặt $\le 60\text{s}$ & tự cảnh báo vắng $>20\%$)** |
| **4. Giao – Nộp file Office (`.docx`, `.xlsx`, `.pptx`) & Khóa nộp đè sau khi chấm** | Chưa tự khóa nộp đè khi đã chấm | Có quản lý nộp bài | **Kiểm soát chặt `Đúng hạn` / `Trễ hạn`, cho nộp đè trước khi chấm & tự khóa khi `Đã chấm`** |
| **5. Cổng đăng nhập RBAC (`SHA-256`) & Khóa mềm bảo toàn lịch sử** | Phụ thuộc Gmail cá nhân | 1 cổng đăng nhập RBAC | **1 cổng đăng nhập tập trung 03 vai trò, băm `SHA-256` & Khóa mềm (`Soft Delete`)** |

*Bảng 3-1: Đối chiếu các hệ thống tương tự và định hướng thiết kế cho Website Hỗ trợ Học tập MOS*
