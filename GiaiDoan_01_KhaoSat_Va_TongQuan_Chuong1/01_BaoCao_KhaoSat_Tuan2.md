# TRƯỜNG ĐẠI HỌC CÔNG NGHỆ SÀI GÒN
## KHOA CÔNG NGHỆ THÔNG TIN
─────────────────────────

# BÁO CÁO CÔNG VIỆC TUẦN 2 (WEEK 2)
* **HỌC PHẦN:** ĐỒ ÁN PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG THÔNG TIN
* **ĐỀ TÀI:** XÂY DỰNG HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP CHO TRUNG TÂM NGOẠI NGỮ VÀ TIN HỌC VĂN PHÒNG

| Thông tin | Chi tiết |
| :--- | :--- |
| **Giảng viên hướng dẫn:** | Cô Nguyễn Thị Thanh Xuân |
| **Nhóm thực hiện:** | Nhóm 528 |
| **Sinh viên thực hiện:** | 1. Phan Lưu Kim Anh – MSSV: `DH52300071`<br>2. Nguyễn Hữu Bảo – MSSV: `DH52302430` |
| **Nội dung báo cáo W2:** | Thực hiện Bước 1 (Xác định Mục tiêu & Phạm vi) và Bước 2 (4 Phương pháp Thu thập Thông tin) của Quy trình Khảo sát Nghiệp vụ |

---

## PHẦN I. BƯỚC 1: XÁC ĐỊNH MỤC TIÊU VÀ PHẠM VI CỦA HỆ THỐNG

Trung tâm Ngoại ngữ và Tin học Văn phòng là đơn vị chuyên tổ chức giảng dạy, ôn luyện kiến thức và kỹ năng (trung tâm chỉ đào tạo và hướng dẫn học tập trên lớp) gồm hai mảng chính:
* **Tiếng Anh (2 kỹ năng Nghe – Đọc):** Các khóa học ôn luyện 2 kỹ năng Nghe (`Listening`) và Đọc (`Reading`) được phân chia theo mốc điểm mục tiêu (ví dụ: Khóa mục tiêu `450+`, `600+`, `750+`).
* **Tin học văn phòng:** Các khóa học kỹ năng sử dụng `Word`, `Excel`, `PowerPoint` (hướng dẫn Lý thuyết kết hợp Thực hành trên phòng máy).

Tại trung tâm, mỗi lớp học khi mở được sắp xếp vào **một Phòng học cố định**, **một Ca học (lịch học) cố định trong tuần** (ví dụ: `Ca Tối 2-4-6` hoặc `Ca Tối 3-5-7`) và **một Giảng viên phụ trách cố định xuyên suốt khóa học**. Học viên khi đăng ký học hoàn tất thủ tục ghi danh tại quầy sẽ được xếp ngay vào danh sách lớp chính thức để bắt đầu học tập.

Dưới đây là kết quả khảo sát Bước 1 trả lời 03 câu hỏi trọng tâm:

### 1. Đối tượng sử dụng hệ thống là ai? (Phòng ban nào, đối tượng người dùng nào?)
Hệ thống được xây dựng phục vụ cho 05 nhóm đối tượng người dùng trực tiếp tại các bộ phận của Trung tâm như trong Bảng 1.1:

| STT | Bộ phận / Phòng ban | Đối tượng người dùng | Công việc thực hiện trên hệ thống |
| :---: | :--- | :--- | :--- |
| **1** | Bộ phận Tư vấn & Hỗ trợ Học viên *(Phòng Tư vấn Tuyển sinh)* | **Nhân viên Tư vấn** | - Tiếp nhận nhu cầu tìm hiểu khóa học của học viên; tư vấn chọn khóa học phù hợp (khóa Tiếng Anh 2 kỹ năng Nghe – Đọc theo mốc điểm `450+`, `600+`, `750+` hoặc khóa Tin học văn phòng) và giới thiệu lớp có ca học cố định phù hợp.<br>- Tiếp nhận và trả lời các câu hỏi thắc mắc của học viên gửi lên hệ thống (về lộ trình học, lịch khai giảng, nội dung buổi học, tài liệu...). |
| **2** | Bộ phận Giáo vụ *(Phòng Đào tạo – Học vụ)* | **Nhân viên Giáo vụ** | - Quản lý danh mục khóa học (Tiếng Anh 2 kỹ năng phân theo mốc điểm `450+`, `600+`, `750+`; Tin học văn phòng), danh sách phòng học cố định và các ca học cố định.<br>- Mở lớp học mới, gán lịch học cố định, phòng học cố định và giảng viên phụ trách (kiểm tra không trùng phòng, không trùng giảng viên cùng ca).<br>- Thực hiện Ghi danh xếp lớp cho học viên: kiểm tra lớp còn chỗ trống, kiểm tra không trùng ca học cố định và đưa học viên vào danh sách lớp chính thức.<br>- Theo dõi tình hình chuyên cần và tổng hợp kết quả học tập của các lớp. |
| **3** | Bộ phận Giảng dạy *(Tổ Tiếng Anh & Tổ Tin học)* | **Giảng viên** | - Xem lịch giảng dạy cố định và danh sách học viên chính thức của các lớp mình phụ trách.<br>- Điểm danh học viên theo từng buổi học trên lớp (`Có mặt`, `Vắng`).<br>- Đăng tải tài liệu bài giảng (file nghe Listening, bài đọc Reading cho lớp Tiếng Anh; tài liệu hướng dẫn và file mẫu Word/Excel/PowerPoint cho lớp Tin học).<br>- Giao bài tập rèn luyện về nhà (bài tập Nghe – Đọc hoặc bài tập Thực hành Tin học), xem bài nộp của học viên để chấm điểm bài tập và ghi nhận xét sửa bài. |
| **4** | Người học | **Học viên** | - Xem danh sách các khóa học, lịch mở lớp đang tuyển sinh.<br>- Gửi yêu cầu tư vấn khóa học hoặc gửi câu hỏi thắc mắc lên hệ thống và xem câu trả lời phản hồi từ Nhân viên Tư vấn.<br>- Xem thời khóa biểu cố định, phòng học cố định của lớp mình đang theo học và theo dõi số buổi điểm danh chuyên cần.<br>- Tải tài liệu học tập, nộp bài tập trực tuyến và xem điểm số, lời phê sửa bài của giảng viên cho từng bài tập. |
| **5** | Ban Quản lý & Quản trị Hệ thống | **Quản trị viên / Quản lý Trung tâm** | - Quản lý tài khoản người dùng và phân quyền truy cập theo 5 vai trò.<br>- Xem báo cáo thống kê hoạt động đào tạo: số lượng yêu cầu tư vấn/hỏi đáp, số lượng lớp học đang mở, sĩ số học viên từng lớp, tỷ lệ đi học chuyên cần và kết quả làm bài tập của học viên. |

*Bảng 1.1: Các bộ phận và đối tượng trực tiếp sử dụng hệ thống*

---

### 2. Khó khăn chính hiện tại là gì? (Vấn đề cốt lõi cần giải quyết & Mục tiêu hệ thống)

#### 2.1. Những khó khăn chính trong cách quản lý thủ công hiện tại
Hiện nay, trung tâm đang quản lý thông tin đào tạo bằng các file bảng tính Excel rời rạc kết hợp với việc tư vấn, giải đáp thắc mắc và gửi tài liệu/bài tập qua Zalo / Facebook. Quy trình này gặp phải 05 khó khăn cốt lõi:
1. **Dễ bỏ sót yêu cầu tư vấn và câu hỏi thắc mắc của học viên:**
   * Học viên nhắn tin hỏi thông tin khóa học (nên học khóa Tiếng Anh Nghe – Đọc mốc điểm `450+` hay `600+`, lịch khai giảng, thời gian học) hoặc gửi câu hỏi thắc mắc trong quá trình học qua nhiều kênh chat khác nhau. Nhân viên tư vấn xử lý thủ công nên dễ bị trôi tin nhắn, phản hồi chậm hoặc không kiểm soát được câu hỏi nào đã trả lời, câu hỏi nào còn chờ xử lý.
2. **Dễ trùng phòng học cố định, trùng giảng viên và vượt sức chứa phòng khi mở lớp:**
   * Nhân viên giáo vụ lập danh sách mở lớp trên file Excel riêng lẻ nên dễ xảy ra tình trạng gán 2 lớp học cùng một Ca học cố định vào cùng một Phòng học, hoặc phân công 1 Giảng viên dạy 2 lớp trong cùng một ca (ví dụ: cùng Ca tối 2-4-6).
   * Khi xếp học viên vào lớp thủ công, nhân viên dễ nhận vượt quá sức chứa cố định của phòng học hoặc phòng máy tính.
3. **Mất thời gian tra cứu chỗ trống và kiểm tra trùng lịch học khi ghi danh xếp lớp:**
   * Khi học viên đăng ký vào lớp, nhân viên giáo vụ phải dò tìm thủ công trên nhiều sheet Excel xem lớp đó còn chỗ trống hay không, hoặc học viên đăng ký học đồng thời cả lớp Tiếng Anh và lớp Tin học có bị trùng ca học cố định với nhau không trước khi thêm tên vào danh sách lớp.
