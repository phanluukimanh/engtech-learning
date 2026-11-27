// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/tests/runStage9Tests.ts
// Mô tả: Bộ kiểm thử tự động 04 Kịch bản Test (BM-01 -> BM-07) & 15 Quy tắc BR01..BR15
//        trên nền 16 bảng CSDL chuẩn 1NF–3NF (Giai đoạn 9)
// =============================================================================

import { SEED_DATABASE_16_TABLES } from '../data/seedData';
import { DatabaseSchema16Tables } from '../types/database';
import {
  convertConsultationToStudent,
  markConsultationContacted,
  submitConsultationRequest,
} from '../services/consultationService';
import { saveSyllabusLessonWithMaterials, updateStageOrTrack } from '../services/catalogService';
import { createFixedClass, validateOpenClass } from '../services/classService';
import {
  checkDuplicateStudentPhone,
  enrollStudent,
  updateEnrollmentStatus,
  validateEnrollment,
} from '../services/enrollmentService';
import {
  createAssignment,
  getAssignmentRosterWithDynamicStatus,
  saveTeacherFeedback,
  submitOrResubmitAssignment,
  updateClassLessonAndAddMaterials,
} from '../services/lmsService';
import {
  getAssignmentStatisticsByClass,
  getClassAndRoomOccupancyStatistics,
  getConsultationStatistics,
} from '../services/reportService';

function cloneDb(): DatabaseSchema16Tables {
  return JSON.parse(JSON.stringify(SEED_DATABASE_16_TABLES));
}

interface TestAssertion {
  scenario: string;
  rule: string;
  name: string;
  passed: boolean;
  detail: string;
}

const results: TestAssertion[] = [];

function assertRule(
  scenario: string,
  rule: string,
  name: string,
  condition: boolean,
  detail: string,
) {
  results.push({ scenario, rule, name, passed: condition, detail });
}

