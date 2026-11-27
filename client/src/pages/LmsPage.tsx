// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/LmsPage.tsx
// Mô tả: Giao diện Phân hệ 5 (Chức năng 5, 6, 7 - BM-02 Phần B & BM-06: Input F7, F8 & Output R2, R6)
//        - Quản lý Bài học thực tế từng buổi (BAIHOC_LOP) & Đa file Tài liệu đính kèm (TAILIEU_BAIHOC 1NF)
//        - Giao Bài tập rèn luyện theo buổi (BAITAP gắn mabaihoc chuẩn 3NF)
//        - Học viên nộp / nộp lại file bài làm trực tuyến khi nhanxet_gv === null (BR13, BR14)
//        - Tính động trạng thái 'Quá hạn' (GHIDANH LEFT JOIN BAINOP_HV) & Ghi Nhận xét sửa bài chi tiết
// =============================================================================

import React, { useState } from 'react';
import {
  BookOpenCheck,
  Paperclip,
  Upload,
  MessageSquareQuote,
  CheckCircle2,
  Clock,
  AlertOctagon,
  FilePlus2,
  Lock,
} from 'lucide-react';
import {
  DatabaseSchema16Tables,
  LoaiFileTaiLieu,
  VaiTroNguoiDung,
} from '../types/database';
import {
  createAssignment,
  getAssignmentRosterWithDynamicStatus,
  saveTeacherFeedback,
  submitOrResubmitAssignment,
  updateClassLessonAndAddMaterials,
} from '../services/lmsService';
import { uploadRealFileToServer } from '../services/authService';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
  role: VaiTroNguoiDung;
}