4. **Thất lạc tài liệu học tập và khó quản lý việc giao – nộp – chấm bài tập trên lớp:**
   * Giảng viên gửi tài liệu bài giảng, file nghe Listening, bài đọc Reading hoặc file bài tập thực hành Word/Excel qua nhóm Zalo khiến tài liệu dễ bị trôi tin nhắn hoặc hết hạn tải về.
   * Học viên nộp bài tập rèn luyện rải rác qua tin nhắn Zalo hoặc Email làm giảng viên mất nhiều thời gian tổng hợp, khó kiểm soát ai đã làm bài hay chưa làm bài; học viên cũng không có nơi tra cứu lại điểm bài tập và lời sửa bài của giảng viên.
5. **Tốn công sức khi điểm danh giấy và theo dõi tiến độ học tập của học viên:**
   * Giảng viên điểm danh trên giấy mỗi buổi học khiến giáo vụ và giảng viên khó nắm bắt nhanh tỷ lệ đi học chuyên cần của từng học viên cũng như kết quả làm bài tập rèn luyện (2 kỹ năng Nghe – Đọc hoặc Thực hành Tin học) trong suốt khóa học.

#### 2.2. Mục tiêu của hệ thống mới
Hệ thống được xây dựng nhằm giải quyết trực tiếp 05 khó khăn trên:
* **Hỗ trợ tư vấn khóa học và giải đáp thắc mắc tập trung:** Cung cấp kênh trực tuyến để học viên gửi yêu cầu tư vấn hoặc đặt câu hỏi thắc mắc; giúp Nhân viên Tư vấn theo dõi trạng thái (`Chờ phản hồi` / `Đã trả lời`), tư vấn đúng khóa học và phản hồi kịp thời.
* **Quản lý tập trung dữ liệu đào tạo:** Lưu trữ thống nhất thông tin khóa học (Tiếng Anh 2 kỹ năng theo mốc điểm, Tin học văn phòng), phòng học cố định, ca học cố định, lớp học, giảng viên và học viên trên một ứng dụng Web.
* **Kiểm soát chặt chẽ khâu Mở lớp và Ghi danh xếp lớp:** Tự động kiểm tra chống trùng phòng học cố định, chống trùng lịch giảng viên khi mở lớp; khi ghi danh học viên vào lớp, hệ thống tự động kiểm tra sĩ số phòng, chống trùng ca học và thêm học viên vào danh sách lớp chính thức.
* **Cung cấp không gian hỗ trợ học tập (LMS) trực tuyến đơn giản:** Giúp giảng viên điểm danh từng buổi học, đăng tài liệu bài giảng, giao bài tập rèn luyện và chấm điểm – nhận xét trực tiếp; giúp học viên tải tài liệu, nộp bài tập và xem kết quả sửa bài thuận tiện.
* **Tự động tổng hợp chuyên cần và kết quả rèn luyện:** Tự động thống kê số buổi đi học (`% chuyên cần`) và điểm trung bình các bài tập trong khóa học của học viên, đồng thời xuất báo cáo tổng hợp tình hình đào tạo và kết quả học tập của các lớp.

---

### 3. Giới hạn phạm vi dự án? (Bắt đầu từ bộ phận nào và kết thúc ở đâu?)
Để dự án bám sát đúng đề tài Quản lý đào tạo và Hỗ trợ học tập, phạm vi của hệ thống được giới hạn từ điểm đầu đến điểm cuối như tại Hình 1.1:

| 1. ĐIỂM BẮT ĐẦU (Bộ phận Tư vấn & Giáo vụ) | 2. GIẢNG DẠY & HỖ TRỢ HỌC TẬP (Giảng viên, Tư vấn & Học viên) | 3. ĐIỂM KẾT THÚC (Giáo vụ & Quản lý Trung tâm) |
| :--- | :--- | :--- |
| Tư vấn khóa học (Tiếng Anh 2 kỹ năng mốc `450+`, `600+`, `750+` & Tin học) & Trả lời thắc mắc $\rightarrow$ Mở lớp cố định $\rightarrow$ Ghi danh xếp học viên vào lớp | Học theo lịch & phòng cố định $\rightarrow$ Điểm danh từng buổi $\rightarrow$ Đăng tài liệu, Giao - Nộp - Chấm bài tập rèn luyện & Giải đáp thắc mắc | Tổng hợp `% Chuyên cần` các buổi học & `Điểm trung bình bài tập` rèn luyện $\rightarrow$ Báo cáo kết quả học tập của các lớp |

