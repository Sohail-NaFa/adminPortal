import { useNavigate } from "react-router-dom";

export default function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="access-denied">
      <div className="access-icon">🔒</div>
      <div className="access-title">Access Restricted</div>
      <div className="access-desc">
        Your current role does not have permission to view this page.
        Contact your Super Admin to request access.
      </div>
      <button className="btn btn-ghost" style={{ marginTop: 8 }} onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}
