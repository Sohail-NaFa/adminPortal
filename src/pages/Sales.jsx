import Icon from "../components/Icon";
import { MOCK_SALES } from "../config/data";

export default function Sales() {
  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Sales <span className="gradient-text">Pipeline</span></div>
          <div className="page-sub">Active deals and revenue tracking</div>
        </div>
        <button className="btn btn-primary">
          <Icon name="sales" size={14} /> New Deal
        </button>
      </div>

      <div className="stat-grid" style={{ marginBottom: 24 }}>
        {[
          { l: "Total Revenue", v: "$47.6K", g: ["#fb923c", "#f43f5e"] },
          { l: "Active Deals",  v: "72",     g: ["#a78bfa", "#ec4899"] },
          { l: "Avg Deal Size", v: "$661",   g: ["#38bdf8", "#818cf8"] },
          { l: "Win Rate",      v: "68%",    g: ["#4ade80", "#16a34a"] },
        ].map((s) => (
          <div className="glass-card stat-card" key={s.l} style={{ "--glow-color": `${s.g[0]}55` }}>
            <div className="stat-label">{s.l}</div>
            <div className="stat-value" style={{
              fontSize: 24,
              background: `linear-gradient(135deg,${s.g[0]},${s.g[1]})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              {s.v}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card">
        <div className="table-header">
          <div className="table-title">Active Sales</div>
        </div>
        <table>
          <thead>
            <tr><th>ID</th><th>Product</th><th>Sales Rep</th><th>Revenue</th><th>Deals</th><th>Region</th><th>Trend</th></tr>
          </thead>
          <tbody>
            {MOCK_SALES.map((s) => (
              <tr key={s.id}>
                <td style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted)" }}>{s.id}</td>
                <td style={{ fontWeight: 500 }}>{s.product}</td>
                <td style={{ color: "var(--muted)" }}>{s.rep}</td>
                <td style={{ fontWeight: 600 }}>${s.revenue.toLocaleString()}</td>
                <td>{s.deals}</td>
                <td><span className="badge badge-pending">{s.region}</span></td>
                <td className="trend-up">{s.trend}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
