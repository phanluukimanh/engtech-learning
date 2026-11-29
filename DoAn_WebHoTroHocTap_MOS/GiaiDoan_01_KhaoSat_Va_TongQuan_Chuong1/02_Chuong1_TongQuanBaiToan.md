# TRƯỜNG ĐẠI HỌC CÔNG NGHỆ SÀI GÒN
## KHOA CÔNG NGHỆ THÔNG TIN

---

# ĐỒ ÁN PHÂN TÍCH THIẾT KẾ HỆ THỐNG THÔNG TIN

**Đề tài:**  
## XÂY DỰNG WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS

* **Giảng viên hướng dẫn:** Thạc sĩ Trịnh Thanh Duy
* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

**TP.HCM – NĂM 2026**

---

# CHƯƠNG 1. TỔNG QUAN BÀI TOÁN

## 1.1. Giới thiệu bài toán
Trong bối cảnh chuẩn hóa kỹ năng công nghệ thông tin cho sinh viên và người đi làm hiện nay, chứng chỉ Tin học Văn phòng quốc tế **MOS (Microsoft Office Specialist)** đã trở thành tiêu chuẩn đánh giá năng lực sử dụng bộ công cụ Microsoft Office phổ biến tại hầu hết các trường đại học, cao đẳng và doanh nghiệp. Hoạt động giảng dạy và ôn luyện Tin học Văn phòng chuẩn MOS tại trung tâm tập trung vào **03 môn học cốt lõi**: **MOS Word** (soạn thảo và định dạng tài liệu chuyên nghiệp), **MOS Excel** (xử lý bảng tính, công thức hàm thống kê – tra cứu và phân tích dữ liệu) và **MOS PowerPoint** (thiết kế và trình chiếu chuyên nghiệp), kết hợp làm quen với hệ thống thuật ngữ tiếng Anh chuyên ngành trên giao diện Microsoft Office.

Khác với các môn học lý thuyết thuần túy, quy trình dạy và học Tin học Văn phòng chuẩn MOS gắn liền với hoạt động **thực hành trực tiếp trên các tập tin mẫu (Starter Files) theo từng buổi học chuyên đề**: ở mỗi buổi học, Giảng viên cung cấp cho Học viên các tập tin thực hành gốc (`.docx`, `.xlsx`, `.pptx`), tài liệu hướng dẫn các bước thực hiện (*Project / Tasks* dưới dạng `.pdf`) và tệp âm thanh giải thích thuật ngữ chuyên ngành (`.mp3`). Học viên tải tập tin mẫu về máy tính cá nhân, thực hành hoàn thiện các yêu cầu trên phần mềm Word, Excel, PowerPoint rồi nộp lại tập tin bài làm lên hệ thống để Giảng viên kiểm tra, chấm điểm và ghi nhận xét sửa lỗi.

Các nghiệp vụ cốt lõi cần tin học hóa trên nền tảng Web bao gồm: quản lý danh mục môn học MOS và khung bài học chuẩn; quản lý lớp học, phân công giảng viên và xếp học viên vào lớp; quản lý tiến độ buổi học, điểm danh chuyên cần theo ngày học thực tế (kèm cảnh báo khi học viên vắng quá 20% số buổi) và đăng tải học liệu thực hành theo từng buổi; tổ chức giao bài tập thực hành MOS có thời hạn nộp, thu nhận bài làm trực tuyến của học viên, hỗ trợ giảng viên chấm điểm thang 10 kèm nhận xét sửa bài chi tiết; đồng thời tự động tổng hợp tỷ lệ chuyên cần, điểm trung bình rèn luyện và thống kê kết quả học tập của từng lớp, gắn với phân quyền tài khoản cho 03 nhóm người dùng (`Học viên`, `Giảng viên`, `Quản trị viên`).

---

