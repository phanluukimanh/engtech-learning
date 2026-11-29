// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/App.tsx
// Mô tả: Ứng dụng Web Thực tế điều phối toàn bộ 27 Màn hình cho 05 Nhóm Đối tượng:
//        - Khách truy cập Web (Trang chủ + Chi tiết Khóa học + Đăng ký Học viên mới)
//        - Học viên (HOC_VIEN): 06 Menu riêng biệt trên Sidebar
//        - Giảng viên (GIANG_VIEN): 06 Menu riêng biệt trên Sidebar
//        - Nhân viên Giáo vụ (GIAO_VU): 07 Menu riêng biệt trên Sidebar
//        - Quản trị viên (QUAN_TRI): 04 Menu riêng biệt trên Sidebar
// =============================================================================

import React, { useState, useEffect } from 'react';
import {
  Database,
  MessageSquarePlus,
  BookOpen,
  CalendarPlus,
  UserCheck,
  BookOpenCheck,
  BarChart3,
  LogOut,
  LogIn,
  Globe,
  ShieldCheck,
  GraduationCap,
  Users,
  RefreshCw,
  Server,
  LayoutDashboard,
  Compass,
  Upload,
  Calendar,
  KeyRound,
  FilePlus2,
  ClipboardCheck,
  Bell,
  Building2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useDatabaseStore } from './data/dbStore';
import { AuthenticatedSession } from './services/authService';
import PublicPortalPage from './pages/PublicPortalPage';
import LoginPage from './pages/LoginPage';
import ConsultationPage from './pages/ConsultationPage';
import CatalogPage from './pages/CatalogPage';
import OpenClassPage from './pages/OpenClassPage';
import EnrollmentPage from './pages/EnrollmentPage';
import LmsPage from './pages/LmsPage';
import ReportsPage from './pages/ReportsPage';
import TeacherPortalPage, { TeacherMenuKey } from './pages/TeacherPortalPage';
import StudentPortalPage, { StudentMenuKey } from './pages/StudentPortalPage';
import AdminDatabasePage from './pages/AdminDatabasePage';

type ViewMode = 'PUBLIC_WEB' | 'LOGIN_PAGE' | 'WORKSPACE';
type WorkspaceMenuKey =
  | 'GVU_TUVAN'
  | 'GVU_DANHMUC'
  | 'GVU_PHONGCA'
  | 'GVU_GIANGVIEN'
  | 'GVU_MOLOP'
  | 'GVU_GHIDANH'
  | 'GVU_LMS'
  | 'GVU_THONGKE'
  | TeacherMenuKey
  | StudentMenuKey
  | 'ADMIN_REPORTS'
  | 'ADMIN_USERS'
  | 'ADMIN_CATALOG'
  | 'ADMIN_DB16';

