import { useState } from "react";
import Icon from "../components/Icon";
import { useAuthStore } from "../store/authStore";
import { ROLES, ROLE_COLORS } from "../config/roles";
import { MOCK_USERS } from "../config/data";

function EditUserModal({ user, onSave, onClose }) {
  const [form, setForm] = useState({ ...user });
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}><Icon name="close" size={16} /></button>
        <div className="modal-title">Edit User</div>
        <div className="modal-sub">Update details for <strong>{user.name}</strong></div>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">First Name</label>
            <input
              className="form-input"
              value={form.name.split(" ")[0]}
              onChange={(e) => update("name", e.target.value + " " + form.name.split(" ").slice(1).join(" "))}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Last Name</label>
            <input
              className="form-input"
              value={form.name.split(" ").slice(1).join(" ")}
              onChange={(e) => update("name", form.name.split(" ")[0] + " " + e.target.value)}
            />
          </div>
          <div className="form-group full">
            <label className="form-label">Email</label>
            <input className="form-input" value={form.email} onChange={(e) => update("email", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Role</label>
            <select className="form-input form-select" value={form.role} onChange={(e) => update("role", e.target.value)}>
              {Object.values(ROLES).map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-input form-select" value={form.status} onChange={(e) => update("status", e.target.value)}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { onSave(form); onClose(); }}>
            <Icon name="save" size={14} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Users() {
  const { user: currentUser } = useAuthStore();
  const [users, setUsers] = useState(MOCK_USERS);
  const [editing, setEditing] = useState(null);
  const canEdit = currentUser.role === ROLES.SUPER_ADMIN;

  const handleSave = (updated) => {
    setUsers((u) => u.map((x) => (x.id === updated.id ? updated : x)));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">User <span className="gradient-text">Management</span></div>
          <div className="page-sub">{users.length} registered users</div>
        </div>
        {canEdit && (
          <button className="btn btn-primary">
            <Icon name="users" size={14} /> Add User
          </button>
        )}
      </div>

      <div className="glass-card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User</th><th>Role</th><th>Status</th><th>Joined</th>
                {canEdit && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const rc = ROLE_COLORS[u.role];
                return (
                  <tr key={u.id}>
                    <td>
                      <div className="avatar-cell">
                        <div className="table-avatar" style={{ background: `linear-gradient(135deg,${rc.from},${rc.to})` }}>
                          {u.avatar}
                        </div>
                        <div>
                          <div style={{ fontWeight: 500 }}>{u.name}</div>
                          <div style={{ fontSize: 11, color: "var(--muted)" }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge" style={{
                        background: `linear-gradient(135deg,${rc.from}22,${rc.to}11)`,
                        color: rc.label, borderColor: `${rc.from}44`,
                      }}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-${u.status.toLowerCase()}`}>{u.status}</span>
                    </td>
                    <td style={{ color: "var(--muted)", fontSize: 13 }}>{u.joined}</td>
                    {canEdit && (
                      <td>
                        <button className="btn btn-ghost" style={{ padding: "6px 12px" }} onClick={() => setEditing(u)}>
                          <Icon name="edit" size={13} /> Edit
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <EditUserModal user={editing} onSave={handleSave} onClose={() => setEditing(null)} />
      )}
    </div>
  );
}
