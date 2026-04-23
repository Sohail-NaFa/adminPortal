import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { ROLES, ROLE_ACCESS, ROLE_COLORS, NAV_ITEMS } from "../config/roles";
import { CURRENT_USER } from "../config/data";
import Icon from "./Icon";

export default function Sidebar() {
  const { user, setRole, sidebarOpen, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const access = ROLE_ACCESS[user.role] || [];
  const rc = ROLE_COLORS[user.role];

  const visibleItems = NAV_ITEMS.filter((item) => access.includes(item.id));

  const handleRoleChange = (e) => {
    const newRole = e.target.value;
    setRole(newRole);
    const newAccess = ROLE_ACCESS[newRole] || [];
    const first = NAV_ITEMS.find((n) => newAccess.includes(n.id));
    navigate(first?.path ?? "/dashboard");
  };

  return (
    <aside className={`sidebar${sidebarOpen ? " open" : ""}`}>
      <div className="sidebar-logo">
        <div className="logo-mark">N</div>
        <div>
          <div className="logo-text">NEKI</div>
          <div className="logo-sub">Admin Portal</div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
        <div className="sidebar-section">Navigation</div>
        {visibleItems.map((item) => {
          const isActive =
            location.pathname === item.path ||
            location.pathname.startsWith(item.path + "/");
          return (
            <div
              key={item.id}
              className={`nav-item${isActive ? " active" : ""}`}
              onClick={() => navigate(item.path)}
            >
              <Icon name={item.icon} size={16} />
              {item.label}
            </div>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <div className="role-switcher">
          <label>Switch Role (Demo)</label>
          <select className="role-select" value={user.role} onChange={handleRoleChange}>
            {Object.values(ROLES).map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="user-card">
          <div
            className="user-avatar"
            style={{ background: `linear-gradient(135deg,${rc.from},${rc.to})` }}
          >
            {CURRENT_USER.avatar}
          </div>
          <div>
            <div className="user-name">{CURRENT_USER.name}</div>
            <div className="user-role-tag">{user.role}</div>
          </div>
          <button className="logout-btn" title="Logout" onClick={() => { logout(); navigate("/login"); }}>
            <Icon name="logout" size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
