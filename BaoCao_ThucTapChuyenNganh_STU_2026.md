# TRƯỜNG ĐẠI HỌC CÔNG NGHỆ SÀI GÒN
## KHOA CÔNG NGHỆ THÔNG TIN

---

# ĐỒ ÁN THỰC TẬP CHUYÊN NGÀNH

### ĐỀ TÀI:
# XÂY DỰNG HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP CHO TRUNG TÂM NGOẠI NGỮ VÀ TIN HỌC VĂN PHÒNG

* **Giảng viên hướng dẫn:** Thạc sĩ Trịnh Thanh Duy
* **Sinh viên thực hiện:** Phan Lưu Kim Anh

**TP. HỒ CHÍ MINH – NĂM 2026**

---

## LỜI CẢM ƠN

Trong suốt quá trình nghiên cứu, phân tích, thiết kế và triển khai thực hiện Đồ án Thực tập Chuyên ngành với đề tài *"Xây dựng hệ thống quản lý đào tạo và hỗ trợ học tập cho trung tâm ngoại ngữ và tin học văn phòng"*, em đã nhận được sự quan tâm, giảng dạy và chỉ dẫn tận tình từ quý Thầy Cô Khoa Công nghệ Thông tin – Trường Đại học Công nghệ Sài Gòn (STU).

Trước hết, em xin bày tỏ lòng biết ơn sâu sắc đến **Thạc sĩ Trịnh Thanh Duy** – Giảng viên hướng dẫn đã trực tiếp định hướng chuyên môn, rà soát chặt chẽ từng quy tắc nghiệp vụ, cấu trúc mô hình hóa hệ thống và góp ý chi tiết để em hoàn thiện đề tài đúng chuẩn mực khoa học và sát với thực tiễn vận hành tại trung tâm đào tạo.

Em cũng xin chân thành cảm ơn quý Thầy Cô trong Khoa Công nghệ Thông tin đã truyền đạt những kiến thức nền tảng và chuyên sâu về Phân tích thiết kế hệ thống thông tin, Hệ quản trị cơ sở dữ liệu, Công nghệ phần mềm và Phát triển ứng dụng Web trong suốt khóa học.

Dù em đã nỗ lực hoàn thiện đầy đủ các phân hệ theo mục tiêu đề ra, song do thời gian và kinh nghiệm thực tế còn hạn chế nên đồ án khó tránh khỏi những thiếu sót nhất định. Em rất mong nhận được những ý kiến đóng góp quý báu từ quý Thầy Cô để tiếp tục hoàn thiện hệ thống tốt hơn.

Em xin trân trọng cảm ơn!

---

## MỤC LỤC

* **PHẦN MỞ ĐẦU**
  * Trang bìa
  * Lời cảm ơn
  * Mục lục
  * Danh mục hình ảnh và bảng biểu
* **CHƯƠNG 1. GIỚI THIỆU**
  * 1.1. Đặt vấn đề và mục tiêu đề tài
    * 1.1.1. Đặt vấn đề
    * 1.1.2. Mục tiêu đề tài
  * 1.2. Những thách thức cần giải quyết
    * 1.2.1. Thách thức về nghiệp vụ
    * 1.2.2. Thách thức về công nghệ / kỹ thuật
  * 1.3. Nội dung và phạm vi thực hiện
    * 1.3.1. Nội dung thực hiện
    * 1.3.2. Phạm vi thực hiện
  * 1.4. Kết quả cần đạt
* **CHƯƠNG 2. PHƯƠNG PHÁP THỰC HIỆN**
  * 2.1. Khảo sát các hệ thống tương tự
    * 2.1.1. Hệ thống thực tế thứ nhất: Phần mềm Quản lý Trung tâm EasyEdu
    * 2.1.2. Hệ thống thực tế thứ hai: Hệ thống Hỗ trợ Học tập CyberSoft LMS
    * 2.1.3. Tổng kết đánh giá và bài học rút ra
  * 2.2. Công nghệ và công cụ sử dụng
  * 2.3. Phân tích yêu cầu
    * 2.3.1. Mô tả các tác nhân (Actors) và phân quyền chi tiết
    * 2.3.2. Các quy trình nghiệp vụ thực tế và Lưu đồ (Flowchart)
    * 2.3.3. Sơ đồ phân cấp chức năng tổng quát (BFD)
    * 2.3.4. Sơ đồ Use Case tổng quát và mô tả sơ lược
* **CHƯƠNG 3. THIẾT KẾ HỆ THỐNG**
  * 3.1. Mô hình dữ liệu
    * 3.1.1. Mô hình dữ liệu mức ý niệm (ERD)
    * 3.1.2. Mô hình dữ liệu mức luận lý / vật lý (Sơ đồ quan hệ các bảng)
    * 3.1.3. Bảng mô tả chi tiết các thực thể vật lý (16 bảng MySQL chuẩn 3NF)
  * 3.2. Mô hình xử lý
    * 3.2.1. Use Case chi tiết và Bảng đặc tả Use Case
    * 3.2.2. Sơ đồ hoạt động – Activity Diagram (Swimlane)
    * 3.2.3. Sơ đồ tuần tự – Sequence Diagram
  * 3.3. Hệ thống màn hình
    * 3.3.1. Hệ thống màn hình người dùng / khách hàng (Khách tìm hiểu & Học viên)
    * 3.3.2. Hệ thống màn hình quản trị viên / nhân viên (Giáo vụ, Giảng viên & Quản trị viên)

---

## DANH MỤC HÌNH ẢNH VÀ BẢNG BIỂU

### Danh mục Hình ảnh
* **Hình 2.1:** Sơ đồ phân cấp chức năng tổng quát (BFD) – 05 nhóm, 17 chức năng
* **Hình 2.2:** Sơ đồ Use Case tổng quát của hệ thống EngTech Learning
* **Hình 3.1:** Sơ đồ thực thể – mối kết hợp mức ý niệm (ERD) của hệ thống EngTech Learning
* **Hình 3.2:** Sơ đồ quan hệ vật lý 16 bảng chuẩn 3NF trên MySQL (`ERD_16Bang_3NF` – `EngTechLearning.drawio`)
* **Hình 3.3:** Sơ đồ Use Case chi tiết Phân hệ 2 (`UseCase_ChiTiet_PhanHe2` – `EngTechLearning.drawio`)
* **Hình 3.4:** Sơ đồ hoạt động Activity Swimlane quy trình Điểm danh và Giao – Nộp – Chấm bài tập
* **Hình 3.5:** Sơ đồ tuần tự chức năng Đăng nhập xác thực SHA-256 và phân luồng RBAC
* **Hình 3.6:** Sơ đồ tuần tự chức năng Ghi danh xếp lớp đồng bộ tuần tự với MySQL

### Danh mục Bảng biểu
* **Bảng 1.1:** Tổng hợp đối tượng trực tiếp sử dụng hệ thống và đối tượng liên quan
* **Bảng 1.2:** Bảng tổng hợp các kết quả cần đạt và tiêu chí đánh giá nghiệm thu
* **Bảng 2.1:** So sánh các hệ thống tương tự và bài học thiết kế cho EngTech Learning
* **Bảng 2.2:** Mô tả các tác nhân và phân quyền chi tiết trong hệ thống
* **Bảng 3.1 – 3.16:** Bảng đặc tả chi tiết 16 thực thể vật lý trong CSDL MySQL (`KHOAHOC` đến `BAINOP_HV`)
* **Đặc tả 1 – 5 (Mục 3.2.1):** Các bảng đặc tả chi tiết Use Case cốt lõi của hệ thống

---

# CHƯƠNG 1. GIỚI THIỆU

## 1.1. Đặt vấn đề và mục tiêu đề tài

### 1.1.1. Đặt vấn đề
Trong bối cảnh chuyển đổi số giáo dục đang diễn ra sâu rộng, nhu cầu trang bị năng lực Tiếng Anh theo chuẩn **TOEIC hai kỹ năng (Nghe – Đọc)** và kỹ năng **Tin học văn phòng (Word, Excel, PowerPoint)** để đáp ứng chuẩn đầu ra tốt nghiệp đại học, cao đẳng cũng như yêu cầu công việc tại doanh nghiệp ngày càng trở nên thiết yếu. Mô hình Trung tâm Ngoại ngữ và Tin học Văn phòng tổ chức giảng dạy trực tiếp (**Offline**) tại phòng học cố định kết hợp hỗ trợ rèn luyện trực tuyến qua nền tảng Web (**Online**) đang là lựa chọn phù hợp nhất đối với đông đảo sinh viên và người đi làm nhờ đảm bảo chất lượng tương tác trên lớp đồng thời duy trì tính liên tục khi tự luyện tập tại nhà.

Tuy nhiên, qua khảo sát thực trạng vận hành tại trung tâm hiện nay, phần lớn công tác quản lý đào tạo và theo dõi học tập vẫn đang được thực hiện thủ công, rời rạc thông qua nhiều bảng tính Excel riêng lẻ, sổ điểm danh giấy và các nhóm nhắn tin Zalo/Messenger. Cách thức vận hành truyền thống này đã và đang bộc lộ nhiều hạn chế nghiêm trọng:

1. **Bất cập trong tiếp nhận tư vấn và định hướng lộ trình học:** Khi khách tìm hiểu nhắn tin hỏi lịch khai giảng qua nhiều kênh, Nhân viên Giáo vụ phải tự ghi chép thủ công vào bảng tính cá nhân nên rất dễ bỏ sót phiếu chờ tư vấn hoặc thất lạc thông tin định hướng chặng học phù hợp với năng lực đầu vào (chặng nền tảng **TOEIC 450+** hay chặng nâng cao **TOEIC 650+**, hoặc khóa **Tin học văn phòng**).
2. **Rủi ro sai sót và xung đột lịch khi mở lớp cố định, ghi danh xếp lớp:** Việc lập lịch mở lớp và ghi danh bằng các tệp Excel tách rời tiềm ẩn nguy cơ cao như: xếp nhầm lớp Tin học văn phòng vào phòng lý thuyết không có máy tính; xếp trùng phòng học hoặc trùng ca dạy cố định của giảng viên giữa hai lớp giao thời gian; quên trừ các ngày nghỉ Lễ dương lịch khi tính ngày kết thúc khóa học; ghi danh vượt quá sức chứa phòng học hoặc xếp một học viên học song song hai lớp bị trùng ca cố định.
3. **Phân tán học liệu và khó khăn trong quản lý chuyên cần, bài tập rèn luyện:** Trong quá trình giảng dạy, giảng viên gửi tệp âm thanh luyện nghe `.mp3` và tài liệu thực hành qua nhóm tin nhắn dễ bị trôi thất lạc, không gắn kết rõ ràng với từng bài học chuyên đề của lớp. Công tác điểm danh trên sổ giấy khiến Nhân viên Giáo vụ mất nhiều thời gian rà soát những học viên vắng mặt quá ngưỡng quy định ($> 20\%$ tổng số buổi). Đồng thời, giảng viên gặp nhiều trở ngại khi thu thập bài tập về nhà tập trung, kiểm soát hạn nộp (đúng hạn, trễ hạn, chưa nộp) và tính toán Điểm trung bình rèn luyện riêng cho từng nhóm kỹ năng (*Nghe / Đọc* đối với Tiếng Anh hoặc *Lý thuyết / Thực hành* đối với Tin học).
4. **Chậm trễ trong tổng hợp báo cáo điều phối đào tạo:** Khi Ban Giám đốc hoặc bộ phận học vụ cần số liệu tức thời về nhu cầu đăng ký tư vấn, tỷ lệ lấp đầy sĩ số thực học (đã loại trừ các trường hợp hủy lớp, thôi học giữa khóa), ma trận phòng – ca còn trống hay mặt bằng chuyên cần và điểm rèn luyện từng lớp, nhân viên phải tổng hợp thủ công từ nhiều nguồn gây tốn thời gian và dễ sai lệch số liệu.

Từ những vấn đề thực tiễn cấp bách trên, em lựa chọn thực hiện đề tài **"Xây dựng hệ thống quản lý đào tạo và hỗ trợ học tập cho trung tâm ngoại ngữ và tin học văn phòng"** nhằm thiết lập một hệ thống thông tin quản lý tập trung trên nền tảng Web, đồng bộ dữ liệu xuyên suốt và tự động kiểm soát chặt chẽ các ràng buộc nghiệp vụ đào tạo.

### 1.1.2. Mục tiêu đề tài
Hệ thống được em phân tích, thiết kế và xây dựng nhằm đạt được các nhóm mục tiêu cụ thể sau:

* **Mục tiêu về nghiệp vụ quản lý đào tạo và tuyển sinh:**
  * Chuẩn hóa và quản lý tập trung toàn bộ danh mục nền tảng gồm: khóa học và cây bài học khung (**20 bài Tiếng Anh TOEIC** chia hai chặng nền tảng 450+ từ Bài 1–10 và nâng cao 650+ từ Bài 11–20; **15 bài Tin học văn phòng** gồm Word, Excel, PowerPoint), phòng học cố định, ca học cố định, danh mục ngày nghỉ Lễ dương lịch và hồ sơ chuyên môn giảng viên.
  * Tự động kiểm tra ràng buộc chống xung đột lịch khi mở lớp cố định (đúng loại Phòng Máy tính cho khóa Tin học, sĩ số tối đa $\le$ sức chứa phòng, giảng viên đúng tổ chuyên môn, không trùng Phòng – Ca – Giảng viên trong thời gian giao nhau và tự động trừ ngày nghỉ Lễ khi sinh lịch buổi học) cũng như khi ghi danh xếp lớp tại quầy (hỗ trợ dùng lại hồ sơ cũ hoặc sinh mã mới cho người thân dùng chung SĐT, kiểm tra chỗ trống, chống trùng ca học của học viên, xử lý đổi/hủy lớp trước khai giảng và cập nhật thôi học giữa khóa).
* **Mục tiêu về hỗ trợ giảng dạy, điểm danh và rèn luyện trực tuyến:**
  * Thiết lập cơ chế tách biệt rõ ràng giữa **bảng Buổi học theo ngày dương lịch** (phục vụ Nhân viên Giáo vụ điểm danh chuyên cần tại lớp và cảnh báo sớm khi học viên vắng quá $20\%$ tổng số buổi) và **bảng Bài học của lớp** (phục vụ Giảng viên đăng tải học liệu bổ trợ riêng cho lớp mà không làm ảnh hưởng bài học khung gốc, giao bài tập, chấm điểm thang `0,0 – 10,0` kèm nhận xét sửa lỗi chi tiết và tự động tổng hợp Điểm trung bình rèn luyện hai nhóm kỹ năng).
  * Cung cấp cổng thông tin trực tuyến giúp Khách tìm hiểu và Học viên tra cứu lớp đang tuyển sinh, gửi phiếu đăng ký tư vấn; giúp Học viên xem thời khóa biểu phòng học cố định, nghe trực tiếp tệp âm thanh `.mp3` trên trình duyệt, tải học liệu, nộp bài tập trực tuyến và tự theo dõi tiến độ chuyên cần – điểm rèn luyện để chuẩn bị thi chứng chỉ bên ngoài.
* **Mục tiêu về kỹ thuật, kiến trúc phần mềm và thống kê vận hành:**
  * Tổ chức dự án tách bạch rõ ràng theo kiến trúc **Client – Server** gồm thư mục `client` (**ReactJS + TypeScript + Tailwind CSS**) và thư mục `server` (**Node.js + Express REST API**) kết nối trực tiếp cơ sở dữ liệu quan hệ tập trung **MySQL**, tuần tự hóa giao dịch đồng thời để không sai lệch sĩ số và đồng bộ chuẩn giờ máy chủ Việt Nam (`UTC+7`).
  * Cung cấp kịp thời các báo cáo thống kê phiếu tư vấn, tỷ lệ lấp đầy sĩ số lớp, ma trận đối chiếu Phòng học $\times$ Ca học trống/bận, báo cáo chuyên cần và mặt bằng điểm rèn luyện theo lớp.
* **Mục tiêu về giao diện, bảo mật và toàn vẹn dữ liệu lịch sử:**
  * Thiết kế giao diện tiếng Việt thân thiện, phân khu rõ ràng theo 05 tác nhân, tối ưu thao tác điểm danh nhanh ($\le 60$ giây với tối đa 3 chạm).
  * Cấp tài khoản theo mã định danh tự sinh duy nhất (`NVxxx`, `GVxxx`, `HVxxx`), mã hóa mật khẩu một chiều, bắt buộc đổi mật khẩu khởi tạo ở lần đăng nhập đầu tiên, đảm bảo quyền riêng tư điểm số cá nhân, áp dụng **cơ chế Xóa mềm (Soft Delete / Ngừng áp dụng / Khóa)** đối với dữ liệu đã phát sinh nghiệp vụ và lưu trữ đầy đủ **Nhật ký kiểm vết (Audit Log)**.

---

## 1.2. Những thách thức cần giải quyết

