import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { ROLE_ACCESS, NAV_ITEMS } from "../config/roles";

export default function ProtectedRoute({ allowed, children }) {
  const { user } = useAuthStore();
  if (allowed.includes(user.role)) return children;
  const access = ROLE_ACCESS[user.role] || [];
  const first = NAV_ITEMS.find((n) => access.includes(n.id));
  return <Navigate to={first?.path ?? "/unauthorized"} replace />;
}
