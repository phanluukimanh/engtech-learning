# Trường Đại học Công Nghệ Sài Gòn
## KHOA CÔNG NGHỆ THÔNG TIN

---

# ĐỒ ÁN PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG THÔNG TIN

**Đề tài:**  
## XÂY DỰNG HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP CHO TRUNG TÂM NGOẠI NGỮ VÀ TIN HỌC VĂN PHÒNG

* **Giảng viên hướng dẫn:** Cô Nguyễn Thị Thanh Xuân
* **Nhóm thực hiện:** Nhóm 528
* **Sinh viên thực hiện:**
  1. Phan Lưu Kim Anh – MSSV: DH52300071
  2. Nguyễn Hữu Bảo – MSSV: DH52302430

**TP.HCM – NĂM 2026**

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
