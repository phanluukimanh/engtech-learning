// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/services/lmsService.ts
// Mô tả: Xử lý nghiệp vụ Chức năng 5, 6, 7 (BM-02 Phần B & BM-06) -
//        Cập nhật Bài học & Đa file Tài liệu theo buổi (TAILIEU_BAIHOC chuẩn 1NF),
//        Giao Bài tập (BAITAP gắn mabaihoc), Nộp / Nộp lại bài trực tuyến (BAINOP_HV),
//        Tính động trạng thái 'Quá hạn' (LEFT JOIN) & Ghi Nhận xét sửa bài chi tiết (nhanxet_gv)
// =============================================================================

import {
  BaiHocLop,
  BaiNopHocVien,
  BaiTap,
  DatabaseSchema16Tables,
  LoaiFileTaiLieu,
  TaiLieuBaiHoc,
  TrangThaiNopHienThi,
  TrangThaiNopLuuTru,
} from '../types/database';
import { ServiceResult } from './consultationService';

export interface StudentSubmissionRosterItem {
  mabaitap: string;
  malop: string;
  mahv: string;
  hoten: string;
  sodienthoai: string;
  mabainop: string | null;
  ngaynop: string | null;
  file_bailam: string | null;
  ghichu_nop: string | null;
  trangthai_hienthi: TrangThaiNopHienThi; // 'Đúng hạn' | 'Trễ hạn' | 'Quá hạn' | 'Chưa nộp (Còn hạn)'
  nhanxet_gv: string | null;
  ngaynhanxet: string | null;
  canResubmit: boolean; // true khi nhanxet_gv === null
}

/**
 * Chức năng 5 (BM-02 Phần B & BR02, BR12): Giảng viên cập nhật nội dung buổi học của lớp (BAIHOC_LOP)
 * và đăng tải một hoặc nhiều tệp học liệu đính kèm vào TAILIEU_BAIHOC (Exclusive Arc: makhung=null, mabaihoc=PK)
 */
export function updateClassLessonAndAddMaterials(
  db: DatabaseSchema16Tables,
  params: {
    mabaihoc: string;
    magv_thuchien?: string;
    tenbaihoc: string;
    tomtat_noidung: string;
    ngayhoc_thucte?: string | null;
    newFiles?: { ten_file: string; loai_file: LoaiFileTaiLieu; duongdan_file?: string }[];
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<BaiHocLop> } {
  const lesson = db.BAIHOC_LOP.find((b) => b.mabaihoc === params.mabaihoc);
  if (!lesson) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy buổi học ${params.mabaihoc}.` },
    };
  }

  const cls = db.LOPHOC.find((l) => l.malop === lesson.malop);
  if (params.magv_thuchien && cls && cls.magv !== params.magv_thuchien) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Vi phạm BR12: Chỉ Giảng viên phụ trách lớp ${lesson.malop} (${cls.magv}) mới có quyền cập nhật bài học và đăng tài liệu cho lớp này.`,
      },
    };
  }

  if (!params.tenbaihoc.trim()) {
    return {
      nextDb: db,
      result: { success: false, message: 'Tên bài học không được để trống.' },
    };
  }

  const updatedLesson: BaiHocLop = {
    ...lesson,
    tenbaihoc: params.tenbaihoc.trim(),
    tomtat_noidung: params.tomtat_noidung.trim(),
    ngayhoc_thucte:
      params.ngayhoc_thucte !== undefined ? params.ngayhoc_thucte : lesson.ngayhoc_thucte,
  };

  const addedDocs: TaiLieuBaiHoc[] = (params.newFiles || []).map((f, idx) => ({
    matailieu: `TL-LOP-${Date.now()}-${idx + 1}`,
    makhung: null, // Exclusive Arc chuẩn 1NF: tài liệu gắn với buổi học thực tế của lớp
    mabaihoc: lesson.mabaihoc,
    ten_file: f.ten_file.trim(),
    loai_file: f.loai_file,
    duongdan_file: f.duongdan_file || `/files/lop/${lesson.malop}/${f.ten_file.trim()}`,
    ngaytao: new Date().toISOString().slice(0, 19).replace('T', ' '),
  }));

  return {
    nextDb: {
      ...db,
      BAIHOC_LOP: db.BAIHOC_LOP.map((b) =>
        b.mabaihoc === lesson.mabaihoc ? updatedLesson : b,
      ),
      TAILIEU_BAIHOC: [...db.TAILIEU_BAIHOC, ...addedDocs],
    },
    result: {
      success: true,
      message: `Đã cập nhật Buổi ${lesson.buoithu} (${lesson.mabaihoc}) của lớp ${lesson.malop} và đính kèm thêm ${addedDocs.length} tệp học liệu.`,
      data: updatedLesson,
    },
  };
}

