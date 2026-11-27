// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: client/src/pages/TeacherPortalPage.tsx
// Sinh viên thực hiện: Phan Lưu Kim Anh
// Mô tả: Giao diện Cổng Giảng viên thiết kế chuẩn theo mẫu CyberSoft Teacher Portal:
//        - Thẻ Tổng quan Lớp học có viền đỉnh vàng cam (#DAAD86):
//          + Tên lớp + Sĩ số học viên (👤 X/25 học viên)
//          + 2 nút góc phải trên: [Điểm Danh] (Xanh lá) & [Danh sách điểm danh] (Xanh dương)
//          + Lưới 5 cột: NGÀY BẮT ĐẦU | NGÀY KẾT THÚC | HỌC PHÍ | TÊN LỘ TRÌNH | GIẢNG VIÊN
//          + Hàng phụ: GIÁO VỤ ĐIỀU PHỐI / PHÒNG HỌC & THỜI KHÓA BIỂU (Tối thứ 2, Tối thứ 4, Tối thứ 6...)
//        - Thanh 6 Tab ngang dưới thẻ Lớp:
//          1. Tài liệu và bài tập (Danh sách các thanh Accordion ngang màu kem > CHUYÊN ĐỀ / KỸ NĂNG)
//          2. Bài giảng xem lại theo buổi
//          3. Khóa học
//          4. Tất cả buổi học
//          5. Danh sách học viên
//          6. Report lớp học (Biểu đồ tròn SVG & Bảng xếp hạng)
// =============================================================================

import React, { useState, useEffect } from 'react';
import {
  Upload,
  FilePlus2,
  CheckCircle2,
  Clock,
  AlertOctagon,
  Users,
  BookOpen,
  ClipboardCheck,
  KeyRound,
  Save,
  Download,
  Trash2,
  Award,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  FileText,
  FolderOpen,
  Video,
  Headphones,
  Monitor,
  Volume2,
  UserCheck,
  ListChecks,
  AlertTriangle,
  X,
} from 'lucide-react';
import {
  BaiHocLop,
  DatabaseSchema16Tables,
  GiangVien,
  LoaiFileTaiLieu,
} from '../types/database';
import {
  createAssignment,
  getAssignmentRosterWithDynamicStatus,
  saveTeacherFeedback,
  updateClassLessonAndAddMaterials,
} from '../services/lmsService';
import {
  hashPasswordSha256,
  isUsingDefaultInitialPassword,
  uploadRealFileToServer,
} from '../services/authService';

export type TeacherMenuKey =
  | 'TEACHER_DASHBOARD'
  | 'TEACHER_CLASSES'
  | 'TEACHER_LESSONS'
  | 'TEACHER_ASSIGNMENTS'
  | 'TEACHER_GRADING'
  | 'TEACHER_PROFILE';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
  teacher: GiangVien;
  activeSubMenu?: TeacherMenuKey;
  onNavigateSubMenu?: (menu: TeacherMenuKey) => void;
}

const VALID_EXTENSIONS: LoaiFileTaiLieu[] = [
  '.mp3',
  '.wav',
  '.pdf',
  '.docx',
  '.xlsx',
  '.pptx',
  '.zip',
];

const PIE_COLORS = ['#10b981', '#f59e0b', '#ef4444', '#2563eb', '#8b5cf6', '#06b6d4'];

const TRACK_FEES: Record<string, string> = {
  'GD-ENG-450': '2.800.000 vnđ',
  'GD-ENG-650': '3.500.000 vnđ',
  'LT-THCB': '2.200.000 vnđ',
};

const SKILL_DISPLAY_TITLES: Record<string, string> = {
  Listening: 'LISTENING – KỸ NĂNG NGHE HIỂU TOEIC (PART 1, 2, 3, 4)',
  Reading: 'READING – KỸ NĂNG ĐỌC HIỂU & NGỮ PHÁP TOEIC (PART 5, 6, 7)',
  'Listening & Reading': 'TỔNG HỢP LUYỆN ĐỀ TOEIC 2 KỸ NĂNG (LISTENING & READING)',
  Word: 'MICROSOFT WORD – SOẠN THẢO & CHUẨN HÓA VĂN BẢN HÀNH CHÍNH',
  Excel: 'MICROSOFT EXCEL – HÀM THỐNG KÊ, DÒ TÌM VLOOKUP & XỬ LÝ BẢNG TÍNH',
  PowerPoint: 'MICROSOFT POWERPOINT – THIẾT KẾ SLIDE MASTER & TRÌNH CHIẾU',
  'Word & Excel & PowerPoint': 'TỔNG HỢP THỰC HÀNH TIN HỌC VĂN PHÒNG CHUẨN MOS',
};

