// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/services/classService.ts
// Mô tả: Xử lý nghiệp vụ Chức năng 3 (BM-03, BM-04) - Mở Lớp học cố định,
//        Kiểm tra tự động 04 Ràng buộc (Validation 1 -> 4 - BR04..BR07),
//        Tự động suy diễn Ngày kết thúc & Sao chép Khung Bài học + Tài liệu 1..N
// =============================================================================

import {
  BaiHocLop,
  CacThuHoc,
  DatabaseSchema16Tables,
  LopHoc,
  OpenClassValidationResult,
  TaiLieuBaiHoc,
  TrangThaiLopHoc,
  ValidationStepResult,
} from '../types/database';
import { ServiceResult } from './consultationService';

export interface OpenClassInput {
  malop: string;
  tenlop: string;
  magiaidoan: string;
  maphong: string;
  macahoc: string;
  magv: string;
  ngaykhaigiang: string; // YYYY-MM-DD
  ngayketthuc_override?: string | null; // Cho phép Giáo vụ chỉnh tay nếu trùng lễ (BR03)
  siso_toida: number;
}

/**
 * Kiểm tra hai khoảng ngày [startA, endA] và [startB, endB] có giao nhau hay không
 */
export function isDateRangeOverlap(
  startA: string,
  endA: string,
  startB: string,
  endB: string,
): boolean {
  return startA <= endB && startB <= endA;
}

/**
 * BR03: Tự động tính danh sách ngày học của Buổi 1..N và Ngày kết thúc dự kiến
 * dựa trên Ngày khai giảng, Tổng số buổi (sobuoi) và Tổ hợp Thứ của Ca học cố định ('2-4-6' | '3-5-7')
 */
export function calculateSessionDates(
  ngaykhaigiang: string,
  sobuoi: number,
  cacthu: CacThuHoc,
): string[] {
  const allowedDays = cacthu === '2-4-6' ? [1, 3, 5] : [2, 4, 6]; // 1=Mon..6=Sat
  const dates: string[] = [];
  const parts = ngaykhaigiang.split('-').map(Number);
  if (parts.length !== 3 || isNaN(parts[0])) return [ngaykhaigiang];

  const cursor = new Date(parts[0], parts[1] - 1, parts[2]);
  const pad = (n: number) => String(n).padStart(2, '0');

  let guard = 0;
  while (dates.length < sobuoi && guard < 400) {
    if (allowedDays.includes(cursor.getDay())) {
      dates.push(
        `${cursor.getFullYear()}-${pad(cursor.getMonth() + 1)}-${pad(cursor.getDate())}`,
      );
    }
    cursor.setDate(cursor.getDate() + 1);
    guard++;
  }
  return dates;
}

export function calculateExpectedEndDate(
  ngaykhaigiang: string,
  sobuoi: number,
  cacthu: CacThuHoc,
): string {
  const dates = calculateSessionDates(ngaykhaigiang, sobuoi, cacthu);
  return dates[dates.length - 1] || ngaykhaigiang;
}

/**
 * Kiểm tra tự động 04 Ràng buộc khi Mở lớp cố định (Validation 1 -> 4: BR04, BR05, BR06, BR07)
 */
