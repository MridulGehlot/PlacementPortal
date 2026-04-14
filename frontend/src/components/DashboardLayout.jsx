import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { useState } from "react";

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isAdmin = user?.role === "ADMIN";
  
  const navItems = isAdmin
    ? [
        { to: "/admin", label: "Admin Dashboard", icon: "admin_panel_settings" },
      ]
    : [
        { to: "/dashboard", label: "Dashboard", icon: "space_dashboard" },
        { to: "/dashboard/quiz", label: "Quiz Section", icon: "quiz" },
        { to: "/dashboard/interview", label: "Interview Section", icon: "videocam" },
      ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-white text-slate-900 antialiased overflow-hidden min-h-screen">
      {/* Main Container */}
      <main className="flex h-screen">
        {/* Left Sidebar - Always Visible on Desktop */}
        <aside className={`fixed md:relative left-0 top-0 h-full z-50 flex flex-col bg-slate-50 border-r border-slate-200 transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-0 md:w-20"
        }`}>
          
          {/* Sidebar Header */}
          <div className={`flex items-center justify-between p-6 border-b border-slate-200 transition-all duration-300 ${!sidebarOpen && "md:flex-col md:p-4"}`}>
            {sidebarOpen && (
              <span className="text-2xl font-black text-slate-900">PrepPortal</span>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden md:flex p-2 hover:bg-slate-200 rounded-lg transition-colors text-slate-600"
              title={sidebarOpen ? "Collapse" : "Expand"}
            >
              <span className="material-symbols-outlined">{sidebarOpen ? "menu_open" : "menu"}</span>
            </button>
          </div>

          {/* User Profile Card */}
          {sidebarOpen && (
            <div className="px-4 py-5">
              <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="w-12 h-12 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {user?.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-slate-900 truncate text-sm">{user?.email || 'User'}</span>
                  <span className="text-xs text-slate-600 font-medium">{user?.role || 'USER'}</span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Menu */}
          <nav className={`flex-1 overflow-y-auto transition-all duration-300 ${sidebarOpen ? "px-4 py-4 space-y-2" : "md:px-2 md:py-4 md:space-y-2"}`}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/dashboard"}
                onClick={() => {
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
                className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                }`}
              >
                <span className="material-symbols-outlined text-xl flex-shrink-0">{item.icon}</span>
                {sidebarOpen && <span>{item.label}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Logout Button */}
          <div className={`border-t border-slate-200 transition-all duration-300 ${sidebarOpen ? "px-4 py-4" : "md:px-2 md:py-4"}`}>
            <button
              onClick={handleLogout}
              className={`w-full flex items-center gap-3 text-red-600 hover:bg-red-50 px-4 py-3 rounded-xl transition-all duration-200 font-semibold ${!sidebarOpen && "md:justify-center"}`}
              title="Logout"
            >
              <span className="material-symbols-outlined text-xl">logout</span>
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </aside>

        {/* Close Sidebar Overlay on Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 md:hidden z-40 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Content Area */}
        <section className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </section>
      </main>
    </div>
  );
}
