# TRƯỜNG ĐẠI HỌC CÔNG NGHỆ SÀI GÒN
## KHOA CÔNG NGHỆ THÔNG TIN

---

# ĐỒ ÁN PHÂN TÍCH THIẾT KẾ HỆ THỐNG THÔNG TIN

**Đề tài:**  
# XÂY DỰNG WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS

**TP.HCM – NĂM 2026**

---

# TRƯỜNG ĐẠI HỌC CÔNG NGHỆ SÀI GÒN
## KHOA CÔNG NGHỆ THÔNG TIN

---

# ĐỒ ÁN PHÂN TÍCH THIẾT KẾ HỆ THỐNG THÔNG TIN

**Đề tài:**  
# XÂY DỰNG WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS

* **Người hướng dẫn:** Thạc sĩ Trịnh Thanh Duy
* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

**TP.HCM – NĂM 2026**

---

## MỤC LỤC
* **CHƯƠNG 1. TỔNG QUAN BÀI TOÁN**
  * 1.1. Giới thiệu bài toán
  * 1.2. Hiện trạng và vấn đề cần giải quyết
  * 1.3. Mục tiêu của hệ thống
  * 1.4. Phạm vi
  * 1.5. Đối tượng sử dụng
* **CHƯƠNG 2. PHÂN TÍCH YÊU CẦU**
  * 2.1. Các tác nhân và vai trò (Actors)
  * 2.2. Yêu cầu chức năng (Functional Requirements)
  * 2.3. Yêu cầu phi chức năng (Non-Functional Requirements)
  * 2.4. Quy tắc nghiệp vụ (Business Rules)
  * 2.5. Bảng tổng hợp phần phân tích yêu cầu
* **CHƯƠNG 3. CÁC HỆ THỐNG TƯƠNG TỰ**
* **CHƯƠNG 4. GIẢI PHÁP ĐỀ XUẤT**
  * 4.1. Kiến trúc tổng thể
  * 4.2. Giải pháp công nghệ
  * 4.3. Sơ đồ chức năng
  * 4.4. Sơ đồ use-case tổng quát
* **CHƯƠNG 5. THÀNH PHẦN DỮ LIỆU**
  * 5.1. Mô hình thực thể kết hợp (ERD)
  * 5.2. Mô hình dữ liệu mức luận lý / quan hệ (Chuẩn 3NF)
  * 5.3. Bảng mô tả chi tiết 10 thực thể vật lý
* **CHƯƠNG 6. THIẾT KẾ CHO CHỨC NĂNG 1: QUẢN LÝ LỚP HỌC MOS, ĐIỂM DANH VÀ HỌC LIỆU THỰC HÀNH**
  * 6.1. Sơ đồ chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành
  * 6.2. Sơ đồ use-case chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành
  * 6.3. Sơ đồ dữ liệu của chức năng 1
  * 6.4. Sơ đồ tuần tự của chức năng 1
* **CHƯƠNG 7. THIẾT KẾ CHO CHỨC NĂNG 2: GIAO, NỘP VÀ CHẤM BÀI TẬP THỰC HÀNH MOS**
  * 7.1. Sơ đồ chức năng Giao, Nộp và Chấm bài tập thực hành MOS
  * 7.2. Sơ đồ use-case chức năng Giao, Nộp và Chấm bài tập thực hành MOS
  * 7.3. Sơ đồ dữ liệu của chức năng 2
  * 7.4. Sơ đồ tuần tự của chức năng 2
* **CHƯƠNG 8. THÀNH PHẦN GIAO DIỆN**
* **TÀI LIỆU THAM KHẢO**

---

## DANH SÁCH CÁC HÌNH VẼ
* **Hình 4-1.** Kiến trúc tổng thể Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS
* **Hình 4-2.** Sơ đồ phân cấp chức năng (BPC) – 03 nhóm, 09 chức năng
* **Hình 4-3.** Sơ đồ Use Case tổng quát của hệ thống
* **Hình 5-1.** Sơ đồ thực thể kết hợp (ERD) gồm 10 thực thể của hệ thống
* **Hình 6-1.** Sơ đồ chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành
* **Hình 6-2.** Sơ đồ Use Case chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành
* **Hình 6-3.** Sơ đồ dữ liệu của Chức năng 1
* **Hình 6-4.** Sơ đồ tuần tự của Chức năng 1
* **Hình 7-1.** Sơ đồ chức năng Giao, Nộp và Chấm bài tập thực hành MOS
* **Hình 7-2.** Sơ đồ Use Case chức năng Giao, Nộp và Chấm bài tập thực hành MOS
* **Hình 7-3.** Sơ đồ dữ liệu của Chức năng 2
* **Hình 7-4.** Sơ đồ tuần tự của Chức năng 2
* **Hình 8-1.** Sơ đồ phân luồng Menu giao diện theo 03 vai trò người dùng

## DANH SÁCH CÁC BẢNG
* **Bảng 1-1:** Đối tượng sử dụng hệ thống và đối tượng liên quan
* **Bảng 2-1:** Các tác nhân và vai trò (Actors)
* **Bảng 2-2:** Yêu cầu chức năng (09 Functional Requirements)
* **Bảng 2-3:** Yêu cầu phi chức năng (05 nhóm tiêu chuẩn chất lượng)
* **Bảng 2-4:** Quy tắc nghiệp vụ (Business Rules `BR01` – `BR06`)
* **Bảng 2-5:** Bảng tổng hợp phần phân tích yêu cầu
* **Bảng 3-1:** Đối chiếu các hệ thống tương tự và định hướng thiết kế
* **Bảng 4-1:** Giải pháp công nghệ đề xuất
* **Bảng 5-1:** Tổng hợp các mối kết hợp và bản số giữa 10 thực thể
* **Bảng 5-2 đến Bảng 5-11:** Đặc tả chi tiết 10 bảng dữ liệu vật lý trên MySQL (`NGUOIDUNG` đến `BAINOP_HV`)
* **Bảng 6-1:** Mô tả kịch bản Use Case `UC1.2` – Quản lý Lớp học MOS và Xếp Học viên vào lớp
* **Bảng 6-2:** Mô tả kịch bản Use Case `UC2.1` – Quản lý Buổi học và Đăng tải Học liệu thực hành
* **Bảng 6-3:** Mô tả kịch bản Use Case `UC2.2` – Ghi nhận Điểm danh chuyên cần theo buổi học
* **Bảng 7-1:** Mô tả kịch bản Use Case `UC3.1` – Giao Bài tập thực hành MOS theo bài học
* **Bảng 7-2:** Mô tả kịch bản Use Case `UC3.2` – Nộp Bài tập thực hành trực tuyến
* **Bảng 7-3:** Mô tả kịch bản Use Case `UC3.3` – Chấm điểm, Nhận xét sửa bài và Thống kê kết quả
* **Bảng 8-1:** Danh mục 06 màn hình nhập liệu (`Input F1` – `F6`)
* **Bảng 8-2:** Danh mục 04 màn hình kết xuất thông tin (`Output R1` – `R4`)

---

# CHƯƠNG 1. TỔNG QUAN BÀI TOÁN

## 1.1. Giới thiệu bài toán
Trong bối cảnh chuẩn hóa kỹ năng công nghệ thông tin cho sinh viên và người đi làm hiện nay, chứng chỉ Tin học Văn phòng quốc tế **MOS (Microsoft Office Specialist)** đã trở thành tiêu chuẩn đánh giá năng lực sử dụng bộ công cụ Microsoft Office phổ biến tại hầu hết các trường đại học, cao đẳng và doanh nghiệp. Hoạt động giảng dạy và ôn luyện Tin học Văn phòng chuẩn MOS tại trung tâm tập trung vào **03 môn học cốt lõi**: **MOS Word** (soạn thảo và định dạng tài liệu chuyên nghiệp), **MOS Excel** (xử lý bảng tính, công thức hàm thống kê – tra cứu và phân tích dữ liệu) và **MOS PowerPoint** (thiết kế và trình chiếu chuyên nghiệp), kết hợp làm quen với hệ thống thuật ngữ tiếng Anh chuyên ngành trên giao diện Microsoft Office.