### 1.2.1. Thách thức về nghiệp vụ
1. **Kiểm soát xung đột lịch đa chiều và tách biệt thực thể `Buổi học` – `Bài học của lớp`:** Một lớp học gắn cố định `1 Phòng – 1 Ca – 1 Giảng viên` nhưng lịch ngày học thực tế phải tự động tịnh tiến qua các ngày nghỉ Lễ dương lịch, trong khi tiến độ chuyên đề giảng dạy (10 bài chặng 450+, 10 bài chặng 650+ hoặc 15 bài Tin học) lại gắn với học liệu và bài tập. Việc tách riêng bảng `Buổi học` (theo ngày, phục vụ điểm danh) và bảng `Bài học của lớp` (theo chuyên đề, phục vụ học liệu & bài tập) đòi hỏi logic sinh dữ liệu tự động và đồng bộ xuyên suốt vòng đời lớp học (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Hủy lớp`), kể cả khi dời ngày khai giảng hoặc đổi Phòng/Giảng viên phần còn lại giữa khóa.
2. **Xử lý bài toán dùng chung Số điện thoại và biến động sĩ số khi ghi danh, đổi lớp, thôi học:** Trong thực tế, phụ huynh hoặc anh chị em trong gia đình có thể đăng ký học bằng cùng một Số điện thoại. Hệ thống không được chặn cứng trùng SĐT của Học viên mà phải hỗ trợ Nhân viên Giáo vụ tra cứu danh sách hồ sơ trùng SĐT để quyết định dùng lại mã `HVxxx` cũ hoặc sinh mã `HVyyy` mới độc lập. Đồng thời, hệ thống phải phân biệt rõ nghiệp vụ *Đổi/Hủy lớp trước khai giảng* (hoàn trả 1 chỗ trống cho lớp) với nghiệp vụ *Thôi học giữa khóa* (ẩn khỏi sổ điểm danh các buổi còn lại và loại trừ khỏi mẫu số thống kê hiện hành nhưng bảo toàn nguyên vẹn lịch sử cũ).
3. **Tính toán chính xác Điểm trung bình rèn luyện hai nhóm kỹ năng và điều kiện đóng sổ lớp:** Hệ đào tạo Tiếng Anh đánh giá theo cặp kỹ năng *Nghe – Đọc*, trong khi hệ Tin học đánh giá theo cặp *Lý thuyết – Thực hành*. Bài tập quá hạn mà học viên đang học chưa nộp phải được tạm tính `0` điểm vào Điểm trung bình kỹ năng nhưng phải tự động tính lại ngay khi học viên nộp trễ hạn bổ sung và được giảng viên chấm điểm; mặt khác, hệ thống chỉ cho phép chuyển lớp sang `Đã kết thúc` (khóa sổ chỉ đọc) khi không còn bất kỳ bài nộp tồn đọng nào chưa được chấm.

### 1.2.2. Thách thức về công nghệ / kỹ thuật
1. **Phân tách tầng `client` – `server`, xử lý giao dịch đồng thời (Concurrency Control) và cơ chế Xóa mềm (Soft Delete):** Tầng `server` (`Node.js/Express`) và CSDL `MySQL` phải tuần tự hóa giao dịch (Transaction) khi nhiều Nhân viên Giáo vụ cùng thao tác ghi danh vào vị trí trống cuối cùng của một lớp hoặc cùng mở lớp mới vào một khung Phòng – Ca để chống ghi đè gây vượt sĩ số hoặc trùng phòng. Bên cạnh đó, mọi danh mục (khóa học, bài học, phòng học, giảng viên, bài tập, tài khoản) đã phát sinh dữ liệu liên kết đều phải được chặn xóa vật lý để không làm gãy khóa ngoại.
2. **Đồng bộ thời gian chuẩn máy chủ (`UTC+7`) và kiểm soát an toàn kho lưu trữ tệp:** Để ngăn ngừa tình trạng người dùng tự chỉnh lùi đồng hồ máy tính cá nhân nhằm nộp bài quá hạn hoặc điểm danh sai ngày, mọi phép so sánh thời điểm mở điểm danh ($\le$ ngày hiện tại) và hạn chót nộp bài đều phải lấy từ thời gian chuẩn trên `server` (`UTC+7`). Kho lưu trữ tệp phải kiểm tra nghiêm ngặt định dạng cho phép (`MP3, PDF, DOCX, XLSX, PPTX`), giới hạn dung lượng ($\le 25\text{MB}$ cho học liệu/đề bài, $\le 10\text{MB}$ cho bài nộp), khóa quyền thực thi tệp độc hại trên máy chủ và hỗ trợ streaming âm thanh `.mp3` trực tiếp trên trình duyệt.
3. **Bảo mật phiên làm việc, quyền riêng tư học viên và lưu vết kiểm toán (Audit Log):** Hệ thống phải cưỡng chế luồng bắt buộc đổi mật khẩu khởi tạo ngay lần đăng nhập đầu tiên trước khi cấp quyền truy cập chức năng, tự động hết hạn phiên sau 30 phút không thao tác, cô lập dữ liệu cá nhân để học viên không xem được SĐT, lịch sử vắng hay điểm số của bạn cùng lớp, đồng thời tự động ghi nhận người thực hiện, thời điểm và giá trị cũ – mới vào bảng Nhật ký kiểm vết khi phát sinh các thay đổi nhạy cảm (hủy lớp, đổi phòng/giảng viên, hủy ghi danh, sửa lại điểm đã chấm).

---

## 1.3. Nội dung và phạm vi thực hiện

### 1.3.1. Nội dung thực hiện
Để hiện thực hóa hệ thống một cách bài bản từ khâu phân tích đến triển khai phần mềm, em thực hiện đề tài qua 04 giai đoạn chính:

1. **Khảo sát thực trạng và nghiên cứu hệ thống tương tự:** Khảo sát quy trình quản lý đào tạo Offline kết hợp rèn luyện Online tại trung tâm ngoại ngữ – tin học; phân tích phần mềm quản lý trung tâm và nền tảng LMS thực tế trên thị trường để đúc kết ưu điểm, khắc phục hạn chế cho hệ thống đề xuất.
2. **Phân tích yêu cầu hệ thống:** Xác định chính xác 05 tác nhân (Actors) và ma trận phân quyền; đặc tả chi tiết **05 nhóm – 17 yêu cầu chức năng (`FR1.1` – `FR5.2`)**, **05 nhóm yêu cầu phi chức năng (`NFR-01` – `NFR-05`)** và **12 quy tắc nghiệp vụ (`BR01` – `BR12`)**; chuẩn hóa quy trình nghiệp vụ thực tế kèm lưu đồ Flowchart, sơ đồ phân cấp chức năng (BFD/BPC) và sơ đồ Use Case tổng quát.
3. **Thiết kế hệ thống chi tiết:** Thiết kế mô hình dữ liệu mức ý niệm (ERD), chuyển đổi sang mô hình quan hệ mức vật lý trên MySQL kèm bảng đặc tả chi tiết từng thực thể; thiết kế mô hình xử lý gồm sơ đồ Use Case phân rã (`<<include>>`, `<<extend>>`), kịch bản đặc tả, Activity Diagram (Swimlane), Sequence Diagram và hệ thống màn hình giao diện cho từng vai trò.
4. **Cài đặt phần mềm theo kiến trúc `client` / `server` và kiểm thử thực nghiệm:** Tổ chức mã nguồn thành hai phân hệ độc lập gồm `client` (`ReactJS + TypeScript + Tailwind CSS + Vite`) và `server` (`Node.js + Express REST API`) kết nối CSDL `MySQL` cùng kho lưu trữ tệp; xây dựng kịch bản kiểm thử (Test Cases) kiểm chứng các luồng hợp lệ, luồng sai dữ liệu và các trường hợp ngoại lệ xung đột lịch, tràn sĩ số.

### 1.3.2. Phạm vi thực hiện

1. **Phạm vi về đối tượng sử dụng:**
   Hệ thống phục vụ trực tiếp **05 nhóm tác nhân (Actors)** thao tác trên phần mềm (trong đó *Học viên* kế thừa các quyền tra cứu công khai của *Khách tìm hiểu*) và liên hệ gián tiếp với 02 nhóm đối tượng liên quan bên ngoài như trình bày tại **Bảng 1.1**:

   *Bảng 1.1: Tổng hợp đối tượng trực tiếp sử dụng hệ thống và đối tượng liên quan*

   | STT | Đối tượng | Vai trò đối với hệ thống | Nhu cầu sử dụng / Mối liên quan chính |
   | :-: | :--- | :--- | :--- |
   | 1 | **Khách tìm hiểu** | Tác nhân công khai (chưa đăng nhập) | Tra cứu lịch mở lớp đang ở trạng thái *Đang tuyển sinh* theo hệ đào tạo, chặng mục tiêu, ca học; gửi phiếu đăng ký tư vấn lộ trình hoặc đặt câu hỏi thắc mắc. |
   | 2 | **Học viên** | Tác nhân trực tiếp (tài khoản `HVxxx`) | Đăng nhập và đổi mật khẩu lần đầu; kế thừa quyền tra cứu lớp và gửi câu hỏi (tự điền thông tin); xem thời khóa biểu phòng học cố định; nghe/tải học liệu gốc và bổ trợ; nộp bài tập trực tuyến; xem tỷ lệ chuyên cần và Điểm trung bình rèn luyện hai kỹ năng. |
   | 3 | **Giảng viên** | Tác nhân trực tiếp (tài khoản `GVxxx`) | Đăng nhập và đổi mật khẩu; xem lịch đứng lớp cố định và danh sách học viên đang học; đăng tải học liệu bổ trợ theo bài học của lớp; giao bài tập rèn luyện theo nhóm kỹ năng; chấm điểm thang `0,0 – 10,0`, ghi nhận xét sửa bài và theo dõi ĐTB hai kỹ năng. |
   | 4 | **Nhân viên Giáo vụ** | Tác nhân trực tiếp (tài khoản `NVxxx`) | Quản lý phòng học, ca học cố định và lịch nghỉ Lễ; mở lớp cố định và vận hành trạng thái lớp; tiếp nhận và liên lạc tư vấn định hướng lộ trình; ghi danh xếp lớp, chuyển/hủy lớp, cập nhật thôi học; điểm danh trực tiếp theo buổi ngày học; xem thống kê đào tạo. |
   | 5 | **Quản trị viên** | Tác nhân trực tiếp (tài khoản `NVxxx`) | Quản lý danh mục khóa học và cây bài học khung (20 bài TOEIC, 15 bài Tin học); quản lý hồ sơ và tài khoản giảng viên; quản lý nhân sự nội bộ, phân quyền tài khoản toàn hệ thống, xem nhật ký kiểm vết và giám sát báo cáo thống kê toàn trung tâm. |
   | 6 | **Ban Giám đốc & Đơn vị khảo thí ngoài** | Đối tượng liên quan (không trực tiếp thao tác) | Ban Giám đốc tiếp nhận báo cáo thống kê tổng hợp do Giáo vụ/Quản trị viên xuất ra để điều hành tuyển sinh; Đơn vị khảo thí độc lập bên ngoài (IIG Việt Nam, trung tâm khảo thí MOS...) tổ chức thi và cấp chứng chỉ cho học viên. |

2. **Phạm vi về chức năng thực hiện (05 Module – 17 Chức năng):**
   * **Nhóm 1 – Quản lý danh mục đào tạo (`M1`):** Quản lý 02 khóa học chuẩn và cây bài học khung kèm học liệu gốc (khóa Tiếng Anh TOEIC Nghe – Đọc 20 bài chia chặng `450+` từ Bài 1–10 và chặng `650+` từ Bài 11–20; khóa Tin học văn phòng 15 bài Word – Excel – PowerPoint); quản lý phòng học cố định, ca học cố định, lịch nghỉ Lễ dương lịch và hồ sơ giảng viên.
   * **Nhóm 2 – Quản lý mở lớp cố định, tư vấn và ghi danh xếp lớp (`M2`):** Mở lớp học gắn cố định Phòng – Ca – Giảng viên, vận hành vòng đời trạng thái lớp (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Hủy lớp`), đổi Phòng/Giảng viên phần còn lại khi có sự cố giữa khóa; tra cứu lớp tuyển sinh và gửi phiếu tư vấn; tiếp nhận – liên lạc tư vấn định hướng lộ trình; ghi danh xếp lớp tại quầy, chuyển/hủy lớp trước khai giảng và cập nhật `Thôi học` giữa khóa.
   * **Nhóm 3 – Quản lý giảng dạy, điểm danh và hỗ trợ rèn luyện (`M3`):** Xem lịch dạy và đăng tải học liệu bổ trợ theo bài học của lớp; điểm danh chuyên cần theo buổi ngày học (bật cảnh báo khi vắng $> 20\%$); giao bài tập theo bài học và nhóm kỹ năng; nộp bài tập trực tuyến; chấm điểm thang `0,0 – 10,0`, nhận xét sửa bài và tự động tổng hợp Điểm trung bình hai nhóm kỹ năng; xem thời khóa biểu, tải tài liệu và theo dõi tiến độ cá nhân.
   * **Nhóm 4 – Thống kê và báo cáo đào tạo (`M4`):** Thống kê nhu cầu phiếu tư vấn, tỷ lệ lấp đầy sĩ số thực học, ma trận đối chiếu Phòng học $\times$ Ca học trống/bận; thống kê tỷ lệ chuyên cần, tiến độ nộp bài và mặt bằng Điểm trung bình hai kỹ năng theo từng lớp.
   * **Nhóm 5 – Quản trị hệ thống và phân quyền tài khoản (`M5`):** Đăng nhập xác thực bằng mã tự sinh (`NVxxx`, `GVxxx`, `HVxxx`), bắt buộc đổi mật khẩu lần đầu, quản lý thông tin liên hệ cá nhân; quản lý nhân sự nội bộ, phân quyền/khóa tài khoản và ghi nhận Nhật ký kiểm vết (Audit Log).

3. **Phạm vi giới hạn (Các chức năng KHÔNG thực hiện trong đề tài):**
   * **Không quản lý thu chi học phí – kế toán** và không tích hợp thanh toán trực tuyến trên hệ thống.
   * **Không tổ chức kỳ thi sát hạch đầu ra, không xét xếp loại học lực hay cấp chứng chỉ nội bộ** (hệ thống cung cấp điểm rèn luyện hai kỹ năng để học viên tự lượng giá năng lực và đăng ký thi chứng chỉ tự do tại các đơn vị khảo thí bên ngoài).
   * **Không tổ chức dạy học trực tuyến (livestream/video call)** và **không xử lý nghiệp vụ dời lịch lẻ cho từng buổi học đơn lẻ**.

4. **Phạm vi về nền tảng ứng dụng:**
   * Triển khai dưới dạng **Ứng dụng Web (Web Application)** kiến trúc Client–Server tách biệt tầng giao diện `client` và tầng dịch vụ `server`, tương thích đa thiết bị (máy tính để bàn tại quầy Giáo vụ, phòng máy Tin học từ `1366×768px` và điện thoại/máy tính bảng phục vụ Nhân viên Giáo vụ điểm danh trực tiếp tại lớp) trên các trình duyệt Chrome, Edge, Safari, Firefox.

---

## 1.4. Kết quả cần đạt

Toàn bộ yêu cầu chức năng và phi chức năng của đề tài được lượng hóa thành 08 mục tiêu đầu ra cùng tiêu chí nghiệm thu cụ thể tại **Bảng 1.2** (làm thước đo chuẩn để đối chiếu trực tiếp tại Chương 5 – Mục 5.1):

*Bảng 1.2: Bảng tổng hợp các kết quả cần đạt và tiêu chí đánh giá nghiệm thu*