export default function LmsPage({ db, updateDb, role }: Props) {
  const [selectedMalop, setSelectedMalop] = useState('LOP-ENG-01');
  const classLessons = db.BAIHOC_LOP.filter((b) => b.malop === selectedMalop).sort(
    (a, b) => a.buoithu - b.buoithu,
  );
  const [selectedMabaihoc, setSelectedMabaihoc] = useState('BHL-ENG01-03');

  const currentLesson =
    classLessons.find((b) => b.mabaihoc === selectedMabaihoc) || classLessons[0];
  const lessonMaterials = currentLesson
    ? db.TAILIEU_BAIHOC.filter((t) => t.mabaihoc === currentLesson.mabaihoc)
    : [];

  const classLessonIds = new Set(classLessons.map((b) => b.mabaihoc));
  const classAssignments = db.BAITAP.filter((bt) => classLessonIds.has(bt.mabaihoc));
  const [selectedMabaitap, setSelectedMabaitap] = useState('BT-ENG01-03');
  const currentAssignment =
    classAssignments.find((bt) => bt.mabaitap === selectedMabaitap) || classAssignments[0];

  // Form F7: Giảng viên đính kèm thêm đa file tài liệu cho buổi học
  const [newMatName1, setNewMatName1] = useState('Audio_BoSung_Practice_Track04.mp3');
  const [newMatType1, setNewMatType1] = useState<LoaiFileTaiLieu>('.mp3');
  const [newMatName2, setNewMatName2] = useState('Handout_GiaiChiTiet_BuoiHoc.pdf');
  const [newMatType2, setNewMatType2] = useState<LoaiFileTaiLieu>('.pdf');

  // Form F7: Giảng viên giao bài tập mới
  const [tenBaitapMoi, setTenBaitapMoi] = useState('');
  const [yeucauMoi, setYeucauMoi] = useState('');
  const [fileDebaiMoi, setFileDebaiMoi] = useState('DeBai_RenLuyen_Moi.pdf');
  const [hannopMoi, setHannopMoi] = useState('2026-11-30 23:59:00');

  // Form F8: Học viên nộp / nộp lại bài làm
  const [submitMahv, setSubmitMahv] = useState('HV002');
  const [submitFileName, setSubmitFileName] = useState('PhamQuocKhanh_BT_ENG01_03_Part2.docx');
  const [submitNote, setSubmitNote] = useState('Em nộp bài làm rèn luyện buổi 3 ạ.');
  const [submitTimeOverride, setSubmitTimeOverride] = useState('2026-10-11 20:00:00');

  // Form F8: Giảng viên ghi nhận xét sửa bài chi tiết (nhanxet_gv)
  const [editingMabainop, setEditingMabainop] = useState<string | null>(null);
  const [nhanxetText, setNhanxetText] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const roster = currentAssignment
    ? getAssignmentRosterWithDynamicStatus(db, currentAssignment.mabaitap)
    : [];

  const handleClassChange = (malop: string) => {
    setSelectedMalop(malop);
    const firstLesson = db.BAIHOC_LOP.find((b) => b.malop === malop);
    if (firstLesson) setSelectedMabaihoc(firstLesson.mabaihoc);
    const lessonSet = new Set(
      db.BAIHOC_LOP.filter((b) => b.malop === malop).map((b) => b.mabaihoc),
    );
    const firstBt = db.BAITAP.find((bt) => lessonSet.has(bt.mabaihoc));
    if (firstBt) setSelectedMabaitap(firstBt.mabaitap);
  };

  const handleUploadLessonMaterials = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLesson) return;
    const files = [
      newMatName1.trim() ? { ten_file: newMatName1, loai_file: newMatType1 } : null,
      newMatName2.trim() ? { ten_file: newMatName2, loai_file: newMatType2 } : null,
    ].filter(Boolean) as { ten_file: string; loai_file: LoaiFileTaiLieu }[];

    const { nextDb, result } = updateClassLessonAndAddMaterials(db, {
      mabaihoc: currentLesson.mabaihoc,
      tenbaihoc: currentLesson.tenbaihoc,
      tomtat_noidung: currentLesson.tomtat_noidung,
      ngayhoc_thucte: currentLesson.ngayhoc_thucte || currentLesson.ngayhoc_dukien,
      newFiles: files,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setNewMatName1('');
      setNewMatName2('');
    }
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLesson) return;
    const { nextDb, result } = createAssignment(db, {
      mabaihoc: currentLesson.mabaihoc,
      tenbaitap: tenBaitapMoi,
      loai_baitap: 'Bài tập rèn luyện theo buổi',
      noidung_yeucau: yeucauMoi,
      file_debai: fileDebaiMoi,
      ngaygiao: '2026-10-10 20:00:00',
      hannop: hannopMoi,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success && result.data) {
      updateDb(() => nextDb);
      setSelectedMabaitap(result.data.mabaitap);
      setTenBaitapMoi('');
      setYeucauMoi('');
    }
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAssignment) return;
    const { nextDb, result } = submitOrResubmitAssignment(db, {
      mabaitap: currentAssignment.mabaitap,
      mahv: submitMahv,
      file_bailam: submitFileName,
      ghichu_nop: submitNote,
      ngaynop_override: submitTimeOverride,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) updateDb(() => nextDb);
  };

  const handleSaveFeedback = (mabainop: string) => {
    const { nextDb, result } = saveTeacherFeedback(db, {
      mabainop,
      nhanxet_gv: nhanxetText,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setEditingMabainop(null);
      setNhanxetText('');
    }
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          className={`p-3.5 rounded-lg border text-xs font-medium ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          {feedback.msg}
        </div>
      )}

      {/* Thanh chọn Lớp học đang giảng dạy / theo học */}
      <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="w-5 h-5 text-[#8D8741]" />
          <div>
            <h2 className="text-sm font-bold text-[#4a4620]">
              Quản lý Tiến độ Bài học, Học liệu &amp; Bài tập Lớp học (LMS)
            </h2>
            <p className="text-xs text-slate-500">
              Đang thao tác với quyền: <strong>{role}</strong>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-slate-700">Chọn Lớp học:</span>
          {db.LOPHOC.map((l) => (
            <button
              key={l.malop}
              onClick={() => handleClassChange(l.malop)}
              className={`px-3 py-1.5 rounded-lg font-semibold border transition ${
                selectedMalop === l.malop
                  ? 'bg-[#8D8741] text-white border-[#8D8741]'
                  : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-[#FBEEC1]/50'
              }`}
            >
              {l.malop} ({l.magiaidoan})
            </button>
          ))}
        </div>
      </div>

      {/* KHU VỰC 1 (CHỨC NĂNG 5): BÀI HỌC TỪNG BUỔI (BAIHOC_LOP) & KHO ĐA FILE TÀI LIỆU (TAILIEU_BAIHOC 1NF) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900">
            Chức năng 5 (`BM-02` Phần B): Tiến trình Buổi học (`BAIHOC_LOP`) & Kho Tài liệu Đa file (`TAILIEU_BAIHOC`)
          </h3>
          <div className="space-y-2.5">
            {classLessons.map((lesson) => {
              const docs = db.TAILIEU_BAIHOC.filter((t) => t.mabaihoc === lesson.mabaihoc);
              const isSelected = currentLesson?.mabaihoc === lesson.mabaihoc;
              return (
                <div
                  key={lesson.mabaihoc}
                  onClick={() => setSelectedMabaihoc(lesson.mabaihoc)}
                  className={`p-3.5 rounded-lg border cursor-pointer transition text-xs space-y-1.5 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                      : 'border-slate-200 hover:border-indigo-300 bg-slate-50/50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-indigo-950">
                      Buổi {lesson.buoithu} ({lesson.ngayhoc_dukien}): {lesson.tenbaihoc}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-semibold">
                      {lesson.kynang_trongtam}
                    </span>
                  </div>
                  <p className="text-slate-600">{lesson.tomtat_noidung}</p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <Paperclip className="w-3 h-3" /> Học liệu đính kèm ({docs.length} file):
                    </span>
                    {docs.map((d) => (
                      <span
                        key={d.matailieu}
                        className="px-2 py-0.5 rounded bg-white border border-indigo-200 text-indigo-800 text-[11px] font-medium"
                      >
                        {d.ten_file} ({d.loai_file})
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form F7: Giảng viên đăng thêm đa file tài liệu hoặc giao bài tập cho buổi đang chọn */}
        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-[#4a4620] flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-[#8D8741]" /> Đăng tải Đa file Học liệu cho{' '}
              <span className="text-[#659DBD]">{currentLesson?.mabaihoc}</span>
            </h3>
            <input
              type="file"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                const res = await uploadRealFileToServer(f);
                if (res.ok) {
                  setNewMatName1(res.fileName);
                }
              }}
              className="block w-full text-xs text-slate-700 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:bg-[#659DBD] file:text-white file:font-bold"
            />
            <form onSubmit={handleUploadLessonMaterials} className="space-y-2">
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={newMatName1}
                  onChange={(e) => setNewMatName1(e.target.value)}
                  placeholder="Tên file đính kèm 1"
                  className="col-span-2 rounded border border-slate-300 px-2.5 py-1.5"
                />
                <select
                  value={newMatType1}
                  onChange={(e) => setNewMatType1(e.target.value as LoaiFileTaiLieu)}
                  className="rounded border border-slate-300 px-2 py-1.5 bg-white"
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
                  value={newMatName2}
                  onChange={(e) => setNewMatName2(e.target.value)}
                  placeholder="Tên file đính kèm 2 (tùy chọn)"
                  className="col-span-2 rounded border border-slate-300 px-2.5 py-1.5"
                />
                <select
                  value={newMatType2}
                  onChange={(e) => setNewMatType2(e.target.value as LoaiFileTaiLieu)}
                  className="rounded border border-slate-300 px-2 py-1.5 bg-white"
                >
                  <option value=".pdf">.pdf</option>
                  <option value=".mp3">.mp3</option>
                  <option value=".xlsx">.xlsx</option>
                  <option value=".pptx">.pptx</option>
                  <option value=".docx">.docx</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg"
              >
                Đăng tải Đa file Học liệu vào Buổi {currentLesson?.buoithu}
              </button>
            </form>
          </div>

          {/* Giao Bài tập rèn luyện theo buổi */}
          <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-[#4a4620] flex items-center gap-1.5">
              <FilePlus2 className="w-4 h-4 text-[#8D8741]" /> Giao Bài tập gắn Buổi{' '}
              {currentLesson?.buoithu}
            </h3>
            <form onSubmit={handleCreateAssignment} className="space-y-2">
              <input
                type="text"
                value={tenBaitapMoi}
                onChange={(e) => setTenBaitapMoi(e.target.value)}
                placeholder="Tên bài tập rèn luyện *"
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
              <textarea
                rows={2}
                value={yeucauMoi}
                onChange={(e) => setYeucauMoi(e.target.value)}
                placeholder="Nội dung yêu cầu làm bài *"
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={fileDebaiMoi}
                  onChange={(e) => setFileDebaiMoi(e.target.value)}
                  placeholder="File đề bài đính kèm"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
                <input
                  type="text"
                  value={hannopMoi}
                  onChange={(e) => setHannopMoi(e.target.value)}
                  placeholder="Hạn nộp (YYYY-MM-DD HH:mm:ss)"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded-lg"
              >
                Phát hành Bài tập rèn luyện (`BAITAP`)
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* KHU VỰC 2 & 3: NỘP / NỘP LẠI BÀI TẬP, TÍNH ĐỘNG QUÁ HẠN & NHẬN XÉT SỬA BÀI */}
      <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <span className="text-[11px] font-bold text-[#8D8741] uppercase">
              Quản lý Bài tập &amp; Đánh giá Học viên
            </span>
            <h3 className="text-sm font-bold text-[#4a4620]">
              Theo dõi Tiến độ Nộp Bài tập &amp; Nhận xét Sửa bài của Giảng viên
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">Chọn Bài tập của lớp:</span>
            <select
              value={currentAssignment?.mabaitap || ''}
              onChange={(e) => setSelectedMabaitap(e.target.value)}
              className="rounded border border-slate-300 px-2.5 py-1.5 bg-white font-semibold"
            >
              {classAssignments.map((bt) => (
                <option key={bt.mabaitap} value={bt.mabaitap}>
                  {bt.mabaitap} – {bt.tenbaitap} (Hạn: {bt.hannop})
                </option>
              ))}
            </select>
          </div>
        </div>

        {currentAssignment && (
          <>
            {/* Thông tin Đề bài BM-06 Phần A */}
            <div className="p-3.5 rounded-lg bg-indigo-50/70 border border-indigo-200 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-indigo-950">
                  [{currentAssignment.mabaitap}] {currentAssignment.tenbaitap}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-900 font-bold">
                  Hạn chót (Deadline): {currentAssignment.hannop}
                </span>
              </div>
              <div>
                <strong>Yêu cầu:</strong> {currentAssignment.noidung_yeucau} |{' '}
                <strong>File đề bài:</strong> <code>{currentAssignment.file_debai}</code>
              </div>
            </div>

            {/* Form Học viên Nộp / Nộp lại bài trực tuyến (BR13 & BR14) */}
            <form
              onSubmit={handleStudentSubmit}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-3">
                <label className="block font-semibold text-slate-700 mb-1">
                  Học viên nộp / nộp lại bài (`GHIDANH`)
                </label>
                <select
                  value={submitMahv}
                  onChange={(e) => setSubmitMahv(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                >
                  {roster.map((r) => (
                    <option key={r.mahv} value={r.mahv}>
                      {r.mahv} – {r.hoten} [{r.trangthai_hienthi}]
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block font-semibold text-slate-700 mb-1">
                  Tên tệp bài làm tải lên (`file_bailam`)
                </label>
                <input
                  type="text"
                  value={submitFileName}
                  onChange={(e) => setSubmitFileName(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                />
              </div>
              <div className="md:col-span-3">
                <label className="block font-semibold text-slate-700 mb-1">
                  Thời điểm nộp (Đối chiếu `hannop` BR13)
                </label>
                <input
                  type="text"
                  value={submitTimeOverride}
                  onChange={(e) => setSubmitTimeOverride(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                />
              </div>
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-3 rounded-lg"
                >
                  Nộp / Ghi đè File Bài làm
                </button>
              </div>
            </form>

            {/* Bảng BM-06 Phần B: Danh sách Học viên (GHIDANH LEFT JOIN BAINOP_HV) */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-700">
                    <th className="p-2.5">Học viên (Trong lớp)</th>
                    <th className="p-2.5">File bài làm &amp; Thời điểm nộp</th>
                    <th className="p-2.5">Trạng thái hạn nộp (BR13)</th>
                    <th className="p-2.5">Nhận xét / Sửa bài chi tiết của Giảng viên (`nhanxet_gv` – BR14)</th>
                    <th className="p-2.5">Thao tác Giảng viên</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {roster.map((item) => (
                    <tr key={item.mahv} className="hover:bg-slate-50">
                      <td className="p-2.5">
                        <div className="font-bold text-slate-900">{item.hoten}</div>
                        <div className="text-[11px] text-slate-500">
                          Mã HV: <code>{item.mahv}</code> | SĐT: {item.sodienthoai}
                        </div>
                      </td>
                      <td className="p-2.5">
                        {item.file_bailam ? (
                          <>
                            <div className="font-semibold text-indigo-800">{item.file_bailam}</div>
                            <div className="text-[11px] text-slate-500">
                              Nộp lúc: {item.ngaynop} | Mã: {item.mabainop}
                            </div>
                          </>
                        ) : (
                          <span className="text-rose-600 italic">
                            Chưa có bản ghi trong BAINOP_HV (LEFT JOIN = NULL)
                          </span>
                        )}
                      </td>
                      <td className="p-2.5">
                        {item.trangthai_hienthi === 'Đúng hạn' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                            <CheckCircle2 className="w-3 h-3" /> Đúng hạn
                          </span>
                        )}
                        {item.trangthai_hienthi === 'Trễ hạn' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                            <Clock className="w-3 h-3" /> Trễ hạn
                          </span>
                        )}
                        {item.trangthai_hienthi === 'Quá hạn' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold">
                            <AlertOctagon className="w-3 h-3" /> Quá hạn (Tính động)
                          </span>
                        )}
                        {item.trangthai_hienthi === 'Chưa nộp (Còn hạn)' && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                            Chưa nộp (Còn hạn)
                          </span>
                        )}
                        <div className="text-[10px] text-slate-500 mt-1">
                          {item.canResubmit ? (
                            <span className="text-emerald-700">✓ Cho phép nộp/ghi đè file</span>
                          ) : (
                            <span className="text-slate-500 inline-flex items-center gap-0.5">
                              <Lock className="w-2.5 h-2.5" /> Đã chấm (Khóa nộp lại)
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-2.5 max-w-md">
                        {editingMabainop === item.mabainop && item.mabainop ? (
                          <div className="space-y-1.5">
                            <textarea
                              rows={2}
                              value={nhanxetText}
                              onChange={(e) => setNhanxetText(e.target.value)}
                              placeholder="Nhập nhận xét chỉ rõ câu sai, bẫy từ đồng âm hoặc lỗi hàm Excel..."
                              className="w-full rounded border border-indigo-400 p-1.5 text-xs"
                            />
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleSaveFeedback(item.mabainop!)}
                                className="px-2.5 py-1 rounded bg-emerald-600 text-white font-semibold"
                              >
                                Lưu nhận xét
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingMabainop(null)}
                                className="px-2 py-1 rounded border border-slate-300"
                              >
                                Hủy
                              </button>
                            </div>
                          </div>
                        ) : item.nhanxet_gv ? (
                          <div className="p-2 rounded bg-emerald-50/70 border border-emerald-200 text-slate-800">
                            {item.nhanxet_gv}
                            <div className="text-[10px] text-slate-500 mt-0.5">
                              Nhận xét lúc: {item.ngaynhanxet}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">
                            Chưa có nhận xét của giảng viên
                          </span>
                        )}
                      </td>
                      <td className="p-2.5">
                        {item.mabainop ? (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingMabainop(item.mabainop);
                              setNhanxetText(item.nhanxet_gv || '');
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-semibold"
                          >
                            <MessageSquareQuote className="w-3.5 h-3.5" /> Chấm &amp; Sửa bài
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-400">Chờ HV nộp bài</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