Khác với các môn học lý thuyết thuần túy, quy trình dạy và học Tin học Văn phòng chuẩn MOS gắn liền với hoạt động **thực hành trực tiếp trên các tập tin mẫu (Starter Files) theo từng buổi học chuyên đề**: ở mỗi buổi học, Giảng viên cung cấp cho Học viên các tập tin thực hành gốc (`.docx`, `.xlsx`, `.pptx`), tài liệu hướng dẫn các bước thực hiện (*Project / Tasks* dưới dạng `.pdf`) và tệp âm thanh giải thích thuật ngữ chuyên ngành (`.mp3`). Học viên tải tập tin mẫu về máy tính cá nhân, thực hành hoàn thiện các yêu cầu trên phần mềm Word, Excel, PowerPoint rồi nộp lại tập tin bài làm lên hệ thống để Giảng viên kiểm tra, chấm điểm và ghi nhận xét sửa lỗi.

Các nghiệp vụ cốt lõi cần tin học hóa trên nền tảng Web bao gồm: quản lý danh mục môn học MOS và khung bài học chuẩn; quản lý lớp học, phân công giảng viên và xếp học viên vào lớp; quản lý tiến độ buổi học, điểm danh chuyên cần theo ngày học thực tế (kèm cảnh báo khi học viên vắng quá 20% số buổi) và đăng tải học liệu thực hành theo từng buổi; tổ chức giao bài tập thực hành MOS có thời hạn nộp, thu nhận bài làm trực tuyến của học viên, hỗ trợ giảng viên chấm điểm thang 10 kèm nhận xét sửa bài chi tiết; đồng thời tự động tổng hợp tỷ lệ chuyên cần, điểm trung bình rèn luyện và thống kê kết quả học tập của từng lớp, gắn với phân quyền tài khoản cho 03 nhóm người dùng (`Học viên`, `Giảng viên`, `Quản trị viên`).

## 1.2. Hiện trạng và vấn đề cần giải quyết
Hiện nay, công tác quản lý lớp học và hỗ trợ học tập các môn Tin học Văn phòng chuẩn MOS vẫn đang được thực hiện rời rạc thông qua các bảng tính Excel cá nhân, sổ điểm danh giấy và các nhóm nhắn tin Zalo/Messenger. Cách thức vận hành thủ công này phát sinh nhiều bất cập trong thực tế giảng dạy và học tập:

1. **Phân tán và dễ thất lạc tập tin thực hành mẫu theo từng buổi học:** Khi giảng viên gửi tập tin thực hành gốc (`.docx`, `.xlsx`, `.pptx`), đề bài hướng dẫn (`.pdf`) hoặc tệp âm thanh giải thích thuật ngữ (`.mp3`) qua nhóm chat Zalo của lớp, các tệp tin nhanh chóng bị trôi theo tin nhắn trao đổi hằng ngày hoặc bị quá hạn lưu trữ không thể tải về. Học viên gặp nhiều khó khăn khi muốn tìm lại đúng bộ tập tin thực hành của từng chuyên đề để tự ôn luyện tại nhà.
2. **Khó khăn trong việc thu nhận bài tập thực hành, kiểm soát hạn nộp và phản hồi sửa lỗi:** Học viên sau khi làm bài trên Word, Excel, PowerPoint phải gửi lẻ tẻ tệp bài làm qua tin nhắn riêng hoặc Email cho giảng viên. Giảng viên mất rất nhiều thời gian tải từng tệp về máy, đối chiếu thủ công xem học viên nào nộp đúng hạn, trễ hạn hay chưa nộp bài; trong khi đó, lời nhận xét sửa lỗi của giảng viên gửi qua tin nhắn cũng dễ bị thất lạc, học viên không có nơi tra cứu tập trung để rút kinh nghiệm cho các bài thực hành sau.
3. **Chậm trễ trong theo dõi điểm danh chuyên cần và phát hiện học viên nghỉ quá quy định:** Việc điểm danh trên giấy ở đầu mỗi buổi học khiến giảng viên và người quản lý tốn thời gian cộng dồn thủ công, khó phát hiện kịp thời những học viên vắng mặt vượt ngưỡng quy định (trên 20% tổng số buổi học của khóa) để nhắc nhở và đôn đốc.
4. **Mất nhiều công sức khi tổng hợp tiến độ và đánh giá kết quả rèn luyện cuối khóa:** Khi cần tổng hợp tỷ lệ đi học chuyên cần, số lượng bài tập thực hành đã hoàn thành và điểm trung bình rèn luyện của từng học viên trong lớp để đánh giá mức độ sẵn sàng trước khi đăng ký dự thi chứng chỉ MOS, giảng viên và quản trị viên phải ghép nối dữ liệu thủ công từ nhiều tệp bảng tính khác nhau, dễ xảy ra nhầm lẫn và sai sót số liệu.

Vì vậy, việc xây dựng một **Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS** tập trung, đồng bộ dữ liệu giữa Quản trị viên – Giảng viên – Học viên và tự động hóa khâu quản lý học liệu, điểm danh, giao – nộp – chấm bài tập thực hành là hết sức cần thiết.

## 1.3. Mục tiêu của hệ thống
Hệ thống được phân tích, thiết kế và xây dựng nhằm đạt được 04 mục tiêu trọng tâm sau:

* **Quản lý tập trung danh mục môn học, lớp học và học liệu thực hành MOS:** Chuẩn hóa dữ liệu 03 môn học (*MOS Word, MOS Excel, MOS PowerPoint*), hồ sơ giảng viên, hồ sơ học viên, lớp học và kho tập tin thực hành mẫu theo đúng trình tự từng buổi học trên một cơ sở dữ liệu thống nhất.
* **Khép kín quy trình Giao – Nộp – Chấm điểm và Nhận xét bài tập thực hành trực tuyến:** Hỗ trợ giảng viên giao đề bài tập thực hành gắn với từng bài học của lớp kèm thời hạn nộp (`Deadline`); hỗ trợ học viên nộp tập tin bài làm (`.docx`, `.xlsx`, `.pptx`) trực tuyến, tự động phân loại trạng thái `Đúng hạn` hoặc `Trễ hạn` theo giờ chuẩn máy chủ (`UTC+7`), cho phép nộp đè bản sửa lỗi trước khi chấm và khóa nộp đè sau khi giảng viên đã chấm điểm (`0,0 – 10,0`) kèm nhận xét chi tiết.
* **Tối ưu hóa công tác điểm danh buổi học và theo dõi tiến độ cá nhân:** Cung cấp công cụ điểm danh nhanh theo từng buổi học thực tế (mặc định tích sẵn *Có mặt* để thao tác nhanh trong vòng dưới 60 giây), tự động tính tỷ lệ `% chuyên cần`, bật cảnh báo khi học viên vắng quá 20% số buổi và tính Điểm trung bình rèn luyện hai nhóm kỹ năng (*Lý thuyết MOS* và *Thực hành Office*).
* **Hỗ trợ thống kê và giám sát chất lượng học tập theo lớp:** Cung cấp tức thời các bảng thống kê sĩ số lớp học, tỷ lệ chuyên cần, tình trạng hoàn thành bài tập thực hành (`Đúng hạn`, `Trễ hạn`, `Chưa nộp`) và mặt bằng điểm rèn luyện của từng lớp phục vụ công tác quản lý và giảng dạy.

