import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Icon from "./Icon";
import { useAuthStore } from "../store/authStore";
import { NAV_ITEMS, ROLE_COLORS } from "../config/roles";
import { CURRENT_USER } from "../config/data";


export default function Layout() {
  const { user, sidebarOpen, setSidebarOpen, theme, toggleTheme } = useAuthStore();
  const location = useLocation();
  const rc = ROLE_COLORS[user.role];

  const currentNav = NAV_ITEMS.find(
    (n) => location.pathname === n.path || location.pathname.startsWith(n.path + "/")
  );
  const pageTitle = currentNav?.label || "Dashboard";

  return (
    <div className="portal">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <Sidebar />

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 40, background: "rgba(0,0,0,0.5)" }}
        />
      )}

      <div className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setSidebarOpen((o) => !o)}>
            <Icon name="menu" size={20} />
          </button>
          <div className="topbar-title">{pageTitle}</div>
          <div className="search-box">
            <Icon name="search" size={14} />
            <span>Search…</span>
          </div>
          <button
            className="notif-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{ cursor: 'pointer', border: 'none', background: 'none' }}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
          </button>
          <div className="notif-btn">
            <Icon name="bell" size={16} />
            <div className="notif-dot" />
          </div>
          <div
            className="user-avatar"
            style={{
              width: 34, height: 34, borderRadius: 9,
              background: `linear-gradient(135deg,${rc.from},${rc.to})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Syne", fontWeight: 700, fontSize: 11, color: "white",
            }}
          >
            {CURRENT_USER.avatar}
          </div>
        </header>

        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