export function validateOpenClass(
  db: DatabaseSchema16Tables,
  input: OpenClassInput,
  excludeMalop?: string,
): OpenClassValidationResult {
  const giaiDoan = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === input.magiaidoan);
  const khoaHoc = giaiDoan
    ? db.KHOAHOC.find((k) => k.makhoahoc === giaiDoan.makhoahoc)
    : undefined;
  const phong = db.PHONGHOC.find((p) => p.maphong === input.maphong);
  const caHoc = db.CAHOC.find((c) => c.macahoc === input.macahoc);
  const giangVien = db.GIANGVIEN.find((gv) => gv.magv === input.magv);

  const expectedEnd =
    giaiDoan && caHoc
      ? calculateExpectedEndDate(input.ngaykhaigiang, giaiDoan.sobuoi, caHoc.cacthu)
      : input.ngaykhaigiang;
  const ngayketthuc = input.ngayketthuc_override?.trim() || expectedEnd;

  const activeClasses = db.LOPHOC.filter(
    (l) =>
      l.malop !== excludeMalop &&
      (l.trangthai === 'Đang tuyển sinh' || l.trangthai === 'Đang học'),
  );

  // Validation 1 (BR04): Lớp Tin học văn phòng (TIN_HOC_VP) bắt buộc xếp vào PHONG_MAY
  const isTinHoc = khoaHoc?.hedaotao === 'TIN_HOC_VP';
  const v1Passed = Boolean(
    phong && (!isTinHoc || phong.loaiphong === 'PHONG_MAY'),
  );
  const step1: ValidationStepResult = {
    code: 'V1',
    ruleCode: 'BR04',
    title: 'Validation 1: Kiểm tra Loại phòng học theo Hệ đào tạo',
    passed: v1Passed,
    message: !phong
      ? 'Chưa chọn phòng học hợp lệ.'
      : v1Passed
        ? isTinHoc
          ? `Hợp lệ: Lớp Tin học văn phòng được xếp vào Phòng Máy tính (${phong.maphong}).`
          : `Hợp lệ: Lớp Tiếng Anh TOEIC được xếp vào ${phong.tenphong} (${phong.maphong}).`
        : `Vi phạm BR04: Lớp Tin học văn phòng (${khoaHoc?.tenkhoahoc}) bắt buộc phải xếp vào Phòng Máy tính (PHONG_MAY), không được xếp vào Phòng Lý thuyết (${phong.maphong}).`,
  };

  // Validation 2 (BR05): Sĩ số tối đa <= Sức chứa phòng học
  const v2Passed = Boolean(
    phong && input.siso_toida > 0 && input.siso_toida <= phong.succhua,
  );
  const step2: ValidationStepResult = {
    code: 'V2',
    ruleCode: 'BR05',
    title: 'Validation 2: Kiểm tra Sĩ số tối đa với Sức chứa phòng',
    passed: v2Passed,
    message: !phong
      ? 'Chưa xác định sức chứa phòng học.'
      : v2Passed
        ? `Hợp lệ: Sĩ số tối đa (${input.siso_toida}) <= Sức chứa phòng ${phong.maphong} (${phong.succhua} chỗ).`
        : `Vi phạm BR05: Sĩ số tối đa (${input.siso_toida}) vượt quá sức chứa tối đa của phòng ${phong.maphong} (${phong.succhua} chỗ).`,
  };

  // Validation 3 (BR06): Chống trùng Phòng học cố định cùng Ca học trong thời gian giao nhau
  const roomConflict = activeClasses.find(
    (l) =>
      l.maphong === input.maphong &&
      l.macahoc === input.macahoc &&
      isDateRangeOverlap(input.ngaykhaigiang, ngayketthuc, l.ngaykhaigiang, l.ngayketthuc),
  );
  const v3Passed = !roomConflict;
  const step3: ValidationStepResult = {
    code: 'V3',
    ruleCode: 'BR06',
    title: 'Validation 3: Chống trùng Phòng học cố định cùng Ca học',
    passed: v3Passed,
    message: v3Passed
      ? `Hợp lệ: Phòng ${input.maphong} còn trống ở ca ${input.macahoc} trong giai đoạn ${input.ngaykhaigiang} -> ${ngayketthuc}.`
      : `Vi phạm BR06: Phòng ${input.maphong} đã được xếp cho lớp ${roomConflict.malop} (${roomConflict.tenlop}) ở cùng Ca học ${input.macahoc} (${roomConflict.ngaykhaigiang} -> ${roomConflict.ngayketthuc}).`,
  };

  // Validation 4 (BR07): Đúng Tổ chuyên môn & Chống trùng lịch Giảng viên cùng Ca học
  const expectedMajor = khoaHoc?.hedaotao === 'TIN_HOC_VP' ? 'TIN_HOC' : 'TIENG_ANH';
  const majorMatched = Boolean(giangVien && giangVien.chuyenmon === expectedMajor);
  const teacherConflict = activeClasses.find(
    (l) =>
      l.magv === input.magv &&
      l.macahoc === input.macahoc &&
      isDateRangeOverlap(input.ngaykhaigiang, ngayketthuc, l.ngaykhaigiang, l.ngayketthuc),
  );
  const v4Passed = majorMatched && !teacherConflict;

  let v4Msg = '';
  if (!giangVien) {
    v4Msg = 'Chưa chọn giảng viên phụ trách.';
  } else if (!majorMatched) {
    v4Msg = `Vi phạm BR07: Giảng viên ${giangVien.hoten} (${giangVien.magv}) thuộc Tổ ${giangVien.chuyenmon}, không đúng chuyên môn ${expectedMajor} của khóa học.`;
  } else if (teacherConflict) {
    v4Msg = `Vi phạm BR07: Giảng viên ${giangVien.hoten} (${giangVien.magv}) bị trùng lịch dạy với lớp ${teacherConflict.malop} ở cùng Ca học ${input.macahoc} (${teacherConflict.ngaykhaigiang} -> ${teacherConflict.ngayketthuc}).`;
  } else {
    v4Msg = `Hợp lệ: Giảng viên ${giangVien.hoten} đúng Tổ chuyên môn (${giangVien.chuyenmon}) và không trùng lịch ở ca ${input.macahoc}.`;
  }

  const step4: ValidationStepResult = {
    code: 'V4',
    ruleCode: 'BR07',
    title: 'Validation 4: Đúng Tổ chuyên môn & Chống trùng lịch Giảng viên',
    passed: v4Passed,
    message: v4Msg,
  };

  const steps = [step1, step2, step3, step4];
  return {
    isValid: steps.every((s) => s.passed),
    steps,
  };
}

