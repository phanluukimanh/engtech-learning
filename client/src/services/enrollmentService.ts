// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/services/enrollmentService.ts
// Mô tả: Xử lý nghiệp vụ Chức năng 4 (BM-05) - Quản lý Hồ sơ Học viên (cảnh báo trùng SĐT),
//        Ghi danh Xếp lớp với 03 Ràng buộc (Validation 1 -> 3 - BR08..BR10),
//        Lập Phiếu Ghi danh BM-05 (+1 sĩ số) & Bảo lưu / Hủy ghi danh (-1 sĩ số)
// =============================================================================

import {
  DatabaseSchema16Tables,
  EnrollmentValidationResult,
  GhiDanh,
  HocVien,
  LopHoc,
  NguoiDung,
  TrangThaiGhiDanh,
  ValidationStepResult,
} from '../types/database';
import { isDateRangeOverlap } from './classService';
import { ServiceResult } from './consultationService';

/**
 * BR08: Kiểm tra cảnh báo trùng Số điện thoại khi tạo mới hoặc cập nhật Học viên
 * (HOCVIEN.sodienthoai là NOT NULL nhưng không UNIQUE cứng ở CSDL để hỗ trợ phụ huynh/người thân)
 */
export function checkDuplicateStudentPhone(
  db: DatabaseSchema16Tables,
  sodienthoai: string,
  excludeMahv?: string,
): string | null {
  const sdt = sodienthoai.trim();
  if (!sdt) return null;
  const dup = db.HOCVIEN.find((h) => h.sodienthoai === sdt && h.mahv !== excludeMahv);
  if (!dup) return null;
  return `Cảnh báo trùng SĐT (BR08): Số điện thoại ${sdt} đã được sử dụng trong hồ sơ học viên ${dup.mahv} (${dup.hoten}). Vui lòng kiểm tra để tránh tạo trùng hồ sơ!`;
}

/**
 * Tạo mới Hồ sơ Học viên (HOCVIEN) kèm tự động cấp tài khoản NGUOIDUNG (mand UNIQUE)
 */
export function createStudentProfile(
  db: DatabaseSchema16Tables,
  input: {
    hoten: string;
    ngaysinh: string;
    gioitinh: 'Nam' | 'Nữ';
    sodienthoai: string;
    email?: string | null;
    diachi: string;
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<HocVien> } {
  const hoten = input.hoten.trim();
  const sdt = input.sodienthoai.trim();
  const cleanEmail = input.email?.trim().toLowerCase() || null;

  if (!hoten || !sdt) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vi phạm BR08: Họ tên và Số điện thoại Học viên là trường bắt buộc (NOT NULL).',
      },
    };
  }

  if (cleanEmail) {
    const dupEmail = db.HOCVIEN.find(
      (h) => (h.email || '').trim().toLowerCase() === cleanEmail,
    );
    if (dupEmail) {
      return {
        nextDb: db,
        result: {
          success: false,
          message: `Vi phạm UQ_HOCVIEN_EMAIL: Email "${cleanEmail}" đã thuộc về Học viên ${dupEmail.mahv} (${dupEmail.hoten}).`,
        },
      };
    }
  }

  const warningMsg = checkDuplicateStudentPhone(db, sdt);
  const nextNum = db.HOCVIEN.length + 17;
  const mahv = `HV${String(nextNum).padStart(3, '0')}`;
  const mand = `ND-${mahv}`;
  const username = `hv.${mahv.toLowerCase()}`;

  const newAccount: NguoiDung = {
    mand,
    tendangnhap: username,
    matkhau_hash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
    vaitro: 'HOC_VIEN',
    trangthai: 'Hoạt động',
  };

  const newStudent: HocVien = {
    mahv,
    mand,
    hoten,
    ngaysinh: input.ngaysinh || '2004-01-01',
    gioitinh: input.gioitinh,
    sodienthoai: sdt,
    email: cleanEmail,
    diachi: input.diachi.trim() || 'TP. Hồ Chí Minh',
    ngaytao: new Date().toISOString().slice(0, 10),
  };

  return {
    nextDb: {
      ...db,
      NGUOIDUNG: [...db.NGUOIDUNG, newAccount],
      HOCVIEN: [...db.HOCVIEN, newStudent],
    },
    result: {
      success: true,
      message: `Đã tạo hồ sơ Học viên ${mahv} (${hoten}) kèm tài khoản đăng nhập ${username}.`,
      data: newStudent,
      warning: warningMsg,
    },
  };
}