| STT | Tên mục tiêu | Kết quả cần đạt | Phân loại | Tiêu chí đánh giá |
| :-: | :--- | :--- | :-: | :--- |
| 1 | Chức năng quản lý danh mục đào tạo (`M1`) | Chuẩn hóa danh mục 02 khóa học, cây bài học khung (20 bài TOEIC chặng 450+/650+; 15 bài Tin học), phòng học, ca học, ngày nghỉ Lễ và hồ sơ giảng viên. | Chức năng | Chống trùng mã danh mục; tự sinh mã tài khoản `GVxxx`; chặn xóa cứng (chỉ chuyển ngưng áp dụng/tạm nghỉ/bảo trì) khi khóa học, bài học, phòng học hoặc giảng viên đang gắn với lớp hoạt động (`BR01`, `BR02`). |
| 2 | Chức năng mở lớp cố định và vận hành trạng thái lớp (`M2` – Phần 1) | Tạo mới lớp học cố định Phòng – Ca – Giảng viên, tự động sinh lịch Buổi học (trừ ngày Lễ) tách biệt với Bài học lớp và quản lý vòng đời trạng thái lớp. | Chức năng | Chặn 100% trường hợp lớp Tin học xếp vào phòng lý thuyết, vượt sức chứa phòng, giảng viên trái tổ chuyên môn hoặc trùng Phòng/Giảng viên cùng Ca giao thời gian; chỉ cho đóng lớp sang *Đã kết thúc* khi đã chấm hết bài nộp tồn đọng (`BR03`, `BR04`, `BR05`, `BR11`). |
| 3 | Chức năng tra cứu lớp, tư vấn lộ trình và ghi danh xếp lớp (`M2` – Phần 2) | Công khai lịch lớp đang tuyển sinh, tiếp nhận – xử lý hàng đợi phiếu tư vấn và ghi danh xếp lớp, chuyển/hủy lớp hoặc cập nhật thôi học tại quầy. | Chức năng | Chỉ hiển thị công khai lớp *Đang tuyển sinh*; chặn gửi quá 03 phiếu tư vấn/15 phút mỗi IP; hỗ trợ dùng lại mã `HVxxx` hoặc sinh mã `HVyyy` mới khi người thân dùng chung SĐT; chặn ghi danh lớp đầy chỗ hoặc trùng Ca học cố định; đồng bộ tức thời sĩ số khi đổi/hủy lớp hoặc *Thôi học* (`BR06`, `BR07`, `BR08`). |
| 4 | Chức năng điểm danh chuyên cần và đăng tải học liệu (`M3` – Phần 1) | Hỗ trợ Giảng viên đăng tải học liệu bổ trợ theo bài học của lớp và hỗ trợ Nhân viên Giáo vụ điểm danh chuyên cần trực tiếp theo buổi ngày học. | Chức năng | Tệp học liệu bổ trợ gắn riêng cho lớp không làm thay đổi bài học khung gốc; chỉ mở điểm danh buổi có ngày $\le$ ngày hiện tại (`UTC+7`), tự ẩn học viên *Thôi học*, thao tác điểm danh lớp 25–30 học viên hoàn tất $\le 60\text{s}$ ($\le 3$ chạm) và tự động bật cảnh báo khi vắng $> 20\%$ tổng số buổi (`BR05`, `BR09`, `NFR-05`). |
| 5 | Chức năng giao – nộp – chấm bài tập và tổng hợp ĐTB hai kỹ năng (`M3` – Phần 2) | Quản lý khép kín luồng Giảng viên giao đề bài tập theo nhóm kỹ năng, Học viên nộp bài trực tuyến và Giảng viên chấm điểm thang 10 kèm nhận xét sửa bài. | Chức năng | Hạn nộp $>$ thời điểm giao; lọc đúng định dạng `MP3, PDF, DOCX, XLSX, PPTX` (đề bài $\le 25\text{MB}$, bài nộp $\le 10\text{MB}$); chặn xóa cứng bài tập đã có bài nộp; khóa nộp đè khi đã có điểm; tính đúng ĐTB riêng hai nhóm kỹ năng (*Nghe/Đọc* hoặc *Lý thuyết/Thực hành*), bài quá hạn chưa nộp tạm tính `0` điểm (`BR02`, `BR10`, `BR11`). |
| 6 | Chức năng thống kê báo cáo đào tạo và quản trị phân quyền (`M4`, `M5`) | Xuất báo cáo thống kê tư vấn, sĩ số, ma trận Phòng $\times$ Ca, chuyên cần, kết quả bài tập; quản lý nhân sự nội bộ và phân quyền tài khoản 04 vai trò. | Chức năng | Loại trừ chính xác học viên *Thôi học* khỏi mẫu số thống kê hiện hành; sinh mã `NVxxx` duy nhất, chặn khóa tài khoản Giảng viên đang dạy lớp hoạt động; ghi nhận 100% Nhật ký kiểm vết (*Audit Log*) khi hủy lớp, đổi phòng/GV, hủy ghi danh hoặc sửa điểm (`BR07`, `BR12`). |
| 7 | Kiến trúc `client` – `server`, hiệu năng xử lý và độ tin cậy giao dịch (`NFR-01`, `NFR-02`, `NFR-04`) | Vận hành tách biệt `client` (ReactJS) và `server` (Node.js/Express + MySQL), nghe trực tiếp MP3, phản hồi nhanh và bảo đảm toàn vẹn khi thao tác đồng thời. | Phi chức năng | Tra cứu lịch, kiểm tra trùng lịch và lưu điểm danh phản hồi $\le 2\text{s}$; xuất thống kê và tải tệp $< 5\text{s}$; chịu tải $\ge 100$ người truy cập đồng thời (30 lượt tải/nộp cùng lúc); giao dịch CSDL tuần tự không lệch sĩ số, độ sẵn sàng $\ge 99\%$ trong khung `07:00 – 23:00`. |
| 8 | Bảo mật xác thực, quyền riêng tư và trải nghiệm giao diện (`NFR-03`, `NFR-05`) | Bảo vệ an toàn tài khoản, quyền riêng tư thông tin/điểm số của từng học viên và đảm bảo giao diện 100% tiếng Việt tường minh, dễ sử dụng. | Phi chức năng | Mật khẩu mã hóa băm một chiều ($\ge 8$ ký tự chữ và số), cưỡng chế đổi mật khẩu lần đầu, tự động đăng xuất sau 30 phút không thao tác; khóa quyền thực thi tệp tải lên; học viên không xem được SĐT, lịch vắng hay điểm của học viên khác; người dùng mới thành thạo sau $\le 15$ phút làm quen. |

---

# CHƯƠNG 2. PHƯƠNG PHÁP THỰC HIỆN

## 2.1. Khảo sát các hệ thống tương tự

Để thiết kế hệ thống **EngTech Learning** vừa giải quyết triệt để bài toán điều phối học vụ tại trung tâm đào tạo truyền thống, vừa mang lại trải nghiệm học tập trực tuyến hiện đại, em tiến hành khảo sát và phân tích hai hệ thống thực tế tiêu biểu đang được vận hành phổ biến hiện nay: **EasyEdu** (đại diện nhóm phần mềm quản trị vận hành trung tâm) và **CyberSoft LMS** (đại diện nhóm nền tảng hỗ trợ học tập và rèn luyện theo lộ trình).

### 2.1.1. Hệ thống thực tế thứ nhất: Phần mềm Quản lý Trung tâm EasyEdu

**EasyEdu** là hệ thống phần mềm quản trị tổng thể (CRM & ERP giáo dục) được nhiều trung tâm ngoại ngữ và tin học tại Việt Nam sử dụng để quản lý công tác tuyển sinh, xếp lịch và học vụ.

* **Các chức năng và giao diện chính:**
  * Phân hệ tuyển sinh (CRM): Quản lý danh sách khách hàng tiềm năng (Leads), ghi nhận lịch sử gọi điện/nhắn tin tư vấn và chuyển đổi thành hồ sơ học viên chính thức.
  * Phân hệ đào tạo: Quản lý danh mục khóa học, phòng học, giảng viên, tạo lớp học, điểm danh học viên theo buổi và theo dõi sĩ số lớp.
  * Phân hệ báo cáo: Thống kê tình hình tuyển sinh, doanh thu và tỷ lệ đi học của học viên.
* **Ưu điểm:**
  * Giải quyết tốt bài toán quản lý hành chính – học vụ tập trung cho nhân viên giáo vụ và ban giám đốc; kiểm soát rõ nguồn khách tư vấn và danh sách lớp học.
  * Hỗ trợ thao tác điểm danh nhanh trên giao diện bảng và theo dõi sĩ số lớp trực quan.
* **Hạn chế khi đối chiếu với bài toán của đề tài:**
  * Giao diện thiên về nghiệp vụ quản trị hành chính (ERP), thiếu không gian học tập trực tuyến (LMS) chuyên sâu theo từng chuyên đề kỹ năng cho học viên và giảng viên (không có cây lộ trình buổi học trực quan, không hỗ trợ nghe trực tiếp tệp âm thanh luyện nghe `.mp3` hay nộp/sửa bài tập rèn luyện theo từng buổi ngay trên lớp).
  * Quy trình xếp lớp và tách biệt **Buổi học theo ngày dương lịch** với **Bài học chuyên đề của lớp** chưa được mô hình hóa chuyên biệt cho mô hình đào tạo song song 02 hệ (*Tiếng Anh TOEIC 2 chặng 450+/650+* và *Tin học Văn phòng*).
  * Chi phí bản quyền cao và cấu hình phức tạp, dư thừa nhiều phân hệ kế toán/lương không nằm trong nhu cầu trọng tâm của trung tâm quy mô vừa và nhỏ.

### 2.1.2. Hệ thống thực tế thứ hai: Hệ thống Hỗ trợ Học tập CyberSoft LMS

**CyberSoft LMS** là hệ thống quản lý học tập trực tuyến thực tế dành cho học viên và giảng viên tại trung tâm đào tạo chuyên sâu, nổi bật với giao diện trực quan theo lộ trình bài học và theo dõi tiến độ kỹ năng.

* **Các chức năng và giao diện chính:**
  * **Cổng Học viên:** Hiển thị Dashboard cá nhân gồm thẻ thông tin lớp đang học (ngày bắt đầu, kết thúc, thứ hạng chuyên cần), bảng tiến độ theo từng cụm kỹ năng có nút mở rộng (`+`), bảng xếp hạng học viên, biểu đồ tròn thống kê lộ trình và màn hình *Lộ trình học chi tiết* dạng cây Timeline dọc bên trái kết hợp các tab *Bài giảng/Audio xem lại* và *Tài liệu buổi học* bên phải.
  * **Cổng Giảng viên:** Hiển thị thẻ tổng quan lớp học (sĩ số, ngày học, học phí, giảng viên, thời khóa biểu các buổi trong tuần), hai nút thao tác nhanh *Điểm danh* và *Danh sách điểm danh*, các thanh chuyên đề dạng Accordion xổ xuống tài liệu – bài tập từng buổi và tab *Report lớp học*.
  * **Cơ chế xác thực tập trung:** Sử dụng một cổng đăng nhập duy nhất và tự động điều hướng theo vai trò tài khoản được trung tâm cấp sau khi học viên hoàn tất ghi danh.
* **Ưu điểm:**
  * Trải nghiệm người dùng (UI/UX) xuất sắc cho cả Học viên và Giảng viên; tổ chức học liệu và bài tập bám sát từng buổi học, từng chuyên đề kỹ năng giúp học viên dễ ôn tập và theo dõi tiến độ cá nhân.
  * Mô hình đăng nhập tập trung (RBAC) và phân tách thông báo theo từng vai trò rất chặt chẽ, tránh lộ thông tin nội bộ sang giao diện học viên.
* **Hạn chế khi đối chiếu với bài toán của đề tài:**
  * Thiên về không gian học tập (LMS) sau khi đã có lớp, tách rời với cổng thông tin công khai cho khách tìm hiểu lịch khai giảng và quy trình tiếp nhận phiếu tư vấn từ website.
  * Chưa tích hợp trực tiếp công cụ kiểm tra xung đột 04 bước khi mở lớp cố định (kiểm tra loại Phòng Máy tính cho Tin học, sức chứa phòng, trùng Phòng – Ca – Giảng viên, trừ ngày nghỉ Lễ dương lịch) và kiểm tra 03 bước khi ghi danh xếp lớp (hỗ trợ dùng chung SĐT gia đình, chống trùng ca học cố định giữa các lớp học song song).

### 2.1.3. Tổng kết đánh giá và bài học rút ra

Bảng 2.1 tổng hợp so sánh hai hệ thống khảo sát và định hướng kế thừa – cải tiến cho hệ thống **EngTech Learning**:

*Bảng 2.1: So sánh các hệ thống tương tự và bài học thiết kế cho EngTech Learning*

| Tiêu chí so sánh | EasyEdu | CyberSoft LMS | EngTech Learning (Hệ thống đề xuất) |
| :--- | :--- | :--- | :--- |
| **Cổng công khai & Tư vấn trực tuyến** | Có form thu thập Lead cơ bản | Tách biệt khỏi trang LMS | Tích hợp liền mạch: Xem lịch lớp *Đang tuyển sinh*, học phí, đề cương mẫu, gửi phiếu tư vấn & tra cứu trạng thái phiếu |
| **Kiểm soát mở lớp cố định & Chống trùng lịch** | Kiểm tra cơ bản | Không xử lý tại LMS | Kiểm tra tự động 04 bước (`BR03`–`BR05`): đúng Phòng Máy, sức chứa, đúng tổ chuyên môn GV, không trùng Phòng–Ca–GV, trừ ngày Lễ |
| **Ghi danh & Xử lý trùng SĐT gia đình** | Có quản lý hồ sơ | Giáo vụ cấp ngoài hệ thống | Kiểm tra 03 bước (`BR07`–`BR08`): hỗ trợ dùng lại `HVxxx` hoặc sinh mã `HVyyy` mới khi trùng SĐT, chống trùng Ca cố định, tự cập nhật sĩ số |
| **Tổ chức Lộ trình & Học liệu (LMS)** | Hạn chế (chủ yếu lưu link) | Rất tốt (Timeline dọc, Accordion, Tab) | Kế thừa toàn bộ giao diện Timeline dọc, Accordion chuyên đề, phát trực tiếp Audio `.mp3` và tải đa định dạng tệp thực tế |
| **Quản lý Chuyên cần & Điểm 2 kỹ năng** | Điểm danh theo buổi | Điểm danh + Báo cáo lớp | Tách bảng `Buổi học` (điểm danh cảnh báo vắng $>20\%$) và `Bài học lớp`; tính ĐTB riêng 2 nhóm kỹ năng (*Nghe/Đọc* hoặc *LT/TH*) |
| **Cổng đăng nhập & Bảo mật** | Phân quyền nội bộ | 1 cổng đăng nhập tự phân luồng RBAC | Kế thừa 1 cổng đăng nhập duy nhất theo Email/Mã định danh (`NVxxx/GVxxx/HVxxx`), băm `SHA-256`, bắt đổi mật khẩu lần đầu |

---

## 2.2. Công nghệ và công cụ sử dụng

Thay vì xây dựng ứng dụng đơn khối (monolithic) khó bảo trì, em tổ chức dự án **EngTech Learning** thành hai phân hệ tách biệt tại thư mục gốc là `client/` và `server/`, kết nối với hệ quản trị cơ sở dữ liệu quan hệ **MySQL**. Vai trò, bài toán giải quyết, ưu điểm và hạn chế của từng công nghệ trong dự án được trình bày cụ thể như sau:

1. **Frontend – ReactJS (`18.3`), TypeScript (`5.6`), Tailwind CSS (`3.4`) và Vite (`5.4`) tại thư mục `client/`:**
   * *Vai trò trong dự án:* Đảm nhận toàn bộ tầng hiển thị (Presentation Layer) cho cổng công khai của Khách tìm hiểu, trang Đăng nhập tập trung và 04 không gian làm việc riêng biệt của Học viên, Giảng viên, Nhân viên Giáo vụ và Quản trị viên.
   * *Bài toán giải quyết:* Kết hợp TypeScript giúp kiểm soát chặt chẽ kiểu dữ liệu của 16 thực thể ngay lúc biên dịch, tránh sai lệch trường khi truyền dữ liệu giữa các màn hình Dashboard, Timeline buổi học, Biểu đồ tròn SVG và các biểu mẫu kiểm tra ràng buộc thời gian thực (4 bước mở lớp, 3 bước ghi danh). Tailwind CSS giúp dựng nhanh giao diện đáp ứng (Responsive) cho cả màn hình máy tính quầy giáo vụ (`1366×768px`) lẫn điện thoại khi điểm danh tại lớp, đồng bộ bảng 5 màu nhận diện của trung tâm (`#8D8741`, `#659DBD`, `#DAAD86`, `#BC986A`, `#FBEEC1`).
   * *Ưu điểm & Hạn chế:* Tốc độ chuyển đổi giữa các tab/màn hình tức thời (SPA), trải nghiệm mượt như CyberSoft LMS; hạn chế là cần cấu hình Proxy qua Vite (`/api`, `/uploads`) trong môi trường phát triển để giao tiếp thông suốt với cổng `3001` của `server/`.

2. **Backend REST API – Node.js và Express (`4.21`) tại thư mục `server/`:**
   * *Vai trò trong dự án:* Đóng vai trò tầng xử lý nghiệp vụ và điều phối trung tâm (Application/Controller Layer) chạy độc lập ở cổng `3001`, tiếp nhận yêu cầu HTTP/JSON từ `client/`.
   * *Bài toán giải quyết:* Thực hiện xác thực đăng nhập đa định danh (Email cá nhân hoặc mã `NVxxx`/`GVxxx`/`HVxxx`), băm mật khẩu một chiều bằng mô-đun `crypto` (`SHA-256`), khóa tuần tự hóa hàng đợi giao dịch (`writeQueue`) để ngăn ghi đè sai lệch sĩ số khi nhiều người thao tác đồng thời, đồng bộ mốc thời gian chuẩn máy chủ `UTC+7`, lọc định dạng/dung lượng tệp tải lên ($\le 25\text{MB}$) và khóa quyền thực thi tệp tĩnh trong thư mục `uploads/`.
   * *Ưu điểm & Hạn chế:* Dùng chung ngôn ngữ JavaScript/TypeScript với Frontend giúp đồng nhất cấu trúc JSON và xử lý bất đồng bộ (async/await) hiệu quả cho các luồng tải tệp; hạn chế là với các truy vấn thống kê phức tạp cần viết câu lệnh SQL chuẩn xác và quản lý transaction cẩn thận ở tầng kết nối `mysql2`.

3. **Cơ sở dữ liệu – MySQL (`8.4` / WampServer `InnoDB`, `utf8mb4`):**
   * *Vai trò trong dự án:* Lưu trữ tập trung, bền vững toàn bộ 16 bảng dữ liệu chuẩn 3NF trong cơ sở dữ liệu `engtech_learning` (kiểm tra trực quan qua `phpMyAdmin`).
   * *Bài toán giải quyết:* Đảm bảo tính toàn vẹn tham chiếu bằng khóa ngoại (`FOREIGN_KEY_CHECKS = 1`), chống trùng lặp dữ liệu bằng khóa duy nhất (`UQ_HOCVIEN_EMAIL`, `UQ_NGUOIDUNG_USERNAME`), và ép buộc ràng buộc miền giá trị ngay ở tầng CSDL thông qua các `CHECK Constraint` như `CK_TAILIEU_EXCLUSIVE_ARC`, `CK_TUVAN_IT_NHAT_1_KENH`, `CK_LOPHOC_SISO`, `CK_BAITAP_HANNOP`.
   * *Ưu điểm & Hạn chế:* Giao dịch ACID an toàn, phổ biến trong môi trường triển khai thực tế tại Việt Nam; hạn chế là cần thiết kế đúng thứ tự xóa/thêm bảng khi có ràng buộc khóa ngoại và phải tuân thủ cơ chế Xóa mềm (`Soft Delete`) cho dữ liệu lịch sử.

