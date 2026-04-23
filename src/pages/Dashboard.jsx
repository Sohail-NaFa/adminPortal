const MiniBarChart = () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const vals = [40, 65, 45, 80, 55, 90, 72];
  const max = Math.max(...vals);
  return (
    <div className="bar-chart">
      {months.map((m, i) => (
        <div className="bar-wrap" key={m}>
          <div
            className="bar"
            style={{
              height: `${(vals[i] / max) * 100}%`,
              background:
                i === vals.indexOf(max)
                  ? "linear-gradient(to top, #a78bfa, #ec4899)"
                  : "rgba(167,139,250,0.3)",
            }}
          />
          <div className="bar-label">{m}</div>
        </div>
      ))}
    </div>
  );
};

const SimpleDonut = () => (
  <div className="donut-wrap">
    <svg width="110" height="110" viewBox="0 0 110 110">
      <circle cx="55" cy="55" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="18" />
      <circle cx="55" cy="55" r="40" fill="none" stroke="url(#g1)" strokeWidth="18"
        strokeDasharray="100 151" strokeDashoffset="25" strokeLinecap="round" />
      <circle cx="55" cy="55" r="40" fill="none" stroke="url(#g2)" strokeWidth="18"
        strokeDasharray="60 191" strokeDashoffset="-75" strokeLinecap="round" />
      <circle cx="55" cy="55" r="40" fill="none" stroke="url(#g3)" strokeWidth="18"
        strokeDasharray="40 211" strokeDashoffset="-135" strokeLinecap="round" />
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a78bfa" /><stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ec4899" /><stop offset="100%" stopColor="#be123c" />
        </linearGradient>
        <linearGradient id="g3" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38bdf8" /><stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <text x="55" y="58" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontFamily="Syne" fontWeight="700">73%</text>
    </svg>
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {[["#a78bfa", "Users", 40], ["#ec4899", "Revenue", 25], ["#38bdf8", "Deals", 15]].map(([c, l, v]) => (
        <div className="legend-item" key={l}>
          <div className="legend-dot" style={{ background: c }} />
          <span>{l}</span>
          <span style={{ marginLeft: "auto", color: "#e2e8f0", fontWeight: 500 }}>{v}%</span>
        </div>
      ))}
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Overview <span className="gradient-text">Dashboard</span></div>
          <div className="page-sub">Welcome back — here's what's happening today.</div>
        </div>
      </div>

      <div className="stat-grid">
        {[
          { label: "Total Users",    value: "7,482",  change: "+12.4%",  icon: "users",        glow: "rgba(167,139,250,0.35)", grad: ["#a78bfa", "#7c3aed"] },
          { label: "Organization",   value: "142",    change: "+8.3%",   icon: "sales",        glow: "rgba(236,72,153,0.35)",  grad: ["#ec4899", "#be123c"] },
          { label: "Partners",       value: "38",     change: "+15.6%",  icon: "transactions", glow: "rgba(56,189,248,0.35)",  grad: ["#38bdf8", "#0369a1"] },
        ].map((s) => (
          <div className="glass-card stat-card" key={s.label} style={{ "--glow-color": s.glow }}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-change${s.pos === false ? " neg" : ""}`}>{s.change}</div>
            <div style={{
              position: "absolute", top: 16, right: 16, width: 44, height: 44, borderRadius: 12,
              background: `linear-gradient(135deg,${s.grad[0]},${s.grad[1]})`, opacity: 0.15,
            }} />
            <div style={{ position: "absolute", top: 20, right: 20, color: s.grad[0] }}>
              {/* inline icon via SVG paths based on name */}
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="glass-card chart-placeholder">
          <div className="chart-title">Revenue Trend</div>
          <div className="chart-sub">Monthly overview — 2025</div>
          <MiniBarChart />
        </div>
        <div className="glass-card chart-placeholder">
          <div className="chart-title">Distribution</div>
          <div className="chart-sub">By category</div>
          <SimpleDonut />
        </div>
      </div>

      <div className="glass-card">
        <div className="table-header">
          <div className="table-title">Recent Activity</div>
          <span className="badge badge-active">Live</span>
        </div>
        <table>
          <thead>
            <tr><th>User</th><th>Action</th><th>Module</th><th>Time</th></tr>
          </thead>
          <tbody>
            {[
              { u: "Aria Nakamura", av: "AN", a: "Edited user role",        m: "Users",   t: "2m ago",  g: ["#a78bfa", "#7c3aed"] },
              { u: "Elena Rossi",   av: "ER", a: "Exported transactions",   m: "Finance", t: "14m ago", g: ["#34d399", "#06b6d4"] },
              { u: "Omar Hassan",   av: "OH", a: "Closed deal #42",         m: "Sales",   t: "31m ago", g: ["#fb923c", "#f43f5e"] },
              { u: "Dev Patel",     av: "DP", a: "Created support ticket",  m: "Support", t: "1h ago",  g: ["#38bdf8", "#818cf8"] },
            ].map((r) => (
              <tr key={r.u}>
                <td>
                  <div className="avatar-cell">
                    <div className="table-avatar" style={{ background: `linear-gradient(135deg,${r.g[0]},${r.g[1]})` }}>{r.av}</div>
                    {r.u}
                  </div>
                </td>
                <td style={{ color: "var(--muted)" }}>{r.a}</td>
                <td><span className="badge badge-pending">{r.m}</span></td>
                <td style={{ color: "var(--muted)", fontSize: 12 }}>{r.t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