/**
 * Kiểm tra tự động 03 Ràng buộc khi Ghi danh Xếp lớp (Validation 1 -> 3: BR08, BR09, BR10)
 */
export function validateEnrollment(
  db: DatabaseSchema16Tables,
  mahv: string,
  malop: string,
): EnrollmentValidationResult {
  const student = db.HOCVIEN.find((h) => h.mahv === mahv);
  const targetClass = db.LOPHOC.find((l) => l.malop === malop);
  const duplicatePhoneWarning = student
    ? checkDuplicateStudentPhone(db, student.sodienthoai, student.mahv)
    : null;

  // Validation 1 (BR08): Lớp đang mở tuyển sinh và còn chỗ trống (siso_hientai < siso_toida)
  const classAccepting =
    targetClass &&
    (targetClass.trangthai === 'Đang tuyển sinh' || targetClass.trangthai === 'Đang học');
  const hasSeat = Boolean(
    targetClass && classAccepting && targetClass.siso_hientai < targetClass.siso_toida,
  );

  let v1Msg = '';
  if (!targetClass) {
    v1Msg = 'Chưa chọn lớp học hợp lệ.';
  } else if (!classAccepting) {
    v1Msg = `Vi phạm BR08: Lớp ${targetClass.malop} đang ở trạng thái "${targetClass.trangthai}", không nhận ghi danh mới.`;
  } else if (!hasSeat) {
    v1Msg = `Vi phạm BR08: Lớp ${targetClass.malop} đã đầy sĩ số (${targetClass.siso_hientai}/${targetClass.siso_toida} chỗ), không thể ghi danh thêm.`;
  } else {
    v1Msg = `Hợp lệ: Lớp ${targetClass.malop} còn ${targetClass.siso_toida - targetClass.siso_hientai} chỗ trống (Sĩ số hiện tại: ${targetClass.siso_hientai}/${targetClass.siso_toida}).`;
  }

  const step1: ValidationStepResult = {
    code: 'V1',
    ruleCode: 'BR08',
    title: 'Validation 1: Kiểm tra Chỗ trống & Trạng thái tuyển sinh của Lớp',
    passed: hasSeat,
    message: v1Msg,
  };

  // Validation 2 (BR09): Học viên chưa có phiếu ghi danh hiệu lực ('Đang học' | 'Hoàn thành') trong cùng lớp
  const existingInSameClass = db.GHIDANH.find(
    (g) =>
      g.mahv === mahv &&
      g.malop === malop &&
      (g.trangthai === 'Đang học' || g.trangthai === 'Hoàn thành'),
  );
  const v2Passed = Boolean(student && targetClass && !existingInSameClass);
  const step2: ValidationStepResult = {
    code: 'V2',
    ruleCode: 'BR09',
    title: 'Validation 2: Chống ghi danh trùng lặp trong cùng Lớp học',
    passed: v2Passed,
    message: !student
      ? 'Chưa chọn học viên.'
      : v2Passed
        ? `Hợp lệ: Học viên ${student.hoten} (${student.mahv}) chưa từng ghi danh trong lớp ${malop}.`
        : `Vi phạm BR09: Học viên ${student.hoten} (${student.mahv}) đã có phiếu ghi danh hiệu lực (${existingInSameClass?.maghidanh}) trong chính lớp ${malop}.`,
  };

  // Validation 3 (BR10): Học viên không bị trùng Ca học cố định với lớp khác đang học ('Đang học')
  let conflictingClass: LopHoc | undefined;
  if (student && targetClass) {
    const activeEnrollments = db.GHIDANH.filter(
      (g) => g.mahv === mahv && g.malop !== malop && g.trangthai === 'Đang học',
    );
    for (const enr of activeEnrollments) {
      const otherClass = db.LOPHOC.find(
        (l) =>
          l.malop === enr.malop &&
          (l.trangthai === 'Đang tuyển sinh' || l.trangthai === 'Đang học'),
      );
      if (
        otherClass &&
        otherClass.macahoc === targetClass.macahoc &&
        isDateRangeOverlap(
          targetClass.ngaykhaigiang,
          targetClass.ngayketthuc,
          otherClass.ngaykhaigiang,
          otherClass.ngayketthuc,
        )
      ) {
        conflictingClass = otherClass;
        break;
      }
    }
  }

  const v3Passed = Boolean(student && targetClass && !conflictingClass);
  const step3: ValidationStepResult = {
    code: 'V3',
    ruleCode: 'BR10',
    title: 'Validation 3: Chống trùng Ca học cố định của Học viên',
    passed: v3Passed,
    message: !student || !targetClass
      ? 'Chưa đủ thông tin để kiểm tra lịch Ca học cố định.'
      : v3Passed
        ? `Hợp lệ: Học viên ${student.hoten} không bị trùng Ca học cố định (${targetClass.macahoc}) với bất kỳ lớp nào đang theo học.`
        : `Vi phạm BR10: Học viên ${student.hoten} đang học lớp ${conflictingClass?.malop} (${conflictingClass?.tenlop}) có cùng Ca học cố định ${targetClass.macahoc} trong thời gian giao nhau (${conflictingClass?.ngaykhaigiang} -> ${conflictingClass?.ngayketthuc}).`,
  };

  const steps = [step1, step2, step3];
  return {
    isValid: steps.every((s) => s.passed),
    duplicatePhoneWarning,
    steps,
  };
}

