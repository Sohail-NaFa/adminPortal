import { MOCK_TRANSACTIONS } from "../config/data";

export default function Transactions() {
  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Transaction <span className="gradient-text">Details</span></div>
          <div className="page-sub">All financial activity — read only access</div>
        </div>
        <button className="btn btn-ghost">Export CSV</button>
      </div>

      <div className="stat-grid" style={{ marginBottom: 24 }}>
        {[
          { l: "Total Volume", v: "$47,561", g: ["#38bdf8", "#818cf8"] },
          { l: "Completed",    v: "4",       g: ["#4ade80", "#16a34a"] },
          { l: "Pending",      v: "1",       g: ["#fbbf24", "#d97706"] },
          { l: "Failed",       v: "1",       g: ["#f87171", "#dc2626"] },
        ].map((s) => (
          <div className="glass-card stat-card" key={s.l} style={{ "--glow-color": `${s.g[0]}55` }}>
            <div className="stat-label">{s.l}</div>
            <div className="stat-value" style={{ fontSize: 24 }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div className="glass-card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>ID</th><th>User</th><th>Amount</th><th>Type</th><th>Method</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {MOCK_TRANSACTIONS.map((t) => (
                <tr key={t.id}>
                  <td style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted)" }}>{t.id}</td>
                  <td>{t.user}</td>
                  <td style={{ fontWeight: 600, color: t.type === "Credit" ? "#4ade80" : "#f87171" }}>
                    {t.type === "Credit" ? "+" : "-"}${t.amount.toLocaleString()}
                  </td>
                  <td>
                    <span className={`badge badge-${t.type === "Credit" ? "completed" : "failed"}`}>{t.type}</span>
                  </td>
                  <td style={{ color: "var(--muted)" }}>{t.method}</td>
                  <td>
                    <span className={`badge badge-${t.status.toLowerCase()}`}>{t.status}</span>
                  </td>
                  <td style={{ color: "var(--muted)", fontSize: 12 }}>{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
