# CHƯƠNG 2. PHÂN TÍCH YÊU CẦU

## 2.1. Các tác nhân và vai trò (Actors)
Loại trừ các đối tượng liên quan bên ngoài không tương tác trực tiếp với phần mềm (Ban Quản lý và Đơn vị khảo thí MOS độc lập), hệ thống xác định chính xác **03 tác nhân (`Actors`)** tương tác trực tiếp như tại **Bảng 2-1**:

| Actor | Vai trò | Nhu cầu / Tương tác chính |
| :--- | :--- | :--- |
| **Học viên** | Người theo học các lớp Tin học Văn phòng chuẩn MOS | Đăng nhập bằng mã `HVxxx` hoặc Email cá nhân; xem lịch trình buổi học, nghe hướng dẫn thuật ngữ (`.mp3`) và tải tập tin thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`); nộp bài tập thực hành trực tuyến; theo dõi chuyên cần và điểm rèn luyện cá nhân. |
| **Giảng viên** | Người trực tiếp giảng dạy, điểm danh và đánh giá bài tập | Đăng nhập bằng mã `GVxxx`; xem danh sách lớp MOS phụ trách; cập nhật nội dung buổi học và đăng tải tập tin thực hành mẫu; điểm danh chuyên cần từng buổi; giao bài tập thực hành, chấm điểm thang `10` và ghi nhận xét sửa bài theo từng Task. |
| **Quản trị viên** | Người quản trị danh mục môn học, lớp học và phân quyền hệ thống | Đăng nhập bằng mã `NVxxx` (`admin`); quản lý danh mục 03 môn học MOS và bài học khung; quản lý hồ sơ giảng viên, học viên; tạo lớp học, gán giảng viên và xếp học viên vào lớp; cấp phát, khóa mềm tài khoản và xem thống kê toàn hệ thống. |

*Bảng 2-1: Các tác nhân và vai trò (Actors)*

---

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
* **FR1.1. Quản lý Môn học MOS và Bài học khung:** Đối tượng sử dụng là Quản trị viên thực hiện nhiệm vụ thiết lập danh mục chuẩn cho 03 môn Tin học Văn phòng chuẩn MOS (*MOS Word*, *MOS Excel*, *MOS PowerPoint*) cùng cây bài học khung của từng môn. Đầu vào gồm mã môn học, tên môn học, phiên bản Office áp dụng (`Office 2019/365`), số buổi chuẩn, trạng thái hoạt động cùng danh sách bài học khung chuẩn (5 bài chuyên đề/môn kèm tệp học liệu gốc). Cách thực hiện là hệ thống kiểm tra tính duy nhất của mã và tên môn học, sắp xếp tuần tự thứ tự các buổi học khung và chặn xóa cứng (chỉ cho chuyển sang trạng thái *Ngưng áp dụng*) nếu môn học hoặc bài học khung đã được dùng để mở lớp. Đầu ra là bộ danh mục 03 môn học MOS và 15 bài học khung chuẩn hóa lưu trữ tập trung làm khuôn mẫu sinh lịch buổi học cho các lớp mở mới.
* **FR1.2. Quản lý Lớp học MOS và Xếp Học viên vào lớp:** Đối tượng sử dụng là Quản trị viên thực hiện nhiệm vụ quản lý hồ sơ giảng viên – học viên, khởi tạo lớp học theo từng môn MOS và thêm học viên vào danh sách lớp chính thức. Đầu vào gồm thông tin hồ sơ giảng viên/học viên, mã lớp, tên lớp, môn học MOS, giảng viên phụ trách, lịch học, ngày khai giảng – kết thúc, sĩ số tối đa và thao tác thêm hoặc rút học viên khỏi lớp. Cách thực hiện là hệ thống kiểm tra sĩ số lớp còn chỗ trống (`siso_hientai < siso_toida`), chặn thêm trùng một học viên hai lần vào cùng một lớp, tự động sao chép danh sách bài học khung sang bảng Bài học của lớp (`Buổi 1..N`) khi tạo lớp mới và đồng bộ tức thời sĩ số hiện tại của lớp (`+1` khi thêm vào lớp, `-1` khi hủy/nghỉ học). Đầu ra là hồ sơ lớp học MOS hoàn chỉnh cùng danh sách học viên đang học và tài khoản tương ứng sẵn sàng tham gia học tập.
* **FR1.3. Đăng nhập, Đổi mật khẩu và Phân quyền tài khoản:** Đối tượng sử dụng gồm toàn bộ 03 vai trò (`Học viên`, `Giảng viên`, `Quản trị viên`) thực hiện nhiệm vụ xác thực đăng nhập, đổi mật khẩu cá nhân; riêng Quản trị viên thực hiện cấp phát, khóa mềm và đặt lại mật khẩu cho các tài khoản trên hệ thống. Đầu vào gồm mã định danh tự sinh (`NVxxx`, `GVxxx`, `HVxxx`) hoặc địa chỉ Email cá nhân, mật khẩu hiện tại, mật khẩu mới và thông tin phân quyền/trạng thái tài khoản. Cách thực hiện là hệ thống băm mật khẩu một chiều theo chuẩn `SHA-256` để đối chiếu xác thực, kiểm tra trạng thái tài khoản đang *Hoạt động*, hiển thị nhắc đổi mật khẩu khởi tạo ở lần đăng nhập đầu tiên, điều hướng tự động vào đúng giao diện của vai trò (`RBAC`) và áp dụng khóa mềm (`Đã khóa`) thay vì xóa cứng tài khoản. Đầu ra là phiên làm việc bảo mật theo đúng phạm vi quyền hạn của từng người dùng và bảng tài khoản toàn hệ thống được kiểm soát an toàn.

#### Nhóm 2: Quản lý giảng dạy, điểm danh và học liệu thực hành
* **FR2.1. Quản lý Buổi học và Đăng tải Học liệu thực hành:** Đối tượng sử dụng là Giảng viên thực hiện nhiệm vụ cập nhật nội dung giảng dạy và đăng tải bộ tập tin thực hành mẫu theo từng buổi học chuyên đề của lớp mình phụ trách. Đầu vào gồm mã lớp phụ trách, mã buổi học trong bảng Bài học của lớp (`Buổi 1..N`), tóm tắt nội dung dặn dò và các tệp học liệu định dạng `.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`. Cách thực hiện là hệ thống lọc đúng danh sách lớp được phân công cho giảng viên, kiểm tra định dạng tệp hợp lệ và dung lượng không vượt quá `25MB`, sau đó lưu trữ tệp an toàn vào không gian bài học riêng của lớp mà không làm thay đổi bài học khung gốc. Đầu ra là nội dung chi tiết từng buổi học kèm kho tập tin thực hành mẫu và hướng dẫn thuật ngữ MOS hiển thị tức thời cho học viên trong lớp.
* **FR2.2. Ghi nhận Điểm danh chuyên cần theo buổi học:** Đối tượng sử dụng là Giảng viên thực hiện nhiệm vụ điểm danh học viên tham gia từng buổi học thực tế của lớp và theo dõi mức độ chuyên cần xuyên suốt khóa học. Đầu vào gồm mã lớp đang học, buổi học được chọn, trạng thái điểm danh của từng học viên (`Có mặt` hoặc `Vắng`) và ghi chú buổi học. Cách thực hiện là hệ thống đối chiếu ngày buổi học nhỏ hơn hoặc bằng ngày hiện tại theo giờ chuẩn máy chủ (`UTC+7`) để khóa điểm danh các buổi tương lai, mặc định tích sẵn *Có mặt* cho toàn bộ học viên đang học giúp giảng viên thao tác nhanh dưới 60 giây và tự động bật cảnh báo nếu học viên vắng quá `20%` tổng số buổi của khóa. Đầu ra là kết quả điểm danh từng buổi học, tỷ lệ phần trăm chuyên cần của từng học viên và danh sách cảnh báo học viên nghỉ nhiều cần đôn đốc.
* **FR2.3. Xem lịch buổi học, Nghe hướng dẫn và Tải học liệu:** Đối tượng sử dụng là Học viên thực hiện nhiệm vụ theo dõi lộ trình các buổi học chuyên đề của lớp mình tham gia, nghe âm thanh giải thích thuật ngữ Office và tải tập tin thực hành gốc về máy tính. Đầu vào là thao tác chọn lớp học MOS đã được ghi danh và chọn buổi học cụ thể từ `Buổi 1` đến `Buổi N` trên cây lộ trình. Cách thực hiện là hệ thống kiểm tra quyền ghi danh hợp lệ của học viên tại lớp đó, hiển thị tuần tự nội dung từng buổi học, phát trực tiếp tệp âm thanh `.mp3` ngay trên trình duyệt và cung cấp đường dẫn tải về an toàn cho các tệp `.docx`, `.xlsx`, `.pptx`, `.pdf`. Đầu ra là màn hình lộ trình học tập trực quan cùng các tập tin thực hành gốc tải về máy để học viên thực hành trên bộ phần mềm Microsoft Office.

#### Nhóm 3: Giao, nộp, chấm bài tập thực hành MOS và thống kê kết quả
* **FR3.1. Giao Bài tập thực hành MOS theo bài học:** Đối tượng sử dụng là Giảng viên thực hiện nhiệm vụ khởi tạo và công bố đề bài tập thực hành gắn với từng buổi học chuyên đề của lớp sau giờ học. Đầu vào gồm mã lớp đang học, mã bài học tương ứng, tiêu đề bài tập, nhóm kỹ năng đánh giá (*Lý thuyết MOS* hoặc *Thực hành Office*), mô tả các Task yêu cầu, tệp đề bài đính kèm ($\le 25\text{MB}$) và thời hạn chót nộp bài (`hannop`). Cách thực hiện là hệ thống kiểm tra thời hạn nộp phải lớn hơn thời điểm giao bài (`UTC+7`), kiểm tra định dạng tệp hợp lệ, công bố bài tập tới toàn bộ học viên đang học trong lớp và chặn xóa cứng bài tập nếu đã có học viên nộp bài làm. Đầu ra là đề bài tập thực hành MOS kèm tệp dữ liệu gốc và hạn nộp rõ ràng hiển thị trên không gian học tập của lớp.
* **FR3.2. Nộp Bài tập thực hành trực tuyến:** Đối tượng sử dụng là Học viên thực hiện nhiệm vụ tải tệp kết quả bài làm đã hoàn thành trên Word, Excel, PowerPoint lên cổng Web của lớp để giảng viên chấm sửa. Đầu vào gồm mã bài tập cần nộp thuộc lớp đang học, tệp bài làm tải lên từ máy tính (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.zip`, dung lượng $\le 10\text{MB}$) và ghi chú kèm theo của học viên. Cách thực hiện là hệ thống xác thực định dạng và dung lượng tệp, đối chiếu thời điểm nộp thực tế (`UTC+7`) với hạn nộp để tự động gắn nhãn `Đúng hạn` hoặc `Trễ hạn`, cho phép học viên nộp tệp mới thay thế (nộp đè) khi chưa quá hạn và giảng viên chưa chấm điểm, đồng thời khóa nộp đè ngay khi bài nộp đã có điểm. Đầu ra là bản ghi bài nộp trực tuyến lưu trữ tập trung kèm dấu thời gian và trạng thái hạn nộp chính xác chờ giảng viên đánh giá.
* **FR3.3. Chấm điểm, Nhận xét sửa bài và Thống kê kết quả:** Đối tượng sử dụng gồm Giảng viên (chấm bài và xem thống kê lớp), Quản trị viên (xem thống kê toàn hệ thống) và Học viên (xem điểm nhận xét cá nhân) thực hiện nhiệm vụ đánh giá kết quả bài thực hành và tổng hợp tiến độ học tập. Đầu vào gồm bài nộp được chọn, điểm số thang `0,0 – 10,0`, nội dung nhận xét sửa lỗi từng Task của giảng viên và bộ lọc lớp học cần thống kê. Cách thực hiện là hệ thống lưu điểm chấm cùng lời phê, chuyển trạng thái bài nộp sang `Đã chấm` (khóa nộp đè), tự động tính Điểm trung bình rèn luyện theo hai nhóm kỹ năng (*Lý thuyết MOS* / *Thực hành Office*) cũng như tỷ lệ hoàn thành bài tập và tỷ lệ chuyên cần của cả lớp. Đầu ra là bảng điểm chi tiết kèm lời sửa bài cho từng học viên và bảng báo cáo thống kê sĩ số, chuyên cần, kết quả rèn luyện trực quan theo từng lớp MOS.