## 1.4. Phạm vi
* **Phạm vi nghiệp vụ:** Hệ thống quản lý trọn vẹn quy trình hỗ trợ giảng dạy và học tập Tin học Văn phòng chuẩn MOS gồm **03 nhóm nghiệp vụ chính (09 chức năng)**:
  1. *Nhóm 1 – Quản trị danh mục, lớp học và tài khoản:* Quản lý danh mục 03 môn học MOS (*MOS Word, MOS Excel, MOS PowerPoint*) và khung bài học chuẩn; quản lý lớp học, phân công giảng viên và xếp học viên vào danh sách lớp (kiểm tra sĩ số và chống thêm trùng học viên trong cùng lớp); xác thực đăng nhập bằng mã định danh/Email (`SHA-256`), đổi mật khẩu và phân quyền tài khoản (áp dụng khóa mềm *Soft Delete* bảo toàn lịch sử).
  2. *Nhóm 2 – Quản lý giảng dạy, điểm danh và học liệu thực hành:* Giảng viên quản lý tiến độ các buổi học của lớp, đăng tải đa tệp học liệu thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`); điểm danh chuyên cần theo buổi học (chỉ mở điểm danh cho buổi có ngày $\le$ ngày hiện tại `UTC+7` và cảnh báo khi học viên vắng $> 20\%$); Học viên xem lịch trình buổi học, nghe hướng dẫn thuật ngữ và tải tập tin thực hành gốc.
  3. *Nhóm 3 – Giao, nộp, chấm bài tập thực hành MOS và thống kê kết quả:* Giảng viên giao bài tập thực hành theo bài học và nhóm kỹ năng (*Lý thuyết MOS* / *Thực hành Office*) kèm hạn nộp; Học viên nộp tập tin bài làm trực tuyến ($\le 10\text{MB}$, được nộp đè khi chưa chấm); Giảng viên chấm điểm thang `0,0 – 10,0`, ghi nhận xét sửa bài, khóa nộp đè và xem thống kê chuyên cần – kết quả bài tập của lớp.
* **Phạm vi đối tượng và đơn vị áp dụng:** Hệ thống được thiết kế áp dụng cho hoạt động dạy và học các lớp Tin học Văn phòng chuẩn MOS, phục vụ trực tiếp **03 nhóm người dùng có tài khoản phân quyền**: **Học viên**, **Giảng viên** và **Quản trị viên**.
* **Ngoài phạm vi:** Hệ thống không bán khóa học và không quản lý thu chi học phí – kế toán; không quản lý quy trình tiếp nhận phiếu tư vấn tuyển sinh và không xếp phòng học – ca học phức tạp; không chấm điểm tự động thao tác chuột trong phần mềm Office, không tổ chức thi sát hạch và không cấp chứng chỉ nội bộ (học viên tự đăng ký dự thi chứng chỉ MOS tại đơn vị khảo thí độc lập bên ngoài như IIG Việt Nam); và không tổ chức dạy học trực tuyến qua video livestream.

## 1.5. Đối tượng sử dụng
Các nhóm đối tượng trực tiếp sử dụng hệ thống và đối tượng liên quan (không trực tiếp thao tác trên phần mềm) được tổng hợp tại **Bảng 1-1**:

| Đối tượng | Vai trò trong hệ thống | Nhu cầu sử dụng / Liên quan chính |
| :--- | :--- | :--- |
| **Học viên** | Người theo học trực tiếp (tài khoản `HVxxx` / Email) | Đăng nhập và đổi mật khẩu cá nhân; xem lịch trình các buổi học của lớp MOS đã tham gia; nghe hướng dẫn thuật ngữ (`.mp3`) và tải tập tin thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`); nộp tập tin bài làm trực tuyến; theo dõi tỷ lệ chuyên cần, điểm số từng bài tập, lời nhận xét sửa bài của giảng viên và Điểm trung bình rèn luyện. |
| **Giảng viên** | Người trực tiếp giảng dạy và đánh giá (tài khoản `GVxxx`) | Đăng nhập và đổi mật khẩu; xem danh sách lớp MOS phụ trách và danh sách học viên; cập nhật nội dung buổi học và đăng tải tập tin thực hành mẫu theo từng bài học; điểm danh chuyên cần từng buổi học (theo dõi cảnh báo vắng $> 20\%$); giao bài tập thực hành có hạn nộp; chấm điểm thang `10`, ghi nhận xét sửa bài và xem thống kê kết quả học tập của lớp. |
| **Quản trị viên** | Người quản trị chương trình, lớp học và hệ thống (tài khoản `NVxxx` / `admin`) | Quản lý danh mục 03 môn học MOS (*MOS Word, MOS Excel, MOS PowerPoint*) và khung bài học chuẩn; quản lý hồ sơ giảng viên, hồ sơ học viên; khởi tạo lớp học, gán giảng viên và thêm học viên vào lớp; cấp phát, phân quyền và khóa mềm tài khoản người dùng; giám sát báo cáo thống kê sĩ số, chuyên cần và kết quả bài tập toàn hệ thống. |
| **Ban Quản lý / Đơn vị khảo thí MOS ngoài** *(Đối tượng liên quan)* | Đối tượng liên quan (không trực tiếp sử dụng hệ thống) | Ban Quản lý tiếp nhận báo cáo thống kê tổng hợp do Quản trị viên xuất ra để nắm bắt chất lượng đào tạo; Đơn vị khảo thí độc lập bên ngoài (IIG Việt Nam) tổ chức kỳ thi sát hạch và cấp chứng chỉ MOS quốc tế cho học viên. |

*Bảng 1-1: Đối tượng sử dụng hệ thống và đối tượng liên quan*

---

# CHƯƠNG 2. PHÂN TÍCH YÊU CẦU

## 2.1. Các tác nhân và vai trò (Actors)
Loại trừ các đối tượng liên quan bên ngoài không tương tác trực tiếp với phần mềm, hệ thống xác định chính xác **03 tác nhân (`Actors`)** tương tác trực tiếp như tại **Bảng 2-1**:

| Actor | Vai trò | Nhu cầu / Tương tác chính |
| :--- | :--- | :--- |
| **Học viên** | Người theo học các lớp Tin học Văn phòng chuẩn MOS | Đăng nhập bằng mã `HVxxx` hoặc Email cá nhân; xem lịch trình buổi học, nghe hướng dẫn thuật ngữ (`.mp3`) và tải tập tin thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`); nộp bài tập thực hành trực tuyến; theo dõi chuyên cần và điểm rèn luyện cá nhân. |
| **Giảng viên** | Người trực tiếp giảng dạy, điểm danh và đánh giá bài tập | Đăng nhập bằng mã `GVxxx`; xem danh sách lớp MOS phụ trách; cập nhật nội dung buổi học và đăng tải tập tin thực hành mẫu; điểm danh chuyên cần từng buổi; giao bài tập thực hành, chấm điểm thang `10` và ghi nhận xét sửa bài theo từng Task. |
| **Quản trị viên** | Người quản trị danh mục môn học, lớp học và phân quyền hệ thống | Đăng nhập bằng mã `NVxxx` (`admin`); quản lý danh mục 03 môn học MOS và bài học khung; quản lý hồ sơ giảng viên, học viên; tạo lớp học, gán giảng viên và xếp học viên vào lớp; cấp phát, khóa mềm tài khoản và xem thống kê toàn hệ thống. |

*Bảng 2-1: Các tác nhân và vai trò (Actors)*

## 2.2. Yêu cầu chức năng – Functional Requirements
Hệ thống gồm **09 yêu cầu chức năng (`FR1.1` $\rightarrow$ `FR3.3`)** chia thành **03 nhóm nghiệp vụ chính**. Mỗi chức năng gắn chặt với tác nhân trực tiếp thực thi (**Bảng 2-2**) và được đặc tả chi tiết từ 4–5 câu bao gồm đầy đủ năm yếu tố: *đối tượng sử dụng, nhiệm vụ, đầu vào, cách thực hiện và đầu ra*.

| Mã | Yêu cầu chức năng | Actor chính | Đầu vào chính | Đầu ra chính |
| :-: | :--- | :--- | :--- | :--- |
| **FR1.1** | Quản lý Môn học MOS và Bài học khung | Quản trị viên | Thông tin môn MOS, bài học khung | Danh mục 03 môn MOS, khung bài chuẩn |
| **FR1.2** | Quản lý Lớp học MOS và Xếp Học viên vào lớp | Quản trị viên | Môn học, giảng viên, hồ sơ HV, mã lớp | Lớp học mới, danh sách HV & sĩ số lớp |
| **FR1.3** | Đăng nhập, Đổi mật khẩu và Phân quyền tài khoản | 3 vai trò tài khoản, Quản trị viên | Mã định danh/Email, mật khẩu, vai trò | Phiên làm việc hợp lệ, tài khoản phân quyền |
| **FR2.1** | Quản lý Buổi học và Đăng tải Học liệu thực hành | Giảng viên | Mã lớp, buổi học, tóm tắt, tệp mẫu | Nội dung buổi học, kho tệp thực hành lớp |
| **FR2.2** | Ghi nhận Điểm danh chuyên cần theo buổi học | Giảng viên | Mã lớp, buổi ngày học, danh sách vắng | Sổ điểm danh buổi, `% chuyên cần` & cảnh báo |
| **FR2.3** | Xem lịch buổi học, Nghe hướng dẫn & Tải học liệu | Học viên | Lớp đang học, buổi học cần tra cứu | Lộ trình buổi học, tệp thực hành tải về |
| **FR3.1** | Giao Bài tập thực hành MOS theo bài học | Giảng viên | Bài học lớp, nhóm kỹ năng, tệp đề, hạn nộp | Đề bài tập thực hành công bố tới lớp |
| **FR3.2** | Nộp Bài tập thực hành trực tuyến | Học viên | Mã bài tập, tệp bài làm Office, ghi chú | Bài nộp lưu trữ kèm nhãn Đúng/Trễ hạn |
| **FR3.3** | Chấm điểm, Nhận xét sửa bài và Thống kê kết quả | Giảng viên, Quản trị viên, Học viên | Điểm thang 10, lời sửa bài, bộ lọc lớp | Điểm bài nộp, ĐTB rèn luyện & bảng thống kê |

*Bảng 2-2: Tổng hợp danh mục 09 yêu cầu chức năng (Functional Requirements)*

### Đặc tả chi tiết 09 yêu cầu chức năng (4–5 câu/chức năng)

#### Nhóm 1: Quản trị danh mục, lớp học và tài khoản
* **FR1.1. Quản lý Môn học MOS và Bài học khung:** Đối tượng sử dụng là Quản trị viên thực hiện nhiệm vụ thiết lập danh mục chuẩn cho 03 môn Tin học Văn phòng chuẩn MOS (*MOS Word*, *MOS Excel*, *MOS PowerPoint*) cùng cây bài học khung của từng môn. Đầu vào gồm mã môn học, tên môn học, phiên bản Office áp dụng (`Office 2019/365`), số buổi chuẩn, trạng thái hoạt động cùng danh sách bài học khung chuẩn. Cách thực hiện là hệ thống kiểm tra tính duy nhất của mã và tên môn học, sắp xếp tuần tự thứ tự các buổi học khung và chặn xóa cứng (chỉ cho chuyển sang trạng thái *Ngưng áp dụng*) nếu môn học đã được dùng để mở lớp. Đầu ra là bộ danh mục 03 môn học MOS và khung bài học chuẩn hóa lưu trữ tập trung làm khuôn mẫu sinh lịch buổi học cho các lớp mở mới.
* **FR1.2. Quản lý Lớp học MOS và Xếp Học viên vào lớp:** Đối tượng sử dụng là Quản trị viên thực hiện nhiệm vụ quản lý hồ sơ giảng viên – học viên, khởi tạo lớp học theo từng môn MOS và thêm học viên vào danh sách lớp chính thức. Đầu vào gồm thông tin hồ sơ giảng viên/học viên, mã lớp, tên lớp, môn học MOS, giảng viên phụ trách, lịch học, ngày khai giảng – kết thúc, sĩ số tối đa và thao tác thêm hoặc rút học viên khỏi lớp. Cách thực hiện là hệ thống kiểm tra sĩ số lớp còn chỗ trống (`siso_hientai < siso_toida`), chặn thêm trùng một học viên hai lần vào cùng một lớp, tự động khởi tạo danh sách các buổi học (`Buổi 1..N`) vào bảng Bài học của lớp khi tạo lớp mới và đồng bộ tức thời sĩ số hiện tại của lớp (`+1` khi thêm vào lớp, `-1` khi nghỉ học). Đầu ra là hồ sơ lớp học MOS hoàn chỉnh cùng danh sách học viên đang học và tài khoản tương ứng sẵn sàng tham gia học tập.
* **FR1.3. Đăng nhập, Đổi mật khẩu và Phân quyền tài khoản:** Đối tượng sử dụng gồm toàn bộ 03 vai trò (`Học viên`, `Giảng viên`, `Quản trị viên`) thực hiện nhiệm vụ xác thực đăng nhập, đổi mật khẩu cá nhân; riêng Quản trị viên thực hiện cấp phát, khóa mềm và đặt lại mật khẩu cho các tài khoản trên hệ thống. Đầu vào gồm mã định danh tự sinh (`NVxxx`, `GVxxx`, `HVxxx`) hoặc địa chỉ Email cá nhân, mật khẩu hiện tại, mật khẩu mới và thông tin phân quyền/trạng thái tài khoản. Cách thực hiện là hệ thống băm mật khẩu một chiều theo chuẩn `SHA-256` để đối chiếu xác thực, kiểm tra trạng thái tài khoản đang *Hoạt động*, hiển thị nhắc đổi mật khẩu khởi tạo ở lần đăng nhập đầu tiên, điều hướng tự động vào đúng giao diện của vai trò (`RBAC`) và áp dụng khóa mềm (`Đã khóa`) thay vì xóa cứng tài khoản. Đầu ra là phiên làm việc bảo mật theo đúng phạm vi quyền hạn của từng người dùng và bảng tài khoản toàn hệ thống được kiểm soát an toàn.

#### Nhóm 2: Quản lý giảng dạy, điểm danh và học liệu thực hành
* **FR2.1. Quản lý Buổi học và Đăng tải Học liệu thực hành:** Đối tượng sử dụng là Giảng viên thực hiện nhiệm vụ cập nhật nội dung giảng dạy và đăng tải bộ tập tin thực hành mẫu theo từng buổi học chuyên đề của lớp mình phụ trách. Đầu vào gồm mã lớp phụ trách, mã buổi học trong bảng Bài học của lớp (`Buổi 1..N`), tóm tắt nội dung dặn dò và các tệp học liệu định dạng `.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`. Cách thực hiện là hệ thống lọc đúng danh sách lớp được phân công cho giảng viên, kiểm tra định dạng tệp hợp lệ và dung lượng không vượt quá `25MB`, sau đó lưu trữ tệp an toàn vào không gian bài học của lớp. Đầu ra là nội dung chi tiết từng buổi học kèm kho tập tin thực hành mẫu và hướng dẫn thuật ngữ MOS hiển thị tức thời cho học viên trong lớp.
* **FR2.2. Ghi nhận Điểm danh chuyên cần theo buổi học:** Đối tượng sử dụng là Giảng viên thực hiện nhiệm vụ điểm danh học viên tham gia từng buổi học thực tế của lớp và theo dõi mức độ chuyên cần xuyên suốt khóa học. Đầu vào gồm mã lớp đang học, buổi học được chọn, trạng thái điểm danh của từng học viên (`Có mặt` hoặc `Vắng`) và ghi chú buổi học. Cách thực hiện là hệ thống đối chiếu ngày buổi học nhỏ hơn hoặc bằng ngày hiện tại theo giờ chuẩn máy chủ (`UTC+7`) để khóa điểm danh các buổi tương lai, mặc định tích sẵn *Có mặt* cho toàn bộ học viên đang học giúp giảng viên thao tác nhanh dưới 60 giây và tự động bật cảnh báo nếu học viên vắng quá `20%` tổng số buổi của khóa. Đầu ra là kết quả điểm danh từng buổi học, tỷ lệ phần trăm chuyên cần của từng học viên và danh sách cảnh báo học viên nghỉ nhiều cần đôn đốc.
* **FR2.3. Xem lịch buổi học, Nghe hướng dẫn và Tải học liệu:** Đối tượng sử dụng là Học viên thực hiện nhiệm vụ theo dõi lộ trình các buổi học chuyên đề của lớp mình tham gia, nghe âm thanh giải thích thuật ngữ Office và tải tập tin thực hành gốc về máy tính. Đầu vào là thao tác chọn lớp học MOS đã được ghi danh và chọn buổi học cụ thể từ `Buổi 1` đến `Buổi N` trên cây lộ trình. Cách thực hiện là hệ thống kiểm tra quyền ghi danh hợp lệ của học viên tại lớp đó, hiển thị tuần tự nội dung từng buổi học, phát trực tiếp tệp âm thanh `.mp3` ngay trên trình duyệt và cung cấp đường dẫn tải về an toàn cho các tệp `.docx`, `.xlsx`, `.pptx`, `.pdf`. Đầu ra là màn hình lộ trình học tập trực quan cùng các tập tin thực hành gốc tải về máy để học viên thực hành trên bộ phần mềm Microsoft Office.

#### Nhóm 3: Giao, nộp, chấm bài tập thực hành MOS và thống kê kết quả
* **FR3.1. Giao Bài tập thực hành MOS theo bài học:** Đối tượng sử dụng là Giảng viên thực hiện nhiệm vụ khởi tạo và công bố đề bài tập thực hành gắn với từng buổi học chuyên đề của lớp sau giờ học. Đầu vào gồm mã lớp đang học, mã bài học tương ứng, tiêu đề bài tập, nhóm kỹ năng đánh giá (*Lý thuyết MOS* hoặc *Thực hành Office*), mô tả các Task yêu cầu, tệp đề bài đính kèm ($\le 25\text{MB}$) và thời hạn chót nộp bài (`hannop`). Cách thực hiện là hệ thống kiểm tra thời hạn nộp phải lớn hơn thời điểm giao bài (`UTC+7`), kiểm tra định dạng tệp hợp lệ, công bố bài tập tới toàn bộ học viên đang học trong lớp và chặn xóa cứng bài tập nếu đã có học viên nộp bài làm. Đầu ra là đề bài tập thực hành MOS kèm tệp dữ liệu gốc và hạn nộp rõ ràng hiển thị trên không gian học tập của lớp.
* **FR3.2. Nộp Bài tập thực hành trực tuyến:** Đối tượng sử dụng là Học viên thực hiện nhiệm vụ tải tệp kết quả bài làm đã hoàn thành trên Word, Excel, PowerPoint lên cổng Web của lớp để giảng viên chấm sửa. Đầu vào gồm mã bài tập cần nộp thuộc lớp đang học, tệp bài làm tải lên từ máy tính (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.zip`, dung lượng $\le 10\text{MB}$) và ghi chú kèm theo của học viên. Cách thực hiện là hệ thống xác thực định dạng và dung lượng tệp, đối chiếu thời điểm nộp thực tế (`UTC+7`) với hạn nộp để tự động gắn nhãn `Đúng hạn` hoặc `Trễ hạn`, cho phép học viên nộp tệp mới thay thế (nộp đè) khi chưa quá hạn và giảng viên chưa chấm điểm, đồng thời khóa nộp đè ngay khi bài nộp đã có điểm. Đầu ra là bản ghi bài nộp trực tuyến lưu trữ tập trung kèm dấu thời gian và trạng thái hạn nộp chính xác chờ giảng viên đánh giá.
* **FR3.3. Chấm điểm, Nhận xét sửa bài và Thống kê kết quả:** Đối tượng sử dụng gồm Giảng viên (chấm bài và xem thống kê lớp), Quản trị viên (xem thống kê toàn hệ thống) và Học viên (xem điểm nhận xét cá nhân) thực hiện nhiệm vụ đánh giá kết quả bài thực hành và tổng hợp tiến độ học tập. Đầu vào gồm bài nộp được chọn, điểm số thang `0,0 – 10,0`, nội dung nhận xét sửa lỗi từng Task của giảng viên và bộ lọc lớp học cần thống kê. Cách thực hiện là hệ thống lưu điểm chấm cùng lời phê, chuyển trạng thái bài nộp sang `Đã chấm` (khóa nộp đè), tự động tính Điểm trung bình rèn luyện theo hai nhóm kỹ năng (*Lý thuyết MOS* / *Thực hành Office*) cũng như tỷ lệ hoàn thành bài tập và tỷ lệ chuyên cần của cả lớp. Đầu ra là bảng điểm chi tiết kèm lời sửa bài cho từng học viên và bảng báo cáo thống kê sĩ số, chuyên cần, kết quả rèn luyện trực quan theo từng lớp MOS.

