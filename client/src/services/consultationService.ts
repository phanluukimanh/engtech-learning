// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/services/consultationService.ts
// Mô tả: Xử lý nghiệp vụ Chức năng 1 (Biểu mẫu BM-01) - Khách Đăng ký Tư vấn trên Web,
//        Nhân viên Giáo vụ liên hệ qua Zalo/Facebook/SĐT/Email, ghi chú & chuyển đổi Học viên
// =============================================================================

import {
  DangKyTuVan,
  DatabaseSchema16Tables,
  HocVien,
  KenhLienLac,
  NguoiDung,
  TrangThaiTuVan,
} from '../types/database';

export interface CreateConsultationInput {
  hoten: string;
  sodienthoai?: string | null;
  email?: string | null;
  facebook_zalo?: string | null;
  nhucau: DangKyTuVan['nhucau'];
  makhoahoc_quantam: string;
  magiaidoan_quantam?: string | null;
  noidung_cauhoi: string;
}

export interface ServiceResult<T> {
  success: boolean;
  message: string;
  data?: T;
  warning?: string | null;
}

function nowDateTimeStr(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours(),
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function todayDateStr(): string {
  return nowDateTimeStr().slice(0, 10);
}

/**
 * BR11: Khách truy cập Web gửi Phiếu Đăng ký Tư vấn (BM-01)
 * Bắt buộc nhập Họ tên và ít nhất 01 kênh liên hệ (SĐT, Email, hoặc Facebook/Zalo)
 */
export function submitConsultationRequest(
  db: DatabaseSchema16Tables,
  input: CreateConsultationInput,
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<DangKyTuVan> } {
  const hoten = input.hoten.trim();
  const sdt = input.sodienthoai?.trim() || null;
  const email = input.email?.trim() || null;
  const fbZalo = input.facebook_zalo?.trim() || null;

  if (!hoten) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vi phạm BR11: Vui lòng nhập Họ tên người đăng ký tư vấn.',
      },
    };
  }

  // Ràng buộc CHECK mức CSDL: sodienthoai IS NOT NULL OR email IS NOT NULL OR facebook_zalo IS NOT NULL
  if (!sdt && !email && !fbZalo) {
    return {
      nextDb: db,
      result: {
        success: false,
        message:
          'Vi phạm BR11 (CK_TUVAN_IT_NHAT_1_KENH): Vui lòng cung cấp ít nhất 01 kênh liên hệ (Số điện thoại, Email hoặc Facebook / Zalo) để Nhân viên Giáo vụ liên hệ lại.',
      },
    };
  }

  const kh = db.KHOAHOC.find((k) => k.makhoahoc === input.makhoahoc_quantam);
  if (!kh) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Khóa học quan tâm không tồn tại trong danh mục 02 khóa học của Trung tâm.',
      },
    };
  }

  const nextNum = db.DANGKY_TUVAN.length + 8;
  const maphieu = `TV-2026-${String(nextNum).padStart(3, '0')}`;

  const newRecord: DangKyTuVan = {
    maphieu,
    ngaygui: nowDateTimeStr(),
    hoten,
    sodienthoai: sdt,
    email,
    facebook_zalo: fbZalo,
    nhucau: input.nhucau,
    makhoahoc_quantam: input.makhoahoc_quantam,
    magiaidoan_quantam: input.magiaidoan_quantam || null,
    noidung_cauhoi: input.noidung_cauhoi.trim() || 'Cần tư vấn lộ trình và lịch khai giảng gần nhất.',
    trangthai: 'Chờ liên lạc',
    manv_giaovu: null,
    kenh_lienlac: null,
    ngaylienlac: null,
    ghichu_tuvan: null,
    mahv_chuyendoi: null,
  };

  return {
    nextDb: {
      ...db,
      DANGKY_TUVAN: [newRecord, ...db.DANGKY_TUVAN],
    },
    result: {
      success: true,
      message: `Đã tiếp nhận Phiếu đăng ký tư vấn mã ${maphieu} (Trạng thái: Chờ liên lạc). Nhân viên Giáo vụ sẽ chủ động liên hệ lại qua kênh bạn đã cung cấp.`,
      data: newRecord,
    },
  };
}

/**
 * Lọc danh sách phiếu đăng ký tư vấn theo trạng thái, khóa học, giai đoạn và từ khóa
 */
