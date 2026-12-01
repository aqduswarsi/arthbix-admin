import { useState } from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  ArrowUpCircle,
  Image,
  ShieldCheck,
  Wallet,
  TrendingUp,
  Link as LinkIcon,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FolderPlus,
  FilePlus,
  Video,
  History,
  KeyRound,
  LogOut,
  Menu,
  Search,
  Bell,
} from "lucide-react";

const menuItems = [
  { name: "Home", path: "/admin-portal", icon: LayoutDashboard, end: true },
  { name: "My Genealogy", path: "/admin-portal/genealogy", icon: Users },
  { name: "Add Member", path: "/admin-portal/members/add", icon: UserPlus },
  {
    name: "Upgrade Member",
    path: "/admin-portal/members/upgrade",
    icon: ArrowUpCircle,
  },
  { name: "Add Slider", path: "/admin-portal/sliders", icon: Image },
  { name: "KYC Record", path: "/admin-portal/kyc", icon: ShieldCheck },
  { name: "Payout", path: "/admin-portal/payouts", icon: Wallet },
  {
    name: "Level Income",
    path: "/admin-portal/level-income",
    icon: TrendingUp,
  },
  {
    name: "Referral Link",
    path: "/admin-portal/referral-links",
    icon: LinkIcon,
  },
];

const courseSubItems = [
  {
    name: "Add Category",
    path: "/admin-portal/courses/category",
    icon: FolderPlus,
  },
  {
    name: "Add Courses",
    path: "/admin-portal/courses/add",
    icon: FilePlus,
  },
  {
    name: "Add Lecture",
    path: "/admin-portal/courses/lecture",
    icon: Video,
  },
  {
    name: "Add Courses Purchase History",
    path: "/admin-portal/courses/history",
    icon: History,
  },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCoursesOpen, setIsCoursesOpen] = useState(() =>
    location.pathname.startsWith("/admin-portal/courses"),
  );
  const isCoursesActive = location.pathname.startsWith("/admin-portal/courses");

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin-portal/login");
  };

  return (
    <div className="flex h-screen bg-page font-sans overflow-hidden">
      {/* SIDEBAR - FIXED */}
      <aside className="w-64 bg-white border-r border-line flex flex-col shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-line shrink-0">
          <span className="text-xl font-bold text-brand-600 tracking-tight">
            ARTHVIX <span className="text-ink">.</span> Admin
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-body hover:bg-page hover:text-ink"
                }`
              }
            >
              <item.icon size={18} className="shrink-0" />
              {item.name}
            </NavLink>
          ))}
          <div>
            <button
              type="button"
              aria-expanded={isCoursesOpen}
              aria-controls="courses-submenu"
              onClick={() => setIsCoursesOpen((open) => !open)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isCoursesActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-body hover:bg-page hover:text-ink"
              }`}
            >
              <span className="flex items-center gap-3">
                <BookOpen size={18} className="shrink-0" />
                Courses
              </span>
              {isCoursesOpen ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
            {isCoursesOpen && (
              <div
                id="courses-submenu"
                className="mt-1 ml-4 pl-3 border-l border-line space-y-1"
              >
                {courseSubItems.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        isActive
                          ? "bg-brand-50 text-brand-700 font-medium"
                          : "text-body hover:bg-page hover:text-ink"
                      }`
                    }
                  >
                    <item.icon size={16} className="shrink-0" />
                    {item.name}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
          <NavLink
            to="/admin-portal/change-password"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-body hover:bg-page hover:text-ink"
              }`
            }
          >
            <KeyRound size={18} className="shrink-0" />
            Change Password
          </NavLink>
        </nav>

        <div className="p-4 border-t border-line shrink-0">
          <button
            onClick={handleLogout} // Updated onClick
            className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* TOPBAR */}
        <header className="h-16 bg-white border-b border-line flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button className="text-body md:hidden">
              <Menu size={20} />
            </button>
            <div className="relative hidden md:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-body"
                size={16}
              />
              <input
                type="text"
                placeholder="Search anything..."
                className="pl-9 pr-4 py-2 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500 w-72 transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <button className="relative text-body hover:text-ink transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-line pl-5">
              <div className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center font-semibold text-sm">
                AD
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-ink leading-none">
                  Admin User
                </p>
                <p className="text-xs text-body mt-1">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
