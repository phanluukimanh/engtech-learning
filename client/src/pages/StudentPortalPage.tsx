// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/StudentPortalPage.tsx
// Mô tả: Cổng Học tập LMS của Học viên thiết kế theo phong cách CyberSoft LMS thực tế:
//        1. STUDENT_DASHBOARD  :
//           - Dropdown chọn lớp màu vàng cam (#DAAD86) ở góc trên
//           - Thẻ Hồ sơ Học viên (Avatar vòng tròn tiến độ + Chuông đỏ, Ngày bắt đầu/kết thúc, Điểm tích cực, Nút Hiện QR/Phiếu ghi danh, Thứ hạng trong lớp, 5 nút thao tác nhanh)
//           - Bảng theo dõi 4 Tab (Tiến độ theo Kỹ năng có dấu + mở rộng, Bài tập nộp, Tài liệu lớp, Ghi chú từ Giảng viên)
//           - Cột phải: Bảng Xếp Hạng Học viên trong lớp (kèm huy chương) & Biểu đồ Tròn SVG Thống kê Lộ trình
//        2. STUDENT_CLASSROOM  (Lộ trình học chi tiết):
//           - Cây Timeline dọc bên trái gom theo Cụm Kỹ năng / Chuyên đề -> Buổi 1, Buổi 2...
//           - Khung bên phải: Tab Bài giảng & Audio xem lại | Tab Tài liệu buổi học (có chấm đỏ) | Tab Bài tập buổi học
//        3. STUDENT_ASSIGNMENTS: Truy xuất nhanh toàn bộ tài liệu & Upload file bài tập thật từ máy tính
//        4. STUDENT_COURSES    : Khám phá khóa học & Tự đăng ký lớp mới trên MySQL
//        5. STUDENT_SCHEDULE   : Thời khóa biểu tuần & Phiếu ghi danh
//        6. STUDENT_PROFILE    : Thông tin cá nhân & Đổi mật khẩu
// =============================================================================

import React, { useState, useEffect } from 'react';
import {
  User,
  FileBadge,
  BookOpen,
  Download,
  Upload,
  CheckCircle2,
  Clock,
  AlertOctagon,
  Lock,
  MessageSquareQuote,
  Calendar,
  KeyRound,
  Save,
  Volume2,
  XCircle,
  Plus,
  Minus,
  Sparkles,
  Building2,
  GraduationCap,
  Bell,
  Star,
  Award,
  QrCode,
  ChevronLeft,
  ChevronDown,
  FileText,
  Video,
  FolderOpen,
  Headphones,
  Monitor,
  X,
} from 'lucide-react';
import {
  BaiHocLop,
  DatabaseSchema16Tables,
  HocVien,
  TrangThaiGhiDanh,
} from '../types/database';
import {
  getAssignmentRosterWithDynamicStatus,
  submitOrResubmitAssignment,
} from '../services/lmsService';
import {
  enrollStudent,
  updateEnrollmentStatus,
  validateEnrollment,
} from '../services/enrollmentService';
import {
  hashPasswordSha256,
  isUsingDefaultInitialPassword,
  uploadRealFileToServer,
} from '../services/authService';

export type StudentMenuKey =
  | 'STUDENT_DASHBOARD'
  | 'STUDENT_COURSES'
  | 'STUDENT_CLASSROOM'
  | 'STUDENT_ASSIGNMENTS'
  | 'STUDENT_SCHEDULE'
  | 'STUDENT_PROFILE';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
  student: HocVien;
  activeSubMenu?: StudentMenuKey;
  onNavigateSubMenu?: (menu: StudentMenuKey) => void;
  initialEnrollMalop?: string | null;
  onClearInitialEnroll?: () => void;
}

const PIE_COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

function getStudentInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Biểu đồ Tròn SVG (Pie Chart) hiển thị tỷ lệ % các Kỹ năng / Chuyên đề trong lộ trình giống Ảnh 1
 */