## 1.2. Hiện trạng và vấn đề cần giải quyết
Hiện nay, công tác quản lý lớp học và hỗ trợ học tập các môn Tin học Văn phòng chuẩn MOS vẫn đang được thực hiện rời rạc thông qua các bảng tính Excel cá nhân, sổ điểm danh giấy và các nhóm nhắn tin Zalo/Messenger. Cách thức vận hành thủ công này phát sinh nhiều bất cập trong thực tế giảng dạy và học tập:

1. **Phân tán và dễ thất lạc tập tin thực hành mẫu theo từng buổi học:** Khi giảng viên gửi tập tin thực hành gốc (`.docx`, `.xlsx`, `.pptx`), đề bài hướng dẫn (`.pdf`) hoặc tệp âm thanh giải thích thuật ngữ (`.mp3`) qua nhóm chat Zalo của lớp, các tệp tin nhanh chóng bị trôi theo tin nhắn trao đổi hằng ngày hoặc bị quá hạn lưu trữ không thể tải về. Học viên gặp nhiều khó khăn khi muốn tìm lại đúng bộ tập tin thực hành của từng chuyên đề để tự ôn luyện tại nhà.
2. **Khó khăn trong việc thu nhận bài tập thực hành, kiểm soát hạn nộp và phản hồi sửa lỗi:** Học viên sau khi làm bài trên Word, Excel, PowerPoint phải gửi lẻ tẻ tệp bài làm qua tin nhắn riêng hoặc Email cho giảng viên. Giảng viên mất rất nhiều thời gian tải từng tệp về máy, đối chiếu thủ công xem học viên nào nộp đúng hạn, trễ hạn hay chưa nộp bài; trong khi đó, lời nhận xét sửa lỗi của giảng viên gửi qua tin nhắn cũng dễ bị thất lạc, học viên không có nơi tra cứu tập trung để rút kinh nghiệm cho các bài thực hành sau.
3. **Chậm trễ trong theo dõi điểm danh chuyên cần và phát hiện học viên nghỉ quá quy định:** Việc điểm danh trên giấy ở đầu mỗi buổi học khiến giảng viên và người quản lý tốn thời gian cộng dồn thủ công, khó phát hiện kịp thời những học viên vắng mặt vượt ngưỡng quy định (trên 20% tổng số buổi học của khóa) để nhắc nhở và đôn đốc.
4. **Mất nhiều công sức khi tổng hợp tiến độ và đánh giá kết quả rèn luyện cuối khóa:** Khi cần tổng hợp tỷ lệ đi học chuyên cần, số lượng bài tập thực hành đã hoàn thành và điểm trung bình rèn luyện của từng học viên trong lớp để đánh giá mức độ sẵn sàng trước khi đăng ký dự thi chứng chỉ MOS, giảng viên và quản trị viên phải ghép nối dữ liệu thủ công từ nhiều tệp bảng tính khác nhau, dễ xảy ra nhầm lẫn và sai sót số liệu.

Vì vậy, việc xây dựng một **Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS** tập trung, đồng bộ dữ liệu giữa Quản trị viên – Giảng viên – Học viên và tự động hóa khâu quản lý học liệu, điểm danh, giao – nộp – chấm bài tập thực hành là hết sức cần thiết.

---

## 1.3. Mục tiêu của hệ thống
Hệ thống được phân tích, thiết kế và xây dựng nhằm đạt được 04 mục tiêu trọng tâm sau:

* **Quản lý tập trung danh mục môn học, lớp học và học liệu thực hành MOS:** Chuẩn hóa dữ liệu 03 môn học (*MOS Word, MOS Excel, MOS PowerPoint*), khung bài học chuẩn (15 bài học khung chia đều cho 3 môn), hồ sơ giảng viên, hồ sơ học viên, lớp học và kho tập tin thực hành mẫu theo đúng trình tự từng buổi học trên một cơ sở dữ liệu thống nhất.
* **Khép kín quy trình Giao – Nộp – Chấm điểm và Nhận xét bài tập thực hành trực tuyến:** Hỗ trợ giảng viên giao đề bài tập thực hành gắn với từng bài học của lớp kèm thời hạn nộp (`Deadline`); hỗ trợ học viên nộp tập tin bài làm (`.docx`, `.xlsx`, `.pptx`) trực tuyến, tự động phân loại trạng thái `Đúng hạn` hoặc `Trễ hạn` theo giờ chuẩn máy chủ (`UTC+7`), cho phép nộp đè bản sửa lỗi trước khi chấm và khóa nộp đè sau khi giảng viên đã chấm điểm (`0,0 – 10,0`) kèm nhận xét chi tiết.
* **Tối ưu hóa công tác điểm danh buổi học và theo dõi tiến độ cá nhân:** Cung cấp công cụ điểm danh nhanh theo từng buổi học thực tế (mặc định tích sẵn *Có mặt* để thao tác nhanh trong vòng dưới 60 giây), tự động tính tỷ lệ `% chuyên cần`, bật cảnh báo khi học viên vắng quá 20% số buổi và tính Điểm trung bình rèn luyện hai nhóm kỹ năng (*Lý thuyết thuật ngữ MOS* và *Thực hành Office*).
* **Hỗ trợ thống kê và giám sát chất lượng học tập theo lớp:** Cung cấp tức thời các bảng thống kê sĩ số lớp học, tỷ lệ chuyên cần, tình trạng hoàn thành bài tập thực hành (`Đúng hạn`, `Trễ hạn`, `Chưa nộp`) và mặt bằng điểm rèn luyện của từng lớp phục vụ công tác quản lý và giảng dạy.

---