## 2.3. Yêu cầu phi chức năng – Non-Functional Requirements
Các yêu cầu phi chức năng được chuẩn hóa thành **05 nhóm tiêu chuẩn chất lượng** có ngưỡng đo lường nghiệm thu cụ thể tại **Bảng 2-3**:

| Mã nhóm | Nhóm yêu cầu | Tiêu chí cốt lõi | Ngưỡng nghiệm thu |
| :-: | :--- | :--- | :--- |
| **NFR-01** | Vận hành & Tương thích | Đa trình duyệt, chuẩn giờ máy chủ | Chrome/Edge/Safari/Firefox, giờ `UTC+7` |
| **NFR-02** | Hiệu năng & Dung lượng | Phản hồi nhanh, kiểm soát tệp Office | Phản hồi $\le 2\text{–}5\text{ giây}$, tệp $10\text{–}25\text{MB}$ |
| **NFR-03** | Bảo mật & Quyền riêng tư | Băm mật khẩu `SHA-256`, cô lập dữ liệu HV | Phân quyền 03 vai trò, ẩn điểm HV khác |
| **NFR-04** | Độ tin cậy & Toàn vẹn dữ liệu | Giao dịch tuần tự, cơ chế Khóa mềm | Không lệch sĩ số, không xóa cứng lịch sử |
| **NFR-05** | Giao diện & Trải nghiệm (UI/UX) | Thân thiện, điểm danh nhanh, 100% tiếng Việt | Điểm danh $\le 60\text{ giây}$, làm quen $\le 15\text{ phút}$ |

*Bảng 2-3: Yêu cầu phi chức năng (05 nhóm tiêu chuẩn chất lượng)*

## 2.4. Quy tắc nghiệp vụ – Business Rules
Toàn bộ hoạt động xử lý của hệ thống được chi phối bởi **06 quy tắc nghiệp vụ cốt lõi (`BR01` $\rightarrow$ `BR06`)** chuẩn hóa tại **Bảng 2-4**:

| Mã | Quy tắc nghiệp vụ (Business Rule) |
| :-: | :--- |
| **BR01** | Hệ thống quản lý chuẩn **03 môn học Tin học Văn phòng chuẩn MOS** (`MOS Word`, `MOS Excel`, `MOS PowerPoint`), mỗi môn có bộ bài học khung chuẩn theo buổi; chặn xóa cứng (`DELETE`) mọi môn học, lớp học, bài tập hoặc tài khoản đã phát sinh dữ liệu liên kết, chỉ cho phép chuyển sang trạng thái *Ngưng áp dụng* hoặc *Đã khóa* (Soft Delete). |
| **BR02** | Mỗi tài khoản sử dụng mã định danh tự sinh duy nhất (`NVxxx`, `GVxxx`, `HVxxx`) hoặc Email cá nhân làm thông tin đăng nhập, mật khẩu băm một chiều chuẩn `SHA-256` và nhắc đổi mật khẩu khởi tạo ở lần đăng nhập đầu tiên; tài khoản Học viên bắt buộc phải có ít nhất 01 lớp ghi danh hợp lệ mới được truy cập không gian học tập. |
| **BR03** | Mỗi lớp học MOS gắn với **01 Môn học MOS** và **01 Giảng viên phụ trách**; một Học viên chỉ được xếp tối đa **01 lần** vào cùng một lớp học và chỉ cho phép thêm vào lớp khi còn chỗ trống (`siso_hientai < siso_toida`). |
| **BR04** | Khi tạo lớp học mới, hệ thống tự động khởi tạo danh sách bài học theo buổi vào bảng Bài học của lớp (`Buổi 1..N`); giảng viên chỉ được điểm danh các buổi có ngày học nhỏ hơn hoặc bằng ngày hiện tại (`UTC+7`), mặc định tích sẵn *Có mặt* và tự động bật cảnh báo nếu học viên vắng quá **20%** tổng số buổi học. |
| **BR05** | Hạn nộp bài tập thực hành phải lớn hơn thời điểm giao bài (`hannop > ngaygiao`); hệ thống chỉ cho phép tải lên các định dạng tệp `.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`, `.zip` với dung lượng tối đa **25MB** đối với học liệu/đề bài của giảng viên và tối đa **10MB** đối với bài nộp của học viên. |
| **BR06** | Học viên nộp bài trước hạn và chưa được chấm được gắn nhãn `Đúng hạn` (cho phép **nộp đè** tệp mới để sửa bài), nộp sau hạn gắn nhãn `Trễ hạn`; giảng viên chấm điểm theo thang `0,0 – 10,0` kèm nhận xét sửa bài — ngay khi bài nộp đã có điểm (`Đã chấm`), hệ thống **khóa quyền nộp đè** và tự động tính lại Điểm trung bình rèn luyện của học viên. |

*Bảng 2-4: Danh mục 06 quy tắc nghiệp vụ cốt lõi (Business Rules)*

## 2.5. Bảng tổng hợp phần phân tích yêu cầu
**Bảng 2-5** tổng hợp mối liên kết xuyên suốt giữa 09 Yêu cầu chức năng (`2.2`), 03 Tác nhân thực hiện (`2.1`) và 06 Quy tắc nghiệp vụ chi phối (`2.4`):

| Mã | Yêu cầu chức năng | Actor | Business Rule liên quan |
| :-: | :--- | :--- | :--- |
| **FR1.1** | Quản lý Môn học MOS và Bài học khung | Quản trị viên | `BR01` |
| **FR1.2** | Quản lý Lớp học MOS và Xếp Học viên vào lớp | Quản trị viên | `BR01`, `BR03`, `BR04` |
| **FR1.3** | Đăng nhập, Đổi mật khẩu và Phân quyền tài khoản | 3 vai trò tài khoản, Quản trị viên | `BR01`, `BR02` |
| **FR2.1** | Quản lý Buổi học và Đăng tải Học liệu thực hành | Giảng viên | `BR04`, `BR05` |
| **FR2.2** | Ghi nhận Điểm danh chuyên cần theo buổi học | Giảng viên | `BR04` |
| **FR2.3** | Xem lịch buổi học, Nghe hướng dẫn & Tải học liệu | Học viên | `BR02`, `BR04` |
| **FR3.1** | Giao Bài tập thực hành MOS theo bài học | Giảng viên | `BR01`, `BR05` |
| **FR3.2** | Nộp Bài tập thực hành trực tuyến | Học viên | `BR02`, `BR05`, `BR06` |
| **FR3.3** | Chấm điểm, Nhận xét sửa bài và Thống kê kết quả | Giảng viên, Quản trị viên, Học viên | `BR04`, `BR06` |

*Bảng 2-5: Bảng tổng hợp phần phân tích yêu cầu*

---

# CHƯƠNG 3. CÁC HỆ THỐNG TƯƠNG TỰ

Qua khảo sát hai hệ thống thực tế là **Google Classroom** và **CyberSoft LMS**, **Bảng 3-1** tổng hợp các ưu điểm kế thừa và cải tiến cho **Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS**:

| Tiêu chí nghiệp vụ | Google Classroom | CyberSoft LMS | Website Hỗ trợ Học tập MOS (Đề xuất) |
| :--- | :---: | :---: | :--- |
| **1. Danh mục 03 môn chuẩn MOS (`Word`, `Excel`, `PowerPoint`)** | Không có khung mẫu | Chuyên về lập trình | **Có (Tự động khởi tạo lộ trình `Buổi 1..N` khi tạo lớp mới)** |
| **2. Cây lộ trình buổi học Timeline & Phát trực tiếp `.mp3`** | Dạng luồng tin dễ trôi | Rất tốt (Timeline & Accordion) | **Kế thừa giao diện Timeline dọc & Accordion chuyên đề trực quan** |
| **3. Điểm danh buổi học (`UTC+7`) & Cảnh báo vắng $> 20\%$** | Không tích hợp sẵn | Có điểm danh buổi | **Tích hợp sẵn (Tích mặc định Có mặt $\le 60\text{s}$ & tự cảnh báo vắng $>20\%$)** |
| **4. Giao – Nộp file Office (`.docx`, `.xlsx`, `.pptx`) & Khóa nộp đè sau khi chấm** | Chưa tự khóa nộp đè khi đã chấm | Có quản lý nộp bài | **Kiểm soát chặt `Đúng hạn` / `Trễ hạn`, cho nộp đè trước khi chấm & tự khóa khi `Đã chấm`** |
| **5. Cổng đăng nhập RBAC (`SHA-256`) & Khóa mềm bảo toàn lịch sử** | Phụ thuộc Gmail cá nhân | 1 cổng đăng nhập RBAC | **1 cổng đăng nhập tập trung 03 vai trò, băm `SHA-256` & Khóa mềm (`Soft Delete`)** |

*Bảng 3-1: Đối chiếu các hệ thống tương tự và định hướng thiết kế*

---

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
        M1["M1. Quản trị Danh mục,<br/>Lớp học & Tài khoản<br/>(03 Môn MOS, Lớp học,<br/>Xếp HV, Khóa mềm)"]
        M2["M2. Quản lý Giảng dạy,<br/>Điểm danh & Học liệu<br/>(Buổi học, Tệp mẫu Office,<br/>Điểm danh cảnh báo >20%)"]
        M3["M3. Giao – Nộp – Chấm<br/>Bài tập MOS & Thống kê<br/>(Xét Đúng/Trễ hạn, Điểm 10,<br/>Khóa nộp đè, ĐTB & Báo cáo)"]
    end

    DB[("CƠ SỞ DỮ LIỆU TẬP TRUNG (MySQL)<br/>web_hotro_hoctap_mos (10 bảng 3NF)")]
    FS[("KHO LƯU TRỮ TỆP (File Storage)<br/>Học liệu & Đề bài (<= 25MB)<br/>Bài làm Học viên (<= 10MB)")]

    Actors <--> UI
    UI <-->|"HTTP / REST API (JSON)"| Server
    Server <-->|"SQL / Giao dịch tuần tự"| DB
    Server <-->|"Tải lên / Tải xuống an toàn"| FS