/**
 * Lập Phiếu Đăng ký Ghi danh Xếp lớp Học viên (BM-05) & Tự động tăng siso_hientai + 1
 */
export function enrollStudent(
  db: DatabaseSchema16Tables,
  params: {
    mahv: string;
    malop: string;
    manv_giaovu: string;
    ghichu?: string;
  },
): {
  nextDb: DatabaseSchema16Tables;
  result: ServiceResult<GhiDanh>;
  validation: EnrollmentValidationResult;
} {
  const validation = validateEnrollment(db, params.mahv, params.malop);
  if (!validation.isValid) {
    const failedStep = validation.steps.find((s) => !s.passed);
    return {
      nextDb: db,
      result: {
        success: false,
        message: failedStep?.message || 'Không thỏa mãn 03 ràng buộc ghi danh xếp lớp.',
      },
      validation,
    };
  }

  const nextIdx = db.GHIDANH.length + 120;
  const maghidanh = `GD-2026-${String(nextIdx).padStart(4, '0')}`;

  const newEnrollment: GhiDanh = {
    maghidanh,
    ngaydangky: new Date().toISOString().slice(0, 10),
    mahv: params.mahv,
    malop: params.malop,
    manv_giaovu: params.manv_giaovu,
    trangthai: 'Đang học',
    ghichu:
      params.ghichu?.trim() || '[x] Sĩ số hợp lệ; [x] Không trùng Ca học cố định.',
  };

  // Nếu học viên पहले đã có phiếu 'Đã hủy' trong cùng lớp thì cập nhật lại, ngược lại thêm mới
  const cancelledIdx = db.GHIDANH.findIndex(
    (g) => g.mahv === params.mahv && g.malop === params.malop,
  );
  const nextGhiDanh =
    cancelledIdx >= 0
      ? db.GHIDANH.map((g, idx) => (idx === cancelledIdx ? newEnrollment : g))
      : [newEnrollment, ...db.GHIDANH];

  const nextLopHoc = db.LOPHOC.map((l) =>
    l.malop === params.malop ? { ...l, siso_hientai: l.siso_hientai + 1 } : l,
  );

  return {
    nextDb: {
      ...db,
      GHIDANH: nextGhiDanh,
      LOPHOC: nextLopHoc,
    },
    result: {
      success: true,
      message: `Đã lập Phiếu Ghi danh ${maghidanh} (BM-05) xếp học viên ${params.mahv} vào lớp ${params.malop} và cập nhật sĩ số lớp (+1).`,
      data: newEnrollment,
      warning: validation.duplicatePhoneWarning,
    },
    validation,
  };
}