4. **Công cụ hỗ trợ phát triển và mô hình hóa:**
   * **Visual Studio Code:** Môi trường phát triển tích hợp (IDE) để lập trình song song `client/` và `server/`, kiểm tra lỗi TypeScript (`tsc --noEmit`).
   * **WampServer & phpMyAdmin:** Khởi chạy máy chủ MySQL cục bộ (`127.0.0.1:3306`) và kiểm tra trực tiếp cấu trúc bảng, ràng buộc khóa ngoại, chuỗi băm mật khẩu trong quá trình thử nghiệm.
   * **Draw.io & MermaidJS:** Sử dụng để thiết kế chuẩn hóa toàn bộ sơ đồ phân cấp chức năng (BFD), lưu đồ nghiệp vụ (Flowchart), sơ đồ Use Case, ERD, Activity Diagram và Sequence Diagram.
   * **Git / GitHub:** Quản lý phiên bản mã nguồn và tài liệu báo cáo theo từng giai đoạn.

---

## 2.3. Phân tích yêu cầu

### 2.3.1. Mô tả các tác nhân (Actors) và phân quyền chi tiết

Hệ thống xác định chính xác **05 tác nhân (Actors)** tương tác trực tiếp với phần mềm (loại trừ Ban Giám đốc và Đơn vị khảo thí ngoài vì không thao tác trực tiếp trên hệ thống). Ma trận mô tả chi tiết quyền hạn của từng tác nhân được trình bày tại **Bảng 2.2**:

*Bảng 2.2: Mô tả các tác nhân và phân quyền chi tiết trong hệ thống*

| STT | Tác nhân (Actor) | Mã định danh | Quyền hạn và Chức năng được phép thực hiện | Giới hạn truy cập (Không được phép) |
| :-: | :--- | :-: | :--- | :--- |
| 1 | **Khách tìm hiểu** | Công khai (Guest) | - Xem thông tin 02 khóa học, lộ trình 450+/650+/Tin học, học phí niêm yết, đề cương mẫu.<br>- Lọc danh sách lớp *Đang tuyển sinh* và xem số chỗ trống.<br>- Gửi phiếu đăng ký tư vấn (tối đa 3 phiếu/15 phút/IP) và tra cứu trạng thái phiếu bằng mã phiếu/SĐT/Email. | Không được truy cập bất kỳ cổng nội bộ nào; không xem được danh sách học viên hay tài liệu riêng của lớp đang học. |
| 2 | **Học viên** | `HVxxx` (hoặc Email cá nhân) | - Kế thừa quyền của Khách tìm hiểu (tự điền thông tin khi gửi tư vấn).<br>- Đăng nhập vào **chỉ các lớp mình đã ghi danh**; đổi mật khẩu bắt buộc lần đầu.<br>- Xem thời khóa biểu cố định, bảng chuyên cần cá nhân, Điểm trung bình 2 kỹ năng.<br>- Nghe Audio `.mp3` trực tiếp, tải học liệu gốc/bổ trợ; nộp và nộp đè bài tập trước hạn khi chưa chấm. | Không được xem SĐT, lịch vắng hay điểm số của học viên khác; không được sửa bài tập sau khi đã được chấm điểm; không tự mặc định vào lớp chưa ghi danh. |
| 3 | **Giảng viên** | `GVxxx` (hoặc Email) | - Đăng nhập, đổi mật khẩu, cập nhật hồ sơ cá nhân.<br>- Xem lịch dạy cố định và danh sách học viên các lớp **do mình phụ trách**.<br>- Cập nhật nội dung bài học lớp, đăng tải đa tệp học liệu bổ trợ ($\le 25\text{MB}$).<br>- Giao bài tập theo bài học & 2 nhóm kỹ năng; chấm điểm thang `0,0 – 10,0`, ghi nhận xét sửa bài và xem Report lớp học. | Không được chỉnh sửa dữ liệu lớp của giảng viên khác; không làm thay đổi bài học khung gốc; không được mở lớp mới hay tự xóa bài tập đã có học viên nộp. |
| 4 | **Nhân viên Giáo vụ** | `NVxxx` (hoặc Email) | - Quản lý Phòng học, Ca học cố định và Lịch nghỉ Lễ.<br>- Tiếp nhận hàng đợi tư vấn, ghi chú lộ trình, xác nhận chuyển khoản học phí để tạo tài khoản học viên theo Email và xếp lớp.<br>- Mở lớp cố định (4 bước kiểm tra), vận hành trạng thái lớp, đổi Phòng/GV giữa khóa.<br>- Ghi danh, chuyển/hủy lớp, cập nhật *Thôi học*; điểm danh trực tiếp theo buổi ngày học; xem thống kê đào tạo. | Không được quản lý danh mục Khóa học / Bài học khung gốc; không được tạo hoặc khóa tài khoản nhân sự nội bộ và quản trị viên. |
| 5 | **Quản trị viên** | `NVxxx` (`admin`) | - Quản lý danh mục 02 Khóa học và Cây bài học khung chuẩn (20 bài TOEIC, 15 bài Tin học).<br>- Quản lý hồ sơ & cấp tài khoản Giảng viên (`GVxxx`), Nhân viên Giáo vụ (`NVxxx`).<br>- Phân quyền, khóa/mở khóa mềm hoặc đặt lại mật khẩu cho mọi tài khoản.<br>- Xem Nhật ký kiểm vết (*Audit Log*), giám sát 16 bảng CSDL và thống kê toàn trung tâm. | Chặn khóa tài khoản Giảng viên đang phụ trách lớp hoạt động chưa bàn giao; chặn xóa cứng các danh mục đã phát sinh dữ liệu lịch sử. |

### 2.3.2. Các quy trình nghiệp vụ thực tế và Lưu đồ (Flowchart)

Dưới đây là đặc tả chi tiết **04 quy trình nghiệp vụ cốt lõi** theo từng bước kèm điều kiện rẽ nhánh rõ ràng (`Nếu hợp lệ...`, `Nếu không hợp lệ...`) cùng mã sơ đồ Flowchart chuẩn để vẽ lại hoặc render trực tiếp.

#### Quy trình 1: Tiếp nhận tư vấn, xác nhận chuyển khoản và cấp tài khoản Học viên theo Email
* **Bước 1:** Khách tìm hiểu truy cập Trang chủ, chọn khóa học hoặc lớp *Đang tuyển sinh* quan tâm, điền Họ tên, ít nhất 01 kênh liên hệ (SĐT, Email hoặc Zalo/Facebook) và nội dung câu hỏi rồi nhấn gửi.
* **Bước 2:** Hệ thống kiểm tra tính hợp lệ của thông tin và giới hạn chống gửi rác ($\le 3$ phiếu/15 phút/IP):
  * *Nếu không hợp lệ* $\rightarrow$ Báo lỗi tại trường thiếu/sai định dạng hoặc từ chối gửi và giữ nguyên dữ liệu đang nhập.
  * *Nếu hợp lệ* $\rightarrow$ Sinh mã phiếu mới ở trạng thái `Chờ liên lạc` và đưa lên đầu hàng đợi của Nhân viên Giáo vụ.
* **Bước 3:** Nhân viên Giáo vụ lọc phiếu `Chờ liên lạc`, chủ động liên hệ qua Zalo/SĐT để tư vấn lộ trình (`450+`, `650+` hoặc `Tin học`), báo giá học phí (`2.800.000đ` / `3.500.000đ` / `2.200.000đ`), ghi chú kết quả tư vấn và chuyển trạng thái phiếu sang `Đã liên lạc`.
* **Bước 4:** *Nếu khách hàng chưa đồng ý đăng ký* $\rightarrow$ Lưu lịch sử ghi chú và kết thúc luồng xử lý. *Nếu khách hàng đồng ý mua khóa học*, chuyển khoản học phí cho trung tâm và cung cấp địa chỉ **Email cá nhân** cùng thông tin cá nhân (SĐT, ngày sinh, giới tính, địa chỉ) $\rightarrow$ Sang Bước 5.
* **Bước 5:** Nhân viên Giáo vụ mở phiếu tư vấn tương ứng, tích xác nhận **"Đã nhận chuyển khoản học phí"**, nhập Email cá nhân của học viên và chọn lớp học còn chỗ trống $\rightarrow$ Hệ thống kiểm tra:
  * *Nếu chưa tích xác nhận chuyển khoản hoặc Email đã tồn tại (`UQ_HOCVIEN_EMAIL`)* $\rightarrow$ Hệ thống từ chối tạo tài khoản mới và hướng dẫn kiểm tra lại hoặc dùng hồ sơ `HVxxx` cũ để ghi danh thêm lớp.
  * *Nếu hợp lệ* $\rightarrow$ Hệ thống tự động sinh hồ sơ `HOCVIEN`, tài khoản `NGUOIDUNG` (mật khẩu khởi tạo `123456` băm `SHA-256`), tạo phiếu `GHIDANH` vào lớp đã chọn và tăng `siso_hientai + 1`.
* **Bước 6:** Học viên dùng **Email cá nhân** đăng nhập vào hệ thống với mật khẩu ban đầu `123456`, hệ thống hiển thị cảnh báo nhắc đổi mật khẩu và học viên tự đổi sang mật khẩu riêng để bắt đầu học.

```mermaid
flowchart TD
    A(["Bắt đầu: Khách tìm hiểu vào Web"]) --> B["Chọn khóa học & nhập Form tư vấn (Họ tên + >= 1 kênh liên hệ)"]
    B --> C{"Dữ liệu hợp lệ & <= 3 phiếu/15p?"}
    C -- "Không hợp lệ" --> C1["Báo lỗi trường thiếu / vượt giới hạn"] --> B
    C -- "Hợp lệ" --> D["Lưu phiếu DANGKY_TUVAN (Chờ liên lạc)"]
    D --> E["Giáo vụ liên hệ Zalo tư vấn lộ trình & báo giá học phí"]
    E --> F["Cập nhật ghi chú & chuyển trạng thái 'Đã liên lạc'"]
    F --> G{"Khách đồng ý mua & đã chuyển khoản?"}
    G -- "Chưa" --> Z1(["Kết thúc: Lưu lịch sử tư vấn"])
    G -- "Đã CK & gửi Email cá nhân" --> H["Giáo vụ tích 'Đã nhận chuyển khoản', nhập Email & chọn Lớp"]
    H --> I{"Email chưa trùng & Lớp còn chỗ?"}
    I -- "Không hợp lệ" --> I1["Thông báo lỗi trùng Email / Hết chỗ"] --> H
    I -- "Hợp lệ" --> J["Tạo HOCVIEN + NGUOIDUNG (SHA-256) + GHIDANH (+1 sĩ số)"]
    J --> K["Học viên đăng nhập bằng Email & tự đổi mật khẩu lần đầu"] --> Z2(["Kết thúc: Vào lớp học"])
```

#### Quy trình 2: Mở lớp học cố định và kiểm tra xung đột 4 bước
* **Bước 1:** Nhân viên Giáo vụ chọn chức năng *Mở lớp học mới*, nhập mã lớp, tên lớp, chọn Giai đoạn/Lộ trình (`GD-ENG-450`, `GD-ENG-650` hoặc `LT-THCB`), chọn Phòng học, Ca học cố định, Giảng viên, Ngày khai giảng và Sĩ số tối đa.
* **Bước 2:** Hệ thống thực hiện kiểm tra tự động **04 ràng buộc mở lớp (`BR03`, `BR04`)**:
  1. Kiểm tra loại phòng (`PHONG_MAY` bắt buộc đối với khóa Tin học).
  2. Kiểm tra sức chứa (`siso_toida <= PHONGHOC.succhua`).
  3. Kiểm tra tổ chuyên môn của Giảng viên (`TIENG_ANH` hoặc `TIN_HOC`) khớp với khóa học.
  4. Kiểm tra trùng Phòng học hoặc trùng Giảng viên trong cùng Ca học cố định ở khoảng thời gian giao nhau với các lớp đang hoạt động.
* **Bước 3:** *Nếu vi phạm bất kỳ bước nào* $\rightarrow$ Hệ thống chặn lưu và chỉ rõ mã lớp/phòng/giảng viên bị xung đột để Giáo vụ chọn lại. *Nếu đạt cả 4 bước* $\rightarrow$ Sang Bước 4.
* **Bước 4:** Hệ thống tra cứu danh mục **Ngày nghỉ Lễ** để tính `ngayketthuc` dự kiến, lưu `LOPHOC` (`Đang tuyển sinh`), đồng thời sinh tách biệt danh sách **Buổi học theo ngày dương lịch** (đã loại trừ ngày Lễ) và sao chép danh sách **Bài học của lớp** từ khung chương trình chuẩn.

```mermaid
flowchart TD
    A(["Bắt đầu: Giáo vụ mở lớp mới"]) --> B["Chọn Lộ trình, Phòng, Ca, Giảng viên, Ngày khai giảng, Sĩ số tối đa"]
    B --> C{"1. Khóa Tin học có xếp vào Phòng Máy?"}
    C -- "Sai loại phòng" --> ERR["Báo lỗi vi phạm ràng buộc & chỉ rõ nguyên nhân"] --> B
    C -- "Hợp lệ" --> D{"2. Sĩ số <= Sức chứa phòng?"}
    D -- "Vượt sức chứa" --> ERR
    D -- "Hợp lệ" --> E{"3. GV đúng chuyên môn?"}
    E -- "Sai chuyên môn" --> ERR
    E -- "Hợp lệ" --> F{"4. Không trùng Phòng/GV cùng Ca giao thời gian?"}
    F -- "Bị trùng lịch" --> ERR
    F -- "Hợp lệ" --> G["Tra bảng Ngày nghỉ Lễ -> Tính Ngày kết thúc"]
    G --> H["Lưu LOPHOC + Sinh tách biệt Buổi học (trừ Lễ) & Bài học của lớp"] --> Z(["Kết thúc"])
```

#### Quy trình 3: Ghi danh xếp lớp (3 bước kiểm tra), Chuyển/Hủy lớp và Thôi học
* **Bước 1:** Giáo vụ nhập SĐT người đăng ký $\rightarrow$ Hệ thống hiển thị danh sách phiếu tư vấn và hồ sơ `HOCVIEN` trùng SĐT (nếu có). Giáo vụ chọn dùng lại mã `HVxxx` cũ hoặc tạo hồ sơ mới `HVyyy` (trường hợp người thân dùng chung SĐT).
* **Bước 2:** Giáo vụ chọn lớp `Đang tuyển sinh` cần xếp và nhấn xác nhận $\rightarrow$ Hệ thống kiểm tra **03 ràng buộc ghi danh (`BR08`)**:
  1. Lớp còn chỗ trống (`siso_hientai < siso_toida`).
  2. Học viên chưa có phiếu hiệu lực trong chính lớp đó.
  3. Học viên không bị trùng Ca học cố định với lớp khác đang theo học trong thời gian giao nhau.
* **Bước 3:** *Nếu vi phạm* $\rightarrow$ Báo lỗi chỉ rõ mã lớp bị trùng ca hoặc lớp đã đầy, giữ nguyên sĩ số. *Nếu hợp lệ* $\rightarrow$ Lưu phiếu `GHIDANH`, cộng `siso_hientai + 1` trong transaction tuần tự và xuất phiếu in xác nhận.
* **Bước 4 (Xử lý biến động):** *Nếu trước khi khai giảng* học viên xin đổi lớp hoặc hủy đăng ký $\rightarrow$ Kiểm tra điều kiện lớp đích (nếu đổi), chuyển trạng thái hủy/đổi, hoàn trả `-1` sĩ số cho lớp cũ và ghi Nhật ký kiểm vết. *Nếu lớp đang học* mà học viên xin nghỉ ngang $\rightarrow$ Chuyển trạng thái sang `Thôi học`, ẩn khỏi danh sách điểm danh các buổi còn lại và loại trừ khỏi mẫu số thống kê hiện hành.

#### Quy trình 4: Giảng dạy, Điểm danh chuyên cần và Giao – Nộp – Chấm bài tập (LMS)
* **Luồng Điểm danh (Giáo vụ / Giảng viên):** Chọn lớp `Đang học` và buổi học có ngày $\le$ ngày hiện tại (`UTC+7`) $\rightarrow$ Hệ thống ẩn học viên `Thôi học` và mặc định tích sẵn `Có mặt` $\rightarrow$ Đánh dấu các trường hợp `Vắng` $\rightarrow$ Lưu sổ điểm danh và tự động bật cảnh báo nếu học viên vắng $> 20\%$ tổng số buổi.
* **Luồng Giao – Nộp – Chấm bài tập:**
  * *Giảng viên:* Chọn Bài học chuyên đề của lớp $\rightarrow$ Nhập yêu cầu, chọn nhóm kỹ năng (`Nghe`/`Đọc` hoặc `Lý thuyết`/`Thực hành`), chọn tệp đề bài ($\le 25\text{MB}$), nhập hạn nộp $>$ giờ hiện tại $\rightarrow$ Công bố bài tập.
  * *Học viên:* Chọn bài tập thuộc lớp đang học $\rightarrow$ Tải tệp bài làm ($\le 10\text{MB}$, đúng định dạng) $\rightarrow$ *Nếu nộp trước hạn và chưa chấm* thì gắn nhãn `Đúng hạn` (được phép nộp đè); *Nếu sau hạn nộp* thì gắn nhãn `Trễ hạn`; *Nếu đã có điểm chấm* thì khóa nộp đè.
  * *Giảng viên chấm bài:* Nhập điểm thang `0,0 – 10,0` và lời nhận xét sửa bài $\rightarrow$ Hệ thống tính lại Điểm trung bình riêng hai nhóm kỹ năng (bài quá hạn chưa nộp tạm tính `0` điểm). Chỉ cho đóng lớp sang `Đã kết thúc` khi không còn bài nộp tồn đọng chưa chấm.

