import { SUPPORT_TICKETS } from "../config/data";

export default function Support() {
  const openCount = SUPPORT_TICKETS.filter((t) => t.status === "Open").length;

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Support <span className="gradient-text">Tickets</span></div>
          <div className="page-sub">{openCount} open tickets</div>
        </div>
        <button className="btn btn-primary">New Ticket</button>
      </div>

      <div className="glass-card">
        <table>
          <thead>
            <tr><th>Ticket ID</th><th>Subject</th><th>User</th><th>Priority</th><th>Status</th><th>Created</th></tr>
          </thead>
          <tbody>
            {SUPPORT_TICKETS.map((t) => (
              <tr key={t.id}>
                <td style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted)" }}>{t.id}</td>
                <td style={{ fontWeight: 500 }}>{t.subject}</td>
                <td style={{ color: "var(--muted)" }}>{t.user}</td>
                <td>
                  <span className={`badge badge-${t.priority.toLowerCase()}`}>{t.priority}</span>
                </td>
                <td>
                  <span className={`badge badge-${t.status === "In Progress" ? "progress" : t.status.toLowerCase()}`}>
                    {t.status}
                  </span>
                </td>
                <td style={{ color: "var(--muted)", fontSize: 12 }}>{t.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