function formatDateDMY(isoDate?: string | null): string {
  if (!isoDate) return '—';
  const parts = isoDate.slice(0, 10).split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

function getSchedulePills(cacthu?: string, khunggio?: string): string[] {
  const prefix =
    khunggio && khunggio.startsWith('08')
      ? 'Sáng'
      : khunggio && khunggio.startsWith('14')
        ? 'Chiều'
        : 'Tối';
  const days = (cacthu || '2-4-6').split('-');
  return days.map((d) => `${prefix} thứ ${d}`);
}

function normalizeFileExt(ext: string): LoaiFileTaiLieu {
  const lower = ext.toLowerCase() as LoaiFileTaiLieu;
  return VALID_EXTENSIONS.includes(lower) ? lower : '.pdf';
}

function TeacherPieChart({
  segments,
}: {
  segments: { label: string; count: number; color: string }[];
}) {
  const activeSegs = segments.filter((s) => s.count > 0);
  const displaySegs =
    activeSegs.length > 0
      ? activeSegs
      : [{ label: 'Chưa có dữ liệu', count: 1, color: '#94a3b8' }];
  const total = displaySegs.reduce((s, item) => s + item.count, 0) || 1;
  let cumulative = 0;

  const slices = displaySegs.map((seg) => {
    const startAngle = (cumulative / total) * 2 * Math.PI;
    const pct = (seg.count / total) * 100;
    cumulative += seg.count;
    const endAngle = (cumulative / total) * 2 * Math.PI;
    const midAngle = (startAngle + endAngle) / 2;

    const r = 80;
    const cx = 100;
    const cy = 100;
    const x1 = cx + r * Math.cos(startAngle - Math.PI / 2);
    const y1 = cy + r * Math.sin(startAngle - Math.PI / 2);
    const x2 = cx + r * Math.cos(endAngle - Math.PI / 2);
    const y2 = cy + r * Math.sin(endAngle - Math.PI / 2);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    const pathData =
      displaySegs.length === 1
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
        : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    const labelR = r * 0.6;
    const lx = cx + labelR * Math.cos(midAngle - Math.PI / 2);
    const ly = cy + labelR * Math.sin(midAngle - Math.PI / 2);

    return {
      ...seg,
      pct: Math.round(pct * 10) / 10,
      pathData,
      lx,
      ly,
    };
  });

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 200" className="w-44 h-44 drop-shadow-sm">
        {slices.map((s, idx) => (
          <g key={idx}>
            <path d={s.pathData} fill={s.color} stroke="#ffffff" strokeWidth="2" />
            {s.pct >= 8 && (
              <text
                x={s.lx}
                y={s.ly}
                fill="#ffffff"
                fontSize="10"
                fontWeight="bold"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {s.pct}%
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="grid grid-cols-1 gap-1.5 mt-3 w-full text-[11px]">
        {slices.map((s, idx) => (
          <div key={idx} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 truncate">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <span className="text-slate-600 font-semibold truncate">{s.label}</span>
            </div>
            <span className="font-bold text-slate-800">{s.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

type AttendanceStatus = 'CO_MAT' | 'VANG';
type AttendanceMap = Record<string, Record<string, { status: AttendanceStatus; note: string }>>;

const ATTENDANCE_STORAGE_KEY = 'ENGTECH_CLASS_ATTENDANCE_V1';

export default function TeacherPortalPage({
  db,
  updateDb,
  teacher,
  activeSubMenu = 'TEACHER_DASHBOARD',
  onNavigateSubMenu,
}: Props) {
  const [currentView, setCurrentView] = useState<TeacherMenuKey>(activeSubMenu);

  useEffect(() => {
    setCurrentView(activeSubMenu);
  }, [activeSubMenu]);

  const switchView = (v: TeacherMenuKey) => {
    setCurrentView(v);
    if (onNavigateSubMenu) onNavigateSubMenu(v);
  };

  // Danh sách lớp của Giảng viên đang đăng nhập
  const myClasses = db.LOPHOC.filter((l) => l.magv === teacher.magv);
  const [selectedMalop, setSelectedMalop] = useState<string>(
    myClasses[0]?.malop || db.LOPHOC[0]?.malop || 'LOP-ENG-01',
  );
  const currentClass =
    db.LOPHOC.find((l) => l.malop === selectedMalop) || myClasses[0] || db.LOPHOC[0];
  const currentStage = db.GIAIDOAN_LOTRINH.find(
    (g) => g.magiaidoan === currentClass?.magiaidoan,
  );
  const currentRoom = db.PHONGHOC.find((p) => p.maphong === currentClass?.maphong);
  const currentShift = db.CAHOC.find((c) => c.macahoc === currentClass?.macahoc);

  const classLessons = db.BAIHOC_LOP.filter((b) => b.malop === selectedMalop).sort(
    (a, b) => a.buoithu - b.buoithu,
  );
  const [selectedMabaihoc, setSelectedMabaihoc] = useState<string>(
    classLessons[0]?.mabaihoc || '',
  );
  const currentLesson =
    classLessons.find((b) => b.mabaihoc === selectedMabaihoc) || classLessons[0];

  const lessonIds = new Set(classLessons.map((b) => b.mabaihoc));
  const classAssignments = db.BAITAP.filter((bt) => lessonIds.has(bt.mabaihoc));
  const [selectedMabaitap, setSelectedMabaitap] = useState<string>(
    classAssignments[0]?.mabaitap || '',
  );
  const currentAssignment =
    classAssignments.find((bt) => bt.mabaitap === selectedMabaitap) || classAssignments[0];

  // 6 Tab ngang chuẩn giao diện CyberSoft Teacher (Ảnh mẫu)
  const [overviewTab, setOverviewTab] = useState<
    | 'DOCS_AND_HW'
    | 'VIDEO_BY_SESSION'
    | 'COURSE_SYLLABUS'
    | 'ALL_SESSIONS'
    | 'STUDENT_LIST'
    | 'CLASS_REPORT'
  >('DOCS_AND_HW');

  // Accordion các chuyên đề kỹ năng (Mặc định đóng hoặc mở chuyên đề đầu tiên)
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});

  // Modal / Khung Điểm Danh (Nút xanh lá) & Danh sách điểm danh (Nút xanh dương)
  const [attendanceModalMode, setAttendanceModalMode] = useState<
    'NONE' | 'TAKE_ATTENDANCE' | 'ATTENDANCE_HISTORY'
  >('NONE');
  const [attendanceLessonId, setAttendanceLessonId] = useState<string>(
    classLessons[0]?.mabaihoc || '',
  );
  const [attendanceData, setAttendanceData] = useState<AttendanceMap>(() => {
    try {
      const saved = window.localStorage.getItem(ATTENDANCE_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // State cho Lộ trình Giảng dạy chi tiết (TEACHER_LESSONS)
  const [lessonRightTab, setLessonRightTab] = useState<
    'LESSON_DOCS' | 'EDIT_LESSON' | 'ASSIGN_HW'
  >('LESSON_DOCS');

  // State Cập nhật buổi học & Upload đa file học liệu thật từ máy tính
  const [tenbaihocEdit, setTenbaihocEdit] = useState('');
  const [tomtatEdit, setTomtatEdit] = useState('');
  const [stagedFiles, setStagedFiles] = useState<
    { ten_file: string; loai_file: LoaiFileTaiLieu; duongdan_file: string }[]
  >([]);
  const [uploadingFiles, setUploadingFiles] = useState(false);

  // State Giao bài tập mới & Upload đề bài thật
  const [tenBt, setTenBt] = useState('');
  const [yeucauBt, setYeucauBt] = useState('');
  const [fileDebai, setFileDebai] = useState('DeBai_RenLuyen_TheoBuoi.pdf');
  const [hannopBt, setHannopBt] = useState('2026-12-15 23:59:00');

  // State Chấm bài & Ghi nhận xét sửa bài chi tiết
  const [filterGradingStatus, setFilterGradingStatus] = useState<
    'ALL' | 'PENDING_GRADE' | 'GRADED' | 'OVERDUE'
  >('ALL');
  const [editingMabainop, setEditingMabainop] = useState<string | null>(null);
  const [nhanxetText, setNhanxetText] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // State Hồ sơ Giảng viên & Đổi mật khẩu
  const [editHoten, setEditHoten] = useState(teacher.hoten);
  const [editSdt, setEditSdt] = useState(teacher.sodienthoai);
  const [editEmail, setEditEmail] = useState(teacher.email);
  const [editBangcap, setEditBangcap] = useState(teacher.bangcap);
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');

  useEffect(() => {
    setEditHoten(teacher.hoten);
    setEditSdt(teacher.sodienthoai);
    setEditEmail(teacher.email);
    setEditBangcap(teacher.bangcap);
  }, [teacher]);

  const roster = currentAssignment
    ? getAssignmentRosterWithDynamicStatus(db, currentAssignment.mabaitap)
    : [];

  const filteredRoster = roster.filter((r) => {
    if (filterGradingStatus === 'PENDING_GRADE') {
      return Boolean(r.mabainop && !r.nhanxet_gv);
    }
    if (filterGradingStatus === 'GRADED') {
      return Boolean(r.nhanxet_gv);
    }
    if (filterGradingStatus === 'OVERDUE') {
      return r.trangthai_hienthi === 'Quá hạn' || r.trangthai_hienthi === 'Trễ hạn';
    }
    return true;
  });

  const enrolledStudents = db.GHIDANH.filter(
    (g) => g.malop === selectedMalop && g.trangthai === 'Đang học',
  )
    .map((g) => {
      const hv = db.HOCVIEN.find((h) => h.mahv === g.mahv);
      return hv
        ? { ...hv, ngaydangky: g.ngaydangky, maghidanh: g.maghidanh, manv_giaovu: g.manv_giaovu }
        : null;
    })
    .filter(Boolean) as (typeof db.HOCVIEN[number] & {
    ngaydangky: string;
    maghidanh: string;
    manv_giaovu: string;
  })[];

  const classCoordinatorStaff =
    db.NHANVIEN_GIAOVU.find((nv) => nv.manv_giaovu === enrolledStudents[0]?.manv_giaovu) ||
    db.NHANVIEN_GIAOVU[0];

  const handleSelectClass = (malop: string) => {
    setSelectedMalop(malop);
    const lessons = db.BAIHOC_LOP.filter((b) => b.malop === malop).sort(
      (a, b) => a.buoithu - b.buoithu,
    );
    const firstLesson = lessons[0]?.mabaihoc || '';
    setSelectedMabaihoc(firstLesson);
    setAttendanceLessonId(firstLesson);
    const lIds = new Set(lessons.map((b) => b.mabaihoc));
    const bts = db.BAITAP.filter((bt) => lIds.has(bt.mabaihoc));
    setSelectedMabaitap(bts[0]?.mabaitap || '');
  };

  // Điểm danh buổi học
  const getStudentAttendance = (mabaihoc: string, mahv: string) => {
    return attendanceData[mabaihoc]?.[mahv] || { status: 'CO_MAT' as AttendanceStatus, note: '' };
  };

  const setStudentAttendance = (
    mabaihoc: string,
    mahv: string,
    status: AttendanceStatus,
    note?: string,
  ) => {
    setAttendanceData((prev) => {
      const current = prev[mabaihoc]?.[mahv] || { status: 'CO_MAT', note: '' };
      const next: AttendanceMap = {
        ...prev,
        [mabaihoc]: {
          ...(prev[mabaihoc] || {}),
          [mahv]: {
            status,
            note: note !== undefined ? note : current.note,
          },
        },
      };
      try {
        window.localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleSaveAttendanceSession = () => {
    const les = classLessons.find((b) => b.mabaihoc === attendanceLessonId);
    if (!les) return;
    const todayStr = new Date().toISOString().slice(0, 10);
    updateDb((prev) => ({
      ...prev,
      BAIHOC_LOP: prev.BAIHOC_LOP.map((b) =>
        b.mabaihoc === les.mabaihoc
          ? { ...b, ngayhoc_thucte: b.ngayhoc_thucte || les.ngayhoc_dukien || todayStr }
          : b,
      ),
    }));
    setFeedback({
      ok: true,
      msg: `✓ Đã lưu sổ điểm danh Buổi ${les.buoithu} (${les.tenbaihoc}) của lớp ${selectedMalop} lên hệ thống!`,
    });
    setAttendanceModalMode('NONE');
  };

  const handleLessonFilesInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingFiles(true);
    const uploaded: {
      ten_file: string;
      loai_file: LoaiFileTaiLieu;
      duongdan_file: string;
    }[] = [];
    for (const f of files) {
      const res = await uploadRealFileToServer(f);
      if (res.ok) {
        uploaded.push({
          ten_file: res.fileName,
          loai_file: normalizeFileExt(res.ext),
          duongdan_file: res.url,
        });
      }
    }
    setUploadingFiles(false);
    setStagedFiles((prev) => [...prev, ...uploaded]);
  };

  const handleUploadMaterials = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLesson) return;

    const filesToSave =
      stagedFiles.length > 0
        ? stagedFiles
        : [
            {
              ten_file: `TaiLieu_BoSung_Buoi${currentLesson.buoithu}.pdf`,
              loai_file: '.pdf' as LoaiFileTaiLieu,
              duongdan_file: `/files/lop/${selectedMalop}/TaiLieu_BoSung_Buoi${currentLesson.buoithu}.pdf`,
            },
          ];

    const { nextDb, result } = updateClassLessonAndAddMaterials(db, {
      mabaihoc: currentLesson.mabaihoc,
      magv_thuchien: teacher.magv,
      tenbaihoc: tenbaihocEdit.trim() || currentLesson.tenbaihoc,
      tomtat_noidung: tomtatEdit.trim() || currentLesson.tomtat_noidung,
      ngayhoc_thucte:
        currentLesson.ngayhoc_thucte || new Date().toISOString().slice(0, 10),
      newFiles: filesToSave,
    });

    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setTenbaihocEdit('');
      setTomtatEdit('');
      setStagedFiles([]);
    }
  };

  const handleDeleteMaterial = (matailieu: string) => {
    updateDb((prev) => ({
      ...prev,
      TAILIEU_BAIHOC: prev.TAILIEU_BAIHOC.filter((t) => t.matailieu !== matailieu),
    }));
    setFeedback({ ok: true, msg: `Đã xóa tệp tài liệu ${matailieu} khỏi buổi học.` });
  };

  const handleAssignmentFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const res = await uploadRealFileToServer(f);
    if (res.ok) {
      setFileDebai(res.fileName);
      setFeedback({ ok: true, msg: `Đã tải tệp đề bài "${res.fileName}" lên máy chủ.` });
    }
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLesson) return;
    const { nextDb, result } = createAssignment(db, {
      mabaihoc: currentLesson.mabaihoc,
      magv_thuchien: teacher.magv,
      tenbaitap: tenBt,
      loai_baitap:
        teacher.chuyenmon === 'TIN_HOC'
          ? 'Thực hành Tin học văn phòng'
          : 'Luyện kỹ năng TOEIC Nghe – Đọc',
      noidung_yeucau: yeucauBt,
      file_debai: fileDebai,
      ngaygiao: new Date().toISOString().slice(0, 19).replace('T', ' '),
      hannop: hannopBt,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success && result.data) {
      updateDb(() => nextDb);
      setSelectedMabaitap(result.data.mabaitap);
      setTenBt('');
      setYeucauBt('');
    }
  };

  const handleSaveComment = (mabainop: string) => {
    const { nextDb, result } = saveTeacherFeedback(db, {
      mabainop,
      magv_thuchien: teacher.magv,
      nhanxet_gv: nhanxetText,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setEditingMabainop(null);
      setNhanxetText('');
    }
  };

  const handleSaveTeacherProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateDb((prev) => ({
      ...prev,
      GIANGVIEN: prev.GIANGVIEN.map((g) =>
        g.magv === teacher.magv
          ? {
              ...g,
              hoten: editHoten.trim(),
              sodienthoai: editSdt.trim(),
              email: editEmail.trim(),
              bangcap: editBangcap.trim(),
            }
          : g,
      ),
    }));
    setFeedback({ ok: true, msg: '✓ Đã cập nhật Hồ sơ Giảng viên lên CSDL MySQL!' });
  };

  const handleChangeTeacherPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPwd.trim() || newPwd.trim().length < 4) {
      setFeedback({ ok: false, msg: 'Mật khẩu mới phải có ít nhất 4 ký tự.' });
      return;
    }
    if (newPwd !== confirmPwd) {
      setFeedback({ ok: false, msg: 'Mật khẩu xác nhận không khớp.' });
      return;
    }
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mand: teacher.mand,
          oldPassword: oldPwd,
          newPassword: newPwd,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setFeedback({ ok: Boolean(data.success), msg: data.message });
        if (data.success && data.db) {
          updateDb(() => data.db);
          setOldPwd('');
          setNewPwd('');
          setConfirmPwd('');
        }
        return;
      }
    } catch {
      updateDb((prev) => ({
        ...prev,
        NGUOIDUNG: prev.NGUOIDUNG.map((u) =>
          u.mand === teacher.mand ? { ...u, matkhau_hash: hashPasswordSha256(newPwd.trim()) } : u,
        ),
      }));
      setFeedback({ ok: true, msg: '✓ Đã cập nhật mật khẩu mới (SHA-256) thành công!' });
      setOldPwd('');
      setNewPwd('');
      setConfirmPwd('');
    }
  };

  // ===========================================================================
  // TÍNH TOÁN DỮ LIỆU CHO GIAO DIỆN CYBERSOFT TEACHER PORTAL
  // ===========================================================================
  const skillGroupsMap = new Map<string, BaiHocLop[]>();
  classLessons.forEach((b) => {
    const key = b.kynang_trongtam;
    const arr = skillGroupsMap.get(key) || [];
    arr.push(b);
    skillGroupsMap.set(key, arr);
  });
  const skillGroups = Array.from(skillGroupsMap.entries()).map(([skill, lessons], idx) => {
    const lIds = new Set(lessons.map((l) => l.mabaihoc));
    const hws = classAssignments.filter((bt) => lIds.has(bt.mabaihoc));
    const docsCount = db.TAILIEU_BAIHOC.filter(
      (t) => t.mabaihoc && lIds.has(t.mabaihoc),
    ).length;
    const taughtCount = lessons.filter((l) => Boolean(l.ngayhoc_thucte)).length;
    return {
      skill,
      displayTitle: SKILL_DISPLAY_TITLES[skill] || skill.toUpperCase(),
      lessons,
      assignments: hws,
      docsCount,
      taughtRatio: `${taughtCount || lessons.length}/${lessons.length}`,
      color: PIE_COLORS[idx % PIE_COLORS.length],
    };
  });

  const classBtIds = new Set(classAssignments.map((a) => a.mabaitap));
  const classSubmissions = db.BAINOP_HV.filter((bn) => classBtIds.has(bn.mabaitap));
  const pendingGradeInClass = classSubmissions.filter((bn) => !bn.nhanxet_gv);
  const gradedInClass = classSubmissions.filter((bn) => Boolean(bn.nhanxet_gv));
  const allClassMaterials = db.TAILIEU_BAIHOC.filter(
    (t) => t.mabaihoc && lessonIds.has(t.mabaihoc),
  );

  const studentLeaderboard = enrolledStudents
    .map((hv) => {
      const subs = classSubmissions.filter((s) => s.mahv === hv.mahv);
      const onTime = subs.filter((s) => s.trangthai_nop === 'Đúng hạn').length;
      const graded = subs.filter((s) => Boolean(s.nhanxet_gv)).length;
      const points = onTime * 50 + subs.length * 30 + graded * 20;
      return {
        ...hv,
        subsCount: subs.length,
        onTimeCount: onTime,
        points,
      };
    })
    .sort((a, b) => b.points - a.points || a.mahv.localeCompare(b.mahv));

  const onTimeTotal = classSubmissions.filter((s) => s.trangthai_nop === 'Đúng hạn').length;
  const lateTotal = classSubmissions.filter((s) => s.trangthai_nop === 'Trễ hạn').length;
  const expectedSubmissionsTotal = Math.max(
    1,
    enrolledStudents.length * classAssignments.length,
  );
  const unsubmittedTotal = Math.max(0, expectedSubmissionsTotal - classSubmissions.length);

  const pieSegments = [
    { label: 'Nộp đúng hạn', count: onTimeTotal, color: '#10b981' },
    { label: 'Nộp trễ hạn', count: lateTotal, color: '#f59e0b' },
    { label: 'Chưa nộp / Quá hạn', count: unsubmittedTotal, color: '#ef4444' },
  ];

  const teacherAccount = db.NGUOIDUNG.find((u) => u.mand === teacher.mand);
  const showTeacherDefaultPwdBanner = isUsingDefaultInitialPassword(teacherAccount?.matkhau_hash);
  const schedulePills = getSchedulePills(currentShift?.cacthu, currentShift?.khunggio);

  return (
    <div className="space-y-4 text-xs">
      {showTeacherDefaultPwdBanner && currentView !== 'TEACHER_PROFILE' && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Bảo mật tài khoản Giảng viên:</strong> Tài khoản của Thầy/Cô vẫn đang dùng mật khẩu khởi tạo mặc định (<code>123456</code>). Vui lòng đổi sang mật khẩu cá nhân!
            </span>
          </div>
          <button
            type="button"
            onClick={() => switchView('TEACHER_PROFILE')}
            className="px-3.5 py-1.5 rounded-xl bg-[#8D8741] hover:bg-[#757033] text-white font-extrabold cursor-pointer"
          >
            Đổi mật khẩu ngay →
          </button>
        </div>
      )}

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border font-bold flex items-center justify-between shadow-sm ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          <span>{feedback.msg}</span>
          <button onClick={() => setFeedback(null)} className="underline text-[11px] cursor-pointer">
            Đóng
          </button>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 1: TỔNG QUAN LỚP HỌC CHUẨN GIAO DIỆN CYBERSOFT TEACHER (ẢNH) */}
      {/* ===================================================================== */}
      {currentView === 'TEACHER_DASHBOARD' && (
        <div className="space-y-5">
          {/* Thanh chọn nhanh lớp phụ trách & Tên Giảng viên góc phải giống thanh đỉnh trong ảnh */}
          <div className="bg-white rounded-xl border border-slate-200 px-4 py-2.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#8D8741]">
                Lớp đang phụ trách:
              </span>
              <div className="relative">
                <select
                  value={currentClass?.malop || ''}
                  onChange={(e) => handleSelectClass(e.target.value)}
                  className="appearance-none bg-[#FDF8E6] hover:bg-[#FBEEC1] border border-[#DAAD86] text-[#4a4620] font-extrabold text-xs px-3.5 py-1.5 pr-8 rounded-lg cursor-pointer focus:outline-none"
                >
                  {myClasses.map((cls) => (
                    <option key={cls.malop} value={cls.malop}>
                      {cls.malop} – {cls.tenlop}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#4a4620] absolute right-2.5 top-2 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <span>Giảng viên:</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-900 font-extrabold">
                {teacher.hoten} ({teacher.magv}) ▾
              </span>
            </div>
          </div>

          {/* KHUNG THẺ THÔNG TIN LỚP HỌC CÓ DẢI VIỀN ĐỈNH VÀNG CAM & 2 NÚT ĐIỂM DANH GIỐNG HỆT ẢNH */}
          <div className="bg-white rounded-2xl border border-[#DAAD86]/80 border-t-[6px] border-t-[#DAAD86] shadow-sm p-6 space-y-6">
            {/* Hàng 1: Tiêu đề lớp + Sĩ số học viên bên trái | 2 nút Điểm Danh & Danh sách điểm danh bên phải */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight">
                  {currentClass?.tenlop} ({currentClass?.malop})
                </h2>
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#b45309]">
                  <Users className="w-4 h-4 fill-[#d97706] text-[#d97706]" />
                  <span>
                    {enrolledStudents.length}/{currentClass?.siso_toida} học viên
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setAttendanceModalMode((prev) =>
                      prev === 'TAKE_ATTENDANCE' ? 'NONE' : 'TAKE_ATTENDANCE',
                    )
                  }
                  className="px-4 py-2 rounded-lg bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold text-xs shadow-sm transition cursor-pointer flex items-center gap-1.5"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Điểm Danh</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAttendanceModalMode((prev) =>
                      prev === 'ATTENDANCE_HISTORY' ? 'NONE' : 'ATTENDANCE_HISTORY',
                    )
                  }
                  className="px-4 py-2 rounded-lg bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-extrabold text-xs shadow-sm transition cursor-pointer flex items-center gap-1.5"
                >
                  <ListChecks className="w-4 h-4" />
                  <span>Danh sách điểm danh</span>
                </button>
              </div>
            </div>

            {/* Hàng 2: Lưới 5 cột NGÀY BẮT ĐẦU | NGÀY KẾT THÚC | HỌC PHÍ | TÊN LỘ TRÌNH | GIẢNG VIÊN giống hệt ảnh */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-1">
              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  NGÀY BẮT ĐẦU
                </div>
                <div className="text-sm font-bold text-slate-800">
                  {formatDateDMY(currentClass?.ngaykhaigiang)}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  NGÀY KẾT THÚC
                </div>
                <div className="text-sm font-bold text-slate-800">
                  {formatDateDMY(currentClass?.ngayketthuc)}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  HỌC PHÍ
                </div>
                <div className="text-sm font-bold text-slate-800">
                  {TRACK_FEES[currentClass?.magiaidoan || ''] || '2.800.000 vnđ'}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  TÊN LỘ TRÌNH
                </div>
                <div className="text-sm font-bold text-slate-800 leading-snug">
                  {currentStage?.tenlotrinh}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  GIẢNG VIÊN
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-md bg-slate-100 text-slate-800 font-bold text-xs">
                    {teacher.hoten}
                  </span>
                </div>
              </div>
            </div>

            {/* Hàng 3: GIÁO VỤ ĐIỀU PHỐI / PHÒNG HỌC & THỜI KHÓA BIỂU (Tối thứ 2, Tối thứ 4...) giống hệt ảnh */}
            <div className="space-y-4 pt-1">
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  GIÁO VỤ ĐIỀU PHỐI &amp; PHÒNG HỌC CỐ ĐỊNH
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-block px-3 py-1 rounded-md bg-slate-100 text-slate-800 font-bold text-xs">
                    {classCoordinatorStaff?.hoten || 'Cô Trần Thị Mai'}
                  </span>
                  <span className="inline-block px-3 py-1 rounded-md bg-slate-100 text-slate-800 font-bold text-xs">
                    {currentRoom?.tenphong} ({currentRoom?.maphong})
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  THỜI KHÓA BIỂU ({currentShift?.khunggio || '18:00–20:00'})
                </div>
                <div className="flex flex-wrap gap-2">
                  {schedulePills.map((pill) => (
                    <span
                      key={pill}
                      className="inline-block px-3.5 py-1 rounded-md bg-slate-100 text-slate-800 font-bold text-xs"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ================================================================= */}
          {/* KHUNG MỞ RỘNG KHI BẤM NÚT [ĐIỂM DANH] HOẶC [DANH SÁCH ĐIỂM DANH]  */}
          {/* ================================================================= */}
          {attendanceModalMode === 'TAKE_ATTENDANCE' && (
            <div className="bg-white rounded-2xl border-2 border-[#22c55e] shadow-md p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#16a34a]" />
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Điểm Danh Chuyên Cần Trực Tiếp Theo Buổi Học – Lớp {currentClass?.malop}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Mặc định tích sẵn Có mặt để thao tác nhanh dưới 60 giây (tối đa 3 chạm). Học viên vắng quá 20% tổng số buổi sẽ có cảnh báo.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={attendanceLessonId}
                    onChange={(e) => setAttendanceLessonId(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 font-bold bg-[#FDF8E6] text-[#4a4620]"
                  >
                    {classLessons.map((les) => (
                      <option key={les.mabaihoc} value={les.mabaihoc}>
                        Buổi {les.buoithu} ({les.ngayhoc_dukien}): {les.tenbaihoc}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setAttendanceModalMode('NONE')}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="p-2.5">Mã HV</th>
                      <th className="p-2.5">Họ và tên Học viên</th>
                      <th className="p-2.5">Số điện thoại</th>
                      <th className="p-2.5 text-center">Trạng thái Điểm danh</th>
                      <th className="p-2.5">Ghi chú / Lý do xin nghỉ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enrolledStudents.map((hv) => {
                      const att = getStudentAttendance(attendanceLessonId, hv.mahv);
                      return (
                        <tr key={hv.mahv} className="hover:bg-slate-50">
                          <td className="p-2.5 font-mono font-bold text-[#8D8741]">{hv.mahv}</td>
                          <td className="p-2.5 font-extrabold text-slate-800">{hv.hoten}</td>
                          <td className="p-2.5 text-slate-600">{hv.sodienthoai}</td>
                          <td className="p-2.5 text-center">
                            <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden">
                              <button
                                type="button"
                                onClick={() =>
                                  setStudentAttendance(attendanceLessonId, hv.mahv, 'CO_MAT')
                                }
                                className={`px-3 py-1 font-bold text-xs cursor-pointer transition ${
                                  att.status === 'CO_MAT'
                                    ? 'bg-[#22c55e] text-white'
                                    : 'bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                ✓ Có mặt
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setStudentAttendance(attendanceLessonId, hv.mahv, 'VANG')
                                }
                                className={`px-3 py-1 font-bold text-xs cursor-pointer transition ${
                                  att.status === 'VANG'
                                    ? 'bg-rose-600 text-white'
                                    : 'bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                ✕ Vắng
                              </button>
                            </div>
                          </td>
                          <td className="p-2.5">
                            <input
                              type="text"
                              value={att.note}
                              onChange={(e) =>
                                setStudentAttendance(
                                  attendanceLessonId,
                                  hv.mahv,
                                  att.status,
                                  e.target.value,
                                )
                              }
                              placeholder="Ghi chú nếu học viên xin nghỉ..."
                              className="w-full rounded-lg border border-slate-200 px-2.5 py-1 text-xs"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAttendanceModalMode('NONE')}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-bold cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={handleSaveAttendanceSession}
                  className="px-5 py-2 rounded-lg bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold shadow-sm cursor-pointer"
                >
                  Lưu Điểm Danh Buổi Học
                </button>
              </div>
            </div>
          )}

          {attendanceModalMode === 'ATTENDANCE_HISTORY' && (
            <div className="bg-white rounded-2xl border-2 border-[#0ea5e9] shadow-md p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <ListChecks className="w-5 h-5 text-[#0284c7]" />
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Danh Sách Điểm Danh &amp; Tỷ Lệ Chuyên Cần Toàn Lớp ({currentClass?.malop})
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Tự động cảnh báo những học viên có tỷ lệ vắng mặt vượt quá 20% tổng số buổi đã học.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAttendanceModalMode('NONE')}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="p-2.5">Mã HV</th>
                      <th className="p-2.5">Họ và tên</th>
                      {classLessons.map((les) => (
                        <th key={les.mabaihoc} className="p-2.5 text-center">
                          Buổi {les.buoithu}
                        </th>
                      ))}
                      <th className="p-2.5 text-center">Tỷ lệ Chuyên cần</th>
                      <th className="p-2.5 text-center">Đánh giá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enrolledStudents.map((hv) => {
                      const totalSessions = Math.max(1, classLessons.length);
                      const absentCount = classLessons.filter(
                        (les) => getStudentAttendance(les.mabaihoc, hv.mahv).status === 'VANG',
                      ).length;
                      const presentCount = totalSessions - absentCount;
                      const absentPct = Math.round((absentCount / totalSessions) * 100);
                      const attendPct = 100 - absentPct;
                      const isWarning = absentPct > 20;

                      return (
                        <tr key={hv.mahv} className="hover:bg-slate-50">
                          <td className="p-2.5 font-mono font-bold text-[#8D8741]">{hv.mahv}</td>
                          <td className="p-2.5 font-extrabold text-slate-800">{hv.hoten}</td>
                          {classLessons.map((les) => {
                            const st = getStudentAttendance(les.mabaihoc, hv.mahv).status;
                            return (
                              <td key={les.mabaihoc} className="p-2.5 text-center">
                                {st === 'CO_MAT' ? (
                                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                                    Có mặt
                                  </span>
                                ) : (
                                  <span className="inline-block px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold text-[11px]">
                                    Vắng
                                  </span>
                                )}
                              </td>
                            );
                          })}
                          <td className="p-2.5 text-center font-extrabold text-slate-900">
                            {presentCount}/{totalSessions} buổi ({attendPct}%)
                          </td>
                          <td className="p-2.5 text-center">
                            {isWarning ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-[11px]">
                                <AlertTriangle className="w-3 h-3" /> Cảnh báo vắng &gt; 20%
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                                <CheckCircle2 className="w-3 h-3" /> Chuyên cần tốt
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* THANH 6 TAB NGANG CHUẨN CYBERSOFT TEACHER PORTAL (ẢNH MẪU)         */}
          {/* ================================================================= */}
          <div className="border-b border-slate-200 flex flex-wrap items-center gap-6 px-1">
            {[
              { key: 'DOCS_AND_HW', label: 'Tài liệu và bài tập' },
              { key: 'VIDEO_BY_SESSION', label: 'Bài giảng xem lại theo buổi' },
              { key: 'COURSE_SYLLABUS', label: 'Khóa học' },
              { key: 'ALL_SESSIONS', label: 'Tất cả buổi học' },
              {
                key: 'STUDENT_LIST',
                label: `Danh sách học viên (${enrolledStudents.length})`,
              },
              { key: 'CLASS_REPORT', label: 'Report lớp học' },
            ].map((tab) => {
              const isActive = overviewTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setOverviewTab(
                      tab.key as
                        | 'DOCS_AND_HW'
                        | 'VIDEO_BY_SESSION'
                        | 'COURSE_SYLLABUS'
                        | 'ALL_SESSIONS'
                        | 'STUDENT_LIST'
                        | 'CLASS_REPORT',
                    )
                  }
                  className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer ${
                    isActive
                      ? 'border-[#0ea5e9] text-[#0ea5e9]'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* ================================================================= */}
          {/* NỘI DUNG TAB 1: TÀI LIỆU VÀ BÀI TẬP (CÁC THANH ACCORDION MÀU KEM) */}
          {/* ================================================================= */}
          {overviewTab === 'DOCS_AND_HW' && (
            <div className="space-y-3">
              {skillGroups.map((sg) => {
                const isOpen = Boolean(openAccordions[sg.skill]);
                return (
                  <div
                    key={sg.skill}
                    className="rounded-xl border border-[#DAAD86]/70 bg-[#FDF8E6] overflow-hidden shadow-sm transition"
                  >
                    {/* Thanh tiêu đề Chuyên đề màu kem giống hệt > PYTHON / > STREAMLIT trong ảnh */}
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordions((prev) => ({
                          ...prev,
                          [sg.skill]: !prev[sg.skill],
                        }))
                      }
                      className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#FBEEC1]/70 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4 text-slate-700 shrink-0" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-700 shrink-0" />
                        )}
                        <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-slate-800">
                          {sg.displayTitle}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] font-bold">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#DAAD86] text-[#4a4620]">
                          {sg.lessons.length} buổi học
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#DAAD86] text-[#3f7697]">
                          {sg.docsCount} tài liệu • {sg.assignments.length} bài tập
                        </span>
                      </div>
                    </button>

                    {/* Nội dung bên trong khi bấm mở thanh Chuyên đề */}
                    {isOpen && (
                      <div className="bg-white border-t border-[#DAAD86]/50 p-5 space-y-4">
                        {sg.lessons.map((les) => {
                          const docs = db.TAILIEU_BAIHOC.filter(
                            (t) => t.mabaihoc === les.mabaihoc,
                          );
                          const lesHws = classAssignments.filter(
                            (bt) => bt.mabaihoc === les.mabaihoc,
                          );
                          return (
                            <div
                              key={les.mabaihoc}
                              className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <span className="px-2.5 py-0.5 rounded bg-[#8D8741] text-white font-extrabold text-[11px] mr-2">
                                    Buổi {les.buoithu}
                                  </span>
                                  <span className="font-extrabold text-sm text-[#4a4620]">
                                    {les.tenbaihoc}
                                  </span>
                                  <span className="ml-2 text-[11px] text-slate-500">
                                    (Ngày học: {formatDateDMY(les.ngayhoc_thucte || les.ngayhoc_dukien)})
                                  </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedMabaihoc(les.mabaihoc);
                                      setLessonRightTab('EDIT_LESSON');
                                      switchView('TEACHER_LESSONS');
                                    }}
                                    className="px-3 py-1 rounded-lg bg-[#659DBD] hover:bg-[#4f87a8] text-white font-bold text-[11px] cursor-pointer"
                                  >
                                    + Đăng tài liệu buổi này
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedMabaihoc(les.mabaihoc);
                                      setLessonRightTab('ASSIGN_HW');
                                      switchView('TEACHER_LESSONS');
                                    }}
                                    className="px-3 py-1 rounded-lg bg-[#8D8741] hover:bg-[#757033] text-white font-bold text-[11px] cursor-pointer"
                                  >
                                    + Giao bài tập
                                  </button>
                                </div>
                              </div>

                              <p className="text-slate-600 text-xs">{les.tomtat_noidung}</p>

                              {/* Danh sách Tài liệu của buổi học */}
                              <div className="space-y-1.5 pt-1">
                                <div className="text-[11px] font-extrabold uppercase text-slate-500">
                                  Tài liệu buổi học ({docs.length}):
                                </div>
                                {docs.length === 0 ? (
                                  <div className="text-slate-400 italic text-[11px]">
                                    Chưa có tài liệu đính kèm cho buổi này.
                                  </div>
                                ) : (
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {docs.map((d) => {
                                      const isAudio =
                                        d.loai_file === '.mp3' || d.loai_file === '.wav';
                                      return (
                                        <div
                                          key={d.matailieu}
                                          className="p-2.5 rounded-lg bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-2"
                                        >
                                          <div className="flex items-center gap-2 min-w-0">
                                            {isAudio ? (
                                              <Volume2 className="w-4 h-4 text-[#0ea5e9] shrink-0" />
                                            ) : (
                                              <FileText className="w-4 h-4 text-rose-600 shrink-0" />
                                            )}
                                            <span className="font-bold text-slate-800 truncate">
                                              {d.ten_file}
                                            </span>
                                          </div>
                                          <div className="flex items-center gap-1.5">
                                            <a
                                              href={d.duongdan_file}
                                              download={d.ten_file}
                                              className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px]"
                                            >
                                              Tải về
                                            </a>
                                            <button
                                              type="button"
                                              onClick={() => handleDeleteMaterial(d.matailieu)}
                                              className="px-2 py-1 rounded text-rose-600 hover:bg-rose-50 font-bold text-[11px] cursor-pointer"
                                            >
                                              Xóa
                                            </button>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>

                              {/* Danh sách Bài tập rèn luyện của buổi học */}
                              {lesHws.length > 0 && (
                                <div className="space-y-1.5 pt-1">
                                  <div className="text-[11px] font-extrabold uppercase text-[#8D8741]">
                                    Bài tập rèn luyện đã giao ({lesHws.length}):
                                  </div>
                                  {lesHws.map((bt) => {
                                    const btSubs = db.BAINOP_HV.filter(
                                      (s) => s.mabaitap === bt.mabaitap,
                                    );
                                    return (
                                      <div
                                        key={bt.mabaitap}
                                        className="p-3 rounded-lg bg-[#FDF8E6] border border-[#DAAD86] flex flex-wrap items-center justify-between gap-2"
                                      >
                                        <div>
                                          <div className="font-extrabold text-[#4a4620]">
                                            [{bt.mabaitap}] {bt.tenbaitap}
                                          </div>
                                          <div className="text-[11px] text-slate-600">
                                            Hạn nộp: <strong className="text-rose-700">{bt.hannop}</strong> • Đã nộp:{' '}
                                            <strong>
                                              {btSubs.length}/{enrolledStudents.length} học viên
                                            </strong>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setSelectedMabaitap(bt.mabaitap);
                                            switchView('TEACHER_GRADING');
                                          }}
                                          className="px-3 py-1.5 rounded-lg bg-[#1e293b] hover:bg-[#8D8741] text-white font-bold text-[11px] cursor-pointer"
                                        >
                                          Chấm bài &amp; Nhận xét ({btSubs.length}) →
                                        </button>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* ================================================================= */}
          {/* NỘI DUNG TAB 2: BÀI GIẢNG XEM LẠI THEO BUỔI                        */}
          {/* ================================================================= */}
          {overviewTab === 'VIDEO_BY_SESSION' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Bài Giảng &amp; Audio Luyện Nghe Theo Từng Buổi Học ({currentClass?.malop})
                </h3>
                <select
                  value={currentLesson?.mabaihoc || ''}
                  onChange={(e) => setSelectedMabaihoc(e.target.value)}
                  className="rounded-lg border border-[#DAAD86] bg-[#FDF8E6] px-3 py-1.5 font-extrabold text-[#4a4620]"
                >
                  {classLessons.map((les) => (
                    <option key={les.mabaihoc} value={les.mabaihoc}>
                      Buổi {les.buoithu}: {les.tenbaihoc}
                    </option>
                  ))}
                </select>
              </div>

              {currentLesson && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#FDF8E6] border border-[#DAAD86]/70 space-y-2">
                    <div className="text-xs font-extrabold uppercase text-[#8D8741]">
                      Buổi {currentLesson.buoithu} • Kỹ năng: {currentLesson.kynang_trongtam} • Ngày dạy:{' '}
                      {formatDateDMY(currentLesson.ngayhoc_thucte || currentLesson.ngayhoc_dukien)}
                    </div>
                    <h4 className="text-base font-extrabold text-[#4a4620]">
                      {currentLesson.tenbaihoc}
                    </h4>
                    <p className="text-slate-700 leading-relaxed">{currentLesson.tomtat_noidung}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="font-extrabold text-slate-800">
                      Tệp Audio / Bài giảng đính kèm của Buổi {currentLesson.buoithu}:
                    </div>
                    {db.TAILIEU_BAIHOC.filter((t) => t.mabaihoc === currentLesson.mabaihoc).map(
                      (d) => {
                        const isAudio = d.loai_file === '.mp3' || d.loai_file === '.wav';
                        return (
                          <div
                            key={d.matailieu}
                            className="p-3.5 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-2.5">
                              {isAudio ? (
                                <Volume2 className="w-5 h-5 text-[#0ea5e9]" />
                              ) : (
                                <FileText className="w-5 h-5 text-rose-600" />
                              )}
                              <div>
                                <div className="font-bold text-slate-900">{d.ten_file}</div>
                                <div className="text-[11px] text-slate-400">
                                  Định dạng: {d.loai_file} • Ngày đăng: {d.ngaytao}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {isAudio && (
                                <audio
                                  controls
                                  preload="metadata"
                                  src={d.duongdan_file}
                                  className="h-8 max-w-[240px]"
                                />
                              )}
                              <a
                                href={d.duongdan_file}
                                download={d.ten_file}
                                className="px-3 py-1.5 rounded-lg bg-[#659DBD] text-white font-bold"
                              >
                                Tải xuống
                              </a>
                            </div>
                          </div>
                        );
                      },
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* NỘI DUNG TAB 3: KHÓA HỌC & ĐỀ CƯƠNG KHUNG                          */}
          {/* ================================================================= */}
          {overviewTab === 'COURSE_SYLLABUS' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase text-[#8D8741]">
                  Khung chương trình chuẩn của Trung tâm
                </span>
                <h3 className="text-sm font-extrabold text-[#4a4620]">
                  {currentStage?.tenlotrinh} (Tổng thời lượng: {currentStage?.sobuoi} buổi)
                </h3>
              </div>
              <div className="space-y-2.5">
                {db.KHUNG_BAIHOC.filter((k) => k.magiaidoan === currentClass?.magiaidoan)
                  .sort((a, b) => a.buoithu - b.buoithu)
                  .map((k) => {
                    const sampleDocs = db.TAILIEU_BAIHOC.filter((t) => t.makhung === k.makhung);
                    return (
                      <div
                        key={k.makhung}
                        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-extrabold text-[#4a4620]">
                            Buổi {k.buoithu}: {k.tenbaihoc}
                          </div>
                          <div className="text-slate-600 mt-0.5">{k.tomtat_noidung}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#FDF8E6] border border-[#DAAD86] text-[#8D8741] font-bold">
                            {k.kynang_trongtam}
                          </span>
                          <span className="text-[11px] font-bold text-slate-500">
                            {sampleDocs.length} học liệu gốc
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* NỘI DUNG TAB 4: TẤT CẢ BUỔI HỌC CỦA LỚP                            */}
          {/* ================================================================= */}
          {overviewTab === 'ALL_SESSIONS' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Danh Sách Toàn Bộ Buổi Học Của Lớp {currentClass?.malop}
                </h3>
                <button
                  type="button"
                  onClick={() => switchView('TEACHER_LESSONS')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#8D8741] text-white font-bold cursor-pointer"
                >
                  Mở Timeline &amp; Upload Học liệu →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="p-2.5">Buổi</th>
                      <th className="p-2.5">Chuyên đề / Tên bài học</th>
                      <th className="p-2.5">Kỹ năng</th>
                      <th className="p-2.5">Ngày dự kiến</th>
                      <th className="p-2.5">Ngày thực tế</th>
                      <th className="p-2.5 text-center">Tài liệu</th>
                      <th className="p-2.5 text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {classLessons.map((les) => {
                      const docs = db.TAILIEU_BAIHOC.filter((t) => t.mabaihoc === les.mabaihoc);
                      return (
                        <tr key={les.mabaihoc} className="hover:bg-slate-50">
                          <td className="p-2.5 font-extrabold text-[#8D8741]">
                            Buổi {les.buoithu}
                          </td>
                          <td className="p-2.5 font-bold text-slate-800">{les.tenbaihoc}</td>
                          <td className="p-2.5">{les.kynang_trongtam}</td>
                          <td className="p-2.5">{formatDateDMY(les.ngayhoc_dukien)}</td>
                          <td className="p-2.5 font-bold text-emerald-700">
                            {formatDateDMY(les.ngayhoc_thucte)}
                          </td>
                          <td className="p-2.5 text-center font-bold">{docs.length} file</td>
                          <td className="p-2.5 text-center">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedMabaihoc(les.mabaihoc);
                                switchView('TEACHER_LESSONS');
                              }}
                              className="px-3 py-1 rounded bg-[#FDF8E6] border border-[#DAAD86] text-[#4a4620] font-bold cursor-pointer"
                            >
                              Quản lý buổi học
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* NỘI DUNG TAB 5: DANH SÁCH HỌC VIÊN                                 */}
          {/* ================================================================= */}
          {overviewTab === 'STUDENT_LIST' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Danh Sách Học Viên Đang Theo Học Lớp {currentClass?.malop} ({enrolledStudents.length}/{currentClass?.siso_toida})
                </h3>
                <button
                  type="button"
                  onClick={() => setAttendanceModalMode('TAKE_ATTENDANCE')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#22c55e] text-white font-extrabold cursor-pointer"
                >
                  Điểm danh ngay
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="p-2.5">Mã HV</th>
                      <th className="p-2.5">Họ và tên Học viên</th>
                      <th className="p-2.5">Số điện thoại</th>
                      <th className="p-2.5">Email</th>
                      <th className="p-2.5">Ngày ghi danh</th>
                      <th className="p-2.5 text-center">Bài tập đã nộp</th>
                      <th className="p-2.5 text-center">Điểm chuyên cần BT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {studentLeaderboard.map((st) => (
                      <tr key={st.mahv} className="hover:bg-slate-50">
                        <td className="p-2.5 font-mono font-bold text-[#8D8741]">{st.mahv}</td>
                        <td className="p-2.5 font-extrabold text-slate-800">{st.hoten}</td>
                        <td className="p-2.5">{st.sodienthoai}</td>
                        <td className="p-2.5 text-[#3f7697] font-semibold">{st.email || '—'}</td>
                        <td className="p-2.5">{formatDateDMY(st.ngaydangky)}</td>
                        <td className="p-2.5 text-center font-bold">
                          {st.subsCount}/{classAssignments.length} bài
                        </td>
                        <td className="p-2.5 text-center font-extrabold text-emerald-700">
                          {st.points} điểm
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* NỘI DUNG TAB 6: REPORT LỚP HỌC (BIỂU ĐỒ TRÒN & XẾP HẠNG)          */}
          {/* ================================================================= */}
          {overviewTab === 'CLASS_REPORT' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Bảng Xếp Hạng Chuyên Cần Bài Tập – Lớp {currentClass?.malop}
                </h3>
                <div className="space-y-2.5">
                  {studentLeaderboard.map((st, idx) => (
                    <div
                      key={st.mahv}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#3b5998] text-white font-extrabold text-[11px] flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="font-extrabold text-slate-800">{st.hoten}</div>
                          <div className="text-[11px] text-slate-500">
                            {st.points} Điểm • Đã nộp {st.subsCount}/{classAssignments.length} bài
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-[#e67e22]" />
                        <button
                          type="button"
                          onClick={() => switchView('TEACHER_GRADING')}
                          className="text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          Xem bài
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <h3 className="text-sm font-extrabold text-center text-slate-800">
                  Biểu Đồ Thống Kê Tình Hình Nộp Bài Tập Lớp {currentClass?.malop}
                </h3>
                <TeacherPieChart segments={pieSegments} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 2: BUỔI HỌC & UPLOAD FILE HỌC LIỆU (TIMELINE DỌC CYBERSOFT)   */}
      {/* ===================================================================== */}
      {currentView === 'TEACHER_LESSONS' && (
        <div className="bg-white rounded-3xl border border-[#DAAD86]/70 shadow-sm min-h-[600px] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* CỘT TRÁI (4 CỘT): CÂY TIMELINE DỌC THEO CHUYÊN ĐỀ -> BUỔI 1, BUỔI 2... */}
          <div className="lg:col-span-4 border-r border-slate-200 p-5 space-y-5 bg-[#FDF8E6]/30">
            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={currentClass?.malop || ''}
                  onChange={(e) => handleSelectClass(e.target.value)}
                  className="appearance-none bg-[#DAAD86] hover:bg-[#BC986A] text-[#3d3a1c] font-black text-xs px-4 py-2 pr-8 rounded-xl shadow-sm cursor-pointer focus:outline-none uppercase"
                >
                  {myClasses.map((cls) => (
                    <option key={cls.malop} value={cls.malop}>
                      {cls.malop}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#3d3a1c] absolute right-2.5 top-2.5 pointer-events-none" />
              </div>

              <button
                type="button"
                onClick={() => switchView('TEACHER_DASHBOARD')}
                title="Quay lại Tổng quan"
                className="px-4 py-2 rounded-xl bg-[#DAAD86] hover:bg-[#BC986A] text-[#3d3a1c] font-black flex items-center justify-center shadow-sm cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="relative pl-6 space-y-6">
              <div className="absolute left-7 top-4 bottom-4 w-1 bg-[#DAAD86]/70 rounded-full" />

              {skillGroups.map((sg) => {
                const isEng = currentClass?.magiaidoan.includes('ENG');
                const GroupIcon = isEng ? Headphones : Monitor;
                return (
                  <div key={sg.skill} className="relative space-y-2.5">
                    <div className="flex items-center gap-3 -ml-5">
                      <div
                        className="w-12 h-12 rounded-full bg-white border-4 flex items-center justify-center shadow-md shrink-0 z-10"
                        style={{ borderColor: sg.color }}
                      >
                        <GroupIcon className="w-5 h-5" style={{ color: sg.color }} />
                      </div>
                      <div>
                        <span className="font-black text-xs uppercase text-emerald-600 tracking-wide">
                          {sg.skill}
                        </span>{' '}
                        <span className="text-slate-400 font-semibold text-xs">
                          ({sg.assignments.length} bài tập)
                        </span>
                      </div>
                    </div>

                    <div className="pl-9 space-y-2">
                      {sg.lessons.map((les) => {
                        const isSelected = currentLesson?.mabaihoc === les.mabaihoc;
                        const lesHws = classAssignments.filter(
                          (bt) => bt.mabaihoc === les.mabaihoc,
                        );
                        return (
                          <button
                            key={les.mabaihoc}
                            type="button"
                            onClick={() => setSelectedMabaihoc(les.mabaihoc)}
                            className={`w-full text-left px-3 py-2 rounded-xl transition flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? 'bg-emerald-50 border border-emerald-300 shadow-sm'
                                : 'hover:bg-white/80'
                            }`}
                          >
                            <div>
                              <span className="font-extrabold text-emerald-600 text-xs">
                                Buổi {les.buoithu}
                              </span>
                              {lesHws.length > 0 && (
                                <span className="ml-1.5 text-[11px] font-bold text-[#e67e22]">
                                  ({lesHws.length} bài tập)
                                </span>
                              )}
                              <div className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                                {les.tenbaihoc}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CỘT PHẢI (8 CỘT): QUẢN LÝ TÀI LIỆU & NỘI DUNG BUỔI HỌC ĐANG CHỌN */}
          <div className="lg:col-span-8 p-6 space-y-5">
            {currentLesson &&
              (() => {
                const docs = db.TAILIEU_BAIHOC.filter(
                  (t) => t.mabaihoc === currentLesson.mabaihoc,
                );
                const lesHws = classAssignments.filter(
                  (bt) => bt.mabaihoc === currentLesson.mabaihoc,
                );
                return (
                  <>
                    <div className="flex flex-wrap items-center gap-6 border-b border-slate-200">
                      <button
                        type="button"
                        onClick={() => setLessonRightTab('LESSON_DOCS')}
                        className={`pb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold border-b-2 transition cursor-pointer ${
                          lessonRightTab === 'LESSON_DOCS'
                            ? 'border-[#2563eb] text-[#2563eb]'
                            : 'border-transparent text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span className="w-6 h-6 rounded bg-[#1e293b] text-white flex items-center justify-center">
                          <FolderOpen className="w-3.5 h-3.5" />
                        </span>
                        <span>Tài Liệu Buổi Học({docs.length})</span>
                        {docs.length > 0 && (
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setLessonRightTab('EDIT_LESSON')}
                        className={`pb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold border-b-2 transition cursor-pointer ${
                          lessonRightTab === 'EDIT_LESSON'
                            ? 'border-[#1e293b] text-[#1e293b]'
                            : 'border-transparent text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span className="w-6 h-6 rounded bg-[#1e293b] text-white flex items-center justify-center">
                          <Video className="w-3.5 h-3.5" />
                        </span>
                        <span>Cập nhật Bài Giảng &amp; Upload File</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setLessonRightTab('ASSIGN_HW')}
                        className={`pb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold border-b-2 transition cursor-pointer ${
                          lessonRightTab === 'ASSIGN_HW'
                            ? 'border-[#8D8741] text-[#8D8741]'
                            : 'border-transparent text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span className="w-6 h-6 rounded bg-[#8D8741] text-white flex items-center justify-center">
                          <FilePlus2 className="w-3.5 h-3.5" />
                        </span>
                        <span>Giao Bài Tập Buổi Này({lesHws.length})</span>
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FDF8E6] border border-[#DAAD86]/60 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-bold uppercase text-[#8D8741]">
                          Lớp {currentClass?.malop} • Buổi {currentLesson.buoithu} (Ngày dạy:{' '}
                          {formatDateDMY(currentLesson.ngayhoc_dukien)})
                        </div>
                        <h3 className="text-base font-extrabold text-[#4a4620]">
                          {currentLesson.tenbaihoc}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white border border-[#DAAD86] text-[#8D8741] font-extrabold">
                        {currentLesson.kynang_trongtam}
                      </span>
                    </div>

                    {lessonRightTab === 'LESSON_DOCS' && (
                      <div className="space-y-3">
                        <div className="space-y-2.5">
                          {docs.map((d) => {
                            const isAudio =
                              d.loai_file === '.mp3' || d.loai_file === '.wav';
                            return (
                              <div
                                key={d.matailieu}
                                className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-between gap-3"
                              >
                                <div className="flex items-center gap-3">
                                  {isAudio ? (
                                    <Volume2 className="w-5 h-5 text-[#2563eb] shrink-0" />
                                  ) : (
                                    <FileText className="w-5 h-5 text-rose-600 shrink-0" />
                                  )}
                                  <div>
                                    <div className="font-bold text-slate-800 text-sm">
                                      {d.ten_file}
                                    </div>
                                    <div className="text-[11px] text-slate-400">
                                      Định dạng: {d.loai_file} • Đăng lúc: {d.ngaytao}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <a
                                    href={d.duongdan_file}
                                    download={d.ten_file}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                                  >
                                    <Download className="w-3.5 h-3.5" /> Tải về
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteMaterial(d.matailieu)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" /> Xóa
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={() => setLessonRightTab('EDIT_LESSON')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8D8741] text-white font-extrabold cursor-pointer"
                        >
                          <Upload className="w-4 h-4" /> + Upload thêm tệp học liệu từ máy tính
                        </button>
                      </div>
                    )}

                    {lessonRightTab === 'EDIT_LESSON' && (
                      <form onSubmit={handleUploadMaterials} className="space-y-3">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">
                            Tiêu đề bài giảng Buổi {currentLesson.buoithu}
                          </label>
                          <input
                            type="text"
                            value={tenbaihocEdit}
                            onChange={(e) => setTenbaihocEdit(e.target.value)}
                            placeholder={currentLesson.tenbaihoc}
                            className="w-full rounded-xl border border-slate-300 px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">
                            Tóm tắt nội dung đã dạy &amp; Dặn dò học viên
                          </label>
                          <textarea
                            rows={2}
                            value={tomtatEdit}
                            onChange={(e) => setTomtatEdit(e.target.value)}
                            placeholder={currentLesson.tomtat_noidung}
                            className="w-full rounded-xl border border-slate-300 px-3 py-2"
                          />
                        </div>
                        <div className="p-4 rounded-xl bg-[#FDF8E6] border border-[#DAAD86] space-y-2.5">
                          <div className="font-bold text-[#4a4620]">
                            Chọn tệp học liệu từ máy tính (.mp3, .pdf, .pptx, .xlsx, .docx):
                          </div>
                          <input
                            type="file"
                            multiple
                            onChange={handleLessonFilesInput}
                            className="block w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:font-bold file:bg-[#8D8741] file:text-white"
                          />
                          {stagedFiles.length > 0 && (
                            <div className="space-y-1">
                              {stagedFiles.map((f, i) => (
                                <div
                                  key={i}
                                  className="p-2 rounded bg-white border border-slate-200 font-semibold"
                                >
                                  ✓ {f.ten_file} ({f.loai_file})
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <button
                          type="submit"
                          disabled={uploadingFiles}
                          className="w-full py-2.5 rounded-xl bg-[#8D8741] hover:bg-[#757033] text-white font-extrabold shadow cursor-pointer"
                        >
                          Lưu Nội Dung Buổi Học &amp; Đăng Học Liệu Lên MySQL
                        </button>
                      </form>
                    )}

                    {lessonRightTab === 'ASSIGN_HW' && (
                      <form onSubmit={handleCreateAssignment} className="space-y-3">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">
                            Tên bài tập rèn luyện giao cho Buổi {currentLesson.buoithu} *
                          </label>
                          <input
                            type="text"
                            value={tenBt}
                            onChange={(e) => setTenBt(e.target.value)}
                            placeholder="VD: Bài tập rèn luyện phản xạ Nghe / Thực hành Excel"
                            className="w-full rounded-xl border border-slate-300 px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">
                            Yêu cầu làm bài chi tiết *
                          </label>
                          <textarea
                            rows={2}
                            value={yeucauBt}
                            onChange={(e) => setYeucauBt(e.target.value)}
                            placeholder="Hướng dẫn học viên cách làm bài và định dạng file nộp..."
                            className="w-full rounded-xl border border-slate-300 px-3 py-2"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Đính kèm tệp đề bài từ máy tính
                            </label>
                            <input
                              type="file"
                              onChange={handleAssignmentFileChange}
                              className="block w-full text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#659DBD] file:text-white file:font-bold"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Hạn chót nộp bài (Deadline) *
                            </label>
                            <input
                              type="text"
                              value={hannopBt}
                              onChange={(e) => setHannopBt(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 px-3 py-2 font-bold text-rose-700"
                            />
                          </div>
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-xl bg-[#659DBD] hover:bg-[#4f87a8] text-white font-extrabold shadow cursor-pointer"
                        >
                          Giao Bài Tập Mới Cho Lớp {currentClass?.malop}
                        </button>
                      </form>
                    )}
                  </>
                );
              })()}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 3: HỆ THỐNG SẮP LỊCH & LỚP PHỤ TRÁCH                         */}
      {/* ===================================================================== */}
      {currentView === 'TEACHER_CLASSES' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myClasses.map((l) => {
              const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === l.magiaidoan);
              const phong = db.PHONGHOC.find((p) => p.maphong === l.maphong);
              const ca = db.CAHOC.find((c) => c.macahoc === l.macahoc);
              const isSelected = l.malop === selectedMalop;
              return (
                <div
                  key={l.malop}
                  onClick={() => handleSelectClass(l.malop)}
                  className={`p-5 rounded-2xl border-2 cursor-pointer transition space-y-2 ${
                    isSelected
                      ? 'bg-[#FDF8E6] border-[#8D8741] shadow-md'
                      : 'bg-white border-slate-200 hover:border-[#DAAD86]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-extrabold text-sm text-[#4a4620]">
                      {l.malop}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#8D8741] text-white">
                      {l.trangthai} • Sĩ số: {l.siso_hientai}/{l.siso_toida}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-slate-900">{l.tenlop}</div>
                  <div className="text-slate-600">{gd?.tenlotrinh}</div>
                  <div className="pt-2 border-t border-slate-200/80 flex flex-wrap justify-between gap-2 text-[11px] font-semibold text-slate-700">
                    <span>Phòng: {phong?.tenphong}</span>
                    <span>Ca dạy: {ca?.tencahoc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 4: KHÓA HỌC & GIAO BÀI TẬP RÈN LUYỆN                         */}
      {/* ===================================================================== */}
      {currentView === 'TEACHER_ASSIGNMENTS' && (
        <div className="bg-white rounded-2xl border border-[#DAAD86]/70 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-[#4a4620]">
              Danh sách Bài tập đã giao cho Lớp {selectedMalop} ({classAssignments.length} bài)
            </h3>
            <button
              type="button"
              onClick={() => {
                setLessonRightTab('ASSIGN_HW');
                switchView('TEACHER_LESSONS');
              }}
              className="px-4 py-2 rounded-xl bg-[#8D8741] text-white font-bold cursor-pointer"
            >
              + Giao bài tập mới theo buổi
            </button>
          </div>
          <div className="space-y-3">
            {classAssignments.map((bt) => {
              const les = db.BAIHOC_LOP.find((b) => b.mabaihoc === bt.mabaihoc);
              return (
                <div
                  key={bt.mabaitap}
                  className="p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-[11px] font-bold text-[#8D8741] uppercase">
                      Buổi {les?.buoithu}: {les?.tenbaihoc}
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">
                      [{bt.mabaitap}] {bt.tenbaitap}
                    </div>
                    <div className="text-slate-600 mt-0.5">{bt.noidung_yeucau}</div>
                    <div className="text-[11px] text-rose-700 font-bold mt-1">
                      Hạn nộp: {bt.hannop} • Đề bài: {bt.file_debai}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMabaitap(bt.mabaitap);
                      switchView('TEACHER_GRADING');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#659DBD] text-white font-bold cursor-pointer"
                  >
                    Mở chấm bài →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 5: NHẬN XÉT GIẢNG VIÊN & CHẤM BÀI TẬP                        */}
      {/* ===================================================================== */}
      {currentView === 'TEACHER_GRADING' && (
        <div className="bg-white rounded-2xl border border-[#DAAD86]/70 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-[#8D8741]" />
              <div>
                <h3 className="text-sm font-extrabold text-[#4a4620]">
                  Chấm Bài Tập &amp; Nhận Xét Sửa Bài Chi Tiết – Lớp {selectedMalop}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Khi Giảng viên lưu nhận xét sửa bài, hệ thống tự động khóa quyền nộp lại của Học viên
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedMabaitap}
                onChange={(e) => setSelectedMabaitap(e.target.value)}
                className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-bold text-[#4a4620]"
              >
                {classAssignments.map((bt) => (
                  <option key={bt.mabaitap} value={bt.mabaitap}>
                    {bt.mabaitap} – {bt.tenbaitap}
                  </option>
                ))}
              </select>

              <select
                value={filterGradingStatus}
                onChange={(e) =>
                  setFilterGradingStatus(
                    e.target.value as 'ALL' | 'PENDING_GRADE' | 'GRADED' | 'OVERDUE',
                  )
                }
                className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-semibold"
              >
                <option value="ALL">Tất cả Học viên ({roster.length})</option>
                <option value="PENDING_GRADE">Đã nộp – Chờ chấm</option>
                <option value="GRADED">Đã chấm nhận xét</option>
                <option value="OVERDUE">Trễ hạn / Quá hạn</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FDF8E6] border-b border-[#DAAD86]/50 text-[#4a4620]">
                  <th className="p-2.5">Học viên</th>
                  <th className="p-2.5">Tệp bài làm &amp; Thời điểm nộp</th>
                  <th className="p-2.5">Trạng thái</th>
                  <th className="p-2.5">Nhận xét sửa bài của Giảng viên</th>
                  <th className="p-2.5">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredRoster.map((row) => (
                  <tr key={row.mahv} className="hover:bg-slate-50">
                    <td className="p-2.5">
                      <div className="font-bold text-[#4a4620]">{row.hoten}</div>
                      <div className="text-[11px] text-slate-500">
                        {row.mahv} | {row.sodienthoai}
                      </div>
                    </td>
                    <td className="p-2.5">
                      {row.file_bailam ? (
                        <div>
                          <div className="font-bold text-[#659DBD]">{row.file_bailam}</div>
                          <div className="text-[11px] text-slate-500">Nộp: {row.ngaynop}</div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Chưa nộp bài</span>
                      )}
                    </td>
                    <td className="p-2.5">
                      {row.trangthai_hienthi === 'Đúng hạn' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                          <CheckCircle2 className="w-3 h-3" /> Đúng hạn
                        </span>
                      )}
                      {row.trangthai_hienthi === 'Trễ hạn' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[11px]">
                          <Clock className="w-3 h-3" /> Trễ hạn
                        </span>
                      )}
                      {row.trangthai_hienthi === 'Quá hạn' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[11px]">
                          <AlertOctagon className="w-3 h-3" /> Quá hạn
                        </span>
                      )}
                    </td>
                    <td className="p-2.5 max-w-xs">
                      {editingMabainop === row.mabainop && row.mabainop ? (
                        <div className="space-y-1.5">
                          <textarea
                            rows={2}
                            value={nhanxetText}
                            onChange={(e) => setNhanxetText(e.target.value)}
                            placeholder="Nhập nhận xét sửa bài..."
                            className="w-full rounded border border-[#659DBD] p-1.5 text-xs"
                          />
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleSaveComment(row.mabainop!)}
                              className="px-2.5 py-1 rounded bg-emerald-600 text-white font-bold cursor-pointer"
                            >
                              Lưu nhận xét
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingMabainop(null)}
                              className="px-2 py-1 rounded bg-slate-200 text-slate-700 cursor-pointer"
                            >
                              Hủy
                            </button>
                          </div>
                        </div>
                      ) : row.nhanxet_gv ? (
                        <div className="text-emerald-950 bg-emerald-50/70 p-2 rounded border border-emerald-200">
                          {row.nhanxet_gv}
                        </div>
                      ) : (
                        <span className="text-amber-700 font-semibold">Chưa có nhận xét</span>
                      )}
                    </td>
                    <td className="p-2.5">
                      {row.mabainop && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingMabainop(row.mabainop);
                            setNhanxetText(row.nhanxet_gv || '');
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-[#8D8741] text-white font-bold cursor-pointer"
                        >
                          {row.nhanxet_gv ? 'Sửa nhận xét' : 'Chấm & Nhận xét'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 6: HỒ SƠ GIẢNG VIÊN & ĐỔI MẬT KHẨU                           */}
      {/* ===================================================================== */}
      {currentView === 'TEACHER_PROFILE' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DAAD86]/70 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-[#4a4620] border-b border-slate-100 pb-3">
              Cập Nhật Hồ Sơ Chuyên Môn Giảng Viên ({teacher.magv})
            </h3>
            <form onSubmit={handleSaveTeacherProfile} className="space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Họ và tên Giảng viên</label>
                <input
                  type="text"
                  value={editHoten}
                  onChange={(e) => setEditHoten(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 font-semibold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Số điện thoại</label>
                  <input
                    type="text"
                    value={editSdt}
                    onChange={(e) => setEditSdt(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-semibold"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Bằng cấp &amp; Chứng chỉ chuyên môn
                </label>
                <input
                  type="text"
                  value={editBangcap}
                  onChange={(e) => setEditBangcap(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#8D8741] text-white font-extrabold shadow cursor-pointer"
              >
                <Save className="w-4 h-4" /> Lưu Hồ Sơ Giảng Viên
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DAAD86]/70 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-[#4a4620] border-b border-slate-100 pb-3 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#659DBD]" /> Đổi Mật Khẩu Tài Khoản
            </h3>
            <form onSubmit={handleChangeTeacherPassword} className="space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu hiện tại</label>
                <input
                  type="password"
                  value={oldPwd}
                  onChange={(e) => setOldPwd(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu mới</label>
                <input
                  type="password"
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Xác nhận mật khẩu mới
                </label>
                <input
                  type="password"
                  value={confirmPwd}
                  onChange={(e) => setConfirmPwd(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#659DBD] text-white font-extrabold shadow cursor-pointer"
              >
                Xác nhận Đổi Mật Khẩu
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