*Hình 1.1: Ranh giới quy trình nghiệp vụ của hệ thống từ điểm bắt đầu đến điểm kết thúc*

* **Điểm bắt đầu của dự án:** Bắt đầu tại Bộ phận Tư vấn & Hỗ trợ Học viên và Bộ phận Giáo vụ khi nhân viên giáo vụ thiết lập danh mục khóa học (Tiếng Anh 2 kỹ năng Nghe – Đọc theo mốc điểm `450+`, `600+`, `750+` và Tin học văn phòng), phòng học cố định, ca học cố định và mở lớp; Nhân viên Tư vấn tiếp nhận yêu cầu tìm hiểu, tư vấn chọn lớp học phù hợp và giải đáp thắc mắc; Nhân viên Giáo vụ thực hiện ghi danh xếp học viên vào danh sách lớp chính thức (sau khi kiểm tra sĩ số phòng và không trùng ca học cố định).
* **Khâu xử lý trong quá trình dạy và học:** Diễn ra giữa Giảng viên, Nhân viên Tư vấn và Học viên trong lớp, bao gồm: xem thời khóa biểu và phòng học cố định, điểm danh chuyên cần từng buổi học, đăng tải tài liệu học tập, giao bài tập rèn luyện (bài tập Nghe – Đọc hoặc bài tập Lý thuyết – Thực hành Tin học), học viên nộp bài tập trực tuyến, giảng viên chấm điểm – nhận xét sửa bài, và nhân viên tư vấn tiếp tục giải đáp các thắc mắc của học viên.
* **Điểm kết thúc của dự án:** Kết thúc tại Bộ phận Giáo vụ & Quản lý Trung tâm khi kết thúc khóa học: hệ thống tự động tổng hợp bảng theo dõi quá trình học tập của học viên (tỷ lệ `% chuyên cần` các buổi học và `điểm trung bình` các bài tập rèn luyện trên lớp) và xuất báo cáo thống kê tình hình đào tạo (số lượng tư vấn/hỏi đáp, sĩ số các lớp học, tỷ lệ chuyên cần và kết quả làm bài tập của học viên).
* **Giới hạn ngoài phạm vi (Hệ thống KHÔNG thực hiện):**
  * Hệ thống chỉ tập trung vào nghiệp vụ quản lý đào tạo và hỗ trợ học tập; không quản lý tài chính – kế toán, không tính toán doanh thu – lợi nhuận hay lương thưởng.
  * Trung tâm chỉ giảng dạy và giao bài tập rèn luyện trên lớp, không tổ chức kỳ thi sát hạch/cấp chứng chỉ.
  * Phòng học, ca học và giảng viên của lớp là cố định xuyên suốt khóa học; không xử lý đổi phòng lẻ hay dời lịch từng buổi.
  * Mảng Tiếng Anh chỉ đào tạo 2 kỹ năng (Nghe – Đọc) theo mốc điểm mục tiêu, không bao gồm kỹ năng Nói (Speaking) hay Viết luận (Writing).

---

## PHẦN II. BƯỚC 2: THỰC HIỆN 4 PHƯƠNG PHÁP THU THẬP THÔNG TIN NGHIỆP VỤ

Nhóm đã áp dụng 04 phương pháp thu thập thông tin theo đúng hướng dẫn của học phần để tìm hiểu quy trình nghiệp vụ thực tế tại Trung tâm Ngoại ngữ và Tin học Văn phòng:

### 1. Phương pháp 1: Phỏng vấn (Interviews)
Nhóm tiến hành phỏng vấn trực tiếp 04 đối tượng đại diện cho các vai trò chính sử dụng hệ thống (`Nhân viên Tư vấn`, `Nhân viên Giáo vụ`, `Giảng viên` và `Học viên`) thông qua bộ câu hỏi mở:

| Đối tượng phỏng vấn | Câu hỏi phỏng vấn của Nhóm | Nội dung trả lời thu thập được | Yêu cầu nghiệp vụ rút ra cho Hệ thống |
| :--- | :--- | :--- | :--- |
| **1. Nhân viên Tư vấn** | "Hàng ngày bộ phận Tư vấn hỗ trợ học viên những công việc gì và gặp khó khăn gì khi giải đáp thắc mắc cho học viên?" | "Công việc chính của chị là tư vấn cho học viên chọn đúng khóa học (ví dụ học viên cần ôn Tiếng Anh 2 kỹ năng Nghe – Đọc thì tư vấn khóa mục tiêu `450+`, `600+` hay `750+`, hoặc khóa Tin học văn phòng Word – Excel – PowerPoint) và chọn lớp có ca học cố định phù hợp. Ngoài ra, học viên thường gửi rất nhiều câu hỏi thắc mắc về lộ trình học, lịch khai giảng, nội dung khóa học. Hiện tại nhắn qua Zalo cá nhân rất dễ bị trôi, nhiều câu hỏi quên chưa trả lời khiến học viên phàn nàn." | - Xây dựng chức năng Tư vấn & Giải đáp thắc mắc (Hỏi – Đáp): Học viên gửi câu hỏi/yêu cầu tư vấn $\rightarrow$ Nhân viên Tư vấn xem danh sách câu hỏi theo trạng thái (`Chờ phản hồi` / `Đã trả lời`), nhập nội dung tư vấn và phản hồi trực tiếp cho học viên. |
| **2. Nhân viên Giáo vụ** | "Khi mở một lớp học mới và ghi danh xếp học viên vào học, bộ phận Giáo vụ sắp xếp lịch học và phòng học như thế nào?" | "Ở trung tâm, mỗi lớp học khi mở được gán cố định 1 Phòng học, 1 Ca học cố định trong tuần (như Ca tối 2-4-6 hoặc Tối 3-5-7) và 1 Giảng viên dạy xuyên suốt từ đầu đến cuối khóa. Khi mở lớp, chị cần kiểm tra phòng đó và giảng viên đó chưa bị gán cho lớp khác cùng ca. Khi học viên hoàn tất thủ tục đăng ký học, chị chỉ cần kiểm tra lớp chưa đầy sĩ số và học viên không bị trùng ca học với lớp khác là xếp vào danh sách lớp chính thức luôn." | - Mỗi lớp có Phòng học cố định, Ca học cố định và Giảng viên cố định.<br>- Kiểm tra không trùng Phòng học và Giảng viên trong cùng Ca học.<br>- Khi ghi danh xếp lớp: kiểm tra sĩ số lớp $\le$ sức chứa phòng và học viên không trùng ca học cố định $\rightarrow$ thêm vào danh sách lớp chính thức. |
| **3. Giảng viên (Tiếng Anh & Tin học)** | "Trong quá trình giảng dạy trên lớp, thầy/cô theo dõi việc đi học và hỗ trợ học viên rèn luyện bài tập bằng cách nào?" | "Trong quá trình dạy theo lịch cố định, mỗi buổi học thầy/cô điểm danh xem học viên có đi học đầy đủ không. Sau mỗi bài học, thầy/cô đăng tài liệu và giao bài tập rèn luyện trên lớp hoặc về nhà (với Tiếng Anh là các bài luyện Nghe – Đọc; với Tin học là các bài tập Lý thuyết – Thực hành Word, Excel, PowerPoint). Học viên nộp bài làm lên hệ thống để thầy/cô chấm điểm và sửa bài, từ đó biết được học viên tiến bộ thế nào." | - Điểm danh học viên theo từng buổi học cố định của lớp (`Có mặt` / `Vắng`).<br>- Đăng tài liệu bài học và giao bài tập rèn luyện theo lớp (bài tập Nghe / Đọc hoặc Lý thuyết / Thực hành).<br>- Học viên nộp bài tập trực tuyến; giảng viên chấm điểm, nhận xét sửa bài và hệ thống tự động tính điểm trung bình bài tập. |
| **4. Học viên** | "Khi tìm hiểu khóa học và trong suốt quá trình theo học tại trung tâm, bạn cần tra cứu và sử dụng những tiện ích gì trên hệ thống?" | "Trước khi đăng ký, mình muốn xem lịch các lớp đang mở và có chỗ để gửi câu hỏi nhờ anh/chị tư vấn chọn khóa TOEIC `450+` hay `600+`. Khi đã vào lớp học rồi thì mình cần xem lịch học cố định, phòng học cố định, tải file nghe Listening / tài liệu bài học thầy cô gửi, nộp bài tập về nhà trên Web và xem lại điểm chấm cùng lời sửa bài của thầy cô cho từng bài tập, cũng như xem mình đã đi học hay nghỉ bao nhiêu buổi." | - Cổng thông tin cho Học viên: Gửi câu hỏi tư vấn/thắc mắc và xem phản hồi.<br>- Xem thời khóa biểu cố định, tải tài liệu, nộp bài tập trực tuyến.<br>- Xem thống kê số buổi đi học (`% chuyên cần`) và bảng điểm các bài tập đã làm. |

*Bảng 2.1: Tổng hợp kết quả thu thập thông tin qua phương pháp Phỏng vấn*

---

### 2. Phương pháp 2: Quan sát trực tiếp (Observation)
Nhóm đã tiến hành quan sát trực tiếp hoạt động làm việc hàng ngày tại Quầy Tư vấn – Giáo vụ và tại Lớp học của trung tâm, ghi nhận các điểm nghẽn thực tế như trong Bảng 2.2:

| Địa điểm quan sát | Hoạt động thực tế quan sát được | Điểm nghẽn (Bottleneck) phát hiện được |
| :--- | :--- | :--- |
| **1. Quầy Tư vấn & Giáo vụ** *(Trước giờ vào ca học tối 17h30 – 18h15)* | Nhân viên tư vấn vừa trực tiếp giải đáp thắc mắc cho học viên tại quầy, vừa kiểm tra tin nhắn hỏi khóa học trên máy tính, đồng thời phải hỏi nhân viên giáo vụ xem lớp `TOEIC 600+ Ca tối 2-4-6` còn chỗ trống hay không để hướng dẫn học viên ghi danh vào lớp. | Nhân viên tư vấn không có màn hình tra cứu nhanh sĩ số lớp hiện tại và không có danh sách quản lý tập trung các câu hỏi thắc mắc của học viên nên dễ bỏ quên các tin nhắn hỏi thông tin từ buổi chiều. |
| **2. Tại Lớp học Tiếng Anh & Phòng máy Tin học** *(Trong ca học tối 18h00 – 20h00)* | Giảng viên điểm danh học viên trên tờ giấy in sẵn. Khi gửi file nghe Listening/bài đọc Reading hoặc file bài tập thực hành Word/Excel, giảng viên gửi qua nhóm Zalo lớp; học viên làm xong gửi file trả lời lại qua Zalo. | Điểm danh trên giấy khiến giáo vụ tốn thời gian nhập lại vào Excel. Tài liệu và bài tập nộp qua Zalo bị trôi tin nhắn khiến giảng viên rất vất vả khi kiểm tra ai đã làm bài tập, chấm điểm và trả lời sửa bài cho từng học viên. |

*Bảng 2.2: Kết quả thu thập thông tin qua phương pháp Quan sát trực tiếp*

---

### 3. Phương pháp 3: Nghiên cứu tài liệu hiện hành (Document Analysis)
Nhóm đã thu thập và phân tích 06 biểu mẫu, sổ sách thực tế đang được sử dụng tại Trung tâm để xác định các thành phần dữ liệu cần lưu trữ trong hệ thống:

| Mã tài liệu | Tên biểu mẫu / Tài liệu hiện hành | Bộ phận lập $\rightarrow$ Bộ phận nhận | Các thông tin chính có trên biểu mẫu |
| :--- | :--- | :--- | :--- |
| **BM-01** | Phiếu Tư vấn & Sổ tiếp nhận Thắc mắc Học viên | Học viên gửi $\rightarrow$ Nhân viên Tư vấn tiếp nhận & Phản hồi | Mã câu hỏi/phiếu tư vấn, Ngày gửi, Họ tên người hỏi, Số điện thoại/Email, Chủ đề quan tâm (Tư vấn khóa Tiếng Anh mốc `450+`/`600+`/`750+`, Tư vấn Tin học, Thắc mắc lịch học/lộ trình/bài học...), Nội dung câu hỏi của học viên, Nội dung trả lời của Nhân viên Tư vấn, Ngày trả lời, Trạng thái (`Chờ phản hồi` / `Đã trả lời`). |
| **BM-02** | Danh mục Khóa học & Lịch mở lớp cố định | Bộ phận Giáo vụ lập $\rightarrow$ Tư vấn viên, Giảng viên & Học viên | Mã khóa học, Tên khóa học, Hệ đào tạo (Tiếng Anh 2 kỹ năng Nghe – Đọc phân theo mốc điểm `450+`, `600+`, `750+` / Tin học văn phòng), Mốc điểm mục tiêu, Tổng số buổi học; Mã lớp, Tên lớp, Ngày khai giảng, Ngày kết thúc, Ca học cố định, Phòng học cố định (Loại phòng, Sức chứa), Giảng viên phụ trách, Sĩ số tối đa, Sĩ số hiện tại. |
| **BM-03** | Phiếu Ghi danh Xếp lớp | Bộ phận Giáo vụ lập khi tiếp nhận học viên vào lớp $\rightarrow$ Học viên | Mã phiếu ghi danh, Ngày đăng ký, Mã học viên, Họ tên, Ngày sinh, Số điện thoại, Email, Mã lớp đăng ký, Tên khóa học, Ca học cố định, Phòng học cố định, Giảng viên phụ trách. |
| **BM-04** | Sổ Điểm danh Lớp học | Giảng viên ghi nhận từng buổi $\rightarrow$ Giáo vụ & Học viên theo dõi | Mã lớp, Ca học cố định, Phòng học cố định, Buổi học thứ mấy (từ Buổi 1 đến Tổng số buổi của khóa), Ngày học, Danh sách học viên chính thức trong lớp và Trạng thái điểm danh (`Có mặt`, `Vắng`), Ghi chú. |
| **BM-05** | Phiếu Giao bài tập & Sổ Chấm bài tập Học viên | Giảng viên lập & chấm điểm $\rightarrow$ Học viên thực hiện & xem kết quả | Mã bài tập/tài liệu, Lớp học, Loại nội dung (`Tài liệu bài giảng` / `Bài tập Nghe – Đọc` / `Bài tập Lý thuyết – Thực hành Tin học`), File đính kèm, Hạn nộp; Thời gian học viên nộp bài, File bài làm của học viên, Điểm số bài tập (thang điểm 10) và Nhận xét sửa bài của giảng viên. |
| **BM-06** | Bảng Tổng hợp Chuyên cần & Kết quả Học tập của Lớp | Hệ thống / Giáo vụ tổng hợp $\rightarrow$ Quản lý Trung tâm & Học viên | Mã lớp, Tên khóa học, Giảng viên phụ trách; Danh sách học viên của lớp, Tổng số buổi có mặt / Tổng số buổi học, Tỷ lệ `% chuyên cần`, Số bài tập đã nộp, Điểm trung bình các bài tập rèn luyện và Đánh giá tiến độ học tập. |