> *Hướng dẫn bố cục vẽ lại Flowchart trên Draw.io:* Sử dụng hình Oval bo tròn cho Điểm Bắt đầu/Kết thúc (`Start/End`), hình Chữ nhật cho các bước Xử lý (`Process`), hình Thoi (`Diamond`) cho điều kiện rẽ nhánh Đúng/Sai (`Yes/No` hoặc `Hợp lệ/Không hợp lệ`), sắp xếp luồng chính từ trên xuống dưới và đẩy các nhánh rẽ lỗi sang bên trái hoặc phải quay ngược về bước nhập liệu.

### 2.3.3. Sơ đồ phân cấp chức năng tổng quát (BFD)

Sơ đồ phân cấp chức năng tổng quát (Hình 2.1) mô tả cấu trúc phân rã tĩnh của hệ thống gồm **05 nhóm chức năng và 17 chức năng nghiệp vụ chi tiết (`1.1` – `5.2`)**:

```mermaid
flowchart TB
    ROOT["HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP<br/>(Trung tâm Ngoại ngữ và Tin học Văn phòng)"]
    
    G1["1. Quản lý Danh mục<br/>Đào tạo"]
    G2["2. Quản lý Mở lớp,<br/>Tư vấn & Ghi danh"]
    G3["3. Quản lý Giảng dạy,<br/>Điểm danh & Rèn luyện"]
    G4["4. Thống kê và<br/>Báo cáo Đào tạo"]
    G5["5. Quản trị Hệ thống<br/>& Phân quyền"]

    ROOT --- G1
    ROOT --- G2
    ROOT --- G3
    ROOT --- G4
    ROOT --- G5

    G1 --- F11["1.1. Quản lý Khóa học<br/>& Bài học khung"]
    G1 --- F12["1.2. Quản lý Phòng, Ca<br/>& Lịch nghỉ Lễ"]
    G1 --- F13["1.3. Quản lý Hồ sơ<br/>Giảng viên"]

    G2 --- F21["2.1. Mở lớp cố định &<br/>Vận hành trạng thái"]
    G2 --- F22["2.2. Tra cứu lớp &<br/>Gửi đăng ký tư vấn"]
    G2 --- F23["2.3. Tiếp nhận, Tư vấn<br/>& Cấp TK qua Email"]
    G2 --- F24["2.4. Ghi danh xếp lớp,<br/>Đổi/Hủy & Thôi học"]

    G3 --- F31["3.1. Xem lịch dạy &<br/>Đăng học liệu lớp"]
    G3 --- F32["3.2. Điểm danh theo<br/>buổi ngày học"]
    G3 --- F33["3.3. Giao bài tập theo<br/>bài học & kỹ năng"]
    G3 --- F34["3.4. Chấm điểm, Sửa bài<br/>& ĐTB 2 kỹ năng"]
    G3 --- F35["3.5. Nộp bài tập<br/>trực tuyến"]
    G3 --- F36["3.6. Xem TKB, Tài liệu<br/>& Tiến độ cá nhân"]

    G4 --- F41["4.1. Thống kê tư vấn,<br/>Sĩ số & Phòng – Ca"]
    G4 --- F42["4.2. Thống kê chuyên cần<br/>& Kết quả bài tập"]

    G5 --- F51["5.1. Đăng nhập, Đổi MK<br/>& Tài khoản cá nhân"]
    G5 --- F52["5.2. Quản lý Nhân sự &<br/>Phân quyền tài khoản"]
```
*Hình 2.1: Sơ đồ phân cấp chức năng tổng quát (BFD) – 05 nhóm, 17 chức năng*

> *Hướng dẫn vẽ BFD trên Draw.io:* Tất cả khối chức năng dùng hình chữ nhật; nối từ khối gốc ở đỉnh xuống 05 khối nhóm mức 1 và từ mỗi khối nhóm rẽ nhánh dọc/ngang xuống các chức năng mức 2. Đường nối dùng đường gấp khúc vuông góc **không có mũi tên** và **không vẽ Actor** vào sơ đồ BFD theo đúng chuẩn lý thuyết Phân tích thiết kế hệ thống.

### 2.3.4. Sơ đồ Use Case tổng quát và mô tả sơ lược

Sơ đồ Use Case tổng quát (Hình 2.2) thể hiện mối quan hệ tương tác giữa **05 tác nhân** (trong đó *Học viên* kế thừa quyền tra cứu công khai của *Khách tìm hiểu* bằng mũi tên tổng quát hóa) với **05 Use Case mức tổng quát** tương ứng 05 phân hệ của hệ thống:

```mermaid
flowchart LR
    subgraph Actors_Left["Tác nhân học tập & tìm hiểu"]
        direction TB
        Guest(("Khách tìm hiểu"))
        Student(("Học viên"))
        Teacher(("Giảng viên"))
        Student -->|"<<generalization>>"| Guest
    end

    subgraph System["Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập (EngTech Learning)"]
        direction TB
        UC1(["1. Quản lý Danh mục Đào tạo<br/>(Khóa, Bài khung, Phòng, Ca, Lễ, GV)"])
        UC2(["2. Quản lý Mở lớp cố định,<br/>Tư vấn & Ghi danh xếp lớp"])
        UC3(["3. Quản lý Giảng dạy, Điểm danh<br/>& Hỗ trợ rèn luyện bài tập"])
        UC4(["4. Thống kê và Báo cáo Đào tạo<br/>(Tư vấn, Sĩ số, Phòng-Ca, Bài tập)"])
        UC5(["5. Quản trị Hệ thống và<br/>Phân quyền tài khoản"])
    end

    subgraph Actors_Right["Tác nhân điều hành & quản trị"]
        direction TB
        Staff(("Nhân viên Giáo vụ"))
        Admin(("Quản trị viên"))
    end

    Guest --- UC2
    Student --- UC3
    Student --- UC5
    Teacher --- UC3
    Teacher --- UC5

    UC1 --- Staff
    UC2 --- Staff
    UC3 --- Staff
    UC4 --- Staff
    UC5 --- Staff

    UC1 --- Admin
    UC4 --- Admin
    UC5 --- Admin
```
*Hình 2.2: Sơ đồ Use Case tổng quát của hệ thống EngTech Learning*

**Mô tả sơ lược các nhóm Use Case tổng quát:**
1. **UC1 – Quản lý Danh mục Đào tạo:** Do *Quản trị viên* (quản lý 02 khóa học, cây bài học khung và hồ sơ giảng viên) và *Nhân viên Giáo vụ* (quản lý phòng học cố định, ca học cố định, danh mục ngày nghỉ Lễ) thực hiện.
2. **UC2 – Quản lý Mở lớp cố định, Tư vấn & Ghi danh xếp lớp:** Cho phép *Khách tìm hiểu* (và *Học viên* kế thừa) tra cứu lớp đang tuyển sinh và gửi phiếu tư vấn; cho phép *Nhân viên Giáo vụ* mở lớp cố định (kiểm tra 4 bước), xử lý hàng đợi tư vấn – xác nhận chuyển khoản – cấp tài khoản học viên theo Email và thực hiện ghi danh, chuyển/hủy lớp, thôi học.
3. **UC3 – Quản lý Giảng dạy, Điểm danh & Hỗ trợ rèn luyện bài tập:** Cho phép *Giảng viên* đăng học liệu bổ trợ, giao bài tập và chấm điểm – sửa bài; cho phép *Nhân viên Giáo vụ* điểm danh chuyên cần theo ngày học; cho phép *Học viên* xem thời khóa biểu, tải tài liệu, nộp bài và theo dõi tiến độ hai kỹ năng.
4. **UC4 – Thống kê và Báo cáo Đào tạo:** Cung cấp cho *Nhân viên Giáo vụ* và *Quản trị viên* các báo cáo tuyển sinh, tỷ lệ lấp đầy lớp, ma trận phòng – ca, chuyên cần và kết quả rèn luyện.
5. **UC5 – Quản trị Hệ thống và Phân quyền tài khoản:** Phục vụ tất cả 04 vai trò có tài khoản đăng nhập, đổi mật khẩu lần đầu, cập nhật thông tin cá nhân; riêng *Quản trị viên* quản lý nhân sự nội bộ, khóa/mở khóa tài khoản và theo dõi nhật ký kiểm vết.

> *Hướng dẫn vẽ Use Case tổng quát trên Draw.io:* Đặt khung hình chữ nhật lớn ở giữa đại diện cho ranh giới hệ thống (`System Boundary`), chứa 05 hình Oval. Đặt 03 hình người (`Actor`) gồm *Khách tìm hiểu*, *Học viên*, *Giảng viên* bên trái (nối mũi tên đầu rỗng từ *Học viên* trỏ lên *Khách tìm hiểu*), và 02 hình người *Nhân viên Giáo vụ*, *Quản trị viên* bên phải. Các đường liên kết (`Association`) giữa Actor và Use Case dùng nét liền không mũi tên.

---

# CHƯƠNG 3. THIẾT KẾ HỆ THỐNG

## 3.1. Mô hình dữ liệu

### 3.1.1. Mô hình dữ liệu mức ý niệm (ERD)

Trên cơ sở phân tích các yêu cầu chức năng và quy tắc nghiệp vụ tại Chương 2, em thiết kế mô hình thực thể – mối kết hợp mức ý niệm (**ERD – Entity Relationship Diagram**) cho hệ thống **EngTech Learning** gồm **16 thực thể** chia thành **04 cụm dữ liệu nghiệp vụ** liên kết chặt chẽ với nhau:

1. **Cụm 1 – Danh mục đào tạo nền tảng (05 thực thể):** Gồm `KHOAHOC` (02 khóa học chuẩn), `GIAIDOAN_LOTRINH` (phân chia chặng mục tiêu `TOEIC 450+`, `TOEIC 650+` và `Tin học Văn phòng`), `KHUNG_BAIHOC` (cây đề cương chuẩn theo từng buổi), `PHONGHOC` (phân biệt `PHONG_LY_THUYET` và `PHONG_MAY`) và `CAHOC` (khung ngày thứ và giờ học cố định trong tuần). Mối kết hợp `1 - n` từ `KHOAHOC` sang `GIAIDOAN_LOTRINH` và từ `GIAIDOAN_LOTRINH` sang `KHUNG_BAIHOC` cho phép trung tâm chuẩn hóa giáo trình gốc một lần để tái sử dụng cho nhiều khóa mở lớp về sau.
2. **Cụm 2 – Tài khoản và Hồ sơ nhân sự, học viên (04 thực thể):** Gồm `NGUOIDUNG` đóng vai trò thực thể xác thực trung tâm (lưu chuỗi băm mật khẩu `SHA-256`, vai trò `RBAC` và trạng thái khóa mềm), liên kết `1 - 1` qua khóa ngoại `mand` tới 03 thực thể hồ sơ chuyên biệt là `GIANGVIEN`, `NHANVIEN_GIAOVU` và `HOCVIEN`. Cách tách này giúp dùng chung một cổng đăng nhập duy nhất nhưng vẫn bảo toàn các thuộc tính nghiệp vụ riêng của từng đối tượng (như `chuyenmon`, `bangcap` của Giảng viên hay `UQ_HOCVIEN_EMAIL` của Học viên).
3. **Cụm 3 – Tuyển sinh, Mở lớp cố định và Ghi danh (03 thực thể):** Thực thể trung tâm `LOPHOC` kết hợp `n - 1` đồng thời với `GIAIDOAN_LOTRINH`, `PHONGHOC`, `CAHOC` và `GIANGVIEN` nhằm cưỡng chế mô hình lớp học cố định *1 Phòng – 1 Ca – 1 Giảng viên*. Thực thể `DANGKY_TUVAN` lưu trữ toàn bộ phiếu tư vấn của khách tìm hiểu và liên kết chuyển đổi sang `HOCVIEN` (`mahv_chuyendoi`) khi hoàn tất đóng học phí. Thực thể giao dịch `GHIDANH` giải quyết mối kết hợp nhiều – nhiều giữa `HOCVIEN` và `LOPHOC`, được kiểm soát bởi `NHANVIEN_GIAOVU`.
4. **Cụm 4 – Tiến độ buổi học, Học liệu và Rèn luyện bài tập LMS (04 thực thể):** Gồm `BAIHOC_LOP` (sinh tự động theo từng lớp từ `KHUNG_BAIHOC` kèm `ngayhoc_dukien` và `ngayhoc_thucte`), `TAILIEU_BAIHOC` (áp dụng ràng buộc cung loại trừ *Exclusive Arc*: mỗi tệp tài liệu chỉ thuộc về bài học khung gốc **hoặc** thuộc về bài học bổ trợ riêng của một lớp), `BAITAP` (đề bài tập gắn với từng bài học lớp) và `BAINOP_HV` (lưu tệp bài làm, thời điểm nộp, trạng thái đúng hạn/trễ hạn và lời nhận xét chấm bài của giảng viên).

```mermaid
erDiagram
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "chia_giai_doan"
    GIAIDOAN_LOTRINH ||--|{ KHUNG_BAIHOC : "co_bai_khung"
    NGUOIDUNG ||--o| GIANGVIEN : "cap_tk_gv"
    NGUOIDUNG ||--o| NHANVIEN_GIAOVU : "cap_tk_nv"
    NGUOIDUNG ||--o| HOCVIEN : "cap_tk_hv"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "mo_lop_theo"
    PHONGHOC ||--o{ LOPHOC : "bo_tri_tai"
    CAHOC ||--o{ LOPHOC : "hoc_vao_ca"
    GIANGVIEN ||--o{ LOPHOC : "phu_trach_day"
    KHOAHOC ||--o{ DANGKY_TUVAN : "khach_quan_tam"
    GIAIDOAN_LOTRINH |o--o{ DANGKY_TUVAN : "chon_chang"
    NHANVIEN_GIAOVU |o--o{ DANGKY_TUVAN : "tiep_nhan_xu_ly"
    HOCVIEN |o--o{ DANGKY_TUVAN : "chuyen_doi_thanh"
    HOCVIEN ||--o{ GHIDANH : "dang_ky_hoc"
    LOPHOC ||--o{ GHIDANH : "tiep_nhan_hv"
    NHANVIEN_GIAOVU ||--o{ GHIDANH : "xac_nhan_xep_lop"
    LOPHOC ||--|{ BAIHOC_LOP : "sinh_lich_bai_hoc"
    KHUNG_BAIHOC |o--o{ BAIHOC_LOP : "ke_thua_noi_dung"
    KHUNG_BAIHOC |o--o{ TAILIEU_BAIHOC : "hoc_lieu_goc"
    BAIHOC_LOP |o--o{ TAILIEU_BAIHOC : "hoc_lieu_bo_tro"
    BAIHOC_LOP ||--o{ BAITAP : "giao_bai_tap"
    BAITAP ||--o{ BAINOP_HV : "thu_nhan_bai"
    HOCVIEN ||--o{ BAINOP_HV : "nop_bai_lam"
```
*Hình 3.1: Sơ đồ thực thể – mối kết hợp mức ý niệm (ERD) của hệ thống EngTech Learning*

---

### 3.1.2. Mô hình dữ liệu mức luận lý / vật lý (Sơ đồ quan hệ các bảng)

Khi ánh xạ từ mô hình ERD sang mô hình quan hệ vật lý trên hệ quản trị cơ sở dữ liệu **MySQL (`InnoDB`, bảng mã `utf8mb4_unicode_ci`)**, toàn bộ **16 bảng dữ liệu** của cơ sở dữ liệu `engtech_learning` đều đạt **dạng chuẩn 3 (`3NF`)**:
* **Đạt `1NF`:** Mọi thuộc tính trong cả 16 bảng đều mang giá trị nguyên tố đơn trị, không chứa thuộc tính đa trị hay nhóm lặp.
* **Đạt `2NF`:** Toàn bộ các thuộc tính không khóa đều phụ thuộc hàm đầy đủ vào khóa chính của bảng tương ứng (tách bạch bảng danh mục `KHUNG_BAIHOC` khỏi bảng thực thi theo lớp `BAIHOC_LOP`, tách hồ sơ `HOCVIEN` khỏi giao dịch `GHIDANH`).
* **Đạt `3NF`:** Loại bỏ hoàn toàn các phụ thuộc bắc cầu giữa các thuộc tính không khóa (thông tin tên khóa học, tên phòng, sức chứa, khung giờ ca học, họ tên giảng viên không lưu lặp lại trong bảng `LOPHOC` mà tham chiếu thông qua khóa ngoại `magiaidoan`, `maphong`, `macahoc`, `magv`).

Ngoài hệ thống khóa chính (`PRIMARY KEY`) và khóa ngoại (`FOREIGN KEY`), em thiết lập trực tiếp các ràng buộc toàn vẹn mức vật lý dưới MySQL gồm:
* Khóa duy nhất: `UQ_KHOAHOC_TEN` (`KHOAHOC.tenkhoahoc`), `UQ_NGUOIDUNG_USERNAME` (`NGUOIDUNG.tendangnhap`), `UQ_HOCVIEN_EMAIL` (`HOCVIEN.email`).
* Ràng buộc miền giá trị (`CHECK`): `CK_GIAIDOAN_SOBUOI` (`sobuoi > 0`), `CK_PHONGHOC_SUCCHUA` (`succhua > 0`), `CK_LOPHOC_SISO` (`siso_toida > 0 AND siso_hientai >= 0 AND siso_hientai <= siso_toida`), `CK_LOPHOC_NGAY` (`ngayketthuc >= ngaykhaigiang`), `CK_TAILIEU_EXCLUSIVE_ARC` (chỉ nhận một trong hai khóa ngoại `makhung` hoặc `mabaihoc`), `CK_TUVAN_IT_NHAT_1_KENH` (ít nhất một kênh liên hệ khác rỗng) và `CK_BAITAP_HANNOP` (`hannop >= ngaygiao`).