export function runAllStage9Tests(): {
  total: number;
  passed: number;
  failed: number;
  results: TestAssertion[];
} {
  let db = cloneDb();

  // ===========================================================================
  // KỊCH BẢN TEST 1 (BM-01 - BR01, BR11): ĐĂNG KÝ TƯ VẤN WEB, LIÊN HỆ ZALO & CHUYỂN ĐỔI HV
  // ===========================================================================
  const t1FailNoChannel = submitConsultationRequest(db, {
    hoten: 'Trần Quốc Tuấn',
    sodienthoai: '',
    email: '',
    facebook_zalo: '',
    nhucau: 'Tư vấn lộ trình TOEIC',
    makhoahoc_quantam: 'KH-ENG',
    magiaidoan_quantam: 'GD-ENG-450',
    noidung_cauhoi: 'Thử gửi thiếu cả 3 kênh liên hệ',
  });
  assertRule(
    'Kịch bản Test 1 (BM-01)',
    'BR11 (CK_TUVAN_IT_NHAT_1_KENH)',
    'Chặn gửi phiếu tư vấn khi khách bỏ trống cả 3 kênh (SĐT, Email, FB/Zalo)',
    t1FailNoChannel.result.success === false,
    t1FailNoChannel.result.message,
  );

  const t1SubmitOk = submitConsultationRequest(db, {
    hoten: 'Trần Quốc Tuấn',
    sodienthoai: '0944556677',
    email: null,
    facebook_zalo: 'Zalo: 0944556677',
    nhucau: 'Tư vấn lộ trình TOEIC',
    makhoahoc_quantam: 'KH-ENG',
    magiaidoan_quantam: 'GD-ENG-450',
    noidung_cauhoi: 'Mình muốn đăng ký học TOEIC 450+ ca tối.',
  });
  db = t1SubmitOk.nextDb;
  const newPhieuId = t1SubmitOk.result.data?.maphieu || '';
  assertRule(
    'Kịch bản Test 1 (BM-01)',
    'BR11',
    'Khách Web gửi phiếu tư vấn hợp lệ -> Tự sinh phiếu ở trạng thái "Chờ liên lạc"',
    t1SubmitOk.result.success === true &&
      t1SubmitOk.result.data?.trangthai === 'Chờ liên lạc',
    `Mã phiếu: ${newPhieuId}, Trạng thái: ${t1SubmitOk.result.data?.trangthai}`,
  );

  const t1ContactOk = markConsultationContacted(db, {
    maphieu: newPhieuId,
    manv_giaovu: 'NV01',
    kenh_lienlac: 'Zalo',
    ghichu_tuvan: 'Đã tư vấn qua Zalo lộ trình Giai đoạn 1 TOEIC 450+ (24 buổi), khách chốt học.',
  });
  db = t1ContactOk.nextDb;
  assertRule(
    'Kịch bản Test 1 (BM-01)',
    'BR11',
    'Giáo vụ liên hệ qua Zalo, ghi nhận ghichu_tuvan và cập nhật sang "Đã liên lạc"',
    t1ContactOk.result.success === true &&
      t1ContactOk.result.data?.trangthai === 'Đã liên lạc' &&
      t1ContactOk.result.data?.kenh_lienlac === 'Zalo',
    t1ContactOk.result.message,
  );

  const t1ConvertOk = convertConsultationToStudent(db, {
    maphieu: newPhieuId,
    sodienthoai: '0944556677',
  });
  db = t1ConvertOk.nextDb;
  const convertedPhieu = db.DANGKY_TUVAN.find((p) => p.maphieu === newPhieuId);
  assertRule(
    'Kịch bản Test 1 (BM-01)',
    'BR08 & BR11',
    'Chuyển đổi 1 chạm từ Phiếu tư vấn sang Hồ sơ Học viên (mahv_chuyendoi) kèm tài khoản NGUOIDUNG (mand UNIQUE)',
    t1ConvertOk.result.success === true &&
      Boolean(convertedPhieu?.mahv_chuyendoi) &&
      Boolean(t1ConvertOk.result.data?.mand),
    `mahv_chuyendoi = ${convertedPhieu?.mahv_chuyendoi}, mand = ${t1ConvertOk.result.data?.mand}`,
  );

  // ===========================================================================
  // KỊCH BẢN TEST 2 (BM-02, BM-03, BM-04 - BR01..BR07): DANH MỤC & MỞ LỚP 4 VALIDATION
  // ===========================================================================
  const t2InvalidCourse = updateStageOrTrack(db, {
    magiaidoan: 'GD-OTHER',
    makhoahoc: 'KH-IELTS',
    tenlotrinh: 'Khóa ngoài phạm vi',
    loai_phanhe: 'GIAI_DOAN',
    thutu: 1,
    mucdiem_muctieu: null,
    sobuoi: 20,
    trangthai: 'Đang áp dụng',
  });
  assertRule(
    'Kịch bản Test 2 (BM-02..04)',
    'BR01',
    'Chỉ quản lý đúng 02 khóa học chuẩn (KH-ENG và KH-THCB), chặn mã khóa học ngoài danh mục',
    t2InvalidCourse.result.success === false,
    t2InvalidCourse.result.message,
  );

  const t2MultiFileSyllabus = saveSyllabusLessonWithMaterials(db, {
    magiaidoan: 'LT-THCB',
    buoithu: 5,
    tenbaihoc: 'Microsoft Excel: PivotTable & Biểu đồ động Dashboard',
    kynang_trongtam: 'Excel',
    tomtat_noidung: 'Tổng hợp dữ liệu lớn bằng PivotTable.',
    files: [
      { ten_file: 'Slide_PivotTable_Buoi5.pptx', loai_file: '.pptx' },
      { ten_file: 'Data_ThucHanh_PivotTable_Buoi5.xlsx', loai_file: '.xlsx' },
    ],
  });
  db = t2MultiFileSyllabus.nextDb;
  const attachedCount = db.TAILIEU_BAIHOC.filter(
    (t) => t.makhung === t2MultiFileSyllabus.result.data?.makhung && t.mabaihoc === null,
  ).length;
  assertRule(
    'Kịch bản Test 2 (BM-02..04)',
    'BR02 (1NF Exclusive Arc)',
    'Lưu bài học khung chuẩn kèm 02 tệp học liệu gốc (.pptx + .xlsx) vào TAILIEU_BAIHOC (makhung != null, mabaihoc == null)',
    t2MultiFileSyllabus.result.success === true && attachedCount === 2,
    `makhung = ${t2MultiFileSyllabus.result.data?.makhung}, số file gốc đính kèm = ${attachedCount}`,
  );

  // Validation 1 (BR04): Lớp Tin học văn phòng xếp vào Phòng Lý thuyết P101 -> Chặn
  const v1Check = validateOpenClass(db, {
    malop: 'LOP-THVP-ERR1',
    tenlop: 'Lớp Tin học lỗi phòng lý thuyết',
    magiaidoan: 'LT-THCB',
    maphong: 'P101', // PHONG_LT
    macahoc: 'CA-246-SANG',
    magv: 'GV003',
    ngaykhaigiang: '2026-11-16',
    siso_toida: 25,
  });
  assertRule(
    'Kịch bản Test 2 (BM-02..04)',
    'BR04 (Validation 1 Mở lớp)',
    'Chặn xếp lớp Tin học văn phòng (TIN_HOC_VP) vào Phòng Lý thuyết P101 (yêu cầu PHONG_MAY)',
    v1Check.isValid === false && v1Check.steps[0].passed === false,
    v1Check.steps[0].message,
  );

  // Validation 2 (BR05): Sĩ số tối đa 30 > Sức chứa phòng 25 -> Chặn
  const v2Check = validateOpenClass(db, {
    malop: 'LOP-THVP-ERR2',
    tenlop: 'Lớp vượt sức chứa',
    magiaidoan: 'LT-THCB',
    maphong: 'PM202',
    macahoc: 'CA-246-SANG',
    magv: 'GV003',
    ngaykhaigiang: '2026-11-16',
    siso_toida: 30,
  });
  assertRule(
    'Kịch bản Test 2 (BM-02..04)',
    'BR05 (Validation 2 Mở lớp)',
    'Chặn mở lớp khi Sĩ số tối đa (30) vượt quá Sức chứa phòng học (25)',
    v2Check.isValid === false && v2Check.steps[1].passed === false,
    v2Check.steps[1].message,
  );

  // Validation 3 (BR06) & Validation 4 (BR07): Trùng Phòng P101 + Ca CA-246-TOI và Trùng GV001
  const v3v4Check = validateOpenClass(db, {
    malop: 'LOP-ENG-ERR34',
    tenlop: 'Lớp trùng phòng và giảng viên',
    magiaidoan: 'GD-ENG-450',
    maphong: 'P101',
    macahoc: 'CA-246-TOI',
    magv: 'GV001',
    ngaykhaigiang: '2026-10-15',
    siso_toida: 25,
  });
  assertRule(
    'Kịch bản Test 2 (BM-02..04)',
    'BR06 & BR07 (Validation 3 & 4 Mở lớp)',
    'Chặn mở lớp khi trùng (Phòng học cố định, Ca học) và trùng (Giảng viên, Ca học) trong thời gian giao nhau',
    v3v4Check.isValid === false &&
      v3v4Check.steps[2].passed === false &&
      v3v4Check.steps[3].passed === false,
    `${v3v4Check.steps[2].message} | ${v3v4Check.steps[3].message}`,
  );

  // Mở lớp hợp lệ -> Tự động tính ngayketthuc, sao chép KHUNG_BAIHOC -> BAIHOC_LOP & TAILIEU_BAIHOC
  const openOk = createFixedClass(db, {
    malop: 'LOP-THVP-02',
    tenlop: 'Lớp Tin học Văn phòng Chuẩn K02 (Sáng 2-4-6)',
    magiaidoan: 'LT-THCB',
    maphong: 'PM202',
    macahoc: 'CA-246-SANG',
    magv: 'GV003',
    ngaykhaigiang: '2026-11-16',
    siso_toida: 25,
  });
  db = openOk.nextDb;
  const generatedLessons = db.BAIHOC_LOP.filter((b) => b.malop === 'LOP-THVP-02');
  assertRule(
    'Kịch bản Test 2 (BM-02..04)',
    'BR02, BR03 & BR04..BR07',
    'Mở lớp hợp lệ (4/4 Validation Đạt) -> Tự tính Ngày kết thúc, sao chép KHUNG_BAIHOC sang BAIHOC_LOP và kế thừa TAILIEU_BAIHOC',
    openOk.result.success === true && generatedLessons.length >= 5,
    openOk.result.message,
  );

  // ===========================================================================
  // KỊCH BẢN TEST 3 (BM-05 - BR08..BR10): GHI DANH XẾP LỚP, 3 VALIDATION & BẢO LƯU (-1 SĨ SỐ)
  // ===========================================================================
  const dupPhoneWarn = checkDuplicateStudentPhone(db, '0938112233'); // SĐT của HV001 Trần Ngọc Minh Anh
  assertRule(
    'Kịch bản Test 3 (BM-05)',
    'BR08 (Cảnh báo trùng SĐT)',
    'Hiển thị cảnh báo khi nhập Số điện thoại trùng với hồ sơ Học viên đã có trên hệ thống',
    dupPhoneWarn !== null,
    dupPhoneWarn || '',
  );

  // Validation 1 Ghi danh (BR08): Lớp LOP-ENG-01 đã đủ 25/25 -> Chặn
  const enrV1 = validateEnrollment(db, 'HV016', 'LOP-ENG-01');
  assertRule(
    'Kịch bản Test 3 (BM-05)',
    'BR08 (Validation 1 Ghi danh)',
    'Chặn ghi danh khi Lớp học đã đầy sĩ số tối đa (25/25)',
    enrV1.isValid === false && enrV1.steps[0].passed === false,
    enrV1.steps[0].message,
  );

  // Validation 2 Ghi danh (BR09): HV001 đã có trong LOP-THVP-01 -> Chặn ghi danh trùng lặp
  const enrV2 = validateEnrollment(db, 'HV001', 'LOP-THVP-01');
  assertRule(
    'Kịch bản Test 3 (BM-05)',
    'BR09 (Validation 2 Ghi danh)',
    'Chặn ghi danh trùng lặp khi Học viên đã có phiếu ghi danh hiệu lực trong cùng lớp',
    enrV2.isValid === false && enrV2.steps[1].passed === false,
    enrV2.steps[1].message,
  );

  // Validation 3 Ghi danh (BR10): Mở 1 lớp mới cùng CA-246-TOI giao thời gian với LOP-ENG-01 để test HV001 bị trùng Ca
  const openSameShift = createFixedClass(db, {
    malop: 'LOP-THVP-CA246TOI',
    tenlop: 'Lớp Tin học Tối 2-4-6 (Test trùng ca HV)',
    magiaidoan: 'LT-THCB',
    maphong: 'PM201',
    macahoc: 'CA-246-TOI',
    magv: 'GV003',
    ngaykhaigiang: '2026-10-12',
    siso_toida: 25,
  });
  db = openSameShift.nextDb;
  const enrV3 = validateEnrollment(db, 'HV001', 'LOP-THVP-CA246TOI');
  assertRule(
    'Kịch bản Test 3 (BM-05)',
    'BR10 (Validation 3 Ghi danh)',
    'Chặn ghi danh khi Học viên bị trùng Ca học cố định (CA-246-TOI) với lớp khác đang theo học (LOP-ENG-01)',
    enrV3.isValid === false && enrV3.steps[2].passed === false,
    enrV3.steps[2].message,
  );

  // Ghi danh hợp lệ HV002 (Phạm Quốc Khánh - đang học CA-246-TOI) vào lớp LOP-THVP-01 (CA-357-TOI, 22/25)
  const sisoBefore = db.LOPHOC.find((l) => l.malop === 'LOP-THVP-01')!.siso_hientai;
  const enrOk = enrollStudent(db, {
    mahv: 'HV002',
    malop: 'LOP-THVP-01',
    manv_giaovu: 'NV01',
  });
  db = enrOk.nextDb;
  const sisoAfterEnroll = db.LOPHOC.find((l) => l.malop === 'LOP-THVP-01')!.siso_hientai;
  assertRule(
    'Kịch bản Test 3 (BM-05)',
    'BR08..BR10',
    'Ghi danh hợp lệ (3/3 Validation Đạt) -> Sinh Phiếu Ghi danh BM-05 và tự động tăng siso_hientai + 1',
    enrOk.result.success === true && sisoAfterEnroll === sisoBefore + 1,
    `Mã phiếu: ${enrOk.result.data?.maghidanh}, Sĩ số LOP-THVP-01: ${sisoBefore} -> ${sisoAfterEnroll}`,
  );

  // Chuyển phiếu vừa ghi danh sang 'Bảo lưu' -> Tự động giảm siso_hientai - 1
  const reserveOk = updateEnrollmentStatus(db, {
    maghidanh: enrOk.result.data!.maghidanh,
    trangthaiMoi: 'Bảo lưu',
  });
  db = reserveOk.nextDb;
  const sisoAfterReserve = db.LOPHOC.find((l) => l.malop === 'LOP-THVP-01')!.siso_hientai;
  assertRule(
    'Kịch bản Test 3 (BM-05)',
    'BR08 (Bảo lưu / Hủy -1 sĩ số)',
    'Chuyển trạng thái phiếu ghi danh sang "Bảo lưu" -> Tự động giảm siso_hientai - 1 hoàn trả chỗ trống',
    reserveOk.result.success === true && sisoAfterReserve === sisoBefore,
    `Sĩ số LOP-THVP-01 sau Bảo lưu: ${sisoAfterEnroll} -> ${sisoAfterReserve}`,
  );

  // ===========================================================================
  // KỊCH BẢN TEST 4 (BM-02, BM-06, BM-07 - BR12..BR15): LMS ĐA FILE, NỘP LẠI, QUÁ HẠN ĐỘNG & 3 THỐNG KÊ
  // ===========================================================================
  const uploadLmsOk = updateClassLessonAndAddMaterials(db, {
    mabaihoc: 'BHL-ENG01-03',
    magv_thuchien: 'GV001',
    tenbaihoc: 'Listening Part 2: Câu hỏi Wh-Questions & Bẫy từ đồng âm',
    tomtat_noidung: 'Cập nhật thêm file luyện nghe bổ sung.',
    newFiles: [{ ten_file: 'Extra_Listening_Part2_Set2.mp3', loai_file: '.mp3' }],
  });
  db = uploadLmsOk.nextDb;
  assertRule(
    'Kịch bản Test 4 (BM-02, BM-06, BM-07)',
    'BR12 (Chức năng 5 LMS)',
    'Giảng viên phụ trách lớp đăng tải bổ sung học liệu .mp3 vào TAILIEU_BAIHOC của buổi học',
    uploadLmsOk.result.success === true,
    uploadLmsOk.result.message,
  );

  // Kiểm tra tính động 'Quá hạn' (GHIDANH LEFT JOIN BAINOP_HV) cho HV002 trong BT-ENG01-03
  const rosterBefore = getAssignmentRosterWithDynamicStatus(
    db,
    'BT-ENG01-03',
    '2026-10-15 12:00:00',
  );
  const hv002Status = rosterBefore.find((r) => r.mahv === 'HV002')?.trangthai_hienthi;
  assertRule(
    'Kịch bản Test 4 (BM-02, BM-06, BM-07)',
    'BR13 (Tính động Quá hạn qua LEFT JOIN)',
    'Học viên đang học (HV002) chưa có bản ghi nộp bài khi qua hannop -> Tự động tính động trạng thái "Quá hạn"',
    hv002Status === 'Quá hạn',
    `Trạng thái tính động của HV002 trên BT-ENG01-03: "${hv002Status}"`,
  );

  // Kiểm tra nộp lại / ghi đè file khi chưa chấm (nhanxet_gv === null): HV001 ở BT-THVP01-03
  const resubmitOk = submitOrResubmitAssignment(db, {
    mabaitap: 'BT-THVP01-03',
    mahv: 'HV001',
    file_bailam: 'TranNgocMinhAnh_BT_THVP01_03_VLOOKUP_Updated_v2.xlsx',
    ghichu_nop: 'Em nộp lại bản v2 đã bổ sung hàm IFERROR ạ.',
    ngaynop_override: '2026-10-13 22:00:00',
  });
  db = resubmitOk.nextDb;
  assertRule(
    'Kịch bản Test 4 (BM-02, BM-06, BM-07)',
    'BR13 (Cho phép nộp lại khi nhanxet_gv IS NULL)',
    'Học viên nộp lại / ghi đè file bài làm mới thành công khi Giảng viên chưa chấm nhận xét',
    resubmitOk.result.success === true &&
      resubmitOk.result.data?.file_bailam ===
        'TranNgocMinhAnh_BT_THVP01_03_VLOOKUP_Updated_v2.xlsx',
    resubmitOk.result.message,
  );

  // Giảng viên chấm & ghi nhận xét sửa bài chi tiết (nhanxet_gv) -> Khóa nộp lại (BR14)
  const feedbackOk = saveTeacherFeedback(db, {
    mabainop: 'BN-2026-003',
    magv_thuchien: 'GV003',
    nhanxet_gv:
      'Bản v2 của em đã dùng VLOOKUP kết hợp IFERROR rất chuẩn xác, bảng tính trình bày rõ ràng!',
  });
  db = feedbackOk.nextDb;

  const resubmitBlocked = submitOrResubmitAssignment(db, {
    mabaitap: 'BT-THVP01-03',
    mahv: 'HV001',
    file_bailam: 'TranNgocMinhAnh_TryOverwriteAfterGraded.xlsx',
  });
  assertRule(
    'Kịch bản Test 4 (BM-02, BM-06, BM-07)',
    'BR14 (Ghi nhận xét & Khóa nộp lại sau khi chấm)',
    'Giảng viên lưu nhận xét sửa bài chi tiết (nhanxet_gv) và hệ thống chặn học viên ghi đè bài đã chấm',
    feedbackOk.result.success === true && resubmitBlocked.result.success === false,
    resubmitBlocked.result.message,
  );

  // Kiểm tra 03 Báo cáo Thống kê BM-07 (BR15)
  const stat1 = getConsultationStatistics(db);
  const stat2 = getClassAndRoomOccupancyStatistics(db);
  const stat3 = getAssignmentStatisticsByClass(db);
  const btEngRow = stat3.find((r) => r.mabaitap === 'BT-ENG01-03');

  assertRule(
    'Kịch bản Test 4 (BM-02, BM-06, BM-07)',
    'BR15 (03 Báo cáo Thống kê BM-07)',
    'Tự động tổng hợp chính xác 03 Báo cáo Thống kê (Tư vấn, Lớp/Phòng/Ca cố định & Bài tập rèn luyện)',
    stat1.tongSoPhieu >= 4 &&
      stat2.danhSachLop.length >= 4 &&
      Boolean(btEngRow && btEngRow.soNopDungHan === 1 && btEngRow.soNopTreHan === 1 && btEngRow.soQuaHan === 1),
    `Thống kê 1: ${stat1.tongSoPhieu} phiếu (${stat1.daChuyenDoiHocVien} chuyển đổi HV) | Thống kê 2: ${stat2.tongSoLop} lớp (TB lấp đầy ${stat2.tyLeLapDayTrungBinh}%) | Thống kê 3 (BT-ENG01-03): Đúng hạn=${btEngRow?.soNopDungHan}, Trễ hạn=${btEngRow?.soNopTreHan}, Quá hạn động=${btEngRow?.soQuaHan}, Hoàn thành=${btEngRow?.tyLeHoanThanhNopBai}%`,
  );

  const passed = results.filter((r) => r.passed).length;
  return {
    total: results.length,
    passed,
    failed: results.length - passed,
    results,
  };
}