*Bảng 2.3: Phân tích 06 biểu mẫu nghiệp vụ hiện hành tại Trung tâm*

Luồng luân chuyển của 06 biểu mẫu trên giữa các đối tượng trong Trung tâm được thể hiện tại Hình 2.1:

| Bộ phận gửi (Nguồn) | Biểu mẫu / Dữ liệu nghiệp vụ luân chuyển | Bộ phận nhận (Đích) |
| :--- | :--- | :--- |
| Học viên | 1. Gửi yêu cầu Tư vấn / Câu hỏi thắc mắc (`BM-01`) | Bộ phận Tư vấn |
| Bộ phận Tư vấn | 2. Tư vấn khóa học & Trả lời thắc mắc (`BM-01`) | Học viên |
| Bộ phận Giáo vụ | 3. Thông báo Lịch mở lớp & Phòng cố định (`BM-02`) | Bộ phận Tư vấn |
| Học viên | 4. Đăng ký Ghi danh xếp vào lớp học (`BM-03`) | Bộ phận Giáo vụ |
| Bộ phận Giáo vụ | 5. Giao Danh sách lớp & Sổ điểm danh cố định (`BM-02`, `BM-04`) | Bộ phận Giảng viên |
| Bộ phận Giảng viên | 6. Điểm danh, Đăng tài liệu, Giao & Chấm bài tập (`BM-04`, `BM-05`) | Học viên |
| Bộ phận Giảng viên | 7. Cập nhật Chuyên cần & Điểm bài tập của lớp (`BM-04`, `BM-05`) | Bộ phận Giáo vụ |
| Bộ phận Giáo vụ | 8. Báo cáo tổng hợp Chuyên cần & Kết quả học tập các lớp (`BM-06`) | Quản lý Trung tâm |

*Hình 2.1: Sơ đồ luồng luân chuyển tài liệu hiện tại giữa các bộ phận*

---

### 4. Phương pháp 4: Bảng câu hỏi khảo sát (Questionnaires / Surveys)
Để thu thập ý kiến trên diện rộng đối với nhóm người dùng đông nhất là Học viên và Giảng viên, nhóm đã thực hiện khảo sát nhanh qua biểu mẫu Google Forms với 50 Học viên và 10 Giảng viên tại trung tâm. Kết quả thu được như trong Bảng 2.4:

| STT | Câu hỏi khảo sát | Kết quả thống kê | Định hướng chức năng trên Hệ thống mới |
| :---: | :--- | :--- | :--- |
| **1** | Khi cần tư vấn chọn khóa học (mốc điểm Tiếng Anh `450+`, `600+`, `750+` hoặc Tin học) hay có thắc mắc trong quá trình học, bạn mong muốn hệ thống hỗ trợ gì? | - **82% Học viên** muốn có mục Gửi câu hỏi thắc mắc / Yêu cầu tư vấn trực tiếp trên Web và xem lại câu trả lời của Nhân viên Tư vấn rõ ràng.<br>- **76% Học viên** muốn xem trực tuyến danh sách lớp đang mở (ca học cố định, phòng cố định, số chỗ còn trống). | Xây dựng phân hệ **Tư vấn & Giải đáp thắc mắc** cho Nhân viên Tư vấn và màn hình tra cứu lịch mở lớp trực quan. |
| **2** | Việc nhận tài liệu (file nghe Listening, bài đọc Reading, bài tập Word/Excel) và nộp bài tập rèn luyện qua Zalo hiện tại có thuận tiện không? | - **84% Học viên** cho biết tài liệu và file bài tập trên Zalo dễ bị trôi hoặc hết hạn tải.<br>- **90% Giảng viên (9/10 người)** muốn có mục Đăng tài liệu, Giao bài tập và Chấm điểm – Sửa bài riêng theo từng lớp học trên Web. | Xây dựng phân hệ **Hỗ trợ học tập (LMS)** gọn nhẹ: Giảng viên đăng tài liệu & giao bài tập theo lớp $\rightarrow$ Học viên nộp bài $\rightarrow$ Giảng viên chấm điểm & ghi nhận xét. |
| **3** | Trong quá trình học tại trung tâm, bạn muốn theo dõi những thông tin nào nhất trên tài khoản cá nhân của mình? | - **88% Học viên** muốn xem rõ thời khóa biểu cố định, phòng học cố định, số buổi đã điểm danh đi học (`% chuyên cần`) và điểm số kèm lời nhận xét sửa bài của giảng viên cho các bài tập mình đã nộp. | Xây dựng màn hình **Theo dõi lịch học cố định, thống kê chuyên cần tự động và bảng kết quả bài tập rèn luyện** trực tuyến. |

*Bảng 2.4: Tổng hợp kết quả thu thập từ Bảng câu hỏi khảo sát*

---

## PHẦN III. TỔNG HỢP KẾT QUẢ KHẢO SÁT NGHIỆP VỤ

Qua quá trình thực hiện Bước 1 và Bước 2 của quy trình khảo sát, nhóm đã chốt lại **05 nhóm đối tượng sử dụng** (`Nhân viên Tư vấn`, `Nhân viên Giáo vụ`, `Giảng viên`, `Học viên`, `Quản trị viên`) và **06 luồng nghiệp vụ cốt lõi**, sát thực tế, dễ triển khai của Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng:
1. **Quản lý Danh mục Đào tạo:** Quản lý thông tin Khóa học (Tiếng Anh 2 kỹ năng Nghe – Đọc phân theo mốc điểm mục tiêu `450+`, `600+`, `750+` và Tin học văn phòng `Word`, `Excel`, `PowerPoint`), Phòng học cố định (Phòng lý thuyết & Phòng máy tính kèm sức chứa), Ca học cố định và Hồ sơ Giảng viên / Học viên.
2. **Tư vấn Khóa học & Giải đáp Thắc mắc (Hỏi – Đáp):** Học viên gửi yêu cầu tư vấn chọn khóa học hoặc gửi câu hỏi thắc mắc lên hệ thống; Nhân viên Tư vấn tiếp nhận, tư vấn khóa học/lớp học phù hợp và phản hồi giải đáp thắc mắc trực tiếp cho học viên.
3. **Mở Lớp học với Phòng cố định & Lịch học cố định:** Mở lớp theo khóa học, gán cố định 01 Ca học, 01 Phòng học và 01 Giảng viên phụ trách cho toàn khóa; tự động kiểm tra không trùng phòng cố định, không trùng giảng viên trong cùng ca học và đảm bảo lớp Tin học được xếp vào Phòng máy đúng sức chứa.
4. **Ghi danh Xếp lớp Học viên:** Kiểm tra lớp còn chỗ trống và học viên không bị trùng ca học cố định với lớp khác đang theo học, từ đó ghi danh và đưa học viên vào danh sách lớp chính thức.
5. **Điểm danh & Hỗ trợ Học tập trên lớp (Giao – Nộp – Chấm bài tập):** Giảng viên điểm danh học viên theo từng buổi học cố định; đăng tải tài liệu bài giảng (file nghe Listening, bài đọc Reading Tiếng Anh, file hướng dẫn Tin học) và giao bài tập rèn luyện; học viên tải tài liệu, nộp bài tập trực tuyến; giảng viên chấm điểm và ghi nhận xét sửa bài cho học viên.
6. **Tổng hợp Chuyên cần, Kết quả Bài tập & Báo cáo Đào tạo:** Hệ thống tự động tổng hợp tỷ lệ `% đi học chuyên cần` từ bảng điểm danh và `điểm trung bình các bài tập rèn luyện` của học viên trong khóa học; đồng thời thống kê số lượng tư vấn, sĩ số các lớp và kết quả học tập của từng lớp cho Quản lý Trung tâm.
