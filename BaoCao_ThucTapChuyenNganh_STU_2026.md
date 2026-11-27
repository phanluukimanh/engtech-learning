# TRƯỜNG ĐẠI HỌC CÔNG NGHỆ SÀI GÒN
## KHOA CÔNG NGHỆ THÔNG TIN

---

# ĐỒ ÁN THỰC TẬP CHUYÊN NGÀNH

### ĐỀ TÀI:
# XÂY DỰNG HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP CHO TRUNG TÂM NGOẠI NGỮ VÀ TIN HỌC VĂN PHÒNG

* **Giảng viên hướng dẫn:** Cô Nguyễn Thị Thanh Xuân
* **Sinh viên thực hiện:** Phan Lưu Kim Anh

**TP. HỒ CHÍ MINH – NĂM 2026**

---

## LỜI CẢM ƠN

Trong suốt quá trình nghiên cứu, phân tích, thiết kế và triển khai thực hiện Đồ án Thực tập Chuyên ngành với đề tài *"Xây dựng hệ thống quản lý đào tạo và hỗ trợ học tập cho trung tâm ngoại ngữ và tin học văn phòng"*, em đã nhận được sự quan tâm, giảng dạy và chỉ dẫn tận tình từ quý Thầy Cô Khoa Công nghệ Thông tin – Trường Đại học Công nghệ Sài Gòn (STU).

Trước hết, em xin bày tỏ lòng biết ơn sâu sắc đến **Cô Nguyễn Thị Thanh Xuân** – Giảng viên hướng dẫn đã trực tiếp định hướng chuyên môn, rà soát chặt chẽ từng quy tắc nghiệp vụ, cấu trúc mô hình hóa hệ thống và góp ý chi tiết để em hoàn thiện đề tài đúng chuẩn mực khoa học và sát với thực tiễn vận hành tại trung tâm đào tạo.

Em cũng xin chân thành cảm ơn quý Thầy Cô trong Khoa Công nghệ Thông tin đã truyền đạt những kiến thức nền tảng và chuyên sâu về Phân tích thiết kế hệ thống thông tin, Hệ quản trị cơ sở dữ liệu, Công nghệ phần mềm và Phát triển ứng dụng Web trong suốt khóa học.

Dù em đã nỗ lực hoàn thiện đầy đủ các phân hệ theo mục tiêu đề ra, song do thời gian và kinh nghiệm thực tế còn hạn chế nên đồ án khó tránh khỏi những thiếu sót nhất định. Em rất mong nhận được những ý kiến đóng góp quý báu từ quý Thầy Cô để tiếp tục hoàn thiện hệ thống tốt hơn.

Em xin trân trọng cảm ơn!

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