/**
 * Chức năng 6 (BM-06 Phần A): Giảng viên tạo và giao Bài tập rèn luyện theo buổi học
 * Chuẩn 3NF: BAITAP chỉ nối trực tiếp mabaihoc -> BAIHOC_LOP (không lưu malop thừa)
 */
export function createAssignment(
  db: DatabaseSchema16Tables,
  params: {
    mabaitap?: string;
    mabaihoc: string;
    magv_thuchien?: string;
    tenbaitap: string;
    loai_baitap: string;
    noidung_yeucau: string;
    file_debai?: string | null;
    ngaygiao?: string;
    hannop: string; // YYYY-MM-DD HH:mm:ss
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<BaiTap> } {
  const lesson = db.BAIHOC_LOP.find((b) => b.mabaihoc === params.mabaihoc);
  if (!lesson) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy buổi học ${params.mabaihoc}.` },
    };
  }

  const cls = db.LOPHOC.find((l) => l.malop === lesson.malop);
  if (params.magv_thuchien && cls && cls.magv !== params.magv_thuchien) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Vi phạm BR12: Chỉ Giảng viên phụ trách lớp ${lesson.malop} (${cls.magv}) mới được giao bài tập cho lớp này.`,
      },
    };
  }

  if (!params.tenbaitap.trim() || !params.noidung_yeucau.trim() || !params.hannop.trim()) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vui lòng nhập đầy đủ Tên bài tập, Nội dung yêu cầu và Hạn chót nộp bài (Deadline).',
      },
    };
  }

  const ngaygiao =
    params.ngaygiao?.trim() || new Date().toISOString().slice(0, 19).replace('T', ' ');
  if (params.hannop.trim() < ngaygiao) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Hạn nộp bài (${params.hannop}) phải lớn hơn hoặc bằng thời điểm giao bài (${ngaygiao}).`,
      },
    };
  }

  const mabaitap =
    params.mabaitap?.trim() ||
    `BT-${lesson.malop.replace(/[^A-Z0-9]/g, '')}-${String(lesson.buoithu).padStart(2, '0')}-${db.BAITAP.length + 1}`;

  const newAssignment: BaiTap = {
    mabaitap,
    mabaihoc: params.mabaihoc,
    tenbaitap: params.tenbaitap.trim(),
    loai_baitap: params.loai_baitap.trim() || 'Bài tập rèn luyện theo buổi',
    noidung_yeucau: params.noidung_yeucau.trim(),
    file_debai: params.file_debai?.trim() || null,
    ngaygiao,
    hannop: params.hannop.trim(),
  };

  return {
    nextDb: {
      ...db,
      BAITAP: [...db.BAITAP, newAssignment],
    },
    result: {
      success: true,
      message: `Đã phát hành bài tập "${newAssignment.tenbaitap}" (${mabaitap}) cho Buổi ${lesson.buoithu} lớp ${lesson.malop}.`,
      data: newAssignment,
    },
  };
}

/**
 * Chức năng 6 (BM-06 Phần B - BR12, BR13, BR14): Học viên nộp hoặc nộp lại file bài làm trực tuyến
 * - Cho phép nộp lại / ghi đè file mới khi giảng viên chưa chấm nhận xét (nhanxet_gv === null)
 * - Khóa nộp lại nếu giảng viên đã lưu nhanxet_gv (BR14)
 * - Tự động đối chiếu ngaynop với hannop để gắn 'Đúng hạn' hoặc 'Trễ hạn' (BR13)
 */
export function submitOrResubmitAssignment(
  db: DatabaseSchema16Tables,
  params: {
    mabaitap: string;
    mahv: string;
    file_bailam: string;
    ghichu_nop?: string;
    ngaynop_override?: string; // Dùng khi kiểm thử kịch bản Đúng hạn / Trễ hạn
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<BaiNopHocVien> } {
  const assignment = db.BAITAP.find((bt) => bt.mabaitap === params.mabaitap);
  if (!assignment) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy bài tập ${params.mabaitap}.` },
    };
  }

  const lesson = db.BAIHOC_LOP.find((b) => b.mabaihoc === assignment.mabaihoc);
  if (!lesson) {
    return {
      nextDb: db,
      result: { success: false, message: 'Không tìm thấy buổi học gắn với bài tập này.' },
    };
  }

  // BR12: Kiểm tra học viên có phiếu ghi danh hiệu lực trong lớp của bài tập
  const enrollment = db.GHIDANH.find(
    (g) =>
      g.mahv === params.mahv &&
      g.malop === lesson.malop &&
      (g.trangthai === 'Đang học' || g.trangthai === 'Hoàn thành'),
  );
  if (!enrollment) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Vi phạm BR12: Học viên ${params.mahv} không thuộc danh sách ghi danh hợp lệ của lớp ${lesson.malop}.`,
      },
    };
  }

  if (!params.file_bailam.trim()) {
    return {
      nextDb: db,
      result: { success: false, message: 'Vui lòng chọn tệp bài làm để tải lên.' },
    };
  }

  const existingSubmission = db.BAINOP_HV.find(
    (bn) => bn.mabaitap === params.mabaitap && bn.mahv === params.mahv,
  );

  // BR14: Nếu giảng viên đã chấm nhận xét (nhanxet_gv !== null) thì khóa không cho nộp lại
  if (existingSubmission && existingSubmission.nhanxet_gv !== null) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Vi phạm BR14: Bài nộp ${existingSubmission.mabainop} đã được Giảng viên chấm và ghi nhận xét sửa bài, không thể nộp lại hoặc ghi đè file.`,
      },
    };
  }

  const ngaynop =
    params.ngaynop_override?.trim() ||
    new Date().toISOString().slice(0, 19).replace('T', ' ');

  // BR13: Tự động phân loại 'Đúng hạn' (ngaynop <= hannop) hoặc 'Trễ hạn' (ngaynop > hannop)
  const trangthai_nop: TrangThaiNopLuuTru =
    ngaynop <= assignment.hannop ? 'Đúng hạn' : 'Trễ hạn';

  const record: BaiNopHocVien = {
    mabainop:
      existingSubmission?.mabainop ||
      `BN-2026-${String(db.BAINOP_HV.length + 1).padStart(3, '0')}`,
    mabaitap: params.mabaitap,
    mahv: params.mahv,
    ngaynop,
    file_bailam: params.file_bailam.trim(),
    ghichu_nop: params.ghichu_nop?.trim() || '',
    trangthai_nop,
    nhanxet_gv: null,
    ngaynhanxet: null,
  };

  const nextSubmissions = existingSubmission
    ? db.BAINOP_HV.map((bn) => (bn.mabainop === record.mabainop ? record : bn))
    : [...db.BAINOP_HV, record];

  return {
    nextDb: {
      ...db,
      BAINOP_HV: nextSubmissions,
    },
    result: {
      success: true,
      message: existingSubmission
        ? `Đã nộp lại (ghi đè file mới) cho bài tập ${params.mabaitap} thành công! Trạng thái tự động xác định: "${trangthai_nop}".`
        : `Đã nộp bài tập ${params.mabaitap} thành công! Trạng thái tự động xác định: "${trangthai_nop}".`,
      data: record,
    },
  };
}