```
*Hình 4-1. Kiến trúc tổng thể Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS*

* **Các đối tượng tham gia khai thác:** **Học viên**, **Giảng viên** và **Quản trị viên** tương tác với hệ thống thông qua trình duyệt Web trên máy tính phòng thực hành hoặc thiết bị cá nhân.
* **Các module cần có:** Hệ thống gồm **03 module nghiệp vụ độc lập**: `M1` (Quản trị Danh mục, Lớp học và Tài khoản), `M2` (Quản lý Giảng dạy, Điểm danh và Học liệu Thực hành) và `M3` (Giao, Nộp, Chấm Bài tập Thực hành MOS và Thống kê Kết quả).
* **Cơ sở dữ liệu và lưu trữ:** Cơ sở dữ liệu quan hệ tập trung trên **MySQL (`10 bảng chuẩn 3NF`)** kết hợp **Kho lưu trữ tệp (File Storage)** chứa tập tin thực hành mẫu Microsoft Office và bài nộp học viên.

### 4.1.1. Mô tả Module M1 – Quản trị Danh mục, Lớp học và Tài khoản
* **Công dụng của module:** Thiết lập danh mục 03 môn học chuẩn MOS (*MOS Word, MOS Excel, MOS PowerPoint*); quản lý hồ sơ giảng viên – học viên, tạo lớp học, phân công giảng viên và xếp học viên vào lớp (kiểm tra chỗ trống và chống thêm trùng); quản lý xác thực đăng nhập (`SHA-256`), đổi mật khẩu và phân quyền/khóa mềm tài khoản 03 vai trò.
* **Dữ liệu vào (Input data):** Thông tin môn học MOS, hồ sơ giảng viên, học viên, thông tin mở lớp, mã đăng nhập/Email, mật khẩu và trạng thái tài khoản.
* **Dữ liệu ra (Output data):** Danh mục 03 môn MOS chuẩn hóa, danh sách lớp học kèm lộ trình buổi học (`Buổi 1..N`), sĩ số đồng bộ tức thời và phiên làm việc phân luồng đúng vai trò (`RBAC`).
* **User sử dụng module này:** Quản trị viên (`FR1.1`, `FR1.2`, `FR1.3`) và cả 03 vai trò khi đăng nhập / đổi mật khẩu (`FR1.3`).

### 4.1.2. Mô tả Module M2 – Quản lý Giảng dạy, Điểm danh và Học liệu Thực hành
* **Công dụng của module:** Hỗ trợ hoạt động dạy và học theo từng buổi học chuyên đề: giảng viên cập nhật nội dung buổi học, đăng tải đa tệp thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`) và điểm danh chuyên cần theo ngày học thực tế (`UTC+7`, cảnh báo vắng $> 20\%$); học viên theo dõi lộ trình buổi học, nghe hướng dẫn thuật ngữ và tải tập tin thực hành gốc về máy.
* **Dữ liệu vào (Input data):** Mã lớp phụ trách, mã buổi học, nội dung dặn dò, các tệp học liệu tải lên ($\le 25\text{MB}$), trạng thái điểm danh (`Có mặt` / `Vắng`) và thao tác tra cứu buổi học của học viên.
* **Dữ liệu ra (Output data):** Kho học liệu thực hành theo từng buổi của lớp, sổ điểm danh kèm tỷ lệ `% chuyên cần` cá nhân và danh sách cảnh báo học viên vắng nhiều.
* **User sử dụng module này:** Giảng viên (`FR2.1`, `FR2.2`) và Học viên (`FR2.3`).

### 4.1.3. Mô tả Module M3 – Giao, Nộp, Chấm Bài tập Thực hành MOS và Thống kê Kết quả
* **Công dụng của module:** Khép kín chu trình rèn luyện kỹ năng thực hành Office: giảng viên giao bài tập theo từng buổi học kèm tệp đề gốc và hạn nộp; học viên nộp tệp bài làm trực tuyến ($\le 10\text{MB}$, tự động xét `Đúng hạn` / `Trễ hạn`, cho phép nộp đè khi chưa chấm); giảng viên chấm điểm thang `0,0 – 10,0`, ghi nhận xét sửa bài theo từng Task (khóa nộp đè) và tổng hợp thống kê chuyên cần – kết quả bài tập của lớp.
* **Dữ liệu vào (Input data):** Thông tin đề bài tập, nhóm kỹ năng (*Lý thuyết MOS* / *Thực hành Office*), tệp đề bài, hạn nộp; tệp bài làm học viên tải lên; điểm số thang `10`, lời nhận xét sửa lỗi và bộ lọc lớp học cần thống kê.
* **Dữ liệu ra (Output data):** Danh sách bài nộp đã phân loại hạn nộp, điểm chấm kèm lời sửa bài chi tiết, Điểm trung bình rèn luyện của học viên và bảng báo cáo thống kê tình hình học tập theo lớp.
* **User sử dụng module này:** Giảng viên (`FR3.1`, `FR3.3`), Học viên (`FR3.2`, `FR3.3`) và Quản trị viên (`FR3.3`).

## 4.2. Giải pháp công nghệ

| Thành phần | Công nghệ đề xuất | Mục đích sử dụng |
| :--- | :--- | :--- |
| **Front-end (`client/`)** | **ReactJS + TypeScript + Tailwind CSS** | Xây dựng giao diện Web Responsive cho 03 vai trò, hiển thị cây lộ trình Timeline buổi học và phát trực tiếp tệp âm thanh `.mp3`. |
| **Back-end / API (`server/`)** | **Node.js + Express (REST API)** | Xử lý logic nghiệp vụ, băm mật khẩu `SHA-256`, phân quyền `RBAC`, tuần tự hóa giao dịch qua `writeQueue` và chuẩn giờ `UTC+7`. |
| **Cơ sở dữ liệu** | **MySQL (`InnoDB`, `utf8mb4`)** | Lưu trữ tập trung **10 bảng dữ liệu chuẩn 3NF**, bảo đảm toàn vẹn tham chiếu khóa ngoại và ràng buộc `CHECK`. |
| **Lưu trữ tệp** | **Local / Static File Storage** | Lưu tách biệt tệp học liệu/đề bài ($\le 25\text{MB}$) và tệp bài nộp học viên ($\le 10\text{MB}$) với cơ chế lọc định dạng Office an toàn. |

*Bảng 4-1: Giải pháp công nghệ đề xuất*

## 4.3. Sơ đồ chức năng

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

## 4.4. Sơ đồ use-case tổng quát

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
*Hình 4-3. Sơ đồ Use Case tổng quát của hệ thống*

---

# CHƯƠNG 5. THÀNH PHẦN DỮ LIỆU

## 5.1. Mô hình thực thể kết hợp (ERD)

```mermaid
erDiagram
    NGUOIDUNG ||--o| GIANGVIEN : "cap_tk_gv"
    NGUOIDUNG ||--o| HOCVIEN : "cap_tk_hv"
    KHOAHOC ||--o{ LOPHOC : "mo_lop_mos"
    GIANGVIEN ||--o{ LOPHOC : "phu_trach_day"
    LOPHOC ||--o{ GHIDANH : "danh_sach_lop"
    HOCVIEN ||--o{ GHIDANH : "tham_gia_hoc"
    LOPHOC ||--|{ BAIHOC_LOP : "lo_trinh_buoi_hoc"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "tep_thuc_hanh_mau"
    BAIHOC_LOP ||--o{ BAITAP : "giao_bai_tap"
    BAITAP ||--o{ BAINOP_HV : "thu_nhan_bai"
    HOCVIEN ||--o{ BAINOP_HV : "nop_bai_lam"
```
*Hình 5-1. Sơ đồ thực thể kết hợp (ERD) gồm 10 thực thể của hệ thống*