export default function App() {
  const {
    db,
    session,
    updateDb,
    resetToSeedData,
    setAuthSession,
    reloadFromBackend,
  } = useDatabaseStore();

  const [viewMode, setViewMode] = useState<ViewMode>(
    session ? 'WORKSPACE' : 'LOGIN_PAGE',
  );
  const [loginMode, setLoginMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [pendingEnrollMalop, setPendingEnrollMalop] = useState<string | null>(null);
  const [pendingGiaoVuEnrollMahv, setPendingGiaoVuEnrollMahv] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<WorkspaceMenuKey>(
    getDefaultMenuForSession(session),
  );
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);
  const [mysqlConnected, setMysqlConnected] = useState<boolean>(false);
  const [mysqlInfo, setMysqlInfo] = useState<string>('MySQL WampServer');
  const [syncing, setSyncing] = useState<boolean>(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

  function getDefaultMenuForSession(s: AuthenticatedSession | null): WorkspaceMenuKey {
    if (!s) return 'GVU_TUVAN';
    if (s.vaitro === 'GIAO_VU') return 'GVU_TUVAN';
    if (s.vaitro === 'GIANG_VIEN') return 'TEACHER_DASHBOARD';
    if (s.vaitro === 'HOC_VIEN') return 'STUDENT_DASHBOARD';
    return 'ADMIN_REPORTS';
  }

  const checkMySqlStatus = async () => {
    try {
      const res = await fetch('/api/mysql-status');
      if (!res.ok) return;
      const data = await res.json();
      setMysqlConnected(Boolean(data.connected));
      if (data.config) {
        setMysqlInfo(`${data.config.database} (${data.config.host}:${data.config.port})`);
      }
    } catch {
      setMysqlConnected(false);
    }
  };

  useEffect(() => {
    checkMySqlStatus();
    reloadFromBackend();
  }, []);

  const showTempBanner = (msg: string) => {
    setBannerMsg(msg);
    setTimeout(() => setBannerMsg(null), 4000);
  };

  const handleRefreshFromMySql = async () => {
    setSyncing(true);
    const ok = await reloadFromBackend();
    await checkMySqlStatus();
    setSyncing(false);
    if (ok) {
      showTempBanner('✓ Đã đồng bộ dữ liệu mới nhất từ MySQL WampServer (phpMyAdmin)!');
    }
  };

  const handleLoginSuccess = async (newSession: AuthenticatedSession) => {
    await reloadFromBackend();
    setAuthSession(newSession);
    if (newSession.vaitro === 'HOC_VIEN' && pendingEnrollMalop) {
      setActiveMenu('STUDENT_COURSES');
    } else {
      setActiveMenu(getDefaultMenuForSession(newSession));
    }
    setViewMode('WORKSPACE');
    showTempBanner(
      `Xin chào ${newSession.displayName} (${newSession.positionLabel})!`,
    );
  };

  const handleEnrollFromPublic = (malop: string) => {
    setPendingEnrollMalop(malop);
    if (session && session.vaitro === 'HOC_VIEN') {
      setActiveMenu('STUDENT_COURSES');
      setViewMode('WORKSPACE');
      showTempBanner(`Đã chọn lớp ${malop}. Hãy nhấn "Xác nhận Đăng ký Học" bên dưới!`);
    } else {
      setLoginMode('LOGIN');
      setViewMode('LOGIN_PAGE');
    }
  };

  const handleLogout = () => {
    setAuthSession(null);
    setViewMode('LOGIN_PAGE');
    showTempBanner('Đã đăng xuất khỏi hệ thống.');
  };

  const handleResetDemo = () => {
    resetToSeedData();
    showTempBanner(
      '✓ Đã khôi phục toàn bộ 16 bảng CSDL trên MySQL WampServer về dữ liệu mẫu gốc!',
    );
  };

  // Số lượng thông báo thời gian thực theo từng vai trò (Actor-specific notifications)
  const pendingConsultationsCount = db.DANGKY_TUVAN.filter(
    (p) => p.trangthai === 'Chờ liên lạc',
  ).length;

  const getStudentHeaderStats = (s: AuthenticatedSession) => {
    const hvCode = s.hocVienProfile?.mahv || db.HOCVIEN[0]?.mahv;
    const myEnrolledClasses = new Set(
      db.GHIDANH.filter((g) => g.mahv === hvCode && g.trangthai === 'Đang học').map(
        (g) => g.malop,
      ),
    );
    const myLessonIds = new Set(
      db.BAIHOC_LOP.filter((b) => myEnrolledClasses.has(b.malop)).map((b) => b.mabaihoc),
    );
    const myAssignments = db.BAITAP.filter((bt) => myLessonIds.has(bt.mabaihoc));
    const myAssignmentIds = new Set(myAssignments.map((bt) => bt.mabaitap));
    const mySubmissions = db.BAINOP_HV.filter(
      (bn) => bn.mahv === hvCode && myAssignmentIds.has(bn.mabaitap),
    );
    const unsubmittedCount = Math.max(0, myAssignments.length - mySubmissions.length);
    const gradedCount = mySubmissions.filter((bn) => Boolean(bn.nhanxet_gv)).length;
    return {
      activeClassesCount: myEnrolledClasses.size,
      unsubmittedCount,
      gradedCount,
    };
  };

  const getTeacherHeaderStats = (s: AuthenticatedSession) => {
    const gvCode = s.giangVienProfile?.magv || db.GIANGVIEN[0]?.magv;
    const gvClassCodes = new Set(
      db.LOPHOC.filter((l) => l.magv === gvCode).map((l) => l.malop),
    );
    const gvLessonIds = new Set(
      db.BAIHOC_LOP.filter((b) => gvClassCodes.has(b.malop)).map((b) => b.mabaihoc),
    );
    const gvBtIds = new Set(
      db.BAITAP.filter((bt) => gvLessonIds.has(bt.mabaihoc)).map((bt) => bt.mabaitap),
    );
    const waitingGradeCount = db.BAINOP_HV.filter(
      (bn) => gvBtIds.has(bn.mabaitap) && !bn.nhanxet_gv,
    ).length;
    return {
      teachingClassesCount: gvClassCodes.size,
      waitingGradeCount,
    };
  };

  // Danh sách menu đầy đủ cho cả 04 Chức vụ
  const getRoleMenus = (s: AuthenticatedSession) => {
    if (s.vaitro === 'HOC_VIEN') {
      const { unsubmittedCount } = getStudentHeaderStats(s);

      return [
        {
          key: 'STUDENT_DASHBOARD' as WorkspaceMenuKey,
          category: 'Tổng quan',
          label: 'Dashboard',
          icon: LayoutDashboard,
          badge: 0,
        },
        {
          key: 'STUDENT_CLASSROOM' as WorkspaceMenuKey,
          category: 'Lộ trình & Bài giảng',
          label: 'Lộ trình học chi tiết',
          icon: BookOpen,
          badge: 0,
        },
        {
          key: 'STUDENT_ASSIGNMENTS' as WorkspaceMenuKey,
          category: 'Học liệu & Bài tập',
          label: 'Truy xuất nhanh tài liệu & Bài tập',
          icon: Upload,
          badge: unsubmittedCount,
        },
        {
          key: 'STUDENT_SCHEDULE' as WorkspaceMenuKey,
          category: 'Lịch học & Chứng nhận',
          label: 'Thời khóa biểu & Phiếu ghi danh',
          icon: Calendar,
          badge: 0,
        },
        {
          key: 'STUDENT_PROFILE' as WorkspaceMenuKey,
          category: 'Tài khoản Cá nhân',
          label: 'Thông tin cá nhân',
          icon: KeyRound,
          badge: 0,
        },
      ];
    }

    if (s.vaitro === 'GIANG_VIEN') {
      const { waitingGradeCount } = getTeacherHeaderStats(s);

      return [
        {
          key: 'TEACHER_DASHBOARD' as WorkspaceMenuKey,
          category: 'Tổng quan Giảng dạy',
          label: 'TỔNG QUAN',
          icon: LayoutDashboard,
          badge: 0,
        },
        {
          key: 'TEACHER_CLASSES' as WorkspaceMenuKey,
          category: 'Lịch dạy & Lớp học',
          label: 'Hệ thống sắp lịch',
          icon: Calendar,
          badge: 0,
        },
        {
          key: 'TEACHER_LESSONS' as WorkspaceMenuKey,
          category: 'Bài giảng & Học liệu',
          label: 'Biểu mẫu & Học liệu',
          icon: BookOpen,
          badge: 0,
        },
        {
          key: 'TEACHER_ASSIGNMENTS' as WorkspaceMenuKey,
          category: 'Khóa học & Đề bài',
          label: 'Khóa học & Bài tập',
          icon: FilePlus2,
          badge: 0,
        },
        {
          key: 'TEACHER_GRADING' as WorkspaceMenuKey,
          category: 'Đánh giá Học viên',
          label: 'Nhận xét Giảng viên',
          icon: ClipboardCheck,
          badge: waitingGradeCount,
        },
        {
          key: 'TEACHER_PROFILE' as WorkspaceMenuKey,
          category: 'Tài khoản Cá nhân',
          label: 'Đổi mật khẩu',
          icon: KeyRound,
          badge: 0,
        },
      ];
    }

    if (s.vaitro === 'GIAO_VU') {
      return [
        {
          key: 'GVU_TUVAN' as WorkspaceMenuKey,
          category: 'Tuyển sinh & CRM',
          label: '1. Tiếp nhận & Liên hệ Tư vấn',
          icon: MessageSquarePlus,
          badge: pendingConsultationsCount,
        },
        {
          key: 'GVU_DANHMUC' as WorkspaceMenuKey,
          category: 'Chương trình Đào tạo',
          label: '2. Khóa học, Lộ trình & Đề cương',
          icon: BookOpen,
          badge: 0,
        },
        {
          key: 'GVU_PHONGCA' as WorkspaceMenuKey,
          category: 'Cơ sở vật chất & Lịch',
          label: '3. Quản lý Phòng học & Ca học cố định',
          icon: Building2,
          badge: 0,
        },
        {
          key: 'GVU_GIANGVIEN' as WorkspaceMenuKey,
          category: 'Đội ngũ Giảng dạy',
          label: '4. Quản lý Hồ sơ Giảng viên',
          icon: GraduationCap,
          badge: 0,
        },
        {
          key: 'GVU_MOLOP' as WorkspaceMenuKey,
          category: 'Kế hoạch Mở lớp',
          label: '5. Mở Lớp học & Phân bổ Phòng – Ca',
          icon: CalendarPlus,
          badge: 0,
        },
        {
          key: 'GVU_GHIDANH' as WorkspaceMenuKey,
          category: 'Học vụ & Xếp lớp',
          label: '6. Hồ sơ Học viên & Ghi danh Xếp lớp',
          icon: UserCheck,
          badge: 0,
        },
        {
          key: 'GVU_LMS' as WorkspaceMenuKey,
          category: 'Giám sát Học tập (LMS)',
          label: '7. Tiến độ Bài học & Bài tập Lớp học',
          icon: BookOpenCheck,
          badge: 0,
        },
        {
          key: 'GVU_THONGKE' as WorkspaceMenuKey,
          category: 'Báo cáo Tổng hợp',
          label: '8. Thống kê Tuyển sinh & Đào tạo',
          icon: BarChart3,
          badge: 0,
        },
      ];
    }

    return [
      {
        key: 'ADMIN_REPORTS' as WorkspaceMenuKey,
        category: 'Tổng quan & Báo cáo',
        label: '1. Thống kê Sĩ số & Kết quả Lớp MOS',
        icon: BarChart3,
        badge: 0,
      },
      {
        key: 'ADMIN_USERS' as WorkspaceMenuKey,
        category: 'Phân quyền Hệ thống',
        label: '2. Quản lý Tài khoản 03 Vai trò',
        icon: ShieldCheck,
        badge: 0,
      },
      {
        key: 'ADMIN_CATALOG' as WorkspaceMenuKey,
        category: 'Cấu hình Môn học',
        label: '3. Quản lý Môn học MOS & Bài học',
        icon: BookOpen,
        badge: 0,
      },
      {
        key: 'GVU_GHIDANH' as WorkspaceMenuKey,
        category: 'Lớp học & Học viên',
        label: '4. Quản lý Lớp học & Xếp Học viên',
        icon: UserCheck,
        badge: 0,
      },
      {
        key: 'ADMIN_DB16' as WorkspaceMenuKey,
        category: 'MySQL WampServer',
        label: '5. Quản trị CSDL MySQL & phpMyAdmin',
        icon: Database,
        badge: 0,
      },
    ];
  };

  if (viewMode === 'PUBLIC_WEB') {
    return (
      <div className="min-h-screen">
        {bannerMsg && (
          <div className="bg-[#8D8741] text-white text-xs font-bold text-center py-2 px-4">
            {bannerMsg}
          </div>
        )}
        <PublicPortalPage
          db={db}
          updateDb={updateDb}
          onGoToLogin={() => {
            setLoginMode('LOGIN');
            setViewMode('LOGIN_PAGE');
          }}
          onGoToRegister={() => {
            setLoginMode('REGISTER');
            setViewMode('LOGIN_PAGE');
          }}
          onEnrollClass={handleEnrollFromPublic}
          session={session}
          onGoToWorkspace={() => setViewMode('WORKSPACE')}
          onLogout={handleLogout}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF8E6] text-slate-800 flex flex-col">
      {/* TOP HEADER THỰC TẾ */}
      <header className="bg-[#8D8741] text-white shadow-md sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div
            onClick={() => setViewMode(session ? 'WORKSPACE' : 'LOGIN_PAGE')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FBEEC1] text-[#8D8741] flex items-center justify-center font-black text-base shadow-sm">
              MOS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                  MOS Learning
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-white/15 text-[#FBEEC1] text-[11px] font-semibold">
                  Tin học Văn phòng Chuẩn MOS (Word • Excel • PowerPoint)
                </span>
              </div>
              <p className="text-[11px] text-[#FBEEC1]/85">
                Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* 1. QUẢN TRỊ VIÊN (QUAN_TRI): Mới hiển thị nút trạng thái kết nối kỹ thuật MySQL WampServer */}
            {session?.vaitro === 'QUAN_TRI' && (
              <button
                type="button"
                onClick={handleRefreshFromMySql}
                title="Nhấn để đồng bộ dữ liệu mới nhất từ MySQL WampServer (phpMyAdmin)"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  mysqlConnected
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700 hover:bg-emerald-900'
                    : 'bg-amber-950/80 text-amber-300 border-amber-700 hover:bg-amber-900'
                }`}
              >
                <Server className="w-3.5 h-3.5" />
                <span>
                  {mysqlConnected ? `MySQL: ${mysqlInfo}` : 'MySQL WampServer: Chờ kết nối'}
                </span>
                <RefreshCw className={`w-3 h-3 ml-0.5 ${syncing ? 'animate-spin' : ''}`} />
              </button>
            )}

            {/* 2. THÔNG BÁO THEO ĐÚNG VAI TRÒ NGƯỜI DÙNG ĐANG ĐĂNG NHẬP */}
            {session?.vaitro === 'HOC_VIEN' && (() => {
              const stStats = getStudentHeaderStats(session);
              return (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu('STUDENT_ASSIGNMENTS');
                      setViewMode('WORKSPACE');
                    }}
                    title="Danh sách bài tập của bạn"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FBEEC1] hover:bg-white text-[#4a4620] text-xs font-extrabold shadow-sm transition cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5 text-[#8D8741]" />
                    <span>
                      {stStats.unsubmittedCount > 0
                        ? `${stStats.unsubmittedCount} Bài tập cần nộp`
                        : `Đã nộp đủ bài tập (${stStats.gradedCount} bài đã chấm)`}
                    </span>
                  </button>
                </>
              );
            })()}

            {session?.vaitro === 'GIANG_VIEN' && (() => {
              const tcStats = getTeacherHeaderStats(session);
              return (
                <button
                  type="button"
                  onClick={() => {
                    setActiveMenu('TEACHER_GRADING');
                    setViewMode('WORKSPACE');
                  }}
                  title="Danh sách bài nộp của Học viên đang chờ Giảng viên chấm điểm"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FBEEC1] hover:bg-white text-[#4a4620] text-xs font-extrabold shadow-sm transition cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5 text-[#8D8741]" />
                  <span>
                    {tcStats.waitingGradeCount > 0
                      ? `${tcStats.waitingGradeCount} Bài nộp chờ chấm điểm`
                      : 'Đã chấm hoàn tất bài nộp'}
                  </span>
                </button>
              );
            })()}

            {(session?.vaitro === 'GIAO_VU' || session?.vaitro === 'QUAN_TRI') &&
              pendingConsultationsCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (session.vaitro === 'GIAO_VU') {
                      setActiveMenu('GVU_TUVAN');
                      setViewMode('WORKSPACE');
                    } else {
                      setActiveMenu('ADMIN_REPORTS');
                      setViewMode('WORKSPACE');
                    }
                  }}
                  title="Số phiếu khách đăng ký tư vấn đang chờ bộ phận Giáo vụ liên hệ"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FBEEC1] hover:bg-white text-[#4a4620] text-xs font-extrabold shadow-sm transition cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5 text-[#8D8741]" />
                  <span>{pendingConsultationsCount} Phiếu tư vấn chờ liên hệ</span>
                </button>
              )}

            {!session && (
              <button
                onClick={() => setViewMode('LOGIN_PAGE')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition text-[#FBEEC1] hover:text-white hover:bg-white/10"
              >
                <LogIn className="w-3.5 h-3.5" /> Đăng nhập
              </button>
            )}

            {session ? (
              <div className="flex items-center gap-2">
                {viewMode !== 'WORKSPACE' && (
                  <button
                    onClick={() => setViewMode('WORKSPACE')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FBEEC1] hover:bg-white text-[#4a4620] font-bold text-xs shadow-sm"
                  >
                    Vào Cổng {session.positionLabel}
                  </button>
                )}

                <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg bg-black/20 border border-white/20 text-xs">
                  <span className="px-1.5 py-0.5 rounded bg-[#FBEEC1] text-[#8D8741] font-bold text-[10px]">
                    {session.positionLabel}
                  </span>
                  <span className="font-bold text-white">{session.displayName}</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition"
                >
                  <LogOut className="w-3.5 h-3.5" /> Đăng xuất
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setLoginMode('LOGIN');
                  setViewMode('LOGIN_PAGE');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DAAD86] hover:bg-[#BC986A] text-[#3d3a1c] font-extrabold text-xs shadow-md transition"
              >
                <LogIn className="w-4 h-4" /> Đăng nhập
              </button>
            )}
          </div>
        </div>
      </header>

      {bannerMsg && (
        <div className="bg-emerald-600 text-white text-xs font-bold text-center py-2 px-4 shadow-sm">
          {bannerMsg}
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="max-w-[1440px] w-full mx-auto px-4 py-6 flex-1">
        {viewMode === 'LOGIN_PAGE' && (
          <LoginPage
            db={db}
            updateDb={updateDb}
            onLoginSuccess={handleLoginSuccess}
            onBackToPublic={() => setViewMode('PUBLIC_WEB')}
            initialMode={loginMode}
            pendingClassCode={pendingEnrollMalop}
          />
        )}

        {viewMode === 'WORKSPACE' && session && (
          <div className="flex flex-col lg:flex-row gap-5 items-start">
            {/* SIDEBAR KIỂU CYBERSOFT LMS CÓ NÚT THU GỌN (< / >) Ở ĐÁY */}
            <aside
              className={`w-full ${
                sidebarCollapsed ? 'lg:w-20' : 'lg:w-64'
              } shrink-0 bg-white rounded-2xl border border-[#DAAD86]/70 shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-200`}
            >
              <div className="p-3 space-y-3">
                {/* Logo & Thông tin tài khoản */}
                {sidebarCollapsed ? (
                  <div className="flex flex-col items-center py-2 border-b border-slate-100 gap-1.5">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#DAAD86] to-[#8D8741] text-white font-black text-base flex items-center justify-center shadow">
                      ET
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#8D8741]">
                      {session.profileCode}
                    </span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-col items-center pt-2 pb-1">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#DAAD86] to-[#8D8741] text-white font-black text-lg flex items-center justify-center shadow-md">
                        ET
                      </div>
                      <div className="text-sm font-black tracking-wide text-[#4a4620] mt-1.5 uppercase">
                        ENGTECH LEARNING
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FDF8E6] border border-[#DAAD86]/60 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase text-[#8D8741]">
                          {session.positionLabel}
                        </span>
                        <span className="text-[10px] font-mono bg-[#8D8741] text-white px-1.5 py-0.5 rounded font-bold">
                          {session.profileCode}
                        </span>
                      </div>
                      <div className="text-xs font-extrabold text-[#4a4620]">
                        {session.displayName}
                      </div>
                      <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1 border-t border-[#DAAD86]/40">
                        <span>Tài khoản: {session.user.tendangnhap}</span>
                        <span className="text-emerald-700 font-bold">
                          {session.vaitro === 'HOC_VIEN'
                            ? '● Đang học'
                            : session.vaitro === 'GIANG_VIEN'
                            ? '● Giảng dạy'
                            : session.vaitro === 'GIAO_VU'
                            ? '● Học vụ'
                            : '● Quản trị'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Danh sách Menu dọc */}
                <nav className="space-y-1">
                  {getRoleMenus(session).map((item) => {
                    const Icon = item.icon;
                    const isSelected = activeMenu === item.key;
                    return (
                      <button
                        key={item.key}
                        title={item.label}
                        onClick={() => {
                          setActiveMenu(item.key);
                          if (
                            item.key === 'STUDENT_CLASSROOM' ||
                            item.key === 'TEACHER_LESSONS'
                          ) {
                            setSidebarCollapsed(true);
                          }
                          reloadFromBackend();
                        }}
                        className={`w-full rounded-xl transition flex items-center ${
                          sidebarCollapsed
                            ? 'justify-center p-3 relative'
                            : 'text-left px-3 py-2.5 gap-3'
                        } ${
                          isSelected
                            ? 'bg-[#8D8741] text-white shadow-sm font-extrabold'
                            : 'text-slate-700 hover:bg-[#FBEEC1]/60 font-semibold'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {!sidebarCollapsed && (
                          <div className="flex-1 min-w-0 flex items-center justify-between gap-1">
                            <span className="text-xs truncate">
                              {item.label.replace(/^[0-9]+\.\s*/, '')}
                            </span>
                            {item.badge > 0 && (
                              <span
                                className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                                  isSelected
                                    ? 'bg-[#FBEEC1] text-[#4a4620]'
                                    : 'bg-rose-600 text-white'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                        )}
                        {sidebarCollapsed && item.badge > 0 && (
                          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-600" />
                        )}
                      </button>
                    );
                  })}

                  <button
                    onClick={handleLogout}
                    title="Đăng xuất"
                    className={`w-full rounded-xl transition flex items-center text-slate-600 hover:bg-rose-50 hover:text-rose-700 font-semibold ${
                      sidebarCollapsed
                        ? 'justify-center p-3'
                        : 'text-left px-3 py-2.5 gap-3'
                    }`}
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    {!sidebarCollapsed && <span className="text-xs">Đăng xuất</span>}
                  </button>
                </nav>
              </div>

              {/* Nút thu gọn / mở rộng Sidebar màu vàng cam ở đáy giống hệt CyberSoft */}
              <button
                type="button"
                onClick={() => setSidebarCollapsed((v) => !v)}
                title={sidebarCollapsed ? 'Mở rộng thanh menu' : 'Thu gọn thanh menu'}
                className="w-full py-3 bg-[#DAAD86] hover:bg-[#BC986A] text-[#4a4620] font-extrabold flex items-center justify-center transition"
              >
                {sidebarCollapsed ? (
                  <ChevronRight className="w-5 h-5" />
                ) : (
                  <ChevronLeft className="w-5 h-5" />
                )}
              </button>
            </aside>

            {/* WORKSPACE CONTENT */}
            <section className="flex-1 min-w-0 w-full">
              {activeMenu === 'GVU_TUVAN' && (
                <ConsultationPage
                  db={db}
                  updateDb={updateDb}
                  role={session.vaitro}
                  currentGiaoVuCode={session.giaoVuProfile?.manv_giaovu || 'NV01'}
                  onGoToEnrollStudent={(mahv) => {
                    setPendingGiaoVuEnrollMahv(mahv);
                    setActiveMenu('GVU_GHIDANH');
                  }}
                />
              )}
              {(activeMenu === 'GVU_DANHMUC' || activeMenu === 'ADMIN_CATALOG') && (
                <CatalogPage db={db} updateDb={updateDb} initialTab="BM02" />
              )}
              {activeMenu === 'GVU_PHONGCA' && (
                <CatalogPage db={db} updateDb={updateDb} initialTab="BM03" />
              )}
              {activeMenu === 'GVU_GIANGVIEN' && (
                <CatalogPage db={db} updateDb={updateDb} initialTab="BM04" />
              )}
              {activeMenu === 'ADMIN_USERS' && (
                <CatalogPage db={db} updateDb={updateDb} initialTab="USERS" />
              )}
              {activeMenu === 'GVU_MOLOP' && (
                <OpenClassPage db={db} updateDb={updateDb} />
              )}
              {activeMenu === 'GVU_GHIDANH' && (
                <EnrollmentPage
                  db={db}
                  updateDb={updateDb}
                  currentGiaoVuCode={session.giaoVuProfile?.manv_giaovu || 'NV01'}
                  initialStudentCode={pendingGiaoVuEnrollMahv}
                />
              )}
              {activeMenu === 'GVU_LMS' && (
                <LmsPage db={db} updateDb={updateDb} role={session.vaitro} />
              )}
              {(activeMenu === 'GVU_THONGKE' || activeMenu === 'ADMIN_REPORTS') && (
                <ReportsPage db={db} />
              )}

              {/* 06 Màn hình Cổng Giảng viên */}
              {activeMenu.startsWith('TEACHER_') && (
                <TeacherPortalPage
                  db={db}
                  updateDb={updateDb}
                  teacher={session.giangVienProfile || db.GIANGVIEN[0]}
                  activeSubMenu={activeMenu as TeacherMenuKey}
                  onNavigateSubMenu={(m) => setActiveMenu(m)}
                />
              )}

              {/* 06 Màn hình Cổng Học viên */}
              {activeMenu.startsWith('STUDENT_') && (
                <StudentPortalPage
                  db={db}
                  updateDb={updateDb}
                  student={session.hocVienProfile || db.HOCVIEN[0]}
                  activeSubMenu={activeMenu as StudentMenuKey}
                  onNavigateSubMenu={(m) => setActiveMenu(m)}
                  initialEnrollMalop={pendingEnrollMalop}
                  onClearInitialEnroll={() => setPendingEnrollMalop(null)}
                />
              )}

              {/* Quản trị 16 Bảng CSDL MySQL */}
              {activeMenu === 'ADMIN_DB16' && (
                <AdminDatabasePage db={db} onResetSeed={handleResetDemo} />
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
