# TRƯỜNG ĐẠI HỌC CÔNG NGHỆ SÀI GÒN
## KHOA CÔNG NGHỆ THÔNG TIN
─────────────────────────

# BÁO CÁO KHẢO SÁT NGHIỆP VỤ (GIAI ĐOẠN 1)
* **ĐỀ TÀI:** XÂY DỰNG WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS
* **Giảng viên hướng dẫn:** Thạc sĩ Trịnh Thanh Duy
* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

---

## PHẦN I. BƯỚC 1: XÁC ĐỊNH MỤC TIÊU VÀ PHẠM VI CỦA HỆ THỐNG

Hoạt động đào tạo và ôn luyện kỹ năng **Tin học Văn phòng theo chuẩn quốc tế MOS (Microsoft Office Specialist – phiên bản Office 2019 / Office 365)** tập trung vào **03 môn học cốt lõi**:
1. **MOS Word (Microsoft Word):** Kỹ năng định dạng văn bản chuyên nghiệp, quản lý kiểu mẫu (*Styles*), bảng biểu, mục lục tự động, chú thích và trộn thư (*Mail Merge*).
2. **MOS Excel (Microsoft Excel):** Kỹ năng quản lý trang tính, định dạng dữ liệu có điều kiện (*Conditional Formatting*), sử dụng nhóm hàm tính toán – tra cứu (`SUMIFS`, `COUNTIFS`, `VLOOKUP`, `INDEX/MATCH`), bảng tổng hợp (*PivotTable*) và biểu đồ.
3. **MOS PowerPoint (Microsoft PowerPoint):** Kỹ năng thiết kế bản trình chiếu theo bố cục chuẩn (*Slide Master*), xử lý đồ họa thông minh (*SmartArt*), bảng biểu, hiệu ứng chuyển trang (*Transitions*) và hoạt ảnh (*Animations*).

Phương pháp dạy và học đặc thù của các lớp MOS là **Thực hành trực tiếp trên tập tin mẫu theo từng Project và Task**: ở mỗi buổi học, Giảng viên cung cấp tập tin thực hành gốc chưa xử lý (`.docx`, `.xlsx`, `.pptx`) kèm tài liệu hướng dẫn các yêu cầu thực hành (`.pdf`) và tệp âm thanh giải thích thuật ngữ giao diện Office tiếng Anh (`.mp3`). Học viên tải tập tin mẫu về máy tính, thực hiện đúng các thao tác trên phần mềm Microsoft Office rồi nộp lại tập tin kết quả lên hệ thống để Giảng viên chấm điểm và nhận xét sửa lỗi.

### 1. Đối tượng sử dụng hệ thống là ai?
Hệ thống được thu gọn và chuẩn hóa để phục vụ trực tiếp **03 nhóm đối tượng người dùng (`Actors`)** như trong **Bảng 1.1**:

| STT | Nhóm người dùng | Tác nhân (`Actor`) | Công việc thực hiện trên hệ thống |
| :-: | :--- | :--- | :--- |
| **1** | **Người học** | **Học viên** (`HVxxx`) | - Đăng nhập hệ thống bằng mã học viên hoặc Email cá nhân, đổi mật khẩu bảo mật.<br>- Xem danh sách lớp học MOS mình đang tham gia và lịch trình các buổi học chuyên đề (`Buổi 1..N`).<br>- Xem nội dung bài học, nghe tệp âm thanh hướng dẫn thuật ngữ MOS (`.mp3`) và tải tập tin thực hành gốc (`.docx`, `.xlsx`, `.pptx`, `.pdf`) về máy.<br>- Nộp tập tin bài làm thực hành trực tuyến (được phép nộp đè bản sửa lỗi trước hạn khi giảng viên chưa chấm).<br>- Theo dõi lịch sử điểm danh chuyên cần (`% đi học`), điểm số từng bài tập (`0,0 – 10,0`), lời nhận xét sửa bài của giảng viên và Điểm trung bình rèn luyện cá nhân. |
| **2** | **Bộ phận Giảng dạy** | **Giảng viên** (`GVxxx`) | - Đăng nhập hệ thống, xem danh sách các lớp MOS được phân công phụ trách và danh sách học viên trong lớp.<br>- Quản lý nội dung từng buổi học và đăng tải đa tệp học liệu thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`).<br>- Thực hiện điểm danh chuyên cần học viên theo buổi học (`Có mặt` / `Vắng`) và theo dõi cảnh báo học viên vắng quá $20\%$ số buổi.<br>- Giao bài tập thực hành MOS theo từng bài học kèm tập tin đề gốc và thời hạn nộp (`Deadline`).<br>- Tải bài làm của học viên về kiểm tra, chấm điểm thang `10` và ghi nhận xét sửa lỗi chi tiết theo từng Task. |
| **3** | **Ban Quản trị Hệ thống** | **Quản trị viên** (`NVxxx` / `admin`) | - Quản lý danh mục 03 môn học chuẩn MOS (`MOS Word`, `MOS Excel`, `MOS PowerPoint`) và cây Khung bài học chuẩn.<br>- Quản lý hồ sơ Giảng viên, hồ sơ Học viên và khởi tạo Lớp học MOS (gán Giảng viên phụ trách và thêm Học viên vào danh sách lớp).<br>- Quản lý tài khoản đăng nhập, phân quyền 03 vai trò, khóa/mở khóa mềm tài khoản và đặt lại mật khẩu.<br>- Xem thống kê sĩ số lớp, tỷ lệ chuyên cần và kết quả hoàn thành bài tập thực hành MOS của các lớp. |

*Bảng 1.1: Các nhóm đối tượng trực tiếp sử dụng hệ thống*

---

### 2. Khó khăn hiện tại và Mục tiêu của hệ thống mới

#### 2.1. 04 khó khăn chính khi quản lý dạy – học MOS thủ công qua Zalo và Excel
1. **Trôi và thất lạc tập tin thực hành mẫu (`.docx`, `.xlsx`, `.pptx`) của từng buổi học:** Khi giảng viên gửi file thực hành gốc và file đề PDF qua nhóm Zalo, học viên vào sau hoặc ôn tập lại rất khó tìm đúng file của từng buổi (*Buổi 1, Buổi 2...*), dễ tải nhầm file hoặc file bị hết hạn lưu trữ trên Zalo.
2. **Khó thu thập, phân loại hạn nộp và chấm sửa bài thực hành MOS:** Học viên gửi file bài làm `.docx`/`.xlsx`/`.pptx` qua tin nhắn riêng khiến giảng viên mất nhiều thời gian tải về, khó kiểm soát ai nộp `Đúng hạn`, ai nộp `Trễ hạn`, ai `Chưa nộp`, và học viên không có nơi xem lại lời nhận xét mình làm sai ở Task nào.
3. **Điểm danh thủ công không cảnh báo kịp thời học viên nghỉ nhiều:** Điểm danh trên sổ giấy hoặc file Excel rời rạc khiến giảng viên khó theo dõi tức thời tỷ lệ `% chuyên cần` và không phát hiện sớm các học viên vắng vượt ngưỡng $20\%$ tổng số buổi học.
4. **Rời rạc trong quản lý lớp học và tổng hợp tiến độ rèn luyện:** Quản trị viên và giảng viên phải ghép nối thủ công danh sách học viên, bảng điểm danh và bảng điểm các bài thực hành từ nhiều file khác nhau mỗi khi cần đánh giá mức độ sẵn sàng của học viên trước khi đăng ký thi chứng chỉ MOS.

#### 2.2. 04 mục tiêu của hệ thống mới
1. **Tổ chức tập trung danh mục môn học, lớp học và kho học liệu thực hành MOS theo từng buổi:** Lưu trữ bài bản 03 môn (*MOS Word, MOS Excel, MOS PowerPoint*), khung bài học chuẩn và kho tệp thực hành mẫu theo từng buổi học `1..N`.
2. **Số hóa quy trình Giao – Nộp – Chấm điểm và Nhận xét bài tập thực hành Office:** Tự động kiểm soát hạn nộp (`Đúng hạn` / `Trễ hạn`), cho phép học viên nộp lại bản sửa trước khi chấm, khóa nộp đè sau khi giảng viên chấm điểm (`0,0 – 10,0`) và lưu trữ chi tiết lời sửa bài theo từng Task.
3. **Điểm danh nhanh theo buổi học và tự động cảnh báo chuyên cần:** Hỗ trợ giảng viên điểm danh trực tiếp trên Web theo ngày học thực tế (`UTC+7`), tự động tính tỷ lệ `% chuyên cần` và bật cảnh báo đối với học viên vắng quá $20\%$ số buổi.
4. **Tự động tổng hợp tiến độ và báo cáo kết quả học tập theo lớp:** Cung cấp bảng theo dõi tiến độ cá nhân cho học viên (chuyên cần, số bài đã hoàn thành, Điểm trung bình thực hành) và báo cáo thống kê tổng hợp cho Giảng viên / Quản trị viên.

---

### 3. Giới hạn phạm vi dự án
* **Điểm bắt đầu:** Quản trị viên thiết lập danh mục 03 môn học MOS, khung bài học chuẩn, cấp tài khoản Giảng viên – Học viên, mở lớp học và thêm học viên vào danh sách lớp chính thức.
* **Khâu xử lý trung tâm:** Giảng viên điểm danh từng buổi học, đăng tải tập tin thực hành mẫu & hướng dẫn, giao bài tập thực hành có hạn nộp; Học viên tải học liệu, nộp bài làm trực tuyến; Giảng viên chấm điểm thang `10` và ghi nhận xét sửa bài.
* **Điểm kết thúc:** Hệ thống tự động tổng hợp tỷ lệ `% chuyên cần`, tiến độ nộp bài và `Điểm trung bình thực hành MOS` của từng học viên và xuất thống kê kết quả học tập theo lớp.
* **Giới hạn ngoài phạm vi (Hệ thống KHÔNG thực hiện):**
  * **Không bán khóa học và không quản lý thu chi tài chính:** Không có giỏ hàng, không đặt hàng hay thanh toán học phí trực tuyến.
  * **Không quản lý quy trình tư vấn tuyển sinh và không kiểm tra xếp phòng – ca học phức tạp:** Học viên được Quản trị viên thêm trực tiếp vào lớp học (tương tự mô hình Google Classroom).
  * **Không chấm điểm tự động thao tác trong file Office và không tổ chức thi cấp chứng chỉ nội bộ:** Giảng viên tải file bài nộp của học viên để kiểm tra và nhập điểm chấm + nhận xét; học viên sau khi hoàn thành khóa học sẽ đăng ký thi chứng chỉ MOS tại đơn vị khảo thí độc lập bên ngoài (IIG Việt Nam).

---

## PHẦN II. BƯỚC 2: THỰC HIỆN 04 PHƯƠNG PHÁP THU THẬP THÔNG TIN NGHIỆP VỤ

### 1. Phương pháp 1: Phỏng vấn (Interviews)
| Đối tượng phỏng vấn | Câu hỏi phỏng vấn | Nội dung thu thập được | Yêu cầu rút ra cho hệ thống |
| :--- | :--- | :--- | :--- |
| **1. Quản trị viên** | "Việc tổ chức lớp học MOS và cấp tài khoản cho giảng viên, học viên hiện được quản lý như thế nào?" | "Trung tâm chỉ tập trung 3 môn chuẩn MOS là Word, Excel và PowerPoint. Khi mở lớp mới, mình cần tạo lớp theo môn, gán giảng viên phụ trách và thêm danh sách học viên vào lớp kèm cấp tài khoản để các em đăng nhập lấy bài tập thực hành." | Chức năng quản lý 03 môn học MOS, khung bài học, tạo lớp học, thêm học viên vào lớp (kiểm tra không trùng trong cùng lớp và không vượt sĩ số tối đa) và cấp tài khoản phân quyền 03 vai trò. |
| **2. Giảng viên dạy MOS** | "Khó khăn lớn nhất của thầy/cô khi hướng dẫn thực hành Word, Excel, PowerPoint trên lớp là gì?" | "Mỗi buổi học MOS đều có file thực hành mẫu (`.docx`, `.xlsx`, `.pptx`) và đề bài chia làm nhiều Task. Gửi qua Zalo học viên rất hay làm lạc mất file gốc. Lúc thu bài về nhà thì không biết bạn nào nộp trễ, chấm xong nhắn tin sửa lỗi riêng từng bạn rất cực." | Chức năng đăng đa tệp học liệu theo từng buổi học; điểm danh buổi học (cảnh báo vắng $>20\%$); giao bài tập có hạn nộp; thu bài tập trung, chấm điểm `0–10` và lưu nhận xét sửa bài. |
| **3. Học viên học MOS** | "Khi học thực hành MOS, bạn cần những tiện ích gì nhất trên website của lớp?" | "Mình cần vào đúng buổi học là tải được ngay file Excel/Word mẫu và đề hướng dẫn (có kèm giải thích thuật ngữ tiếng Anh trong đề MOS), làm xong nộp file lên web, nếu phát hiện làm sai trước khi thầy chấm thì nộp lại được, và xem rõ điểm cùng lời thầy sửa từng câu." | Giao diện lộ trình buổi học trực quan, nghe Audio/đọc tài liệu hướng dẫn, tải file mẫu, nộp và nộp đè bài làm trước khi chấm, xem điểm số và tỷ lệ chuyên cần cá nhân. |

### 2. Phương pháp 2: Quan sát trực tiếp (Observation)
* **Tại Phòng máy thực hành MOS:** Quan sát thấy giảng viên mất 10–15 phút đầu giờ để điểm danh giấy và gửi lại file `.xlsx` mẫu cho các học viên bị trôi tin nhắn trên Zalo; cuối buổi mất thêm nhiều thời gian gom file bài làm từ Zalo/Email về từng thư mục trên máy tính cá nhân.

### 3. Phương pháp 3: Nghiên cứu tài liệu hiện hành (04 Biểu mẫu `BM-01` $\rightarrow$ `BM-04`)
| Mã BM | Tên biểu mẫu thực tế | Luồng luân chuyển | Thông tin dữ liệu chính |
| :-: | :--- | :--- | :--- |
| **BM-01** | **Danh mục Môn học MOS, Khung bài học & Danh sách Lớp học** | Quản trị viên lập $\rightarrow$ Giảng viên & Học viên | Mã môn (`MOS-WORD`, `MOS-EXCEL`, `MOS-PPT`), Tên môn, Số buổi chuẩn; Mã lớp, Tên lớp, Giảng viên phụ trách, Lịch học, Ngày khai giảng – kết thúc, Sĩ số hiện tại / tối đa, Danh sách học viên trong lớp. |
| **BM-02** | **Sổ Điểm danh Chuyên cần & Học liệu Buổi học** | Giảng viên cập nhật $\rightarrow$ Học viên & Quản trị viên | Mã lớp, Buổi thứ (`1..N`), Ngày học thực tế, Tên chuyên đề bài học, Tóm tắt nội dung, Danh sách tệp thực hành đính kèm (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`), Trạng thái điểm danh học viên (`Có mặt` / `Vắng`). |
| **BM-03** | **Phiếu Giao Bài tập Thực hành MOS & Chấm nhận xét** | Giảng viên giao & chấm $\leftrightarrow$ Học viên nộp bài | Mã bài tập, Buổi học, Tên Project thực hành, Nhóm kỹ năng (`Lý thuyết MOS` / `Thực hành Office`), File đề gốc, Hạn nộp; Thời gian học viên nộp, File bài làm, Trạng thái (`Đúng hạn` / `Trễ hạn` / `Đã chấm`), Điểm số (`0,0 – 10,0`) và Nhận xét sửa lỗi của giảng viên. |
| **BM-04** | **Bảng Tổng hợp Chuyên cần & Kết quả Rèn luyện Lớp MOS** | Hệ thống tổng hợp $\rightarrow$ Quản trị viên, Giảng viên & Học viên | Mã lớp, Môn học MOS, Giảng viên; Danh sách học viên, Số buổi có mặt / Tổng số buổi (`% chuyên cần`, cảnh báo nếu vắng $>20\%$), Số bài tập đã nộp (`Đúng hạn` / `Trễ hạn` / `Chưa nộp`) và Điểm trung bình thực hành MOS. |

### 4. Phương pháp 4: Bảng câu hỏi khảo sát (Survey)
Khảo sát 40 học viên đang theo học các lớp Tin học Văn phòng chuẩn MOS:
* **87,5%** học viên mong muốn tải file thực hành mẫu `.docx`/`.xlsx`/`.pptx` và nộp bài làm trực tiếp theo từng buổi học trên Web thay vì qua Zalo.
* **85,0%** học viên muốn có tài liệu/âm thanh giải thích các thuật ngữ tiếng Anh thường gặp trên giao diện Microsoft Office khi làm đề MOS.
* **90,0%** học viên muốn theo dõi trực tiếp tỷ lệ chuyên cần, điểm chấm từng bài thực hành và lời sửa lỗi chi tiết của giảng viên trên tài khoản cá nhân.