## 1.4. Phạm vi
* **Phạm vi nghiệp vụ:** Hệ thống quản lý trọn vẹn quy trình hỗ trợ giảng dạy và học tập Tin học Văn phòng chuẩn MOS gồm **03 nhóm nghiệp vụ chính (09 chức năng)**:
  1. *Nhóm 1 – Quản trị danh mục, lớp học và tài khoản:* Quản lý danh mục 03 môn học MOS (*MOS Word, MOS Excel, MOS PowerPoint*) và khung bài học chuẩn; quản lý lớp học, phân công giảng viên và xếp học viên vào danh sách lớp (kiểm tra sĩ số và chống thêm trùng học viên trong cùng lớp); xác thực đăng nhập bằng mã định danh/Email (`SHA-256`), đổi mật khẩu và phân quyền tài khoản (áp dụng khóa mềm *Soft Delete* bảo toàn lịch sử).
  2. *Nhóm 2 – Quản lý giảng dạy, điểm danh và học liệu thực hành:* Giảng viên quản lý tiến độ các buổi học của lớp, đăng tải đa tệp học liệu thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`); điểm danh chuyên cần theo buổi học (chỉ mở điểm danh cho buổi có ngày $\le$ ngày hiện tại `UTC+7` và cảnh báo khi học viên vắng $> 20\%$); Học viên xem lịch trình buổi học, nghe hướng dẫn thuật ngữ và tải tập tin thực hành gốc.
  3. *Nhóm 3 – Giao, nộp, chấm bài tập thực hành MOS và thống kê kết quả:* Giảng viên giao bài tập thực hành theo bài học và nhóm kỹ năng (*Lý thuyết MOS* / *Thực hành Office*) kèm hạn nộp; Học viên nộp tập tin bài làm trực tuyến ($\le 10\text{MB}$, được nộp đè khi chưa chấm); Giảng viên chấm điểm thang `0,0 – 10,0`, ghi nhận xét sửa bài, khóa nộp đè và xem thống kê chuyên cần – kết quả bài tập của lớp.
* **Phạm vi đối tượng và đơn vị áp dụng:** Hệ thống được thiết kế áp dụng cho hoạt động dạy và học các lớp Tin học Văn phòng chuẩn MOS, phục vụ trực tiếp **03 nhóm người dùng có tài khoản phân quyền**: **Học viên**, **Giảng viên** và **Quản trị viên**.
* **Ngoài phạm vi (Các chức năng hệ thống KHÔNG thực hiện):**
  * **Không bán khóa học và không quản lý thu chi học phí – kế toán:** Hệ thống không có giỏ hàng, không xử lý đơn đặt hàng hay thanh toán trực tuyến.
  * **Không quản lý quy trình tiếp nhận phiếu tư vấn tuyển sinh và không xếp phòng học – ca học phức tạp:** Học viên sau khi đăng ký tại văn phòng sẽ được Quản trị viên cấp tài khoản và thêm trực tiếp vào lớp học trên hệ thống.
  * **Không chấm điểm tự động thao tác chuột trong phần mềm Office, không tổ chức thi sát hạch và không cấp chứng chỉ nội bộ:** Giảng viên kiểm tra tệp bài làm của học viên để chấm điểm và nhận xét; kết quả rèn luyện trên hệ thống giúp học viên tự đánh giá năng lực trước khi đăng ký dự thi chứng chỉ MOS tại đơn vị khảo thí độc lập bên ngoài (IIG Việt Nam).
  * **Không tổ chức dạy học trực tuyến qua video livestream.**

---

## 1.5. Đối tượng sử dụng
Các nhóm đối tượng trực tiếp sử dụng hệ thống và đối tượng liên quan (không trực tiếp thao tác trên phần mềm) được tổng hợp tại **Bảng 1-1**:

| Đối tượng | Vai trò trong hệ thống | Nhu cầu sử dụng / Liên quan chính |
| :--- | :--- | :--- |
| **Học viên** | Người theo học trực tiếp (tài khoản `HVxxx` / Email) | Đăng nhập và đổi mật khẩu cá nhân; xem lịch trình các buổi học của lớp MOS đã tham gia; nghe hướng dẫn thuật ngữ (`.mp3`) và tải tập tin thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`); nộp tập tin bài làm trực tuyến; theo dõi tỷ lệ chuyên cần, điểm số từng bài tập, lời nhận xét sửa bài của giảng viên và Điểm trung bình rèn luyện. |
| **Giảng viên** | Người trực tiếp giảng dạy và đánh giá (tài khoản `GVxxx`) | Đăng nhập và đổi mật khẩu; xem danh sách lớp MOS phụ trách và danh sách học viên; cập nhật nội dung buổi học và đăng tải tập tin thực hành mẫu theo từng bài học; điểm danh chuyên cần từng buổi học (theo dõi cảnh báo vắng $> 20\%$); giao bài tập thực hành có hạn nộp; chấm điểm thang `10`, ghi nhận xét sửa bài và xem thống kê kết quả học tập của lớp. |
| **Quản trị viên** | Người quản trị chương trình, lớp học và hệ thống (tài khoản `NVxxx` / `admin`) | Quản lý danh mục 03 môn học MOS (*MOS Word, MOS Excel, MOS PowerPoint*) và khung bài học chuẩn; quản lý hồ sơ giảng viên, hồ sơ học viên; khởi tạo lớp học, gán giảng viên và thêm học viên vào lớp; cấp phát, phân quyền và khóa mềm tài khoản người dùng; giám sát báo cáo thống kê sĩ số, chuyên cần và kết quả bài tập toàn hệ thống. |
| **Ban Quản lý / Đơn vị khảo thí MOS ngoài** *(Đối tượng liên quan)* | Đối tượng liên quan (không trực tiếp sử dụng hệ thống) | Ban Quản lý tiếp nhận báo cáo thống kê tổng hợp do Quản trị viên xuất ra để nắm bắt chất lượng đào tạo; Đơn vị khảo thí độc lập bên ngoài (IIG Việt Nam) tổ chức kỳ thi sát hạch và cấp chứng chỉ MOS quốc tế cho học viên. |

*Bảng 1-1: Đối tượng sử dụng hệ thống và đối tượng liên quan*