*(Sơ đồ quan hệ vật lý chi tiết 16 bảng kèm đầy đủ kiểu dữ liệu và dây nối khóa ngoại được thể hiện trực quan tại tab **`ERD_16Bang_3NF`** trong tệp thiết kế `EngTechLearning.drawio` – Hình 3.2).*

---

### 3.1.3. Bảng mô tả chi tiết các thực thể vật lý

*Quy ước ký hiệu đánh dấu `x`: **K** = Khóa chính (Primary Key), **U** = Duy nhất (Unique), **M** = Bắt buộc khác rỗng (Mandatory / Not Null), **F** = Khóa ngoại (Foreign Key).*

#### 1. Bảng: `KHOAHOC`
*Mô tả: Lưu trữ danh mục các khóa học chuẩn đang đào tạo tại trung tâm (Tiếng Anh TOEIC 2 kỹ năng và Tin học Văn phòng).*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `makhoahoc` | `varchar(20)` | x | x | x | | Mã định danh khóa học (VD: `KH-TOEIC`, `KH-THVP`) |
| `tenkhoahoc` | `varchar(150)` | | x | x | | Tên khóa học chuẩn duy nhất trên toàn hệ thống |
| `hedaotao` | `varchar(30)` | | | x | | Hệ đào tạo (`TIENG_ANH` hoặc `TIN_HOC`) |
| `mota` | `varchar(500)` | | | | | Mô tả mục tiêu và đối tượng học viên của khóa học |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái khóa học (`Đang mở` / `Ngưng áp dụng` – Xóa mềm) |

#### 2. Bảng: `GIAIDOAN_LOTRINH`
*Mô tả: Lưu trữ các chặng lộ trình thuộc từng khóa học (VD: Chặng TOEIC 450+, Chặng TOEIC 650+, Lộ trình Tin học chuẩn).*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `magiaidoan` | `varchar(20)` | x | x | x | | Mã định danh giai đoạn / lộ trình học |
| `makhoahoc` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `KHOAHOC(makhoahoc)` |
| `tenlotrinh` | `varchar(150)` | | | x | | Tên giai đoạn lộ trình hiển thị |
| `loai_phanhe` | `varchar(30)` | | | x | | Phân hệ đào tạo tương ứng với lộ trình |
| `thutu` | `int` | | | x | | Thứ tự chặng học trong khóa (`1`, `2`...) |
| `mucdiem_muctieu` | `varchar(30)` | | | | | Chuẩn đầu ra mục tiêu (VD: `450+`, `650+`, `MOS/IC3`) |
| `sobuoi` | `int` | | | x | | Tổng số buổi học chuẩn của lộ trình (`CHECK sobuoi > 0`) |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái áp dụng (`Đang áp dụng` / `Ngưng áp dụng`) |

#### 3. Bảng: `KHUNG_BAIHOC`
*Mô tả: Lưu trữ cây đề cương bài học khung chuẩn theo từng buổi của mỗi giai đoạn lộ trình.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `makhung` | `varchar(30)` | x | x | x | | Mã định danh bài học khung gốc |
| `magiaidoan` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `GIAIDOAN_LOTRINH(magiaidoan)` |
| `buoithu` | `int` | | | x | | Thứ tự buổi học trong khung chương trình |
| `tenbaihoc` | `varchar(200)` | | | x | | Tiêu đề chuyên đề bài học khung |
| `kynang_trongtam` | `varchar(50)` | | | x | | Nhóm kỹ năng trọng tâm (`Nghe`, `Đọc`, `Lý thuyết`, `Thực hành`) |
| `tomtat_noidung` | `varchar(1000)` | | | | | Tóm tắt kiến thức và nội dung giảng dạy chuẩn |

#### 4. Bảng: `PHONGHOC`
*Mô tả: Lưu trữ danh mục phòng học vật lý cố định và sức chứa tối đa của từng phòng.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `maphong` | `varchar(20)` | x | x | x | | Mã phòng học (VD: `P101`, `P102`, `LAB201`) |
| `tenphong` | `varchar(100)` | | | x | | Tên phòng học hiển thị |
| `loaiphong` | `varchar(20)` | | | x | | Loại phòng (`PHONG_LY_THUYET` hoặc `PHONG_MAY`) |
| `succhua` | `int` | | | x | | Sức chứa tối đa học viên của phòng (`CHECK succhua > 0`) |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái phòng (`Hoạt động` / `Bảo trì` – Xóa mềm) |

#### 5. Bảng: `CAHOC`
*Mô tả: Lưu trữ các khung ca học cố định theo cặp ngày trong tuần và khung giờ giảng dạy.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `macahoc` | `varchar(20)` | x | x | x | | Mã ca học cố định (VD: `CA-246-TOI`, `CA-357-TOI`) |
| `tencahoc` | `varchar(100)` | | | x | | Tên hiển thị ca học |
| `cacthu` | `varchar(20)` | | | x | | Tổ hợp các thứ trong tuần (`2-4-6`, `3-5-7`, `T7-CN`) |
| `khunggio` | `varchar(30)` | | | x | | Khung giờ bắt đầu – kết thúc (VD: `18:00 - 19:30`) |
| `sobuoi_tuan` | `int` | | | x | | Số buổi học mỗi tuần của ca (mặc định `3`) |

#### 6. Bảng: `NGUOIDUNG`
*Mô tả: Lưu trữ thông tin xác thực đăng nhập tập trung và phân quyền cho 04 vai trò nội bộ.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mand` | `varchar(20)` | x | x | x | | Mã định danh người dùng hệ thống |
| `tendangnhap` | `varchar(50)` | | x | x | | Tên tài khoản đăng nhập duy nhất (`UQ_NGUOIDUNG_USERNAME`) |
| `matkhau_hash` | `varchar(255)` | | | x | | Chuỗi băm mật khẩu một chiều chuẩn `SHA-256` (64 ký tự hex) |
| `vaitro` | `varchar(30)` | | | x | | Vai trò phân quyền (`QUAN_TRI`, `GIAO_VU`, `GIANG_VIEN`, `HOC_VIEN`) |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái tài khoản (`Hoạt động` / `Đã khóa` – Khóa mềm) |

#### 7. Bảng: `GIANGVIEN`
*Mô tả: Lưu trữ hồ sơ lý lịch và tổ chuyên môn của đội ngũ giảng viên đứng lớp.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `magv` | `varchar(20)` | x | x | x | | Mã định danh giảng viên (VD: `GV001`, `GV002`) |
| `mand` | `varchar(20)` | | | | x | Khóa ngoại tham chiếu đến `NGUOIDUNG(mand)` |
| `hoten` | `varchar(100)` | | | x | | Họ và tên đầy đủ của giảng viên |
| `ngaysinh` | `date` | | | | | Ngày tháng năm sinh |
| `gioitinh` | `varchar(10)` | | | | | Giới tính (`Nam` / `Nữ`) |
| `sodienthoai` | `varchar(15)` | | | x | | Số điện thoại liên hệ của giảng viên |
| `email` | `varchar(100)` | | | x | | Địa chỉ Email công tác (hỗ trợ đăng nhập) |
| `chuyenmon` | `varchar(30)` | | | x | | Tổ chuyên môn giảng dạy (`TIENG_ANH` hoặc `TIN_HOC`) |
| `bangcap` | `varchar(250)` | | | x | | Chứng chỉ, học vị chuyên môn (VD: `TOEIC 965`, `ThS CNTT`) |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái công tác (`Đang dạy` / `Tạm nghỉ`) |

#### 8. Bảng: `NHANVIEN_GIAOVU`
*Mô tả: Lưu trữ hồ sơ nhân viên bộ phận học vụ – tư vấn tuyển sinh tại trung tâm.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `manv_giaovu` | `varchar(20)` | x | x | x | | Mã nhân viên giáo vụ (VD: `NV01`, `NV02`) |
| `mand` | `varchar(20)` | | | | x | Khóa ngoại tham chiếu đến `NGUOIDUNG(mand)` |
| `hoten` | `varchar(100)` | | | x | | Họ và tên nhân viên giáo vụ |
| `sodienthoai` | `varchar(15)` | | | x | | Số điện thoại liên hệ nội bộ |
| `email` | `varchar(100)` | | | x | | Địa chỉ Email công vụ |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái làm việc (`Đang làm việc` / `Đã nghỉ`) |

#### 9. Bảng: `HOCVIEN`
*Mô tả: Lưu trữ hồ sơ cá nhân của học viên chính thức tại trung tâm.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mahv` | `varchar(20)` | x | x | x | | Mã số học viên tự sinh (VD: `HV001`, `HV002`) |
| `mand` | `varchar(20)` | | | | x | Khóa ngoại tham chiếu đến `NGUOIDUNG(mand)` |
| `hoten` | `varchar(100)` | | | x | | Họ và tên học viên |
| `ngaysinh` | `date` | | | | | Ngày tháng năm sinh |
| `gioitinh` | `varchar(10)` | | | | | Giới tính (`Nam` / `Nữ`) |
| `sodienthoai` | `varchar(15)` | | | x | | Số điện thoại liên lạc (cho phép người thân dùng chung SĐT) |
| `email` | `varchar(100)` | | x | | | Email cá nhân duy nhất dùng nhận & đăng nhập TK (`UQ_HOCVIEN_EMAIL`) |
| `diachi` | `varchar(250)` | | | | | Địa chỉ cư trú của học viên |
| `ngaytao` | `date` | | | x | | Ngày khởi tạo hồ sơ học viên |