/**
 * BR13: Truy vấn danh sách tình trạng nộp bài của toàn bộ học viên đang học trong lớp
 * thông qua phép nối GHIDANH (trangthai='Đang học') LEFT JOIN BAINOP_HV
 * để tự động tính động trạng thái 'Quá hạn' cho học viên chưa nộp khi thời gian hiện tại > hannop
 */
export function getAssignmentRosterWithDynamicStatus(
  db: DatabaseSchema16Tables,
  mabaitap: string,
  referenceNow: string = '2026-11-26 15:00:00',
): StudentSubmissionRosterItem[] {
  const assignment = db.BAITAP.find((bt) => bt.mabaitap === mabaitap);
  if (!assignment) return [];

  const lesson = db.BAIHOC_LOP.find((b) => b.mabaihoc === assignment.mabaihoc);
  if (!lesson) return [];

  const activeEnrollments = db.GHIDANH.filter(
    (g) => g.malop === lesson.malop && g.trangthai === 'Đang học',
  );

  return activeEnrollments.map((enr) => {
    const student = db.HOCVIEN.find((h) => h.mahv === enr.mahv);
    const sub = db.BAINOP_HV.find(
      (bn) => bn.mabaitap === mabaitap && bn.mahv === enr.mahv,
    );

    let trangthai_hienthi: TrangThaiNopHienThi;
    if (sub) {
      trangthai_hienthi = sub.trangthai_nop; // 'Đúng hạn' | 'Trễ hạn'
    } else {
      trangthai_hienthi =
        referenceNow > assignment.hannop ? 'Quá hạn' : 'Chưa nộp (Còn hạn)';
    }

    return {
      mabaitap,
      malop: lesson.malop,
      mahv: enr.mahv,
      hoten: student?.hoten || enr.mahv,
      sodienthoai: student?.sodienthoai || '',
      mabainop: sub?.mabainop || null,
      ngaynop: sub?.ngaynop || null,
      file_bailam: sub?.file_bailam || null,
      ghichu_nop: sub?.ghichu_nop || null,
      trangthai_hienthi,
      nhanxet_gv: sub?.nhanxet_gv || null,
      ngaynhanxet: sub?.ngaynhanxet || null,
      canResubmit: !sub || sub.nhanxet_gv === null,
    };
  });
}