function RoadmapPieChart({
  segments,
}: {
  segments: { label: string; count: number; color: string }[];
}) {
  const total = segments.reduce((s, item) => s + item.count, 0) || 1;
  let cumulative = 0;

  const slices = segments.map((seg) => {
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
      segments.length === 1
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
        : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    const labelR = r * 0.62;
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
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 200 200" className="w-44 h-44">
        {slices.map((s, idx) => (
          <g key={idx}>
            <path
              d={s.pathData}
              fill={s.color}
              stroke="#ffffff"
              strokeWidth="2"
            />
            {s.pct >= 8 && (
              <text
                x={s.lx}
                y={s.ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#ffffff"
                fontSize="10"
                fontWeight="bold"
              >
                {s.pct}%
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full text-[11px]">
        {slices.map((s, idx) => (
          <div key={idx} className="flex items-center gap-1.5 truncate">
            <span
              className="w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: s.color }}
            />
            <span className="text-slate-700 font-semibold truncate">
              {s.label} ({s.pct}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StudentPortalPage({
  db,
  updateDb,
  student,
  activeSubMenu = 'STUDENT_DASHBOARD',
  onNavigateSubMenu,
  initialEnrollMalop = null,
  onClearInitialEnroll,
}: Props) {
  const [currentView, setCurrentView] = useState<StudentMenuKey>(activeSubMenu);

  useEffect(() => {
    setCurrentView(activeSubMenu);
  }, [activeSubMenu]);

  const switchView = (v: StudentMenuKey) => {
    setCurrentView(v);
    if (onNavigateSubMenu) onNavigateSubMenu(v);
  };

  // Danh sách phiếu ghi danh & lớp học chính thức của Học viên đang đăng nhập (Tuyệt đối không mặc định vào lớp khác)
  const myEnrollments = db.GHIDANH.filter(
    (g) => g.mahv === student.mahv && g.trangthai !== 'Đã hủy',
  );
  const activeEnrollments = myEnrollments.filter((g) => g.trangthai === 'Đang học');
  const effectiveEnrollments =
    activeEnrollments.length > 0 ? activeEnrollments : myEnrollments;
  const myClassCodes = effectiveEnrollments.map((g) => g.malop);
  const myClasses = db.LOPHOC.filter((l) => myClassCodes.includes(l.malop));

  const [selectedMalop, setSelectedMalop] = useState<string>(
    myClasses[0]?.malop || '',
  );
  const currentClass =
    myClasses.find((l) => l.malop === selectedMalop) || myClasses[0];
  const currentStage = db.GIAIDOAN_LOTRINH.find(
    (g) => g.magiaidoan === currentClass?.magiaidoan,
  );

  const classLessons = currentClass
    ? db.BAIHOC_LOP.filter((b) => b.malop === currentClass.malop).sort(
        (a, b) => a.buoithu - b.buoithu,
      )
    : [];
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    classLessons[0]?.mabaihoc || '',
  );
  const activeLesson =
    classLessons.find((b) => b.mabaihoc === selectedLessonId) || classLessons[0];

  const lessonIdSet = new Set(classLessons.map((b) => b.mabaihoc));
  const classAssignments = db.BAITAP.filter((bt) => lessonIdSet.has(bt.mabaihoc));

  // State cho Dashboard kiểu CyberSoft (Ảnh 1)
  const [dashboardTab, setDashboardTab] = useState<
    'SKILL_PROGRESS' | 'HOMEWORK_SUBMIT' | 'QUICK_DOCS' | 'MENTOR_NOTES'
  >('SKILL_PROGRESS');
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [viewingClassmateId, setViewingClassmateId] = useState<string | null>(null);

  // State cho Lộ trình học chi tiết kiểu CyberSoft (Ảnh 2)
  const [classroomRightTab, setClassroomRightTab] = useState<
    'VIDEO_AUDIO' | 'LESSON_DOCS' | 'LESSON_HW'
  >('LESSON_DOCS');

  // State Màn hình Khám phá Khóa học & Tự Đăng ký Lớp học mới
  const [filterCourseCode, setFilterCourseCode] = useState<string>('ALL');
  const [targetEnrollMalop, setTargetEnrollMalop] = useState<string>(
    initialEnrollMalop ||
      db.LOPHOC.find((l) => l.siso_hientai < l.siso_toida)?.malop ||
      db.LOPHOC[0]?.malop ||
      '',
  );

  useEffect(() => {
    if (initialEnrollMalop) {
      setTargetEnrollMalop(initialEnrollMalop);
      switchView('STUDENT_COURSES');
      if (onClearInitialEnroll) onClearInitialEnroll();
    }
  }, [initialEnrollMalop]);

  // State Nộp bài tập bằng File thật từ máy tính
  const [fileBailam, setFileBailam] = useState(
    `${student.hoten.replace(/\s+/g, '')}_BaiLam.docx`,
  );
  const [uploadingFile, setUploadingFile] = useState(false);
  const [ghichuNop, setGhichuNop] = useState('Em nộp bài tập rèn luyện trực tuyến ạ.');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // State Cập nhật Hồ sơ Cá nhân & Đổi mật khẩu
  const [editHoten, setEditHoten] = useState(student.hoten);
  const [editNgaysinh, setEditNgaysinh] = useState(student.ngaysinh || '2004-01-01');
  const [editGioitinh, setEditGioitinh] = useState<'Nam' | 'Nữ'>(
    student.gioitinh || 'Nam',
  );
  const [editSdt, setEditSdt] = useState(student.sodienthoai);
  const [editEmail, setEditEmail] = useState(student.email || '');
  const [editDiachi, setEditDiachi] = useState(student.diachi || '');
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');

  useEffect(() => {
    setEditHoten(student.hoten);
    setEditNgaysinh(student.ngaysinh || '2004-01-01');
    setEditGioitinh(student.gioitinh || 'Nam');
    setEditSdt(student.sodienthoai);
    setEditEmail(student.email || '');
    setEditDiachi(student.diachi || '');
  }, [student]);

  const handleClassSwitch = (malop: string) => {
    setSelectedMalop(malop);
    const lessons = db.BAIHOC_LOP.filter((b) => b.malop === malop).sort(
      (a, b) => a.buoithu - b.buoithu,
    );
    if (lessons[0]) setSelectedLessonId(lessons[0].mabaihoc);
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFile(true);
    const res = await uploadRealFileToServer(file);
    setUploadingFile(false);
    if (res.ok) {
      setFileBailam(res.fileName);
      setFeedback({
        ok: true,
        msg: `Đã tải tệp "${res.fileName}" từ máy tính lên hệ thống. Nhấn "Xác nhận Nộp Bài" để lưu vào MySQL.`,
      });
    }
  };

  const handleSubmitHomework = (e: React.FormEvent, mabaitap: string) => {
    e.preventDefault();
    const { nextDb, result } = submitOrResubmitAssignment(db, {
      mabaitap,
      mahv: student.mahv,
      file_bailam: fileBailam,
      ghichu_nop: ghichuNop,
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) updateDb(() => nextDb);
  };

  const liveEnrollValidation = validateEnrollment(db, student.mahv, targetEnrollMalop);

  const handleSelfEnroll = () => {
    const { nextDb, result } = enrollStudent(db, {
      mahv: student.mahv,
      malop: targetEnrollMalop,
      manv_giaovu: db.NHANVIEN_GIAOVU[0]?.manv_giaovu || 'NV01',
      ghichu: 'Học viên tự đăng ký trực tuyến trên Cổng Học viên EngTech Learning.',
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setSelectedMalop(targetEnrollMalop);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editHoten.trim() || !editSdt.trim()) {
      setFeedback({ ok: false, msg: 'Họ tên và Số điện thoại không được để trống.' });
      return;
    }
    updateDb((prev) => ({
      ...prev,
      HOCVIEN: prev.HOCVIEN.map((h) =>
        h.mahv === student.mahv
          ? {
              ...h,
              hoten: editHoten.trim(),
              ngaysinh: editNgaysinh,
              gioitinh: editGioitinh,
              sodienthoai: editSdt.trim(),
              email: editEmail.trim() || null,
              diachi: editDiachi.trim(),
            }
          : h,
      ),
    }));
    setFeedback({
      ok: true,
      msg: '✓ Đã cập nhật thông tin Hồ sơ Cá nhân lên CSDL MySQL WampServer!',
    });
  };

  const handleChangePassword = async (e: React.FormEvent) => {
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
          mand: student.mand,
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
      // Fallback
    }
    updateDb((prev) => ({
      ...prev,
      NGUOIDUNG: prev.NGUOIDUNG.map((u) =>
        u.mand === student.mand ? { ...u, matkhau_hash: hashPasswordSha256(newPwd.trim()) } : u,
      ),
    }));
    setFeedback({ ok: true, msg: '✓ Đã cập nhật mật khẩu mới thành công!' });
    setOldPwd('');
    setNewPwd('');
    setConfirmPwd('');
  };

  // ===========================================================================
  // TÍNH TOÁN DỮ LIỆU CHO GIAO DIỆN CYBERSOFT DASHBOARD & TIMELINE
  // ===========================================================================
  // 1. Gom các buổi học của lớp hiện tại theo Cụm Kỹ năng trọng tâm (Listening, Reading, Word, Excel, PowerPoint)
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
    const myDoneHws = hws.filter((bt) =>
      db.BAINOP_HV.some((bn) => bn.mabaitap === bt.mabaitap && bn.mahv === student.mahv),
    );
    const completedUnits = lessons.length;
    const score =
      hws.length === 0
        ? 100
        : Math.round((myDoneHws.length / Math.max(1, hws.length)) * 100);
    return {
      skill,
      lessons,
      assignments: hws,
      doneAssignmentsCount: myDoneHws.length,
      score,
      completedRatio: `${completedUnits}/${completedUnits}`,
      color: PIE_COLORS[idx % PIE_COLORS.length],
    };
  });

  // 2. Tính Bảng Xếp Hạng Học viên trong lớp đang chọn (Leaderboard bên phải Ảnh 1)
  const classmatesEnrollments = db.GHIDANH.filter(
    (g) => g.malop === currentClass?.malop && g.trangthai === 'Đang học',
  );
  const classBtIds = new Set(classAssignments.map((a) => a.mabaitap));
  const leaderboard = classmatesEnrollments
    .map((enr) => {
      const hv = db.HOCVIEN.find((h) => h.mahv === enr.mahv);
      const subs = db.BAINOP_HV.filter(
        (bn) => bn.mahv === enr.mahv && classBtIds.has(bn.mabaitap),
      );
      const onTimeCount = subs.filter((s) => s.trangthai_nop === 'Đúng hạn').length;
      const gradedCount = subs.filter((s) => Boolean(s.nhanxet_gv)).length;
      const points = onTimeCount * 50 + subs.length * 30 + gradedCount * 20;
      return {
        mahv: enr.mahv,
        hoten: hv?.hoten || enr.mahv,
        sodienthoai: hv?.sodienthoai || '',
        subsCount: subs.length,
        onTimeCount,
        points,
      };
    })
    .sort((a, b) => b.points - a.points || a.mahv.localeCompare(b.mahv));

  const myRankIndex = leaderboard.findIndex((item) => item.mahv === student.mahv);
  const myRank = myRankIndex >= 0 ? myRankIndex + 1 : 1;
  const myLeaderboardStats = leaderboard.find((item) => item.mahv === student.mahv);
  const myPoints = myLeaderboardStats?.points || 0;

  // 3. Thống kê tổng bài học & bài tập trên thanh tiến độ
  const totalTrackUnits = classLessons.length + classAssignments.length;
  const mySubmittedInClass = db.BAINOP_HV.filter(
    (bn) => bn.mahv === student.mahv && classBtIds.has(bn.mabaitap),
  );
  const completedTrackUnits = classLessons.length + mySubmittedInClass.length;
  const uncompletedTrackUnits = Math.max(0, totalTrackUnits - completedTrackUnits);
  const completionPct =
    totalTrackUnits > 0 ? Math.round((completedTrackUnits / totalTrackUnits) * 100) : 100;

  const myGradedNotesInClass = mySubmittedInClass.filter((bn) => Boolean(bn.nhanxet_gv));
  const allClassMaterials = db.TAILIEU_BAIHOC.filter(
    (t) => t.mabaihoc && lessonIdSet.has(t.mabaihoc),
  );

  // 4. Dữ liệu Biểu đồ Tròn Thống kê Lộ trình (lấy từ KHUNG_BAIHOC của lộ trình đang học)
  const stageSyllabus = db.KHUNG_BAIHOC.filter(
    (k) => k.magiaidoan === currentClass?.magiaidoan,
  );
  const pieSegments = (stageSyllabus.length > 0 ? stageSyllabus : classLessons).map(
    (item, idx) => ({
      label: `Buổi ${item.buoithu}: ${item.kynang_trongtam}`,
      count: 1,
      color: PIE_COLORS[idx % PIE_COLORS.length],
    }),
  );

  const myUserAccount = db.NGUOIDUNG.find((u) => u.mand === student.mand);
  const showDefaultPwdBanner = isUsingDefaultInitialPassword(myUserAccount?.matkhau_hash);

  return (
    <div className="space-y-4 text-xs">
      {showDefaultPwdBanner && currentView !== 'STUDENT_PROFILE' && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Khuyến nghị bảo mật tài khoản:</strong> Bạn đang sử dụng mật khẩu khởi tạo mặc định (<code>123456</code>). Vui lòng đổi sang mật khẩu cá nhân của bạn!
            </span>
          </div>
          <button
            type="button"
            onClick={() => switchView('STUDENT_PROFILE')}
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
          <button onClick={() => setFeedback(null)} className="underline text-[11px]">
            Đóng
          </button>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 1: DASHBOARD HỌC VIÊN PHONG CÁCH CYBERSOFT LMS (ẢNH 1)        */}
      {/* ===================================================================== */}
      {currentView === 'STUDENT_DASHBOARD' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* CỘT TRÁI CHÍNH (8/12 CỘT) */}
          <div className="xl:col-span-8 space-y-5">
            {/* KHỐI TRÊN: DROPDOWN CHỌN LỚP + THẺ HỒ SƠ HỌC VIÊN + HẠNG + 5 NÚT NHANH */}
            <div className="bg-white rounded-3xl border border-[#DAAD86]/60 shadow-sm p-5 relative">
              {/* Dropdown chọn lớp màu vàng cam ở góc trên bên trái giống hệt "TESTING 19 v" */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="relative inline-block">
                  <select
                    value={currentClass?.malop || ''}
                    onChange={(e) => handleClassSwitch(e.target.value)}
                    className="appearance-none bg-[#DAAD86] hover:bg-[#BC986A] text-[#3d3a1c] font-black text-xs px-4 py-2 pr-8 rounded-xl shadow-sm cursor-pointer focus:outline-none uppercase tracking-wide"
                  >
                    {myClasses.map((cls) => (
                      <option key={cls.malop} value={cls.malop}>
                        {cls.malop} ({cls.magiaidoan})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#3d3a1c] absolute right-2.5 top-2.5 pointer-events-none" />
                </div>

                <span className="px-3 py-1 rounded-full bg-[#FBEEC1] text-[#8D8741] font-extrabold text-[11px]">
                  {currentStage?.tenlotrinh}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                {/* Cột 1 (3/12): Avatar vòng tròn tiến độ + Chuông đỏ thông báo + Tên Học viên */}
                <div className="md:col-span-3 flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full p-1.5 bg-gradient-to-tr from-[#659DBD] via-[#8D8741] to-[#DAAD86] shadow-md flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-slate-200 flex items-center justify-center text-2xl font-black text-white tracking-wider bg-gradient-to-br from-slate-400 to-slate-500">
                        {getStudentInitials(student.hoten)}
                      </div>
                    </div>
                    {/* Chuông thông báo số bài nhận xét mới ở góc trên trái giống hệt Ảnh 1 */}
                    <button
                      type="button"
                      onClick={() => setDashboardTab('MENTOR_NOTES')}
                      title="Số bài tập đã có nhận xét từ Giảng viên"
                      className="absolute -top-1 left-0 w-8 h-8 rounded-full bg-white border-2 border-[#659DBD] flex items-center justify-center shadow"
                    >
                      <Bell className="w-4 h-4 text-[#659DBD]" />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                        {myGradedNotesInClass.length}
                      </span>
                    </button>
                  </div>
                  <div className="mt-3 text-sm font-extrabold text-slate-900">
                    {student.hoten}
                  </div>
                  <div className="text-[11px] text-slate-500 font-semibold">
                    Mã HV: {student.mahv}
                  </div>
                </div>

                {/* Cột 2 (4/12): Tên lớp, Ngày bắt đầu, Ngày kết thúc, Điểm tích cực, Nút Hiện QR */}
                <div className="md:col-span-4 flex flex-col items-center text-center space-y-1.5">
                  <h3 className="text-sm font-extrabold text-slate-800">
                    {currentClass?.tenlop || currentClass?.malop}
                  </h3>
                  <div className="text-xs text-slate-600">
                    Ngày bắt đầu: <strong>{currentClass?.ngaykhaigiang}</strong>
                  </div>
                  <div className="text-xs text-slate-600">
                    Ngày kết thúc: <strong>{currentClass?.ngayketthuc}</strong>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-[#2563eb] pt-0.5">
                    <Star className="w-3.5 h-3.5 fill-[#2563eb] text-[#2563eb]" />
                    <span>Điểm chuyên cần BT:</span>
                    <span className="text-rose-600 font-extrabold">{myPoints}</span>
                  </div>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setShowQrModal(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#2563eb] hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition"
                    >
                      <QrCode className="w-3.5 h-3.5" /> Hiện QR / Thẻ Học viên
                    </button>
                  </div>
                </div>

                {/* Cột 3 (2/12): Thứ hạng trong lớp */}
                <div className="md:col-span-2 flex flex-col items-center text-center space-y-1">
                  <div className="text-base font-extrabold text-[#1e293b]">Hạng</div>
                  <div className="text-xs text-slate-600">
                    Bạn đạt hạng{' '}
                    <span className="text-base font-black text-rose-600">{myRank}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Điểm của bạn là: {myPoints}
                  </div>
                </div>

                {/* Cột 4 (3/12): 5 Nút thao tác nhanh xếp dọc giống hệt Ảnh 1 */}
                <div className="md:col-span-3 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => switchView('STUDENT_CLASSROOM')}
                    className="w-full py-1.5 px-3 rounded-full bg-[#1e293b] hover:bg-[#8D8741] text-white font-bold text-xs transition shadow-sm"
                  >
                    Xem lộ trình học
                  </button>
                  <button
                    type="button"
                    onClick={() => setDashboardTab('HOMEWORK_SUBMIT')}
                    className="w-full py-1.5 px-3 rounded-full bg-[#1e293b] hover:bg-[#8D8741] text-white font-bold text-xs transition shadow-sm"
                  >
                    Nộp bài tập
                  </button>
                  <button
                    type="button"
                    onClick={() => setDashboardTab('MENTOR_NOTES')}
                    className="w-full py-1.5 px-3 rounded-full bg-[#1e293b] hover:bg-[#8D8741] text-white font-bold text-xs transition shadow-sm"
                  >
                    Đánh giá từ GV
                  </button>
                  <button
                    type="button"
                    onClick={() => switchView('STUDENT_SCHEDULE')}
                    className="w-full py-1.5 px-3 rounded-full bg-[#1e293b] hover:bg-[#8D8741] text-white font-bold text-xs transition shadow-sm"
                  >
                    Xem phiếu ghi danh
                  </button>
                  <button
                    type="button"
                    onClick={() => switchView('STUDENT_PROFILE')}
                    className="w-full py-1.5 px-3 rounded-full bg-[#8D8741] hover:bg-[#757033] text-white font-bold text-xs transition shadow-sm cursor-pointer"
                  >
                    Hồ sơ &amp; Đổi mật khẩu
                  </button>
                </div>
              </div>
            </div>

            {/* KHỐI DƯỚI: 4 TAB NGANG GẠCH CHÂN & BẢNG TIẾN ĐỘ THEO KỸ NĂNG GIỐNG HỆT ẢNH 1 */}
            <div className="bg-white rounded-3xl border border-[#DAAD86]/60 shadow-sm p-6 space-y-5">
              {/* Thanh 4 Tab ngang có gạch chân màu xanh */}
              <div className="flex flex-wrap gap-6 border-b border-slate-200">
                {[
                  { key: 'SKILL_PROGRESS', label: 'Tiến độ kỹ năng & Bài học' },
                  { key: 'HOMEWORK_SUBMIT', label: `Bài tập nộp (${classAssignments.length})` },
                  { key: 'QUICK_DOCS', label: `Tài liệu lớp (${allClassMaterials.length})` },
                  {
                    key: 'MENTOR_NOTES',
                    label: `Ghi chú từ Giảng viên (${myGradedNotesInClass.length})`,
                  },
                ].map((t) => {
                  const active = dashboardTab === t.key;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() =>
                        setDashboardTab(
                          t.key as
                            | 'SKILL_PROGRESS'
                            | 'HOMEWORK_SUBMIT'
                            | 'QUICK_DOCS'
                            | 'MENTOR_NOTES',
                        )
                      }
                      className={`pb-3 text-xs sm:text-sm font-extrabold border-b-2 transition ${
                        active
                          ? 'border-[#1e293b] text-[#1e293b]'
                          : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Thanh 4 chỉ số tổng hợp: Tổng số bài | Hoàn thành | Chưa hoàn thành | Tỷ lệ hoàn thành */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-2 px-3 rounded-2xl bg-slate-50/70 border border-slate-100">
                <div>
                  <div className="text-xs font-bold text-slate-600">Tổng số bài</div>
                  <div className="text-base font-extrabold text-slate-900 mt-1">
                    {totalTrackUnits}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-600">Hoàn thành</div>
                  <div className="text-base font-extrabold text-emerald-700 mt-1">
                    {completedTrackUnits}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-600">Chưa hoàn thành</div>
                  <div className="text-base font-extrabold text-amber-600 mt-1">
                    {uncompletedTrackUnits}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-600">Tỷ lệ hoàn thành</div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-24 h-2.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${completionPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-extrabold text-slate-700">
                      {completionPct}%
                    </span>
                  </div>
                </div>
              </div>

              {/* TAB 1: BẢNG LOẠI BÀI TẬP / KỸ NĂNG CÓ DẤU + MỞ RỘNG GIỐNG HỆT ẢNH 1 */}
              {dashboardTab === 'SKILL_PROGRESS' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-700 border-y border-slate-200">
                        <th className="py-3 px-4 font-bold">Chuyên đề / Kỹ năng trọng tâm</th>
                        <th className="py-3 px-4 font-bold text-center">Tỷ lệ hoàn thành BT (%)</th>
                        <th className="py-3 px-4 font-bold text-center">Tỷ lệ buổi học</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {skillGroups.map((sg) => {
                        const isExpanded = expandedSkill === sg.skill;
                        return (
                          <React.Fragment key={sg.skill}>
                            <tr
                              onClick={() =>
                                setExpandedSkill(isExpanded ? null : sg.skill)
                              }
                              className="hover:bg-[#FDF8E6]/60 cursor-pointer transition"
                            >
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-3">
                                  <span className="w-5 h-5 rounded flex items-center justify-center text-slate-500 font-bold">
                                    {isExpanded ? (
                                      <Minus className="w-3.5 h-3.5" />
                                    ) : (
                                      <Plus className="w-3.5 h-3.5" />
                                    )}
                                  </span>
                                  <div
                                    className="w-6 h-6 rounded-lg flex items-center justify-center text-white font-bold text-[11px]"
                                    style={{ backgroundColor: sg.color }}
                                  >
                                    {sg.skill.slice(0, 2).toUpperCase()}
                                  </div>
                                  <span className="font-extrabold text-slate-800 uppercase tracking-wide">
                                    {sg.skill}
                                  </span>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-extrabold">
                                  {sg.score}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-extrabold">
                                  {sg.completedRatio}
                                </span>
                              </td>
                            </tr>

                            {isExpanded && (
                              <tr>
                                <td colSpan={3} className="bg-[#FDF8E6]/50 px-8 py-3">
                                  <div className="space-y-2">
                                    {sg.lessons.map((les) => {
                                      const docs = db.TAILIEU_BAIHOC.filter(
                                        (t) => t.mabaihoc === les.mabaihoc,
                                      );
                                      return (
                                        <div
                                          key={les.mabaihoc}
                                          className="p-2.5 rounded-xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-2"
                                        >
                                          <div>
                                            <span className="font-extrabold text-[#8D8741]">
                                              Buổi {les.buoithu} ({les.ngayhoc_dukien}):
                                            </span>{' '}
                                            <span className="font-bold text-slate-800">
                                              {les.tenbaihoc}
                                            </span>
                                            <div className="text-[11px] text-slate-500">
                                              {les.tomtat_noidung}
                                            </div>
                                          </div>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setSelectedLessonId(les.mabaihoc);
                                              switchView('STUDENT_CLASSROOM');
                                            }}
                                            className="px-3 py-1.5 rounded-lg bg-[#659DBD] text-white font-bold text-[11px]"
                                          >
                                            Mở bài học ({docs.length} tài liệu) →
                                          </button>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB 2: BÀI TẬP NỘP TRỰC TIẾP NGAY TRÊN DASHBOARD */}
              {dashboardTab === 'HOMEWORK_SUBMIT' && (
                <div className="space-y-4">
                  {classAssignments.length === 0 ? (
                    <div className="p-6 text-center text-slate-500">
                      Lớp {currentClass?.malop} hiện chưa có bài tập nào.
                    </div>
                  ) : (
                    classAssignments.map((bt) => {
                      const roster = getAssignmentRosterWithDynamicStatus(db, bt.mabaitap);
                      const myStatus = roster.find((r) => r.mahv === student.mahv);
                      return (
                        <div
                          key={bt.mabaitap}
                          className="p-4 rounded-2xl border border-slate-200 bg-[#FDF8E6]/40 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-extrabold text-sm text-[#4a4620]">
                                [{bt.mabaitap}] {bt.tenbaitap}
                              </span>
                              <div className="text-[11px] text-slate-500">
                                Hạn nộp: <strong className="text-rose-700">{bt.hannop}</strong> | Đề
                                bài: <code className="font-bold text-[#659DBD]">{bt.file_debai}</code>
                              </div>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full font-bold text-[11px] ${
                                myStatus?.trangthai_hienthi === 'Đúng hạn'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : myStatus?.trangthai_hienthi === 'Trễ hạn'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {myStatus?.trangthai_hienthi}
                            </span>
                          </div>
                          <p className="text-slate-600">{bt.noidung_yeucau}</p>

                          {myStatus?.canResubmit ? (
                            <form
                              onSubmit={(e) => handleSubmitHomework(e, bt.mabaitap)}
                              className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-2"
                            >
                              <input
                                type="file"
                                onChange={handleFileInputChange}
                                className="text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#8D8741] file:text-white file:font-bold"
                              />
                              <input
                                type="text"
                                value={fileBailam}
                                onChange={(e) => setFileBailam(e.target.value)}
                                className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-semibold flex-1"
                              />
                              <button
                                type="submit"
                                disabled={uploadingFile}
                                className="px-4 py-1.5 rounded-lg bg-[#659DBD] hover:bg-[#4f87a8] text-white font-extrabold"
                              >
                                {myStatus.file_bailam ? 'Nộp lại file mới' : 'Nộp bài lên MySQL'}
                              </button>
                            </form>
                          ) : (
                            <div className="text-emerald-800 font-bold flex items-center gap-1">
                              <Lock className="w-3.5 h-3.5" /> Đã nộp ({myStatus?.file_bailam}) &amp;
                              Giảng viên đã chấm nhận xét.
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {/* TAB 3: TÀI LIỆU LỚP HỌC */}
              {dashboardTab === 'QUICK_DOCS' && (
                <div className="space-y-2.5">
                  {allClassMaterials.map((d) => {
                    const les = classLessons.find((b) => b.mabaihoc === d.mabaihoc);
                    return (
                      <div
                        key={d.matailieu}
                        className="p-3.5 rounded-xl border border-slate-200 hover:border-[#659DBD] flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-rose-600 shrink-0" />
                          <div>
                            <div className="font-bold text-slate-800">{d.ten_file}</div>
                            <div className="text-[11px] text-slate-500">
                              Buổi {les?.buoithu}: {les?.tenbaihoc} ({d.loai_file})
                            </div>
                          </div>
                        </div>
                        <a
                          href={d.duongdan_file}
                          download={d.ten_file}
                          onClick={() => {
                            setFeedback({
                              ok: true,
                              msg: `✓ Đã tải tệp học liệu "${d.ten_file}" về máy tính của bạn!`,
                            });
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FBEEC1] hover:bg-[#DAAD86] text-[#4a4620] font-bold"
                        >
                          <Download className="w-3.5 h-3.5" /> Tải về
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TAB 4: GHI CHÚ & NHẬN XÉT SỬA BÀI TỪ GIẢNG VIÊN */}
              {dashboardTab === 'MENTOR_NOTES' && (
                <div className="space-y-3">
                  {myGradedNotesInClass.length === 0 ? (
                    <div className="p-6 text-center text-slate-500">
                      Hiện chưa có nhận xét mới từ Giảng viên cho lớp này.
                    </div>
                  ) : (
                    myGradedNotesInClass.map((bn) => {
                      const bt = db.BAITAP.find((a) => a.mabaitap === bn.mabaitap);
                      return (
                        <div
                          key={bn.mabainop}
                          className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-emerald-950">
                              {bt?.tenbaitap || bn.mabaitap}
                            </span>
                            <span className="text-[11px] text-emerald-700 font-semibold">
                              Chấm lúc: {bn.ngaynhanxet}
                            </span>
                          </div>
                          <div className="p-3 rounded-xl bg-white border border-emerald-200 text-slate-800 font-medium leading-relaxed">
                            {bn.nhanxet_gv}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>

          {/* CỘT PHẢI PHỤ (4/12 CỘT): BẢNG XẾP HẠNG LỚP & BIỂU ĐỒ TRÒN THỐNG KÊ LỘ TRÌNH GIỐNG HỆT ẢNH 1 */}
          <div className="xl:col-span-4 space-y-5">
            {/* Thẻ 1: Bảng Xếp Hạng Học viên trong lớp */}
            <div className="bg-white rounded-3xl border border-[#DAAD86]/60 shadow-sm p-5 space-y-3">
              <h3 className="text-base font-extrabold text-center text-slate-900">
                Xếp Hạng
              </h3>
              <div className="space-y-2.5">
                {leaderboard.map((item, idx) => {
                  const isMe = item.mahv === student.mahv;
                  return (
                    <div
                      key={item.mahv}
                      className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${
                        isMe
                          ? 'bg-[#FDF8E6] border-[#8D8741] shadow-sm'
                          : 'bg-slate-50/90 border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#3b5998] text-white font-extrabold text-[11px] flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="font-extrabold text-slate-800">
                            {item.hoten} {isMe && <span className="text-[#8D8741]">(Bạn)</span>}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {item.points} Điểm ({item.subsCount} bài nộp)
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Award className="w-6 h-6 text-[#e69537]" />
                        <button
                          type="button"
                          onClick={() =>
                            setViewingClassmateId(
                              viewingClassmateId === item.mahv ? null : item.mahv,
                            )
                          }
                          className="text-xs font-bold text-slate-700 hover:text-[#8D8741]"
                        >
                          Xem
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {viewingClassmateId && (
                <div className="p-3 rounded-xl bg-[#FBEEC1]/70 border border-[#DAAD86] text-[11px] text-[#4a4620]">
                  {(() => {
                    const info = leaderboard.find((l) => l.mahv === viewingClassmateId);
                    return (
                      <div>
                        <strong>{info?.hoten}</strong> ({info?.mahv}) – Đã hoàn thành{' '}
                        <strong>{info?.subsCount}</strong> bài tập ({info?.onTimeCount} bài đúng hạn),
                        đạt <strong>{info?.points} điểm tích cực</strong> tại lớp{' '}
                        {currentClass?.malop}.
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>

            {/* Thẻ 2: Biểu đồ Tròn Thống kê Lộ trình giống hệt Ảnh 1 */}
            <div className="bg-white rounded-3xl border border-[#DAAD86]/60 shadow-sm p-5 space-y-4">
              <h3 className="text-sm font-extrabold text-center text-slate-800">
                Thống kê lộ trình
              </h3>
              <RoadmapPieChart segments={pieSegments} />
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 2: LỘ TRÌNH HỌC CHI TIẾT KIỂU CYBERSOFT LMS (ẢNH 2)           */}
      {/* ===================================================================== */}
      {currentView === 'STUDENT_CLASSROOM' && (
        <div className="bg-white rounded-3xl border border-[#DAAD86]/70 shadow-sm min-h-[600px] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* CỘT TRÁI (4 CỘT): CÂY TIMELINE DỌC THEO CHUYÊN ĐỀ -> BUỔI 1, BUỔI 2... GIỐNG HỆT ẢNH 2 */}
          <div className="lg:col-span-4 border-r border-slate-200 p-5 space-y-5 bg-[#FDF8E6]/30">
            {/* Thanh trên: Dropdown chọn lớp + Nút < quay lại Dashboard */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={currentClass?.malop || ''}
                  onChange={(e) => handleClassSwitch(e.target.value)}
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
                onClick={() => switchView('STUDENT_DASHBOARD')}
                title="Quay lại Dashboard"
                className="px-4 py-2 rounded-xl bg-[#DAAD86] hover:bg-[#BC986A] text-[#3d3a1c] font-black flex items-center justify-center shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Trục Timeline Dọc nối các Vòng tròn Chuyên đề & Danh sách Buổi 1..N */}
            <div className="relative pl-6 space-y-6">
              {/* Đường kẻ dọc màu vàng cát */}
              <div className="absolute left-7 top-4 bottom-4 w-1 bg-[#DAAD86]/70 rounded-full" />

              {skillGroups.map((sg) => {
                const isEng = currentClass?.magiaidoan.includes('ENG');
                const GroupIcon = isEng ? Headphones : Monitor;
                return (
                  <div key={sg.skill} className="relative space-y-2.5">
                    {/* Tiêu đề Cụm Kỹ năng / Chuyên đề + Vòng tròn Icon */}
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

                    {/* Danh sách các Buổi học bên trong Chuyên đề (Chữ xanh lá giống Ảnh 2) */}
                    <div className="pl-9 space-y-2">
                      {sg.lessons.map((les) => {
                        const isSelected = activeLesson?.mabaihoc === les.mabaihoc;
                        const lesHws = classAssignments.filter(
                          (bt) => bt.mabaihoc === les.mabaihoc,
                        );
                        return (
                          <button
                            key={les.mabaihoc}
                            type="button"
                            onClick={() => setSelectedLessonId(les.mabaihoc)}
                            className={`w-full text-left px-3 py-2 rounded-xl transition flex items-center justify-between ${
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
                            {lesHws.length > 0 && (
                              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CỘT PHẢI (8 CỘT): TAB VIDEO/BÀI GIẢNG | TAB TÀI LIỆU BUỔI HỌC (CHẤM ĐỎ) | TAB BÀI TẬP GIỐNG HỆT ẢNH 2 */}
          <div className="lg:col-span-8 p-6 space-y-5">
            {activeLesson ? (
              <>
                {(() => {
                  const docs = db.TAILIEU_BAIHOC.filter(
                    (t) => t.mabaihoc === activeLesson.mabaihoc,
                  );
                  const lesHws = classAssignments.filter(
                    (bt) => bt.mabaihoc === activeLesson.mabaihoc,
                  );

                  return (
                    <>
                      {/* Thanh Tab ngang trên cùng có icon & chấm đỏ thông báo số tài liệu giống Ảnh 2 */}
                      <div className="flex flex-wrap items-center gap-6 border-b border-slate-200">
                        <button
                          type="button"
                          onClick={() => setClassroomRightTab('VIDEO_AUDIO')}
                          className={`pb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold border-b-2 transition ${
                            classroomRightTab === 'VIDEO_AUDIO'
                              ? 'border-[#1e293b] text-[#1e293b]'
                              : 'border-transparent text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <span className="w-6 h-6 rounded bg-[#1e293b] text-white flex items-center justify-center">
                            <Video className="w-3.5 h-3.5" />
                          </span>
                          <span>Bài Giảng &amp; Audio Xem Lại</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setClassroomRightTab('LESSON_DOCS')}
                          className={`pb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold border-b-2 transition ${
                            classroomRightTab === 'LESSON_DOCS'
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
                          onClick={() => setClassroomRightTab('LESSON_HW')}
                          className={`pb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold border-b-2 transition ${
                            classroomRightTab === 'LESSON_HW'
                              ? 'border-[#8D8741] text-[#8D8741]'
                              : 'border-transparent text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <span className="w-6 h-6 rounded bg-[#8D8741] text-white flex items-center justify-center">
                            <Upload className="w-3.5 h-3.5" />
                          </span>
                          <span>Bài Tập Buổi Học({lesHws.length})</span>
                        </button>
                      </div>

                      {/* Tiêu đề buổi học đang chọn */}
                      <div className="p-4 rounded-2xl bg-[#FDF8E6] border border-[#DAAD86]/60 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-bold uppercase text-[#8D8741]">
                            {currentClass?.malop} • Buổi {activeLesson.buoithu} (Ngày học:{' '}
                            {activeLesson.ngayhoc_thucte || activeLesson.ngayhoc_dukien})
                          </div>
                          <h3 className="text-base font-extrabold text-[#4a4620]">
                            {activeLesson.tenbaihoc}
                          </h3>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white border border-[#DAAD86] text-[#8D8741] font-extrabold">
                          {activeLesson.kynang_trongtam}
                        </span>
                      </div>

                      {/* Nội dung Tab 2: Danh sách thanh tài liệu buổi học giống hệt Ảnh 2 ("📄 AI in testing") */}
                      {classroomRightTab === 'LESSON_DOCS' && (
                        <div className="space-y-2.5">
                          {docs.length === 0 ? (
                            <div className="p-6 rounded-2xl border border-slate-200 text-center text-slate-500">
                              Buổi học này chưa có tài liệu đính kèm.
                            </div>
                          ) : (
                            docs.map((d) => {
                              const isAudio =
                                d.loai_file === '.mp3' || d.loai_file === '.wav';
                              return (
                                <div
                                  key={d.matailieu}
                                  className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-[#659DBD] transition flex flex-wrap items-center justify-between gap-3"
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

                                  <div className="flex flex-wrap items-center gap-2">
                                    {isAudio && (
                                      <audio
                                        controls
                                        preload="metadata"
                                        src={d.duongdan_file}
                                        className="h-8 max-w-[220px]"
                                      />
                                    )}
                                    <a
                                      href={d.duongdan_file}
                                      download={d.ten_file}
                                      onClick={() => {
                                        setFeedback({
                                          ok: true,
                                          msg: `✓ Đã tải tệp học liệu "${d.ten_file}" về máy tính của bạn!`,
                                        });
                                      }}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#659DBD] hover:bg-[#4f87a8] text-white font-bold shadow-sm transition"
                                    >
                                      <Download className="w-3.5 h-3.5" /> Tải tài liệu
                                    </a>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      )}

                      {/* Nội dung Tab 1: Nội dung bài giảng & Audio xem lại */}
                      {classroomRightTab === 'VIDEO_AUDIO' && (
                        <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3">
                          <div className="font-extrabold text-sm text-[#4a4620]">
                            Tóm tắt Nội dung Bài giảng &amp; Hướng dẫn của Giảng viên:
                          </div>
                          <p className="text-slate-700 leading-relaxed text-sm">
                            {activeLesson.tomtat_noidung}
                          </p>
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => setClassroomRightTab('LESSON_DOCS')}
                              className="px-4 py-2 rounded-xl bg-[#8D8741] text-white font-bold"
                            >
                              Mở danh sách Tài liệu Buổi {activeLesson.buoithu} ({docs.length} file) →
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Nội dung Tab 3: Bài tập của buổi học này & Nộp bài trực tiếp */}
                      {classroomRightTab === 'LESSON_HW' && (
                        <div className="space-y-3">
                          {lesHws.length === 0 ? (
                            <div className="p-6 rounded-2xl border border-slate-200 text-center text-slate-500">
                              Buổi {activeLesson.buoithu} không có bài tập bắt buộc.
                            </div>
                          ) : (
                            lesHws.map((bt) => {
                              const roster = getAssignmentRosterWithDynamicStatus(
                                db,
                                bt.mabaitap,
                              );
                              const myStatus = roster.find((r) => r.mahv === student.mahv);
                              return (
                                <div
                                  key={bt.mabaitap}
                                  className="p-4 rounded-2xl border border-[#DAAD86] bg-white space-y-3"
                                >
                                  <div className="font-extrabold text-sm text-[#4a4620]">
                                    [{bt.mabaitap}] {bt.tenbaitap}
                                  </div>
                                  <p className="text-slate-600">{bt.noidung_yeucau}</p>
                                  <div className="text-[11px] text-slate-500">
                                    Hạn nộp: <strong className="text-rose-700">{bt.hannop}</strong>{' '}
                                    | Trạng thái của bạn:{' '}
                                    <strong>{myStatus?.trangthai_hienthi}</strong>
                                  </div>
                                  {myStatus?.canResubmit && (
                                    <form
                                      onSubmit={(e) => handleSubmitHomework(e, bt.mabaitap)}
                                      className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2"
                                    >
                                      <input
                                        type="file"
                                        onChange={handleFileInputChange}
                                        className="text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#8D8741] file:text-white file:font-bold"
                                      />
                                      <button
                                        type="submit"
                                        className="px-4 py-1.5 rounded-lg bg-[#659DBD] text-white font-bold"
                                      >
                                        Nộp bài tập này
                                      </button>
                                    </form>
                                  )}
                                  {myStatus?.nhanxet_gv && (
                                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                                      <strong>Nhận xét từ Giảng viên:</strong> {myStatus.nhanxet_gv}
                                    </div>
                                  )}
                                </div>
                              );
                            })
                          )}
                        </div>
                      )}
                    </>
                  );
                })()}
              </>
            ) : (
              <div className="text-center text-slate-500 py-12">
                Chọn một buổi học ở cây lộ trình bên trái để xem tài liệu và bài giảng.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 3: TRUY XUẤT NHANH TÀI LIỆU & NỘP BÀI TẬP                     */}
      {/* ===================================================================== */}
      {currentView === 'STUDENT_ASSIGNMENTS' && (
        <div className="space-y-4">
          {classAssignments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500">
              Lớp {currentClass?.malop} hiện chưa có bài tập nào được giao.
            </div>
          ) : (
            classAssignments.map((bt) => {
              const lesson = db.BAIHOC_LOP.find((b) => b.mabaihoc === bt.mabaihoc);
              const roster = getAssignmentRosterWithDynamicStatus(db, bt.mabaitap);
              const myStatus = roster.find((r) => r.mahv === student.mahv);

              return (
                <div
                  key={bt.mabaitap}
                  className="bg-white rounded-2xl border border-[#DAAD86]/70 p-5 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[11px] font-bold text-[#8D8741] uppercase">
                        Bài tập Buổi {lesson?.buoithu} – Lớp {currentClass?.malop}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#4a4620] mt-0.5">
                        [{bt.mabaitap}] {bt.tenbaitap}
                      </h3>
                      <p className="text-slate-600 mt-1">{bt.noidung_yeucau}</p>
                      <div className="text-[11px] text-slate-500 mt-1">
                        File đề bài:{' '}
                        <code className="font-bold text-[#659DBD]">{bt.file_debai}</code> | Hạn chót
                        nộp bài (Deadline): <strong className="text-rose-700">{bt.hannop}</strong>
                      </div>
                    </div>

                    <div>
                      {myStatus?.trangthai_hienthi === 'Đúng hạn' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Đã nộp: Đúng hạn
                        </span>
                      )}
                      {myStatus?.trangthai_hienthi === 'Trễ hạn' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold">
                          <Clock className="w-3.5 h-3.5" /> Đã nộp: Trễ hạn
                        </span>
                      )}
                      {myStatus?.trangthai_hienthi === 'Quá hạn' && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-100 text-rose-800 font-bold">
                          <AlertOctagon className="w-3.5 h-3.5" /> Chưa nộp: Quá hạn
                        </span>
                      )}
                      {myStatus?.trangthai_hienthi === 'Chưa nộp (Còn hạn)' && (
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-bold">
                          Chưa nộp (Còn hạn)
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-6 p-4 rounded-xl bg-[#FDF8E6] border border-[#DAAD86]/60 space-y-2.5">
                      <div className="font-extrabold text-[#4a4620]">Tệp bài làm của tôi:</div>
                      {myStatus?.file_bailam ? (
                        <div className="space-y-1 bg-white p-3 rounded-lg border border-slate-200">
                          <div>
                            Tệp đã nộp:{' '}
                            <strong className="text-[#659DBD]">{myStatus.file_bailam}</strong>
                          </div>
                          <div>Thời điểm nộp: {myStatus.ngaynop}</div>
                          <div>Ghi chú: {myStatus.ghichu_nop}</div>
                        </div>
                      ) : (
                        <div className="text-rose-600 font-medium">
                          Bạn chưa nộp tệp bài làm cho bài tập này.
                        </div>
                      )}

                      {myStatus?.canResubmit ? (
                        <form
                          onSubmit={(e) => handleSubmitHomework(e, bt.mabaitap)}
                          className="pt-2 border-t border-[#DAAD86]/40 space-y-2.5"
                        >
                          <div className="text-[11px] font-bold text-[#8D8741]">
                            {myStatus.file_bailam
                              ? 'Giảng viên chưa chấm nhận xét → Bạn có thể chọn file mới từ máy tính để Nộp lại:'
                              : 'Chọn tệp bài làm từ máy tính của bạn (.docx, .xlsx, .pdf, .pptx, .zip):'}
                          </div>
                          <div>
                            <input
                              type="file"
                              onChange={handleFileInputChange}
                              className="block w-full text-xs text-slate-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#8D8741] file:text-white hover:file:bg-[#757033]"
                            />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={fileBailam}
                              onChange={(e) => setFileBailam(e.target.value)}
                              placeholder="Tên file bài làm"
                              className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-semibold"
                            />
                            <input
                              type="text"
                              value={ghichuNop}
                              onChange={(e) => setGhichuNop(e.target.value)}
                              placeholder="Ghi chú gửi giảng viên"
                              className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white"
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={uploadingFile}
                            className="inline-flex items-center gap-1.5 bg-[#8D8741] hover:bg-[#757033] text-white font-extrabold px-4 py-2 rounded-xl shadow-sm"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            {myStatus.file_bailam
                              ? 'Xác nhận Nộp lại / Ghi đè Bài làm'
                              : 'Xác nhận Nộp Bài tập lên MySQL'}
                          </button>
                        </form>
                      ) : (
                        <div className="pt-2 border-t border-slate-200 text-slate-600 flex items-center gap-1.5 font-semibold">
                          <Lock className="w-3.5 h-3.5 text-slate-500" />
                          Bài làm đã được Giảng viên chấm nhận xét nên đã khóa tính năng nộp lại.
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-6 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                      <div className="font-extrabold text-emerald-950 flex items-center gap-1.5">
                        <MessageSquareQuote className="w-4 h-4 text-emerald-600" />
                        Lời Nhận xét &amp; Sửa bài Chi tiết của Giảng viên:
                      </div>
                      {myStatus?.nhanxet_gv ? (
                        <div className="space-y-1.5">
                          <p className="text-slate-800 leading-relaxed font-medium bg-white p-3.5 rounded-xl border border-emerald-200">
                            {myStatus.nhanxet_gv}
                          </p>
                          <div className="text-[11px] text-emerald-800 font-semibold">
                            Thời điểm giảng viên nhận xét: {myStatus.ngaynhanxet}
                          </div>
                        </div>
                      ) : (
                        <p className="text-slate-500 italic">
                          Giảng viên đang kiểm tra bài làm và sẽ cập nhật lời nhận xét sửa bài chi
                          tiết tại đây.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 4: KHÁM PHÁ KHÓA HỌC & TỰ ĐĂNG KÝ LỚP HỌC MỚI                */}
      {/* ===================================================================== */}
      {currentView === 'STUDENT_COURSES' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#DAAD86]/70 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase text-[#8D8741]">
                  Danh mục Chương trình Đào tạo tại EngTech Learning
                </span>
                <h3 className="text-sm font-extrabold text-[#4a4620]">
                  Khám phá Khóa học, Xem Đề cương Buổi học &amp; Chọn Lớp Đăng ký Học
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterCourseCode('ALL')}
                  className={`px-3 py-1.5 rounded-lg font-bold ${
                    filterCourseCode === 'ALL'
                      ? 'bg-[#8D8741] text-white'
                      : 'bg-[#FBEEC1]/60 text-[#4a4620]'
                  }`}
                >
                  Tất cả Khóa học
                </button>
                {db.KHOAHOC.map((k) => (
                  <button
                    key={k.makhoahoc}
                    onClick={() => setFilterCourseCode(k.makhoahoc)}
                    className={`px-3 py-1.5 rounded-lg font-bold ${
                      filterCourseCode === k.makhoahoc
                        ? 'bg-[#8D8741] text-white'
                        : 'bg-[#FBEEC1]/60 text-[#4a4620]'
                    }`}
                  >
                    {k.tenkhoahoc}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {db.GIAIDOAN_LOTRINH.filter(
                (gd) => filterCourseCode === 'ALL' || gd.makhoahoc === filterCourseCode,
              ).map((gd) => {
                const kh = db.KHOAHOC.find((k) => k.makhoahoc === gd.makhoahoc);
                const syllabus = db.KHUNG_BAIHOC.filter((b) => b.magiaidoan === gd.magiaidoan).sort(
                  (a, b) => a.buoithu - b.buoithu,
                );
                const classesOfStage = db.LOPHOC.filter(
                  (l) => l.magiaidoan === gd.magiaidoan && l.trangthai !== 'Đã hủy',
                );
                return (
                  <div
                    key={gd.magiaidoan}
                    className="rounded-2xl border border-slate-200 bg-[#FDF8E6]/50 p-4 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#659DBD]/15 text-[#3f7697] font-bold">
                          {kh?.tenkhoahoc.split('(')[0]}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#FBEEC1] text-[#8D8741] font-extrabold">
                          {gd.sobuoi} buổi
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold text-[#4a4620]">{gd.tenlotrinh}</h4>
                      <div className="space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                        <div className="font-bold text-[#8D8741] text-[11px]">
                          Đề cương bài học chuẩn ({syllabus.length} buổi tiêu biểu):
                        </div>
                        {syllabus.map((b) => (
                          <div key={b.makhung} className="text-[11px] text-slate-700">
                            • <strong>Buổi {b.buoithu}:</strong> {b.tenbaihoc} ({b.kynang_trongtam})
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-200">
                      <div className="font-bold text-slate-700 text-[11px]">
                        Các lớp thuộc lộ trình này ({classesOfStage.length} lớp):
                      </div>
                      {classesOfStage.map((cls) => {
                        const alreadyIn = myClassCodes.includes(cls.malop);
                        const seatsLeft = Math.max(0, cls.siso_toida - cls.siso_hientai);
                        return (
                          <div
                            key={cls.malop}
                            className="p-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between gap-2"
                          >
                            <div>
                              <div className="font-bold text-[#4a4620]">
                                {cls.malop} – {cls.macahoc}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                Phòng {cls.maphong} | Còn {seatsLeft}/{cls.siso_toida} chỗ
                              </div>
                            </div>
                            {alreadyIn ? (
                              <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                ✓ Đang học
                              </span>
                            ) : (
                              <button
                                onClick={() => setTargetEnrollMalop(cls.malop)}
                                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] ${
                                  targetEnrollMalop === cls.malop
                                    ? 'bg-[#8D8741] text-white'
                                    : 'bg-[#FBEEC1] text-[#4a4620] hover:bg-[#DAAD86]'
                                }`}
                              >
                                Chọn đăng ký
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-[#8D8741] p-5 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#8D8741]" />
                <h3 className="text-sm font-extrabold text-[#4a4620]">
                  Đăng ký Xếp lớp Trực tuyến vào Tài khoản Học viên ({student.mahv})
                </h3>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Chọn Lớp học bạn muốn đăng ký:
                </label>
                <select
                  value={targetEnrollMalop}
                  onChange={(e) => setTargetEnrollMalop(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white font-bold text-[#4a4620]"
                >
                  {db.LOPHOC.map((l) => (
                    <option key={l.malop} value={l.malop}>
                      [{l.malop}] {l.tenlop} – Ca: {l.macahoc} – Phòng: {l.maphong} (Sĩ số:{' '}
                      {l.siso_hientai}/{l.siso_toida})
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={handleSelfEnroll}
                className={`w-full py-3 px-4 rounded-xl font-extrabold text-white shadow transition ${
                  liveEnrollValidation.isValid
                    ? 'bg-[#8D8741] hover:bg-[#757033]'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {liveEnrollValidation.isValid
                  ? `Xác nhận Đăng ký Học Lớp ${targetEnrollMalop} (Lưu vào MySQL)`
                  : `Lớp ${targetEnrollMalop} chưa đủ điều kiện đăng ký (Xem lý do bên phải)`}
              </button>
            </div>

            <div className="lg:col-span-6 space-y-2">
              <div className="font-bold text-[#4a4620]">
                Kiểm tra Tự động 03 Điều kiện Xếp lớp cho bạn:
              </div>
              {liveEnrollValidation.steps.map((step) => (
                <div
                  key={step.code}
                  className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                    step.passed
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}
                >
                  {step.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-bold">{step.title}</div>
                    <div className="text-[11px]">{step.message}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 5: THỜI KHÓA BIỂU TUẦN & QUẢN LÝ PHIẾU GHI DANH               */}
      {/* ===================================================================== */}
      {currentView === 'STUDENT_SCHEDULE' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-[#DAAD86]/70 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-extrabold text-[#4a4620] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#8D8741]" />
              Bảng Thời Khóa Biểu Hàng Tuần Của Tôi (Thứ 2 → Thứ 7)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-200">
                <thead>
                  <tr className="bg-[#FBEEC1] text-[#4a4620]">
                    <th className="p-2.5 border border-slate-200">Khung Ca học</th>
                    <th className="p-2.5 border border-slate-200">Thứ 2 – Thứ 4 – Thứ 6</th>
                    <th className="p-2.5 border border-slate-200">Thứ 3 – Thứ 5 – Thứ 7</th>
                  </tr>
                </thead>
                <tbody>
                  {['08:00–10:00', '14:00–16:00', '18:00–20:00'].map((gio) => {
                    const renderCell = (thu: '2-4-6' | '3-5-7') => {
                      const matched = myClasses.filter((cls) => {
                        const ca = db.CAHOC.find((c) => c.macahoc === cls.macahoc);
                        return ca?.cacthu === thu && ca?.khunggio === gio;
                      });
                      if (matched.length === 0) {
                        return <span className="text-slate-300 italic">Trống</span>;
                      }
                      return matched.map((cls) => {
                        const phong = db.PHONGHOC.find((p) => p.maphong === cls.maphong);
                        const gv = db.GIANGVIEN.find((g) => g.magv === cls.magv);
                        return (
                          <div
                            key={cls.malop}
                            className="p-2.5 rounded-xl bg-[#8D8741] text-white space-y-0.5"
                          >
                            <div className="font-extrabold">
                              {cls.malop} – {cls.tenlop}
                            </div>
                            <div className="text-[11px] text-[#FBEEC1]">
                              Phòng: {phong?.tenphong} | GV: {gv?.hoten}
                            </div>
                          </div>
                        );
                      });
                    };
                    return (
                      <tr key={gio}>
                        <td className="p-3 border border-slate-200 font-extrabold text-[#4a4620] bg-slate-50">
                          Ca {gio}
                        </td>
                        <td className="p-3 border border-slate-200">{renderCell('2-4-6')}</td>
                        <td className="p-3 border border-slate-200">{renderCell('3-5-7')}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myEnrollments.map((enr) => {
              const lop = db.LOPHOC.find((l) => l.malop === enr.malop);
              const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === lop?.magiaidoan);
              const kh = db.KHOAHOC.find((k) => k.makhoahoc === gd?.makhoahoc);
              const phong = db.PHONGHOC.find((p) => p.maphong === lop?.maphong);
              const ca = db.CAHOC.find((c) => c.macahoc === lop?.macahoc);
              const gv = db.GIANGVIEN.find((g) => g.magv === lop?.magv);
              return (
                <div
                  key={enr.maghidanh}
                  className="bg-white rounded-2xl border-2 border-[#DAAD86] p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <div className="flex items-center gap-2">
                      <FileBadge className="w-5 h-5 text-[#8D8741]" />
                      <div>
                        <span className="text-[10px] font-bold text-[#8D8741] uppercase">
                          Phiếu Xác nhận Ghi danh
                        </span>
                        <h4 className="text-sm font-extrabold text-[#4a4620]">{enr.maghidanh}</h4>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold ${
                        enr.trangthai === 'Đang học'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {enr.trangthai}
                    </span>
                  </div>

                  <div className="space-y-1 text-slate-700">
                    <div>
                      <strong>Khóa học:</strong> {kh?.tenkhoahoc}
                    </div>
                    <div>
                      <strong>Giai đoạn / Lộ trình:</strong> {gd?.tenlotrinh} ({gd?.sobuoi} buổi)
                    </div>
                    <div>
                      <strong>Lớp học:</strong> {lop?.malop} – {lop?.tenlop}
                    </div>
                    <div className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#8D8741]" />
                      <strong>Lịch &amp; Phòng cố định:</strong> {ca?.tencahoc} tại{' '}
                      <strong>{phong?.tenphong}</strong>
                    </div>
                    <div className="flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-[#659DBD]" />
                      <strong>Giảng viên:</strong> {gv?.hoten}
                    </div>
                    <div>
                      <strong>Thời gian khóa học:</strong> {lop?.ngaykhaigiang} →{' '}
                      {lop?.ngayketthuc}
                    </div>
                  </div>

                  {enr.trangthai === 'Đang học' && (
                    <div className="pt-2 border-t border-slate-100 flex justify-end">
                      <button
                        onClick={() => {
                          const { nextDb, result } = updateEnrollmentStatus(db, {
                            maghidanh: enr.maghidanh,
                            trangthaiMoi: 'Bảo lưu' as TrangThaiGhiDanh,
                          });
                          setFeedback({ ok: result.success, msg: result.message });
                          if (result.success) updateDb(() => nextDb);
                        }}
                        className="px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold"
                      >
                        Xin Bảo lưu lớp học này
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MÀN HÌNH 6: HỒ SƠ CÁ NHÂN HỌC VIÊN & ĐỔI MẬT KHẨU TRÊN MYSQL          */}
      {/* ===================================================================== */}
      {currentView === 'STUDENT_PROFILE' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DAAD86]/70 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-[#4a4620] flex items-center gap-2 border-b border-slate-100 pb-3">
              <User className="w-4 h-4 text-[#8D8741]" />
              Cập nhật Thông tin Hồ sơ Học viên (`{student.mahv}`)
            </h3>
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Họ và tên *</label>
                  <input
                    type="text"
                    value={editHoten}
                    onChange={(e) => setEditHoten(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Số điện thoại *</label>
                  <input
                    type="text"
                    value={editSdt}
                    onChange={(e) => setEditSdt(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ngày sinh</label>
                  <input
                    type="date"
                    value={editNgaysinh}
                    onChange={(e) => setEditNgaysinh(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Giới tính</label>
                  <select
                    value={editGioitinh}
                    onChange={(e) => setEditGioitinh(e.target.value as 'Nam' | 'Nữ')}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white"
                  >
                    <option value="Nam">Nam</option>
                    <option value="Nữ">Nữ</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Địa chỉ</label>
                <input
                  type="text"
                  value={editDiachi}
                  onChange={(e) => setEditDiachi(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8D8741] hover:bg-[#757033] text-white font-extrabold shadow"
              >
                <Save className="w-4 h-4" /> Lưu Hồ sơ Cá nhân lên MySQL
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DAAD86]/70 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-[#4a4620] flex items-center gap-2 border-b border-slate-100 pb-3">
              <KeyRound className="w-4 h-4 text-[#659DBD]" />
              Đổi Mật khẩu Đăng nhập (`{student.mand}`)
            </h3>
            <form onSubmit={handleChangePassword} className="space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu hiện tại</label>
                <input
                  type="password"
                  value={oldPwd}
                  onChange={(e) => setOldPwd(e.target.value)}
                  placeholder="Nhập mật khẩu hiện tại"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mật khẩu mới *</label>
                <input
                  type="password"
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  placeholder="Tối thiểu 4 ký tự"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Xác nhận mật khẩu mới *
                </label>
                <input
                  type="password"
                  value={confirmPwd}
                  onChange={(e) => setConfirmPwd(e.target.value)}
                  placeholder="Nhập lại mật khẩu mới"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#659DBD] hover:bg-[#4f87a8] text-white font-extrabold shadow"
              >
                <KeyRound className="w-4 h-4" /> Cập nhật Mật khẩu Mới
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL HIỆN QR / THẺ GHI DANH HỌC VIÊN */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border-2 border-[#DAAD86] text-center space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase text-[#8D8741]">
                Thẻ Học viên &amp; QR Điểm danh Lớp
              </span>
              <button
                onClick={() => setShowQrModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-36 h-36 mx-auto rounded-2xl bg-[#FDF8E6] border-2 border-[#8D8741] flex flex-col items-center justify-center p-3">
              <QrCode className="w-24 h-24 text-[#4a4620]" />
            </div>
            <div>
              <div className="text-base font-extrabold text-[#4a4620]">{student.hoten}</div>
              <div className="text-xs font-bold text-[#659DBD]">
                Mã HV: {student.mahv} • Lớp: {currentClass?.malop}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Phòng học cố định: {currentClass?.maphong} • Ca: {currentClass?.macahoc}
              </div>
            </div>
            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#8D8741] text-white font-extrabold"
            >
              Đóng thẻ QR
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
