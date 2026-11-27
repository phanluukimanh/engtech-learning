# Trường Đại học Công Nghệ Sài Gòn
## KHOA CÔNG NGHỆ THÔNG TIN

---

# ĐỒ ÁN PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG THÔNG TIN

**Đề tài:**  
## XÂY DỰNG HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP CHO TRUNG TÂM NGOẠI NGỮ VÀ TIN HỌC VĂN PHÒNG

* **Giảng viên hướng dẫn:** Cô Nguyễn Thị Thanh Xuân
* **Nhóm thực hiện:** EngTech Learning
* **Sinh viên thực hiện:**
  1. Trần Ngọc Minh Anh – MSSV: HV001
  2. Phạm Quốc Khánh – MSSV: HV002

**TP.HCM – NĂM 2026**

---

## MỤC LỤC
* [Chương 1. TỔNG QUAN BÀI TOÁN](#chương-1-tổng-quan-bài-toán)
  * [1.1 Giới thiệu bài toán](#11-giới-thiệu-bài-toán)
  * [1.2 Hiện trạng và vấn đề cần giải quyết](#12-hiện-trạng-và-vấn-đề-cần-giải-quyết)
  * [1.3 Mục tiêu của hệ thống](#13-mục-tiêu-của-hệ-thống)
  * [1.4 Phạm vi](#14-phạm-vi)
  * [1.5 Đối tượng sử dụng](#15-đối-tượng-sử-dụng)
* [Chương 2. PHÂN TÍCH YÊU CẦU](#chương-2-phân-tích-yêu-cầu)
  * [2.1 Các tác nhân và vai trò - Actors](#21-các-tác-nhân-và-vai-trò---actors)
  * [2.2 Yêu cầu chức năng – Functional requirements](#22-yêu-cầu-chức-năng--functional-requirements)
  * [2.3 Yêu cầu phi chức năng – Non-Functional requirements](#23-yêu-cầu-phi-chức-năng--non-functional-requirements)
  * [2.4 Quy tắc nghiệp vụ - Business rules](#24-quy-tắc-nghiệp-vụ---business-rules)
  * [2.5 Bảng tổng hợp phần phân tích yêu cầu](#25-bảng-tổng-hợp-phần-phân-tích-yêu-cầu)
* [Chương 3. CÁC HỆ THỐNG TƯƠNG TỰ](#chương-3-các-hệ-thống-tương-tự)
  * [3.1 Hệ thống tương tự 1: Phần mềm Quản lý Trung tâm EasyEdu](#31-hệ-thống-tương-tự-1-phần-mềm-quản-lý-trung-tâm-easyedu)
  * [3.2 Hệ thống tương tự 2: Hệ thống Quản lý Học tập Trực tuyến Canvas LMS](#32-hệ-thống-tương-tự-2-hệ-thống-quản-lý-học-tập-trực-tuyến-canvas-lms)
  * [3.3 Nhận xét và định hướng cho hệ thống đề xuất](#33-nhận-xét-và-định-hướng-cho-hệ-thống-đề-xuất)
* [Chương 4. GIẢI PHÁP ĐỀ XUẤT](#chương-4-giải-pháp-đề-xuất)
  * [4.1 Kiến trúc tổng thể](#41-kiến-trúc-tổng-thể)
  * [4.2 Giải pháp công nghệ](#42-giải-pháp-công-nghệ)
  * [4.3 Sơ đồ chức năng](#43-sơ-đồ-chức-năng)
  * [4.4 Sơ đồ use-case tổng quát](#44-sơ-đồ-use-case-tổng-quát)
* [Chương 5. THÀNH PHẦN DỮ LIỆU](#chương-5-thành-phần-dữ-liệu)
  * [5.1 Phân tích dữ liệu ở mức quan niệm](#51-phân-tích-dữ-liệu-ở-mức-quan-niệm)
  * [5.2 Thiết kế dữ liệu](#52-thiết-kế-dữ-liệu)
* [Chương 6. THIẾT KẾ CHO PHÂN HỆ 1: QUẢN LÝ DANH MỤC KHÓA HỌC, BÀI HỌC, PHÒNG, CA & GIẢNG VIÊN](#chương-6-thiết-kế-cho-chức-năng-1-quản-lý-danh-mục-đào-tạo)
  * [6.1 Sơ đồ chức năng 1](#61-sơ-đồ-chức-năng-1)
  * [6.2 Sơ đồ use-case chức năng 1](#62-sơ-đồ-use-case-chức-năng-1)
  * [6.3 Sơ đồ dữ liệu của chức năng 1](#63-sơ-đồ-dữ-liệu-của-chức-năng-1)
  * [6.4 Sơ đồ tuần tự của chức năng 1](#64-sơ-đồ-tuần-tự-của-chức-năng-1)
* [Chương 7. THIẾT KẾ CHO PHÂN HỆ 2: ĐĂNG KÝ TƯ VẤN & GIÁO VỤ LIÊN LẠC QUA ZALO / FACEBOOK / SĐT / EMAIL](#chương-7-thiết-kế-cho-chức-năng-2-tư-vấn-khóa-học-và-giải-đáp-thắc-mắc)
  * [7.1 Sơ đồ chức năng 2](#71-sơ-đồ-chức-năng-2)
  * [7.2 Sơ đồ use-case của chức năng 2](#72-sơ-đồ-use-case-của-chức-năng-2)
  * [7.3 Sơ đồ dữ liệu của chức năng 2](#73-sơ-đồ-dữ-liệu-của-chức-năng-2)
  * [7.4 Sơ đồ tuần tự của chức năng 2](#74-sơ-đồ-tuần-tự-của-chức-năng-2)
* [Chương 8. THIẾT KẾ CHO PHÂN HỆ 3: MỞ LỚP HỌC VỚI PHÒNG CỐ ĐỊNH, CA CỐ ĐỊNH & GIẢNG VIÊN CỐ ĐỊNH](#chương-8-thiết-kế-cho-chức-năng-3-mở-lớp-học-với-phòng-cố-định-và-lịch-học-cố-định)
  * [8.1 Sơ đồ chức năng 3](#81-sơ-đồ-chức-năng-3)
  * [8.2 Sơ đồ use-case của chức năng 3](#82-sơ-đồ-use-case-của-chức-năng-3)
  * [8.3 Sơ đồ dữ liệu của chức năng 3](#83-sơ-đồ-dữ-liệu-của-chức-năng-3)
  * [8.4 Sơ đồ tuần tự của chức năng 3](#84-sơ-đồ-tuần-tự-của-chức-năng-3)
* [Chương 9. THIẾT KẾ CHO PHÂN HỆ 4: QUẢN LÝ HỒ SƠ HỌC VIÊN & GHI DANH XẾP LỚP CHÍNH THỨC](#chương-9-thiết-kế-cho-chức-năng-4-ghi-danh-xếp-lớp-học-viên)
  * [9.1 Sơ đồ chức năng 4](#91-sơ-đồ-chức-năng-4)
  * [9.2 Sơ đồ use-case của chức năng 4](#92-sơ-đồ-use-case-của-chức-năng-4)
  * [9.3 Sơ đồ dữ liệu của chức năng 4](#93-sơ-đồ-dữ-liệu-của-chức-năng-4)
  * [9.4 Sơ đồ tuần tự của chức năng 4](#94-sơ-đồ-tuần-tự-của-chức-năng-4)
* [Chương 10. THIẾT KẾ CHO PHÂN HỆ 5: QUẢN LÝ BÀI HỌC, TÀI LIỆU & GIAO – NỘP – NHẬN XÉT BÀI TẬP (LMS)](#chương-10-thiết-kế-cho-chức-năng-5-điểm-danh-và-hỗ-trợ-học-tập-trên-lớp-lms)
  * [10.1 Sơ đồ chức năng 5](#101-sơ-đồ-chức-năng-5)
  * [10.2 Sơ đồ use-case của chức năng 5](#102-sơ-đồ-use-case-của-chức-năng-5)
  * [10.3 Sơ đồ dữ liệu của chức năng 5](#103-sơ-đồ-dữ-liệu-của-chức-năng-5)
  * [10.4 Sơ đồ tuần tự của chức năng 5](#104-sơ-đồ-tuần-tự-của-chức-năng-5)
* [Chương 11. THIẾT KẾ CHO PHÂN HỆ 6: THỐNG KÊ TƯ VẤN, MỞ LỚP – SĨ SỐ & BÀI TẬP RÈN LUYỆN](#chương-11-thiết-kế-cho-chức-năng-6-tổng-hợp-chuyên-cần-kết-quả-bài-tập-và-báo-cáo-đào-tạo)
  * [11.1 Sơ đồ chức năng 6](#111-sơ-đồ-chức-năng-6)
  * [11.2 Sơ đồ use-case của chức năng 6](#112-sơ-đồ-use-case-của-chức-năng-6)
  * [11.3 Sơ đồ dữ liệu của chức năng 6](#113-sơ-đồ-dữ-liệu-của-chức-năng-6)
  * [11.4 Sơ đồ tuần tự của chức năng 6](#114-sơ-đồ-tuần-tự-của-chức-năng-6)
* [Chương 12. THÀNH PHẦN GIAO DIỆN](#chương-12-thành-phần-giao-diện)
  * [12.1 Các giao diện input](#121-các-giao-diện-input)
  * [12.2 Các giao diện output](#122-các-giao-diện-output)
  * [12.3 Tạo Menu](#123-tạo-menu)
  * [12.4 Tiện ích (User guide)](#124-tiện-ích-user-guide)
* [TÀI LIỆU THAM KHẢO](#tài-liệu-tham-khảo)

---

## DANH SÁCH CÁC HÌNH VẼ
* Hình 1‑1. Ranh giới quy trình nghiệp vụ của hệ thống từ điểm bắt đầu đến điểm kết thúc (Cập nhật Tuần 3)
* Hình 1‑2. Sơ đồ luồng luân chuyển biểu mẫu nghiệp vụ giữa 04 nhóm đối tượng trong Trung tâm
* Hình 4‑1. Kiến trúc tổng thể Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập (Cập nhật theo Báo cáo Tuần 3)
* Hình 4‑2. Kiến trúc công nghệ dự kiến theo mô hình Client - Server
* Hình 4‑3. Sơ đồ phân rã chức năng (BFD) của hệ thống (Cập nhật theo Báo cáo Tuần 3)
* Hình 4‑4. Sơ đồ Use-case tổng quát của hệ thống (Cập nhật theo Báo cáo Tuần 3)
* Hình 5‑1. Sơ đồ quan niệm dữ liệu (ERD)
* Hình 5‑2. Sơ đồ logic dữ liệu (Relational Schema)
* Hình 6‑1 $\rightarrow$ Hình 6‑4. Các sơ đồ thiết kế Phân hệ 1 (Quản lý Danh mục Đào tạo)
* Hình 7‑1 $\rightarrow$ Hình 7‑4. Các sơ đồ thiết kế Phân hệ 2 (Đăng ký Tư vấn & Giáo vụ Liên lạc)
* Hình 8‑1 $\rightarrow$ Hình 8‑4. Các sơ đồ thiết kế Phân hệ 3 (Mở Lớp học Cố định & Kiểm tra 4 Ràng buộc)
* Hình 9‑1 $\rightarrow$ Hình 9‑4. Các sơ đồ thiết kế Phân hệ 4 (Ghi danh Xếp lớp Học viên & Kiểm tra 3 Ràng buộc)
* Hình 10‑1 $\rightarrow$ Hình 10‑4. Các sơ đồ thiết kế Phân hệ 5 (Quản lý Bài học, Tài liệu & Bài tập LMS)
* Hình 11‑1 $\rightarrow$ Hình 11‑4. Các sơ đồ thiết kế Phân hệ 6 (Thống kê Tư vấn, Mở lớp – Sĩ số & Bài tập)
* Hình 12‑1. Sơ đồ cây Menu điều hướng của phần mềm theo 04 vai trò

## DANH SÁCH CÁC BẢNG
* Bảng 1‑1: Các bộ phận và 04 nhóm đối tượng trực tiếp sử dụng hệ thống (Cập nhật theo Báo cáo Tuần 3)
* Bảng 1‑2: Phân tích 07 biểu mẫu nghiệp vụ thực tế tại Trung tâm (`BM-01` $\rightarrow$ `BM-07`)
* Bảng 2‑1: Các tác nhân và vai trò (`Actors` – Cập nhật theo Báo cáo Tuần 3)
* Bảng 2‑2: Yêu cầu chức năng (`Functional Requirements` – Cập nhật theo Báo cáo Tuần 3)
* Bảng 2‑3: Yêu cầu phi chức năng (`Non-Functional Requirements`)
* Bảng 2‑4: Quy tắc nghiệp vụ (`Business Rules` – Cập nhật theo Báo cáo Tuần 3)
* Bảng 2‑5: Bảng tổng hợp phần phân tích yêu cầu (Cập nhật theo Báo cáo Tuần 3)
* Bảng 3‑1: Chức năng liên quan đến đề tài của Hệ thống EasyEdu
* Bảng 3‑2: Chức năng liên quan đến đề tài của Hệ thống Canvas LMS
* Bảng 3‑3: Bảng đối chiếu và định hướng kế thừa cho hệ thống đề xuất (Cập nhật theo Báo cáo Tuần 3)
* Bảng 4‑1: Tổng hợp các Module trong kiến trúc hệ thống
* Bảng 4‑2: Giải pháp công nghệ
* Bảng 5‑1: Bảng tổng hợp các mối kết hợp và bản số trong ERD (16 tập thực thể)
* Bảng 5‑2 $\rightarrow$ Bảng 5‑17: Mô tả chi tiết 16 bảng dữ liệu mức vật lý chuẩn 1NF–3NF
* Bảng 5‑18: Tổng hợp các Ràng buộc Toàn vẹn Nghiệp vụ mức CSDL & Ứng dụng
* Bảng 6‑1 $\rightarrow$ Bảng 11‑1: Các bảng mô tả kịch bản Use-case chi tiết của 6 phân hệ chức năng
* Bảng 12‑1 $\rightarrow$ Bảng 12‑2: Danh mục các giao diện nhập liệu (Input) và kết quả đầu ra (Output `BM-01` $\rightarrow$ `BM-07`)

---

# Chương 1. TỔNG QUAN BÀI TOÁN

### 1.1 Giới thiệu bài toán
Trung tâm Ngoại ngữ và Tin học Văn phòng là đơn vị chuyên tổ chức giảng dạy, ôn luyện kiến thức và rèn luyện kỹ năng thực hành trực tiếp trên lớp cho học sinh, sinh viên và người đi làm. Hoạt động đào tạo tại trung tâm tập trung vào **02 hệ đào tạo cốt lõi** với đặc thù tổ chức chuyên môn rõ ràng:

1. **Hệ Tiếng Anh TOEIC 2 kỹ năng (Nghe – Đọc) (`TIENG_ANH_2KN`):**
   * Trung tâm chỉ quản lý **01 khóa học** Tiếng Anh duy nhất là **Tiếng Anh TOEIC – 2 kỹ năng Nghe & Đọc (`KH-ENG`)**, tập trung chuyên sâu vào kỹ năng **Nghe hiểu (`Listening`)** và **Đọc hiểu (`Reading`)** mà không bao gồm kỹ năng Nói – Viết. Sau khi chọn khóa học `KH-ENG`, lộ trình bên trong được chia thành **02 giai đoạn (`GIAIDOAN_LOTRINH`)** gắn với 02 mốc điểm mục tiêu đầu ra: **Giai đoạn 1 – Mốc `TOEIC 450+`** (`GD-ENG-450`, `24 buổi`) và **Giai đoạn 2 – Mốc `TOEIC 650+`** (`GD-ENG-650`, `30 buổi`).
   * Mỗi giai đoạn được xây dựng sẵn **Khung chương trình Bài học chuẩn** phân bổ từ `Buổi 1` đến `Buổi N`. Trong từng buổi học, giảng viên cung cấp **nhiều tập tin học liệu** cùng lúc (vừa file âm thanh luyện nghe `.mp3` vừa tài liệu bài đọc/chiến thuật `.pdf`, `.docx`), giao bài tập rèn luyện về nhà và trực tiếp ghi nhận xét sửa lỗi chi tiết cho từng học viên.
2. **Hệ Tin học Văn phòng (`TIN_HOC_VP`):**
   * Trung tâm quản lý **01 khóa học** Tin học duy nhất là **Tin học Văn phòng Chuẩn Word – Excel – PowerPoint (`KH-THCB`)** với **01 lộ trình trọn khóa chuẩn (`LT-THCB`, `18 buổi`)**, đào tạo trọn vẹn kỹ năng soạn thảo văn bản hành chính (`Microsoft Word`), xử lý bảng tính – hàm thống kê (`Microsoft Excel`) và thiết kế trình chiếu chuyên nghiệp (`Microsoft PowerPoint`).
   * Phương pháp giảng dạy kết hợp giữa **Lý thuyết** và **Thực hành trực tiếp trên máy tính**, đòi hỏi lớp học bắt buộc phải được bố trí vào **Phòng thực hành máy tính (`PHONG_MAY`)** đảm bảo đủ số máy theo sĩ số tối đa, đồng thời giảng viên đính kèm slide/hướng dẫn cùng file thực hành mẫu (`.docx`, `.xlsx`, `.pptx`) để học viên tải về làm và nộp bài trực tuyến.

**Đặc thù tổ chức lớp học cố định và quy trình vận hành tại Trung tâm:**
Tại trung tâm, mỗi lớp học khi mở được gắn kết cố định xuyên suốt giai đoạn/lộ trình gồm: **01 Giai đoạn / Lộ trình khóa học + 01 Phòng học cố định (`Phòng Lý thuyết` hoặc `Phòng Máy tính`) + 01 Ca học cố định trong tuần (ví dụ: `Thứ 2-4-6` hoặc `Thứ 3-5-7` theo khung giờ Sáng/Chiều/Tối, 3 buổi/tuần) + 01 Giảng viên phụ trách cố định**. Khi khách có nhu cầu tìm hiểu khóa học truy cập trang Web để đăng ký tư vấn, khách chỉ cần nhập `Họ tên` và ít nhất 01 kênh liên hệ thuận tiện (`Số điện thoại`, `Email`, hoặc `Facebook / Zalo`), chọn khóa/giai đoạn quan tâm và câu hỏi; **Nhân viên Giáo vụ** tiếp nhận phiếu ở trạng thái `Chờ liên lạc`, chủ động liên hệ tư vấn trực tiếp theo kênh khách đã cung cấp (ví dụ: nhắn tin/gọi qua **Zalo**, **Facebook**, **Điện thoại** hoặc **Email**), ghi lại kết quả trao đổi (`ghichu_tuvan`), cập nhật trạng thái `Đã liên lạc`, và khi khách chốt đăng ký học có thể chuyển thẳng thông tin sang hồ sơ **Học viên** để thực hiện thủ tục ghi danh xếp lớp chính thức.

Toàn bộ hoạt động từ khâu tiếp nhận đăng ký tư vấn đến khi tổng kết thống kê đào tạo có sự tham gia của **04 nhóm đối tượng sử dụng trực tiếp**: **Nhân viên Giáo vụ**, **Giảng viên**, **Học viên / Khách tìm hiểu** và **Quản trị viên / Quản lý Trung tâm**, vận hành xoay quanh **07 chức năng xử lý quá trình dạy – học** và **03 chức năng thống kê đào tạo**:
1. **Đăng ký Tư vấn Trực tuyến & Nhân viên Giáo vụ liên hệ tư vấn (`Chức năng 1`):** Khách tìm hiểu khóa học vào Web nhập `Họ tên`, ít nhất 01 kênh liên hệ (`SĐT`, `Email`, `Facebook / Zalo`), khóa/giai đoạn quan tâm (`KH-ENG: TOEIC 450+ / 650+`, `KH-THCB: Tin học VP`) và nội dung cần tư vấn; Nhân viên Giáo vụ tiếp nhận phiếu ở trạng thái `Chờ liên lạc`, chủ động liên hệ tư vấn qua kênh phù hợp (Zalo, Facebook, SĐT hoặc Email), lưu ghi chú tư vấn, cập nhật trạng thái `Đã liên lạc` và hỗ trợ chuyển đổi thành hồ sơ Ghi danh khi khách chốt học.
2. **Thiết lập & Quản lý Danh mục 02 Khóa học, Giai đoạn/Lộ trình, Khung Bài học chuẩn, Phòng học cố định, Ca học cố định & Giảng viên (`Chức năng 2`):** Chuẩn hóa toàn bộ dữ liệu nền tảng phục vụ mở lớp và giảng dạy theo từng buổi học.
3. **Mở Lớp học mới với Phòng học cố định, Ca học cố định & Giảng viên cố định (`Chức năng 3`):** Khởi tạo lớp học cố định theo từng giai đoạn/lộ trình khóa học, tự động tính ngày kết thúc dự kiến (cho phép Giáo vụ điều chỉnh nếu có ngày nghỉ lễ), sao chép khung bài học & học liệu mẫu sang bài học thực tế của lớp từ `Buổi 1` đến `Buổi N` và tự động kiểm tra **04 ràng buộc** (Loại phòng máy cho lớp Tin học, sức chứa tối đa của phòng, chống trùng phòng học cố định cùng ca, đúng tổ chuyên môn & chống trùng lịch giảng viên cùng ca).
4. **Ghi danh xếp Học viên vào Lớp học chính thức (`Chức năng 4`):** Quản lý hồ sơ học viên (tự động cấp tài khoản đăng nhập `HOC_VIEN` liên kết khóa ngoại chặt chẽ) và kiểm tra tự động **03 ràng buộc** (Lớp còn chỗ trống, không ghi danh trùng lặp trong cùng lớp, học viên không bị trùng ca học cố định với lớp khác đang học/tuyển sinh) trước khi lập phiếu ghi danh và cập nhật sĩ số lớp (`+1` khi ghi danh mới, `-1` nếu hủy/bảo lưu).
5. **Quản lý Bài học và Đăng tải nhiều Tài liệu học tập theo từng buổi học (`Chức năng 5`):** Giảng viên cập nhật nội dung bài học (kèm ngày học cụ thể của lớp) và đính kèm nhiều file học liệu (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) theo từng buổi học `1..N` qua kho `TAILIEU_BAIHOC` để học viên trong lớp tải về học tập.
6. **Giao bài tập rèn luyện và Học viên nộp bài trực tuyến (`Chức năng 6`):** Giảng viên tạo bài tập rèn luyện gắn với buổi học của lớp kèm hạn chót nộp bài (`Deadline`); học viên nộp file bài làm trực tuyến (có thể nộp cập nhật lại nếu giảng viên chưa nhận xét), hệ thống ghi nhận trạng thái nộp (`Đúng hạn`, `Trễ hạn`) và tính động danh sách học viên chưa nộp khi đã qua hạn (`Quá hạn`).
7. **Giảng viên chấm bài tập và ghi nhận xét sửa bài chi tiết (`Chức năng 7`):** Giảng viên tải bài làm của từng học viên về kiểm tra và ghi nhận xét sửa lỗi chi tiết (`nhanxet_gv`) để học viên xem trực tiếp trên hệ thống.
8. **Thống kê Tình hình Tư vấn, Mở lớp – Sĩ số – Phòng/Ca cố định & Bài tập rèn luyện (`03 Chức năng Thống kê`):** Tự động tổng hợp số liệu phiếu đăng ký tư vấn, tỷ lệ lấp đầy sĩ số các lớp – tình trạng sử dụng phòng/ca cố định và tỷ lệ hoàn thành nộp bài tập theo từng lớp học.

Qua khảo sát và chuẩn hóa nghiệp vụ thực tế tại Trung tâm (cập nhật theo Báo cáo Tuần 3), toàn bộ dữ liệu của hệ thống được thể hiện xuyên suốt trên **07 biểu mẫu nghiệp vụ thực tế (`BM-01` đến `BM-07`)** trình bày tại Bảng 1‑2 và luân chuyển giữa các đối tượng như Hình 1‑2:

| Mã biểu mẫu | Tên biểu mẫu nghiệp vụ thực tế | Bộ phận lập $\rightarrow$ Bộ phận nhận | Các thông tin dữ liệu chính trên biểu mẫu |
| :---: | :--- | :--- | :--- |
| **BM-01** | **Phiếu Đăng ký Tư vấn Khóa học** | Khách tìm hiểu khóa học gửi trên Web $\rightarrow$ Nhân viên Giáo vụ tiếp nhận & Liên hệ tư vấn | Mã phiếu (`TV-2026-008`), Ngày giờ gửi, Họ tên, Số điện thoại / Email / Facebook-Zalo *(ít nhất 01 kênh)*, Khóa / Giai đoạn quan tâm (`KH-ENG: TOEIC 450+ / 650+`, `KH-THCB`), Nội dung cần tư vấn, Nhân viên Giáo vụ phụ trách, Kênh đã liên hệ (`Zalo` / `Facebook` / `SĐT` / `Email`), Thời điểm liên hệ, Ghi chú kết quả tư vấn (`ghichu_tuvan`), Mã HV chuyển đổi *(nếu đã ghi danh)*, Trạng thái (`Chờ liên lạc` / `Đã liên lạc`). |
| **BM-02** | **Bảng Danh mục 02 Khóa học, Giai đoạn/Lộ trình & Bài học theo Buổi** | Nhân viên Giáo vụ thiết lập khung chuẩn $\rightarrow$ Giảng viên cập nhật học liệu & Học viên xem | **Phần A – Khóa học & Giai đoạn/Lộ trình (`KHOAHOC`, `GIAIDOAN_LOTRINH`):** Đúng 02 khóa học (`KH-ENG`, `KH-THCB`), Hệ đào tạo (`TIENG_ANH_2KN` / `TIN_HOC_VP`), các Giai đoạn/Lộ trình (`GD-ENG-450` 24 buổi, `GD-ENG-650` 30 buổi, `LT-THCB` 18 buổi).<br>**Phần B – Bài học & Tài liệu (`KHUNG_BAIHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`):** Buổi học thứ (`1..N`), Ngày học cụ thể (của lớp), Tên bài học, Kỹ năng trọng tâm, Tóm tắt nội dung và danh sách nhiều file tài liệu đính kèm theo từng buổi (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`). |
| **BM-03** | **Bảng Phân bổ Phòng học cố định, Ca học cố định & Lịch Mở lớp** | Nhân viên Giáo vụ lập $\rightarrow$ Giảng viên & Học viên theo dõi | Danh mục Phòng học cố định (`P101`, `P102` loại `PHONG_LT`; `PM201` loại `PHONG_MAY`; Sức chứa `25`), Danh mục Ca học cố định (`CA-246-TOI`, `CA-357-TOI`, `CA-246-SANG`), Danh sách Lớp học mở (`LOP-ENG-01`...) gắn với Giai đoạn/Lộ trình, Ngày khai giảng, Ngày kết thúc dự kiến, Sĩ số hiện tại / Sĩ số tối đa, Trạng thái lớp (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`). |
| **BM-04** | **Hồ sơ Giảng viên & Bảng Phân công Giảng dạy cố định** | Nhân viên Giáo vụ lập $\rightarrow$ Giảng viên nhận lịch dạy cố định | Mã giảng viên (`GV001`, `GV002`, `GV003`), Họ tên, Ngày sinh, Giới tính, SĐT, Email, Tổ chuyên môn (`TIENG_ANH` / `TIN_HOC`), Bằng cấp / Chứng chỉ, Danh sách các lớp được phân công giảng dạy cố định theo Ca học và Phòng học. |
| **BM-05** | **Phiếu Đăng ký Ghi danh Xếp lớp Học viên** | Nhân viên Giáo vụ lập khi xếp lớp $\rightarrow$ Học viên nhận lịch học chính thức | Mã phiếu ghi danh (`GD-2026-0115`), Ngày đăng ký, Hồ sơ Học viên (`mahv`, Họ tên, Ngày sinh, SĐT, Email, Địa chỉ), Lớp đăng ký (`malop` – tự động kế thừa Khóa học & Giai đoạn/Lộ trình tương ứng), Phòng học cố định, Ca học cố định, Giảng viên phụ trách, Trạng thái (`Đang học` / `Hoàn thành` / `Bảo lưu` / `Đã hủy`) và Xác nhận kiểm tra hợp lệ (`Sĩ số hợp lệ`, `Không trùng Ca học cố định`). |
| **BM-06** | **Phiếu Giao Bài tập Rèn luyện & Nhận xét Bài nộp** | Giảng viên giao bài & nhận xét $\leftrightarrow$ Học viên nộp bài & xem sửa bài | **Phần A – Giao bài (`BAITAP`):** Mã bài tập (`BT-ENG01-03`), Buổi học của lớp (`mabaihoc`), Tên bài tập, Nội dung yêu cầu, File đề bài đính kèm, Ngày giao, Hạn chót nộp bài (`Deadline`).<br>**Phần B – Bài nộp & Nhận xét (`BAINOP_HV`):** Mã học viên, Thời điểm nộp, File bài làm, Trạng thái nộp (`Đúng hạn`, `Trễ hạn`; còn `Quá hạn` được tính động cho HV chưa nộp khi qua hạn) và **Nhận xét / Sửa bài chi tiết của Giảng viên (`nhanxet_gv`)**. |
| **BM-07** | **Bảng Thống kê Tình hình Lớp học & Bài tập** | Hệ thống tổng hợp tự động $\rightarrow$ Nhân viên Giáo vụ & Quản lý Trung tâm | (1) Thống kê Phiếu đăng ký tư vấn (`Tổng số phiếu`, `Đã liên lạc`, `Chờ liên lạc`, phân bố theo khóa/giai đoạn); (2) Thống kê Mở lớp, Sĩ số, Chỗ trống, Tỷ lệ lấp đầy `%` & Sử dụng Phòng/Ca cố định; (3) Thống kê Tình trạng Nộp bài tập rèn luyện (`Đúng hạn`, `Trễ hạn`, `Quá hạn`, tỷ lệ `%` hoàn thành) theo Lớp học. |

*Bảng 1‑2: Phân tích 07 biểu mẫu nghiệp vụ thực tế tại Trung tâm (`BM-01` $\rightarrow$ `BM-07`)*

```mermaid
flowchart LR
    HV(["Học viên /<br/>Người quan tâm"])
    GVU["Nhân viên Giáo vụ"]
    GV["Giảng viên<br/>(Tổ Tiếng Anh & Tổ Tin học)"]
    QL(["Quản trị viên /<br/>Quản lý Trung tâm"])

    HV -->|"1. Khách vào Web gửi TT Đăng ký tư vấn & Câu hỏi (BM-01)"| GVU
    GVU -->|"2. Liên hệ tư vấn qua Zalo/FB/SĐT/Email, ghi chú & Đã liên lạc (BM-01)"| HV
    GVU -->|"3. Thiết lập 02 Khóa, Giai đoạn/Lộ trình, Khung Bài học, Phòng, Ca & Mở lớp (BM-02..04)"| GV
    HV -->|"4. Tạo hồ sơ HV & Ghi danh xếp vào lớp học chính thức (BM-05)"| GVU
    GV -->|"5. Đăng bài học, đa file tài liệu từng buổi & Giao bài tập (BM-02, BM-06)"| HV
    HV -->|"6. Nộp/nộp lại file bài làm trực tuyến theo hạn nộp (BM-06)"| GV
    GV -->|"7. Chấm bài & Ghi nhận xét sửa bài chi tiết (BM-06)"| HV
    GVU -->|"8. Xuất 3 Báo cáo thống kê Tư vấn, Lớp/Sĩ số & Bài tập (BM-07)"| QL
```
*Hình 1‑2. Sơ đồ luồng luân chuyển biểu mẫu nghiệp vụ giữa 04 nhóm đối tượng trong Trung tâm*

---

### 1.2 Hiện trạng và vấn đề cần giải quyết
Hiện nay, trung tâm đang quản lý hoạt động giáo vụ bằng các tập tin bảng tính Excel rời rạc kết hợp với việc tiếp nhận tin nhắn tư vấn, gửi tài liệu bài học và thu – sửa bài tập qua các nhóm chat mạng xã hội (Zalo, Messenger). Qua khảo sát thực tế, cách vận hành thủ công này bộc lộ **05 khó khăn và điểm nghẽn cốt lõi** cần giải quyết:

1. **Dễ bỏ sót thông tin khách hàng đăng ký tư vấn khóa học:**
   * Khách tìm hiểu khóa học (`KH-ENG` giai đoạn `TOEIC 450+` / `650+` hoặc `KH-THCB` Tin học văn phòng) thường nhắn tin rải rác qua nhiều kênh (`Zalo`, `Facebook`, `SĐT`, `Email`).
   * Do không có hộp thư lưu trữ tập trung theo trạng thái xử lý và ghi chú nội dung đã trao đổi, Nhân viên Giáo vụ rất dễ bỏ sót khách cần liên hệ lại tư vấn trong giờ cao điểm, không nắm được phiếu nào đang `Chờ liên lạc` hay phiếu nào `Đã liên lạc` và hẹn ghi danh vào lớp nào.

2. **Dễ trùng phòng học cố định, trùng lịch giảng viên và sai loại phòng máy khi mở lớp:**
   * Nhân viên Giáo vụ lập lịch mở lớp thủ công trên Excel nên dễ xảy ra sai sót xếp 02 lớp học cùng một `Ca học cố định` (ví dụ: cùng `Ca Tối Thứ 2-4-6, 18:00–20:00`) vào cùng một `Phòng học cố định`, hoặc phân công 01 `Giảng viên` dạy 02 lớp trong cùng một ca học, hoặc gán nhầm giảng viên khác tổ chuyên môn.
   * Đặc biệt với các lớp `Tin học văn phòng`, việc sơ suất xếp lớp vào `Phòng Lý thuyết` (không có máy tính thực hành) hoặc thiết lập sĩ số tối đa vượt quá sức chứa vật lý của phòng (`25 chỗ / 25 máy`) ảnh hưởng trực tiếp đến chất lượng dạy và học.

3. **Mất nhiều thời gian tra cứu chỗ trống và kiểm tra trùng ca học cố định khi ghi danh xếp lớp:**
   * Khi tiếp nhận học viên đăng ký ghi danh tại quầy, Nhân viên Giáo vụ phải mở nhiều sheet danh sách lớp trên Excel để đếm thủ công xem lớp đó còn chỗ trống hay đã đầy sĩ số (`25/25`).
   * Trường hợp học viên đăng ký theo học đồng thời cả khóa Tiếng Anh TOEIC và khóa Tin học văn phòng, giáo vụ rất mất thời gian đối chiếu thủ công để tránh xếp học viên vào 02 lớp bị trùng cùng một `Ca học cố định`.

4. **Thất lạc tài liệu bài học theo buổi và khó kiểm soát việc giao – nộp – nhận xét sửa bài tập:**
   * Giảng viên gửi file nghe `Listening (.mp3)`, đề đọc `Reading (.pdf)` hoặc file thực hành mẫu `Word / Excel / PowerPoint` qua nhóm Zalo lớp khiến học liệu không được sắp xếp tuần tự theo từng buổi học (`Buổi 1` $\rightarrow$ `Buổi N`), dễ bị trôi tin nhắn hoặc hết hạn tải file trên Zalo.
   * Khi giao bài tập rèn luyện về nhà, học viên gửi bài làm rải rác qua tin nhắn riêng khiến giảng viên khó thống kê ai nộp `Đúng hạn`, ai nộp `Trễ hạn`, ai chưa nộp (`Quá hạn`), đồng thời lời nhận xét sửa bài của giảng viên dễ bị thất lạc, học viên khó tra cứu lại để rút kinh nghiệm.

5. **Tốn công tổng hợp số liệu thống kê tư vấn, tỷ lệ lấp đầy lớp và tình hình làm bài tập:**
   * Mỗi khi cần nắm bắt tổng số phiếu tư vấn chờ liên lạc, số chỗ còn trống và tỷ lệ lấp đầy (`%`) của từng lớp, các ca phòng học cố định còn trống để mở lớp mới, hay tỷ lệ hoàn thành bài tập rèn luyện của từng lớp, Nhân viên Giáo vụ phải tổng hợp thủ công từ nhiều nguồn rất mất thời gian và dễ sai lệch số liệu.

---

### 1.3 Mục tiêu của hệ thống
Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập được xây dựng trên nền tảng Web nhằm giải quyết trực tiếp 05 vấn đề nêu ở mục 1.2 với **05 mục tiêu cụ thể**:

1. **Quản lý tập trung thông tin khách đăng ký tư vấn và hỗ trợ Giáo vụ liên hệ kịp thời (`BM-01`):** Cung cấp biểu mẫu trực tuyến trên Web để khách tìm hiểu khóa học nhập `Họ tên` và ít nhất 01 kênh liên hệ (`SĐT`, `Email`, hoặc `Facebook / Zalo`), khóa/giai đoạn quan tâm và câu hỏi; giúp Nhân viên Giáo vụ lọc nhanh danh sách `Chờ liên lạc`, chủ động liên hệ tư vấn theo kênh phù hợp (Zalo, Facebook, SĐT, Email), lưu ghi chú trao đổi (`ghichu_tuvan`), cập nhật `Đã liên lạc` và chuyển đổi sang hồ sơ ghi danh khi khách chốt học.
2. **Chuẩn hóa danh mục 02 khóa học, giai đoạn/lộ trình và khung bài học theo buổi (`BM-02`, `BM-03`, `BM-04`):** Quản lý đồng bộ trên một CSDL tập trung toàn bộ thông tin **02 Khóa học** (`KH-ENG` chia làm 02 giai đoạn `GD-ENG-450` 24 buổi & `GD-ENG-650` 30 buổi; `KH-THCB` 01 lộ trình chuẩn `LT-THCB` 18 buổi), Khung Bài học chuẩn từ `Buổi 1` đến `Buổi N` kèm kho tài liệu đa tệp, Phòng học cố định (`PHONG_LT`, `PHONG_MAY` kèm sức chứa), Ca học cố định và Hồ sơ Giảng viên theo tổ bộ môn.
3. **Tự động hóa kiểm tra ràng buộc khi Mở lớp cố định & Ghi danh xếp lớp (`BM-03`, `BM-04`, `BM-05`):**
   * Khi mở lớp: Tự động kiểm tra **04 điều kiện** (bắt buộc `PHONG_MAY` cho lớp Tin học, không vượt sức chứa phòng, chống trùng Phòng học cố định cùng Ca, đúng chuyên môn & chống trùng lịch Giảng viên cùng Ca), tự động tính ngày kết thúc (cho phép chỉnh tay nếu có ngày nghỉ lễ) và sao chép khung bài học `Buổi 1..N` sang lớp.
   * Khi ghi danh xếp lớp: Tự động kiểm tra **03 điều kiện** (lớp còn chỗ trống, không ghi danh trùng lặp, học viên không bị trùng Ca học cố định với lớp khác đang học/tuyển sinh) và tự động cập nhật sĩ số hiện tại của lớp (`+1` khi ghi danh, `-1` khi hủy/bảo lưu).
4. **Xây dựng không gian hỗ trợ dạy – học trực tuyến (LMS) tinh gọn theo từng buổi học (`BM-02`, `BM-06`):** Giúp giảng viên đăng tải bài học kèm nhiều tài liệu theo đúng thứ tự từng buổi học, giao bài tập rèn luyện có hạn nộp (`Deadline`), ghi nhận bài nộp (`Đúng hạn` / `Trễ hạn`, cho phép nộp lại trước khi nhận xét), tính động danh sách `Quá hạn` và ghi **nhận xét sửa bài chi tiết** cho từng học viên.
5. **Tự động hóa 03 báo cáo thống kê đào tạo trực quan (`BM-07`):** Cung cấp tức thời số liệu thống kê phiếu đăng ký tư vấn, thống kê sĩ số – chỗ trống – tỷ lệ lấp đầy lớp – lịch sử dụng phòng/ca cố định, và thống kê tình trạng nộp bài tập rèn luyện theo lớp học phục vụ Nhân viên Giáo vụ và Quản lý Trung tâm.

---

### 1.4 Phạm vi
Để hệ thống bám sát đúng quy trình nghiệp vụ thực tế tại Trung tâm Ngoại ngữ và Tin học Văn phòng (theo chuẩn hóa Báo cáo Tuần 3), ranh giới phạm vi từ điểm bắt đầu đến điểm kết thúc được xác định rõ tại Hình 1‑1:

```mermaid
flowchart LR
    subgraph S1["1. ĐIỂM BẮT ĐẦU<br/>(Khách tìm hiểu & Nhân viên Giáo vụ)"]
        direction TB
        B1["Khách vào Web nhập TT tư vấn (SĐT/Email/FB-Zalo)<br/>-> Giáo vụ liên hệ lại, ghi chú & chuyển ghi danh (BM-01)"]
        B2["Thiết lập 02 Khóa, Giai đoạn/Lộ trình, Bài học, Phòng/Ca,<br/>Mở lớp (4 ràng buộc) & Ghi danh xếp lớp (3 ràng buộc)"]
        B1 --> B2
    end

    subgraph S2["2. QUÁ TRÌNH DẠY & HỖ TRỢ HỌC TẬP<br/>(Giảng viên & Học viên chính thức)"]
        direction TB
        M1["Học theo Phòng cố định & Ca cố định;<br/>GV đăng Bài học & nhiều Tài liệu từng buổi (1..N)"]
        M2["Giao bài tập rèn luyện -> HV nộp trực tuyến<br/>(Đúng hạn/Trễ hạn) -> GV ghi Nhận xét sửa bài (BM-06)"]
        M1 --> M2
    end

    subgraph S3["3. ĐIỂM KẾT THÚC & THỐNG KÊ<br/>(Nhân viên Giáo vụ & Quản lý Trung tâm)"]
        direction TB
        E1["Tự động tổng hợp số liệu Tư vấn,<br/>Tỷ lệ lấp đầy lớp & Sử dụng Phòng/Ca cố định"]
        E2["Thống kê tình hình Nộp bài tập theo lớp<br/>& Xuất Báo cáo đào tạo (BM-07)"]
        E1 --> E2
    end

    S1 ==> S2 ==> S3
```
*Hình 1‑1. Ranh giới quy trình nghiệp vụ của hệ thống từ điểm bắt đầu đến điểm kết thúc (Cập nhật Tuần 3)*

Cụ thể, phạm vi hệ thống được xác lập trên 04 khía cạnh:
* **Điểm bắt đầu của hệ thống:** Bắt đầu khi **Khách tìm hiểu khóa học** vào Web để lại thông tin đăng ký tư vấn (`Họ tên` và ít nhất 01 kênh `SĐT` / `Email` / `Facebook-Zalo`) cùng nội dung quan tâm (`BM-01`) để **Nhân viên Giáo vụ** liên hệ tư vấn trực tiếp theo kênh phù hợp (Zalo, Facebook, SĐT, Email), lưu ghi chú trao đổi và chuyển sang hồ sơ học viên khi chốt học; đồng thời Nhân viên Giáo vụ thiết lập danh mục 02 khóa học & giai đoạn/lộ trình chuẩn (`BM-02`), mở lớp học gắn cố định Phòng – Ca – Giảng viên (`BM-03`, `BM-04`) và thực hiện ghi danh xếp học viên vào danh sách lớp chính thức (`BM-05`).
* **Khâu xử lý trong quá trình dạy và học:** Diễn ra xuyên suốt các buổi học từ `Buổi 1` đến `Buổi N` của lớp giữa **Giảng viên** và **Học viên chính thức**, bao gồm: xem lịch dạy – lịch học cố định, cập nhật bài học và tải nhiều tài liệu học tập theo từng buổi (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`), giao bài tập rèn luyện có hạn nộp, nộp file bài làm trực tuyến (`Đúng hạn` / `Trễ hạn`, tính động `Quá hạn`), và giảng viên chấm – ghi nhận xét sửa bài chi tiết cho từng học viên (`BM-06`).
* **Điểm kết thúc của hệ thống:** Kết thúc tại **Bộ phận Giáo vụ & Quản lý Trung tâm** thông qua việc tổng hợp tự động **03 báo cáo thống kê đào tạo (`BM-07`)**: thống kê phiếu đăng ký tư vấn, thống kê tình hình mở lớp – sĩ số – tỷ lệ lấp đầy – sử dụng phòng/ca cố định, và thống kê tình trạng hoàn thành bài tập rèn luyện của từng lớp học.
* **Giới hạn ngoài phạm vi (Hệ thống KHÔNG thực hiện):**
  * **Không quản lý tài chính – kế toán:** Không thu học phí, không quản lý công nợ/hóa đơn, doanh thu hay tính lương giảng viên.
  * **Không tổ chức thi sát hạch, không cấp chứng chỉ, không chấm điểm số định lượng thang 10 và không quản lý sổ điểm danh buổi học:** Hệ thống tập trung vào hỗ trợ học liệu theo buổi, theo dõi tiến độ nộp bài tập (`Đúng hạn`, `Trễ hạn`, `Quá hạn`) và lưu trữ **nhận xét sửa bài chi tiết (`nhanxet_gv`)** của giảng viên.
  * **Cố định thông tin vận hành lớp học:** Phòng học, Ca học và Giảng viên phụ trách của mỗi lớp được giữ cố định từ ngày khai giảng đến ngày kết thúc; **không xử lý nghiệp vụ đổi phòng học lẻ hay dời lịch từng buổi học**.
  * **Giới hạn chuyên môn đào tạo:** Hệ thống chỉ quản lý **02 khóa học** (`KH-ENG` và `KH-THCB`); trong đó khóa Tiếng Anh `KH-ENG` chia 02 giai đoạn theo 02 mốc mục tiêu (`TOEIC 450+` và `TOEIC 650+`) chỉ đào tạo **2 kỹ năng Nghe – Đọc**, **không bao gồm kỹ năng Nói (`Speaking`) và Viết (`Writing`)**.

---

### 1.5 Đối tượng sử dụng
Hệ thống phục vụ trực tiếp cho **04 nhóm đối tượng người dùng** tại Trung tâm Ngoại ngữ và Tin học Văn phòng như mô tả chi tiết trong Bảng 1‑1:

| STT | Bộ phận / Nhóm người dùng | Đối tượng sử dụng (`Actor`) | Công việc thực hiện trên hệ thống |
| :---: | :--- | :--- | :--- |
| **1** | **Bộ phận Giáo vụ** *(Phòng Đào tạo – Học vụ)* | **Nhân viên Giáo vụ** | - Tiếp nhận danh sách phiếu đăng ký tư vấn trạng thái `Chờ liên lạc`; chủ động liên hệ trực tiếp qua kênh khách cung cấp (**Zalo / Facebook / SĐT / Email**), ghi nhận kết quả trao đổi (`ghichu_tuvan`), cập nhật `Đã liên lạc` và chuyển đổi thông tin thành hồ sơ Học viên khi khách chốt ghi danh (`BM-01`).<br>- Thiết lập và quản lý danh mục 02 Khóa học (`KH-ENG`, `KH-THCB`), Giai đoạn/Lộ trình (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`), Khung Bài học chuẩn (`Buổi 1..N`) kèm tài liệu mẫu, Phòng học cố định (`PHONG_LT`, `PHONG_MAY`), Ca học cố định và Hồ sơ Giảng viên (`BM-02`, `BM-03`, `BM-04`).<br>- Mở lớp học mới gắn cố định Phòng – Ca – Giảng viên với 4 bước kiểm tra chống trùng tự động (`BM-03`, `BM-04`).<br>- Quản lý hồ sơ Học viên và thực hiện Ghi danh xếp lớp chính thức với 3 bước kiểm tra hợp lệ (`BM-05`).<br>- Theo dõi và xuất 03 báo cáo thống kê đào tạo (`BM-07`). |
| **2** | **Bộ phận Giảng dạy** *(Tổ Tiếng Anh & Tổ Tin học văn phòng)* | **Giảng viên** | - Xem lịch giảng dạy cố định, phòng học cố định và danh sách học viên chính thức của các lớp được phân công (`BM-04`).<br>- Cập nhật nội dung bài học và đăng tải nhiều file tài liệu học tập (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) theo từng buổi học từ `Buổi 1` đến `Buổi N` (`BM-02`).<br>- Giao bài tập rèn luyện sau buổi học kèm file đề bài và hạn nộp (`Deadline` – `BM-06`).<br>- Kiểm tra file bài nộp của học viên và ghi **Nhận xét / Sửa bài chi tiết (`nhanxet_gv`)** cho từng học viên (`BM-06`). |
| **3** | **Người học & Khách tìm hiểu** | **Học viên / Người quan tâm** | - Xem danh mục 02 khóa học, 02 giai đoạn TOEIC và lịch mở lớp cố định đang tuyển sinh; vào Web nhập `Họ tên` cùng ít nhất 01 kênh liên hệ (`SĐT`, `Email`, `Facebook / Zalo`) và câu hỏi để đăng ký nhận tư vấn (`BM-01`).<br>- *(Sau khi ghi danh chính thức)* Đăng nhập bằng tài khoản được cấp để xem lịch học cố định, phòng học cố định của lớp (`BM-05`).<br>- Xem nội dung bài học và tải các file tài liệu học tập theo từng buổi học (`Buổi 1..N`).<br>- Nộp (hoặc cập nhật trước khi nhận xét) file bài tập rèn luyện trực tuyến (`Đúng hạn` / `Trễ hạn`) và xem lời **Nhận xét sửa bài chi tiết** của giảng viên (`BM-06`). |
| **4** | **Ban Quản lý & Quản trị Hệ thống** | **Quản trị viên / Quản lý Trung tâm** | - Quản lý tài khoản đăng nhập và phân quyền truy cập theo 04 nhóm vai trò.<br>- Xem Dashboard và khai thác 03 báo cáo thống kê đào tạo (`BM-07`): thống kê phiếu đăng ký tư vấn, thống kê mở lớp – sĩ số – tỷ lệ lấp đầy – sử dụng phòng/ca cố định, và thống kê tình trạng nộp bài tập rèn luyện theo lớp học. |

*Bảng 1‑1: Các bộ phận và 04 nhóm đối tượng trực tiếp sử dụng hệ thống (Cập nhật theo Báo cáo Tuần 3)*

---

# Chương 2. PHÂN TÍCH YÊU CẦU

### 2.1 Các tác nhân và vai trò - Actors
Dựa trên kết quả khảo sát và chuẩn hóa đối tượng sử dụng trực tiếp hệ thống tại Trung tâm Ngoại ngữ và Tin học Văn phòng ở Chương 1 (theo Báo cáo Tuần 3), hệ thống có **04 tác nhân (`Actors`)** chính được xác định chi tiết trong Bảng 2‑1:

| STT | Actor | Vai trò trong hệ thống | Nhu cầu tương tác chính với hệ thống |
| :---: | :--- | :--- | :--- |
| **1** | **Nhân viên Giáo vụ** *(Bộ phận Giáo vụ – Phòng Đào tạo & Học vụ)* | Tác nhân điều phối trung tâm từ tiếp nhận liên lạc tư vấn, thiết lập danh mục, mở lớp cố định, ghi danh xếp lớp đến thống kê học vụ | Đăng nhập hệ thống; tiếp nhận danh sách phiếu đăng ký tư vấn & câu hỏi từ khách truy cập Web ở trạng thái `Chờ liên lạc`, chủ động liên hệ trực tiếp qua kênh phù hợp (**Zalo / Facebook / SĐT / Email**), ghi nhận `ghichu_tuvan`, cập nhật `Đã liên lạc` và có thể chuyển đổi 1 chạm thành hồ sơ Học viên (`mahv_chuyendoi` – `BM-01`); quản lý danh mục 02 Khóa học (`KH-ENG`, `KH-THCB`), Giai đoạn / Lộ trình (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`), Khung Bài học chuẩn & Tài liệu gốc nhiều file (`KHUNG_BAIHOC`, `TAILIEU_BAIHOC` `Buổi 1..N`), Phòng học cố định (`PHONG_LT`, `PHONG_MAY`), Ca học cố định và Hồ sơ Giảng viên (`BM-02`, `BM-03`, `BM-04`); mở lớp học cố định với 04 bước kiểm tra chống trùng tự động (`BM-03`, `BM-04`); quản lý hồ sơ Học viên, ghi danh xếp lớp với 03 bước kiểm tra hợp lệ và cập nhật bảo lưu/hủy ghi danh tự động hoàn trả chỗ trống (`BM-05`); xem và xuất 03 báo cáo thống kê đào tạo (`BM-07`). |
| **2** | **Giảng viên** *(Bộ phận Giảng dạy – Tổ Tiếng Anh & Tổ Tin học văn phòng)* | Tác nhân trực tiếp giảng dạy, đăng tải bài học – đa file tài liệu từng buổi, giao bài tập và ghi nhận xét sửa bài chi tiết | Đăng nhập hệ thống; xem lịch giảng dạy cố định, phòng học cố định và danh sách học viên chính thức (`Đang học`) của các lớp phụ trách (`BM-04`); cập nhật nội dung bài học và đăng tải một hoặc nhiều file tài liệu đính kèm (`TAILIEU_BAIHOC`: `.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) theo từng buổi học từ `Buổi 1` đến `Buổi N` (`BAIHOC_LOP` – `BM-02`); tạo và giao bài tập rèn luyện (`BAITAP`) kèm hạn chót nộp bài (`Deadline` – `BM-06`); tải bài làm trực tuyến của học viên về kiểm tra và nhập **Nhận xét / Sửa bài chi tiết (`nhanxet_gv`)** cho từng học viên (`BM-06`). |
| **3** | **Học viên / Người quan tâm** *(Người học & Khách tìm hiểu khóa học)* | Tác nhân đăng ký nhận tư vấn khóa học, xem lịch học cố định, tải tài liệu theo buổi, nộp/nộp lại bài tập và xem nhận xét sửa bài | Tra cứu danh sách 02 khóa học, 02 giai đoạn TOEIC (`450+`, `650+`), lộ trình Tin học VP (`LT-THCB`) và lịch mở lớp cố định đang tuyển sinh; *(với vai trò Người quan tâm / Khách truy cập Web)* nhập `Họ tên` cùng ít nhất 01 kênh liên hệ (`SĐT`, `Email`, hoặc `Facebook / Zalo`), chọn khóa/giai đoạn hoặc lộ trình quan tâm và gửi câu hỏi thắc mắc (`BM-01`); *(sau khi được ghi danh chính thức thành Học viên)* đăng nhập xem lịch học cố định, phòng học cố định (`BM-05`); xem bài học và tải toàn bộ tài liệu từng buổi (`Buổi 1..N`); nộp hoặc nộp lại file bài tập rèn luyện trực tuyến trước khi giảng viên chấm nhận xét (`Đúng hạn` / `Trễ hạn`) và xem lời **Nhận xét sửa bài chi tiết** của giảng viên (`BM-06`). |
| **4** | **Quản trị viên / Quản lý Trung tâm** *(Ban Quản lý & Quản trị Hệ thống)* | Tác nhân quản trị tài khoản phân quyền 04 vai trò và khai thác 03 báo cáo thống kê đào tạo | Đăng nhập hệ thống; tạo mới, cập nhật, khóa/mở khóa tài khoản người dùng và phân quyền theo 04 vai trò; xem Dashboard và khai thác 03 báo cáo thống kê đào tạo (`BM-07`): thống kê phiếu đăng ký tư vấn, thống kê mở lớp – sĩ số – tỷ lệ lấp đầy – sử dụng phòng/ca cố định, và thống kê tình trạng nộp bài tập rèn luyện theo lớp học. |

*Bảng 2‑1: Các tác nhân và vai trò (`Actors` – Cập nhật theo Báo cáo Tuần 3)*

---

### 2.2 Yêu cầu chức năng – Functional requirements
Để đáp ứng đầy đủ nhu cầu của **04 Actors** và hiện thực hóa trọn vẹn **07 chức năng xử lý quá trình dạy – học**, **03 chức năng thống kê** cùng **07 biểu mẫu nghiệp vụ (`BM-01` $\rightarrow$ `BM-07`)**, hệ thống cung cấp **24 yêu cầu chức năng (`FR01` $\rightarrow$ `FR24`)** được tổ chức thành 06 nhóm phân hệ trong Bảng 2‑2:

| Mã FR | Nhóm phân hệ nghiệp vụ | Tên yêu cầu chức năng | Actor thực hiện | Mô tả chi tiết chức năng |
| :---: | :--- | :--- | :--- | :--- |
| **FR01** | **1. Quản lý Danh mục Đào tạo (`Chức năng 2` – `BM-02..04`)** | Đăng nhập, đăng xuất và phân quyền theo 04 vai trò | Tất cả Actors | Xác thực tài khoản đăng nhập và điều hướng đến đúng không gian làm việc theo 04 vai trò (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên`, `Quản trị viên / Quản lý Trung tâm`). |
| **FR02** | **1. Quản lý Danh mục Đào tạo (`Chức năng 2` – `BM-02..04`)** | Quản lý tài khoản người dùng và phân quyền | Quản trị viên / Quản lý Trung tâm | Thêm mới, cập nhật, khóa/mở khóa tài khoản đăng nhập và gán vai trò truy cập tương ứng cho giáo vụ, giảng viên và học viên. |
| **FR03** | **1. Quản lý Danh mục Đào tạo (`Chức năng 2` – `BM-02..04`)** | Quản lý danh mục 02 Khóa học & Giai đoạn / Lộ trình (`KHOAHOC`, `GIAIDOAN_LOTRINH`) | Nhân viên Giáo vụ | Thiết lập và cập nhật đúng 02 khóa học: `KH-ENG` (*Tiếng Anh TOEIC 2 kỹ năng Nghe – Đọc*, chia 02 giai đoạn: `GD-ENG-450` mốc `450+` 24 buổi & `GD-ENG-650` mốc `650+` 30 buổi) và `KH-THCB` (*Tin học Văn phòng Chuẩn Word – Excel – PowerPoint*, 01 lộ trình chuẩn `LT-THCB` 18 buổi) (`BM-02` Phần A). |
| **FR04** | **1. Quản lý Danh mục Đào tạo (`Chức năng 2` – `BM-02..04`)** | Quản lý Khung Bài học chuẩn & Tài liệu gốc (`KHUNG_BAIHOC`, `TAILIEU_BAIHOC`) | Nhân viên Giáo vụ | Khai báo danh sách các bài học mẫu sắp xếp tuần tự từ `Buổi 1` đến `Buổi N` cho từng Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`), bao gồm tên bài học, kỹ năng trọng tâm (`Listening`, `Reading`, `Word`, `Excel`, `PowerPoint`), tóm tắt nội dung và đính kèm nhiều file học liệu gốc vào bảng `TAILIEU_BAIHOC` (`BM-02` Phần B). |
| **FR05** | **1. Quản lý Danh mục Đào tạo (`Chức năng 2` – `BM-02..04`)** | Quản lý danh mục Phòng học cố định & Ca học cố định | Nhân viên Giáo vụ | Quản lý các Phòng học cố định (`PHONG_LT` / `PHONG_MAY` kèm sức chứa tối đa `25`) và các Ca học cố định trong tuần (`Thứ 2-4-6`, `Thứ 3-5-7` theo khung giờ Sáng `08:00–10:00`, Chiều `14:00–16:00`, Tối `18:00–20:00`) (`BM-03`). |
| **FR06** | **1. Quản lý Danh mục Đào tạo (`Chức năng 2` – `BM-02..04`)** | Quản lý hồ sơ Giảng viên theo Tổ bộ môn (`GIANGVIEN`) | Nhân viên Giáo vụ | Thêm mới, cập nhật và tra cứu hồ sơ Giảng viên phân theo `Tổ Tiếng Anh (TIENG_ANH)` và `Tổ Tin học văn phòng (TIN_HOC)`, kèm bằng cấp/chứng chỉ chuyên môn và liên kết tài khoản `NGUOIDUNG` (`mand`) (`BM-04`). |
| **FR07** | **2. Đăng ký Tư vấn & Giáo vụ Liên lạc (`Chức năng 1` – `BM-01`)** | Để lại thông tin Đăng ký Tư vấn & Câu hỏi thắc mắc | Học viên / Người quan tâm *(Khách truy cập Web)* | Cho phép khách truy cập Web (không cần đăng nhập) nhập `Họ tên`, ít nhất 01 kênh liên hệ (`Số điện thoại`, `Email`, hoặc `Facebook / Zalo`), chọn `Nhu cầu`, chọn `Khóa / Giai đoạn / Lộ trình quan tâm` (`KH-ENG: TOEIC 450+ / 650+`, `KH-THCB`) và nhập câu hỏi; hệ thống tự sinh phiếu `TV-2026-xxx` ở trạng thái `Chờ liên lạc` (`BM-01`). |
| **FR08** | **2. Đăng ký Tư vấn & Giáo vụ Liên lạc (`Chức năng 1` – `BM-01`)** | Tra cứu nhanh lịch mở lớp cố định và số chỗ còn trống | Nhân viên Giáo vụ, Học viên / Người quan tâm | Hiển thị danh sách các lớp đang mở tuyển sinh kèm Ca học cố định, Phòng học cố định, Giảng viên phụ trách và số chỗ còn trống hiện tại để người quan tâm tham khảo và Giáo vụ tư vấn chính xác. |
| **FR09** | **2. Đăng ký Tư vấn & Giáo vụ Liên lạc (`Chức năng 1` – `BM-01`)** | Tiếp nhận phiếu chờ, ghi chú, cập nhật `Đã liên lạc` & Chuyển đổi Học viên | Nhân viên Giáo vụ | Nhân viên Giáo vụ lọc danh sách phiếu theo trạng thái (`Chờ liên lạc` / `Đã liên lạc`) và khóa/giai đoạn quan tâm, chủ động liên hệ trực tiếp qua kênh khách đã cung cấp (**Zalo / Facebook / SĐT / Email**), ghi nhận `ghichu_tuvan`, xác nhận cập nhật phiếu sang `Đã liên lạc` kèm mã nhân viên, kênh liên lạc, thời điểm liên lạc và hỗ trợ chuyển đổi 1 chạm thành hồ sơ Học viên (`mahv_chuyendoi`) (`BM-01`). |
| **FR10** | **3. Mở Lớp học Cố định (`Chức năng 3` – `BM-03, BM-04`)** | Mở lớp học mới gắn cố định Giai đoạn/Lộ trình – Phòng – Ca – Giảng viên | Nhân viên Giáo vụ | Khởi tạo lớp học mới (`LOPHOC`) gắn kết cố định 01 `Giai đoạn / Lộ trình` (`magiaidoan`), 01 `Phòng học cố định`, 01 `Ca học cố định` và 01 `Giảng viên phụ trách` xuyên suốt toàn khóa với vòng đời trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`) (`BM-03`, `BM-04`). |
| **FR11** | **3. Mở Lớp học Cố định (`Chức năng 3` – `BM-03, BM-04`)** | Kiểm tra tự động 04 ràng buộc khi mở lớp (`Validation 1 -> 4`) | Nhân viên Giáo vụ | Hệ thống tự động kiểm tra trước khi lưu mở lớp: (1) Lớp Tin học bắt buộc xếp vào `PHONG_MAY`; (2) `Sĩ số tối đa <= Sức chứa phòng`; (3) Không trùng `Phòng học cố định` cùng `Ca học` trong thời gian giao nhau; (4) Đúng `Tổ chuyên môn` và không trùng lịch `Giảng viên` cùng `Ca học`. |
| **FR12** | **3. Mở Lớp học Cố định (`Chức năng 3` – `BM-03, BM-04`)** | Tự động tính Ngày kết thúc & Sao chép Khung Bài học – Tài liệu `Buổi 1..N` | Nhân viên Giáo vụ | Dựa vào `Ngày khai giảng`, `Tổng số buổi` của Giai đoạn / Lộ trình và các thứ của `Ca học cố định`, hệ thống tự động tính `Ngày kết thúc dự kiến` (cho phép Giáo vụ chỉnh tay nếu có ngày nghỉ lễ), sao chép `KHUNG_BAIHOC` sang `BAIHOC_LOP` (`Buổi 1..N`) và kế thừa liên kết tài liệu gốc `TAILIEU_BAIHOC` kèm ngày học dự kiến cho lớp. |
| **FR13** | **4. Ghi danh Xếp lớp Học viên (`Chức năng 4` – `BM-05`)** | Tiếp nhận hồ sơ Học viên và chọn lớp ghi danh | Nhân viên Giáo vụ | Quản lý thông tin hồ sơ cá nhân Học viên (`HOCVIEN`, bắt buộc `sodienthoai`, cảnh báo trên giao diện nếu trùng SĐT để tránh trùng hồ sơ; tạo mới hoặc chuyển đổi từ `DANGKY_TUVAN` kèm tự động cấp tài khoản `NGUOIDUNG` liên kết qua `mand`), chọn lớp học đang tuyển sinh (`LOPHOC`, kế thừa Giai đoạn/Lộ trình & Khóa học). |
| **FR14** | **4. Ghi danh Xếp lớp Học viên (`Chức năng 4` – `BM-05`)** | Kiểm tra tự động 03 ràng buộc khi ghi danh (`Validation 1 -> 3`) | Nhân viên Giáo vụ | Hệ thống tự động kiểm tra trước khi lưu ghi danh: (1) Lớp còn chỗ trống (`siso_hientai < siso_toida`); (2) Học viên chưa có ghi danh hiệu lực (`Đang học` / `Hoàn thành`) trong chính lớp này; (3) Học viên không bị trùng `Ca học cố định` với một lớp khác đang theo học (`GHIDANH.trangthai = 'Đang học'`). |
| **FR15** | **4. Ghi danh Xếp lớp Học viên (`Chức năng 4` – `BM-05`)** | Lập Phiếu Ghi danh (`BM-05`), Điều chỉnh Sĩ số & Bảo lưu / Hủy | Nhân viên Giáo vụ | Hệ thống sinh `Phiếu Đăng ký Ghi danh Xếp lớp Học viên (BM-05)` mã `GD-2026-xxxx` (trạng thái mặc định `Đang học`), tự động tăng `siso_hientai + 1` và cấp quyền học tập; khi học viên chuyển `Bảo lưu` hoặc `Đã hủy` ghi danh, hệ thống tự động trừ `siso_hientai - 1`. |
| **FR16** | **5. Bài học, Tài liệu & Bài tập LMS (`Chức năng 5, 6, 7` – `BM-02, BM-06`)** | Cập nhật Bài học và đăng tải đa file Tài liệu theo từng buổi (`TAILIEU_BAIHOC`) | Giảng viên | Giảng viên chọn lớp phụ trách và buổi học thứ (`1..N` thuộc `BAIHOC_LOP`), cập nhật nội dung trọng tâm và đính kèm một hoặc nhiều file tài liệu (`.mp3` Listening, `.pdf` Reading, `.docx/.xlsx/.pptx` mẫu thực hành Tin học) vào bảng `TAILIEU_BAIHOC` (`Chức năng 5`). |
| **FR17** | **5. Bài học, Tài liệu & Bài tập LMS (`Chức năng 5, 6, 7` – `BM-02, BM-06`)** | Xem lịch học cố định, nội dung Bài học và tải các Tài liệu từng buổi | Học viên / Người quan tâm | Học viên chính thức của lớp xem thời khóa biểu cố định, mở danh sách bài học từ `Buổi 1` đến `Buổi N` (`BAIHOC_LOP`) và tải toàn bộ các file học liệu đính kèm (`TAILIEU_BAIHOC`) về máy tính/điện thoại (`Chức năng 5`). |
| **FR18** | **5. Bài học, Tài liệu & Bài tập LMS (`Chức năng 5, 6, 7` – `BM-02, BM-06`)** | Tạo và giao Bài tập rèn luyện theo buổi học (`BAITAP`) | Giảng viên | Giảng viên tạo bài tập rèn luyện gắn với buổi học cụ thể của lớp (`mabaihoc -> BAIHOC_LOP`), nhập yêu cầu làm bài, đính kèm file đề bài và thiết lập `Hạn chót nộp bài (Deadline)` (`Chức năng 6` – `BM-06` Phần A). |
| **FR19** | **5. Bài học, Tài liệu & Bài tập LMS (`Chức năng 5, 6, 7` – `BM-02, BM-06`)** | Nộp / Nộp lại bài tập trực tuyến & Tự động phân loại hạn nộp (`BAINOP_HV`) | Học viên / Người quan tâm | Học viên tải file bài làm trực tuyến lên hệ thống; cho phép nộp lại/ghi đè file mới khi giảng viên chưa chấm nhận xét (`nhanxet_gv IS NULL`), hệ thống tự động đối chiếu `ngaynop` với `Deadline` để lưu trạng thái `Đúng hạn` hoặc `Trễ hạn`, đồng thời tính động `Quá hạn` đối với học viên chưa nộp khi đã qua hạn (`Chức năng 6` – `BM-06` Phần B). |
| **FR20** | **5. Bài học, Tài liệu & Bài tập LMS (`Chức năng 5, 6, 7` – `BM-02, BM-06`)** | Chấm bài tập và ghi Nhận xét sửa bài chi tiết (`nhanxet_gv`) | Giảng viên | Giảng viên tải file bài làm của từng học viên về kiểm tra và ghi **Nhận xét / Sửa bài chi tiết (`nhanxet_gv`)** chỉ rõ câu sai, lỗi ngữ pháp/từ đồng âm hoặc lỗi hàm công thức cần sửa (`Chức năng 7` – `BM-06` Phần B). |
| **FR21** | **5. Bài học, Tài liệu & Bài tập LMS (`Chức năng 5, 6, 7` – `BM-02, BM-06`)** | Tra cứu trạng thái nộp bài và xem Nhận xét sửa bài cá nhân | Học viên / Người quan tâm | Học viên theo dõi danh sách toàn bộ bài tập trong khóa học, trạng thái nộp (`Đúng hạn` / `Trễ hạn` / `Quá hạn`) và đọc chi tiết lời nhận xét sửa bài của giảng viên (`BM-06`). |
| **FR22** | **6. Thống kê Đào tạo (`Mục I.3` – `BM-07`)** | Thống kê Phiếu đăng ký Tư vấn theo trạng thái & khóa học | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm | Tự động thống kê tổng số phiếu tư vấn gửi đến, số phiếu `Đã liên lạc`, số phiếu `Chờ liên lạc`, tỷ lệ chuyển đổi sang Học viên và phân bố số lượng theo khóa/giai đoạn/lộ trình quan tâm (`KH-ENG: TOEIC 450+ / 650+`, `KH-THCB`) theo khoảng thời gian. |
| **FR23** | **6. Thống kê Đào tạo (`Mục I.3` – `BM-07`)** | Thống kê Mở lớp, Sĩ số, Tỷ lệ lấp đầy & Sử dụng Phòng/Ca cố định | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm | Tự động thống kê số lớp theo trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`), tính `Số chỗ trống`, `Tỷ lệ lấp đầy (%)` và bảng trạng thái sử dụng Phòng học – Ca học cố định (`BM-07` Phần A). |
| **FR24** | **6. Thống kê Đào tạo (`Mục I.3` – `BM-07`)** | Thống kê Tình trạng Nộp bài tập rèn luyện theo Lớp học | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm | Tự động thống kê số bài tập đã giao trong lớp, số học viên đang học đã nộp `Đúng hạn`, nộp `Trễ hạn`, chưa nộp (`Quá hạn`) và `Tỷ lệ % hoàn thành nộp bài` của từng lớp học (`BM-07` Phần B). |

*Bảng 2‑2: Yêu cầu chức năng (`Functional Requirements` – Cập nhật theo Báo cáo Tuần 3)*

---

### 2.3 Yêu cầu phi chức năng – Non-Functional requirements
Các yêu cầu phi chức năng quy định chất lượng vận hành, tính toàn vẹn dữ liệu, bảo mật và trải nghiệm sử dụng của hệ thống được xác định trong Bảng 2‑3:

| Mã NFR | Nhóm yêu cầu | Nội dung yêu cầu phi chức năng |
| :---: | :--- | :--- |
| **NFR01** | Hiệu năng tra cứu & xử lý | Các thao tác lọc phiếu tư vấn `Chờ liên lạc`, kiểm tra 04 ràng buộc khi mở lớp cố định, kiểm tra 03 ràng buộc khi ghi danh xếp lớp và truy vấn 03 báo cáo thống kê (`BM-07`) phải phản hồi kết quả trong vòng $\le 2\text{ giây}$. |
| **NFR02** | Bảo mật & Xác thực | Mật khẩu tài khoản người dùng được băm mã hóa an toàn; cho phép khách vãng lai gửi form đăng ký tư vấn (`BM-01`) công khai nhưng yêu cầu xác thực phiên đăng nhập hợp lệ đối với mọi chức năng quản trị giáo vụ, giảng dạy và nộp bài tập. |
| **NFR03** | Phân quyền truy cập (RBAC) | Hệ thống phân quyền chặt chẽ theo đúng **04 nhóm vai trò** (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`); mỗi vai trò chỉ được truy cập menu và dữ liệu thuộc phạm vi trách nhiệm của mình. |
| **NFR04** | Toàn vẹn dữ liệu nghiệp vụ | Mọi thao tác Mở lớp (`BM-03`, `BM-04`) và Ghi danh xếp lớp (`BM-05`) phải được kiểm tra ràng buộc toàn vẹn trước khi ghi vào CSDL, tuyệt đối không để xảy ra trùng Phòng học cố định cùng Ca, trùng Giảng viên cùng Ca, sai loại Phòng máy cho lớp Tin học hoặc vượt sức chứa phòng. |
| **NFR05** | Hỗ trợ đa dạng định dạng học liệu & bài tập | Hệ thống hỗ trợ lưu trữ nhiều tệp tin trên mỗi buổi học (`TAILIEU_BAIHOC` chuẩn 1NF) và tải về các định dạng đặc thù của cả 02 hệ đào tạo: tệp âm thanh nghe `Listening (.mp3, .wav)`, đề đọc/slide `Reading (.pdf, .docx)` và tệp thực hành Tin học văn phòng `Word (.docx)`, `Excel (.xlsx)`, `PowerPoint (.pptx)`, `.zip`. |
| **NFR06** | Tính đồng bộ thời gian thực | Ngay khi Giáo vụ ghi danh, bảo lưu hoặc hủy ghi danh, sĩ số hiện tại và tỷ lệ lấp đầy lớp được cập nhật tức thì (`+1` / `-1`); ngay khi Học viên nộp/nộp lại bài hoặc Giảng viên lưu nhận xét sửa bài (`nhanxet_gv`), trạng thái nộp và số liệu trên Bảng thống kê `BM-07` được đồng bộ ngay lập tức. |
| **NFR07** | Giao diện trực quan, dễ sử dụng (Usability) | Giao diện Web tiếng Việt rõ ràng, tương thích tốt trên cả máy tính để bàn và điện thoại; các thông báo chặn lỗi nghiệp vụ phải hiển thị tường minh nguyên nhân vi phạm (chỉ rõ trùng phòng nào, ca nào hoặc trùng lịch với mã lớp nào). |
| **NFR08** | Khả năng kiểm thử & trình diễn (Demo-ready) | Hệ thống nạp sẵn bộ dữ liệu mẫu thực tế khớp với 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`) của Báo cáo Tuần 3 và tích hợp thanh chuyển đổi nhanh 04 vai trò phục vụ kiểm thử, trình diễn liền mạch. |

*Bảng 2‑3: Yêu cầu phi chức năng (`Non-Functional Requirements`)*

---

### 2.4 Quy tắc nghiệp vụ - Business rules
Dựa trên đặc tả nghiệp vụ chuẩn hóa trong **Báo cáo Công việc Tuần 3**, hệ thống tuân thủ nghiêm ngặt **15 quy tắc nghiệp vụ cốt lõi (`BR01` $\rightarrow$ `BR15`)** được trình bày trong Bảng 2‑4:

| Mã BR | Tên quy tắc | Nội dung chi tiết của Quy tắc nghiệp vụ |
| :---: | :--- | :--- |
| **BR01** | Quy tắc phân loại 02 khóa học và Giai đoạn / Lộ trình | Trung tâm chỉ quản lý đúng **02 khóa học (`KHOAHOC`)**: (1) **Khóa Tiếng Anh TOEIC 2 kỹ năng Nghe – Đọc (`KH-ENG`, hệ `TIENG_ANH_2KN`)**, bên trong chia thành **02 giai đoạn (`GIAIDOAN_LOTRINH`, loại `GIAI_DOAN`)** gắn với 02 mốc điểm mục tiêu đầu ra: `GD-ENG-450` (`TOEIC 450+`, `24 buổi`) và `GD-ENG-650` (`TOEIC 650+`, `30 buổi`), không bao gồm kỹ năng Nói – Viết; và (2) **Khóa Tin học văn phòng (`KH-THCB`, hệ `TIN_HOC_VP`)** gồm **01 lộ trình chuẩn (`LT-THCB`, loại `LO_TRINH_CHUAN`, `18 buổi`)** đào tạo *Word – Excel – PowerPoint*. |
| **BR02** | Quy tắc Khung Bài học chuẩn & Đa file Tài liệu theo buổi | Mỗi Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`) có một khung bài học mẫu (`KHUNG_BAIHOC`) đánh số liên tục từ `Buổi 1` đến `Buổi N`. Khi mở lớp mới, hệ thống sao chép sang `BAIHOC_LOP` kèm ngày học cụ thể của lớp và kế thừa danh sách tệp tài liệu trong `TAILIEU_BAIHOC` (mô hình Exclusive Arc chuẩn 1NF cho phép 01 buổi học đính kèm nhiều file như `.mp3` + `.pdf`, hoặc `.pptx` + `.xlsx`, `BM-02`). |
| **BR03** | Quy tắc cố định thông tin vận hành & vòng đời lớp học | Mỗi lớp học (`LOPHOC`) gắn kết cố định **01 Giai đoạn / Lộ trình (`magiaidoan`) + 01 Phòng học cố định + 01 Ca học cố định + 01 Giảng viên phụ trách cố định** xuyên suốt khóa học với 04 trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`). Hệ thống tự động suy diễn `Ngày kết thúc dự kiến` dựa trên `Ngày khai giảng`, `Tổng số buổi` và tổ hợp Thứ của `Ca học cố định`, cho phép `Nhân viên Giáo vụ` chỉnh tay ngày kết thúc nếu trùng ngày nghỉ lễ. |
| **BR04** | Ràng buộc loại Phòng máy tính cho lớp Tin học *(Validation 1 Mở lớp)* | Khi mở lớp thuộc hệ **Tin học văn phòng (`TIN_HOC_VP`)**, phòng học được chọn bắt buộc phải có `loaiphong == 'PHONG_MAY'`. Nếu chọn `Phòng Lý thuyết (PHONG_LT)`, hệ thống chặn thao tác và báo lỗi yêu cầu chọn Phòng Máy tính. |
| **BR05** | Ràng buộc sức chứa tối đa của Phòng học *(Validation 2 Mở lớp)* | Khi mở lớp học mới, **Sĩ số tối đa (`siso_toida`)** của lớp bắt buộc nhỏ hơn hoặc bằng **Sức chứa tối đa (`succhua`)** của phòng học vật lý được chọn (`siso_toida <= succhua`, ví dụ tối đa `25` học viên/phòng). |
| **BR06** | Quy tắc chống trùng Phòng học cố định cùng Ca học *(Validation 3 Mở lớp)* | Trong khoảng thời gian từ `Ngày khai giảng` đến `Ngày kết thúc` có giao nhau, một `Phòng học cố định` không được phép xếp cho 02 lớp học đang hoạt động (`Đang tuyển sinh` hoặc `Đang học`) có cùng một `Ca học cố định`. |
| **BR07** | Quy tắc đúng Tổ chuyên môn & chống trùng lịch Giảng viên *(Validation 4 Mở lớp)* | Giảng viên được phân công dạy lớp phải thuộc đúng `Tổ chuyên môn` tương ứng với hệ đào tạo (`TIENG_ANH` dạy lớp Tiếng Anh; `TIN_HOC` dạy lớp Tin học), đồng thời không được dạy 02 lớp đang hoạt động (`Đang tuyển sinh` / `Đang học`) trong cùng một `Ca học cố định` có khoảng thời gian khóa học giao nhau. |
| **BR08** | Quy tắc hồ sơ Học viên, chỗ trống & điều chỉnh sĩ số *(Validation 1 Ghi danh)* | Hồ sơ `HOCVIEN` bắt buộc có `sodienthoai` (`NOT NULL`), giao diện cảnh báo nếu trùng SĐT để tránh tạo trùng hồ sơ. Nhân viên Giáo vụ chỉ được ghi danh học viên vào lớp `Đang tuyển sinh` khi còn chỗ trống (`siso_hientai < siso_toida`). Phiếu `GHIDANH` mới mặc định là `Đang học` (`siso_hientai + 1`); khi học viên chuyển `Bảo lưu` hoặc `Đã hủy` ghi danh, hệ thống tự động trừ `siso_hientai - 1`. |
| **BR09** | Quy tắc chống ghi danh trùng lặp trong cùng lớp *(Validation 2 Ghi danh)* | Một học viên (`mahv`) chỉ được phép có tối đa 01 phiếu ghi danh hiệu lực (`Đang học` hoặc `Hoàn thành`) trong danh sách chính thức của cùng một lớp học (`malop`). |
| **BR10** | Quy tắc chống trùng Ca học cố định của Học viên *(Validation 3 Ghi danh)* | Một học viên không được phép ghi danh vào lớp học mới nếu lớp mới có cùng `Ca học cố định` (`macahoc`) trong khoảng thời gian giao nhau với một lớp học khác đang hoạt động mà học viên đó đang theo học (`GHIDANH.trangthai = 'Đang học'`). |
| **BR11** | Quy tắc tiếp nhận & liên lạc lại Phiếu đăng ký tư vấn (`BM-01`) | Khách truy cập Web / Người quan tâm (chưa cần đăng nhập) nhập `Họ tên`, ít nhất 01 kênh liên hệ (`SĐT`, `Email`, hoặc `Facebook / Zalo` – ràng buộc `CHECK` mức CSDL), nhu cầu, khóa/giai đoạn hoặc lộ trình quan tâm và câu hỏi; phiếu mới (`DANGKY_TUVAN`) mang trạng thái mặc định `Chờ liên lạc`. Sau khi Nhân viên Giáo vụ chủ động liên hệ tư vấn qua kênh phù hợp (**Zalo / Facebook / SĐT / Email**), ghi nhận kết quả `ghichu_tuvan` và xác nhận trên hệ thống, phiếu chuyển sang `Đã liên lạc` kèm `manv_giaovu`, `kenh_lienlac`, `ngaylienlac`, và có thể chuyển đổi 1 chạm thành hồ sơ `HOCVIEN` (`mahv_chuyendoi`). |
| **BR12** | Quy tắc phân quyền truy cập Bài học, Tài liệu & Nộp bài tập | Chỉ Giảng viên được phân công phụ trách lớp mới được cập nhật `BAIHOC_LOP`, đăng tải `TAILIEU_BAIHOC`, giao `BAITAP` và ghi nhận xét sửa bài cho lớp đó; chỉ Học viên có phiếu ghi danh hiệu lực trong lớp mới được tải học liệu từng buổi và nộp bài tập của lớp. |
| **BR13** | Quy tắc nộp / nộp lại & tự động xác định trạng thái nộp bài (`BM-06`) | Bảng `BAINOP_HV` chỉ lưu các lượt học viên đã nộp bài: cho phép học viên nộp lại / ghi đè file bài làm mới khi giảng viên chưa chấm nhận xét (`nhanxet_gv IS NULL`); hệ thống đối chiếu `ngaynop` (thời điểm nộp sau cùng) với `hannop` để gắn nhãn **`Đúng hạn`** (`ngaynop <= hannop`) hoặc **`Trễ hạn`** (`ngaynop > hannop`). Đối với học viên `Đang học` trong lớp chưa có bản ghi nộp bài khi thời gian hiện tại đã vượt quá `hannop`, hệ thống tự động tính động (`GHIDANH LEFT JOIN BAINOP_HV`) và hiển thị trạng thái **`Quá hạn`** trên giao diện và báo cáo `BM-07`. |
| **BR14** | Quy tắc nhận xét sửa bài chi tiết của Giảng viên (`BM-06`) | Hệ thống đánh giá bài tập rèn luyện thông qua **Nhận xét / Sửa bài chi tiết bằng văn bản (`nhanxet_gv`)** của giảng viên (chỉ rõ câu sai, bẫy nghe – đọc hoặc lỗi thao tác Word/Excel/PowerPoint) mà không sử dụng thang điểm số định lượng; khi giảng viên đã lưu `nhanxet_gv`, học viên không được sửa đổi bài nộp đó. |
| **BR15** | Công thức tính các chỉ số trên 03 Báo cáo Thống kê (`BM-07`) | Hệ thống tự động tính toán chính xác các chỉ số thống kê:<br>- $\text{Số chỗ còn trống} = \text{siso\_toida} - \text{siso\_hientai}$<br>- $\text{Tỷ lệ lấp đầy lớp (\%)} = \frac{\text{siso\_hientai}}{\text{siso\_toida}} \times 100\%$<br>- $\text{Tỷ lệ hoàn thành nộp bài (\%)} = \frac{\text{Số HV nộp Đúng hạn} + \text{Số HV nộp Trễ hạn}}{\text{siso\_hientai}} \times 100\%$. |

*Bảng 2‑4: Quy tắc nghiệp vụ (`Business Rules` – Cập nhật theo Báo cáo Tuần 3)*

---

### 2.5 Bảng tổng hợp phần phân tích yêu cầu
Bảng 2‑5 tổng hợp ma trận ánh xạ giữa 24 Yêu cầu chức năng (`FR01` $\rightarrow$ `FR24`), 04 Tác nhân (`Actors`), 15 Quy tắc nghiệp vụ (`BR01` $\rightarrow$ `BR15`) và 07 Biểu mẫu thực tế (`BM-01` $\rightarrow$ `BM-07`):

| Mã FR | Tên yêu cầu chức năng | Actor thực hiện | Quy tắc nghiệp vụ (`BR`) & Biểu mẫu liên quan |
| :---: | :--- | :--- | :--- |
| **FR01** | Đăng nhập, đăng xuất và phân quyền theo 04 vai trò | Tất cả Actors | – |
| **FR02** | Quản lý tài khoản người dùng và phân quyền | Quản trị viên / Quản lý Trung tâm | – |
| **FR03** | Quản lý danh mục 02 Khóa học & Giai đoạn / Lộ trình (`KHOAHOC`, `GIAIDOAN_LOTRINH`) | Nhân viên Giáo vụ | `BR01` (`BM-02`) |
| **FR04** | Quản lý Khung Bài học chuẩn & Tài liệu gốc (`KHUNG_BAIHOC`, `TAILIEU_BAIHOC`) | Nhân viên Giáo vụ | `BR01`, `BR02` (`BM-02`) |
| **FR05** | Quản lý danh mục Phòng học cố định & Ca học cố định | Nhân viên Giáo vụ | `BR03`, `BR04`, `BR05` (`BM-03`) |
| **FR06** | Quản lý hồ sơ Giảng viên theo Tổ bộ môn (`GIANGVIEN`) | Nhân viên Giáo vụ | `BR07` (`BM-04`) |
| **FR07** | Để lại thông tin Đăng ký Tư vấn & Câu hỏi thắc mắc *(Khách Web)* | Học viên / Người quan tâm | `BR01`, `BR11` (`BM-01`) |
| **FR08** | Tra cứu nhanh lịch mở lớp cố định và số chỗ còn trống | Nhân viên Giáo vụ, Học viên / Người quan tâm | `BR03`, `BR08`, `BR15` (`BM-01`, `BM-03`) |
| **FR09** | Tiếp nhận phiếu chờ, ghi chú, cập nhật `Đã liên lạc` & Chuyển đổi HV | Nhân viên Giáo vụ | `BR11` (`BM-01`) |
| **FR10** | Mở lớp học mới gắn cố định Giai đoạn/Lộ trình – Phòng – Ca – Giảng viên | Nhân viên Giáo vụ | `BR03`, `BR04`, `BR05` (`BM-03`, `BM-04`) |
| **FR11** | Kiểm tra tự động 04 ràng buộc khi mở lớp (`Validation 1 -> 4`) | Nhân viên Giáo vụ | `BR04`, `BR05`, `BR06`, `BR07` (`BM-03`, `BM-04`) |
| **FR12** | Tự động tính Ngày kết thúc & Sao chép Bài học – Tài liệu `Buổi 1..N` | Nhân viên Giáo vụ | `BR02`, `BR03` (`BM-02`, `BM-03`) |
| **FR13** | Tiếp nhận hồ sơ Học viên và chọn lớp ghi danh | Nhân viên Giáo vụ | `BR01`, `BR08` (`BM-05`) |
| **FR14** | Kiểm tra tự động 03 ràng buộc khi ghi danh (`Validation 1 -> 3`) | Nhân viên Giáo vụ | `BR08`, `BR09`, `BR10` (`BM-05`) |
| **FR15** | Lập Phiếu Ghi danh (`BM-05`), Điều chỉnh Sĩ số & Bảo lưu / Hủy | Nhân viên Giáo vụ | `BR08`, `BR09`, `BR12` (`BM-05`) |
| **FR16** | Cập nhật Bài học và đăng tải đa file Tài liệu theo từng buổi (`TAILIEU_BAIHOC`) | Giảng viên | `BR02`, `BR12` (`BM-02`, `BM-06`) |
| **FR17** | Xem lịch học cố định, nội dung Bài học và tải các Tài liệu từng buổi | Học viên / Người quan tâm | `BR02`, `BR03`, `BR12` (`BM-02`, `BM-05`) |
| **FR18** | Tạo và giao Bài tập rèn luyện theo buổi học (`BAITAP`) | Giảng viên | `BR12`, `BR13` (`BM-06`) |
| **FR19** | Nộp / Nộp lại bài tập trực tuyến & Tự động phân loại hạn nộp (`BAINOP_HV`) | Học viên / Người quan tâm | `BR12`, `BR13` (`BM-06`) |
| **FR20** | Chấm bài tập và ghi Nhận xét sửa bài chi tiết (`nhanxet_gv`) | Giảng viên | `BR12`, `BR14` (`BM-06`) |
| **FR21** | Tra cứu trạng thái nộp bài và xem Nhận xét sửa bài cá nhân | Học viên / Người quan tâm | `BR13`, `BR14` (`BM-06`) |
| **FR22** | Thống kê Phiếu đăng ký Tư vấn theo trạng thái, chuyển đổi & khóa học | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm | `BR11`, `BR15` (`BM-01`, `BM-07`) |
| **FR23** | Thống kê Mở lớp, Sĩ số, Tỷ lệ lấp đầy & Sử dụng Phòng/Ca cố định | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm | `BR05`, `BR06`, `BR08`, `BR15` (`BM-03`, `BM-07`) |
| **FR24** | Thống kê Tình trạng Nộp bài tập rèn luyện theo Lớp học | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm | `BR13`, `BR15` (`BM-06`, `BM-07`) |

*Bảng 2‑5: Bảng tổng hợp phần phân tích yêu cầu (Cập nhật theo Báo cáo Tuần 3)*

---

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
   Hệ thống của **EngTech Learning** được thiết kế **tinh gọn, đúng trọng tâm nghiệp vụ**, hợp nhất liền mạch **Quản lý Giáo vụ lịch cố định** và **Hỗ trợ Học tập theo buổi (LMS)** phục vụ 04 Actors và 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`) như tổng hợp tại Bảng 3‑3:

| Tiêu chí nghiệp vụ cốt lõi (Theo Báo cáo Tuần 3) | Hệ thống 1 (EasyEdu) | Hệ thống 2 (Canvas LMS) | Hệ thống Đề xuất (Đồ án EngTech Learning) |
| :--- | :---: | :---: | :---: |
| **1. Đăng ký Tư vấn trên Web & Giáo vụ liên hệ qua Zalo/FB/SĐT/Email (`BM-01`)** *(Khách tìm hiểu 02 khóa: 02 giai đoạn TOEIC & lộ trình Tin học VP; quản lý `Chờ liên lạc` / `Đã liên lạc`)* | Có CRM nhưng cồng kềnh | Không có | **Có (Tinh gọn, lưu `ghichu_tuvan`, chuyển đổi 1 chạm thành Học viên)** |
| **2. Khung Bài học chuẩn & Đa file Tài liệu theo từng buổi `Buổi 1..N` (`BM-02`)** *(Tách `KHUNG_BAIHOC` – `BAIHOC_LOP` & hỗ trợ nhiều file `.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx` trong `TAILIEU_BAIHOC`)* | Không hỗ trợ chi tiết | Có (Modules) | **Có (Tự động sao chép khung Bài học & Tài liệu mẫu `1..N` khi mở lớp)** |
| **3. Mở lớp cố định & Kiểm tra tự động 04 ràng buộc (`BM-03`, `BM-04`)** *(Bắt buộc `PHONG_MAY` cho Tin học, Sức chứa `25`, Chống trùng Phòng & Giảng viên cùng Ca)* | Kiểm tra lịch cơ bản | Không có | **Có (Kiểm tra tự động chặt chẽ cả 04 Validation trước khi mở lớp)** |
| **4. Ghi danh xếp lớp & Kiểm tra tự động 03 ràng buộc (`BM-05`)** *(Kiểm tra còn chỗ trống, không trùng lặp & không trùng Ca học cố định của Học viên)* | Có kiểm tra sĩ số | Không có | **Có (Kiểm tra tự động cả 03 Validation & xuất Phiếu Ghi danh `BM-05`)** |
| **5. Giao – Nộp/Nộp lại Bài tập trực tuyến & Ghi nhận xét sửa bài chi tiết (`BM-06`)** *(Tự động gắn `Đúng hạn` / `Trễ hạn` / `Quá hạn`, cho phép nộp lại trước khi chấm & lưu `nhanxet_gv`)* | Rất hạn chế | Có (nặng về chấm điểm số) | **Có (Tập trung theo dõi tiến độ nộp bài & Nhận xét sửa bài chi tiết)** |
| **6. Bộ 03 Báo cáo Thống kê Đào tạo tự động (`BM-07`)** *(Thống kê Tư vấn + Tỷ lệ lấp đầy lớp & Phòng/Ca cố định + Tình hình nộp bài tập)* | Thiếu thống kê bài tập LMS | Thiếu thống kê tư vấn & phòng/ca | **Có (Tích hợp đầy đủ cả 03 báo cáo thống kê trên cùng một hệ thống)** |

*Bảng 3‑3: Bảng đối chiếu và định hướng kế thừa cho hệ thống đề xuất (Cập nhật theo Báo cáo Tuần 3)*

---

# Chương 4. GIẢI PHÁP ĐỀ XUẤT

### 4.1 Kiến trúc tổng thể
Kiến trúc tổng thể của **Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng** (cập nhật theo Báo cáo Tuần 3) được tổ chức theo mô hình phân tầng trên nền tảng Web, kết nối trực tiếp **04 nhóm đối tượng sử dụng** (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`) với **06 Module nghiệp vụ cốt lõi (`M1` $\rightarrow$ `M6`)** bao quát trọn vẹn **07 Chức năng xử lý quá trình dạy – học**, **03 Chức năng thống kê đào tạo** và **07 Biểu mẫu nghiệp vụ thực tế (`BM-01` $\rightarrow$ `BM-07`)** thông qua một Cơ sở dữ liệu quan hệ tập trung như thể hiện tại Hình 4‑1.

```mermaid
flowchart TB
    subgraph USERS["04 NHÓM ĐỐI TƯỢNG SỬ DỤNG TRỰC TIẾP (ACTORS)"]
        U1["1. Nhân viên Giáo vụ<br/>(Tư vấn liên lạc lại, Danh mục,<br/>Mở lớp, Ghi danh & Thống kê)"]
        U2["2. Giảng viên<br/>(Tổ Tiếng Anh & Tổ Tin học:<br/>Đăng bài học, Giao & Nhận xét bài tập)"]
        U3["3. Học viên / Người quan tâm<br/>(Để lại TT tư vấn, Xem lịch,<br/>Tải bài học, Nộp bài & Xem nhận xét)"]
        U4["4. Quản trị viên /<br/>Quản lý Trung tâm<br/>(Quản lý tài khoản & Xem thống kê)"]
    end

    subgraph MODULES["HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP (WEB APPLICATION)"]
        M1["Module M1 (Chức năng 2):<br/>Quản lý 02 Khóa, Giai đoạn/Lộ trình,<br/>Khung Bài học, Tài liệu gốc,<br/>Phòng, Ca & GV (BM-02..04)"]
        M2["Module M2 (Chức năng 1):<br/>Khách Đăng ký Tư vấn Web & Giáo vụ<br/>Liên lạc Zalo/FB/SĐT/Email (BM-01)"]
        M3["Module M3 (Chức năng 3):<br/>Mở Lớp học Cố định & Kiểm tra<br/>4 Ràng buộc Phòng/Ca/GV (BM-03, BM-04)"]
        M4["Module M4 (Chức năng 4):<br/>Quản lý Hồ sơ Học viên &<br/>Ghi danh Xếp lớp (BM-05)"]
        M5["Module M5 (Chức năng 5, 6, 7):<br/>Bài học & Đa file Tài liệu theo Buổi,<br/>Giao - Nộp/Nộp lại - Nhận xét BT (BM-06)"]
        M6["Module M6 (3 Chức năng Thống kê):<br/>Thống kê Phiếu Tư vấn, Tình hình<br/>Lớp học/Sĩ số & Bài tập (BM-07)"]
    end

    subgraph DATABASE["CƠ SỞ DỮ LIỆU TẬP TRUNG (RELATIONAL DATABASE)"]
        DB[("CSDL Quản lý Đào tạo & Hỗ trợ Học tập - 16 Bảng 1NF–3NF<br/>(KHOAHOC, GIAIDOAN_LOTRINH, KHUNG_BAIHOC, BAIHOC_LOP,<br/>TAILIEU_BAIHOC, PHONGHOC, CAHOC, NGUOIDUNG, GIANGVIEN,<br/>NHANVIEN_GIAOVU, HOCVIEN, LOPHOC, GHIDANH, DANGKY_TUVAN,<br/>BAITAP, BAINOP_HV)")]
    end

    U1 --> M1 & M2 & M3 & M4 & M6
    U2 --> M3 & M5
    U3 --> M2 & M4 & M5
    U4 --> M1 & M6

    M1 & M2 & M3 & M4 & M5 & M6 <--> DB
```
*Hình 4‑1. Kiến trúc tổng thể Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập (Cập nhật theo Báo cáo Tuần 3)*

Bảng 4‑1 tổng hợp danh mục 06 Module trong kiến trúc hệ thống, ánh xạ trực tiếp với 07 chức năng xử lý + 03 chức năng thống kê và 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`) của Báo cáo Tuần 3:

| Mã Module | Tên Module trong Kiến trúc Hệ thống | Chức năng tương ứng (Báo cáo Tuần 3) | Biểu mẫu nghiệp vụ | Đối tượng sử dụng (Actors) |
| :---: | :--- | :--- | :---: | :--- |
| **Module M1** | Quản lý Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học, Tài liệu gốc, Phòng học, Ca học & Giảng viên | **Chức năng 2** *(Thiết lập Danh mục)* & Quản trị tài khoản | `BM-02`, `BM-03`, `BM-04` | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm |
| **Module M2** | Khách Đăng ký Tư vấn Trực tuyến & Nhân viên Giáo vụ Liên lạc lại Tư vấn | **Chức năng 1** *(Để lại thông tin tư vấn – Giáo vụ liên lạc qua Zalo/FB/SĐT/Email & Chuyển đổi HV)* | `BM-01` | Học viên / Người quan tâm *(Khách Web)*, Nhân viên Giáo vụ |
| **Module M3** | Mở Lớp học mới với Phòng học cố định, Ca học cố định & Giảng viên cố định | **Chức năng 3** *(Mở lớp cố định & Kiểm tra 4 ràng buộc)* | `BM-03`, `BM-04` | Nhân viên Giáo vụ, Giảng viên, Học viên |
| **Module M4** | Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp chính thức | **Chức năng 4** *(Ghi danh xếp học viên vào lớp, Bảo lưu/Hủy & Kiểm tra 3 ràng buộc)* | `BM-05` | Nhân viên Giáo vụ, Học viên |
| **Module M5** | Quản lý Bài học, Đa file Tài liệu theo Buổi & Giao – Nộp/Nộp lại – Nhận xét Bài tập rèn luyện (LMS) | **Chức năng 5** *(Bài học & Tài liệu)*, **Chức năng 6** *(Giao & Nộp bài tập)*, **Chức năng 7** *(Nhận xét sửa bài)* | `BM-02`, `BM-06` | Giảng viên, Học viên |
| **Module M6** | Thống kê Tình hình Tư vấn, Lớp học – Sĩ số – Phòng học & Bài tập rèn luyện | **Mục I.3** *(03 Chức năng Thống kê đào tạo)* | `BM-07` | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm |

*Bảng 4‑1: Tổng hợp các Module trong kiến trúc hệ thống*

---

#### 4.1.1 Mô tả Module M1: Quản lý Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học, Tài liệu gốc, Phòng học cố định, Ca học cố định & Giảng viên *(Chức năng 2 – Biểu mẫu `BM-02`, `BM-03`, `BM-04`)*
* **Công dụng của module:** Thiết lập và quản lý tập trung toàn bộ dữ liệu danh mục chuẩn làm nền tảng để mở lớp và tổ chức dạy – học tại trung tâm, bao gồm:
  1. **Danh mục 02 Khóa học (`KHOAHOC`) & Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH` – `BM-02` Phần A):** Trung tâm chỉ quản lý đúng **02 khóa học** theo 02 hệ đào tạo:
     * *Khóa Tiếng Anh TOEIC 2 kỹ năng (Nghe – Đọc) (`KH-ENG`, hệ `TIENG_ANH_2KN`):* Bên trong khóa học chia thành **02 giai đoạn** gắn với 02 mốc điểm mục tiêu đầu ra: **Giai đoạn 1 – `TOEIC 450+`** (`GD-ENG-450`, 24 buổi) và **Giai đoạn 2 – `TOEIC 650+`** (`GD-ENG-650`, 30 buổi).
     * *Khóa Tin học văn phòng (`KH-THCB`, hệ `TIN_HOC_VP`):* Gồm 01 lộ trình chuẩn (`LT-THCB`, 18 buổi) đào tạo kỹ năng `Word – Excel – PowerPoint` kết hợp Lý thuyết và Thực hành trên phòng máy.
  2. **Khung Bài học chuẩn (`KHUNG_BAIHOC`) & Kho Tài liệu đính kèm (`TAILIEU_BAIHOC` – `BM-02` Phần B):** Quản lý danh sách các bài học chuẩn được sắp xếp theo thứ tự từ `Buổi 1` đến `Buổi N` của từng Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`) kèm kỹ năng trọng tâm; mỗi bài học có thể đính kèm một hoặc nhiều file học liệu gốc vào bảng `TAILIEU_BAIHOC` chuẩn 1NF.
  3. **Danh mục Phòng học cố định (`PHONGHOC` – `BM-03`):** Phân thành 02 loại phòng vật lý gồm `Phòng Lý thuyết (PHONG_LT)` dạy Tiếng Anh và `Phòng Thực hành máy tính (PHONG_MAY)` dạy Tin học văn phòng, kèm sức chứa tối đa.
  4. **Danh mục Ca học cố định (`CAHOC` – `BM-03`):** Quản lý các khung lịch học cố định hàng tuần (Tổ hợp `Thứ 2-4-6` hoặc `Thứ 3-5-7`, 3 buổi/tuần; kết hợp khung giờ `Ca Sáng 08:00–10:00`, `Ca Chiều 14:00–16:00`, `Ca Tối 18:00–20:00`).
  5. **Hồ sơ Giảng viên (`GIANGVIEN` – `BM-04`), Giáo vụ (`NHANVIEN_GIAOVU`) & Tài khoản người dùng (`NGUOIDUNG`):** Quản lý giảng viên theo 02 tổ bộ môn (`Tổ Tiếng Anh` và `Tổ Tin học văn phòng`), bằng cấp/chứng chỉ chuyên môn, hồ sơ giáo vụ và tài khoản phân quyền cho 04 vai trò (khóa ngoại `mand` đặt trong từng bảng hồ sơ chuyên biệt).
* **Dữ liệu vào (Input data):**
  * Thông tin Khóa học (`makhoahoc`, `tenkhoahoc`, `hedaotao`: `TIENG_ANH_2KN` / `TIN_HOC_VP`) và Giai đoạn / Lộ trình (`magiaidoan`, `tenlotrinh`, `loai_phanhe`: `GIAI_DOAN` / `LO_TRINH_CHUAN`, `thutu`, `mucdiem_muctieu`: `450+` / `650+`, `sobuoi`).
  * Danh sách Khung Bài học chuẩn (`makhung`, `magiaidoan`, `buoithu`: $1..N$, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`) và danh sách file học liệu đính kèm (`TAILIEU_BAIHOC`: `makhung`, `ten_file`, `loai_file`, `duongdan_file`).
  * Thông tin Phòng học cố định (`maphong`, `tenphong`, `loaiphong`: `PHONG_LT` / `PHONG_MAY`, `succhua`, `trangthai`).
  * Thông tin Ca học cố định (`macahoc`, `tencahoc`, `cacthu`: `2-4-6` / `3-5-7`, `khunggio`, `sobuoi_tuan`).
  * Hồ sơ Giảng viên (`magv`, `hoten`, `sodienthoai`, `email`, `chuyenmon`: `TIENG_ANH` / `TIN_HOC`, `bangcap`, `mand`, `trangthai`), Giáo vụ (`manv_giaovu`, `mand`) và thông tin Tài khoản phân quyền (`NGUOIDUNG`).
* **Dữ liệu ra (Output data):** Bảng Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học chuẩn & Kho Tài liệu gốc (`BM-02`), danh mục Phòng học cố định & Ca học cố định (`BM-03`), danh sách Hồ sơ Giảng viên theo tổ chuyên môn (`BM-04`) đã kiểm tra không trùng mã định danh, sẵn sàng phục vụ mở lớp.
* **User sử dụng module này:** Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm.

#### 4.1.2 Mô tả Module M2: Khách Đăng ký Tư vấn Trực tuyến & Nhân viên Giáo vụ Liên lạc lại Tư vấn *(Chức năng 1 – Biểu mẫu `BM-01`)*
* **Công dụng của module:** Quản lý hộp thư tiếp nhận thông tin đăng ký tư vấn khóa học dành riêng cho **khách truy cập Web / người quan tâm** (`DANGKY_TUVAN`). Khách truy cập Web nhập `Họ tên` và ít nhất 01 thông tin liên hệ (`Số điện thoại`, `Email`, hoặc `Facebook / Zalo` – ràng buộc `CHECK` tại CSDL), chọn khóa/giai đoạn hoặc lộ trình quan tâm và nhập câu hỏi; Nhân viên Giáo vụ tiếp nhận danh sách các phiếu có trạng thái `Chờ liên lạc`, chủ động liên hệ trực tiếp qua kênh phù hợp mà khách đã cung cấp (**Zalo**, **Facebook**, **Số điện thoại** hoặc **Email**) để tư vấn lộ trình (`KH-ENG` giai đoạn `TOEIC 450+` / `650+` hoặc `KH-THCB` Tin học văn phòng) và giới thiệu lịch mở lớp cố định; ghi nhận nội dung kết quả trao đổi (`ghichu_tuvan`), cập nhật trạng thái phiếu sang `Đã liên lạc` và hỗ trợ **chuyển đổi 1 chạm thành hồ sơ Học viên (`mahv_chuyendoi`)** khi khách đồng ý đăng ký học.
* **Dữ liệu vào (Input data):**
  * Khách truy cập Web / Người quan tâm nhập: `Họ tên`, ít nhất 1 kênh liên hệ (`Số điện thoại`, `Email`, `Facebook / Zalo`), `Nhu cầu tư vấn` (`Tìm hiểu khóa học`, `Tư vấn lộ trình TOEIC`, `Tư vấn Tin học VP`, `Hỏi lịch khai giảng`), `Khóa / Giai đoạn / Lộ trình quan tâm` (`KH-ENG: TOEIC 450+ / 650+`, `KH-THCB`) và `Nội dung câu hỏi / thắc mắc` (nếu có).
  * Nhân viên Giáo vụ cập nhật sau khi liên lạc: `Mã nhân viên giáo vụ phụ trách` (`manv_giaovu`), `Kênh đã liên lạc` (`kenh_lienlac`: `Zalo` / `Facebook` / `SĐT` / `Email`), `Thời điểm liên lạc` (`ngaylienlac`), `Ghi chú kết quả tư vấn` (`ghichu_tuvan`), trạng thái (`Đã liên lạc`) và mã `HOCVIEN` nếu chuyển đổi (`mahv_chuyendoi`).
* **Dữ liệu ra (Output data):** `Phiếu Đăng ký Tư vấn (BM-01)` có mã phiếu tự động (`TV-2026-xxx`), ngày giờ gửi, trạng thái xử lý (`Chờ liên lạc` / `Đã liên lạc`), ghi chú tư vấn và liên kết chuyển đổi sang hồ sơ Học viên.
* **User sử dụng module này:** Học viên / Người quan tâm *(Khách truy cập Web)* (gửi thông tin đăng ký tư vấn & câu hỏi), Nhân viên Giáo vụ (tiếp nhận, liên hệ lại tư vấn, ghi chú, cập nhật trạng thái & chuyển đổi học viên).

#### 4.1.3 Mô tả Module M3: Mở Lớp học mới với Phòng học cố định, Ca học cố định & Giảng viên cố định *(Chức năng 3 – Biểu mẫu `BM-03`, `BM-04`)*
* **Công dụng của module:** Hỗ trợ Nhân viên Giáo vụ mở lớp học mới (`LOPHOC`) gắn kết cố định: **01 Giai đoạn / Lộ trình (`magiaidoan` -> `GIAIDOAN_LOTRINH`, suy ra Khóa học) + 01 Phòng học cố định + 01 Ca học cố định + 01 Giảng viên phụ trách cố định** xuyên suốt khóa học với vòng đời 04 trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`). Hệ thống tự động tính `Ngày kết thúc` dựa vào `Ngày khai giảng`, `Tổng số buổi` của Giai đoạn / Lộ trình và các ngày Thứ của `Ca học cố định` (cho phép Giáo vụ chỉnh tay nếu trùng ngày nghỉ lễ); tự động sao chép từ `KHUNG_BAIHOC` sang `BAIHOC_LOP` ($N$ buổi học kèm ngày học dự kiến từ Buổi 1 đến Buổi $N$) cùng bản sao liên kết tài liệu gốc trong `TAILIEU_BAIHOC`; đồng thời thực hiện **04 bước kiểm tra ràng buộc tự động (Validation 1 $\rightarrow$ 4)**:
  1. *Validation 1 (Kiểm tra Loại phòng):* Nếu khóa học thuộc hệ Tin học văn phòng, phòng được chọn bắt buộc phải có `Loại phòng == 'PHONG_MAY'` (nếu chọn phòng lý thuyết sẽ chặn và báo lỗi *"Lớp Tin học văn phòng bắt buộc phải xếp vào Phòng Máy tính"*).
  2. *Validation 2 (Kiểm tra Sức chứa phòng):* Kiểm tra `Sĩ số tối đa <= Sức chứa tối đa` của Phòng học.
  3. *Validation 3 (Kiểm tra chống trùng Phòng học cố định):* Kiểm tra trong khoảng thời gian từ `Ngày khai giảng` đến `Ngày kết thúc`, tại `Phòng học` đó và `Ca học cố định` đó chưa có lớp học nào khác đang hoạt động (`Đang tuyển sinh` / `Đang học`).
  4. *Validation 4 (Kiểm tra Chuyên môn & chống trùng lịch Giảng viên):* Kiểm tra Giảng viên thuộc đúng `Tổ chuyên môn` của khóa học (`TIENG_ANH` dạy Tiếng Anh, `TIN_HOC` dạy Tin học) và chưa bị phân công dạy lớp nào khác đang hoạt động trong cùng `Ca học cố định` đó.
* **Dữ liệu vào (Input data):** `Mã lớp học` (`malop`), `Tên lớp học` (`tenlop`), chọn `Giai đoạn / Lộ trình` (`magiaidoan`), chọn `Ca học cố định` (`macahoc`), chọn `Phòng học cố định` (`maphong`), chọn `Giảng viên phụ trách` (`magv`), `Ngày khai giảng` (`ngaykhaigiang`), `Sĩ số tối đa` (`siso_toida`).
* **Dữ liệu ra (Output data):** `Bảng Phân bổ Phòng học cố định, Ca học cố định & Lịch Mở lớp (BM-03)` và `Bảng Phân công Giảng dạy cố định (BM-04)` với `Ngày kết thúc` được tính tự động, trạng thái khởi tạo `Đang tuyển sinh` (`Sĩ số hiện tại = 0`) và danh sách $N$ buổi học cố định của lớp kèm tài liệu mẫu.
* **User sử dụng module này:** Nhân viên Giáo vụ (mở lớp & phân công), Giảng viên và Học viên (xem lịch lớp học cố định).

#### 4.1.4 Mô tả Module M4: Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp chính thức *(Chức năng 4 – Biểu mẫu `BM-05`)*
* **Công dụng của module:** Hỗ trợ Nhân viên Giáo vụ quản lý hồ sơ cá nhân của Học viên (`HOCVIEN` – bắt buộc `sodienthoai`, giao diện cảnh báo nếu trùng SĐT để tránh tạo trùng hồ sơ; tạo mới trực tiếp hoặc chuyển đổi từ `DANGKY_TUVAN`, hệ thống tự động cấp kèm tài khoản đăng nhập `NGUOIDUNG` liên kết qua `HOCVIEN.mand` với vai trò `HOC_VIEN`) và thực hiện thủ tục ghi danh xếp học viên vào danh sách chính thức của Lớp học (`GHIDANH`). Trước khi lưu ghi danh, hệ thống tự động thực hiện **03 bước kiểm tra ràng buộc (Validation 1 $\rightarrow$ 3)**:
  1. *Validation 1 (Kiểm tra chỗ trống của lớp):* Kiểm tra `Sĩ số hiện tại < Sĩ số tối đa` (chỉ nhận ghi danh vào lớp đang `Đang tuyển sinh`; nếu lớp đã đủ sĩ số ví dụ `25/25` thì thông báo lớp đã đầy và chặn ghi danh).
  2. *Validation 2 (Kiểm tra ghi danh trùng lặp):* Kiểm tra học viên chưa có phiếu ghi danh hiệu lực (`Đang học` / `Hoàn thành`) trong danh sách chính thức của chính lớp học này.
  3. *Validation 3 (Kiểm tra chống trùng Ca học cố định của Học viên):* Kiểm tra tất cả các lớp học khác (`Đang tuyển sinh` / `Đang học`) mà học viên đang có phiếu `GHIDANH.trangthai = 'Đang học'`; nếu phát hiện trùng `Mã ca học cố định` (trùng Thứ và Giờ học) trong thời gian giao nhau thì chặn và báo lỗi *"Học viên bị trùng lịch Ca học cố định với lớp [Mã lớp]"*.
* **Dữ liệu vào (Input data):** Hồ sơ Học viên (`mahv` đã có hoặc tạo mới/chuyển đổi từ phiếu tư vấn: `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `diachi`), chọn `Mã lớp học đăng ký` (`malop` – tự động kế thừa Giai đoạn/Lộ trình & Khóa học tương ứng).
* **Dữ liệu ra (Output data):** `Phiếu Đăng ký Ghi danh Xếp lớp Học viên (BM-05)` có mã phiếu (`GD-2026-xxxx`, trạng thái mặc định `Đang học`), xác nhận `[x] Sĩ số hợp lệ` và `[x] Không trùng Ca học cố định`; `siso_hientai` của lớp tự động tăng `+1` (và tự động giảm `-1` nếu học viên chuyển `Bảo lưu` hoặc `Đã hủy` ghi danh), đồng thời học viên chính thức được cấp quyền truy cập không gian học tập của lớp.
* **User sử dụng module này:** Nhân viên Giáo vụ (thực hiện ghi danh xếp lớp, cập nhật bảo lưu/hủy), Học viên (xem phiếu ghi danh và thời khóa biểu cố định của lớp).

#### 4.1.5 Mô tả Module M5: Quản lý Bài học, Đa file Tài liệu theo Buổi & Giao – Nộp/Nộp lại – Nhận xét Bài tập rèn luyện *(Chức năng 5, 6, 7 – Biểu mẫu `BM-02`, `BM-06`)*
* **Công dụng của module:** Cung cấp không gian hỗ trợ dạy và học trực tuyến theo từng lớp học chính thức, thực hiện 03 chức năng nối tiếp nhau:
  1. *Quản lý Bài học & Đăng tải Đa file Tài liệu học tập theo từng buổi (Chức năng 5):* Giảng viên chọn lớp phụ trách và buổi học thứ (`1..N` trong `BAIHOC_LOP`), cập nhật tiêu đề/nội dung bài học (kèm ngày học cụ thể) và tải lên một hoặc nhiều file học liệu vào bảng `TAILIEU_BAIHOC` (gắn với `mabaihoc`, hỗ trợ cùng lúc `.mp3` Listening + `.pdf` Reading, hoặc `.pptx` slide + `.xlsx` mẫu thực hành Tin học); Học viên thuộc lớp đăng nhập xem bài học từng buổi và tải toàn bộ tài liệu về máy.
  2. *Giao bài tập rèn luyện & Học viên nộp/nộp lại bài trực tuyến (Chức năng 6):* Sau buổi học, Giảng viên tạo bài tập rèn luyện (`BAITAP` gắn trực tiếp với `BAIHOC_LOP` qua `mabaihoc`) kèm file đề bài và `Hạn chót nộp bài (Deadline)`. Học viên tải đề bài về làm, sau đó tải `File bài làm` lên hệ thống (`BAINOP_HV`). Học viên được phép nộp lại / ghi đè file bài làm mới khi giảng viên chưa ghi nhận xét (`nhanxet_gv IS NULL`); hệ thống tự động ghi nhận `ngaynop` (thời điểm nộp sau cùng) và đối chiếu với `hannop` để lưu trạng thái `Đúng hạn` hoặc `Trễ hạn`; đối với học viên đang học trong lớp chưa nộp bài khi đã qua hạn, hệ thống tự động tính động trạng thái `Quá hạn` (`GHIDANH LEFT JOIN BAINOP_HV`).
  3. *Giảng viên chấm bài tập & Ghi nhận xét sửa bài chi tiết (Chức năng 7):* Giảng viên mở danh sách bài nộp của lớp, tải file bài làm của từng học viên về kiểm tra và nhập **Nhận xét / Sửa bài chi tiết (`nhanxet_gv`)** chỉ rõ những câu sai, bẫy từ đồng âm hoặc lỗi công thức cần khắc phục (khóa thao tác nộp lại file sau khi đã chấm). Học viên xem trực tiếp lời nhận xét sửa bài của giảng viên trên hệ thống.
* **Dữ liệu vào (Input data):**
  * Bài học & Tài liệu: `Mã lớp`, `Buổi học thứ (1..N)`, `Ngày học`, `Tên bài học`, `Tóm tắt nội dung`, danh sách `File học liệu đính kèm` trong `TAILIEU_BAIHOC` (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`).
  * Giao bài tập (`BM-06` Phần A): `Mã bài tập`, `Mã buổi học của lớp` (`mabaihoc`), `Tên bài tập`, `Nội dung yêu cầu`, `File đề bài đính kèm`, `Hạn nộp bài (Deadline)`.
  * Nộp bài & Nhận xét sửa bài (`BM-06` Phần B): `File bài làm của học viên`, `Ghi chú bài nộp`; `Nhận xét / Sửa bài chi tiết của Giảng viên (nhanxet_gv)`.
* **Dữ liệu ra (Output data):** Kho bài học và đa file tài liệu sắp xếp theo từng buổi học (`BM-02` Phần B); `Phiếu Giao Bài tập Rèn luyện & Nhận xét Bài nộp (BM-06)` thống kê rõ trạng thái nộp (`Đúng hạn` / `Trễ hạn` / `Quá hạn`) và lời nhận xét sửa bài chi tiết cho từng học viên.
* **User sử dụng module này:** Giảng viên, Học viên.

#### 4.1.6 Mô tả Module M6: Thống kê Tình hình Tư vấn, Lớp học – Sĩ số – Phòng học & Bài tập rèn luyện *(Mục I.3: 03 Chức năng Thống kê – Biểu mẫu `BM-07`)*
* **Công dụng của module:** Truy vấn gom nhóm (`GROUP BY`) và tính toán tự động (`COUNT`, tỷ lệ `%`) trực tiếp trên CSDL theo các bộ lọc linh hoạt (`Từ ngày – Đến ngày`, `Hệ đào tạo`, `Khóa học`, `Giai đoạn / Lộ trình`, `Lớp học`, `Buổi học`) để cung cấp **03 báo cáo thống kê đào tạo chính**:
  1. *Thống kê 1 – Thống kê Phiếu đăng ký Tư vấn:* Đếm tổng số phiếu đăng ký gửi đến, số phiếu `Đã liên lạc`, số phiếu `Chờ liên lạc`, tỷ lệ chuyển đổi sang Học viên và bảng phân bố nhu cầu theo khóa/giai đoạn/lộ trình (`KH-ENG: TOEIC 450+ / 650+`, `KH-THCB`).
  2. *Thống kê 2 – Thống kê Tình hình Mở lớp, Sĩ số & Sử dụng Phòng / Ca cố định (`BM-07` Phần A):* Thống kê số lượng lớp theo trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`), tính `Số chỗ còn trống = Sĩ số tối đa - Sĩ số hiện tại`, tính `Tỷ lệ lấp đầy lớp (%) = (Sĩ số hiện tại / Sĩ số tối đa) * 100%`, và bảng trạng thái sử dụng Phòng học cố định theo từng Ca học cố định (phòng nào – ca nào đang có lớp, phòng nào – ca nào đang trống).
  3. *Thống kê 3 – Thống kê Bài tập rèn luyện theo Lớp học (`BM-07` Phần B):* Đếm số bài tập đã giao trong lớp (`BAITAP` gắn `BAIHOC_LOP`), thống kê danh sách học viên `Đang học` đã nộp (`Đúng hạn` / `Trễ hạn`) và chưa nộp (`Quá hạn` tính động), tính `Tỷ lệ % hoàn thành nộp bài của lớp`.
* **Dữ liệu vào (Input data):** Bộ lọc thời gian (`Từ ngày – Đến ngày`), bộ lọc `Hệ đào tạo`, `Khóa học`, `Giai đoạn / Lộ trình`, `Trạng thái lớp`, `Lớp học`, `Buổi học` cùng dữ liệu tự động từ các bảng `DANGKY_TUVAN`, `KHOAHOC`, `GIAIDOAN_LOTRINH`, `LOPHOC`, `PHONGHOC`, `CAHOC`, `GHIDANH`, `BAIHOC_LOP`, `BAITAP`, `BAINOP_HV`.
* **Dữ liệu ra (Output data):** `Bảng Thống kê Tình hình Lớp học & Bài tập (BM-07)` và Dashboard thống kê trực quan phục vụ Nhân viên Giáo vụ và Quản lý Trung tâm.
* **User sử dụng module này:** Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm.

---

### 4.2 Giải pháp công nghệ

#### 1. Mô hình triển khai dự kiến
Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng được phát triển dưới dạng **Ứng dụng Web (Web Application)** theo mô hình **Client – Server**. Cả 04 nhóm đối tượng sử dụng (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`) truy cập trực tiếp qua trình duyệt Web trên máy tính hoặc điện thoại. Khách truy cập Web có thể điền form đăng ký tư vấn (`Họ tên` kèm ít nhất 01 kênh `SĐT`, `Email`, `Facebook / Zalo`) ngay trên trang chủ mà không cần đăng nhập; sau khi Giáo vụ liên hệ tư vấn qua kênh phù hợp (Zalo, Facebook, SĐT hoặc Email) và ghi danh xếp lớp, học viên đăng nhập để xem lịch học cố định, tải bài học/tài liệu từng buổi, nộp/nộp lại bài tập và xem nhận xét sửa bài của giảng viên.

#### 2. Công nghệ phát triển dự kiến
Các công nghệ được lựa chọn để xây dựng hệ thống Web được trình bày trong Bảng 4‑2:

| Thành phần | Công nghệ sử dụng | Mục đích áp dụng trong hệ thống |
| :--- | :--- | :--- |
| **Front-end (Giao diện)** | React / Next.js (TypeScript), Tailwind CSS, Lucide Icons | Xây dựng giao diện Web trực quan cho 04 vai trò người dùng, hiển thị các màn hình chức năng và biểu mẫu chuẩn khớp 100% với 07 biểu mẫu thực tế (`BM-01` $\rightarrow$ `BM-07`). |
| **Back-end / Business Logic** | TypeScript / Node.js Services | Xử lý tập trung 07 chức năng nghiệp vụ và 03 chức năng thống kê: kiểm tra 4 ràng buộc khi Mở lớp cố định, kiểm tra 3 ràng buộc khi Ghi danh xếp lớp, tự động đối chiếu hạn nộp bài tập (`Đúng hạn` / `Trễ hạn`, tính động `Quá hạn`) và tính toán các chỉ số thống kê. |
| **Cơ sở dữ liệu (CSDL)** | Hệ quản trị CSDL Quan hệ (Relational Database / Persistent Store) | Lưu trữ có cấu trúc **16 bảng dữ liệu cốt lõi chuẩn 1NF–3NF** (`KHOAHOC`, `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`, `PHONGHOC`, `CAHOC`, `NGUOIDUNG`, `GIANGVIEN`, `NHANVIEN_GIAOVU`, `HOCVIEN`, `LOPHOC`, `GHIDANH`, `DANGKY_TUVAN`, `BAITAP`, `BAINOP_HV`) xoay quanh thực thể trung tâm `LOPHOC`. |
| **Quản lý Tập tin (Files)** | Kho lưu trữ Học liệu (`TAILIEU_BAIHOC`) & Bài nộp số | Hỗ trợ đính kèm nhiều file trên mỗi buổi học và tải về file nghe `Listening (.mp3)`, đề đọc/slide `Reading (.pdf)`, file hướng dẫn và bài làm thực hành `Word (.docx)`, `Excel (.xlsx)`, `PowerPoint (.pptx)`. |

*Bảng 4‑2: Giải pháp công nghệ*

#### 3. Kiến trúc công nghệ dự kiến
Sơ đồ kiến trúc công nghệ theo mô hình Client – Server của hệ thống được thể hiện tại Hình 4‑2:

```mermaid
flowchart LR
    A["Người dùng<br/>(4 Nhóm đối tượng Actor)"] --> B["Trình duyệt Web<br/>(Desktop / Laptop / Mobile)"]
    B --> C["Tầng Giao diện (Front-end UI)<br/>(React / TypeScript / Tailwind CSS)"]
    C <-->|"Gọi xử lý 7 Chức năng<br/>& 3 Thống kê"| D["Tầng Xử lý Nghiệp vụ (Business Logic)<br/>(Kiểm tra ràng buộc Mở lớp, Ghi danh,<br/>Bài học, Nộp bài & Thống kê)"]
    D <-->|"Truy vấn & Lưu trữ<br/>(PK / FK xoay quanh LOPHOC)"| E[("Cơ sở dữ liệu Quan hệ<br/>(16 Bảng dữ liệu chuẩn 1NF–3NF)")]
    D <-->|"Đính kèm & Tải file"| F["Kho Học liệu & Bài nộp<br/>(Audio .mp3, Slide/Đề .pdf,<br/>File Word / Excel / PPT)"]
```
*Hình 4‑2. Kiến trúc công nghệ dự kiến theo mô hình Client - Server*

#### 4. Môi trường và công cụ hỗ trợ
* **Công cụ mô hình hóa & thiết kế:** Mermaid.js, Draw.io dùng để vẽ Sơ đồ kiến trúc, Sơ đồ phân rã chức năng (BFD), Sơ đồ Use-case, Sơ đồ ERD, Mô hình quan hệ và Sơ đồ tuần tự (Sequence Diagram).
* **Công cụ lập trình & kiểm thử:** Visual Studio Code, Node.js, trình duyệt Google Chrome / Microsoft Edge để xây dựng và chạy thực nghiệm ứng dụng Web.

---

### 4.3 Sơ đồ chức năng
Sơ đồ phân rã chức năng hình cây (Business Function Diagram – BFD) của hệ thống được tổ chức thành **06 nhánh chức năng lớn** (bao quát đầy đủ 07 Chức năng xử lý quá trình dạy – học và 03 Chức năng thống kê trong Báo cáo Tuần 3) như thể hiện tại Hình 4‑3:

```mermaid
flowchart TD
    ROOT["HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP<br/>TRUNG TÂM NGOẠI NGỮ & TIN HỌC VĂN PHÒNG"]

    ROOT --> F1["1. Quản lý Danh mục 02 Khóa,<br/>Giai đoạn/LT, Bài học, Phòng, Ca & GV<br/>(Chức năng 2 - BM-02, BM-03, BM-04)"]
    ROOT --> F2["2. Khách Đăng ký Tư vấn & Giáo vụ<br/>Liên lạc Zalo/FB/SĐT/Email<br/>(Chức năng 1 - BM-01)"]
    ROOT --> F3["3. Mở Lớp học với Phòng cố định,<br/>Ca cố định & Giảng viên cố định<br/>(Chức năng 3 - BM-03, BM-04)"]
    ROOT --> F4["4. Quản lý Hồ sơ Học viên &<br/>Ghi danh Xếp lớp chính thức<br/>(Chức năng 4 - BM-05)"]
    ROOT --> F5["5. Quản lý Bài học, Đa file Tài liệu &<br/>Giao - Nộp/Nộp lại - Nhận xét BT<br/>(Chức năng 5, 6, 7 - BM-02, BM-06)"]
    ROOT --> F6["6. Thống kê Tư vấn, Lớp học,<br/>Sĩ số & Bài tập rèn luyện<br/>(Mục I.3 - BM-07)"]

    F1 --> F1_1["1.1 Đăng nhập & Quản lý Tài khoản 4 vai trò"]
    F1 --> F1_2["1.2 Quản lý 02 Khóa học (TOEIC 2KN:<br/>450+, 650+ & Lộ trình Tin học VP)"]
    F1 --> F1_3["1.3 Quản lý Khung Bài học chuẩn<br/>& Tài liệu gốc nhiều file (1..N)"]
    F1 --> F1_4["1.4 Quản lý Phòng học cố định<br/>(Phòng Lý thuyết & Phòng Máy tính)"]
    F1 --> F1_5["1.5 Quản lý Ca học cố định<br/>(Thứ 2-4-6 / 3-5-7 & Khung giờ)"]
    F1 --> F1_6["1.6 Quản lý Hồ sơ Giảng viên<br/>theo Tổ Tiếng Anh & Tổ Tin học"]

    F2 --> F2_1["2.1 Khách vào Web nhập TT Đăng ký<br/>tư vấn (Email, FB/Zalo, SĐT) & Câu hỏi"]
    F2 --> F2_2["2.2 Nhân viên Giáo vụ tiếp nhận danh sách<br/>Phiếu trạng thái Chờ liên lạc"]
    F2 --> F2_3["2.3 Liên hệ Zalo/FB/SĐT/Email, ghi chú,<br/>Đã liên lạc & Chuyển đổi Học viên"]

    F3 --> F3_1["3.1 Mở lớp gắn cố định Giai đoạn/Lộ trình -<br/>Phòng học - Ca học - Giảng viên"]
    F3 --> F3_2["3.2 Kiểm tra 4 ràng buộc: Loại Phòng máy,<br/>Sức chứa, Chống trùng Phòng & Giảng viên"]
    F3 --> F3_3["3.3 Tự động tính Ngày kết thúc &<br/>Sao chép Bài học - Tài liệu Buổi 1..N"]

    F4 --> F4_1["4.1 Tiếp nhận & Quản lý Hồ sơ<br/>cá nhân Học viên (cảnh báo trùng SĐT)"]
    F4 --> F4_2["4.2 Kiểm tra 3 ràng buộc: Còn chỗ trống,<br/>Không trùng lặp & Không trùng Ca học"]
    F4 --> F4_3["4.3 Lập Phiếu Ghi danh (BM-05), Tăng sĩ số<br/>& Giảm sĩ số khi Bảo lưu / Hủy"]

    F5 --> F5_1["5.1 Cập nhật Bài học & Đăng tải<br/>đa file Tài liệu theo từng Buổi (CN5)"]
    F5 --> F5_2["5.2 Học viên xem Bài học &<br/>Tải các file tài liệu theo buổi (CN5)"]
    F5 --> F5_3["5.3 Giảng viên giao Bài tập rèn luyện<br/>theo buổi kèm Hạn nộp (CN6)"]
    F5 --> F5_4["5.4 Học viên nộp / nộp lại File bài làm<br/>(Đúng hạn / Trễ hạn, Quá hạn động) (CN6)"]
    F5 --> F5_5["5.5 Giảng viên chấm bài & Ghi nhận xét<br/>sửa bài chi tiết cho Học viên (CN7)"]

    F6 --> F6_1["6.1 Thống kê Phiếu đăng ký Tư vấn<br/>(Đã liên lạc / Chờ liên lạc / Chuyển đổi)"]
    F6 --> F6_2["6.2 Thống kê Tình hình Mở lớp, Sĩ số,<br/>Tỷ lệ lấp đầy & Sử dụng Phòng/Ca"]
    F6 --> F6_3["6.3 Thống kê Tình trạng Nộp bài tập<br/>rèn luyện theo Lớp học & Buổi học"]
```
*Hình 4‑3. Sơ đồ phân rã chức năng (BFD) của hệ thống (Cập nhật theo Báo cáo Tuần 3)*

---

### 4.4 Sơ đồ use-case tổng quát
Sơ đồ Use-case tổng quát mô tả sự tương tác giữa **04 tác nhân (Actors)** với các Use-case chính của hệ thống (tương ứng với 07 chức năng xử lý và 03 chức năng thống kê trong Báo cáo Tuần 3) được thể hiện tại Hình 4‑4:

```mermaid
flowchart LR
    HV(["Actor: Học viên /<br/>Người quan tâm"])
    GVU(["Actor: Nhân viên Giáo vụ"])
    GV(["Actor: Giảng viên"])
    QTV(["Actor: Quản trị viên /<br/>Quản lý Trung tâm"])

    subgraph SYS["HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP"]
        UC01(("UC01: Đăng nhập &<br/>Quản lý Tài khoản"))
        UC02(("UC02: Khách gửi TT Đăng ký<br/>Tư vấn & Câu hỏi Web (CN1 - BM-01)"))
        UC03(("UC03: Tiếp nhận, Liên hệ Tư vấn<br/>Zalo/FB/SĐT/Email & Chuyển HV (CN1)"))
        UC04(("UC04: Thiết lập 02 Khóa, Giai đoạn/LT,<br/>Khung Bài học, Tài liệu, Phòng, Ca, GV (CN2)"))
        UC05(("UC05: Mở Lớp học cố định & Kiểm tra<br/>4 ràng buộc Phòng/Ca/GV (CN3 - BM-03,04)"))
        UC06(("UC06: Ghi danh Xếp lớp, Bảo lưu/Hủy<br/>& Kiểm tra 3 ràng buộc (CN4 - BM-05)"))
        UC07(("UC07: Quản lý Bài học & Đăng tải<br/>Đa file Tài liệu theo Buổi (CN5 - BM-02)"))
        UC08(("UC08: Giao Bài tập & Nộp/Nộp lại<br/>bài trực tuyến theo buổi (CN6 - BM-06)"))
        UC09(("UC09: Chấm bài tập & Ghi nhận xét<br/>sửa bài chi tiết (CN7 - BM-06)"))
        UC10(("UC10: Thống kê Tư vấn, Lớp học/Sĩ số<br/>& Bài tập rèn luyện (BM-07)"))
    end

    HV --- UC01 & UC02 & UC07 & UC08 & UC09
    GVU --- UC01 & UC03 & UC04 & UC05 & UC06 & UC10
    GV --- UC01 & UC05 & UC07 & UC08 & UC09
    QTV --- UC01 & UC10
```
*Hình 4‑4. Sơ đồ Use-case tổng quát của hệ thống (Cập nhật theo Báo cáo Tuần 3)*

**Thuyết minh kịch bản hoạt động tổng quát của hệ thống (theo 07 Chức năng & Thống kê của Báo cáo Tuần 3):**
1. **Tiếp nhận đăng ký tư vấn & Liên hệ tư vấn trực tiếp (`UC02`, `UC03` – Chức năng 1 – `BM-01`):** Khách truy cập trang Web (chưa cần đăng nhập) nhập thông tin liên hệ (`Họ tên` kèm ít nhất 01 kênh `SĐT`, `Email`, hoặc `Facebook / Zalo`), chọn khóa/giai đoạn hoặc lộ trình quan tâm (`KH-ENG: TOEIC 450+ / 650+` hoặc `KH-THCB` Tin học văn phòng) và gửi câu hỏi thắc mắc. Hệ thống tạo phiếu `DANGKY_TUVAN` trạng thái `Chờ liên lạc`. **Nhân viên Giáo vụ** mở danh sách phiếu chờ, chủ động liên hệ trực tiếp qua kênh phù hợp (Zalo, Facebook, SĐT hoặc Email), ghi nhận `ghichu_tuvan`, cập nhật trạng thái phiếu sang `Đã liên lạc` và có thể chuyển đổi 1 chạm sang hồ sơ Học viên (`mahv_chuyendoi`) khi khách đồng ý học.
2. **Thiết lập danh mục đào tạo chuẩn (`UC04` – Chức năng 2 – `BM-02`, `BM-03`, `BM-04`):** **Nhân viên Giáo vụ** khai báo đúng **02 Khóa học (`KHOAHOC`)** và **Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`)**: `KH-ENG` chia 02 giai đoạn `GD-ENG-450` 24 buổi & `GD-ENG-650` 30 buổi; `KH-THCB` gồm 01 lộ trình chuẩn `LT-THCB` 18 buổi; thiết lập Khung Bài học chuẩn `KHUNG_BAIHOC` từ Buổi 1 đến Buổi $N$ kèm nhiều file tài liệu gốc (`TAILIEU_BAIHOC`), danh mục Phòng học cố định (`PHONG_LT`, `PHONG_MAY` kèm sức chứa), danh mục Ca học cố định (`Thứ 2-4-6`, `Thứ 3-5-7` theo Sáng/Chiều/Tối) và hồ sơ Giảng viên theo tổ chuyên môn (`TIENG_ANH`, `TIN_HOC`).
3. **Mở lớp học cố định & Kiểm tra 4 ràng buộc (`UC05` – Chức năng 3 – `BM-03`, `BM-04`):** **Nhân viên Giáo vụ** mở lớp học mới gắn cố định với 01 Giai đoạn / Lộ trình (`magiaidoan`), 01 Phòng học, 01 Ca học và 01 Giảng viên với 04 trạng thái vòng đời lớp (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`). Hệ thống tự động tính `Ngày kết thúc` theo tổng số buổi (cho phép chỉnh tay nếu có ngày nghỉ lễ), kiểm tra 04 ràng buộc (Lớp Tin học phải vào `PHONG_MAY`, `Sĩ số tối đa <= Sức chứa phòng`, Không trùng Phòng cố định cùng Ca, Đúng chuyên môn & Không trùng lịch Giảng viên cùng Ca) và sao chép danh sách Bài học chuẩn `KHUNG_BAIHOC` $\rightarrow$ `BAIHOC_LOP` cùng tài liệu gốc `TAILIEU_BAIHOC` Buổi $1..N$ cho lớp.
4. **Ghi danh xếp học viên vào lớp chính thức (`UC06` – Chức năng 4 – `BM-05`):** Khi học viên đăng ký học, **Nhân viên Giáo vụ** chọn/tạo hồ sơ Học viên (`sodienthoai` bắt buộc, cảnh báo nếu trùng SĐT; tự động cấp tài khoản `NGUOIDUNG` liên kết qua `HOCVIEN.mand`) và Lớp học đang tuyển sinh. Hệ thống kiểm tra 03 ràng buộc (Lớp còn chỗ trống `siso_hientai < siso_toida`, Học viên chưa có ghi danh hiệu lực trong lớp này, Học viên không bị trùng `Ca học cố định` với lớp khác đang học), lập `Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)` và tăng `siso_hientai + 1` (tự động giảm `-1` nếu chuyển `Bảo lưu` hoặc `Đã hủy`).
5. **Quản lý bài học, giao – nộp/nộp lại bài tập và nhận xét sửa bài (`UC07`, `UC08`, `UC09` – Chức năng 5, 6, 7 – `BM-06`):** Trong quá trình dạy học theo lịch cố định, **Giảng viên** cập nhật bài học từng buổi (`BAIHOC_LOP`) và đăng tải một hoặc nhiều file tài liệu (`TAILIEU_BAIHOC`: `.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) để **Học viên** tải về ôn tập (`UC07`). Sau buổi học, **Giảng viên** giao bài tập rèn luyện (`BAITAP` gắn `mabaihoc`) kèm hạn nộp; **Học viên** nộp/nộp lại file bài làm trực tuyến khi giảng viên chưa chấm (`nhanxet_gv IS NULL`), hệ thống tự động gắn `Đúng hạn` hoặc `Trễ hạn` (còn `Quá hạn` được tính động cho học viên đang học chưa nộp khi qua hạn) (`UC08`). **Giảng viên** tải bài nộp về kiểm tra và ghi **Nhận xét sửa bài chi tiết** để học viên xem trực tiếp trên Web (`UC09`).
6. **Thống kê báo cáo đào tạo (`UC10` – Mục I.3 – `BM-07`):** Hệ thống tự động tổng hợp 03 bảng thống kê (Thống kê Phiếu đăng ký tư vấn & tỷ lệ chuyển đổi; Thống kê tình hình mở lớp, sĩ số, tỷ lệ lấp đầy & sử dụng phòng/ca cố định; Thống kê tình trạng nộp bài tập rèn luyện theo lớp) phục vụ **Nhân viên Giáo vụ** và **Quản lý Trung tâm**.

---

# Chương 5. THÀNH PHẦN DỮ LIỆU

Chương 5 trình bày đầy đủ quá trình phân tích và thiết kế Cơ sở dữ liệu (CSDL) cho **Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng** qua 3 mức: **Mô hình Thực thể – Kết hợp (ERD – Mức Quan niệm)**, **Mô hình Dữ liệu Quan hệ (Mức Logic)** và **Mô hình CSDL Vật lý (Mức Vật lý)**. Thiết kế đảm bảo chuẩn hóa **1NF – 3NF chặt chẽ**, toàn bộ quan hệ sử dụng **Khóa ngoại (`FOREIGN KEY`) hợp lệ**, loại bỏ triệt để phụ thuộc bắc cầu và ánh xạ 1-1 với 07 biểu mẫu nghiệp vụ thực tế (`BM-01` $\rightarrow$ `BM-07`).

---

### 5.1 Mô hình thực thể kết hợp (ERD – Mức Quan niệm)

#### 5.1.1 Xác định các tập thực thể và thuộc tính
Qua chuẩn hóa nghiệp vụ và 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`), CSDL gồm **16 tập thực thể** cốt lõi xoay quanh thực thể trung tâm `LOPHOC`:

1. **`KHOAHOC` *(Khóa học – `BM-02` Phần A)*:** Lưu đúng **02 khóa học** của trung tâm gồm `KH-ENG` (*Tiếng Anh TOEIC – 2 kỹ năng Nghe & Đọc*) và `KH-THCB` (*Tin học Văn phòng Chuẩn Word – Excel – PowerPoint*). Thuộc tính: `makhoahoc` *(PK)*, `tenkhoahoc`, `hedaotao` (`TIENG_ANH_2KN` / `TIN_HOC_VP`), `mota`, `trangthai`.
2. **`GIAIDOAN_LOTRINH` *(Giai đoạn / Lộ trình Khóa học – `BM-02` Phần A)*:** Phân tách lộ trình học cụ thể trong từng khóa học: Khóa `KH-ENG` chia thành **02 giai đoạn** theo 02 mốc điểm mục tiêu (`GD-ENG-450` – Giai đoạn 1 TOEIC `450+` 24 buổi; `GD-ENG-650` – Giai đoạn 2 TOEIC `650+` 30 buổi); Khóa `KH-THCB` gồm **01 lộ trình trọn khóa** (`LT-THCB` – Lộ trình chuẩn Word – Excel – PowerPoint 18 buổi). Thuộc tính: `magiaidoan` *(PK)*, `tengiaidoan`, `thutu`, `mucdiem_muctieu`, `sobuoi`, `mota`, `trangthai`.
3. **`KHUNG_BAIHOC` *(Khung Bài học chuẩn – `BM-02` Phần B)*:** Lưu danh sách bài học chuẩn cố định theo từng giai đoạn/lộ trình từ `Buổi 1` đến `Buổi N`. Thuộc tính: `makhung` *(PK)*, `buoithu`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`.
4. **`BAIHOC_LOP` *(Bài học theo buổi của Lớp – `BM-02` Phần B)*:** Khi mở lớp mới (`LOPHOC`), hệ thống tự động sao chép khung từ `KHUNG_BAIHOC` sang `BAIHOC_LOP` kèm `ngayhoc` cụ thể để giảng viên cập nhật tiến độ và bài tập của lớp. Thuộc tính: `mabaihoc` *(PK)*, `buoithu`, `ngayhoc`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`, `ngaycapnhat`.
5. **`TAILIEU_BAIHOC` *(Tài liệu học tập theo Buổi học – `BM-02` Phần B)*:** Cho phép **01 buổi học đính kèm nhiều tập tin** khác định dạng (VD: vừa file nghe `.mp3` vừa file đề `.pdf`, hoặc vừa slide `.pptx` vừa file thực hành `.xlsx`). Mỗi tài liệu gắn với 01 dòng của `KHUNG_BAIHOC` *(tài liệu mẫu)* hoặc `BAIHOC_LOP` *(tài liệu lớp thực tế)*. Thuộc tính: `matailieu` *(PK)*, `tentailieu`, `loai_file`, `duongdan_file`, `ngaydang`.
6. **`PHONGHOC` *(Phòng học cố định – `BM-03`)*:** Lưu phòng vật lý cố định (`PHONG_LT` hoặc `PHONG_MAY`). Thuộc tính: `maphong` *(PK)*, `tenphong`, `loaiphong`, `succhua`, `trangthai`.
7. **`CAHOC` *(Ca học cố định – `BM-03`)*:** Lưu khung lịch học cố định trong tuần (`Thứ 2-4-6` / `Thứ 3-5-7`, 3 buổi/tuần, Sáng/Chiều/Tối). Thuộc tính: `macahoc` *(PK)*, `tencahoc`, `cacthu`, `giobatdau`, `gioketthuc`, `sobuoi_tuan`.
8. **`NGUOIDUNG` *(Tài khoản đăng nhập & Phân quyền 04 vai trò)*:** Lưu thông tin đăng nhập cho 04 vai trò (`GIAO_VU`, `GIANG_VIEN`, `HOC_VIEN`, `QUAN_TRI`). Thuộc tính: `mand` *(PK)*, `tendangnhap`, `matkhau_hash`, `hoten`, `vaitro`, `trangthai`, `ngaytao`.
9. **`GIANGVIEN` *(Giảng viên – `BM-04`)*:** Lưu hồ sơ giảng viên theo tổ chuyên môn (`TIENG_ANH` / `TIN_HOC`), liên kết FK tới tài khoản `NGUOIDUNG`. Thuộc tính: `magv` *(PK)*, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `chuyenmon`, `bangcap`, `trangthai`.
10. **`NHANVIEN_GIAOVU` *(Nhân viên Giáo vụ – `BM-01, BM-05`)*:** Lưu hồ sơ cán bộ giáo vụ phụ trách tư vấn, mở lớp và ghi danh, liên kết FK tới `NGUOIDUNG`. Thuộc tính: `manv_giaovu` *(PK)*, `hoten`, `sodienthoai`, `email`, `trangthai`.
11. **`HOCVIEN` *(Học viên – `BM-05`)*:** Lưu hồ sơ học viên chính thức (khi tạo mới hồ sơ, hệ thống tự động cấp tài khoản `NGUOIDUNG` vai trò `HOC_VIEN`). Thuộc tính: `mahv` *(PK)*, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `diachi`, `ngaytao`.
12. **`LOPHOC` *(Lớp học cố định – Thực thể trung tâm – `BM-03, BM-04`)*:** Kết nối cố định 01 Giai đoạn/Lộ trình (`GIAIDOAN_LOTRINH`) + 01 Phòng học + 01 Ca học + 01 Giảng viên. Thuộc tính: `malop` *(PK)*, `tenlop`, `ngaykhaigiang`, `ngayketthuc`, `siso_toida`, `siso_hientai`, `trangthai`.
13. **`GHIDANH` *(Phiếu Ghi danh Xếp lớp – `BM-05`)*:** Lưu kết quả xếp học viên vào lớp học chính thức (kế thừa khóa học & giai đoạn/lộ trình từ `LOPHOC`). Thuộc tính: `maghidanh` *(PK)*, `ngayghidanh`, `ghichu`, `trangthai`.
14. **`DANGKY_TUVAN` *(Phiếu Đăng ký Tư vấn Khách tìm hiểu – `BM-01`)*:** Lưu thông tin khách vào Web đăng ký tư vấn khóa học (chỉ cần nhập `Họ tên` và ít nhất 01 trong 03 kênh: `sodienthoai`, `email`, `facebook_zalo`), khóa/giai đoạn quan tâm, câu hỏi; kết quả liên hệ lại của Giáo vụ (`kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`, `trangthai`) và liên kết chuyển đổi `mahv_chuyendoi` khi khách chốt ghi danh. Thuộc tính: `matuvan` *(PK)*, `ngaygui`, `hoten`, `sodienthoai`, `email`, `facebook_zalo`, `noidung_tuvan`, `kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`, `trangthai`.
15. **`BAITAP` *(Bài tập rèn luyện – `BM-06` Phần A)*:** Lưu bài tập giảng viên giao gắn trực tiếp với buổi học của lớp (`BAIHOC_LOP`, suy diễn chuẩn 3NF sang `LOPHOC`) kèm hạn nộp. Thuộc tính: `mabaitap` *(PK)*, `tenbaitap`, `noidung_yeucau`, `file_debai`, `ngaygiao`, `hannop`.
16. **`BAINOP_HV` *(Bài nộp & Nhận xét sửa bài – `BM-06` Phần B)*:** Chỉ lưu các lượt học viên **đã nộp bài** (`ngaynop` và `file_bailam` luôn có giá trị), tự động gán `Đúng hạn` hoặc `Trễ hạn`, cho phép học viên nộp cập nhật lại file trước khi giảng viên chấm nhận xét (`nhanxet_gv`). *(Trạng thái `Quá hạn` được tính động bằng `GHIDANH LEFT JOIN BAINOP_HV` cho học viên chưa nộp khi `NOW() > BAITAP.hannop`)*. Thuộc tính: `mabainop` *(PK)*, `ngaynop`, `file_bailam`, `ghichu_hv`, `trangthai_nop`, `nhanxet_gv`, `ngaynhanxet`.

#### 5.1.2 Mô tả các mối kết hợp giữa các thực thể
Bảng 5‑1 tóm tắt các mối kết hợp nghiệp vụ cốt lõi và bản số (`Cardinality`) giữa 16 thực thể:

| STT | Thực thể 1 | Mối kết hợp | Thực thể 2 | Bản số | Ý nghĩa nghiệp vụ thực tế |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | `KHOAHOC` | Gồm | `GIAIDOAN_LOTRINH` | `1 – N` | Khóa `KH-ENG` chia 02 giai đoạn (`450+`, `650+`); khóa `KH-THCB` có 01 lộ trình chuẩn (`LT-THCB`). |
| 2 | `GIAIDOAN_LOTRINH` | Quy định | `KHUNG_BAIHOC` | `1 – N` | Mỗi giai đoạn/lộ trình có khung bài học mẫu từ `Buổi 1` đến `Buổi N`. |
| 3 | `GIAIDOAN_LOTRINH` | Mở các | `LOPHOC` | `1 – N` | Mỗi lớp học mở thuộc đúng 01 giai đoạn/lộ trình (qua đó suy diễn ra Khóa học). |
| 4 | `PHONGHOC` | Bố trí cho | `LOPHOC` | `1 – N` | Mỗi lớp gắn 01 phòng cố định; 01 phòng dùng cho nhiều lớp khác ca hoặc khác đợt. |
| 5 | `CAHOC` | Sắp xếp cho | `LOPHOC` | `1 – N` | Mỗi lớp gắn 01 ca cố định; 01 ca dùng cho nhiều lớp khác phòng. |
| 6 | `GIANGVIEN` | Phụ trách | `LOPHOC` | `1 – N` | Mỗi lớp có 01 giảng viên cố định đúng tổ chuyên môn; 01 giảng viên dạy nhiều lớp khác ca. |
| 7 | `NHANVIEN_GIAOVU` | Tạo | `LOPHOC` | `1 – N` | Nhân viên Giáo vụ thực hiện kiểm tra 4 ràng buộc và mở lớp học mới. |
| 8 | `LOPHOC` | Triển khai | `BAIHOC_LOP` | `1 – N` | Khi mở lớp, hệ thống sao chép `KHUNG_BAIHOC` sang `BAIHOC_LOP` kèm `ngayhoc` cụ thể. |
| 9 | `KHUNG_BAIHOC` | Làm mẫu cho | `BAIHOC_LOP` | `1 – N` | Mỗi buổi học của lớp tham chiếu về bài học chuẩn gốc trong khung. |
| 10 | `KHUNG_BAIHOC` / `BAIHOC_LOP` | Đính kèm | `TAILIEU_BAIHOC` | `1 – N` | Một buổi học có thể đính kèm nhiều file (`.mp3` + `.pdf`, `.pptx` + `.xlsx`...). |
| 11 | `NGUOIDUNG` | Cấp cho | `GIANGVIEN`, `NHANVIEN_GIAOVU`, `HOCVIEN` | `1 – 0..1` | Mỗi đối tượng liên kết chặt qua FK tới 01 tài khoản đăng nhập (`QUAN_TRI` chỉ nằm ở `NGUOIDUNG`). |
| 12 | `HOCVIEN` | Ghi danh | `LOPHOC` | `N – M` *(qua `GHIDANH`)* | Một học viên học nhiều lớp khác ca; một lớp chứa nhiều học viên ($\le$ sức chứa phòng). |
| 13 | `BAIHOC_LOP` | Giao | `BAITAP` | `1 – N` | Mỗi bài tập rèn luyện gắn với 01 buổi học cụ thể của lớp (suy diễn ra `LOPHOC`). |
| 14 | `BAITAP` | Nhận lượt nộp | `BAINOP_HV` | `1 – N` | Mỗi bài tập nhận bài nộp của học viên trong lớp (`Đúng hạn` / `Trễ hạn`). |
| 15 | `HOCVIEN` | Nộp | `BAINOP_HV` | `1 – N` | Mỗi học viên có tối đa 01 bản ghi cho mỗi bài tập (`UNIQUE(mabaitap, mahv)`). |
| 16 | `NHANVIEN_GIAOVU` | Liên hệ xử lý | `DANGKY_TUVAN` | `1 – N` | Giáo vụ liên hệ khách qua Zalo/FB/SĐT/Email, ghi `ghichu_tuvan` và chốt `Đã liên lạc`. |
| 17 | `KHOAHOC` / `GIAIDOAN_LOTRINH` | Được quan tâm | `DANGKY_TUVAN` | `1 – N` | Khách chọn khóa học (và giai đoạn nếu đã biết mục tiêu) khi gửi form tư vấn. |
| 18 | `HOCVIEN` | Chuyển đổi từ | `DANGKY_TUVAN` | `0..1 – N` | Khi khách đã tư vấn chốt đi học, Giáo vụ chuyển phiếu tư vấn thành hồ sơ `HOCVIEN` và ghi nhận `mahv_chuyendoi`. |

*Bảng 5‑1: Bảng tổng hợp các mối kết hợp và bản số trong ERD*

#### 5.1.3 Sơ đồ thực thể kết hợp (ERD – Mức Quan niệm)
Sơ đồ ERD mức quan niệm với đầy đủ **16 tập thực thể** và các đường kết nối khóa ngoại hoàn chỉnh được minh họa tại Hình 5‑1:

```mermaid
erDiagram
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "gom"
    GIAIDOAN_LOTRINH ||--|{ KHUNG_BAIHOC : "co_khung"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "mo_lop"
    PHONGHOC ||--o{ LOPHOC : "bo_tri_co_dinh"
    CAHOC ||--o{ LOPHOC : "xep_ca_co_dinh"
    GIANGVIEN ||--o{ LOPHOC : "phu_trach"
    NHANVIEN_GIAOVU ||--o{ LOPHOC : "tao_lop"
    NGUOIDUNG ||--o| GIANGVIEN : "tai_khoan_gv"
    NGUOIDUNG ||--o| NHANVIEN_GIAOVU : "tai_khoan_gvu"
    NGUOIDUNG ||--o| HOCVIEN : "tai_khoan_hv"
    LOPHOC ||--o{ BAIHOC_LOP : "trien_khai"
    KHUNG_BAIHOC ||--o{ BAIHOC_LOP : "lam_mau"
    KHUNG_BAIHOC ||--o{ TAILIEU_BAIHOC : "dinh_kem_mau"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "dinh_kem_lop"
    LOPHOC ||--o{ GHIDANH : "tiep_nhan"
    HOCVIEN ||--o{ GHIDANH : "dang_ky"
    NHANVIEN_GIAOVU ||--o{ GHIDANH : "lap_phieu"
    BAIHOC_LOP ||--o{ BAITAP : "giao_bai"
    BAITAP ||--o{ BAINOP_HV : "nhan_bai"
    HOCVIEN ||--o{ BAINOP_HV : "nop_bai"
    KHOAHOC ||--o{ DANGKY_TUVAN : "quan_tam_khoa"
    GIAIDOAN_LOTRINH ||--o{ DANGKY_TUVAN : "quan_tam_gd"
    NHANVIEN_GIAOVU ||--o{ DANGKY_TUVAN : "lien_he_tv"
    HOCVIEN ||--o{ DANGKY_TUVAN : "chuyen_doi_hv"

    KHOAHOC {
        string makhoahoc PK
        string tenkhoahoc
        string hedaotao
        string trangthai
    }
    GIAIDOAN_LOTRINH {
        string magiaidoan PK
        string tengiaidoan
        int thutu
        string mucdiem_muctieu
        int sobuoi
    }
    KHUNG_BAIHOC {
        string makhung PK
        int buoithu
        string tenbaihoc
        string kynang_trongtam
    }
    BAIHOC_LOP {
        string mabaihoc PK
        int buoithu
        date ngayhoc
        string tenbaihoc
    }
    TAILIEU_BAIHOC {
        string matailieu PK
        string tentailieu
        string loai_file
        string duongdan_file
    }
    PHONGHOC {
        string maphong PK
        string tenphong
        string loaiphong
        int succhua
    }
    CAHOC {
        string macahoc PK
        string tencahoc
        string cacthu
        time giobatdau
        time gioketthuc
    }
    NGUOIDUNG {
        string mand PK
        string tendangnhap
        string vaitro
        string trangthai
    }
    GIANGVIEN {
        string magv PK
        string hoten
        string sodienthoai
        string chuyenmon
    }
    NHANVIEN_GIAOVU {
        string manv_giaovu PK
        string hoten
        string sodienthoai
    }
    HOCVIEN {
        string mahv PK
        string hoten
        date ngaysinh
        string sodienthoai
    }
    LOPHOC {
        string malop PK
        string tenlop
        date ngaykhaigiang
        date ngayketthuc
        int siso_toida
        int siso_hientai
        string trangthai
    }
    GHIDANH {
        string maghidanh PK
        datetime ngayghidanh
        string trangthai
    }
    DANGKY_TUVAN {
        string matuvan PK
        datetime ngaygui
        string hoten
        string sodienthoai
        string email
        string facebook_zalo
        string kenh_lienlac
        string ghichu_tuvan
        string trangthai
    }
    BAITAP {
        string mabaitap PK
        string tenbaitap
        string file_debai
        datetime ngaygiao
        datetime hannop
    }
    BAINOP_HV {
        string mabainop PK
        datetime ngaynop
        string file_bailam
        string trangthai_nop
        string nhanxet_gv
    }
```
*Hình 5‑1. Sơ đồ Thực thể – Kết hợp (ERD mức Quan niệm) gồm 16 tập thực thể*

---

### 5.2 Mô hình dữ liệu quan hệ (Mức Logic)

Chuyển đổi từ mô hình ERD sang **16 lược đồ quan hệ chuẩn 1NF – 3NF** (tất cả thuộc tính đều đơn trị, không có nhóm lặp, không có phụ thuộc bắc cầu):

1. **`KHOAHOC`**(`<u>makhoahoc</u>`, `tenkhoahoc`, `hedaotao`, `mota`, `trangthai`)
2. **`GIAIDOAN_LOTRINH`**(`<u>magiaidoan</u>`, *`makhoahoc`*, `tengiaidoan`, `thutu`, `mucdiem_muctieu`, `sobuoi`, `mota`, `trangthai`)
3. **`KHUNG_BAIHOC`**(`<u>makhung</u>`, *`magiaidoan`*, `buoithu`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`)
4. **`BAIHOC_LOP`**(`<u>mabaihoc</u>`, *`malop`*, *`makhung`*, `buoithu`, `ngayhoc`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`, `ngaycapnhat`)
5. **`TAILIEU_BAIHOC`**(`<u>matailieu</u>`, *`makhung`*, *`mabaihoc`*, `tentailieu`, `loai_file`, `duongdan_file`, `ngaydang`)
6. **`PHONGHOC`**(`<u>maphong</u>`, `tenphong`, `loaiphong`, `succhua`, `trangthai`)
7. **`CAHOC`**(`<u>macahoc</u>`, `tencahoc`, `cacthu`, `giobatdau`, `gioketthuc`, `sobuoi_tuan`)
8. **`NGUOIDUNG`**(`<u>mand</u>`, `tendangnhap`, `matkhau_hash`, `hoten`, `vaitro`, `trangthai`, `ngaytao`)
9. **`GIANGVIEN`**(`<u>magv</u>`, *`mand`*, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `chuyenmon`, `bangcap`, `trangthai`)
10. **`NHANVIEN_GIAOVU`**(`<u>manv_giaovu</u>`, *`mand`*, `hoten`, `sodienthoai`, `email`, `trangthai`)
11. **`HOCVIEN`**(`<u>mahv</u>`, *`mand`*, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `diachi`, `ngaytao`)
12. **`LOPHOC`**(`<u>malop</u>`, `tenlop`, *`magiaidoan`*, *`maphong`*, *`macahoc`*, *`magv`*, *`manv_tao`*, `ngaykhaigiang`, `ngayketthuc`, `siso_toida`, `siso_hientai`, `trangthai`)
13. **`GHIDANH`**(`<u>maghidanh</u>`, *`mahv`*, *`malop`*, *`manv_giaovu`*, `ngayghidanh`, `ghichu`, `trangthai`)
14. **`DANGKY_TUVAN`**(`<u>matuvan</u>`, `ngaygui`, `hoten`, `sodienthoai`, `email`, `facebook_zalo`, `noidung_tuvan`, *`makhoahoc_quantam`*, *`magiaidoan_quantam`*, *`manv_giaovu`*, `kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`, *`mahv_chuyendoi`*, `trangthai`)
15. **`BAITAP`**(`<u>mabaitap</u>`, *`mabaihoc`*, `tenbaitap`, `noidung_yeucau`, `file_debai`, `ngaygiao`, `hannop`)
16. **`BAINOP_HV`**(`<u>mabainop</u>`, *`mabaitap`*, *`mahv`*, `ngaynop`, `file_bailam`, `ghichu_hv`, `trangthai_nop`, `nhanxet_gv`, `ngaynhanxet`)

---

### 5.3 Mô hình cơ sở dữ liệu vật lý (Mức Vật lý)

Mô tả chi tiết cấu trúc vật lý của **16 bảng dữ liệu** (kiểu dữ liệu SQL chuẩn, độ dài, `NOT NULL`, `DEFAULT`, `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE` và `CHECK`).

#### Bảng 5‑2: Bảng `KHOAHOC` (Danh mục 02 Khóa học)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `makhoahoc` | `VARCHAR(20)` | `PRIMARY KEY` | Mã khóa học (`KH-ENG`, `KH-THCB`) |
| 2 | `tenkhoahoc` | `NVARCHAR(150)` | `NOT NULL` | Tên khóa học |
| 3 | `hedaotao` | `VARCHAR(30)` | `NOT NULL, CHECK (hedaotao IN ('TIENG_ANH_2KN', 'TIN_HOC_VP'))` | Hệ đào tạo |
| 4 | `mota` | `NVARCHAR(500)` | `NULL` | Mô tả tổng quan khóa học |
| 5 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang mở'` | `Đang mở` / `Tạm ngưng` |

#### Bảng 5‑3: Bảng `GIAIDOAN_LOTRINH` (Giai đoạn / Lộ trình trong Khóa học)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `magiaidoan` | `VARCHAR(20)` | `PRIMARY KEY` | Mã giai đoạn/lộ trình (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`) |
| 2 | `makhoahoc` | `VARCHAR(20)` | `NOT NULL, FK -> KHOAHOC(makhoahoc)` | Thuộc khóa học nào |
| 3 | `tengiaidoan` | `NVARCHAR(150)` | `NOT NULL` | VD: `Giai đoạn 1 – Mốc TOEIC 450+` hoặc `Lộ trình chuẩn Tin học VP` |
| 4 | `thutu` | `INT` | `NOT NULL, CHECK (thutu >= 1)` | Thứ tự (`1`, `2`) |
| 5 | `mucdiem_muctieu` | `NVARCHAR(50)` | `NULL` | Mốc mục tiêu (`TOEIC 450+`, `TOEIC 650+`, `Chuẩn kỹ năng VP`) |
| 6 | `sobuoi` | `INT` | `NOT NULL, CHECK (sobuoi > 0)` | Tổng số buổi học (`24`, `30`, `18`) |
| 7 | `mota` | `NVARCHAR(500)` | `NULL` | Mô tả chi tiết lộ trình |
| 8 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang áp dụng'` | Trạng thái áp dụng |

#### Bảng 5‑4: Bảng `KHUNG_BAIHOC` (Khung Bài học chuẩn theo Giai đoạn / Lộ trình)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `makhung` | `VARCHAR(30)` | `PRIMARY KEY` | Mã khung bài học (`KBH-ENG450-01`...) |
| 2 | `magiaidoan` | `VARCHAR(20)` | `NOT NULL, FK -> GIAIDOAN_LOTRINH(magiaidoan)` | Thuộc giai đoạn / lộ trình nào |
| 3 | `buoithu` | `INT` | `NOT NULL, CHECK (buoithu >= 1)` | Buổi học thứ `1..N` (`UNIQUE(magiaidoan, buoithu)`) |
| 4 | `tenbaihoc` | `NVARCHAR(200)` | `NOT NULL` | Tên bài học chuẩn |
| 5 | `kynang_trongtam` | `NVARCHAR(100)` | `NOT NULL` | `Listening` / `Reading` / `Word` / `Excel` / `PowerPoint` |
| 6 | `tomtat_noidung` | `NVARCHAR(1000)` | `NULL` | Tóm tắt kiến thức chuẩn |

#### Bảng 5‑5: Bảng `BAIHOC_LOP` (Bài học thực tế theo từng buổi của Lớp)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mabaihoc` | `VARCHAR(30)` | `PRIMARY KEY` | Mã bài học của lớp (`BH-LOP01-01`...) |
| 2 | `malop` | `VARCHAR(20)` | `NOT NULL, FK -> LOPHOC(malop)` | Thuộc lớp học nào |
| 3 | `makhung` | `VARCHAR(30)` | `NULL, FK -> KHUNG_BAIHOC(makhung)` | Tham chiếu khung bài học gốc |
| 4 | `buoithu` | `INT` | `NOT NULL, CHECK (buoithu >= 1)` | Buổi học thứ `1..N` (`UNIQUE(malop, buoithu)`) |
| 5 | `ngayhoc` | `DATE` | `NOT NULL` | Ngày học cụ thể (sinh tự động khi mở lớp, chỉnh được nếu nghỉ lễ) |
| 6 | `tenbaihoc` | `NVARCHAR(200)` | `NOT NULL` | Tên bài học |
| 7 | `kynang_trongtam` | `NVARCHAR(100)` | `NOT NULL` | `Listening` / `Reading` / `Word` / `Excel` / `PowerPoint` |
| 8 | `tomtat_noidung` | `NVARCHAR(1000)` | `NULL` | Tóm tắt nội dung giảng dạy |
| 9 | `ngaycapnhat` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Thời điểm giảng viên cập nhật |

#### Bảng 5‑6: Bảng `TAILIEU_BAIHOC` (Kho Tài liệu đính kèm 1-N theo Buổi học)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `matailieu` | `VARCHAR(30)` | `PRIMARY KEY` | Mã tài liệu (`TL001`...) |
| 2 | `makhung` | `VARCHAR(30)` | `NULL, FK -> KHUNG_BAIHOC(makhung)` | Gắn khung mẫu *(hoặc NULL nếu là tài liệu lớp)* |
| 3 | `mabaihoc` | `VARCHAR(30)` | `NULL, FK -> BAIHOC_LOP(mabaihoc)` | Gắn buổi học của lớp *(Exclusive Arc với `makhung`)* |
| 4 | `tentailieu` | `NVARCHAR(200)` | `NOT NULL` | Tên hiển thị (VD: `Audio Part 2 - Nghe hiểu`, `Bài tập Excel.xlsx`) |
| 5 | `loai_file` | `VARCHAR(20)` | `NOT NULL` | `AUDIO_MP3` / `PDF` / `DOCX` / `XLSX` / `PPTX` |
| 6 | `duongdan_file` | `VARCHAR(255)` | `NOT NULL` | Đường dẫn tập tin lưu trữ |
| 7 | `ngaydang` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Thời điểm tải lên |

#### Bảng 5‑7: Bảng `PHONGHOC` (Danh mục Phòng học cố định)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `maphong` | `VARCHAR(20)` | `PRIMARY KEY` | Mã phòng (`P101`, `P102`, `PM201`...) |
| 2 | `tenphong` | `NVARCHAR(100)` | `NOT NULL` | Tên phòng học |
| 3 | `loaiphong` | `VARCHAR(20)` | `NOT NULL, CHECK (loaiphong IN ('PHONG_LT', 'PHONG_MAY'))` | Loại phòng (`PHONG_LT` / `PHONG_MAY`) |
| 4 | `succhua` | `INT` | `NOT NULL, CHECK (succhua > 0)` | Sức chứa tối đa (`25`) |
| 5 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Sẵn sàng'` | `Sẵn sàng` / `Bảo trì` |

#### Bảng 5‑8: Bảng `CAHOC` (Danh mục Ca học cố định)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `macahoc` | `VARCHAR(20)` | `PRIMARY KEY` | Mã ca (`CA-246-TOI`, `CA-357-TOI`...) |
| 2 | `tencahoc` | `NVARCHAR(100)` | `NOT NULL` | Tên ca học |
| 3 | `cacthu` | `VARCHAR(20)` | `NOT NULL` | Tổ hợp thứ (`2-4-6`, `3-5-7`) |
| 4 | `giobatdau` | `TIME` | `NOT NULL` | Giờ bắt đầu (`08:00`, `14:00`, `18:00`) |
| 5 | `gioketthuc` | `TIME` | `NOT NULL` | Giờ kết thúc (`10:00`, `16:00`, `20:00`) |
| 6 | `sobuoi_tuan` | `INT` | `NOT NULL, DEFAULT 3` | Số buổi mỗi tuần (`3`) |

#### Bảng 5‑9: Bảng `NGUOIDUNG` (Tài khoản đăng nhập & Phân quyền 04 vai trò)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mand` | `VARCHAR(20)` | `PRIMARY KEY` | Mã tài khoản (`ND001`...) |
| 2 | `tendangnhap` | `VARCHAR(50)` | `NOT NULL, UNIQUE` | Tên đăng nhập duy nhất |
| 3 | `matkhau_hash` | `VARCHAR(255)` | `NOT NULL` | Mật khẩu đã băm mã hóa |
| 4 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ tên hiển thị |
| 5 | `vaitro` | `VARCHAR(20)` | `NOT NULL, CHECK (vaitro IN ('GIAO_VU', 'GIANG_VIEN', 'HOC_VIEN', 'QUAN_TRI'))` | Phân quyền 04 vai trò |
| 6 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Hoạt động'` | `Hoạt động` / `Bị khóa` |
| 7 | `ngaytao` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Ngày tạo tài khoản |

#### Bảng 5‑10: Bảng `GIANGVIEN` (Hồ sơ Giảng viên theo Tổ chuyên môn)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `magv` | `VARCHAR(20)` | `PRIMARY KEY` | Mã giảng viên (`GV001`, `GV002`...) |
| 2 | `mand` | `VARCHAR(20)` | `NOT NULL, UNIQUE, FK -> NGUOIDUNG(mand)` | Tài khoản đăng nhập của giảng viên |
| 3 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ và tên |
| 4 | `ngaysinh` | `DATE` | `NULL` | Ngày sinh |
| 5 | `gioitinh` | `NVARCHAR(10)` | `NULL` | `Nam` / `Nữ` |
| 6 | `sodienthoai` | `VARCHAR(15)` | `NOT NULL, UNIQUE` | Số điện thoại |
| 7 | `email` | `VARCHAR(100)` | `NOT NULL, UNIQUE` | Email liên hệ |
| 8 | `chuyenmon` | `VARCHAR(20)` | `NOT NULL, CHECK (chuyenmon IN ('TIENG_ANH', 'TIN_HOC'))` | Tổ chuyên môn |
| 9 | `bangcap` | `NVARCHAR(150)` | `NULL` | Bằng cấp / Chứng chỉ (`TOEIC 950`, `MOS Master`...) |
| 10 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang giảng dạy'` | Trạng thái công tác |

#### Bảng 5‑11: Bảng `NHANVIEN_GIAOVU` (Nhân viên Giáo vụ)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `manv_giaovu` | `VARCHAR(20)` | `PRIMARY KEY` | Mã nhân viên giáo vụ (`NV001`...) |
| 2 | `mand` | `VARCHAR(20)` | `NOT NULL, UNIQUE, FK -> NGUOIDUNG(mand)` | Tài khoản đăng nhập của giáo vụ |
| 3 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ và tên |
| 4 | `sodienthoai` | `VARCHAR(15)` | `NOT NULL, UNIQUE` | Số điện thoại |
| 5 | `email` | `VARCHAR(100)` | `NOT NULL, UNIQUE` | Email |
| 6 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang làm việc'` | Trạng thái làm việc |

#### Bảng 5‑12: Bảng `HOCVIEN` (Hồ sơ Học viên)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mahv` | `VARCHAR(20)` | `PRIMARY KEY` | Mã học viên (`HV001`, `HV002`...) |
| 2 | `mand` | `VARCHAR(20)` | `NOT NULL, UNIQUE, FK -> NGUOIDUNG(mand)` | Tài khoản `HOC_VIEN` cấp tự động |
| 3 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ và tên |
| 4 | `ngaysinh` | `DATE` | `NULL` | Ngày sinh |
| 5 | `gioitinh` | `NVARCHAR(10)` | `NULL` | `Nam` / `Nữ` |
| 6 | `sodienthoai` | `VARCHAR(15)` | `NOT NULL` | Số điện thoại *(cảnh báo trùng trên UI, không khóa cứng)* |
| 7 | `email` | `VARCHAR(100)` | `NULL` | Email |
| 8 | `diachi` | `NVARCHAR(255)` | `NULL` | Địa chỉ |
| 9 | `ngaytao` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Ngày lập hồ sơ |

#### Bảng 5‑13: Bảng `LOPHOC` (Lớp học cố định – Bảng trung tâm)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `malop` | `VARCHAR(20)` | `PRIMARY KEY` | Mã lớp học (`LOP-ENG-01`, `LOP-TH-01`...) |
| 2 | `tenlop` | `NVARCHAR(150)` | `NOT NULL` | Tên lớp học |
| 3 | `magiaidoan` | `VARCHAR(20)` | `NOT NULL, FK -> GIAIDOAN_LOTRINH(magiaidoan)` | Giai đoạn / Lộ trình (suy diễn ra `KHOAHOC`, chuẩn 3NF) |
| 4 | `maphong` | `VARCHAR(20)` | `NOT NULL, FK -> PHONGHOC(maphong)` | Phòng học cố định |
| 5 | `macahoc` | `VARCHAR(20)` | `NOT NULL, FK -> CAHOC(macahoc)` | Ca học cố định |
| 6 | `magv` | `VARCHAR(20)` | `NOT NULL, FK -> GIANGVIEN(magv)` | Giảng viên phụ trách cố định |
| 7 | `manv_tao` | `VARCHAR(20)` | `NOT NULL, FK -> NHANVIEN_GIAOVU(manv_giaovu)` | Giáo vụ mở lớp |
| 8 | `ngaykhaigiang` | `DATE` | `NOT NULL` | Ngày khai giảng |
| 9 | `ngayketthuc` | `DATE` | `NOT NULL` | Ngày kết thúc (tính tự động, cho phép chỉnh nếu nghỉ lễ) |
| 10 | `siso_toida` | `INT` | `NOT NULL, CHECK (siso_toida > 0)` | Sĩ số tối đa ($\le$ sức chứa phòng) |
| 11 | `siso_hientai` | `INT` | `NOT NULL, DEFAULT 0, CHECK (siso_hientai >= 0 AND siso_hientai <= siso_toida)` | Sĩ số hiện tại (`COUNT` bản ghi `Đang học` trong `GHIDANH`) |
| 12 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang tuyển sinh'` | `Đang tuyển sinh` / `Đang học` / `Đã kết thúc` / `Đã hủy` |

#### Bảng 5‑14: Bảng `GHIDANH` (Phiếu Đăng ký Ghi danh Xếp lớp – `BM-05`)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `maghidanh` | `VARCHAR(25)` | `PRIMARY KEY` | Mã phiếu ghi danh (`GD-2026-0115`) |
| 2 | `mahv` | `VARCHAR(20)` | `NOT NULL, FK -> HOCVIEN(mahv)` | Học viên ghi danh (`UNIQUE(mahv, malop)`) |
| 3 | `malop` | `VARCHAR(20)` | `NOT NULL, FK -> LOPHOC(malop)` | Lớp học chính thức (kế thừa khóa & giai đoạn) |
| 4 | `manv_giaovu` | `VARCHAR(20)` | `NOT NULL, FK -> NHANVIEN_GIAOVU(manv_giaovu)` | Nhân viên giáo vụ lập phiếu |
| 5 | `ngayghidanh` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Thời điểm ghi danh |
| 6 | `ghichu` | `NVARCHAR(300)` | `NULL` | Ghi chú thêm (nếu có) |
| 7 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang học'` | `Đang học` / `Hoàn thành` / `Bảo lưu` / `Đã hủy` |

#### Bảng 5‑15: Bảng `DANGKY_TUVAN` (Phiếu Đăng ký Tư vấn Khách tìm hiểu – `BM-01`)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `matuvan` | `VARCHAR(25)` | `PRIMARY KEY` | Mã phiếu (`TV-2026-008`) |
| 2 | `ngaygui` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Ngày giờ khách gửi trên Web |
| 3 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ tên khách hàng cần tư vấn |
| 4 | `sodienthoai` | `VARCHAR(15)` | `NULL` | SĐT *(ít nhất 1 trong 3: SĐT, Email, FB/Zalo khác NULL)* |
| 5 | `email` | `VARCHAR(100)` | `NULL` | Email liên hệ |
| 6 | `facebook_zalo` | `NVARCHAR(150)` | `NULL` | Link Facebook hoặc số/tên Zalo |
| 7 | `makhoahoc_quantam` | `VARCHAR(20)` | `NULL, FK -> KHOAHOC(makhoahoc)` | Khóa học quan tâm (`KH-ENG` / `KH-THCB`) |
| 8 | `magiaidoan_quantam` | `VARCHAR(20)` | `NULL, FK -> GIAIDOAN_LOTRINH(magiaidoan)` | Giai đoạn quan tâm *(nếu khách đã xác định 450+ / 650+)* |
| 9 | `noidung_tuvan` | `NVARCHAR(1000)` | `NULL` | Nội dung nhu cầu / câu hỏi của khách |
| 10 | `manv_giaovu` | `VARCHAR(20)` | `NULL, FK -> NHANVIEN_GIAOVU(manv_giaovu)` | Giáo vụ tiếp nhận & liên hệ |
| 11 | `kenh_lienlac` | `NVARCHAR(50)` | `NULL` | Kênh đã liên hệ (`Zalo` / `Facebook` / `SĐT` / `Email`) |
| 12 | `ngaylienlac` | `DATETIME` | `NULL` | Thời điểm liên hệ tư vấn |
| 13 | `ghichu_tuvan` | `NVARCHAR(1000)` | `NULL` | Kết quả trao đổi / hẹn lịch ghi danh của khách |
| 14 | `mahv_chuyendoi` | `VARCHAR(20)` | `NULL, FK -> HOCVIEN(mahv)` | Liên kết `mahv` khi khách chốt tư vấn chuyển sang ghi danh |
| 15 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Chờ liên lạc'` | `Chờ liên lạc` / `Đã liên lạc` |

#### Bảng 5‑16: Bảng `BAITAP` (Bài tập rèn luyện theo buổi học – `BM-06` Phần A)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mabaitap` | `VARCHAR(30)` | `PRIMARY KEY` | Mã bài tập (`BT-ENG01-03`) |
| 2 | `mabaihoc` | `VARCHAR(30)` | `NOT NULL, FK -> BAIHOC_LOP(mabaihoc)` | Buổi học của lớp *(suy diễn chuẩn 3NF sang `LOPHOC`)* |
| 3 | `tenbaitap` | `NVARCHAR(200)` | `NOT NULL` | Tên bài tập |
| 4 | `noidung_yeucau` | `NVARCHAR(1000)` | `NOT NULL` | Nội dung yêu cầu làm bài |
| 5 | `file_debai` | `VARCHAR(255)` | `NULL` | File đề bài đính kèm |
| 6 | `ngaygiao` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Ngày giao bài |
| 7 | `hannop` | `DATETIME` | `NOT NULL, CHECK (hannop > ngaygiao)` | Hạn chót nộp bài (`Deadline`) |

#### Bảng 5‑17: Bảng `BAINOP_HV` (Bài nộp của Học viên & Nhận xét sửa bài – `BM-06` Phần B)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mabainop` | `VARCHAR(30)` | `PRIMARY KEY` | Mã bài nộp |
| 2 | `mabaitap` | `VARCHAR(30)` | `NOT NULL, FK -> BAITAP(mabaitap)` | Thuộc bài tập (`UNIQUE(mabaitap, mahv)`) |
| 3 | `mahv` | `VARCHAR(20)` | `NOT NULL, FK -> HOCVIEN(mahv)` | Học viên nộp bài |
| 4 | `ngaynop` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Thời điểm nộp (cập nhật nếu HV nộp lại trước khi GV nhận xét) |
| 5 | `file_bailam` | `VARCHAR(255)` | `NOT NULL` | File bài làm trực tuyến |
| 6 | `ghichu_hv` | `NVARCHAR(500)` | `NULL` | Ghi chú của học viên khi nộp |
| 7 | `trangthai_nop` | `NVARCHAR(30)` | `NOT NULL, CHECK (trangthai_nop IN (N'Đúng hạn', N'Trễ hạn'))` | Tự động gán (`Quá hạn` tính động cho HV chưa nộp & quá hạn) |
| 8 | `nhanxet_gv` | `NVARCHAR(2000)` | `NULL` | Nhận xét / Sửa bài chi tiết của Giảng viên |
| 9 | `ngaynhanxet` | `DATETIME` | `NULL` | Thời điểm giảng viên ghi nhận xét |

#### Bảng 5‑18: Tổng hợp các Ràng buộc Toàn vẹn Nghiệp vụ mức CSDL & Ứng dụng
| Mã RB | Nhóm nghiệp vụ | Bảng liên quan | Quy tắc toàn vẹn thực thi (`Trigger / Business Logic / Constraint`) |
| :---: | :--- | :--- | :--- |
| **RB01** | Mở lớp Tin học (`Validation 1`) | `LOPHOC`, `GIAIDOAN_LOTRINH`, `KHOAHOC`, `PHONGHOC` | Suy diễn `KHOAHOC` qua `LOPHOC.magiaidoan`; nếu `hedaotao == 'TIN_HOC_VP'` thì `PHONGHOC.loaiphong` bắt buộc `'PHONG_MAY'`. |
| **RB02** | Sức chứa phòng (`Validation 2`) | `LOPHOC`, `PHONGHOC` | `LOPHOC.siso_toida <= PHONGHOC.succhua` và `LOPHOC.siso_hientai <= LOPHOC.siso_toida`. |
| **RB03** | Chống trùng Phòng cố định (`Validation 3`) | `LOPHOC`, `CAHOC` | Không tồn tại 2 lớp `trangthai IN (N'Đang tuyển sinh', N'Đang học')` cùng `maphong`, trùng ca/khung giờ giao nhau và giao nhau `[ngaykhaigiang, ngayketthuc]`. |
| **RB04** | Đúng chuyên môn & Chống trùng GV (`Validation 4`) | `LOPHOC`, `GIAIDOAN_LOTRINH`, `KHOAHOC`, `GIANGVIEN` | `GIANGVIEN.chuyenmon` khớp `KHOAHOC.hedaotao`; không tồn tại 2 lớp hoạt động cùng `magv`, trùng ca/giờ và giao nhau thời gian. |
| **RB05** | Còn chỗ & Sĩ số đồng bộ (`Validation 1, 2`) | `GHIDANH`, `LOPHOC` | Chỉ ghi danh vào lớp `Đang tuyển sinh` hoặc `Đang học` khi `siso_hientai < siso_toida`; `UNIQUE(mahv, malop)`; lưu mới `+1` sĩ số, chuyển `Đã hủy`/`Bảo lưu` giảm `-1`. |
| **RB06** | Chống trùng Ca học Học viên (`Validation 3`) | `GHIDANH`, `LOPHOC` | Học viên (`GHIDANH.trangthai = N'Đang học'`) không được ghi danh vào lớp mới có cùng `macahoc` và giao nhau thời gian với lớp khác mà HV đang theo (`Đang tuyển sinh` / `Đang học`). |
| **RB07** | Tài khoản, Khung bài học, Tài liệu & Tư vấn | `NGUOIDUNG`, `KHUNG_BAIHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`, `DANGKY_TUVAN` | Tạo `GIANGVIEN`/`NHANVIEN_GIAOVU`/`HOCVIEN` bắt buộc gắn `NGUOIDUNG` (`mand UNIQUE`); `TAILIEU_BAIHOC` thỏa Exclusive Arc (`makhung` XOR `mabaihoc`); `DANGKY_TUVAN` có ít nhất 1 trong 3 kênh (`SĐT`/`Email`/`FB-Zalo`) và khớp khóa–giai đoạn khi cùng chọn. |
| **RB08** | Nộp lại, Phân loại hạn & Tính động Quá hạn | `BAITAP`, `BAINOP_HV`, `GHIDANH` | `UNIQUE(mabaitap, mahv)`; cho phép nộp đè file nếu `nhanxet_gv IS NULL`; `BAINOP_HV` lưu `Đúng hạn` / `Trễ hạn`; danh sách `Quá hạn` tính động qua `GHIDANH LEFT JOIN BAINOP_HV` khi chưa nộp và `NOW() > hannop`. |

---

# Chương 6. THIẾT KẾ CHO PHÂN HỆ 1: QUẢN LÝ DANH MỤC 02 KHÓA HỌC, GIAI ĐOẠN / LỘ TRÌNH, KHUNG BÀI HỌC, PHÒNG, CA & GIẢNG VIÊN

Phân hệ 1 hiện thực hóa **Chức năng 2 (Báo cáo Tuần 3)** và công tác quản trị tài khoản người dùng (**Module M1**), thiết lập toàn bộ dữ liệu nền chuẩn hóa theo 03 biểu mẫu **`BM-02`**, **`BM-03`**, **`BM-04`** làm đầu vào cho các phân hệ Mở lớp cố định, Ghi danh xếp lớp và Học tập trực tuyến (LMS).

### 6.1 Sơ đồ chức năng 1
Nhánh chức năng **1. Quản lý Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học, Tài liệu gốc, Phòng, Ca & Giảng viên** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 6‑1:

```mermaid
flowchart TD
    F1["1. Quản lý Danh mục 02 Khóa,<br/>Giai đoạn/LT, Bài học, Phòng, Ca & GV<br/>(Chức năng 2 - BM-02, BM-03, BM-04)"]
    F1 --> F1_1["1.1 Đăng nhập & Quản lý Tài khoản 4 vai trò"]
    F1 --> F1_2["1.2 Quản lý 02 Khóa học (TOEIC 2KN:<br/>450+, 650+ & Lộ trình Tin học VP)"]
    F1 --> F1_3["1.3 Quản lý Khung Bài học chuẩn<br/>& Tài liệu gốc nhiều file (1..N)"]
    F1 --> F1_4["1.4 Quản lý Phòng học cố định<br/>(Phòng Lý thuyết & Phòng Máy tính)"]
    F1 --> F1_5["1.5 Quản lý Ca học cố định<br/>(Thứ 2-4-6 / 3-5-7 & Khung giờ)"]
    F1 --> F1_6["1.6 Quản lý Hồ sơ Giảng viên<br/>theo Tổ Tiếng Anh & Tổ Tin học"]
```
*Hình 6‑1. Sơ đồ chức năng Phân hệ 1 – Quản lý Danh mục Đào tạo*

---

### 6.2 Sơ đồ use-case chức năng 1
Sơ đồ Use-case của Phân hệ **Quản lý Danh mục Đào tạo & Tài khoản** được thể hiện tại Hình 6‑2:

```mermaid
flowchart LR
    GVU(["Actor: Nhân viên Giáo vụ"])
    QTV(["Actor: Quản trị viên /<br/>Quản lý Trung tâm"])

    subgraph UC_CN1["Phân hệ 1: Quản lý Danh mục Đào tạo & Tài khoản"]
        UC1_MAIN(("Quản lý Danh mục Đào tạo<br/>& Tài khoản Hệ thống"))
        UC1_1(("QuanLyTaiKhoan4VaiTro"))
        UC1_2(("QuanLy2KhoaHocVaGiaiDoanLoTrinh"))
        UC1_3(("ThietLapKhungBaiHocVaTaiLieuGoc"))
        UC1_4(("QuanLyPhongHocVaCaHocCoDinh"))
        UC1_5(("QuanLyHoSoGiangVienGiaoVu"))
    end

    GVU --- UC1_MAIN
    QTV --- UC1_MAIN
    UC1_1 -.->|"<<extend>>"| UC1_MAIN
    UC1_2 -.->|"<<extend>>"| UC1_MAIN
    UC1_3 -.->|"<<extend>>"| UC1_MAIN
    UC1_4 -.->|"<<extend>>"| UC1_MAIN
    UC1_5 -.->|"<<extend>>"| UC1_MAIN
```
*Hình 6‑2. Sơ đồ Use-case của Phân hệ 1*

Bảng 6‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 1 theo đúng quy chuẩn:

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Quản lý Danh mục Đào tạo & Tài khoản Hệ thống |
| **Actor** | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm |
| **Mô tả** | Thiết lập và quản trị đồng bộ dữ liệu danh mục chuẩn của trung tâm: quản lý tài khoản phân quyền 04 vai trò; cấu hình đúng 02 khóa học (`KH-ENG` gồm 02 giai đoạn TOEIC `450+`, `650+` và `KH-THCB` gồm 01 lộ trình chuẩn `LT-THCB`); xây dựng Khung Bài học chuẩn `Buổi 1..N` kèm kho nhiều file tài liệu gốc (`TAILIEU_BAIHOC`); quản lý danh mục Phòng học cố định (`PHONG_LT`, `PHONG_MAY`), Ca học cố định (`2-4-6`, `3-5-7`) và Hồ sơ Giảng viên theo 02 tổ chuyên môn (`TIENG_ANH`, `TIN_HOC`). |
| **Pre-conditions** | Actor đã đăng nhập thành công bằng tài khoản `NGUOIDUNG` có `vaitro` là `GIAO_VU` hoặc `QUAN_TRI` và `trangthai = 'Hoạt động'`. |
| **Post-conditions** | * **Success:** Dữ liệu danh mục (`KHOAHOC`, `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC`, `TAILIEU_BAIHOC`, `PHONGHOC`, `CAHOC`, `GIANGVIEN`, `NHANVIEN_GIAOVU`, `NGUOIDUNG`) được lưu hợp lệ, chuẩn 1NF–3NF vào CSDL.<br>* **Fail:** Hệ thống chặn thao tác vi phạm khóa chính/khóa duy nhất/ràng buộc nghiệp vụ và hiển thị thông báo lỗi cụ thể. |
| **Luồng sự kiện chính** | 1. Actor chọn phân hệ **Quản lý Danh mục Đào tạo** (hoặc **Quản trị Tài khoản** đối với Quản trị viên).<br>2. Hệ thống hiển thị giao diện điều hướng gồm các tab: `Khóa học & Giai đoạn/Lộ trình`, `Khung Bài học & Tài liệu gốc`, `Phòng học & Ca học cố định`, `Giảng viên & Giáo vụ`, `Tài khoản người dùng`.<br>3. Extend Use Case `QuanLyTaiKhoan4VaiTro`<br>4. Extend Use Case `QuanLy2KhoaHocVaGiaiDoanLoTrinh`<br>5. Extend Use Case `ThietLapKhungBaiHocVaTaiLieuGoc`<br>6. Extend Use Case `QuanLyPhongHocVaCaHocCoDinh`<br>7. Extend Use Case `QuanLyHoSoGiangVienGiaoVu`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Đóng / Quay lại Trang chủ**.<br>2. Hệ thống đóng biểu mẫu đang mở (không lưu thay đổi dở dang) và quay về màn hình tổng quan. |
| **`<Extend Use Case>`** | **`QuanLyTaiKhoan4VaiTro`** *(Quản trị viên)*<br>1. Quản trị viên chọn thêm mới hoặc chỉnh sửa tài khoản `NGUOIDUNG`: nhập `tendangnhap`, `matkhau` (được băm thành `matkhau_hash`), chọn `vaitro` (`GIAO_VU`, `GIANG_VIEN`, `HOC_VIEN`, `QUAN_TRI`) và `trangthai` (`Hoạt động` / `Đã khóa`).<br>2. Hệ thống kiểm tra `tendangnhap` không rỗng và chưa tồn tại trong `NGUOIDUNG`.<br>3. Quản trị viên nhấn **Lưu tài khoản**.<br>4. Hệ thống ghi nhận vào bảng `NGUOIDUNG` và hiển thị danh sách cập nhật.<br><br>**Rẽ nhánh 1 (Trùng tên đăng nhập):**<br>2.1. Hệ thống phát hiện `tendangnhap` đã tồn tại (`UNIQUE`).<br>3.1. Hệ thống báo lỗi *"Tên đăng nhập đã được sử dụng"* và yêu cầu nhập lại ở bước 1. |
| **`<Extend Use Case>`** | **`QuanLy2KhoaHocVaGiaiDoanLoTrinh`**<br>1. Giáo vụ chọn Khóa học (`KH-ENG` hệ `TIENG_ANH_2KN` hoặc `KH-THCB` hệ `TIN_HOC_VP`) để cập nhật mô tả, hoặc khai báo/cập nhật Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`): nhập `magiaidoan`, `tenlotrinh`, chọn `loai_phanhe` (`GIAI_DOAN` / `LO_TRINH_CHUAN`), `thutu`, `mucdiem_muctieu` (`450+`, `650+` đối với TOEIC; `NULL` đối với Tin học), `sobuoi` (`24`, `30`, `18`).<br>2. Hệ thống kiểm tra ràng buộc `BR01`: chỉ duy trì đúng 02 khóa học chuẩn, `sobuoi > 0` và `magiaidoan` không trùng lặp.<br>3. Giáo vụ nhấn **Lưu thông tin**.<br>4. Hệ thống lưu dữ liệu vào bảng `KHOAHOC` và `GIAIDOAN_LOTRINH` (`BM-02` Phần A).<br><br>**Rẽ nhánh 1 (Vượt ngoài danh mục 02 khóa học hoặc sai số buổi):**<br>2.1. Dữ liệu nhập thiếu `tenlotrinh`, `sobuoi <= 0` hoặc trùng `magiaidoan`.<br>3.1. Hệ thống báo lỗi ràng buộc và yêu cầu hiệu chỉnh ở bước 1. |
| **`<Extend Use Case>`** | **`ThietLapKhungBaiHocVaTaiLieuGoc`**<br>1. Giáo vụ chọn một `GIAIDOAN_LOTRINH` (`GD-ENG-450`, `GD-ENG-650` hoặc `LT-THCB`), nhập từng bài học chuẩn từ `Buổi 1` đến `Buổi N` (`buoithu`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`).<br>2. Giáo vụ tải lên **một hoặc nhiều tệp học liệu gốc** cho mỗi buổi học (ví dụ `.mp3` Listening + `.pdf` Reading, hoặc `.pptx` slide + `.xlsx` bài mẫu).<br>3. Hệ thống kiểm tra ràng buộc `BR02`: `1 <= buoithu <= GIAIDOAN_LOTRINH.sobuoi`, không trùng `(magiaidoan, buoithu)`, và mỗi tệp lưu vào `TAILIEU_BAIHOC` thỏa Exclusive Arc (`makhung IS NOT NULL AND mabaihoc IS NULL`).<br>4. Giáo vụ nhấn **Lưu Khung Bài học**.<br>5. Hệ thống cập nhật `KHUNG_BAIHOC` và `TAILIEU_BAIHOC` (`BM-02` Phần B).<br><br>**Rẽ nhánh 1 (Trùng thứ tự buổi hoặc vượt tổng số buổi):**<br>3.1. `buoithu` bị trùng trong cùng `magiaidoan` hoặc lớn hơn `sobuoi`.<br>4.1. Hệ thống chặn lưu, thông báo rõ số buổi hợp lệ (`1..N`) và quay lại bước 1. |
| **`<Extend Use Case>`** | **`QuanLyPhongHocVaCaHocCoDinh`**<br>1. Giáo vụ thêm/cập nhật Phòng học (`maphong`, `tenphong`, `loaiphong`: `PHONG_LT` / `PHONG_MAY`, `succhua` ví dụ `25`, `trangthai`) hoặc Ca học cố định (`macahoc`, `tencahoc`, `cacthu`: `2-4-6` / `3-5-7`, `khunggio`, `sobuoi_tuan = 3`).<br>2. Hệ thống kiểm tra `succhua > 0` (`BR05`), không trùng `maphong` / `macahoc`.<br>3. Giáo vụ nhấn **Lưu danh mục**.<br>4. Hệ thống lưu vào bảng `PHONGHOC` và `CAHOC` (`BM-03`).<br><br>**Rẽ nhánh 1 (Sức chứa không hợp lệ hoặc trùng mã):**<br>2.1. `succhua <= 0` hoặc mã đã tồn tại.<br>3.1. Hệ thống báo lỗi miền giá trị / trùng mã và yêu cầu nhập lại ở bước 1. |
| **`<Extend Use Case>`** | **`QuanLyHoSoGiangVienGiaoVu`**<br>1. Giáo vụ nhập hồ sơ Giảng viên (`magv`, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `chuyenmon`: `TIENG_ANH` / `TIN_HOC`, `bangcap`, `trangthai`).<br>2. Hệ thống kiểm tra thông tin bắt buộc và sinh tài khoản `NGUOIDUNG` tương ứng (vai trò `GIANG_VIEN`) gắn vào `GIANGVIEN.mand` (`UNIQUE`).<br>3. Giáo vụ nhấn **Lưu hồ sơ Giảng viên**.<br>4. Hệ thống cập nhật `NGUOIDUNG` và `GIANGVIEN` (`BM-04`).<br><br>**Rẽ nhánh 1 (Thiếu thông tin bắt buộc hoặc sai tổ chuyên môn):**<br>2.1. Bỏ trống `hoten`, `sodienthoai` hoặc chưa chọn `chuyenmon` (`TIENG_ANH` / `TIN_HOC`).<br>3.1. Hệ thống cảnh báo thiếu trường bắt buộc và yêu cầu bổ sung tại bước 1. |

*Bảng 6‑1: Mô tả use-case Phân hệ 1 – Quản lý Danh mục Đào tạo & Tài khoản*

---

### 6.3 Sơ đồ dữ liệu của chức năng 1
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 1 bao gồm **09 bảng**: `NGUOIDUNG`, `GIANGVIEN`, `NHANVIEN_GIAOVU`, `KHOAHOC`, `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC`, `TAILIEU_BAIHOC`, `PHONGHOC`, `CAHOC` (như thể hiện tại Hình 6‑3):

```mermaid
erDiagram
    NGUOIDUNG ||--o| GIANGVIEN : "mand (UNIQUE)"
    NGUOIDUNG ||--o| NHANVIEN_GIAOVU : "mand (UNIQUE)"
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "chia_thanh"
    GIAIDOAN_LOTRINH ||--|{ KHUNG_BAIHOC : "gom_khung_buoi"
    KHUNG_BAIHOC ||--o{ TAILIEU_BAIHOC : "dinh_kem_nhieu_file"

    PHONGHOC {
        varchar maphong PK
        varchar tenphong
        varchar loaiphong
        int succhua
        varchar trangthai
    }
    CAHOC {
        varchar macahoc PK
        varchar tencahoc
        varchar cacthu
        varchar khunggio
        int sobuoi_tuan
    }
```
*Hình 6‑3. Sơ đồ dữ liệu của Phân hệ 1 (Chuẩn 1NF–3NF)*

---

### 6.4 Sơ đồ tuần tự của chức năng 1
Sơ đồ tuần tự mô tả luồng Giáo vụ thiết lập **Giai đoạn / Lộ trình**, **Khung Bài học (`Buổi 1..N`)** và **đính kèm nhiều tệp tài liệu gốc (`TAILIEU_BAIHOC`)** được thể hiện tại Hình 6‑4:

```mermaid
sequenceDiagram
    autonumber
    actor GVU as Nhân viên Giáo vụ
    participant UI as Giao diện Quản lý Danh mục (BM-02)
    participant CTRL as Dịch vụ Danh mục Đào tạo
    participant DB as Cơ sở dữ liệu (16 Bảng)

    GVU->>UI: Chọn Khóa học (KH-ENG / KH-THCB) & Giai đoạn/Lộ trình
    UI->>CTRL: Lấy thông tin GIAIDOAN_LOTRINH & danh sách KHUNG_BAIHOC
    CTRL->>DB: Truy vấn GIAIDOAN_LOTRINH, KHUNG_BAIHOC, TAILIEU_BAIHOC
    DB-->>CTRL: Trả về danh sách buổi học & tài liệu hiện có
    CTRL-->>UI: Hiển thị Khung chương trình (Buổi 1..N)

    GVU->>UI: Thêm/Sửa Bài học chuẩn (buoithu, tenbaihoc, kynang) & Upload nhiều file (.mp3, .pdf...)
    UI->>CTRL: Gửi dữ liệu bài học + Danh sách file đính kèm
    CTRL->>CTRL: Kiểm tra 1 <= buoithu <= sobuoi & không trùng (magiaidoan, buoithu) (BR02)
    alt Vi phạm thứ tự buổi hoặc thiếu thông tin bắt buộc
        CTRL-->>UI: Trả về thông báo lỗi ràng buộc BR02
        UI-->>GVU: Hiển thị cảnh báo yêu cầu điều chỉnh
    else Hợp lệ
        CTRL->>DB: Lưu bản ghi vào KHUNG_BAIHOC (lấy makhung)
        CTRL->>DB: Lưu từng file vào TAILIEU_BAIHOC (makhung = PK, mabaihoc = NULL)
        DB-->>CTRL: Xác nhận lưu thành công chuẩn 1NF
        CTRL-->>UI: Trả về Khung Bài học & danh sách file đã đính kèm
        UI-->>GVU: Cập nhật giao diện thành công
    end
```
*Hình 6‑4. Sơ đồ tuần tự của Phân hệ 1 – Thiết lập Khung Bài học & Tài liệu gốc nhiều file*

---

# Chương 7. THIẾT KẾ CHO PHÂN HỆ 2: KHÁCH ĐĂNG KÝ TƯ VẤN & GIÁO VỤ LIÊN LẠC QUA ZALO / FACEBOOK / SĐT / EMAIL

Phân hệ 2 hiện thực hóa **Chức năng 1 (Báo cáo Tuần 3)** (**Module M2** – Biểu mẫu **`BM-01`**), phục vụ **khách truy cập Web / người quan tâm** để lại thông tin đăng ký tư vấn khóa học (không cần đăng nhập) và giúp **Nhân viên Giáo vụ** chủ động liên hệ tư vấn qua kênh phù hợp (**Zalo / Facebook / SĐT / Email**), ghi nhận kết quả trao đổi (`ghichu_tuvan`), cập nhật trạng thái `Đã liên lạc` và chuyển đổi 1 chạm thành hồ sơ Học viên (`mahv_chuyendoi`).

### 7.1 Sơ đồ chức năng 2
Nhánh chức năng **2. Khách Đăng ký Tư vấn & Giáo vụ Liên lạc Zalo/FB/SĐT/Email** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 7‑1:

```mermaid
flowchart TD
    F2["2. Khách Đăng ký Tư vấn & Giáo vụ<br/>Liên lạc Zalo/FB/SĐT/Email<br/>(Chức năng 1 - BM-01)"]
    F2 --> F2_1["2.1 Khách vào Web nhập TT Đăng ký<br/>tư vấn (Email, FB/Zalo, SĐT) & Câu hỏi"]
    F2 --> F2_2["2.2 Nhân viên Giáo vụ tiếp nhận danh sách<br/>Phiếu trạng thái Chờ liên lạc"]
    F2 --> F2_3["2.3 Liên hệ Zalo/FB/SĐT/Email, ghi chú,<br/>Đã liên lạc & Chuyển đổi Học viên"]
```
*Hình 7‑1. Sơ đồ chức năng Phân hệ 2 – Đăng ký Tư vấn Trực tuyến & Liên lạc lại*

---

### 7.2 Sơ đồ use-case của chức năng 2
Sơ đồ Use-case của Phân hệ **Khách Đăng ký Tư vấn & Giáo vụ Liên lạc** được thể hiện tại Hình 7‑2:

```mermaid
flowchart LR
    KH(["Actor: Học viên / Người quan tâm<br/>(Khách truy cập Web)"])
    GVU(["Actor: Nhân viên Giáo vụ"])

    subgraph UC_CN2["Phân hệ 2: Đăng ký Tư vấn & Giáo vụ Liên lạc (BM-01)"]
        UC2_MAIN(("Quản lý Đăng ký Tư vấn<br/>& Liên lạc Khách hàng"))
        UC2_1(("TraCuuKhoaHocVaLopTuyenSinh"))
        UC2_2(("GuiPhieuDangKyTuVanWeb"))
        UC2_3(("LocPhieuChoLienLacVaLienHeTuVan"))
        UC2_4(("ChuyenDoiPhieuThanhHoSoHocVien"))
    end

    KH --- UC2_MAIN
    GVU --- UC2_MAIN
    UC2_1 -.->|"<<extend>>"| UC2_MAIN
    UC2_2 -.->|"<<extend>>"| UC2_MAIN
    UC2_3 -.->|"<<extend>>"| UC2_MAIN
    UC2_4 -.->|"<<extend>>"| UC2_MAIN
```
*Hình 7‑2. Sơ đồ Use-case của Phân hệ 2*

Bảng 7‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 2 theo đúng quy chuẩn:

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Quản lý Đăng ký Tư vấn & Liên lạc Khách hàng |
| **Actor** | Học viên / Người quan tâm *(Khách truy cập Web)*, Nhân viên Giáo vụ |
| **Mô tả** | Khách truy cập trang Web (chưa cần tài khoản đăng nhập) tra cứu 02 khóa học, giai đoạn/lộ trình và lịch lớp đang tuyển sinh, sau đó gửi `Phiếu Đăng ký Tư vấn (BM-01)` kèm ít nhất 01 kênh liên hệ (`SĐT`, `Email` hoặc `Facebook / Zalo`). Nhân viên Giáo vụ tiếp nhận các phiếu `Chờ liên lạc`, chủ động liên hệ tư vấn qua kênh phù hợp (**Zalo / Facebook / SĐT / Email**), ghi nhận `ghichu_tuvan`, cập nhật `Đã liên lạc` và có thể chuyển đổi 1 chạm sang hồ sơ `HOCVIEN` nếu khách đồng ý đăng ký học. |
| **Pre-conditions** | * Đối với Khách truy cập Web: không yêu cầu đăng nhập.<br>* Đối với Nhân viên Giáo vụ: đã đăng nhập với vai trò `GIAO_VU`. |
| **Post-conditions** | * **Success:** Phiếu `DANGKY_TUVAN` được lưu hợp lệ với trạng thái `Chờ liên lạc` hoặc được cập nhật sang `Đã liên lạc` (kèm `manv_giaovu`, `kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`) và có thể liên kết `mahv_chuyendoi` sang `HOCVIEN`.<br>* **Fail:** Hệ thống từ chối lưu khi thiếu `hoten` hoặc bỏ trống cả 03 kênh liên hệ (`sodienthoai`, `email`, `facebook_zalo`). |
| **Luồng sự kiện chính** | 1. Khách truy cập trang chủ Web hoặc Giáo vụ mở phân hệ **Đăng ký Tư vấn (`BM-01`)**.<br>2. Hệ thống hiển thị thông tin khóa học / lịch lớp đang tuyển sinh (cho Khách) hoặc danh sách hộp thư phiếu tư vấn (cho Giáo vụ).<br>3. Extend Use Case `TraCuuKhoaHocVaLopTuyenSinh`<br>4. Extend Use Case `GuiPhieuDangKyTuVanWeb`<br>5. Extend Use Case `LocPhieuChoLienLacVaLienHeTuVan`<br>6. Extend Use Case `ChuyenDoiPhieuThanhHoSoHocVien`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Hủy / Đóng**.<br>2. Hệ thống đóng biểu mẫu đang mở và giữ nguyên dữ liệu cũ. |
| **`<Extend Use Case>`** | **`TraCuuKhoaHocVaLopTuyenSinh`**<br>1. Khách hoặc Giáo vụ xem thông tin 02 khóa học (`KH-ENG` mốc `450+` / `650+`, `KH-THCB`), lịch mở lớp cố định đang `Đang tuyển sinh` kèm Ca học, Phòng học và `Số chỗ còn trống = siso_toida - siso_hientai`.<br>2. Hệ thống truy vấn dữ liệu từ `KHOAHOC`, `GIAIDOAN_LOTRINH`, `LOPHOC`, `PHONGHOC`, `CAHOC` và hiển thị trực quan. |
| **`<Extend Use Case>`** | **`GuiPhieuDangKyTuVanWeb`** *(Khách truy cập Web)*<br>1. Khách nhập `Họ tên` (`hoten`), nhập ít nhất 01 kênh liên hệ (`sodienthoai`, `email`, hoặc `facebook_zalo`), chọn `Nhu cầu` (`Tìm hiểu khóa học` / `Tư vấn lộ trình TOEIC` / `Tư vấn Tin học VP` / `Hỏi lịch khai giảng`), chọn `Khóa quan tâm` (`makhoahoc_quantam`) & `Giai đoạn/Lộ trình` (`magiaidoan_quantam`, tùy chọn) và nhập câu hỏi (`noidung_cauhoi`).<br>2. Hệ thống kiểm tra ràng buộc `BR11`: `hoten` không rỗng và `sodienthoai IS NOT NULL OR email IS NOT NULL OR facebook_zalo IS NOT NULL`.<br>3. Khách nhấn **Gửi đăng ký tư vấn**.<br>4. Hệ thống tự sinh mã phiếu `TV-2026-xxx`, gán `ngaygui = NOW()`, `trangthai = 'Chờ liên lạc'` và lưu vào bảng `DANGKY_TUVAN`.<br>5. Hệ thống hiển thị thông báo tiếp nhận thành công kèm mã phiếu để khách theo dõi.<br><br>**Rẽ nhánh 1 (Thiếu Họ tên hoặc bỏ trống cả 3 kênh liên hệ – Vi phạm `BR11`):**<br>2.1. Khách để trống `hoten` hoặc không nhập bất kỳ kênh liên hệ nào trong 3 trường (`SĐT`, `Email`, `Facebook/Zalo`).<br>3.1. Hệ thống chặn gửi, hiển thị thông báo *"Vui lòng nhập Họ tên và ít nhất 01 kênh liên hệ (SĐT, Email hoặc Facebook/Zalo) để Giáo vụ liên hệ lại"* và yêu cầu nhập lại bước 1. |
| **`<Extend Use Case>`** | **`LocPhieuChoLienLacVaLienHeTuVan`** *(Nhân viên Giáo vụ)*<br>1. Giáo vụ lọc danh sách `DANGKY_TUVAN` theo trạng thái (`Chờ liên lạc` / `Đã liên lạc`), khóa học quan tâm hoặc khoảng ngày gửi.<br>2. Giáo vụ mở chi tiết phiếu `Chờ liên lạc`, xem kênh khách cung cấp và chủ động liên hệ tư vấn trực tiếp ngoài hệ thống qua **Zalo / Facebook / SĐT / Email**.<br>3. Sau khi tư vấn xong, Giáo vụ chọn `kenh_lienlac` (`Zalo`, `Facebook`, `SĐT`, `Email`), nhập kết quả trao đổi vào `ghichu_tuvan` và nhấn **Xác nhận Đã liên lạc**.<br>4. Hệ thống cập nhật `trangthai = 'Đã liên lạc'`, `manv_giaovu`, `ngaylienlac = NOW()` vào bảng `DANGKY_TUVAN` (`BM-01`).<br><br>**Rẽ nhánh 1 (Chưa chọn kênh đã liên lạc):**<br>3.1. Giáo vụ nhấn xác nhận khi chưa chọn `kenh_lienlac`.<br>4.1. Hệ thống yêu cầu chọn kênh đã liên lạc (`Zalo / Facebook / SĐT / Email`) trước khi hoàn tất. |
| **`<Extend Use Case>`** | **`ChuyenDoiPhieuThanhHoSoHocVien`** *(Nhân viên Giáo vụ)*<br>1. Với phiếu đã tư vấn mà khách đồng ý đăng ký học, Giáo vụ nhấn nút **Chuyển thành Hồ sơ Học viên** ngay trên phiếu `BM-01`.<br>2. Hệ thống tự động nạp sẵn `hoten`, `sodienthoai`, `email` từ `DANGKY_TUVAN` sang biểu mẫu tạo `HOCVIEN` (kiểm tra cảnh báo nếu trùng `sodienthoai` trong `HOCVIEN`, `BR08`).<br>3. Giáo vụ bổ sung thông tin còn thiếu (`ngaysinh`, `gioitinh`, `diachi`) và nhấn **Lưu & Chuyển đổi**.<br>4. Hệ thống tạo tài khoản `NGUOIDUNG` (`HOC_VIEN`), tạo bản ghi `HOCVIEN` (`mand`) và cập nhật `DANGKY_TUVAN.mahv_chuyendoi = mahv` để phục vụ Ghi danh xếp lớp (`BM-05`).<br><br>**Rẽ nhánh 1 (Phiếu đã được chuyển đổi trước đó hoặc trùng SĐT Học viên hiện hữu):**<br>2.1. `mahv_chuyendoi IS NOT NULL` hoặc phát hiện `sodienthoai` đã tồn tại ở hồ sơ `HOCVIEN` cũ.<br>3.1. Hệ thống chặn tạo trùng hoặc hiển thị cảnh báo cho phép Giáo vụ chọn liên kết thẳng tới `mahv` sẵn có. |

*Bảng 7‑1: Mô tả use-case Phân hệ 2 – Đăng ký Tư vấn & Giáo vụ Liên lạc*

---

### 7.3 Sơ đồ dữ liệu của chức năng 2
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 2 bao gồm **06 bảng**: `DANGKY_TUVAN`, `KHOAHOC`, `GIAIDOAN_LOTRINH`, `NHANVIEN_GIAOVU`, `HOCVIEN`, `NGUOIDUNG` (như thể hiện tại Hình 7‑3):

```mermaid
erDiagram
    KHOAHOC ||--o{ DANGKY_TUVAN : "makhoahoc_quantam"
    GIAIDOAN_LOTRINH ||--o{ DANGKY_TUVAN : "magiaidoan_quantam"
    NHANVIEN_GIAOVU ||--o{ DANGKY_TUVAN : "manv_giaovu"
    HOCVIEN ||--o{ DANGKY_TUVAN : "mahv_chuyendoi"
    NGUOIDUNG ||--o| HOCVIEN : "mand (UNIQUE)"
    NGUOIDUNG ||--o| NHANVIEN_GIAOVU : "mand (UNIQUE)"

    DANGKY_TUVAN {
        varchar maphieu PK
        datetime ngaygui
        varchar hoten
        varchar sodienthoai
        varchar email
        varchar facebook_zalo
        varchar kenh_lienlac
        text ghichu_tuvan
        varchar trangthai
    }
```
*Hình 7‑3. Sơ đồ dữ liệu của Phân hệ 2 (Chuẩn 1NF–3NF)*

---

### 7.4 Sơ đồ tuần tự của chức năng 2
Sơ đồ tuần tự mô tả luồng **Khách truy cập Web gửi phiếu đăng ký tư vấn** và **Nhân viên Giáo vụ liên hệ tư vấn – ghi chú – cập nhật `Đã liên lạc` / chuyển đổi Học viên** được thể hiện tại Hình 7‑4:

```mermaid
sequenceDiagram
    autonumber
    actor KH as Khách truy cập Web
    actor GVU as Nhân viên Giáo vụ
    participant UI as Giao diện Tư vấn (BM-01)
    participant CTRL as Dịch vụ Tư vấn & Tuyển sinh
    participant DB as Cơ sở dữ liệu (16 Bảng)

    KH->>UI: Nhập Họ tên, >= 1 kênh (SĐT / Email / FB-Zalo), Khóa quan tâm & Câu hỏi
    UI->>CTRL: Gửi yêu cầu tạo Phiếu đăng ký tư vấn
    CTRL->>CTRL: Kiểm tra CHECK >= 1 kênh liên hệ & Họ tên != rỗng (BR11)
    alt Thiếu Họ tên hoặc bỏ trống cả 3 kênh liên hệ
        CTRL-->>UI: Trả về lỗi thiếu kênh liên hệ
        UI-->>KH: Hiển thị thông báo yêu cầu bổ sung
    else Hợp lệ
        CTRL->>DB: INSERT DANGKY_TUVAN (trangthai = 'Chờ liên lạc')
        DB-->>CTRL: Trả về mã phiếu TV-2026-xxx
        CTRL-->>UI: Xác nhận gửi thành công
        UI-->>KH: Hiển thị mã phiếu TV-2026-xxx
    end

    GVU->>UI: Mở danh sách phiếu 'Chờ liên lạc' & Liên hệ qua Zalo/FB/SĐT/Email
    GVU->>UI: Chọn kenh_lienlac, nhập ghichu_tuvan & bấm Xác nhận Đã liên lạc
    UI->>CTRL: Gửi yêu cầu cập nhật xử lý phiếu tư vấn
    CTRL->>DB: UPDATE DANGKY_TUVAN SET trangthai='Đã liên lạc', manv_giaovu, kenh_lienlac, ngaylienlac, ghichu_tuvan
    DB-->>CTRL: Xác nhận cập nhật thành công
    CTRL-->>UI: Trả về trạng thái mới (kèm tùy chọn Chuyển đổi sang HOCVIEN)
    UI-->>GVU: Hiển thị phiếu 'Đã liên lạc'
```
*Hình 7‑4. Sơ đồ tuần tự của Phân hệ 2 – Tiếp nhận & Xử lý Đăng ký Tư vấn (`BM-01`)*

---

# Chương 8. THIẾT KẾ CHO PHÂN HỆ 3: MỞ LỚP HỌC MỚI VỚI PHÒNG CỐ ĐỊNH, CA CỐ ĐỊNH & GIẢNG VIÊN CỐ ĐỊNH

Phân hệ 3 hiện thực hóa **Chức năng 3 (Báo cáo Tuần 3)** (**Module M3** – Biểu mẫu **`BM-03`**, **`BM-04`**), hỗ trợ Nhân viên Giáo vụ mở lớp học cố định mới (`LOPHOC`) với **04 bước kiểm tra ràng buộc tự động (`Validation 1` $\rightarrow$ `4`)**, tự động suy diễn `Ngày kết thúc` theo tổng số buổi, quản lý vòng đời 04 trạng thái lớp (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`) và sao chép danh sách bài học + tài liệu mẫu (`KHUNG_BAIHOC` $\rightarrow$ `BAIHOC_LOP` & `TAILIEU_BAIHOC`).

### 8.1 Sơ đồ chức năng 3
Nhánh chức năng **3. Mở Lớp học với Phòng cố định, Ca cố định & Giảng viên cố định** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 8‑1:

```mermaid
flowchart TD
    F3["3. Mở Lớp học với Phòng cố định,<br/>Ca cố định & Giảng viên cố định<br/>(Chức năng 3 - BM-03, BM-04)"]
    F3 --> F3_1["3.1 Mở lớp gắn cố định Giai đoạn/Lộ trình -<br/>Phòng học - Ca học - Giảng viên"]
    F3 --> F3_2["3.2 Kiểm tra 4 ràng buộc: Loại Phòng máy,<br/>Sức chứa, Chống trùng Phòng & Giảng viên"]
    F3 --> F3_3["3.3 Tự động tính Ngày kết thúc &<br/>Sao chép Bài học - Tài liệu Buổi 1..N"]
```
*Hình 8‑1. Sơ đồ chức năng Phân hệ 3 – Mở Lớp học Cố định*

---

### 8.2 Sơ đồ use-case của chức năng 3
Sơ đồ Use-case của Phân hệ **Mở Lớp học Cố định & Phân công Giảng dạy** được thể hiện tại Hình 8‑2:

```mermaid
flowchart LR
    GVU(["Actor: Nhân viên Giáo vụ"])
    GV(["Actor: Giảng viên"])

    subgraph UC_CN3["Phân hệ 3: Mở Lớp học Cố định (BM-03, BM-04)"]
        UC3_MAIN(("Mở Lớp học Cố định &<br/>Phân công Giảng dạy"))
        UC3_1(("MoLopHocCoDinhVaTinhNgayKetThuc"))
        UC3_2(("KiemTra4RangBuocMoLop"))
        UC3_3(("SaoChepBaiHocVaTaiLieuBuoi1DenN"))
        UC3_4(("CapNhatTrangThaiVaXemLichLop"))
    end

    GVU --- UC3_MAIN
    GV --- UC3_4
    UC3_1 -.->|"<<extend>>"| UC3_MAIN
    UC3_2 -.->|"<<extend>>"| UC3_MAIN
    UC3_3 -.->|"<<extend>>"| UC3_MAIN
    UC3_4 -.->|"<<extend>>"| UC3_MAIN
```
*Hình 8‑2. Sơ đồ Use-case của Phân hệ 3*

Bảng 8‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 3 theo đúng quy chuẩn (bao gồm các rẽ nhánh kiểm tra `Validation 1` $\rightarrow$ `4`):

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Mở Lớp học Cố định & Phân công Giảng dạy |
| **Actor** | Nhân viên Giáo vụ, Giảng viên *(xem lịch dạy cố định)* |
| **Mô tả** | Nhân viên Giáo vụ khởi tạo lớp học mới (`LOPHOC`) gắn kết cố định 01 `Giai đoạn / Lộ trình` (`magiaidoan`), 01 `Phòng học cố định` (`maphong`), 01 `Ca học cố định` (`macahoc`) và 01 `Giảng viên phụ trách` (`magv`) xuyên suốt khóa học. Hệ thống tự động kiểm tra đủ **04 ràng buộc (`Validation 1 -> 4`)**, suy diễn `ngayketthuc`, khởi tạo lịch `BAIHOC_LOP` ($1..N$) kèm bản sao liên kết `TAILIEU_BAIHOC` và xuất bảng phân bổ `BM-03`, `BM-04`. |
| **Pre-conditions** | Actor đã đăng nhập với vai trò `GIAO_VU` (để mở lớp/cập nhật) hoặc `GIANG_VIEN` (để xem lịch); các danh mục `GIAIDOAN_LOTRINH`, `PHONGHOC`, `CAHOC`, `GIANGVIEN`, `KHUNG_BAIHOC` đã được thiết lập ở Phân hệ 1. |
| **Post-conditions** | * **Success:** Bản ghi `LOPHOC` (trạng thái `Đang tuyển sinh`, `siso_hientai = 0`) cùng danh sách $N$ bản ghi `BAIHOC_LOP` và liên kết `TAILIEU_BAIHOC` được lưu vào CSDL.<br>* **Fail:** Hệ thống chặn lưu lớp nếu vi phạm bất kỳ ràng buộc nào trong `Validation 1 -> 4` và thông báo chi tiết nguyên nhân. |
| **Luồng sự kiện chính** | 1. Nhân viên Giáo vụ chọn chức năng **Mở Lớp học Cố định**.<br>2. Hệ thống hiển thị danh sách lớp học hiện có và biểu mẫu khởi tạo lớp học mới.<br>3. Extend Use Case `MoLopHocCoDinhVaTinhNgayKetThuc`<br>4. Extend Use Case `KiemTra4RangBuocMoLop`<br>5. Extend Use Case `SaoChepBaiHocVaTaiLieuBuoi1DenN`<br>6. Extend Use Case `CapNhatTrangThaiVaXemLichLop`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Hủy / Đóng**.<br>2. Hệ thống hủy phiên nhập liệu và quay về danh sách lớp học. |
| **`<Extend Use Case>`** | **`MoLopHocCoDinhVaTinhNgayKetThuc`**<br>1. Giáo vụ nhập `malop`, `tenlop`, chọn `Giai đoạn / Lộ trình` (`magiaidoan`: `GD-ENG-450` 24 buổi, `GD-ENG-650` 30 buổi hoặc `LT-THCB` 18 buổi), chọn `Ca học cố định` (`macahoc`), chọn `Phòng học cố định` (`maphong`), chọn `Giảng viên` (`magv`), nhập `ngaykhaigiang` và `siso_toida`.<br>2. Dựa trên `ngaykhaigiang`, `GIAIDOAN_LOTRINH.sobuoi` và tổ hợp thứ của `CAHOC.cacthu`, hệ thống tự động tính `ngayketthuc` dự kiến (cho phép Giáo vụ chỉnh tay nếu vướng ngày nghỉ lễ, `BR03`).<br>3. Giáo vụ nhấn **Kiểm tra & Lưu mở lớp**. |
| **`<Extend Use Case>`** | **`KiemTra4RangBuocMoLop`** *(Validation 1 $\rightarrow$ 4)*<br>1. Hệ thống tự động kiểm tra tuần tự 04 điều kiện trước khi ghi `LOPHOC`:<br>   * *Validation 1 (`BR04`):* Nếu `KHOAHOC.hedaotao == 'TIN_HOC_VP'` thì `PHONGHOC.loaiphong` phải bằng `'PHONG_MAY'`.<br>   * *Validation 2 (`BR05`):* `LOPHOC.siso_toida <= PHONGHOC.succhua`.<br>   * *Validation 3 (`BR06`):* Không tồn tại lớp khác có `trangthai IN ('Đang tuyển sinh', 'Đang học')` trùng `(maphong, macahoc)` trong khoảng `[ngaykhaigiang, ngayketthuc]` giao nhau.<br>   * *Validation 4 (`BR07`):* `GIANGVIEN.chuyenmon` khớp với `hedaotao` (`TIENG_ANH` / `TIN_HOC`) và giảng viên không dạy lớp khác đang hoạt động trùng `macahoc` trong thời gian giao nhau.<br><br>**Rẽ nhánh 1 (Vi phạm Validation 1 – Sai loại phòng cho lớp Tin học):**<br>1.1. Lớp `KH-THCB` được xếp vào `PHONG_LT`.<br>1.2. Hệ thống chặn lưu và báo lỗi: *"Lớp Tin học văn phòng bắt buộc phải xếp vào Phòng Máy tính (`PHONG_MAY`)"*.<br><br>**Rẽ nhánh 2 (Vi phạm Validation 2 – Vượt sức chứa phòng):**<br>2.1. Giáo vụ nhập `siso_toida > PHONGHOC.succhua` (ví dụ `30 > 25`).<br>2.2. Hệ thống chặn lưu và báo lỗi: *"Sĩ số tối đa của lớp không được vượt quá sức chứa của phòng học"*.<br><br>**Rẽ nhánh 3 (Vi phạm Validation 3 – Trùng Phòng học cố định cùng Ca học):**<br>3.1. Phòng học đã có lớp hoạt động ở cùng `macahoc` trong thời gian giao nhau.<br>3.2. Hệ thống chỉ rõ mã lớp đang trùng phòng/ca và chặn mở lớp.<br><br>**Rẽ nhánh 4 (Vi phạm Validation 4 – Sai Tổ chuyên môn hoặc Trùng lịch Giảng viên):**<br>4.1. Giảng viên khác chuyên môn hoặc đang dạy lớp khác cùng `macahoc` trong thời gian giao nhau.<br>4.2. Hệ thống báo rõ lý do vi phạm chuyên môn hoặc mã lớp bị trùng lịch giảng viên. |
| **`<Extend Use Case>`** | **`SaoChepBaiHocVaTaiLieuBuoi1DenN`**<br>1. Ngay sau khi lưu `LOPHOC` hợp lệ, hệ thống đọc toàn bộ danh sách `KHUNG_BAIHOC` thuộc `magiaidoan` tương ứng.<br>2. Với từng buổi `1..N`, hệ thống tính `ngayhoc_dukien` theo lịch `CAHOC` và tạo bản ghi tương ứng trong `BAIHOC_LOP`.<br>3. Với mỗi tệp tài liệu mẫu gắn `makhung` trong `TAILIEU_BAIHOC`, hệ thống sao chép liên kết sang `mabaihoc` mới (`makhung = NULL, mabaihoc = PK_moi`).<br>4. Hệ thống trả về thông báo mở lớp thành công và xuất dữ liệu `BM-03`, `BM-04`. |
| **`<Extend Use Case>`** | **`CapNhatTrangThaiVaXemLichLop`**<br>1. Giáo vụ cập nhật chuyển đổi trạng thái vòng đời lớp (`Đang tuyển sinh` $\rightarrow$ `Đang học` $\rightarrow$ `Đã kết thúc`, hoặc `Đã hủy` nếu hủy mở lớp).<br>2. Giảng viên đăng nhập xem danh sách lớp được phân công kèm phòng cố định, ca cố định và lịch học $1..N$ buổi. |

*Bảng 8‑1: Mô tả use-case Phân hệ 3 – Mở Lớp học Cố định*

---

### 8.3 Sơ đồ dữ liệu của chức năng 3
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 3 bao gồm **09 bảng**: `KHOAHOC`, `GIAIDOAN_LOTRINH`, `PHONGHOC`, `CAHOC`, `GIANGVIEN`, `LOPHOC`, `KHUNG_BAIHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC` (như thể hiện tại Hình 8‑3):

```mermaid
erDiagram
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "co_giai_doan"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "mo_lop_theo"
    PHONGHOC ||--o{ LOPHOC : "xep_co_dinh"
    CAHOC ||--o{ LOPHOC : "hoc_co_dinh"
    GIANGVIEN ||--o{ LOPHOC : "giang_day_co_dinh"
    GIAIDOAN_LOTRINH ||--|{ KHUNG_BAIHOC : "gom_khung"
    LOPHOC ||--|{ BAIHOC_LOP : "trien_khai_buoi"
    KHUNG_BAIHOC ||--o{ BAIHOC_LOP : "sao_chep_tu"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "ke_thua_tai_lieu"
```
*Hình 8‑3. Sơ đồ dữ liệu của Phân hệ 3 (Chuẩn 1NF–3NF)*

---

### 8.4 Sơ đồ tuần tự của chức năng 3
Sơ đồ tuần tự mô tả luồng Giáo vụ **Mở lớp học cố định**, **kiểm tra 4 ràng buộc** và **tự động sao chép khung bài học + tài liệu** được thể hiện tại Hình 8‑4:

```mermaid
sequenceDiagram
    autonumber
    actor GVU as Nhân viên Giáo vụ
    participant UI as Giao diện Mở Lớp (BM-03, BM-04)
    participant CTRL as Dịch vụ Quản lý Lớp học
    participant DB as Cơ sở dữ liệu (16 Bảng)

    GVU->>UI: Chọn Giai đoạn/Lộ trình, Phòng, Ca, Giảng viên, Ngày khai giảng, Sĩ số tối đa
    UI->>CTRL: Yêu cầu tính Ngày kết thúc dự kiến
    CTRL-->>UI: Trả về ngayketthuc dự kiến (cho phép chỉnh tay nếu trùng lễ)
    GVU->>UI: Nhấn Lưu Mở Lớp
    UI->>CTRL: Gửi yêu cầu kiểm tra 4 Validation & Tạo lớp
    CTRL->>DB: Truy vấn PHONGHOC, GIANGVIEN & các LOPHOC đang hoạt động
    DB-->>CTRL: Trả về dữ liệu kiểm tra xung đột
    CTRL->>CTRL: Kiểm tra Validation 1..4 (BR04, BR05, BR06, BR07)

    alt Vi phạm bất kỳ Validation 1..4 nào
        CTRL-->>UI: Trả về mã lỗi & nguyên nhân cụ thể (Phòng/Sức chứa/Trùng lịch)
        UI-->>GVU: Hiển thị cảnh báo chặn mở lớp
    else Thỏa mãn cả 4 Validation
        CTRL->>DB: INSERT LOPHOC (trangthai='Đang tuyển sinh', siso_hientai=0)
        CTRL->>DB: Sao chép KHUNG_BAIHOC -> BAIHOC_LOP (Buổi 1..N) & nhân bản liên kết TAILIEU_BAIHOC
        DB-->>CTRL: Xác nhận mở lớp & khởi tạo buổi học thành công
        CTRL-->>UI: Trả về thông tin lớp mới & BM-03, BM-04
        UI-->>GVU: Thông báo mở lớp thành công
    end
```
*Hình 8‑4. Sơ đồ tuần tự của Phân hệ 3 – Mở Lớp học Cố định & Kiểm tra 4 Ràng buộc*

---

# Chương 9. THIẾT KẾ CHO PHÂN HỆ 4: QUẢN LÝ HỒ SƠ HỌC VIÊN & GHI DANH XẾP LỚP CHÍNH THỨC

Phân hệ 4 hiện thực hóa **Chức năng 4 (Báo cáo Tuần 3)** (**Module M4** – Biểu mẫu **`BM-05`**), hỗ trợ Nhân viên Giáo vụ quản lý hồ sơ cá nhân Học viên (`HOCVIEN` kèm tự động cấp tài khoản `NGUOIDUNG` qua `mand`), thực hiện ghi danh xếp lớp với **03 bước kiểm tra ràng buộc (`Validation 1` $\rightarrow$ `3`)**, xuất `Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)` và xử lý cập nhật trạng thái `Bảo lưu` / `Đã hủy` tự động hoàn trả sĩ số lớp (`-1`).

### 9.1 Sơ đồ chức năng 4
Nhánh chức năng **4. Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp chính thức** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 9‑1:

```mermaid
flowchart TD
    F4["4. Quản lý Hồ sơ Học viên &<br/>Ghi danh Xếp lớp chính thức<br/>(Chức năng 4 - BM-05)"]
    F4 --> F4_1["4.1 Tiếp nhận & Quản lý Hồ sơ<br/>cá nhân Học viên (cảnh báo trùng SĐT)"]
    F4 --> F4_2["4.2 Kiểm tra 3 ràng buộc: Còn chỗ trống,<br/>Không trùng lặp & Không trùng Ca học"]
    F4 --> F4_3["4.3 Lập Phiếu Ghi danh (BM-05), Tăng sĩ số<br/>& Giảm sĩ số khi Bảo lưu / Hủy"]
```
*Hình 9‑1. Sơ đồ chức năng Phân hệ 4 – Ghi danh Xếp lớp Học viên*

---

### 9.2 Sơ đồ use-case của chức năng 4
Sơ đồ Use-case của Phân hệ **Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp** được thể hiện tại Hình 9‑2:

```mermaid
flowchart LR
    GVU(["Actor: Nhân viên Giáo vụ"])
    HV(["Actor: Học viên / Người quan tâm"])

    subgraph UC_CN4["Phân hệ 4: Quản lý Hồ sơ Học viên & Ghi danh (BM-05)"]
        UC4_MAIN(("Quản lý Hồ sơ Học viên<br/>& Ghi danh Xếp lớp"))
        UC4_1(("TaoHoSoHocVienVaCapTaiKhoan"))
        UC4_2(("KiemTra3RangBuocGhiDanh"))
        UC4_3(("LapPhieuGhiDanhVaTangSiSo"))
        UC4_4(("CapNhatBaoLuuHuyGhiDanh"))
        UC4_5(("XemPhieuGhiDanhVaLichHoc"))
    end

    GVU --- UC4_MAIN
    HV --- UC4_5
    UC4_1 -.->|"<<extend>>"| UC4_MAIN
    UC4_2 -.->|"<<extend>>"| UC4_MAIN
    UC4_3 -.->|"<<extend>>"| UC4_MAIN
    UC4_4 -.->|"<<extend>>"| UC4_MAIN
    UC4_5 -.->|"<<extend>>"| UC4_MAIN
```
*Hình 9‑2. Sơ đồ Use-case của Phân hệ 4*

Bảng 9‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 4 theo đúng quy chuẩn (bao gồm các rẽ nhánh kiểm tra `Validation 1` $\rightarrow$ `3` và cảnh báo trùng SĐT):

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp |
| **Actor** | Nhân viên Giáo vụ, Học viên *(xem phiếu ghi danh & lịch học cố định)* |
| **Mô tả** | Nhân viên Giáo vụ tạo mới hoặc chọn hồ sơ Học viên (`HOCVIEN`, tự động sinh tài khoản `NGUOIDUNG` gắn vào `mand`), chọn lớp học đang tuyển sinh (`LOPHOC`) để xếp lớp. Hệ thống tự động kiểm tra **03 ràng buộc (`Validation 1 -> 3`)**, sinh `Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)`, tăng `siso_hientai + 1`, đồng thời hỗ trợ chuyển trạng thái `Bảo lưu` / `Đã hủy` (tự động giảm `siso_hientai - 1`). |
| **Pre-conditions** | Actor đã đăng nhập với vai trò `GIAO_VU` (thực hiện ghi danh/bảo lưu/hủy) hoặc `HOC_VIEN` (xem phiếu ghi danh & lịch học); lớp học được chọn phải có trạng thái `Đang tuyển sinh`. |
| **Post-conditions** | * **Success:** Hồ sơ `HOCVIEN`, tài khoản `NGUOIDUNG` và phiếu `GHIDANH` được lưu hợp lệ; `LOPHOC.siso_hientai` được đồng bộ chính xác (`+1` khi ghi danh, `-1` khi bảo lưu/hủy).<br>* **Fail:** Hệ thống chặn ghi danh khi vi phạm `Validation 1 -> 3` và thông báo rõ nguyên nhân. |
| **Luồng sự kiện chính** | 1. Nhân viên Giáo vụ chọn phân hệ **Ghi danh Xếp lớp (`BM-05`)**.<br>2. Hệ thống hiển thị danh sách học viên, danh sách lớp đang tuyển sinh (kèm số chỗ trống) và danh sách phiếu ghi danh.<br>3. Extend Use Case `TaoHoSoHocVienVaCapTaiKhoan`<br>4. Extend Use Case `KiemTra3RangBuocGhiDanh`<br>5. Extend Use Case `LapPhieuGhiDanhVaTangSiSo`<br>6. Extend Use Case `CapNhatBaoLuuHuyGhiDanh`<br>7. Extend Use Case `XemPhieuGhiDanhVaLichHoc`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Đóng / Thoát**.<br>2. Hệ thống quay về trang chủ làm việc mà không làm thay đổi dữ liệu. |
| **`<Extend Use Case>`** | **`TaoHoSoHocVienVaCapTaiKhoan`**<br>1. Giáo vụ chọn học viên đã có trong danh sách hoặc nhấn **Tạo mới Học viên** (nhập `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai` bắt buộc `NOT NULL`, `email`, `diachi`).<br>2. Hệ thống kiểm tra `sodienthoai` trên bảng `HOCVIEN` (`BR08`): nếu SĐT đã tồn tại ở hồ sơ khác, hiển thị cảnh báo cho Giáo vụ kiểm tra để tránh tạo trùng hồ sơ.<br>3. Nếu tạo mới, hệ thống tự động sinh bản ghi `NGUOIDUNG` (`vaitro = 'HOC_VIEN'`) và lưu `HOCVIEN` với `mand` (`UNIQUE`).<br><br>**Rẽ nhánh 1 (Thiếu Số điện thoại hoặc Họ tên):**<br>2.1. Giáo vụ bỏ trống `hoten` hoặc `sodienthoai`.<br>3.1. Hệ thống chặn lưu và yêu cầu nhập đủ thông tin bắt buộc. |
| **`<Extend Use Case>`** | **`KiemTra3RangBuocGhiDanh`** *(Validation 1 $\rightarrow$ 3)*<br>1. Giáo vụ chọn Học viên (`mahv`) và Lớp học đang tuyển sinh (`malop`).<br>2. Hệ thống tự động kiểm tra 03 ràng buộc:<br>   * *Validation 1 (`BR08`):* `LOPHOC.trangthai == 'Đang tuyển sinh'` và `siso_hientai < siso_toida`.<br>   * *Validation 2 (`BR09`):* Học viên chưa có phiếu `GHIDANH` hiệu lực (`trangthai IN ('Đang học', 'Hoàn thành')`) trong chính lớp `malop` này.<br>   * *Validation 3 (`BR10`):* Học viên không có phiếu `GHIDANH.trangthai = 'Đang học'` tại bất kỳ lớp học khác đang hoạt động nào có cùng `macahoc` và khoảng thời gian `[ngaykhaigiang, ngayketthuc]` giao nhau.<br><br>**Rẽ nhánh 1 (Vi phạm Validation 1 – Lớp đã đủ sĩ số):**<br>2.1. `siso_hientai >= siso_toida` (ví dụ `25/25`).<br>2.2. Hệ thống chặn ghi danh và báo lỗi: *"Lớp học đã đủ sĩ số tối đa, không thể xếp thêm học viên"*.<br><br>**Rẽ nhánh 2 (Vi phạm Validation 2 – Ghi danh trùng lặp trong cùng lớp):**<br>3.1. Học viên đã có phiếu hiệu lực trong lớp `malop`.<br>3.2. Hệ thống chặn lưu và báo lỗi: *"Học viên đã được ghi danh vào lớp học này trước đó"*.<br><br>**Rẽ nhánh 3 (Vi phạm Validation 3 – Trùng Ca học cố định với lớp khác đang học):**<br>4.1. Học viên đang theo học lớp khác có cùng `macahoc` trong thời gian giao nhau.<br>4.2. Hệ thống chặn lưu và chỉ rõ mã lớp bị trùng: *"Học viên bị trùng lịch Ca học cố định với lớp [Mã lớp]"*. |
| **`<Extend Use Case>`** | **`LapPhieuGhiDanhVaTangSiSo`**<br>1. Khi thỏa mãn cả 03 Validation, Giáo vụ nhấn **Xác nhận Ghi danh**.<br>2. Hệ thống sinh mã phiếu `GD-2026-xxxx`, lưu `GHIDANH` (`ngaydangky = NOW()`, `trangthai = 'Đang học'`), tự động cập nhật `LOPHOC.siso_hientai = siso_hientai + 1` và xuất `Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)` kèm xác nhận `[x] Sĩ số hợp lệ` và `[x] Không trùng Ca học cố định`. |
| **`<Extend Use Case>`** | **`CapNhatBaoLuuHuyGhiDanh`**<br>1. Giáo vụ chọn phiếu `GHIDANH` đang ở trạng thái `Đang học` của học viên xin nghỉ/chuyển ca, chọn cập nhật sang `Bảo lưu` hoặc `Đã hủy` và nhập lý do (`ghichu`).<br>2. Hệ thống cập nhật `GHIDANH.trangthai` và tự động trừ `LOPHOC.siso_hientai = siso_hientai - 1` (đảm bảo `>= 0`) để hoàn trả chỗ trống cho lớp.<br><br>**Rẽ nhánh 1 (Phiếu không ở trạng thái `Đang học`):**<br>1.1. Phiếu đã ở trạng thái `Bảo lưu`, `Đã hủy` hoặc `Hoàn thành`.<br>1.2. Hệ thống không trừ trùng sĩ số lần hai. |
| **`<Extend Use Case>`** | **`XemPhieuGhiDanhVaLichHoc`** *(Học viên)*<br>1. Học viên đăng nhập vào tài khoản cá nhân.<br>2. Hệ thống truy vấn `GHIDANH` kết nối `LOPHOC`, `GIAIDOAN_LOTRINH`, `KHOAHOC`, `PHONGHOC`, `CAHOC`, `GIANGVIEN` để hiển thị phiếu ghi danh và thời khóa biểu cố định của học viên. |

*Bảng 9‑1: Mô tả use-case Phân hệ 4 – Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp*

---

### 9.3 Sơ đồ dữ liệu của chức năng 4
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 4 bao gồm **08 bảng**: `NGUOIDUNG`, `HOCVIEN`, `GHIDANH`, `LOPHOC`, `GIAIDOAN_LOTRINH`, `KHOAHOC`, `PHONGHOC`, `CAHOC` (như thể hiện tại Hình 9‑3):

```mermaid
erDiagram
    NGUOIDUNG ||--o| HOCVIEN : "mand (UNIQUE)"
    HOCVIEN ||--o{ GHIDANH : "dang_ky_hoc"
    LOPHOC ||--o{ GHIDANH : "tiep_nhan_hv"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "thuoc_lo_trinh"
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "gom_giai_doan"
    PHONGHOC ||--o{ LOPHOC : "hoc_tai_phong"
    CAHOC ||--o{ LOPHOC : "xep_theo_ca"
```
*Hình 9‑3. Sơ đồ dữ liệu của Phân hệ 4 (Chuẩn 1NF–3NF)*

---

### 9.4 Sơ đồ tuần tự của chức năng 4
Sơ đồ tuần tự mô tả luồng Giáo vụ **kiểm tra 3 ràng buộc ghi danh**, **lập phiếu `GHIDANH` (`BM-05`)** và **tự động cập nhật sĩ số lớp** được thể hiện tại Hình 9‑4:

```mermaid
sequenceDiagram
    autonumber
    actor GVU as Nhân viên Giáo vụ
    participant UI as Giao diện Ghi danh Xếp lớp (BM-05)
    participant CTRL as Dịch vụ Ghi danh & Học vụ
    participant DB as Cơ sở dữ liệu (16 Bảng)

    GVU->>UI: Chọn/Tạo Học viên (mahv) & Chọn Lớp đang tuyển sinh (malop)
    UI->>CTRL: Gửi yêu cầu kiểm tra 3 Validation & Ghi danh
    CTRL->>DB: Truy vấn LOPHOC (siso_hientai, siso_toida) & các GHIDANH hiệu lực của Học viên
    DB-->>CTRL: Trả về thông tin lớp & lịch các lớp học viên đang học
    CTRL->>CTRL: Kiểm tra Validation 1 (Còn chỗ), Validation 2 (Không trùng lớp), Validation 3 (Không trùng Ca)

    alt Vi phạm bất kỳ Validation 1..3 nào
        CTRL-->>UI: Trả về lỗi cụ thể (Lớp đầy / Đã ghi danh / Trùng Ca với lớp [X])
        UI-->>GVU: Hiển thị cảnh báo chặn ghi danh
    else Thỏa mãn cả 3 Validation
        CTRL->>DB: INSERT GHIDANH (trangthai='Đang học')
        CTRL->>DB: UPDATE LOPHOC SET siso_hientai = siso_hientai + 1
        DB-->>CTRL: Xác nhận lưu phiếu & cập nhật sĩ số thành công
        CTRL-->>UI: Trả về Phiếu Ghi danh BM-05 (GD-2026-xxxx)
        UI-->>GVU: Hiển thị & Cho phép in/xuất Phiếu Ghi danh BM-05
    end
```
*Hình 9‑4. Sơ đồ tuần tự của Phân hệ 4 – Ghi danh Xếp lớp Học viên (`BM-05`)*

---

# Chương 10. THIẾT KẾ CHO PHÂN HỆ 5: QUẢN LÝ BÀI HỌC, ĐA FILE TÀI LIỆU & GIAO – NỘP/NỘP LẠI – NHẬN XÉT BÀI TẬP (LMS)

Phân hệ 5 hiện thực hóa **Chức năng 5, 6, 7 (Báo cáo Tuần 3)** (**Module M5** – Biểu mẫu **`BM-02`** Phần B, **`BM-06`**), cung cấp không gian hỗ trợ dạy – học trực tuyến gắn liền với từng lớp học chính thức: Giảng viên cập nhật bài học & đính kèm nhiều tệp tài liệu theo buổi (`BAIHOC_LOP`, `TAILIEU_BAIHOC`); giao bài tập rèn luyện theo buổi (`BAITAP` gắn `mabaihoc`); Học viên nộp hoặc nộp lại file bài làm trực tuyến (`BAINOP_HV`) khi chưa được chấm; hệ thống tự động phân loại `Đúng hạn` / `Trễ hạn` (tính động `Quá hạn` qua `GHIDANH LEFT JOIN BAINOP_HV`); và Giảng viên ghi nhận xét sửa bài chi tiết (`nhanxet_gv`).

### 10.1 Sơ đồ chức năng 5
Nhánh chức năng **5. Quản lý Bài học, Đa file Tài liệu & Giao – Nộp/Nộp lại – Nhận xét Bài tập (LMS)** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 10‑1:

```mermaid
flowchart TD
    F5["5. Quản lý Bài học, Đa file Tài liệu &<br/>Giao - Nộp/Nộp lại - Nhận xét BT<br/>(Chức năng 5, 6, 7 - BM-02, BM-06)"]
    F5 --> F5_1["5.1 Cập nhật Bài học & Đăng tải<br/>đa file Tài liệu theo từng Buổi (CN5)"]
    F5 --> F5_2["5.2 Học viên xem Bài học &<br/>Tải các file tài liệu theo buổi (CN5)"]
    F5 --> F5_3["5.3 Giảng viên giao Bài tập rèn luyện<br/>theo buổi kèm Hạn nộp (CN6)"]
    F5 --> F5_4["5.4 Học viên nộp / nộp lại File bài làm<br/>(Đúng hạn / Trễ hạn, Quá hạn động) (CN6)"]
    F5 --> F5_5["5.5 Giảng viên chấm bài & Ghi nhận xét<br/>sửa bài chi tiết cho Học viên (CN7)"]
```
*Hình 10‑1. Sơ đồ chức năng Phân hệ 5 – Bài học, Tài liệu & Bài tập LMS*

---

### 10.2 Sơ đồ use-case của chức năng 5
Sơ đồ Use-case của Phân hệ **Quản lý Bài học, Tài liệu & Giao – Nộp – Nhận xét Bài tập** được thể hiện tại Hình 10‑2:

```mermaid
flowchart LR
    GV(["Actor: Giảng viên"])
    HV(["Actor: Học viên"])

    subgraph UC_CN5["Phân hệ 5: Bài học, Tài liệu & Bài tập LMS (BM-02, BM-06)"]
        UC5_MAIN(("Hỗ trợ Dạy - Học &<br/>Bài tập rèn luyện (LMS)"))
        UC5_1(("CapNhatBaiHocVaDangDaFileTaiLieu"))
        UC5_2(("XemBaiHocVaTaiTaiLieuBuoiHoc"))
        UC5_3(("GiaoBaiTapRenLuyenTheoBuoi"))
        UC5_4(("NopVaNopLaiBaiTapTrucTuyen"))
        UC5_5(("ChamBaiVaGhiNhanXetSuaBai"))
    end

    GV --- UC5_MAIN
    HV --- UC5_MAIN
    UC5_1 -.->|"<<extend>>"| UC5_MAIN
    UC5_2 -.->|"<<extend>>"| UC5_MAIN
    UC5_3 -.->|"<<extend>>"| UC5_MAIN
    UC5_4 -.->|"<<extend>>"| UC5_MAIN
    UC5_5 -.->|"<<extend>>"| UC5_MAIN
```
*Hình 10‑2. Sơ đồ Use-case của Phân hệ 5*

Bảng 10‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 5 theo đúng quy chuẩn (bao gồm các rẽ nhánh phân quyền, hạn nộp và khóa nộp lại sau khi đã nhận xét):

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Hỗ trợ Dạy – Học & Bài tập rèn luyện theo buổi (LMS) |
| **Actor** | Giảng viên, Học viên |
| **Mô tả** | Hỗ trợ Giảng viên quản lý nội dung bài học từng buổi (`BAIHOC_LOP`), đính kèm nhiều tệp học liệu vào `TAILIEU_BAIHOC`, giao bài tập rèn luyện (`BAITAP` nối trực tiếp `mabaihoc` $\rightarrow$ `BAIHOC_LOP`), chấm và ghi nhận xét sửa bài chi tiết (`nhanxet_gv`). Đồng thời cho phép Học viên xem bài học, tải tài liệu, nộp/nộp lại bài làm trực tuyến (`BAINOP_HV`) và xem lời nhận xét sửa bài (`BM-06`). |
| **Pre-conditions** | * Giảng viên đăng nhập (`GIANG_VIEN`) và phải là giảng viên được phân công phụ trách lớp (`LOPHOC.magv`, `BR12`).<br>* Học viên đăng nhập (`HOC_VIEN`) và phải có phiếu ghi danh hiệu lực trong lớp (`GHIDANH`, `BR12`). |
| **Post-conditions** | * **Success:** Nội dung buổi học, danh sách nhiều tệp tài liệu, bài tập rèn luyện, bài nộp của học viên (`Đúng hạn` / `Trễ hạn`) và nhận xét chi tiết của giảng viên được lưu đồng bộ vào CSDL.<br>* **Fail:** Chặn truy cập trái lớp, chặn nộp lại khi giảng viên đã chấm nhận xét, hoặc báo lỗi thiếu tệp/hạn nộp. |
| **Luồng sự kiện chính** | 1. Giảng viên hoặc Học viên chọn lớp học phụ trách / đang theo học.<br>2. Hệ thống hiển thị không gian lớp học theo trình tự `Buổi 1` $\rightarrow$ `Buổi N` (`BAIHOC_LOP`).<br>3. Extend Use Case `CapNhatBaiHocVaDangDaFileTaiLieu`<br>4. Extend Use Case `XemBaiHocVaTaiTaiLieuBuoiHoc`<br>5. Extend Use Case `GiaoBaiTapRenLuyenTheoBuoi`<br>6. Extend Use Case `NopVaNopLaiBaiTapTrucTuyen`<br>7. Extend Use Case `ChamBaiVaGhiNhanXetSuaBai`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Quay lại danh sách lớp**.<br>2. Hệ thống đóng màn hình chi tiết buổi học và trở về trang lớp học. |
| **`<Extend Use Case>`** | **`CapNhatBaiHocVaDangDaFileTaiLieu`** *(Giảng viên – Chức năng 5)*<br>1. Giảng viên chọn một buổi học thuộc `BAIHOC_LOP` của lớp mình phụ trách, chỉnh sửa `tenbaihoc`, `tomtat_noidung`, `ngayhoc_thucte` và chọn tải lên một hoặc nhiều tệp tài liệu (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`).<br>2. Hệ thống kiểm tra định dạng tệp hợp lệ (`NFR05`) và quyền phụ trách lớp (`BR12`).<br>3. Giảng viên nhấn **Lưu Bài học & Tài liệu**.<br>4. Hệ thống cập nhật `BAIHOC_LOP` và thêm từng tệp vào `TAILIEU_BAIHOC` với `makhung = NULL, mabaihoc = PK` (Exclusive Arc chuẩn 1NF).<br><br>**Rẽ nhánh 1 (Không phải Giảng viên phụ trách lớp – Vi phạm `BR12`):**<br>2.1. `LOPHOC.magv != magv_dang_nhap`.<br>3.1. Hệ thống từ chối quyền chỉnh sửa và chỉ hiển thị ở chế độ xem (hoặc ẩn nút thao tác). |
| **`<Extend Use Case>`** | **`XemBaiHocVaTaiTaiLieuBuoiHoc`** *(Học viên – Chức năng 5)*<br>1. Học viên mở chi tiết buổi học trong lớp đã ghi danh.<br>2. Hệ thống truy vấn `BAIHOC_LOP` và toàn bộ các bản ghi `TAILIEU_BAIHOC` gắn `mabaihoc` để hiển thị nội dung cùng danh sách tệp tải về.<br>3. Học viên nhấn vào từng tệp (ví dụ file nghe `.mp3` và đề đọc `.pdf`) để tải về máy ôn tập. |
| **`<Extend Use Case>`** | **`GiaoBaiTapRenLuyenTheoBuoi`** *(Giảng viên – Chức năng 6 – `BM-06` Phần A)*<br>1. Tại buổi học tương ứng (`mabaihoc`), Giảng viên nhấn **Giao bài tập**, nhập `mabaitap`, `tenbaitap`, `loai_baitap`, `noidung_yeucau`, đính kèm `file_dinhkem` (nếu có) và thiết lập `hannop` (Deadline).<br>2. Hệ thống kiểm tra `tenbaitap` không rỗng, `hannop >= ngaygiao`.<br>3. Giảng viên nhấn **Phát hành Bài tập**.<br>4. Hệ thống lưu vào bảng `BAITAP` gắn trực tiếp `mabaihoc -> BAIHOC_LOP`.<br><br>**Rẽ nhánh 1 (Hạn nộp nhỏ hơn thời điểm giao bài):**<br>2.1. `hannop < NOW()`.<br>3.1. Hệ thống cảnh báo hạn nộp không hợp lệ và yêu cầu chọn lại `hannop`. |
| **`<Extend Use Case>`** | **`NopVaNopLaiBaiTapTrucTuyen`** *(Học viên – Chức năng 6 – `BM-06` Phần B)*<br>1. Học viên chọn bài tập thuộc lớp đang theo học, tải lên `file_bailam` và nhập `ghichu_nop` (nếu có).<br>2. Hệ thống kiểm tra học viên có `GHIDANH.trangthai = 'Đang học'` tại lớp đó (`BR12`) và kiểm tra trạng thái chấm bài (`BR13`):<br>   * Nếu học viên **chưa nộp** trước đó: tạo mới bản ghi `BAINOP_HV`.<br>   * Nếu học viên **đã nộp nhưng giảng viên chưa chấm (`nhanxet_gv IS NULL`)**: cho phép nộp lại / ghi đè `file_bailam` mới.<br>3. Hệ thống gán `ngaynop = NOW()` và đối chiếu với `BAITAP.hannop`: nếu `ngaynop <= hannop` gán `trangthai_nop = 'Đúng hạn'`, ngược lại gán `'Trễ hạn'`.<br>4. Lưu bản ghi vào `BAINOP_HV`. *(Lưu ý: học viên chưa nộp khi `NOW() > hannop` được tính động là `'Quá hạn'` qua `GHIDANH LEFT JOIN BAINOP_HV`)*.<br><br>**Rẽ nhánh 1 (Bài đã được Giảng viên chấm nhận xét – Vi phạm `BR14`):**<br>2.1. `BAINOP_HV.nhanxet_gv IS NOT NULL`.<br>3.1. Hệ thống khóa chức năng nộp lại và thông báo: *"Bài tập đã được Giảng viên chấm nhận xét, không thể thay đổi tệp bài làm"*.<br><br>**Rẽ nhánh 2 (Chưa chọn tệp bài làm):**<br>1.1. Học viên nhấn Nộp bài khi `file_bailam` trống.<br>2.1. Hệ thống nhắc chọn tệp bài làm hợp lệ trước khi gửi. |
| **`<Extend Use Case>`** | **`ChamBaiVaGhiNhanXetSuaBai`** *(Giảng viên – Chức năng 7 – `BM-06` Phần B)*<br>1. Giảng viên mở danh sách học viên của bài tập (bao gồm cả danh sách đã nộp `Đúng hạn` / `Trễ hạn` và chưa nộp `Quá hạn` tính động).<br>2. Giảng viên tải `file_bailam` của từng học viên về kiểm tra và nhập **Nhận xét / Sửa bài chi tiết (`nhanxet_gv`)** (không chấm điểm số định lượng, `BR14`).<br>3. Giảng viên nhấn **Lưu nhận xét**.<br>4. Hệ thống cập nhật `nhanxet_gv` và `ngaynhanxet = NOW()` vào `BAINOP_HV` để học viên xem lại ngay lập tức.<br><br>**Rẽ nhánh 1 (Nội dung nhận xét rỗng):**<br>2.1. Giảng viên nhấn lưu khi chưa nhập `nhanxet_gv`.<br>3.1. Hệ thống yêu cầu nhập nội dung nhận xét sửa lỗi cụ thể trước khi lưu. |

*Bảng 10‑1: Mô tả use-case Phân hệ 5 – Bài học, Tài liệu & Bài tập LMS*

---

### 10.3 Sơ đồ dữ liệu của chức năng 5
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 5 bao gồm **07 bảng**: `LOPHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`, `BAITAP`, `BAINOP_HV`, `GHIDANH`, `HOCVIEN` (như thể hiện tại Hình 10‑3):

```mermaid
erDiagram
    LOPHOC ||--|{ BAIHOC_LOP : "co_buoi_hoc"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "dinh_kem_nhieu_file"
    BAIHOC_LOP ||--o{ BAITAP : "giao_bai_tap"
    BAITAP ||--o{ BAINOP_HV : "thu_bai_nop"
    HOCVIEN ||--o{ GHIDANH : "thuoc_lop"
    LOPHOC ||--o{ GHIDANH : "danh_sach_hv"
    HOCVIEN ||--o{ BAINOP_HV : "nop_bai_lam"
```
*Hình 10‑3. Sơ đồ dữ liệu của Phân hệ 5 (Chuẩn 1NF–3NF)*

---

### 10.4 Sơ đồ tuần tự của chức năng 5
Sơ đồ tuần tự mô tả luồng **Học viên nộp / nộp lại bài tập trực tuyến** và **Giảng viên kiểm tra – ghi nhận xét sửa bài chi tiết** được thể hiện tại Hình 10‑4:

```mermaid
sequenceDiagram
    autonumber
    actor HV as Học viên
    actor GV as Giảng viên
    participant UI as Giao diện LMS Lớp học (BM-06)
    participant CTRL as Dịch vụ Bài tập & Nhận xét
    participant DB as Cơ sở dữ liệu (16 Bảng)

    HV->>UI: Chọn bài tập & Tải lên file bài làm
    UI->>CTRL: Gửi yêu cầu nộp / nộp lại bài (mabaitap, mahv, file_bailam)
    CTRL->>DB: Kiểm tra GHIDANH (Đang học) & bản ghi BAINOP_HV hiện có
    DB-->>CTRL: Trả về thông tin ghi danh, hannop & nhanxet_gv

    alt nhanxet_gv != NULL (Giảng viên đã chấm)
        CTRL-->>UI: Chặn ghi đè bài đã chấm (BR14)
        UI-->>HV: Thông báo bài đã chấm nhận xét, không thể nộp lại
    else Chưa chấm (nhanxet_gv == NULL)
        CTRL->>CTRL: So sánh ngaynop = NOW() với BAITAP.hannop -> Đúng hạn / Trễ hạn (BR13)
        CTRL->>DB: INSERT hoặc UPDATE BAINOP_HV (file_bailam, ngaynop, trangthai_nop)
        DB-->>CTRL: Lưu thành công
        CTRL-->>UI: Trả về trạng thái Đúng hạn / Trễ hạn
        UI-->>HV: Hiển thị xác nhận đã nộp bài
    end

    GV->>UI: Mở danh sách bài nộp của lớp (GHIDANH LEFT JOIN BAINOP_HV)
    GV->>UI: Tải file bài làm, nhập Nhận xét sửa bài chi tiết (nhanxet_gv) & Lưu
    UI->>CTRL: Gửi yêu cầu lưu nhận xét sửa bài
    CTRL->>DB: UPDATE BAINOP_HV SET nhanxet_gv, ngaynhanxet = NOW()
    DB-->>CTRL: Xác nhận lưu thành công
    CTRL-->>UI: Đồng bộ hiển thị nhận xét cho Học viên
    UI-->>GV: Cập nhật trạng thái Đã nhận xét
```
*Hình 10‑4. Sơ đồ tuần tự của Phân hệ 5 – Nộp/Nộp lại Bài tập & Ghi Nhận xét Sửa bài (`BM-06`)*

---

# Chương 11. THIẾT KẾ CHO PHÂN HỆ 6: THỐNG KÊ TÌNH HÌNH TƯ VẤN, MỞ LỚP – SĨ SỐ & BÀI TẬP RÈN LUYỆN

Phân hệ 6 hiện thực hóa **Mục I.3 – 03 Chức năng Thống kê Đào tạo (Báo cáo Tuần 3)** (**Module M6** – Biểu mẫu **`BM-07`**), thực hiện truy vấn tổng hợp (`COUNT`, `GROUP BY`, `LEFT JOIN`) trực tiếp trên nền 16 bảng CSDL để phục vụ **Nhân viên Giáo vụ** và **Quản trị viên / Quản lý Trung tâm** theo dõi hiệu quả tư vấn tuyển sinh, tình hình vận hành phòng/ca – tỷ lệ lấp đầy lớp và tiến độ nộp bài tập rèn luyện.

### 11.1 Sơ đồ chức năng 6
Nhánh chức năng **6. Thống kê Tư vấn, Lớp học, Sĩ số & Bài tập rèn luyện** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 11‑1:

```mermaid
flowchart TD
    F6["6. Thống kê Tư vấn, Lớp học,<br/>Sĩ số & Bài tập rèn luyện<br/>(Mục I.3 - BM-07)"]
    F6 --> F6_1["6.1 Thống kê Phiếu đăng ký Tư vấn<br/>(Đã liên lạc / Chờ liên lạc / Chuyển đổi)"]
    F6 --> F6_2["6.2 Thống kê Tình hình Mở lớp, Sĩ số,<br/>Tỷ lệ lấp đầy & Sử dụng Phòng/Ca"]
    F6 --> F6_3["6.3 Thống kê Tình trạng Nộp bài tập<br/>rèn luyện theo Lớp học & Buổi học"]
```
*Hình 11‑1. Sơ đồ chức năng Phân hệ 6 – Thống kê & Báo cáo Đào tạo*

---

### 11.2 Sơ đồ use-case của chức năng 6
Sơ đồ Use-case của Phân hệ **Thống kê Đào tạo (`BM-07`)** được thể hiện tại Hình 11‑2:

```mermaid
flowchart LR
    GVU(["Actor: Nhân viên Giáo vụ"])
    QTV(["Actor: Quản trị viên /<br/>Quản lý Trung tâm"])

    subgraph UC_CN6["Phân hệ 6: Thống kê Đào tạo Tự động (BM-07)"]
        UC6_MAIN(("Khai thác 03 Báo cáo<br/>Thống kê Đào tạo"))
        UC6_1(("ThongKePhieuDangKyTuVan"))
        UC6_2(("ThongKeMoLopSiSoVaPhongCaCoDinh"))
        UC6_3(("ThongKeTinhHinhNopBaiTapTheoLop"))
        UC6_4(("LocVaXuatBaoCaoBM07"))
    end

    GVU --- UC6_MAIN
    QTV --- UC6_MAIN
    UC6_1 -.->|"<<extend>>"| UC6_MAIN
    UC6_2 -.->|"<<extend>>"| UC6_MAIN
    UC6_3 -.->|"<<extend>>"| UC6_MAIN
    UC6_4 -.->|"<<extend>>"| UC6_MAIN
```
*Hình 11‑2. Sơ đồ Use-case của Phân hệ 6*

Bảng 11‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 6 theo đúng quy chuẩn (bao gồm các công thức tính toán ở `BR15` và rẽ nhánh kiểm tra bộ lọc):

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Khai thác 03 Báo cáo Thống kê Đào tạo |
| **Actor** | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm |
| **Mô tả** | Tự động tổng hợp và trực quan hóa **03 nhóm số liệu thống kê cốt lõi** theo bộ lọc thời gian, hệ đào tạo, khóa học, giai đoạn/lộ trình và lớp học: (1) Thống kê Phiếu đăng ký tư vấn & tỷ lệ chuyển đổi học viên; (2) Thống kê Mở lớp, sĩ số, chỗ trống, tỷ lệ lấp đầy & tình trạng sử dụng Phòng/Ca cố định (`BM-07` Phần A); (3) Thống kê Tình trạng nộp bài tập rèn luyện theo lớp (`Đúng hạn` / `Trễ hạn` / `Quá hạn` tính động – `BM-07` Phần B). |
| **Pre-conditions** | Actor đã đăng nhập thành công với vai trò `GIAO_VU` hoặc `QUAN_TRI`. |
| **Post-conditions** | * **Success:** Hệ thống hiển thị chính xác bảng số liệu, biểu đồ tổng hợp và hỗ trợ xuất báo cáo theo mẫu `BM-07`.<br>* **Fail:** Thông báo rõ khi khoảng thời gian lọc không hợp lệ hoặc chưa có dữ liệu phát sinh thỏa điều kiện lọc. |
| **Luồng sự kiện chính** | 1. Actor chọn phân hệ **Báo cáo & Thống kê (`BM-07`)**.<br>2. Hệ thống hiển thị bộ lọc tổng hợp (`Từ ngày – Đến ngày`, `Hệ đào tạo`, `Khóa học`, `Giai đoạn/Lộ trình`, `Lớp học`) và 03 khu vực báo cáo.<br>3. Extend Use Case `ThongKePhieuDangKyTuVan`<br>4. Extend Use Case `ThongKeMoLopSiSoVaPhongCaCoDinh`<br>5. Extend Use Case `ThongKeTinhHinhNopBaiTapTheoLop`<br>6. Extend Use Case `LocVaXuatBaoCaoBM07`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Đặt lại bộ lọc / Thoát**.<br>2. Hệ thống khôi phục bộ lọc mặc định hoặc quay về màn hình chính. |
| **`<Extend Use Case>`** | **`ThongKePhieuDangKyTuVan`** *(Thống kê 1)*<br>1. Hệ thống truy vấn `DANGKY_TUVAN` kết nối `KHOAHOC`, `GIAIDOAN_LOTRINH` theo khoảng `ngaygui`.<br>2. Tính `Tổng số phiếu`, số phiếu `Chờ liên lạc`, số phiếu `Đã liên lạc`, số phiếu đã chuyển đổi sang `HOCVIEN` (`mahv_chuyendoi IS NOT NULL`) và phân bố theo khóa (`KH-ENG: 450+ / 650+`, `KH-THCB`).<br>3. Hiển thị bảng tổng hợp và tỷ lệ xử lý liên lạc. |
| **`<Extend Use Case>`** | **`ThongKeMoLopSiSoVaPhongCaCoDinh`** *(Thống kê 2 – `BM-07` Phần A)*<br>1. Hệ thống truy vấn `LOPHOC` kết nối `GIAIDOAN_LOTRINH`, `KHOAHOC`, `PHONGHOC`, `CAHOC`.<br>2. Thống kê số lớp theo 04 trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`) và áp dụng công thức `BR15`:<br>   * $\text{Số chỗ còn trống} = \text{siso\_toida} - \text{siso\_hientai}$<br>   * $\text{Tỷ lệ lấp đầy (\%)} = \frac{\text{siso\_hientai}}{\text{siso\_toida}} \times 100\%$.<br>3. Tổng hợp ma trận sử dụng **Phòng học cố định $\times$ Ca học cố định** (đánh dấu phòng–ca đang có lớp hoạt động và phòng–ca còn trống). |
| **`<Extend Use Case>`** | **`ThongKeTinhHinhNopBaiTapTheoLop`** *(Thống kê 3 – `BM-07` Phần B)*<br>1. Hệ thống truy vấn `BAITAP` (nối `BAIHOC_LOP` $\rightarrow$ `LOPHOC`) và thực hiện `GHIDANH LEFT JOIN BAINOP_HV` đối với các học viên có `GHIDANH.trangthai = 'Đang học'`.<br>2. Đếm số bài tập đã giao, số lượt `Đúng hạn`, `Trễ hạn`, và tính động số lượt chưa nộp khi đã qua `hannop` (`Quá hạn`, `BR13`).<br>3. Tính $\text{Tỷ lệ hoàn thành nộp bài (\%)} = \frac{\text{Số HV nộp Đúng hạn} + \text{Trễ hạn}}{\text{siso\_hientai}} \times 100\%$ (`BR15`). |
| **`<Extend Use Case>`** | **`LocVaXuatBaoCaoBM07`**<br>1. Actor thay đổi điều kiện lọc (`Từ ngày – Đến ngày`, `Khóa học`, `Giai đoạn/Lộ trình`, `Lớp học`) và nhấn **Áp dụng** hoặc **Xuất Báo cáo `BM-07`**.<br>2. Hệ thống cập nhật lại đồng thời cả 03 bảng thống kê hoặc kết xuất mẫu biểu `BM-07`.<br><br>**Rẽ nhánh 1 (Khoảng ngày lọc không hợp lệ):**<br>1.1. Actor chọn `Từ ngày > Đến ngày`.<br>2.1. Hệ thống báo lỗi *"Ngày bắt đầu không được lớn hơn ngày kết thúc"* và yêu cầu chọn lại.<br><br>**Rẽ nhánh 2 (Không có dữ liệu khớp bộ lọc):**<br>2.2. Kết quả truy vấn trả về 0 bản ghi.<br>3.2. Hệ thống hiển thị trạng thái rỗng thân thiện (*"Không có dữ liệu phù hợp trong khoảng thời gian đã chọn"*) với các chỉ số bằng `0`. |

*Bảng 11‑1: Mô tả use-case Phân hệ 6 – Thống kê & Báo cáo Đào tạo*

---

### 11.3 Sơ đồ dữ liệu của chức năng 6
Các bảng dữ liệu trong Chương 5 tham gia vào truy vấn tổng hợp của Phân hệ 6 bao gồm **10 bảng**: `DANGKY_TUVAN`, `KHOAHOC`, `GIAIDOAN_LOTRINH`, `LOPHOC`, `PHONGHOC`, `CAHOC`, `GHIDANH`, `BAIHOC_LOP`, `BAITAP`, `BAINOP_HV` (như thể hiện tại Hình 11‑3):

```mermaid
erDiagram
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "nhom_khoa"
    KHOAHOC ||--o{ DANGKY_TUVAN : "thong_ke_tu_van"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "thong_ke_lop"
    PHONGHOC ||--o{ LOPHOC : "cong_suat_phong"
    CAHOC ||--o{ LOPHOC : "su_dung_ca"
    LOPHOC ||--o{ GHIDANH : "si_so_hien_tai"
    LOPHOC ||--|{ BAIHOC_LOP : "buoi_hoc"
    BAIHOC_LOP ||--o{ BAITAP : "so_bai_tap"
    BAITAP ||--o{ BAINOP_HV : "tien_do_nop"
```
*Hình 11‑3. Sơ đồ dữ liệu của Phân hệ 6 (Chuẩn 1NF–3NF)*

---

### 11.4 Sơ đồ tuần tự của chức năng 6
Sơ đồ tuần tự mô tả luồng **Giáo vụ / Quản lý Trung tâm** lọc dữ liệu và hệ thống truy vấn đồng thời **03 báo cáo thống kê `BM-07`** được thể hiện tại Hình 11‑4:

```mermaid
sequenceDiagram
    autonumber
    actor QL as Giáo vụ / Quản lý Trung tâm
    participant UI as Giao diện Thống kê (BM-07)
    participant CTRL as Dịch vụ Thống kê Đào tạo
    participant DB as Cơ sở dữ liệu (16 Bảng)

    QL->>UI: Chọn bộ lọc (Từ ngày - Đến ngày, Khóa/Giai đoạn, Lớp học) & Nhấn Xem báo cáo
    UI->>CTRL: Gửi tham số bộ lọc thống kê
    CTRL->>CTRL: Kiểm tra tính hợp lệ của khoảng ngày (Từ ngày <= Đến ngày)

    alt Khoảng ngày lọc không hợp lệ
        CTRL-->>UI: Trả về thông báo lỗi bộ lọc thời gian
        UI-->>QL: Hiển thị cảnh báo yêu cầu chọn lại ngày
    else Bộ lọc hợp lệ
        CTRL->>DB: Truy vấn 1: GROUP BY DANGKY_TUVAN (Chờ liên lạc / Đã liên lạc / Chuyển đổi)
        CTRL->>DB: Truy vấn 2: LOPHOC, PHONGHOC, CAHOC (Sĩ số, Tỷ lệ lấp đầy, Ma trận Phòng x Ca)
        CTRL->>DB: Truy vấn 3: BAITAP & GHIDANH LEFT JOIN BAINOP_HV (Đúng hạn / Trễ hạn / Quá hạn)
        DB-->>CTRL: Trả về kết quả tổng hợp 3 nhóm số liệu
        CTRL->>CTRL: Tính tỷ lệ lấp đầy (%) & tỷ lệ hoàn thành nộp bài (%) (BR15)
        CTRL-->>UI: Trả về bộ dữ liệu hoàn chỉnh cho Dashboard & BM-07
        UI-->>QL: Hiển thị 3 Bảng Thống kê & Biểu đồ trực quan
    end
```
*Hình 11‑4. Sơ đồ tuần tự của Phân hệ 6 – Tổng hợp 03 Báo cáo Thống kê (`BM-07`)*

---

# Chương 12. THÀNH PHẦN GIAO DIỆN

Chương này thiết kế toàn bộ hệ thống giao diện người dùng của ứng dụng Web theo đúng **04 vai trò (`Actors`)**, **16 bảng CSDL chuẩn 1NF–3NF**, **15 quy tắc nghiệp vụ (`BR01` $\rightarrow$ `BR15`)** và **07 biểu mẫu thực tế (`BM-01` $\rightarrow$ `BM-07`)**, được phân chia thành: **Các giao diện nhập liệu (`Input F1` $\rightarrow$ `F8`)**, **Các giao diện kết quả/biểu mẫu đầu ra (`Output R1` $\rightarrow$ `R7`)**, **Cấu trúc Menu điều hướng (`Hình 12‑1`)** và **Tiện ích hỗ trợ (`User Guide`)**.

### 12.1 Các giao diện input
Hệ thống bao gồm **08 màn hình nhập liệu chính (`F1` đến `F8`)** phục vụ các luồng nghiệp vụ từ Chương 6 đến Chương 11 (Bảng 12‑1):

| Mã màn hình | Tên màn hình nhập liệu (Input Screen) | Actor sử dụng | Các trường dữ liệu nhập chính & Kiểm tra ràng buộc trên Form |
| :--- | :--- | :--- | :--- |
| **Màn hình nhập liệu F1** | Đăng nhập & Quản lý Tài khoản phân quyền 04 vai trò | Tất cả Actors, Quản trị viên | Nhập `tendangnhap`, `matkhau` để đăng nhập; Quản trị viên thêm/sửa/khóa tài khoản `NGUOIDUNG` (`GIAO_VU`, `GIANG_VIEN`, `HOC_VIEN`, `QUAN_TRI`, kiểm tra trùng `tendangnhap`). |
| **Màn hình nhập liệu F2** | Gửi Phiếu Đăng ký Tư vấn trực tuyến trên Web (`BM-01`) | Học viên / Người quan tâm *(Khách Web)* | Khách truy cập Web (không cần đăng nhập) nhập `hoten` và ít nhất 01 kênh liên hệ (`sodienthoai`, `email`, hoặc `facebook_zalo`), chọn `nhucau`, `makhoahoc_quantam`, `magiaidoan_quantam` và `noidung_cauhoi`; kiểm tra ràng buộc `BR11` (`CHECK >= 1 kênh`). |
| **Màn hình nhập liệu F3** | Tiếp nhận, Liên hệ Tư vấn & Chuyển đổi Học viên (`BM-01`) | Nhân viên Giáo vụ | Giáo vụ lọc phiếu `Chờ liên lạc`, chọn `kenh_lienlac` (`Zalo`, `Facebook`, `SĐT`, `Email`), nhập kết quả trao đổi `ghichu_tuvan`, bấm xác nhận `Đã liên lạc`; hỗ trợ nút **Chuyển đổi 1 chạm sang `HOCVIEN`** (`mahv_chuyendoi`). |
| **Màn hình nhập liệu F4** | Thiết lập 02 Khóa, Giai đoạn/Lộ trình, Khung Bài học, Tài liệu gốc, Phòng, Ca & GV (`BM-02..04`) | Nhân viên Giáo vụ | Nhập/cập nhật `KHOAHOC` (`KH-ENG`, `KH-THCB`), `GIAIDOAN_LOTRINH` (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`), `KHUNG_BAIHOC` (`1..N`) kèm upload nhiều tệp vào `TAILIEU_BAIHOC` (`BR02`), `PHONGHOC` (`PHONG_LT`/`PHONG_MAY`, `succhua`), `CAHOC` (`2-4-6`/`3-5-7`) và `GIANGVIEN`. |
| **Màn hình nhập liệu F5** | Mở Lớp học cố định & Kiểm tra 4 ràng buộc (`BM-03`, `BM-04`) | Nhân viên Giáo vụ | Chọn `magiaidoan`, `maphong`, `macahoc`, `magv`, `ngaykhaigiang`, `siso_toida` (tự động tính `ngayketthuc`, cho phép chỉnh tay nếu trùng lễ); kiểm tra tự động `Validation 1 -> 4` (`BR04..BR07`) và sao chép khung bài học + tài liệu `1..N`. |
| **Màn hình nhập liệu F6** | Quản lý Hồ sơ Học viên, Ghi danh Xếp lớp & Bảo lưu/Hủy (`BM-05`) | Nhân viên Giáo vụ | Tạo/chọn `HOCVIEN` (`sodienthoai` bắt buộc, cảnh báo nếu trùng SĐT trên UI), chọn `malop` đang tuyển sinh; kiểm tra tự động `Validation 1 -> 3` (`BR08..BR10`) và hỗ trợ cập nhật `Bảo lưu` / `Đã hủy` (tự động giảm `siso_hientai - 1`). |
| **Màn hình nhập liệu F7** | Cập nhật Bài học, Đa file Tài liệu & Giao Bài tập (`BM-02`, `BM-06` Phần A) | Giảng viên | Giảng viên phụ trách lớp cập nhật nội dung `BAIHOC_LOP` từng buổi, upload nhiều tệp vào `TAILIEU_BAIHOC` (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) và tạo `BAITAP` gắn `mabaihoc` kèm `hannop` (`BR12`). |
| **Màn hình nhập liệu F8** | Nộp / Nộp lại Bài tập & Ghi Nhận xét Sửa bài chi tiết (`BM-06` Phần B) | Học viên, Giảng viên | Học viên tải lên/ghi đè `file_bailam` (`BAINOP_HV`) khi `nhanxet_gv IS NULL` (tự động gắn `Đúng hạn` / `Trễ hạn`, `BR13`); Giảng viên tải bài nộp và nhập `nhanxet_gv` chi tiết (không chấm điểm số, `BR14`). |

*Bảng 12‑1: Danh mục các giao diện nhập liệu (`Input F1` $\rightarrow$ `F8`)*

---

### 12.2 Các giao diện output
Hệ thống cung cấp **07 màn hình kết quả, phiếu in và báo cáo đầu ra (`R1` đến `R7`)** khớp 100% với **07 biểu mẫu nghiệp vụ (`BM-01` $\rightarrow$ `BM-07`)** (Bảng 12‑2):

| Mã màn hình | Tên màn hình kết quả / biểu mẫu đầu ra (Output Screen) | Biểu mẫu | Đối tượng khai thác | Nội dung thông tin hiển thị đầu ra |
| :--- | :--- | :---: | :--- | :--- |
| **Màn hình output R1** | Danh sách & Chi tiết Phiếu Đăng ký Tư vấn trực tuyến | `BM-01` | Nhân viên Giáo vụ, Khách Web | Hiển thị mã phiếu `TV-2026-xxx`, ngày gửi, thông tin liên hệ (`SĐT`, `Email`, `Facebook / Zalo`), khóa/giai đoạn quan tâm, câu hỏi, trạng thái (`Chờ liên lạc` / `Đã liên lạc`), `kenh_lienlac`, `ghichu_tuvan` và liên kết `mahv_chuyendoi`. |
| **Màn hình output R2** | Bảng Danh mục 02 Khóa học, Giai đoạn/Lộ trình & Khung Bài học – Tài liệu | `BM-02` | Nhân viên Giáo vụ, Giảng viên, Học viên | Hiển thị danh mục 02 khóa (`KH-ENG` mốc `450+`/`650+`, `KH-THCB` lộ trình `LT-THCB`), danh sách buổi học `Buổi 1..N` kèm danh sách nhiều tệp học liệu đính kèm (`TAILIEU_BAIHOC`) để tải về. |
| **Màn hình output R3** | Bảng Phân bổ Phòng học cố định, Ca học cố định & Lịch Mở lớp | `BM-03` | Nhân viên Giáo vụ, Học viên / Người quan tâm | Hiển thị danh sách lớp học theo trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`), phòng học cố định (`PHONG_LT`/`PHONG_MAY`), ca học cố định, ngày khai giảng – kết thúc và số chỗ còn trống. |
| **Màn hình output R4** | Bảng Hồ sơ Giảng viên & Phân công Giảng dạy cố định | `BM-04` | Nhân viên Giáo vụ, Giảng viên | Hiển thị danh sách giảng viên theo Tổ chuyên môn (`TIENG_ANH`, `TIN_HOC`), bằng cấp và lịch các lớp phụ trách cố định xuyên suốt khóa học. |
| **Màn hình output R5** | Phiếu Đăng ký Ghi danh Xếp lớp Học viên & Thời khóa biểu cá nhân | `BM-05` | Nhân viên Giáo vụ, Học viên | Hiển thị mã phiếu `GD-2026-xxxx`, thông tin học viên, lớp – phòng – ca cố định, trạng thái (`Đang học` / `Hoàn thành` / `Bảo lưu` / `Đã hủy`) và dấu xác nhận `[x] Sĩ số hợp lệ`, `[x] Không trùng Ca học cố định`. |
| **Màn hình output R6** | Không gian Lớp học LMS: Bài tập, Tiến độ nộp & Nhận xét Sửa bài | `BM-06` | Giảng viên, Học viên | Hiển thị danh sách bài tập theo buổi học, hạn nộp (`hannop`), trạng thái nộp (`Đúng hạn`, `Trễ hạn` hoặc `Quá hạn` tính động qua `GHIDANH LEFT JOIN BAINOP_HV`) và nội dung **Nhận xét sửa bài chi tiết (`nhanxet_gv`)**. |
| **Màn hình output R7** | Dashboard & Bộ 03 Báo cáo Thống kê Đào tạo Tổng hợp | `BM-07` | Nhân viên Giáo vụ, Quản trị viên / Quản lý | Hiển thị bộ lọc linh hoạt và 03 bảng thống kê tự động: (1) Tư vấn & tỷ lệ chuyển đổi; (2) Mở lớp, sĩ số, chỗ trống, tỷ lệ lấp đầy `%` & ma trận Phòng–Ca cố định; (3) Tình hình nộp bài tập theo lớp. |

*Bảng 12‑2: Danh mục các giao diện kết quả và biểu mẫu đầu ra (`Output R1` $\rightarrow$ `R7` khớp `BM-01` $\rightarrow$ `BM-07`)*

---

### 12.3 Tạo Menu
Hệ thống Menu của ứng dụng Web được thiết kế theo cấu trúc phân cấp bên trái màn hình (Sidebar Navigation) và tự động hiển thị các mục chức năng tương ứng với **04 vai trò (`Actors`)** đang đăng nhập (Hình 12‑1):

```mermaid
flowchart LR
    MENU["THANH ĐIỀU HƯỚNG HỆ THỐNG (4 VAI TRÒ)"]

    MENU --> M_PUB["1. Cổng Khách Web & Tư vấn<br/>(Người quan tâm / Giáo vụ)"]
    MENU --> M_CAT["2. Danh mục Đào tạo & Tài khoản<br/>(Giáo vụ / Quản trị viên)"]
    MENU --> M_CLS["3. Mở Lớp học Cố định<br/>(Giáo vụ / Giảng viên)"]
    MENU --> M_ENR["4. Hồ sơ Học viên & Ghi danh<br/>(Giáo vụ / Học viên)"]
    MENU --> M_LMS["5. Bài học, Tài liệu & Bài tập LMS<br/>(Giảng viên / Học viên)"]
    MENU --> M_RPT["6. Báo cáo & Thống kê Đào tạo<br/>(Giáo vụ / Quản lý Trung tâm)"]

    M_PUB --> P1["1.1 Tra cứu Khóa học & Lớp tuyển sinh"]
    M_PUB --> P2["1.2 Gửi Phiếu Tư vấn Web (F2, R1 - BM-01)"]
    M_PUB --> P3["1.3 Xử lý Tư vấn & Chuyển HV (F3, R1)"]

    M_CAT --> C1["2.1 Quản lý Tài khoản 4 vai trò (F1)"]
    M_CAT --> C2["2.2 Khóa học, Giai đoạn/LT & Khung Bài học (F4, R2)"]
    M_CAT --> C3["2.3 Phòng học, Ca học & Giảng viên (F4, R3, R4)"]

    M_CLS --> L1["3.1 Mở Lớp mới & Kiểm tra 4 Ràng buộc (F5, R3, R4)"]

    M_ENR --> E1["4.1 Hồ sơ HV, Ghi danh 3 Ràng buộc & Bảo lưu (F6, R5)"]

    M_LMS --> S1["5.1 Bài học & Đa file Tài liệu theo buổi (F7, R2)"]
    M_LMS --> S2["5.2 Giao - Nộp/Nộp lại - Nhận xét Bài tập (F7, F8, R6)"]

    M_RPT --> T1["6.1 Thống kê Tư vấn, Lớp/Phòng & Bài tập (R7 - BM-07)"]
```
*Hình 12‑1. Sơ đồ cây Menu điều hướng của phần mềm theo 04 vai trò*

---

### 12.4 Tiện ích (User guide)
Để hỗ trợ người dùng thuộc cả **04 vai trò** dễ dàng thao tác và kiểm chứng toàn bộ **15 quy tắc nghiệp vụ (`BR01` $\rightarrow$ `BR15`)** ngay trên ứng dụng Web, hệ thống tích hợp các tiện ích hỗ trợ trực quan:

1. **Thanh chuyển đổi nhanh 04 Vai trò (Quick Role Switcher):** Đặt trên Header của ứng dụng Web, cho phép người dùng hoặc Giảng viên hướng dẫn / Hội đồng chấm đồ án chuyển đổi tức thời giữa 04 góc nhìn (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`) để kiểm nghiệm trọn vẹn luồng nghiệp vụ khép kín chỉ với 1 cú click.
2. **Trình kiểm tra Ràng buộc Nghiệp vụ Trực quan (Real-time Validation Checklist):** Khi thực hiện các thao tác trọng yếu như gửi phiếu tư vấn (`BM-01`: kiểm tra ít nhất 01 kênh liên hệ), mở lớp mới (`BM-03`/`BM-04`: hiển thị trực tiếp trạng thái `Đạt` / `Vi phạm` cho 04 bước Validation 1–4) hoặc ghi danh xếp lớp (`BM-05`: hiển thị 03 bước Validation 1–3 và cảnh báo trùng SĐT), hệ thống chỉ rõ nguyên nhân vi phạm để Giáo vụ xử lý ngay.
3. **Nạp lại Dữ liệu Mẫu Chuẩn (One-Click Demo Data Reset):** Cung cấp nút khôi phục nhanh bộ dữ liệu mẫu thực tế khớp với 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`) của Báo cáo Tuần 3 (02 khóa `KH-ENG`, `KH-THCB`; 02 giai đoạn TOEIC `450+`/`650+` & lộ trình `LT-THCB`; danh sách nhiều tệp học liệu `TAILIEU_BAIHOC`; phiếu tư vấn, lớp cố định, phiếu ghi danh và bài tập mẫu).

---

# TÀI LIỆU THAM KHẢO
1. Trường Đại học Công Nghệ Sài Gòn – Khoa Công nghệ Thông tin (2026). *Tài liệu hướng dẫn và Biểu mẫu Đồ án Phân tích Thiết kế Hệ thống Thông tin*. TP. Hồ Chí Minh.
2. Dennis, A., Wixom, B. H., & Tegarden, D. (2020). *Systems Analysis and Design: An Object-Oriented Approach with UML* (6th Edition). Wiley.
3. Elmasri, R., & Navathe, S. B. (2016). *Fundamentals of Database Systems* (7th Edition). Pearson.
4. Bộ Thông tin và Truyền thông (2014). *Thông tư số 03/2014/TT-BTTTT quy định Chuẩn kỹ năng sử dụng công nghệ thông tin*. Hà Nội.