export function filterConsultations(
  db: DatabaseSchema16Tables,
  filters: {
    trangthai?: TrangThaiTuVan | 'ALL';
    makhoahoc?: string | 'ALL';
    magiaidoan?: string | 'ALL';
    keyword?: string;
  },
): DangKyTuVan[] {
  return db.DANGKY_TUVAN.filter((item) => {
    if (filters.trangthai && filters.trangthai !== 'ALL' && item.trangthai !== filters.trangthai) {
      return false;
    }
    if (
      filters.makhoahoc &&
      filters.makhoahoc !== 'ALL' &&
      item.makhoahoc_quantam !== filters.makhoahoc
    ) {
      return false;
    }
    if (
      filters.magiaidoan &&
      filters.magiaidoan !== 'ALL' &&
      item.magiaidoan_quantam !== filters.magiaidoan
    ) {
      return false;
    }
    if (filters.keyword && filters.keyword.trim() !== '') {
      const kw = filters.keyword.toLowerCase().trim();
      const haystack = `${item.maphieu} ${item.hoten} ${item.sodienthoai || ''} ${
        item.email || ''
      } ${item.facebook_zalo || ''} ${item.noidung_cauhoi}`.toLowerCase();
      if (!haystack.includes(kw)) return false;
    }
    return true;
  });
}

/**
 * BR11: Nhân viên Giáo vụ liên hệ tư vấn qua Zalo / Facebook / SĐT / Email,
 * ghi nhận ghichu_tuvan và cập nhật trạng thái sang 'Đã liên lạc'
 */
