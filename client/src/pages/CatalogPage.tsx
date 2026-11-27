// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/CatalogPage.tsx
// Mô tả: Giao diện Phân hệ 1 (Chức năng 2 - BM-02, BM-03, BM-04: Input F1, F4 & Output R2, R3, R4)
//        - Quản lý đúng 02 Khóa học (KH-ENG, KH-THCB) & 03 Giai đoạn / Lộ trình (GIAIDOAN_LOTRINH)
//        - Quản lý Khung Bài học chuẩn (KHUNG_BAIHOC) & Kho Tài liệu đa file 1NF (TAILIEU_BAIHOC)
//        - Quản lý Phòng học cố định (PHONG_LT / PHONG_MAY), Ca học cố định, Giảng viên & Tài khoản
// =============================================================================

import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Building2,
  Clock,
  GraduationCap,
  ShieldCheck,
  FilePlus,
  Paperclip,
  Lock,
  Unlock,
  KeyRound,
} from 'lucide-react';
import {
  CacThuHoc,
  ChuyenMonGV,
  DatabaseSchema16Tables,
  KyNangTrongTam,
  LoaiFileTaiLieu,
  LoaiPhong,
  VaiTroNguoiDung,
} from '../types/database';
import {
  createSystemUserAccount,
  createTeacherWithAccount,
  saveFixedRoom,
  saveFixedShift,
  saveSyllabusLessonWithMaterials,
  toggleUserAccountStatus,
} from '../services/catalogService';
import { SHA256_DEFAULT_123456, uploadRealFileToServer } from '../services/authService';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
  initialTab?: 'BM02' | 'BM03' | 'BM04' | 'USERS';
}