#### 10. Bảng: `LOPHOC`
*Mô tả: Lưu trữ thông tin lớp học mở cố định theo Phòng học – Ca học – Giảng viên và kiểm soát sĩ số thực tế.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `malop` | `varchar(20)` | x | x | x | | Mã lớp học duy nhất (VD: `LOP-ENG-01`, `LOP-THVP-01`) |
| `tenlop` | `varchar(150)` | | | x | | Tên lớp học hiển thị |
| `magiaidoan` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `GIAIDOAN_LOTRINH(magiaidoan)` |
| `maphong` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `PHONGHOC(maphong)` |
| `macahoc` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `CAHOC(macahoc)` |
| `magv` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `GIANGVIEN(magv)` |
| `ngaykhaigiang` | `date` | | | x | | Ngày bắt đầu khai giảng lớp học |
| `ngayketthuc` | `date` | | | x | | Ngày kết thúc dự kiến (đã tịnh tiến qua các ngày nghỉ Lễ) |
| `siso_toida` | `int` | | | x | | Sĩ số tối đa cho phép của lớp ($\le$ sức chứa phòng) |
| `siso_hientai` | `int` | | | x | | Sĩ số học viên đang theo học thực tế (`0 <= siso_hientai <= siso_toida`) |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái vòng đời lớp (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Hủy lớp`) |

#### 11. Bảng: `BAIHOC_LOP`
*Mô tả: Lưu trữ tiến độ buổi học theo ngày dương lịch và nội dung bài học triển khai thực tế của từng lớp.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mabaihoc` | `varchar(30)` | x | x | x | | Mã bài học / buổi học cụ thể của lớp |
| `malop` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `LOPHOC(malop)` |
| `makhung` | `varchar(30)` | | | | x | Khóa ngoại tham chiếu đến `KHUNG_BAIHOC(makhung)` |
| `buoithu` | `int` | | | x | | Thứ tự buổi học trong lớp |
| `ngayhoc_dukien` | `date` | | | x | | Ngày học dự kiến theo lịch cố định (đã trừ ngày Lễ) |
| `ngayhoc_thucte` | `date` | | | | | Ngày diễn ra buổi học và chốt điểm danh thực tế (`<= UTC+7`) |
| `tenbaihoc` | `varchar(200)` | | | x | | Tiêu đề chuyên đề bài học của lớp |
| `kynang_trongtam` | `varchar(50)` | | | x | | Nhóm kỹ năng rèn luyện trọng tâm của buổi |
| `tomtat_noidung` | `varchar(1000)` | | | | | Nội dung dặn dò / ghi chú giảng dạy hoặc danh sách điểm danh buổi |

#### 12. Bảng: `TAILIEU_BAIHOC`
*Mô tả: Lưu trữ kho tệp học liệu số (Audio `.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) gắn với bài khung gốc hoặc bổ trợ riêng cho từng lớp.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `matailieu` | `varchar(30)` | x | x | x | | Mã định danh tệp học liệu |
| `makhung` | `varchar(30)` | | | | x | Khóa ngoại tham chiếu `KHUNG_BAIHOC(makhung)` (nếu là tài liệu gốc) |
| `mabaihoc` | `varchar(30)` | | | | x | Khóa ngoại tham chiếu `BAIHOC_LOP(mabaihoc)` (nếu là tài liệu riêng lớp) |
| `ten_file` | `varchar(200)` | | | x | | Tên tệp tài liệu hiển thị cho giảng viên và học viên |
| `loai_file` | `varchar(20)` | | | x | | Định dạng tệp (`MP3`, `PDF`, `DOCX`, `XLSX`, `PPTX`) |
| `duongdan_file` | `varchar(300)` | | | x | | Đường dẫn tĩnh an toàn tới tệp trên máy chủ (`/files/...` hoặc `/uploads/...`) |
| `ngaytao` | `datetime` | | | x | | Thời điểm đăng tải học liệu lên hệ thống |

#### 13. Bảng: `GHIDANH`
*Mô tả: Lưu trữ giao dịch xếp lớp chính thức của học viên, phục vụ kiểm soát sĩ số, chuyển/hủy lớp và thôi học.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `maghidanh` | `varchar(20)` | x | x | x | | Mã phiếu ghi danh (VD: `GD-2026-0120`) |
| `ngaydangky` | `date` | | | x | | Ngày lập phiếu ghi danh xếp lớp |
| `mahv` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `HOCVIEN(mahv)` |
| `malop` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `LOPHOC(malop)` |
| `manv_giaovu` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu nhân viên thực hiện `NHANVIEN_GIAOVU(manv_giaovu)` |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái học tập (`Đang học`, `Đã chuyển lớp`, `Đã hủy`, `Thôi học`) |
| `ghichu` | `varchar(250)` | | | | | Ghi chú nghiệp vụ khi ghi danh, chuyển lớp hoặc thôi học |

#### 14. Bảng: `DANGKY_TUVAN`
*Mô tả: Lưu trữ hàng đợi phiếu đăng ký tư vấn từ cổng công khai và lịch sử liên hệ chuyển đổi thành học viên.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `maphieu` | `varchar(20)` | x | x | x | | Mã phiếu đăng ký tư vấn tự sinh (VD: `TV-2026-008`) |
| `ngaygui` | `datetime` | | | x | | Thời điểm khách gửi yêu cầu tư vấn trên Web |
| `hoten` | `varchar(100)` | | | x | | Họ tên người đăng ký tư vấn |
| `sodienthoai` | `varchar(15)` | | | | | Số điện thoại liên hệ (ràng buộc ít nhất 1 kênh liên lạc khác `NULL`) |
| `email` | `varchar(100)` | | | | | Địa chỉ Email của khách tìm hiểu |
| `facebook_zalo` | `varchar(150)` | | | | | Liên kết Facebook hoặc số Zalo của khách |
| `nhucau` | `varchar(100)` | | | x | | Nhóm nhu cầu cần tư vấn (lộ trình, lịch khai giảng, học phí...) |
| `makhoahoc_quantam` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `KHOAHOC(makhoahoc)` |
| `magiaidoan_quantam` | `varchar(20)` | | | | x | Khóa ngoại tham chiếu đến `GIAIDOAN_LOTRINH(magiaidoan)` |
| `noidung_cauhoi` | `varchar(1000)` | | | | | Nội dung câu hỏi hoặc khung giờ rảnh khách ghi chú |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái xử lý phiếu (`Chờ liên lạc` / `Đã liên lạc`) |
| `manv_giaovu` | `varchar(20)` | | | | x | Khóa ngoại nhân viên tiếp nhận `NHANVIEN_GIAOVU(manv_giaovu)` |
| `kenh_lienlac` | `varchar(30)` | | | | | Kênh đã liên hệ thực tế (`Zalo`, `SĐT`, `Email`, `Facebook`) |
| `ngaylienlac` | `datetime` | | | | | Thời điểm nhân viên giáo vụ phản hồi khách |
| `ghichu_tuvan` | `varchar(1000)` | | | | | Kết quả tư vấn và xác nhận chuyển khoản học phí |
| `mahv_chuyendoi` | `varchar(20)` | | | | x | Khóa ngoại tham chiếu `HOCVIEN(mahv)` sau khi đã cấp tài khoản |

#### 15. Bảng: `BAITAP`
*Mô tả: Lưu trữ danh mục đề bài tập rèn luyện theo từng bài học của lớp và nhóm kỹ năng đánh giá.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mabaitap` | `varchar(20)` | x | x | x | | Mã định danh bài tập rèn luyện |
| `mabaihoc` | `varchar(30)` | | | x | x | Khóa ngoại tham chiếu đến `BAIHOC_LOP(mabaihoc)` |
| `tenbaitap` | `varchar(200)` | | | x | | Tiêu đề bài tập giao về nhà |
| `loai_baitap` | `varchar(100)` | | | x | | Nhóm kỹ năng đánh giá (`Listening`, `Reading`, `Lý thuyết`, `Thực hành`) |
| `noidung_yeucau` | `varchar(1000)` | | | x | | Mô tả hướng dẫn làm bài và tiêu chí chấm |
| `file_debai` | `varchar(255)` | | | | | Đường dẫn tệp đề bài đính kèm ($\le 25\text{MB}$) |
| `ngaygiao` | `datetime` | | | x | | Thời điểm giảng viên công bố bài tập |
| `hannop` | `datetime` | | | x | | Thời hạn chót nộp bài (`CHECK hannop >= ngaygiao`) |

#### 16. Bảng: `BAINOP_HV`
*Mô tả: Lưu trữ tệp bài làm trực tuyến của học viên, trạng thái hạn nộp, điểm số và nhận xét chi tiết của giảng viên.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mabainop` | `varchar(20)` | x | x | x | | Mã định danh lượt nộp bài của học viên |
| `mabaitap` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `BAITAP(mabaitap)` |
| `mahv` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `HOCVIEN(mahv)` |
| `ngaynop` | `datetime` | | | x | | Thời điểm học viên tải bài làm lên máy chủ (`UTC+7`) |
| `file_bailam` | `varchar(255)` | | | x | | Đường dẫn tệp bài làm của học viên ($\le 10\text{MB}$) |
| `ghichu_nop` | `varchar(500)` | | | | | Ghi chú hoặc câu hỏi của học viên gửi kèm bài làm |
| `trangthai_nop` | `varchar(30)` | | | x | | Trạng thái bài nộp (`Đúng hạn`, `Trễ hạn`, `Đã chấm`) |
| `nhanxet_gv` | `varchar(2000)` | | | | | Điểm số thang `0,0 – 10,0` và lời nhận xét sửa lỗi của giảng viên |
| `ngaynhanxet` | `datetime` | | | | | Thời điểm giảng viên hoàn tất chấm và khóa nộp đè |

---

## 3.2. Mô hình xử lý

### 3.2.1. Use Case chi tiết và Bảng đặc tả Use Case

#### a) Sơ đồ phân rã Use Case chi tiết Phân hệ 2 (Mở lớp cố định, Tư vấn & Ghi danh)
Phân hệ 2 là phân hệ điều phối học vụ cốt lõi nhất của trung tâm, sử dụng quan hệ `<<include>>` cho các bước kiểm tra ràng buộc bắt buộc (kiểm tra 4 bước mở lớp, sinh lịch buổi học, kiểm tra 3 bước ghi danh, tra cứu SĐT) và quan hệ `<<extend>>` cho các luồng nghiệp vụ mở rộng theo điều kiện (gửi phiếu tư vấn từ lịch lớp, xác nhận chuyển khoản cấp tài khoản Email, chuyển/hủy lớp, cập nhật thôi học):

```mermaid
flowchart LR
    Guest(("Khách tìm hiểu"))
    Student(("Học viên"))
    Staff(("Nhân viên Giáo vụ"))
    Student -->|"<<generalization>>"| Guest

    subgraph PH2["Phân hệ 2: Mở lớp cố định, Tư vấn & Ghi danh"]
        UC21(["UC2.1. Mở lớp cố định & Vận hành trạng thái"])
        UC22(["UC2.2. Tra cứu lịch mở lớp & Gửi đăng ký tư vấn"])
        UC23(["UC2.3. Tiếp nhận, Tư vấn & Cấp tài khoản Email"])
        UC24(["UC2.4. Ghi danh xếp lớp, Đổi/Hủy & Thôi học"])

        INC_4B(["Kiểm tra 4 bước mở lớp"])
        INC_SINH(["Sinh Bài học & Lịch buổi học"])
        EXT_KG(["Khai giảng / Dời ngày / Hủy lớp"])
        EXT_DOI(["Đổi Phòng/GV & Đóng lớp"])

        INC_LOC(["Lọc lớp Đang tuyển sinh"])
        EXT_TV(["Gửi phiếu tư vấn"])

        INC_CHO(["Lọc phiếu Chờ liên lạc"])
        EXT_CK(["Xác nhận CK & Tạo TK Email"])

        INC_SDT(["Tra cứu SĐT (HVxxx/HVyyy)"])
        INC_3B(["Kiểm tra 3 bước ghi danh"])
        EXT_HUY(["Đổi / Hủy lớp trước khai giảng"])
        EXT_THOI(["Cập nhật Thôi học giữa khóa"])

        UC21 -.->|"<<include>>"| INC_4B
        UC21 -.->|"<<include>>"| INC_SINH
        EXT_KG -.->|"<<extend>>"| UC21
        EXT_DOI -.->|"<<extend>>"| UC21

        UC22 -.->|"<<include>>"| INC_LOC
        EXT_TV -.->|"<<extend>>"| UC22

        UC23 -.->|"<<include>>"| INC_CHO
        EXT_CK -.->|"<<extend>>"| UC23

        UC24 -.->|"<<include>>"| INC_SDT
        UC24 -.->|"<<include>>"| INC_3B
        EXT_HUY -.->|"<<extend>>"| UC24
        EXT_THOI -.->|"<<extend>>"| UC24
    end

    Guest --- UC22
    Staff --- UC21
    Staff --- UC23
    Staff --- UC24
```
*Hình 3.3: Sơ đồ Use Case chi tiết Phân hệ 2 (tương ứng tab `UseCase_ChiTiet_PhanHe2` trong `EngTechLearning.drawio`)*

#### b) Bảng đặc tả chi tiết các Use Case cốt lõi

##### Đặc tả 1: Use Case `UC2.1` – Mở lớp học cố định và kiểm tra xung đột 4 bước
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use Case** | Mở lớp học cố định và vận hành trạng thái lớp (`UC2.1`) |
| **Tác nhân (Actor)** | Nhân viên Giáo vụ |
| **Mục tiêu / Mô tả** | Khởi tạo lớp học mới gắn cố định `Phòng học – Ca học – Giảng viên`, tự động chặn mọi xung đột lịch/loại phòng/chuyên môn và sinh lịch bài học của lớp đã trừ ngày nghỉ Lễ. |
| **Điều kiện tiên quyết (Pre-conditions)** | Nhân viên Giáo vụ đã đăng nhập hợp lệ (`vaitro = 'GIAO_VU'`); các danh mục `GIAIDOAN_LOTRINH`, `PHONGHOC`, `CAHOC` và `GIANGVIEN` đã có dữ liệu hoạt động. |
| **Kết quả sau (Post-conditions)** | Thành công: Bản ghi mới được thêm vào `LOPHOC` (`trangthai = 'Đang tuyển sinh'`, `siso_hientai = 0`) và danh sách buổi học tương ứng được sinh tự động vào `BAIHOC_LOP`. Thất bại: CSDL không thay đổi, hiển thị nguyên nhân xung đột. |
| **Luồng sự kiện chính** | 1. Nhân viên Giáo vụ mở màn hình *Mở lớp học cố định* và nhập thông tin: Mã lớp, Tên lớp, Giai đoạn lộ trình, Phòng học, Ca học, Giảng viên, Ngày khai giảng và Sĩ số tối đa.<br>2. Nhân viên Giáo vụ nhấn xác nhận mở lớp.<br>3. Hệ thống thực thi `<<include>>` **Kiểm tra 4 bước mở lớp**: (1) Khóa Tin học bắt buộc dùng `PHONG_MAY`; (2) `siso_toida <= PHONGHOC.succhua`; (3) `GIANGVIEN.chuyenmon` khớp hệ đào tạo của khóa học; (4) Không trùng `maphong` hoặc `magv` trong cùng `macahoc` với các lớp đang mở trong khoảng ngày giao nhau.<br>4. Hệ thống đối chiếu danh sách ngày nghỉ Lễ dương lịch để tính `ngayketthuc` dự kiến.<br>5. Hệ thống lưu bản ghi `LOPHOC` và thực thi `<<include>>` sao chép đề cương từ `KHUNG_BAIHOC` sang `BAIHOC_LOP` trong cùng một Transaction MySQL, sau đó thông báo thành công. |
| **Luồng thay thế / Ngoại lệ** | - 3a. Khóa Tin học chọn nhầm `PHONG_LY_THUYET` $\rightarrow$ Hệ thống từ chối lưu và yêu cầu đổi sang Phòng Máy tính.<br>- 3b. Sĩ số tối đa vượt sức chứa phòng hoặc Giảng viên trái chuyên môn $\rightarrow$ Hệ thống báo lỗi chi tiết tại trường tương ứng.<br>- 3c. Trùng Phòng hoặc Giảng viên cùng Ca học $\rightarrow$ Hệ thống hiển thị mã lớp đang chiếm lịch để Giáo vụ đổi ca/phòng/ngày khai giảng. |

##### Đặc tả 2: Use Case `UC2.3` – Tiếp nhận tư vấn, xác nhận chuyển khoản và cấp tài khoản Học viên theo Email
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use Case** | Tiếp nhận phiếu tư vấn, xác nhận chuyển khoản và cấp tài khoản Học viên (`UC2.3`) |
| **Tác nhân (Actor)** | Nhân viên Giáo vụ (tiếp nhận phiếu từ Khách tìm hiểu ở `UC2.2`) |
| **Mục tiêu / Mô tả** | Xử lý hàng đợi phiếu `Chờ liên lạc`, lưu lịch sử tư vấn lộ trình và thực hiện chuyển đổi nguyên tử từ phiếu tư vấn sang hồ sơ Học viên + Tài khoản đăng nhập + Phiếu ghi danh khi khách đã đóng học phí. |
| **Điều kiện tiên quyết (Pre-conditions)** | Tồn tại phiếu trong bảng `DANGKY_TUVAN`; Nhân viên Giáo vụ đã đăng nhập vào hệ thống. |
| **Kết quả sau (Post-conditions)** | Thành công: Cập nhật đồng bộ 05 bảng (`NGUOIDUNG`, `HOCVIEN`, `GHIDANH`, `LOPHOC`, `DANGKY_TUVAN`) trong một giao dịch tuần tự. Thất bại: Toàn bộ 05 bảng giữ nguyên trạng thái ban đầu. |
| **Luồng sự kiện chính** | 1. Nhân viên Giáo vụ lọc danh sách phiếu `Chờ liên lạc`, liên hệ khách qua Zalo/SĐT để tư vấn lộ trình và học phí.<br>2. Nhân viên Giáo vụ nhập nội dung `ghichu_tuvan`, chọn kênh liên lạc và cập nhật trạng thái phiếu sang `Đã liên lạc`.<br>3. Khi khách hoàn tất chuyển khoản học phí, Giáo vụ tích xác nhận *Đã nhận chuyển khoản*, kiểm tra SĐT, nhập Email cá nhân của học viên và chọn lớp đích còn chỗ trống.<br>4. Hệ thống kiểm tra: phiếu chưa từng chuyển đổi (`mahv_chuyendoi IS NULL`), Email chưa trùng trong `HOCVIEN` (`UQ_HOCVIEN_EMAIL`) và lớp đích thỏa `siso_hientai < siso_toida`.<br>5. Hệ thống sinh tài khoản `NGUOIDUNG` (mật khẩu `123456` băm `SHA-256`, `vaitro = 'HOC_VIEN'`), tạo hồ sơ `HOCVIEN`, tạo phiếu `GHIDANH` (`Đang học`), cộng `siso_hientai + 1` ở `LOPHOC` và gán `mahv_chuyendoi` vào phiếu `DANGKY_TUVAN`. |
| **Luồng thay thế / Ngoại lệ** | - 2a. Bỏ trống `ghichu_tuvan` khi bấm xác nhận đã liên lạc $\rightarrow$ Hệ thống yêu cầu nhập kết quả tư vấn.<br>- 4a. Phiếu đã có `mahv_chuyendoi` $\rightarrow$ Chặn tạo trùng học viên lần hai.<br>- 4b. Trùng Email với học viên cũ $\rightarrow$ Từ chối tạo mới và hướng dẫn chuyển sang chức năng Ghi danh xếp lớp bằng mã `HVxxx` hiện có.<br>- 4c. Trùng SĐT nhưng khác Email (anh chị em dùng chung SĐT phụ huynh) $\rightarrow$ Cho phép tạo mã `HVyyy` mới kèm thông báo cảnh báo để Giáo vụ đối chiếu. |

##### Đặc tả 3: Use Case `UC2.4` – Ghi danh xếp lớp (3 bước kiểm tra), Đổi/Hủy lớp và Cập nhật Thôi học
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use Case** | Ghi danh xếp lớp, chuyển/hủy lớp và cập nhật thôi học (`UC2.4`) |
| **Tác nhân (Actor)** | Nhân viên Giáo vụ |
| **Mục tiêu / Mô tả** | Xếp học viên vào lớp học cố định đảm bảo không vượt sĩ số và không trùng ca học cá nhân; quản lý biến động chuyển lớp, hủy ghi danh trước khai giảng hoặc thôi học giữa khóa. |
| **Điều kiện tiên quyết (Pre-conditions)** | Nhân viên Giáo vụ đã đăng nhập; hồ sơ `HOCVIEN` và lớp `LOPHOC` đã tồn tại trên hệ thống. |
| **Kết quả sau (Post-conditions)** | Phiếu `GHIDANH` được ghi nhận/cập nhật trạng thái và cột `LOPHOC.siso_hientai` luôn khớp chính xác với tổng số bản ghi `GHIDANH` có trạng thái `Đang học` của lớp đó. |
| **Luồng sự kiện chính** | 1. Nhân viên Giáo vụ tra cứu học viên theo SĐT/Mã `HVxxx` và chọn lớp cần xếp.<br>2. Hệ thống thực thi `<<include>>` **Kiểm tra 3 bước ghi danh**: (1) Lớp đang mở và `siso_hientai < siso_toida`; (2) Học viên chưa có phiếu `Đang học` trong chính lớp đó; (3) Học viên không có lớp `Đang học` nào khác bị trùng `macahoc` trong khoảng thời gian giao nhau.<br>3. Giáo vụ nhấn xác nhận ghi danh.<br>4. Yêu cầu được đưa qua hàng đợi tuần tự `writeQueue` trên `server/`, thực thi `BEGIN TRANSACTION ... COMMIT` trên MySQL để thêm `GHIDANH`, đồng bộ lại `siso_hientai` và hiển thị mẫu Phiếu ghi danh để in. |
| **Luồng thay thế / Ngoại lệ** | - 2a. Lớp vừa đầy chỗ hoặc học viên bị trùng ca học $\rightarrow$ Chặn ghi danh và hiển thị rõ mã lớp gây xung đột.<br>- 4a (`<<extend>>` Hủy/Chuyển lớp trước khai giảng) $\rightarrow$ Đổi trạng thái phiếu cũ sang `Đã hủy`/`Đã chuyển lớp`, hoàn trả `-1` sĩ số cho lớp cũ.<br>- 4b (`<<extend>>` Thôi học giữa khóa) $\rightarrow$ Cập nhật phiếu sang `Thôi học`, giảm `siso_hientai` và tự động ẩn học viên khỏi danh sách điểm danh các buổi còn lại. |

##### Đặc tả 4: Use Case `UC3.2 & UC3.4` – Điểm danh buổi học, Nộp bài và Chấm nhận xét hai kỹ năng
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use Case** | Điểm danh chuyên cần theo buổi và Giao – Nộp – Chấm bài tập rèn luyện (`UC3.2` – `UC3.5`) |
| **Tác nhân (Actor)** | Giảng viên, Nhân viên Giáo vụ, Học viên |
| **Mục tiêu / Mô tả** | Kiểm soát chuyên cần theo mốc thời gian thực `UTC+7` (cảnh báo vắng $>20\%$) và khép kín chu trình đăng học liệu, giao bài, nộp bài trực tuyến và chấm điểm – nhận xét theo hai nhóm kỹ năng. |
| **Điều kiện tiên quyết (Pre-conditions)** | Lớp đang ở trạng thái `Đang học`; Giảng viên được phân công phụ trách lớp và Học viên có phiếu `GHIDANH` hợp lệ tại lớp đó. |
| **Kết quả sau (Post-conditions)** | Trạng thái chuyên cần buổi học, tệp học liệu (`TAILIEU_BAIHOC`), đề bài (`BAITAP`) và kết quả chấm bài (`BAINOP_HV`) được lưu bền vững vào CSDL. |
| **Luồng sự kiện chính** | 1. **Điểm danh:** Giảng viên/Giáo vụ mở thẻ lớp, chọn buổi có ngày học $\le$ ngày hiện tại (`UTC+7`); hệ thống ẩn học viên `Thôi học`, tích sẵn `Có mặt`, cho phép đánh dấu `Vắng`, lưu kết quả và bật cảnh báo đỏ nếu học viên vắng $> 20\%$ tổng số buổi.<br>2. **Giao bài:** Giảng viên chọn bài học lớp, tải tệp đề bài ($\le 25\text{MB}$), chọn nhóm kỹ năng và đặt hạn nộp `hannop > ngaygiao`.<br>3. **Nộp bài:** Học viên đăng nhập, nghe Audio `.mp3` / tải tài liệu và nộp tệp bài làm ($\le 10\text{MB}$); hệ thống đối chiếu giờ máy chủ `UTC+7` để gắn nhãn `Đúng hạn` hoặc `Trễ hạn`.<br>4. **Chấm bài:** Giảng viên tải bài làm, chấm điểm thang `0,0 – 10,0` kèm nhận xét chi tiết $\rightarrow$ Hệ thống chuyển trạng thái sang `Đã chấm`, khóa quyền nộp đè và tính lại Điểm trung bình hai nhóm kỹ năng. |
| **Luồng thay thế / Ngoại lệ** | - 1a. Chọn điểm danh buổi học có ngày lớn hơn ngày hiện tại (`UTC+7`) $\rightarrow$ Hệ thống khóa thao tác điểm danh.<br>- 3a. Tệp tải lên sai định dạng (`.exe`, `.sh`, `.js`...) hoặc vượt dung lượng cho phép $\rightarrow$ Backend `/api/upload` từ chối ngay lập tức.<br>- 3b. Học viên nộp lại bài khi chưa quá hạn và giảng viên chưa chấm $\rightarrow$ Cho phép nộp đè bản mới nhất; nếu đã chấm điểm $\rightarrow$ Khóa nút nộp đè. |

##### Đặc tả 5: Use Case `UC5.1` – Đăng nhập xác thực SHA-256 và Phân luồng theo vai trò (RBAC)
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use Case** | Đăng nhập xác thực tập trung và phân luồng giao diện RBAC (`UC5.1`) |
| **Tác nhân (Actor)** | Học viên, Giảng viên, Nhân viên Giáo vụ, Quản trị viên |
| **Mục tiêu / Mô tả** | Xác thực an toàn thông qua một cổng đăng nhập duy nhất hỗ trợ cả Email cá nhân lẫn Mã định danh (`NVxxx`, `GVxxx`, `HVxxx`) và điều hướng đúng không gian làm việc. |
| **Điều kiện tiên quyết (Pre-conditions)** | Người dùng đã được cấp tài khoản trong bảng `NGUOIDUNG`. |
| **Kết quả sau (Post-conditions)** | Khởi tạo phiên đăng nhập hợp lệ theo đúng `vaitro` và tải dữ liệu tương ứng phạm vi quyền hạn. |
| **Luồng sự kiện chính** | 1. Người dùng nhập Email cá nhân (hoặc tên đăng nhập / mã hồ sơ) và mật khẩu tại màn hình Đăng nhập.<br>2. Tầng `client/` gửi yêu cầu `POST /api/auth/login` xuống `server/`.<br>3. Tầng `server/` tra cứu tài khoản trong `NGUOIDUNG` (hoặc ánh xạ từ Email/mã hồ sơ trong `HOCVIEN`, `GIANGVIEN`, `NHANVIEN_GIAOVU`), kiểm tra `trangthai = 'Hoạt động'` và băm mật khẩu nhập vào bằng `SHA-256` để so khớp với `matkhau_hash`.<br>4. Nếu `vaitro = 'HOC_VIEN'`, `server/` kiểm tra thêm học viên phải có ít nhất 01 phiếu `GHIDANH` khác `Đã hủy`.<br>5. Hệ thống trả về thông tin phiên và điều hướng tự động vào đúng giao diện của vai trò tương ứng; nếu mật khẩu vẫn là mặc định `123456` thì hiển thị cảnh báo nhắc đổi mật khẩu ngay đầu màn hình. |
| **Luồng thay thế / Ngoại lệ** | - 3a. Tài khoản không tồn tại hoặc sai mật khẩu $\rightarrow$ Trả về thông báo lỗi xác thực, không tiết lộ chi tiết nhạy cảm.<br>- 3b. Tài khoản có `trangthai = 'Đã khóa'` (Soft Delete) $\rightarrow$ Chặn đăng nhập và thông báo liên hệ Quản trị viên.<br>- 4a. Tài khoản Học viên chưa được xếp vào lớp học nào $\rightarrow$ Từ chối cho vào cổng học tập và hướng dẫn liên hệ Giáo vụ. |

---

### 3.2.2. Sơ đồ hoạt động – Activity Diagram (Swimlane)

Sơ đồ hoạt động chia **03 làn bơi (Swimlane)** gồm *Giảng viên / Giáo vụ*, *Hệ thống Server & MySQL* và *Học viên* (Hình 3.4 – khớp với tab `Activity_DiemDanh_BaiTap` trong `EngTechLearning.drawio`) mô tả luồng phối hợp khép kín từ điểm danh buổi học đến giao, nộp và chấm bài tập rèn luyện:

```mermaid
flowchart TD
    subgraph L1["Làn 1: Giảng viên / Nhân viên Giáo vụ"]
        A1(["Bắt đầu"]) --> A2["Mở thẻ Lớp học phụ trách & bấm Điểm Danh"]
        A5["Đánh dấu học viên Vắng (nếu có) & bấm Lưu"]
        A7["Đăng học liệu & Giao bài tập (<= 25MB)"]
        A12["Chấm điểm (0-10) & Ghi nhận xét sửa lỗi"]
    end

    subgraph L2["Làn 2: Hệ thống Server & MySQL"]
        A3{"Ngày buổi học <= UTC+7?"}
        A4["Ẩn HV Thôi học & tích sẵn Có mặt"]
        A3_ERR["Khóa điểm danh buổi tương lai"] --> Z_ERR(["Kết thúc"])
        A6["Lưu chuyên cần & Cảnh báo nếu HV vắng > 20%"]
        A10{"Nộp trước hạn & Chưa chấm?"}
        A11A["Lưu bài nộp Đúng hạn (Cho phép nộp đè)"]
        A11B["Lưu bài nộp & Gắn nhãn Trễ hạn"]
        A13["Cập nhật BAINOP_HV, Khóa nộp đè & Tính ĐTB 2 kỹ năng"]
    end

    subgraph L3["Làn 3: Học viên"]
        A8["Đăng nhập bằng Email cá nhân"]
        A9["Nghe Audio MP3, Tải tài liệu & Nộp bài làm (<= 10MB)"]
        A14["Xem điểm, lời nhận xét của GV & Tiến độ cá nhân"] --> Z_END(["Kết thúc"])
    end

    A2 --> A3
    A3 -- "Hợp lệ" --> A4 --> A5 --> A6 --> A7 --> A8 --> A9 --> A10
    A3 -- "Chưa tới ngày" --> A3_ERR
    A10 -- "Đúng hạn" --> A11A --> A12
    A10 -- "Sau hạn" --> A11B --> A12
    A12 --> A13 --> A14
```
*Hình 3.4: Sơ đồ hoạt động (Activity Swimlane) quy trình Điểm danh và Giao – Nộp – Chấm bài tập*

---

### 3.2.3. Sơ đồ tuần tự – Sequence Diagram

Em thiết kế **02 sơ đồ tuần tự** tuân thủ chặt chẽ kiến trúc 4 thành phần (*Actor $\rightarrow$ Boundary `client/` $\rightarrow$ Controller `server/` $\rightarrow$ Entity/Database `MySQL`*), tương ứng với tab `Sequence_DangNhap_GhiDanh` trong tệp `EngTechLearning.drawio`:

#### a) Sơ đồ tuần tự 1: Đăng nhập xác thực `SHA-256` và phân luồng RBAC
```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant UI as Boundary: client/ LoginPage
    participant API as Controller: server/ /api/auth/login
    participant DB as Database: MySQL (NGUOIDUNG, GHIDANH)

    U->>UI: Nhập Email / Mã định danh & Mật khẩu
    UI->>API: POST /api/auth/login { tendangnhap, matkhau }
    API->>DB: SELECT tài khoản theo tendangnhap / Email hồ sơ
    DB-->>API: Bản ghi NGUOIDUNG (matkhau_hash, vaitro, trangthai)
    API->>API: Băm SHA-256(matkhau) & so khớp matkhau_hash
    alt Sai mật khẩu hoặc trangthai = 'Đã khóa'
        API-->>UI: { success: false, message: "Lỗi xác thực / Đã khóa" }
        UI-->>U: Hiển thị thông báo từ chối đăng nhập
    else Vai trò HOC_VIEN chưa có phiếu GHIDANH hợp lệ
        API->>DB: SELECT * FROM GHIDANH WHERE mahv = ? AND trangthai <> 'Đã hủy'
        DB-->>API: 0 bản ghi hợp lệ
        API-->>UI: { success: false, message: "Chưa được xếp lớp" }
        UI-->>U: Thông báo liên hệ Giáo vụ để xếp lớp
    else Xác thực hợp lệ
        API-->>UI: { success: true, user, db }
        UI->>UI: Khởi tạo Session & điều hướng theo vaitro (RBAC)
        UI-->>U: Mở đúng không gian làm việc của vai trò
    end
```
*Hình 3.5: Sơ đồ tuần tự chức năng Đăng nhập xác thực SHA-256 và phân luồng RBAC*

#### b) Sơ đồ tuần tự 2: Ghi danh xếp lớp tuần tự qua `writeQueue` và Transaction MySQL
```mermaid
sequenceDiagram
    autonumber
    actor Staff as Nhân viên Giáo vụ
    participant UI as Boundary: client/ EnrollmentPage
    participant API as Controller: server/ /api/db (writeQueue)
    participant DB as Database: MySQL (LOPHOC, GHIDANH)

    Staff->>UI: Chọn Học viên (HVxxx) & Lớp học rồi nhấn Xác nhận
    UI->>UI: Kiểm tra nhanh 3 bước ghi danh (Chỗ trống, Trùng lớp, Trùng ca)
    UI->>API: POST /api/db (Payload cập nhật GHIDANH + LOPHOC)
    API->>API: Đưa yêu cầu vào hàng đợi tuần tự writeQueue
    API->>DB: BEGIN TRANSACTION
    API->>DB: INSERT bản ghi GHIDANH & đối chiếu CK_LOPHOC_SISO
    API->>DB: UPDATE LOPHOC SET siso_hientai = COUNT(GHIDANH 'Đang học')
    API->>DB: COMMIT
    DB-->>API: Xác nhận giao dịch ACID thành công
    API-->>UI: { ok: true, syncedToMySql: true }
    UI-->>Staff: Cập nhật sĩ số tức thời & Xuất Phiếu ghi danh in tại quầy
```
*Hình 3.6: Sơ đồ tuần tự chức năng Ghi danh xếp lớp đồng bộ tuần tự với MySQL*

---

## 3.3. Hệ thống màn hình

Hệ thống giao diện của **EngTech Learning** được thiết kế đồng bộ theo bảng màu nhận diện thương hiệu giáo dục trang nhã (`#8D8741` xanh ô-liu chủ đạo, `#659DBD` xanh dương học thuật, `#DAAD86` & `#BC986A` cam đất điểm nhấn trên nền kem sáng `#FDF8E6`), chia rõ thành hai nhóm màn hình dành cho khách hàng/người học và nhân sự nội bộ.

### 3.3.1. Hệ thống màn hình người dùng / khách hàng (Khách tìm hiểu & Học viên)

1. **Màn hình Trang chủ công khai & Đăng ký tư vấn (`PublicPortalPage`):**
   * *Bố cục:* Thanh điều hướng cố định phía trên (Logo *EngTech Learning*, các mục *Khóa học*, *Lộ trình*, *Lịch khai giảng*, *Giảng viên*, *Tra cứu tư vấn*, nút *Đăng nhập*); khu vực Hero Banner hai cột gồm thông điệp giới thiệu bên trái và biểu mẫu **Đăng ký tư vấn miễn phí** nổi bật bên phải; bên dưới là lưới thẻ 02 khóa học chuẩn (*TOEIC 2 kỹ năng 450+/650+* và *Tin học Văn phòng*), bảng lịch các lớp đang ở trạng thái *Đang tuyển sinh* kèm số chỗ trống thực tế và khu vực tra cứu trạng thái phiếu tư vấn.
   * *Chức năng chính:* Giúp Khách tìm hiểu xem học phí niêm yết, tải đề cương mẫu `.pdf`, bấm chọn nhanh *"Đăng ký tư vấn lớp này"* để tự điền khóa học vào biểu mẫu, gửi phiếu tư vấn (kiểm tra ít nhất 01 kênh liên hệ) và tự tra cứu phản hồi của trung tâm.

2. **Màn hình Cổng Đăng nhập tập trung (`LoginPage`):**
   * *Bố cục:* Thiết kế tối giản một cổng xác thực duy nhất gồm ô nhập *Email cá nhân / Tên đăng nhập*, ô *Mật khẩu* có nút ẩn/hiện ký tự, thông báo lỗi trực quan và nút quay về Trang chủ công khai (không có nút tự đăng ký tài khoản tự do nhằm tuân thủ quy trình cấp tài khoản sau khi đóng học phí).
   * *Chức năng chính:* Gửi yêu cầu xác thực `SHA-256` về `/api/auth/login` và tự động chuyển người dùng vào đúng 1 trong 4 không gian làm việc theo `vaitro`.

3. **Màn hình Không gian học tập trực tuyến của Học viên (`StudentPortalPage`):**
   * *Bố cục:* Thanh đầu trang hiển thị tên học viên, hộp chọn chuyển đổi lớp đang theo học (dành cho học viên học song song cả TOEIC và Tin học), nút mở *Thẻ học viên / QR* và thanh cảnh báo nhắc đổi mật khẩu nếu vẫn đang dùng mật khẩu khởi tạo `123456`. Nội dung chính chia thành các tab: *Tổng quan tiến độ* (thẻ thông tin lớp, tỷ lệ chuyên cần, biểu đồ tròn tiến độ lộ trình, Điểm trung bình 2 kỹ năng), *Lộ trình học chi tiết* (cây Timeline dọc các buổi học bên trái kết hợp trình phát **Audio `.mp3` trực tiếp**, danh sách tệp tài liệu tải về và khung **Nộp bài tập trực tuyến** bên phải) và *Thông tin cá nhân & Đổi mật khẩu*.
   * *Chức năng chính:* Giúp học viên theo dõi lịch phòng học cố định, nghe file luyện nghe TOEIC ngay trên web, tải bài thực hành Excel/Word, nộp hoặc nộp đè bài làm trước khi giảng viên chấm và xem chi tiết lời sửa bài của giảng viên.

### 3.3.2. Hệ thống màn hình quản trị viên / nhân viên (Giáo vụ, Giảng viên & Quản trị viên)

1. **Màn hình Không gian điều phối Học vụ của Nhân viên Giáo vụ (`ConsultationPage`, `OpenClassPage`, `EnrollmentPage`, `CatalogPage`, `ReportsPage`):**
   * *Bố cục:* Thanh menu điều hướng nghiệp vụ bên trái chia rõ các phân mục: *Tiếp nhận & Tư vấn*, *Danh mục Đào tạo*, *Mở lớp cố định*, *Ghi danh & Xếp lớp*, *Thống kê Đào tạo*; bên phải là vùng làm việc dạng bảng dữ liệu kết hợp thẻ kiểm tra điều kiện trực quan.
   * *Chức năng chính:*
     * *Màn hình Tư vấn:* Lọc phiếu `Chờ liên lạc`, lưu ghi chú tư vấn Zalo/SĐT, tích xác nhận chuyển khoản học phí để tạo tài khoản Email và xếp lớp chỉ bằng 1 thao tác.
     * *Màn hình Mở lớp cố định:* Hiển thị bảng kiểm tra trực tiếp **04 điều kiện mở lớp** (báo xanh/đỏ tức thời cho Loại phòng máy, Sức chứa, Chuyên môn giảng viên, Trùng lịch Phòng/GV) và tự động tính ngày kết thúc trừ ngày Lễ.
     * *Màn hình Ghi danh xếp lớp:* Hỗ trợ tìm học viên theo SĐT (xử lý trường hợp anh chị em dùng chung SĐT), hiển thị hộp kiểm tra **03 điều kiện ghi danh**, cập nhật chuyển/hủy lớp, thôi học và xuất cửa sổ **In Phiếu Ghi Danh** chuẩn biểu mẫu trung tâm.
     * *Màn hình Thống kê:* Trực quan hóa dữ liệu bằng **03 Biểu đồ Tròn SVG**, bảng tỷ lệ lấp đầy sĩ số lớp và **Ma trận đối chiếu Phòng học $\times$ Ca học** (Trống / Đang bận).

2. **Màn hình Không gian giảng dạy của Giảng viên (`TeacherPortalPage`):**
   * *Bố cục:* Kế thừa phong cách trực quan của CyberSoft LMS với thẻ thông tin tổng quan lớp phụ trách ở trên cùng (hiển thị sĩ số thực học `siso_hientai / siso_toida`, ngày khai giảng – kết thúc, lộ trình, thời khóa biểu), cụm 02 nút hành động nổi bật **Điểm Danh** (xanh lá) và **Danh sách điểm danh** (xanh dương); phía dưới là hệ thống các thanh chuyên đề dạng **Accordion** xổ xuống danh sách buổi học, nút tải lên học liệu bổ trợ ($\le 25\text{MB}$), tạo bài tập và bảng chấm điểm – nhận xét từng bài nộp của học viên.
   * *Chức năng chính:* Giúp giảng viên điểm danh lớp 25–30 học viên trong vòng dưới 60 giây (tích sẵn *Có mặt*, khóa buổi tương lai `UTC+7`, tự cảnh báo đỏ học viên vắng $>20\%$), đăng tài liệu riêng cho lớp và chấm điểm thang `0,0 – 10,0` khóa nộp đè.

3. **Màn hình Quản trị hệ thống và Cơ sở dữ liệu của Quản trị viên (`AdminDatabasePage`):**
   * *Bố cục:* Gồm hai phân khu chính: (1) *Quản lý Tài khoản & Phân quyền 04 Vai trò* (bảng danh sách tài khoản kèm bộ lọc theo chức vụ, trạng thái, nút tạo tài khoản nhân sự, nút **Khóa / Mở khóa mềm** và nút *Reset mật khẩu 123456*); (2) * Trung tâm Giám sát & Đồng bộ 16 Bảng MySQL* (hiển thị trạng thái kết nối trực tiếp tới `127.0.0.1:3306 / engtech_learning`, số lượng bản ghi thực tế của từng bảng trong 16 bảng chuẩn 3NF, nút đồng bộ 1 chạm và xuất tệp SQL Dump).
   * *Chức năng chính:* Đảm bảo kiểm soát tập trung toàn bộ quyền truy cập nội bộ theo cơ chế xóa mềm bảo toàn lịch sử và giám sát tính toàn vẹn dữ liệu giữa ứng dụng Web với hệ quản trị CSDL MySQL.