| STT | Thực thể 1 | Mối kết hợp | Thực thể 2 | Bản số | Ý nghĩa nghiệp vụ thực tế |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | `NGUOIDUNG` | Cấp tài khoản cho | `GIANGVIEN`, `HOCVIEN` | `1 – 0..1` | Mỗi giảng viên và học viên liên kết với 01 tài khoản đăng nhập duy nhất. |
| 2 | `KHOAHOC` | Mở thành | `LOPHOC` | `1 – N` | Một môn học MOS (*Word / Excel / PowerPoint*) được mở thành nhiều lớp học. |
| 3 | `GIANGVIEN` | Phụ trách dạy | `LOPHOC` | `1 – N` | Mỗi lớp học có 01 giảng viên phụ trách; 01 giảng viên dạy nhiều lớp MOS. |
| 4 | `LOPHOC` | Tiếp nhận | `GHIDANH` | `1 – N` | Một lớp học có nhiều học viên tham gia ($\le$ `siso_toida`). |
| 5 | `HOCVIEN` | Tham gia | `GHIDANH` | `1 – N` | Một học viên có thể học nhiều lớp thuộc các môn MOS khác nhau. |
| 6 | `LOPHOC` | Gồm các | `BAIHOC_LOP` | `1 – N` | Mỗi lớp học có lộ trình các buổi học từ `Buổi 1` đến `Buổi N`. |
| 7 | `BAIHOC_LOP` | Đính kèm | `TAILIEU_BAIHOC` | `1 – N` | Một buổi học đính kèm nhiều tập tin thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`). |
| 8 | `BAIHOC_LOP` | Giao | `BAITAP` | `1 – N` | Một buổi học có thể giao một hoặc nhiều bài tập thực hành về nhà. |
| 9 | `BAITAP` | Thu nhận | `BAINOP_HV` | `1 – N` | Một đề bài tập nhận nhiều lượt bài làm từ các học viên trong lớp. |
| 10 | `HOCVIEN` | Nộp | `BAINOP_HV` | `1 – N` | Mỗi học viên nộp bài làm và nhận điểm chấm + lời sửa bài cho từng bài tập. |

*Bảng 5-1: Tổng hợp các mối kết hợp và bản số giữa 10 thực thể*

## 5.2. Mô hình dữ liệu mức luận lý / quan hệ (Chuẩn 3NF)
1. **NGUOIDUNG** (<u>mand</u>, tendangnhap, matkhau_hash, vaitro, trangthai)
2. **GIANGVIEN** (<u>magv</u>, *#mand*, hoten, ngaysinh, gioitinh, sodienthoai, email, bangcap, trangthai)
3. **HOCVIEN** (<u>mahv</u>, *#mand*, hoten, ngaysinh, gioitinh, sodienthoai, email, diachi, ngaytao)
4. **KHOAHOC** (<u>makhoahoc</u>, tenkhoahoc, phienban_office, sobuoi, mota, trangthai)
5. **LOPHOC** (<u>malop</u>, tenlop, *#makhoahoc*, *#magv*, lichhoc, ngaykhaigiang, ngayketthuc, siso_toida, siso_hientai, trangthai)
6. **GHIDANH** (<u>maghidanh</u>, ngaydangky, *#mahv*, *#malop*, trangthai, ghichu)
7. **BAIHOC_LOP** (<u>mabaihoc</u>, *#malop*, buoithu, ngayhoc_dukien, ngayhoc_thucte, tenbaihoc, kynang_trongtam, tomtat_noidung)
8. **TAILIEU_BAIHOC** (<u>matailieu</u>, *#mabaihoc*, ten_file, loai_file, duongdan_file, ngaytao)
9. **BAITAP** (<u>mabaitap</u>, *#mabaihoc*, tenbaitap, loai_baitap, noidung_yeucau, file_debai, ngaygiao, hannop)
10. **BAINOP_HV** (<u>mabainop</u>, *#mabaitap*, *#mahv*, ngaynop, file_bailam, ghichu_nop, trangthai_nop, diemso, nhanxet_gv, ngaynhanxet)

## 5.3. Bảng mô tả chi tiết 10 thực thể vật lý
*(Xem chi tiết đầy đủ 10 bảng vật lý từ `Bảng 5-2: NGUOIDUNG` đến `Bảng 5-11: BAINOP_HV` trong tệp [01_Chuong5_ThanhPhanDuLieu.md](./GiaiDoan_04_ThietKeCSDL_10Bang_Chuong5/01_Chuong5_ThanhPhanDuLieu.md)).*

---

# CHƯƠNG 6. THIẾT KẾ CHO CHỨC NĂNG 1: QUẢN LÝ LỚP HỌC MOS, ĐIỂM DANH VÀ HỌC LIỆU THỰC HÀNH

* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

## 6.1. Sơ đồ chức năng Quản lý Lớp học MOS, Điểm danh và Học liệu thực hành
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

*(Chi tiết `Bảng 6-1: UC1.2`, `Bảng 6-2: UC2.1`, `Bảng 6-3: UC2.2` được trình bày đầy đủ tại [01_Chuong6_QuanLyLopHoc_DiemDanh_HocLieu.md](./GiaiDoan_05_ThietKeChiTiet_Chuong6_7_8/01_Chuong6_QuanLyLopHoc_DiemDanh_HocLieu.md)).*

## 6.3. Sơ đồ dữ liệu của chức năng 1
```mermaid
erDiagram
    KHOAHOC ||--o{ LOPHOC : "makhoahoc"
    GIANGVIEN ||--o{ LOPHOC : "magv"
    LOPHOC ||--o{ GHIDANH : "malop"
    HOCVIEN ||--o{ GHIDANH : "mahv"
    LOPHOC ||--|{ BAIHOC_LOP : "malop"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "mabaihoc"
```
*Hình 6-3. Sơ đồ dữ liệu của Chức năng 1*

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
```
*Hình 6-4. Sơ đồ tuần tự của Chức năng 1*

---

# CHƯƠNG 7. THIẾT KẾ CHO CHỨC NĂNG 2: GIAO, NỘP VÀ CHẤM BÀI TẬP THỰC HÀNH MOS

* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

## 7.1. Sơ đồ chức năng Giao, Nộp và Chấm bài tập thực hành MOS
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

*(Chi tiết `Bảng 7-1: UC3.1`, `Bảng 7-2: UC3.2`, `Bảng 7-3: UC3.3` được trình bày đầy đủ tại [02_Chuong7_GiaoNopCham_BaiTapMOS.md](./GiaiDoan_05_ThietKeChiTiet_Chuong6_7_8/02_Chuong7_GiaoNopCham_BaiTapMOS.md)).*

## 7.3. Sơ đồ dữ liệu của chức năng 2
```mermaid
erDiagram
    LOPHOC ||--|{ BAIHOC_LOP : "malop"
    BAIHOC_LOP ||--o{ BAITAP : "mabaihoc"
    BAITAP ||--o{ BAINOP_HV : "mabaitap"
    HOCVIEN ||--o{ BAINOP_HV : "mahv"
```
*Hình 7-3. Sơ đồ dữ liệu của Chức năng 2*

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
    UI->>API: POST /api/upload & POST /api/db
    API->>DB: INSERT / UPDATE BAINOP_HV (Đúng hạn / Trễ hạn)
    DB-->>API: Lưu bài nộp thành công
    API-->>UI: { ok: true }
    GV->>UI: Tải bài làm về chấm, nhập Điểm (0-10) & Nhận xét sửa lỗi
    UI->>API: POST /api/db (Cập nhật chấm điểm BAINOP_HV)
    API->>DB: UPDATE BAINOP_HV SET diemso, nhanxet_gv, trangthai_nop = 'Đã chấm'
    DB-->>API: Khóa nộp đè & Cập nhật ĐTB rèn luyện
```
*Hình 7-4. Sơ đồ tuần tự của Chức năng 2*

---

# CHƯƠNG 8. THÀNH PHẦN GIAO DIỆN
*(Xem chi tiết Sơ đồ phân luồng Menu `Hình 8-1`, `Bảng 8-1` 06 màn hình Input, `Bảng 8-2` 04 màn hình Output và Bản thiết kế Wireframe / Figma tại [01_DacTa_ManHinh_Input_Output_Va_Wireframe_Figma.md](./GiaiDoan_08_GiaoDienWeb_3VaiTro/01_DacTa_ManHinh_Input_Output_Va_Wireframe_Figma.md) và tệp Vector Figma [ThietKe_Figma_3ManHinh_MOS.svg](./ThietKe_Figma_3ManHinh_MOS.svg)).*

---

# TÀI LIỆU THAM KHẢO
[1] Trịnh Thanh Duy (2026). *Tài liệu hướng dẫn Đồ án Thực tập Chuyên ngành và Phân tích Thiết kế Hệ thống Thông tin*, Khoa Công nghệ Thông tin, Trường Đại học Công nghệ Sài Gòn (STU).  
[2] Alan Dennis, Barbara Haley Wixom, David Tegarden (2020). *Systems Analysis and Design: An Object-Oriented Approach with UML (6th Edition)*, Wiley.  
[3] Kenneth E. Kendall, Julie E. Kendall (2019). *Systems Analysis and Design (10th Edition)*, Pearson Education.  
[4] Microsoft Corporation (2025). *Microsoft Office Specialist (MOS) Exam Objectives – Word, Excel, PowerPoint (Office 2019 / Microsoft 365)*.