---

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

* **Nhóm 1 – Môi trường vận hành và tính tương thích:** Vận hành trực tiếp trên các trình duyệt Web phổ biến (Chrome, Edge, Safari, Firefox), hỗ trợ phát âm thanh `.mp3` trực tiếp không cần cài đặt plugin; giao diện tương thích tốt trên máy tính phòng thực hành (`1366×768px` trở lên) và điện thoại di động; mọi mốc kiểm tra mở điểm danh và hạn nộp bài đều lấy theo giờ chuẩn máy chủ Việt Nam (`UTC+7`).
* **Nhóm 2 – Hiệu năng và dung lượng lưu trữ:** Thao tác chuyển buổi học, lưu điểm danh và chấm điểm phản hồi tối đa `2 giây`; thao tác tải tệp thực hành và xuất thống kê dưới `5 giây`; giới hạn dung lượng tệp học liệu/đề bài của Giảng viên tối đa `25MB/tệp` và tệp bài làm của Học viên tối đa `10MB/tệp`.
* **Nhóm 3 – Bảo mật, xác thực và quyền riêng tư:** Mật khẩu băm một chiều chuẩn `SHA-256`; kiểm soát phân quyền chặt chẽ theo 03 vai trò (`QUAN_TRI`, `GIANG_VIEN`, `HOC_VIEN`); Học viên chỉ xem được lớp mình tham gia và không xem được thông tin cá nhân, bài nộp hay điểm số của học viên khác; chỉ chấp nhận tải lên các định dạng an toàn (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`, `.zip`) và khóa quyền thực thi mã trên thư mục lưu trữ tệp.
* **Nhóm 4 – Độ tin cậy và toàn vẹn dữ liệu:** Mọi thao tác ghi dữ liệu xuống MySQL được tuần tự hóa qua hàng đợi giao dịch (`writeQueue` + `Transaction`) để đảm bảo `siso_hientai` luôn khớp tuyệt đối với danh sách học viên đang học; áp dụng cơ chế **Khóa mềm (Soft Delete)** cho môn học, lớp học và tài khoản đã phát sinh dữ liệu lịch sử.
* **Nhóm 5 – Giao diện và trải nghiệm người dùng (UI/UX):** Giao diện 100% tiếng Việt rõ ràng, bố cục lộ trình buổi học dạng Timeline trực quan; biểu mẫu điểm danh tích sẵn *Có mặt* giúp giảng viên hoàn tất điểm danh lớp 25–30 học viên trong vòng dưới `60 giây`; thông báo lỗi hiển thị tường minh nguyên nhân vi phạm.

---

## 2.4. Quy tắc nghiệp vụ – Business Rules
Toàn bộ hoạt động xử lý của hệ thống được chi phối bởi **06 quy tắc nghiệp vụ cốt lõi (`BR01` $\rightarrow$ `BR06`)** chuẩn hóa tại **Bảng 2-4**:

| Mã | Quy tắc nghiệp vụ (Business Rule) |
| :-: | :--- |
| **BR01** | Hệ thống quản lý chuẩn **03 môn học Tin học Văn phòng chuẩn MOS** (`MOS Word`, `MOS Excel`, `MOS PowerPoint`), mỗi môn có bộ bài học khung chuẩn theo buổi; chặn xóa cứng (`DELETE`) mọi môn học, lớp học, bài tập hoặc tài khoản đã phát sinh dữ liệu liên kết, chỉ cho phép chuyển sang trạng thái *Ngưng áp dụng* hoặc *Đã khóa* (Soft Delete). |
| **BR02** | Mỗi tài khoản sử dụng mã định danh tự sinh duy nhất (`NVxxx`, `GVxxx`, `HVxxx`) hoặc Email cá nhân làm thông tin đăng nhập, mật khẩu băm một chiều chuẩn `SHA-256` và nhắc đổi mật khẩu khởi tạo ở lần đăng nhập đầu tiên; tài khoản Học viên bắt buộc phải có ít nhất 01 lớp ghi danh hợp lệ mới được truy cập không gian học tập. |
| **BR03** | Mỗi lớp học MOS gắn với **01 Môn học MOS** và **01 Giảng viên phụ trách**; một Học viên chỉ được xếp tối đa **01 lần** vào cùng một lớp học và chỉ cho phép thêm vào lớp khi còn chỗ trống (`siso_hientai < siso_toida`). |
| **BR04** | Khi tạo lớp học mới, hệ thống tự động sao chép danh sách bài học từ khung chuẩn sang bảng Bài học của lớp (`Buổi 1..N`); giảng viên chỉ được điểm danh các buổi có ngày học nhỏ hơn hoặc bằng ngày hiện tại (`UTC+7`), mặc định tích sẵn *Có mặt* và tự động bật cảnh báo nếu học viên vắng quá **20%** tổng số buổi học. |
| **BR05** | Hạn nộp bài tập thực hành phải lớn hơn thời điểm giao bài (`hannop > ngaygiao`); hệ thống chỉ cho phép tải lên các định dạng tệp `.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`, `.zip` với dung lượng tối đa **25MB** đối với học liệu/đề bài của giảng viên và tối đa **10MB** đối với bài nộp của học viên. |
| **BR06** | Học viên nộp bài trước hạn và chưa được chấm được gắn nhãn `Đúng hạn` (cho phép **nộp đè** tệp mới để sửa bài), nộp sau hạn gắn nhãn `Trễ hạn`; giảng viên chấm điểm theo thang `0,0 – 10,0` kèm nhận xét sửa bài — ngay khi bài nộp đã có điểm (`Đã chấm`), hệ thống **khóa quyền nộp đè** và tự động tính lại Điểm trung bình rèn luyện của học viên. |

*Bảng 2-4: Danh mục 06 quy tắc nghiệp vụ cốt lõi (Business Rules)*

---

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