/**
 * Chức năng 7 (BM-06 Phần B - BR14): Giảng viên chấm bài và ghi Nhận xét / Sửa bài chi tiết (nhanxet_gv)
 * Không sử dụng điểm số định lượng; sau khi lưu nhanxet_gv sẽ khóa quyền nộp lại của bài nộp đó
 */
export function saveTeacherFeedback(
  db: DatabaseSchema16Tables,
  params: {
    mabainop: string;
    magv_thuchien?: string;
    nhanxet_gv: string;
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<BaiNopHocVien> } {
  const submission = db.BAINOP_HV.find((bn) => bn.mabainop === params.mabainop);
  if (!submission) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy bài nộp ${params.mabainop}.` },
    };
  }

  const assignment = db.BAITAP.find((bt) => bt.mabaitap === submission.mabaitap);
  const lesson = assignment
    ? db.BAIHOC_LOP.find((b) => b.mabaihoc === assignment.mabaihoc)
    : undefined;
  const cls = lesson ? db.LOPHOC.find((l) => l.malop === lesson.malop) : undefined;

  if (params.magv_thuchien && cls && cls.magv !== params.magv_thuchien) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Vi phạm BR12: Chỉ Giảng viên phụ trách lớp ${cls.malop} (${cls.magv}) mới được ghi nhận xét sửa bài cho học viên lớp này.`,
      },
    };
  }

  if (!params.nhanxet_gv.trim()) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vi phạm BR14: Nội dung Nhận xét / Sửa bài chi tiết (nhanxet_gv) không được để trống.',
      },
    };
  }

  const updated: BaiNopHocVien = {
    ...submission,
    nhanxet_gv: params.nhanxet_gv.trim(),
    ngaynhanxet: new Date().toISOString().slice(0, 19).replace('T', ' '),
  };

  return {
    nextDb: {
      ...db,
      BAINOP_HV: db.BAINOP_HV.map((bn) => (bn.mabainop === params.mabainop ? updated : bn)),
    },
    result: {
      success: true,
      message: `Đã lưu Nhận xét sửa bài chi tiết cho bài nộp ${params.mabainop} (Học viên ${submission.mahv}).`,
      data: updated,
    },
  };
}
