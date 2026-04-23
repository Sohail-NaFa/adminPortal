import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Sales from "./pages/Sales";
import Transactions from "./pages/Transactions";
import Help from "./pages/Help";
import Support from "./pages/Support";
import Unauthorized from "./pages/Unauthorized";
import Login from "./pages/Login";
import { ROLES, ROLE_ACCESS, NAV_ITEMS } from "./config/roles";
import { useAuthStore } from "./store/authStore";

function ThemeApplier() {
  const { theme } = useAuthStore();
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  return null;
}

function AuthGuard() {
  const { isLoggedIn } = useAuthStore();
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

function FirstPage() {
  const { user } = useAuthStore();
  const access = ROLE_ACCESS[user.role] || [];
  const first = NAV_ITEMS.find((n) => access.includes(n.id));
  return <Navigate to={first?.path ?? "/unauthorized"} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeApplier />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<AuthGuard />}>
        <Route path="/" element={<Layout />}>
          <Route index element={<FirstPage />} />
          <Route path="dashboard" element={
            <ProtectedRoute allowed={[ROLES.SUPER_ADMIN, ROLES.ADMIN]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="users" element={
            <ProtectedRoute allowed={[ROLES.SUPER_ADMIN, ROLES.ADMIN]}>
              <Users />
            </ProtectedRoute>
          } />
          <Route path="sales" element={
            <ProtectedRoute allowed={[ROLES.SUPER_ADMIN, ROLES.SALES]}>
              <Sales />
            </ProtectedRoute>
          } />
          <Route path="transactions" element={
            <ProtectedRoute allowed={[ROLES.SUPER_ADMIN, ROLES.FINANCE]}>
              <Transactions />
            </ProtectedRoute>
          } />
          <Route path="help" element={
            <ProtectedRoute allowed={[ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.SALES]}>
              <Help />
            </ProtectedRoute>
          } />
          <Route path="support" element={
            <ProtectedRoute allowed={[ROLES.SUPER_ADMIN, ROLES.ADMIN]}>
              <Support />
            </ProtectedRoute>
          } />
          <Route path="unauthorized" element={<Unauthorized />} />
        </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