export function markConsultationContacted(
  db: DatabaseSchema16Tables,
  params: {
    maphieu: string;
    manv_giaovu: string;
    kenh_lienlac: KenhLienLac;
    ghichu_tuvan: string;
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<DangKyTuVan> } {
  const target = db.DANGKY_TUVAN.find((p) => p.maphieu === params.maphieu);
  if (!target) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy phiếu tư vấn ${params.maphieu}.` },
    };
  }

  if (!params.ghichu_tuvan.trim()) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vui lòng nhập Ghi chú kết quả tư vấn (ghichu_tuvan) trước khi xác nhận Đã liên lạc.',
      },
    };
  }

  const updated: DangKyTuVan = {
    ...target,
    trangthai: 'Đã liên lạc',
    manv_giaovu: params.manv_giaovu,
    kenh_lienlac: params.kenh_lienlac,
    ngaylienlac: nowDateTimeStr(),
    ghichu_tuvan: params.ghichu_tuvan.trim(),
  };

  return {
    nextDb: {
      ...db,
      DANGKY_TUVAN: db.DANGKY_TUVAN.map((p) => (p.maphieu === params.maphieu ? updated : p)),
    },
    result: {
      success: true,
      message: `Đã cập nhật phiếu ${params.maphieu} sang trạng thái "Đã liên lạc" qua kênh ${params.kenh_lienlac}.`,
      data: updated,
    },
  };
}

/**
 * Chuyển đổi từ Phiếu Đăng ký Tư vấn (DANGKY_TUVAN) sang Hồ sơ Học viên (HOCVIEN),
 * đồng thời Trung tâm cấp tài khoản NGUOIDUNG (gửi qua Email của học viên)
 * và xếp học viên vào Lớp học đã đăng ký (GHIDANH).
 */
export function convertConsultationToStudent(
  db: DatabaseSchema16Tables,
  params: {
    maphieu: string;
    sodienthoai: string;
    email?: string;
    malop?: string;
    manv_giaovu?: string;
    ngaysinh?: string;
    gioitinh?: 'Nam' | 'Nữ';
    diachi?: string;
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<HocVien> } {
  const phieu = db.DANGKY_TUVAN.find((p) => p.maphieu === params.maphieu);
  if (!phieu) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy phiếu tư vấn ${params.maphieu}.` },
    };
  }

  if (phieu.mahv_chuyendoi) {
    const existing = db.HOCVIEN.find((h) => h.mahv === phieu.mahv_chuyendoi);
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Phiếu ${params.maphieu} đã được cấp tài khoản Học viên ${phieu.mahv_chuyendoi} trước đó.`,
        data: existing,
      },
    };
  }

  const sdt = (params.sodienthoai || phieu.sodienthoai || '').trim();
  const email = (params.email || phieu.email || '').trim().toLowerCase();
  if (!sdt) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Hồ sơ Học viên bắt buộc phải có Số điện thoại liên hệ.',
      },
    };
  }
  if (!email) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vui lòng nhập Email của học viên để Trung tâm khởi tạo và cấp tài khoản đăng nhập khóa học.',
      },
    };
  }

  const dupEmailStudent = db.HOCVIEN.find(
    (h) => (h.email || '').trim().toLowerCase() === email,
  );
  if (dupEmailStudent) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Vi phạm UQ_HOCVIEN_EMAIL: Email "${email}" đã được đăng ký cho Học viên ${dupEmailStudent.mahv} (${dupEmailStudent.hoten}). Nếu học viên muốn đăng ký thêm lớp mới, vui lòng chuyển sang mục "Hồ sơ Học viên & Ghi danh Xếp lớp" để xếp lớp cho ${dupEmailStudent.mahv}.`,
      },
    };
  }

  // Xác định lớp học sẽ ghi danh cho học viên
  const targetClass =
    (params.malop ? db.LOPHOC.find((l) => l.malop === params.malop) : undefined) ||
    db.LOPHOC.find(
      (l) =>
        l.magiaidoan === phieu.magiaidoan_quantam &&
        (l.trangthai === 'Đang tuyển sinh' || l.trangthai === 'Đang học') &&
        l.siso_hientai < l.siso_toida,
    ) ||
    db.LOPHOC.find(
      (l) =>
        (l.trangthai === 'Đang tuyển sinh' || l.trangthai === 'Đang học') &&
        l.siso_hientai < l.siso_toida,
    );

  if (!targetClass) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vui lòng chọn một lớp học còn chỗ trống để xếp lớp cho Học viên khi cấp tài khoản.',
      },
    };
  }

  if (targetClass.siso_hientai >= targetClass.siso_toida) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Lớp ${targetClass.malop} đã đủ sĩ số (${targetClass.siso_hientai}/${targetClass.siso_toida}). Vui lòng chọn lớp khác còn chỗ trống.`,
      },
    };
  }

  const dupStudent = db.HOCVIEN.find((h) => h.sodienthoai === sdt);
  const warningMsg = dupStudent
    ? `Lưu ý: Số điện thoại ${sdt} đang trùng với học viên ${dupStudent.mahv} (${dupStudent.hoten}).`
    : null;

  const nextIdx = db.HOCVIEN.length + 17;
  const mahv = `HV${String(nextIdx).padStart(3, '0')}`;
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
    hoten: phieu.hoten,
    ngaysinh: params.ngaysinh || '2004-01-01',
    gioitinh: params.gioitinh || 'Nam',
    sodienthoai: sdt,
    email,
    diachi: params.diachi || 'TP. Hồ Chí Minh',
    ngaytao: todayDateStr(),
  };

  const nextGhiDanhIdx = db.GHIDANH.length + 120;
  const maghidanh = `GD-2026-${String(nextGhiDanhIdx).padStart(4, '0')}`;
  const newEnrollment = {
    maghidanh,
    ngaydangky: todayDateStr(),
    mahv,
    malop: targetClass.malop,
    manv_giaovu: params.manv_giaovu || phieu.manv_giaovu || 'NV01',
    trangthai: 'Đang học' as const,
    ghichu: `Cấp tài khoản từ phiếu tư vấn ${phieu.maphieu} & xếp vào lớp ${targetClass.malop} (Email TK: ${email}).`,
  };

  const updatedPhieu: DangKyTuVan = {
    ...phieu,
    email,
    sodienthoai: sdt,
    trangthai: 'Đã liên lạc',
    manv_giaovu: params.manv_giaovu || phieu.manv_giaovu || 'NV01',
    kenh_lienlac: phieu.kenh_lienlac || 'Email',
    ngaylienlac: phieu.ngaylienlac || nowDateTimeStr(),
    ghichu_tuvan:
      phieu.ghichu_tuvan ||
      `Đã tư vấn khóa học, xếp vào lớp ${targetClass.malop} và gửi thông tin tài khoản qua email ${email}.`,
    mahv_chuyendoi: mahv,
  };

  return {
    nextDb: {
      ...db,
      NGUOIDUNG: [...db.NGUOIDUNG, newAccount],
      HOCVIEN: [...db.HOCVIEN, newStudent],
      GHIDANH: [newEnrollment, ...db.GHIDANH],
      LOPHOC: db.LOPHOC.map((l) =>
        l.malop === targetClass.malop ? { ...l, siso_hientai: l.siso_hientai + 1 } : l,
      ),
      DANGKY_TUVAN: db.DANGKY_TUVAN.map((p) => (p.maphieu === params.maphieu ? updatedPhieu : p)),
    },
    result: {
      success: true,
      message: `✓ Đã tạo tài khoản Học viên ${mahv} (${newStudent.hoten}) từ Email "${email}" do học viên cung cấp và xếp vào lớp ${targetClass.malop} (${targetClass.tenlop}). Học viên đăng nhập bằng Email này với mật khẩu ban đầu 123456, sau đó tự đổi mật khẩu trong mục Thông tin cá nhân.`,
      data: newStudent,
      warning: warningMsg,
    },
  };
}