/**
 * Mở lớp học cố định mới: Kiểm tra 4 Validation -> Lưu LOPHOC ->
 * Sao chép KHUNG_BAIHOC sang BAIHOC_LOP (1..N) & nhân bản liên kết TAILIEU_BAIHOC
 */
export function createFixedClass(
  db: DatabaseSchema16Tables,
  input: OpenClassInput,
): {
  nextDb: DatabaseSchema16Tables;
  result: ServiceResult<LopHoc>;
  validation: OpenClassValidationResult;
} {
  const malop = input.malop.trim().toUpperCase();
  if (!malop || !input.tenlop.trim()) {
    const emptyVal = validateOpenClass(db, input);
    return {
      nextDb: db,
      result: { success: false, message: 'Mã lớp và Tên lớp học không được để trống.' },
      validation: emptyVal,
    };
  }

  if (db.LOPHOC.some((l) => l.malop === malop)) {
    const dupVal = validateOpenClass(db, input);
    return {
      nextDb: db,
      result: { success: false, message: `Mã lớp học ${malop} đã tồn tại trong CSDL.` },
      validation: dupVal,
    };
  }

  const giaiDoan = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === input.magiaidoan);
  const caHoc = db.CAHOC.find((c) => c.macahoc === input.macahoc);
  if (!giaiDoan || !caHoc) {
    const errVal = validateOpenClass(db, input);
    return {
      nextDb: db,
      result: { success: false, message: 'Giai đoạn/Lộ trình hoặc Ca học không hợp lệ.' },
      validation: errVal,
    };
  }

  const validation = validateOpenClass(db, input);
  if (!validation.isValid) {
    const failedStep = validation.steps.find((s) => !s.passed);
    return {
      nextDb: db,
      result: {
        success: false,
        message: failedStep?.message || 'Dữ liệu mở lớp không thỏa mãn 4 ràng buộc.',
      },
      validation,
    };
  }

  const sessionDates = calculateSessionDates(input.ngaykhaigiang, giaiDoan.sobuoi, caHoc.cacthu);
  const expectedEnd = sessionDates[sessionDates.length - 1] || input.ngaykhaigiang;
  const ngayketthuc = input.ngayketthuc_override?.trim() || expectedEnd;

  const newClass: LopHoc = {
    malop,
    tenlop: input.tenlop.trim(),
    magiaidoan: input.magiaidoan,
    maphong: input.maphong,
    macahoc: input.macahoc,
    magv: input.magv,
    ngaykhaigiang: input.ngaykhaigiang,
    ngayketthuc,
    siso_toida: input.siso_toida,
    siso_hientai: 0,
    trangthai: 'Đang tuyển sinh',
  };

  // Sao chép KHUNG_BAIHOC của magiaidoan sang BAIHOC_LOP và nhân bản liên kết TAILIEU_BAIHOC
  const syllabusLessons = db.KHUNG_BAIHOC.filter((k) => k.magiaidoan === input.magiaidoan).sort(
    (a, b) => a.buoithu - b.buoithu,
  );

  const newClassLessons: BaiHocLop[] = [];
  const copiedMaterials: TaiLieuBaiHoc[] = [];

  syllabusLessons.forEach((khung) => {
    const mabaihoc = `BHL-${malop.replace(/[^A-Z0-9]/g, '')}-${String(khung.buoithu).padStart(2, '0')}`;
    const ngayhoc_dukien = sessionDates[khung.buoithu - 1] || input.ngaykhaigiang;

    newClassLessons.push({
      mabaihoc,
      malop,
      makhung: khung.makhung,
      buoithu: khung.buoithu,
      ngayhoc_dukien,
      ngayhoc_thucte: null,
      tenbaihoc: khung.tenbaihoc,
      kynang_trongtam: khung.kynang_trongtam,
      tomtat_noidung: khung.tomtat_noidung,
    });

    const templateDocs = db.TAILIEU_BAIHOC.filter((tl) => tl.makhung === khung.makhung);
    templateDocs.forEach((doc, idx) => {
      copiedMaterials.push({
        matailieu: `TL-${mabaihoc}-${idx + 1}`,
        makhung: null, // Exclusive Arc: thuộc buổi học của lớp
        mabaihoc,
        ten_file: doc.ten_file,
        loai_file: doc.loai_file,
        duongdan_file: `/files/lop/${malop}/${doc.ten_file}`,
        ngaytao: new Date().toISOString().slice(0, 19).replace('T', ' '),
      });
    });
  });

  return {
    nextDb: {
      ...db,
      LOPHOC: [...db.LOPHOC, newClass],
      BAIHOC_LOP: [...db.BAIHOC_LOP, ...newClassLessons],
      TAILIEU_BAIHOC: [...db.TAILIEU_BAIHOC, ...copiedMaterials],
    },
    result: {
      success: true,
      message: `Đã mở lớp ${malop} (${newClass.tenlop}) thành công! Tự động khởi tạo ${newClassLessons.length} buổi học từ khung chuẩn và kế thừa ${copiedMaterials.length} tệp học liệu gốc.`,
      data: newClass,
    },
    validation,
  };
}

/**
 * Cập nhật trạng thái vòng đời Lớp học ('Đang tuyển sinh' | 'Đang học' | 'Đã kết thúc' | 'Đã hủy')
 */
export function updateClassStatus(
  db: DatabaseSchema16Tables,
  malop: string,
  trangthaiMoi: TrangThaiLopHoc,
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<LopHoc> } {
  const target = db.LOPHOC.find((l) => l.malop === malop);
  if (!target) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy lớp học ${malop}.` },
    };
  }

  const updated: LopHoc = { ...target, trangthai: trangthaiMoi };
  return {
    nextDb: {
      ...db,
      LOPHOC: db.LOPHOC.map((l) => (l.malop === malop ? updated : l)),
    },
    result: {
      success: true,
      message: `Đã chuyển trạng thái lớp ${malop} sang "${trangthaiMoi}".`,
      data: updated,
    },
  };
}
