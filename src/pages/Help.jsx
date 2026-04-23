import Icon from "../components/Icon";
import { HELP_ARTICLES } from "../config/data";

export default function Help() {
  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Help <span className="gradient-text">Center</span></div>
          <div className="page-sub">Documentation, guides, and FAQs</div>
        </div>
      </div>

      <div className="glass-card" style={{
        padding: "20px 24px", marginBottom: 24,
        display: "flex", alignItems: "center", gap: 12,
        background: "linear-gradient(135deg,rgba(167,139,250,0.1),rgba(236,72,153,0.05))",
      }}>
        <Icon name="search" size={18} />
        <input
          className="form-input"
          style={{ flex: 1, border: "none", background: "transparent", padding: 0 }}
          placeholder="Search documentation..."
        />
      </div>

      <div className="help-grid">
        {HELP_ARTICLES.map((a) => (
          <div className="glass-card help-card" key={a.id}>
            <div className="help-cat">{a.category}</div>
            <div className="help-title">{a.title}</div>
            <div className="help-meta">
              <span>👁 {a.views} views</span>
              <span>👍 {a.helpful}% helpful</span>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ padding: 24 }}>
        <div className="chart-title" style={{ marginBottom: 16 }}>Popular Topics</div>
        {["Permissions & Roles", "Billing & Payments", "API Integration", "Account Settings", "Data Export"].map((t, i) => (
          <div key={t} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "12px 0",
            borderBottom: i < 4 ? "1px solid var(--border)" : "none",
          }}>
            <div style={{
              width: 24, height: 24, borderRadius: 6,
              background: "linear-gradient(135deg,#a78bfa,#ec4899)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10, fontWeight: 700,
            }}>
              {i + 1}
            </div>
            <span style={{ flex: 1 }}>{t}</span>
            <Icon name="chevron" size={14} />
          </div>
        ))}
      </div>
    </div>
  );
}