/**
 * BR08: Cập nhật trạng thái Phiếu Ghi danh ('Đang học' -> 'Bảo lưu' | 'Đã hủy' | 'Hoàn thành')
 * Khi chuyển từ 'Đang học' sang 'Bảo lưu' hoặc 'Đã hủy', hệ thống tự động trừ siso_hientai - 1
 */
export function updateEnrollmentStatus(
  db: DatabaseSchema16Tables,
  params: {
    maghidanh: string;
    trangthaiMoi: TrangThaiGhiDanh;
    ghichu?: string;
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<GhiDanh> } {
  const target = db.GHIDANH.find((g) => g.maghidanh === params.maghidanh);
  if (!target) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy phiếu ghi danh ${params.maghidanh}.` },
    };
  }

  if (target.trangthai === params.trangthaiMoi) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Phiếu ${params.maghidanh} đã ở trạng thái "${params.trangthaiMoi}".`,
      },
    };
  }

  const wasActive = target.trangthai === 'Đang học';
  const becomesInactiveSeat =
    params.trangthaiMoi === 'Bảo lưu' || params.trangthaiMoi === 'Đã hủy';
  const wasInactiveSeat = target.trangthai === 'Bảo lưu' || target.trangthai === 'Đã hủy';
  const becomesActive = params.trangthaiMoi === 'Đang học';

  let deltaSeat = 0;
  if (wasActive && becomesInactiveSeat) {
    deltaSeat = -1;
  } else if (wasInactiveSeat && becomesActive) {
    const cls = db.LOPHOC.find((l) => l.malop === target.malop);
    if (cls && cls.siso_hientai >= cls.siso_toida) {
      return {
        nextDb: db,
        result: {
          success: false,
          message: `Lớp ${target.malop} hiện đã đủ sĩ số (${cls.siso_hientai}/${cls.siso_toida}), không thể kích hoạt lại phiếu ghi danh.`,
        },
      };
    }
    deltaSeat = 1;
  }

  const updated: GhiDanh = {
    ...target,
    trangthai: params.trangthaiMoi,
    ghichu: params.ghichu?.trim() || `${target.ghichu} | Cập nhật: ${params.trangthaiMoi}`,
  };

  const nextLopHoc =
    deltaSeat === 0
      ? db.LOPHOC
      : db.LOPHOC.map((l) =>
          l.malop === target.malop
            ? { ...l, siso_hientai: Math.max(0, l.siso_hientai + deltaSeat) }
            : l,
        );

  return {
    nextDb: {
      ...db,
      GHIDANH: db.GHIDANH.map((g) => (g.maghidanh === params.maghidanh ? updated : g)),
      LOPHOC: nextLopHoc,
    },
    result: {
      success: true,
      message: `Đã chuyển phiếu ${params.maghidanh} sang "${params.trangthaiMoi}"${
        deltaSeat < 0
          ? ' và tự động giảm sĩ số lớp (-1 chỗ trống được hoàn trả).'
          : deltaSeat > 0
            ? ' và tự động tăng sĩ số lớp (+1).'
            : '.'
      }`,
      data: updated,
    },
  };
}