export default function CatalogPage({ db, updateDb, initialTab = 'BM02' }: Props) {
  const [activeTab, setActiveTab] = useState<'BM02' | 'BM03' | 'BM04' | 'USERS'>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);
  const [selectedStage, setSelectedStage] = useState('GD-ENG-450');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Form thêm bài học khung + đa file tài liệu gốc (BM-02 Phần B)
  const [buoithu, setBuoithu] = useState(5);
  const [tenbaihoc, setTenbaihoc] = useState('');
  const [kynang, setKynang] = useState<KyNangTrongTam>('Listening');
  const [tomtat, setTomtat] = useState('');
  const [file1Name, setFile1Name] = useState('Audio_Listening_Sample.mp3');
  const [file1Type, setFile1Type] = useState<LoaiFileTaiLieu>('.mp3');
  const [file2Name, setFile2Name] = useState('Handout_BaiHoc_ChuDe.pdf');
  const [file2Type, setFile2Type] = useState<LoaiFileTaiLieu>('.pdf');

  // Form Phòng học & Ca học (BM-03)
  const [maphong, setMaphong] = useState('P103');
  const [tenphong, setTenphong] = useState('Phòng Lý thuyết 103 (Tầng 1)');
  const [loaiphong, setLoaiphong] = useState<LoaiPhong>('PHONG_LT');
  const [succhua, setSucchua] = useState(25);

  const [macahoc, setMacahoc] = useState('CA-357-CHIEU');
  const [tencahoc, setTencahoc] = useState('Ca Chiều Thứ 3-5-7 (14:00–16:00)');
  const [cacthu, setCacthu] = useState<CacThuHoc>('3-5-7');
  const [khunggio, setKhunggio] = useState('14:00–16:00');

  // Form Giảng viên (BM-04)
  const [magv, setMagv] = useState('GV004');
  const [hotenGv, setHotenGv] = useState('');
  const [sdtGv, setSdtGv] = useState('');
  const [emailGv, setEmailGv] = useState('');
  const [chuyenmon, setChuyenmon] = useState<ChuyenMonGV>('TIENG_ANH');
  const [bangcap, setBangcap] = useState('Thạc sĩ TESOL, Chứng chỉ TOEIC 960/990');

  // Form Tài khoản & Nhân viên Giáo vụ
  const [newUsername, setNewUsername] = useState('');
  const [newRole, setNewRole] = useState<VaiTroNguoiDung>('GIAO_VU');
  const [newGvCode, setNewGvCode] = useState('NV03');
  const [newGvName, setNewGvName] = useState('');
  const [newGvPhone, setNewGvPhone] = useState('');
  const [newGvEmail, setNewGvEmail] = useState('');

  // Form thêm/cập nhật Lộ trình đào tạo (GIAIDOAN_LOTRINH)
  const [newStageCode, setNewStageCode] = useState('');
  const [newStageCourse, setNewStageCourse] = useState('KH-ENG');
  const [newStageName, setNewStageName] = useState('');
  const [newStageTarget, setNewStageTarget] = useState('TOEIC 550+');
  const [newStageSessions, setNewStageSessions] = useState(24);

  const stageLessons = db.KHUNG_BAIHOC.filter((k) => k.magiaidoan === selectedStage).sort(
    (a, b) => a.buoithu - b.buoithu,
  );

  const handleSaveSyllabus = (e: React.FormEvent) => {
    e.preventDefault();
    const files = [
      file1Name.trim() ? { ten_file: file1Name, loai_file: file1Type } : null,
      file2Name.trim() ? { ten_file: file2Name, loai_file: file2Type } : null,
    ].filter(Boolean) as { ten_file: string; loai_file: LoaiFileTaiLieu }[];

    const { nextDb, result } = saveSyllabusLessonWithMaterials(db, {
      magiaidoan: selectedStage,
      buoithu: Number(buoithu),
      tenbaihoc,
      kynang_trongtam: kynang,
      tomtat_noidung: tomtat,
      files,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setTenbaihoc('');
      setTomtat('');
      setBuoithu((b) => b + 1);
    }
  };

  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextDb, result } = saveFixedRoom(db, {
      maphong: maphong.toUpperCase(),
      tenphong,
      loaiphong,
      succhua: Number(succhua),
      trangthai: 'Hoạt động',
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) updateDb(() => nextDb);
  };

  const handleSaveShift = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextDb, result } = saveFixedShift(db, {
      macahoc: macahoc.toUpperCase(),
      tencahoc,
      cacthu,
      khunggio,
      sobuoi_tuan: 3,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) updateDb(() => nextDb);
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextDb, result } = createTeacherWithAccount(db, {
      magv: magv.toUpperCase(),
      hoten: hotenGv,
      ngaysinh: '1992-04-15',
      gioitinh: 'Nữ',
      sodienthoai: sdtGv,
      email: emailGv || `${magv.toLowerCase()}@trungtam.edu.vn`,
      chuyenmon,
      bangcap,
      trangthai: 'Đang dạy',
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setHotenGv('');
      setSdtGv('');
    }
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextDb, result } = createSystemUserAccount(db, {
      tendangnhap: newUsername,
      vaitro: newRole,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setNewUsername('');
    }
  };

  const handleCreateGiaoVuStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGvCode.trim() || !newGvName.trim() || !newGvPhone.trim()) {
      setFeedback({
        ok: false,
        msg: 'Vui lòng nhập đầy đủ Mã Giáo vụ, Họ tên và Số điện thoại.',
      });
      return;
    }
    const code = newGvCode.trim().toUpperCase();
    if (db.NHANVIEN_GIAOVU.some((nv) => nv.manv_giaovu === code)) {
      setFeedback({ ok: false, msg: `Mã nhân viên Giáo vụ ${code} đã tồn tại.` });
      return;
    }
    const mand = `ND-GVU-${code}`;
    const uname = `giaovu.${code.toLowerCase()}`;
    updateDb((prev) => ({
      ...prev,
      NGUOIDUNG: [
        ...prev.NGUOIDUNG,
        {
          mand,
          tendangnhap: uname,
          matkhau_hash: '123456',
          vaitro: 'GIAO_VU',
          trangthai: 'Hoạt động',
        },
      ],
      NHANVIEN_GIAOVU: [
        ...prev.NHANVIEN_GIAOVU,
        {
          manv_giaovu: code,
          mand,
          hoten: newGvName.trim(),
          sodienthoai: newGvPhone.trim(),
          email: newGvEmail.trim() || `${uname}@engtech.edu.vn`,
          trangthai: 'Đang làm việc',
        },
      ],
    }));
    setFeedback({
      ok: true,
      msg: `✓ Đã tạo hồ sơ Nhân viên Giáo vụ ${newGvName} (${code}) kèm tài khoản đăng nhập "${uname}" (Mật khẩu: 123456) trên MySQL!`,
    });
    setNewGvName('');
    setNewGvPhone('');
    setNewGvEmail('');
  };

  const handleSaveStage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStageCode.trim() || !newStageName.trim()) {
      setFeedback({ ok: false, msg: 'Vui lòng nhập Mã lộ trình và Tên lộ trình.' });
      return;
    }
    const code = newStageCode.trim().toUpperCase();
    updateDb((prev) => {
      const exists = prev.GIAIDOAN_LOTRINH.some((g) => g.magiaidoan === code);
      const sameCourseCount = prev.GIAIDOAN_LOTRINH.filter(
        (g) => g.makhoahoc === newStageCourse,
      ).length;
      if (exists) {
        return {
          ...prev,
          GIAIDOAN_LOTRINH: prev.GIAIDOAN_LOTRINH.map((g) =>
            g.magiaidoan === code
              ? {
                  ...g,
                  makhoahoc: newStageCourse,
                  tenlotrinh: newStageName.trim(),
                  mucdiem_muctieu: newStageTarget.trim() || null,
                  sobuoi: Number(newStageSessions) || 24,
                }
              : g,
          ),
        };
      }
      return {
        ...prev,
        GIAIDOAN_LOTRINH: [
          ...prev.GIAIDOAN_LOTRINH,
          {
            magiaidoan: code,
            makhoahoc: newStageCourse,
            tenlotrinh: newStageName.trim(),
            loai_phanhe: newStageCourse === 'KH-ENG' ? 'GIAI_DOAN' : 'LO_TRINH_CHUAN',
            thutu: sameCourseCount + 1,
            mucdiem_muctieu: newStageTarget.trim() || null,
            sobuoi: Number(newStageSessions) || 24,
            trangthai: 'Đang áp dụng',
          },
        ],
      };
    });
    setSelectedStage(code);
    setFeedback({
      ok: true,
      msg: `✓ Đã lưu Lộ trình đào tạo "${newStageName}" (${code}) lên CSDL MySQL WampServer!`,
    });
    setNewStageCode('');
    setNewStageName('');
  };

  const handleDeleteSyllabusLesson = (makhung: string) => {
    updateDb((prev) => ({
      ...prev,
      TAILIEU_BAIHOC: prev.TAILIEU_BAIHOC.filter((t) => t.makhung !== makhung),
      KHUNG_BAIHOC: prev.KHUNG_BAIHOC.filter((k) => k.makhung !== makhung),
    }));
    setFeedback({ ok: true, msg: `Đã xóa bài học chuẩn ${makhung} khỏi đề cương.` });
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-xl border border-[#DAAD86]/60 shadow-sm">
        <button
          onClick={() => setActiveTab('BM02')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
            activeTab === 'BM02'
              ? 'bg-[#8D8741] text-white'
              : 'text-slate-700 hover:bg-[#FBEEC1]/60'
          }`}
        >
          <BookOpen className="w-4 h-4" /> 1. Khóa học, Giai đoạn/Lộ trình &amp; Khung Bài học
        </button>
        <button
          onClick={() => setActiveTab('BM03')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
            activeTab === 'BM03'
              ? 'bg-[#8D8741] text-white'
              : 'text-slate-700 hover:bg-[#FBEEC1]/60'
          }`}
        >
          <Building2 className="w-4 h-4" /> 2. Phòng học &amp; Ca học cố định
        </button>
        <button
          onClick={() => setActiveTab('BM04')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
            activeTab === 'BM04'
              ? 'bg-[#8D8741] text-white'
              : 'text-slate-700 hover:bg-[#FBEEC1]/60'
          }`}
        >
          <GraduationCap className="w-4 h-4" /> 3. Hồ sơ Giảng viên theo Tổ bộ môn
        </button>
        <button
          onClick={() => setActiveTab('USERS')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
            activeTab === 'USERS'
              ? 'bg-[#8D8741] text-white'
              : 'text-slate-700 hover:bg-[#FBEEC1]/60'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> 4. Tài khoản &amp; Phân quyền Hệ thống
        </button>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-lg border text-xs font-medium ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          {feedback.msg}
        </div>
      )}

      {/* TAB 1: BM-02 - 02 KHÓA HỌC, GIAI ĐOẠN/LỘ TRÌNH, KHUNG BÀI HỌC & TÀI LIỆU ĐA FILE 1NF */}
      {activeTab === 'BM02' && (
        <div className="space-y-6">
          {/* Phần A: Bảng KHOAHOC & GIAIDOAN_LOTRINH */}
          <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-[#4a4620]">
              Danh mục Khóa học &amp; Các Giai đoạn / Lộ trình Đào tạo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {db.GIAIDOAN_LOTRINH.map((gd) => {
                const kh = db.KHOAHOC.find((k) => k.makhoahoc === gd.makhoahoc);
                const isSelected = selectedStage === gd.magiaidoan;
                return (
                  <div
                    key={gd.magiaidoan}
                    onClick={() => setSelectedStage(gd.magiaidoan)}
                    className={`p-4 rounded-xl border cursor-pointer transition ${
                      isSelected
                        ? 'border-[#8D8741] bg-[#FBEEC1]/60 ring-1 ring-[#8D8741]'
                        : 'border-slate-200 hover:border-[#DAAD86] bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-[#8D8741]">{kh?.makhoahoc}</span>
                      <span className="px-2 py-0.5 rounded bg-[#659DBD]/15 text-[#3f7697] font-semibold">
                        {gd.loai_phanhe === 'GIAI_DOAN' ? `Giai đoạn ${gd.thutu}` : 'Lộ trình chuẩn'}
                      </span>
                    </div>
                    <div className="text-xs font-extrabold text-[#4a4620]">{gd.tenlotrinh}</div>
                    <div className="text-[11px] text-slate-600 mt-1">
                      Mã: <code>{gd.magiaidoan}</code> | Mốc đầu ra:{' '}
                      <strong>{gd.mucdiem_muctieu || 'Chuẩn CNTT Văn phòng'}</strong> | Tổng số buổi:{' '}
                      <strong>{gd.sobuoi} buổi</strong>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Form Thêm / Cập nhật Lộ trình đào tạo */}
            <form
              onSubmit={handleSaveStage}
              className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-end text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mã lộ trình *</label>
                <input
                  type="text"
                  value={newStageCode}
                  onChange={(e) => setNewStageCode(e.target.value)}
                  placeholder="VD: GD-ENG-550"
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Thuộc Khóa học</label>
                <select
                  value={newStageCourse}
                  onChange={(e) => setNewStageCourse(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white"
                >
                  {db.KHOAHOC.map((k) => (
                    <option key={k.makhoahoc} value={k.makhoahoc}>
                      {k.makhoahoc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700 mb-1">Tên Giai đoạn / Lộ trình *</label>
                <input
                  type="text"
                  value={newStageName}
                  onChange={(e) => setNewStageName(e.target.value)}
                  placeholder="VD: Luyện thi TOEIC Mốc 550+ Thực chiến"
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Số buổi &amp; Mục tiêu</label>
                <div className="grid grid-cols-2 gap-1">
                  <input
                    type="number"
                    value={newStageSessions}
                    onChange={(e) => setNewStageSessions(Number(e.target.value))}
                    className="rounded-lg border border-slate-300 px-2 py-1.5"
                    title="Tổng số buổi"
                  />
                  <input
                    type="text"
                    value={newStageTarget}
                    onChange={(e) => setNewStageTarget(e.target.value)}
                    placeholder="550+"
                    className="rounded-lg border border-slate-300 px-2 py-1.5"
                  />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full py-2 px-3 rounded-lg bg-[#8D8741] hover:bg-[#757033] text-white font-bold"
                >
                  + Lưu Lộ trình
                </button>
              </div>
            </form>
          </div>

          {/* Phần B: Khung bài học chuẩn & Kho tài liệu đa file chuẩn 1NF */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm">
              <h3 className="text-sm font-extrabold text-[#4a4620] mb-3">
                Đề cương Bài học Chuẩn &amp; Kho Học liệu Gốc của Lộ trình{' '}
                <span className="text-[#8D8741]">{selectedStage}</span>
              </h3>
              <div className="space-y-3">
                {stageLessons.map((lesson) => {
                  const files = db.TAILIEU_BAIHOC.filter((t) => t.makhung === lesson.makhung);
                  return (
                    <div
                      key={lesson.makhung}
                      className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/60 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-[#4a4620]">
                          Buổi {lesson.buoithu}: {lesson.tenbaihoc}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-[#FBEEC1] text-[#8D8741] font-bold">
                            Kỹ năng: {lesson.kynang_trongtam}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteSyllabusLesson(lesson.makhung)}
                            className="text-rose-600 hover:underline font-bold text-[11px]"
                          >
                            Xóa
                          </button>
                        </div>
                      </div>
                      <p className="text-slate-600">{lesson.tomtat_noidung}</p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                          <Paperclip className="w-3 h-3" /> Đa file đính kèm (TAILIEU_BAIHOC 1NF):
                        </span>
                        {files.length === 0 ? (
                          <span className="text-[11px] text-slate-400">Chưa đính kèm file mẫu</span>
                        ) : (
                          files.map((f) => (
                            <span
                              key={f.matailieu}
                              className="px-2 py-0.5 rounded bg-white border border-indigo-200 text-indigo-800 text-[11px] font-medium"
                            >
                              {f.ten_file} ({f.loai_file})
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
                <FilePlus className="w-4 h-4 text-indigo-600" /> Thêm/Cập nhật Buổi học chuẩn & Đính kèm nhiều File gốc
              </h3>
              <form onSubmit={handleSaveSyllabus} className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-semibold mb-1">Giai đoạn / Lộ trình</label>
                    <input
                      type="text"
                      readOnly
                      value={selectedStage}
                      className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-slate-100 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Buổi thứ (1..N - BR02)</label>
                    <input
                      type="number"
                      value={buoithu}
                      onChange={(e) => setBuoithu(Number(e.target.value))}
                      className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Tên bài học chuẩn *</label>
                  <input
                    type="text"
                    value={tenbaihoc}
                    onChange={(e) => setTenbaihoc(e.target.value)}
                    placeholder="VD: Listening Part 3: Hội thoại nơi công sở"
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Kỹ năng trọng tâm</label>
                  <select
                    value={kynang}
                    onChange={(e) => setKynang(e.target.value as KyNangTrongTam)}
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                  >
                    <option value="Listening">Listening</option>
                    <option value="Reading">Reading</option>
                    <option value="Listening & Reading">Listening & Reading</option>
                    <option value="Word">Word</option>
                    <option value="Excel">Excel</option>
                    <option value="PowerPoint">PowerPoint</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Tóm tắt nội dung</label>
                  <textarea
                    rows={2}
                    value={tomtat}
                    onChange={(e) => setTomtat(e.target.value)}
                    placeholder="Mô tả trọng tâm kiến thức & thực hành của buổi học..."
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                  />
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <div className="font-semibold text-[#4a4620] text-[11px]">
                    Chọn tệp học liệu gốc từ máy tính hoặc nhập tên file đính kèm:
                  </div>
                  <input
                    type="file"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const res = await uploadRealFileToServer(f);
                      if (res.ok) {
                        setFile1Name(res.fileName);
                      }
                    }}
                    className="block w-full text-xs text-slate-700 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:bg-[#659DBD] file:text-white file:font-bold"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={file1Name}
                      onChange={(e) => setFile1Name(e.target.value)}
                      placeholder="Tên file 1"
                      className="col-span-2 rounded border border-slate-300 px-2 py-1 bg-white"
                    />
                    <select
                      value={file1Type}
                      onChange={(e) => setFile1Type(e.target.value as LoaiFileTaiLieu)}
                      className="rounded border border-slate-300 px-2 py-1 bg-white"
                    >
                      <option value=".mp3">.mp3</option>
                      <option value=".pdf">.pdf</option>
                      <option value=".pptx">.pptx</option>
                      <option value=".xlsx">.xlsx</option>
                      <option value=".docx">.docx</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={file2Name}
                      onChange={(e) => setFile2Name(e.target.value)}
                      placeholder="Tên file 2"
                      className="col-span-2 rounded border border-slate-300 px-2 py-1 bg-white"
                    />
                    <select
                      value={file2Type}
                      onChange={(e) => setFile2Type(e.target.value as LoaiFileTaiLieu)}
                      className="rounded border border-slate-300 px-2 py-1 bg-white"
                    >
                      <option value=".pdf">.pdf</option>
                      <option value=".mp3">.mp3</option>
                      <option value=".xlsx">.xlsx</option>
                      <option value=".pptx">.pptx</option>
                      <option value=".docx">.docx</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg"
                >
                  Lưu Buổi học chuẩn & Kho Tài liệu gốc
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BM-03 - PHÒNG HỌC CỐ ĐỊNH & CA HỌC CỐ ĐỊNH */}
      {activeTab === 'BM03' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Danh mục Phòng học cố định (`PHONGHOC` – `PHONG_LT` & `PHONG_MAY`)
            </h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  <th className="p-2">Mã phòng</th>
                  <th className="p-2">Tên phòng</th>
                  <th className="p-2">Loại phòng (BR04)</th>
                  <th className="p-2">Sức chứa (BR05)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {db.PHONGHOC.map((p) => (
                  <tr key={p.maphong}>
                    <td className="p-2 font-bold">{p.maphong}</td>
                    <td className="p-2">{p.tenphong}</td>
                    <td className="p-2">
                      <span
                        className={`px-2 py-0.5 rounded font-semibold ${
                          p.loaiphong === 'PHONG_MAY'
                            ? 'bg-sky-100 text-sky-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {p.loaiphong}
                      </span>
                    </td>
                    <td className="p-2 font-semibold">{p.succhua} chỗ</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <form onSubmit={handleSaveRoom} className="pt-3 border-t border-slate-200 space-y-2.5">
              <div className="font-bold text-slate-800">Thêm / Cập nhật Phòng học cố định:</div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={maphong}
                  onChange={(e) => setMaphong(e.target.value)}
                  placeholder="Mã phòng (VD: P103)"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
                <input
                  type="text"
                  value={tenphong}
                  onChange={(e) => setTenphong(e.target.value)}
                  placeholder="Tên phòng"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
                <select
                  value={loaiphong}
                  onChange={(e) => setLoaiphong(e.target.value as LoaiPhong)}
                  className="rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                >
                  <option value="PHONG_LT">PHONG_LT (Phòng Lý thuyết)</option>
                  <option value="PHONG_MAY">PHONG_MAY (Phòng Máy tính)</option>
                </select>
                <input
                  type="number"
                  value={succhua}
                  onChange={(e) => setSucchua(Number(e.target.value))}
                  placeholder="Sức chứa"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-1.5 rounded"
              >
                Lưu Phòng học cố định
              </button>
            </form>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-600" /> Danh mục Ca học cố định (`CAHOC` – Thứ 2-4-6 / 3-5-7)
            </h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  <th className="p-2">Mã ca học</th>
                  <th className="p-2">Tên ca học</th>
                  <th className="p-2">Các thứ</th>
                  <th className="p-2">Khung giờ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {db.CAHOC.map((c) => (
                  <tr key={c.macahoc}>
                    <td className="p-2 font-bold">{c.macahoc}</td>
                    <td className="p-2">{c.tencahoc}</td>
                    <td className="p-2 font-semibold">Thứ {c.cacthu}</td>
                    <td className="p-2">{c.khunggio}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <form onSubmit={handleSaveShift} className="pt-3 border-t border-slate-200 space-y-2.5">
              <div className="font-bold text-slate-800">Thêm / Cập nhật Ca học cố định:</div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={macahoc}
                  onChange={(e) => setMacahoc(e.target.value)}
                  placeholder="Mã ca"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
                <input
                  type="text"
                  value={tencahoc}
                  onChange={(e) => setTencahoc(e.target.value)}
                  placeholder="Tên ca"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
                <select
                  value={cacthu}
                  onChange={(e) => setCacthu(e.target.value as CacThuHoc)}
                  className="rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                >
                  <option value="2-4-6">Thứ 2-4-6 (3 buổi/tuần)</option>
                  <option value="3-5-7">Thứ 3-5-7 (3 buổi/tuần)</option>
                </select>
                <input
                  type="text"
                  value={khunggio}
                  onChange={(e) => setKhunggio(e.target.value)}
                  placeholder="Khung giờ (VD: 14:00–16:00)"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-1.5 rounded"
              >
                Lưu Ca học cố định
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: BM-04 - HỒ SƠ GIẢNG VIÊN THEO TỔ CHUYÊN MÔN */}
      {activeTab === 'BM04' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              BM-04: Danh sách Giảng viên theo Tổ chuyên môn (`TIENG_ANH` & `TIN_HOC`) – Liên kết `mand` UNIQUE FK
            </h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  <th className="p-2">Mã GV</th>
                  <th className="p-2">Họ tên & Liên hệ</th>
                  <th className="p-2">Tổ chuyên môn</th>
                  <th className="p-2">Bằng cấp / Chứng chỉ</th>
                  <th className="p-2">Tài khoản (mand)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {db.GIANGVIEN.map((g) => (
                  <tr key={g.magv}>
                    <td className="p-2 font-bold">{g.magv}</td>
                    <td className="p-2">
                      <div className="font-semibold">{g.hoten}</div>
                      <div className="text-slate-500">{g.sodienthoai}</div>
                    </td>
                    <td className="p-2">
                      <span
                        className={`px-2 py-0.5 rounded font-semibold ${
                          g.chuyenmon === 'TIENG_ANH'
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {g.chuyenmon}
                      </span>
                    </td>
                    <td className="p-2">{g.bangcap}</td>
                    <td className="p-2 font-mono">{g.mand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Thêm Hồ sơ Giảng viên mới (Tự động cấp NGUOIDUNG)
            </h3>
            <form onSubmit={handleSaveTeacher} className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={magv}
                  onChange={(e) => setMagv(e.target.value)}
                  placeholder="Mã GV (VD: GV004)"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
                <select
                  value={chuyenmon}
                  onChange={(e) => setChuyenmon(e.target.value as ChuyenMonGV)}
                  className="rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                >
                  <option value="TIENG_ANH">Tổ Tiếng Anh (TIENG_ANH)</option>
                  <option value="TIN_HOC">Tổ Tin học VP (TIN_HOC)</option>
                </select>
              </div>
              <input
                type="text"
                value={hotenGv}
                onChange={(e) => setHotenGv(e.target.value)}
                placeholder="Họ và tên Giảng viên *"
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={sdtGv}
                  onChange={(e) => setSdtGv(e.target.value)}
                  placeholder="Số điện thoại *"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
                <input
                  type="email"
                  value={emailGv}
                  onChange={(e) => setEmailGv(e.target.value)}
                  placeholder="Email"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
              </div>
              <input
                type="text"
                value={bangcap}
                onChange={(e) => setBangcap(e.target.value)}
                placeholder="Bằng cấp / Chứng chỉ chuyên môn *"
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg"
              >
                Lưu Hồ sơ Giảng viên & Cấp Tài khoản
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 4: F1 - QUẢN TRỊ TÀI KHOẢN 04 VAI TRÒ (NGUOIDUNG) */}
      {activeTab === 'USERS' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Màn hình F1: Danh sách Tài khoản `NGUOIDUNG` (Phân quyền 04 vai trò chuẩn 3NF)
            </h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  <th className="p-2">Mã ND (PK)</th>
                  <th className="p-2">Tên đăng nhập</th>
                  <th className="p-2">Vai trò (04 Actors)</th>
                  <th className="p-2">Trạng thái</th>
                  <th className="p-2">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {db.NGUOIDUNG.map((u) => (
                  <tr key={u.mand}>
                    <td className="p-2 font-mono font-bold">{u.mand}</td>
                    <td className="p-2 font-semibold">{u.tendangnhap}</td>
                    <td className="p-2">
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 font-semibold">
                        {u.vaitro}
                      </span>
                    </td>
                    <td className="p-2">
                      <span
                        className={`px-2 py-0.5 rounded font-semibold ${
                          u.trangthai === 'Hoạt động'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {u.trangthai}
                      </span>
                    </td>
                    <td className="p-2 flex flex-wrap gap-1.5">
                      <button
                        onClick={() => {
                          const { nextDb, result } = toggleUserAccountStatus(db, u.mand);
                          updateDb(() => nextDb);
                          setFeedback({ ok: result.success, msg: result.message });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 hover:bg-slate-100"
                      >
                        {u.trangthai === 'Hoạt động' ? (
                          <>
                            <Lock className="w-3 h-3 text-rose-600" /> Khóa
                          </>
                        ) : (
                          <>
                            <Unlock className="w-3 h-3 text-emerald-600" /> Mở khóa
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => {
                          updateDb((prev) => ({
                            ...prev,
                            NGUOIDUNG: prev.NGUOIDUNG.map((item) =>
                              item.mand === u.mand
                                ? { ...item, matkhau_hash: SHA256_DEFAULT_123456 }
                                : item,
                            ),
                          }));
                          setFeedback({
                            ok: true,
                            msg: `✓ Đã đặt lại mật khẩu tài khoản "${u.tendangnhap}" (${u.mand}) về mã băm SHA-256 của "123456" trên MySQL!`,
                          });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DAAD86] bg-[#FBEEC1]/60 hover:bg-[#FBEEC1] text-[#4a4620] font-bold"
                      >
                        <KeyRound className="w-3 h-3 text-[#8D8741]" /> Reset Pass (123456)
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm">
              <h3 className="text-sm font-extrabold text-[#4a4620] mb-3">
                Tạo Tài khoản Hệ thống Mới
              </h3>
              <form onSubmit={handleCreateUser} className="space-y-3">
                <div>
                  <label className="block font-semibold mb-1">Tên đăng nhập (UNIQUE) *</label>
                  <input
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    placeholder="VD: giaovu.minh"
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Chức vụ phân quyền</label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as VaiTroNguoiDung)}
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                  >
                    <option value="GIAO_VU">GIAO_VU (Nhân viên Giáo vụ)</option>
                    <option value="GIANG_VIEN">GIANG_VIEN (Giảng viên)</option>
                    <option value="HOC_VIEN">HOC_VIEN (Học viên)</option>
                    <option value="QUAN_TRI">QUAN_TRI (Quản trị viên / Quản lý)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#8D8741] hover:bg-[#757033] text-white font-extrabold py-2 rounded-lg"
                >
                  Tạo Tài khoản trên MySQL
                </button>
              </form>
            </div>

            <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm">
              <h3 className="text-sm font-extrabold text-[#4a4620] mb-3">
                Thêm Hồ sơ Nhân viên Giáo vụ Mới
              </h3>
              <form onSubmit={handleCreateGiaoVuStaff} className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newGvCode}
                    onChange={(e) => setNewGvCode(e.target.value)}
                    placeholder="Mã NV (VD: NV03)"
                    className="rounded border border-slate-300 px-2.5 py-1.5 font-bold"
                  />
                  <input
                    type="text"
                    value={newGvPhone}
                    onChange={(e) => setNewGvPhone(e.target.value)}
                    placeholder="Số điện thoại *"
                    className="rounded border border-slate-300 px-2.5 py-1.5"
                  />
                </div>
                <input
                  type="text"
                  value={newGvName}
                  onChange={(e) => setNewGvName(e.target.value)}
                  placeholder="Họ và tên Nhân viên Giáo vụ *"
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                />
                <input
                  type="email"
                  value={newGvEmail}
                  onChange={(e) => setNewGvEmail(e.target.value)}
                  placeholder="Email công vụ"
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                />
                <button
                  type="submit"
                  className="w-full bg-[#659DBD] hover:bg-[#4f87a8] text-white font-extrabold py-2 rounded-lg"
                >
                  Lưu Nhân viên Giáo vụ &amp; Cấp Tài khoản
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
