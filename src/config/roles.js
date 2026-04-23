export const ROLES = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  FINANCE: "Finance",
  SALES: "Sales",
};

export const ROLE_ACCESS = {
  [ROLES.SUPER_ADMIN]: ["dashboard", "users", "sales", "transactions", "help", "support"],
  [ROLES.ADMIN]:       ["dashboard", "users", "help", "support"],
  [ROLES.FINANCE]:     ["transactions"],
  [ROLES.SALES]:       ["sales", "help"],
};

export const ROLE_COLORS = {
  [ROLES.SUPER_ADMIN]: { from: "#a78bfa", to: "#ec4899", label: "#f0abfc" },
  [ROLES.ADMIN]: { from: "#38bdf8", to: "#818cf8", label: "#93c5fd" },
  [ROLES.FINANCE]: { from: "#34d399", to: "#06b6d4", label: "#6ee7b7" },
  [ROLES.SALES]: { from: "#fb923c", to: "#f43f5e", label: "#fca5a5" },
};

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard", path: "/dashboard" },
  { id: "users",     label: "User List",    icon: "users",        path: "/users" },
  { id: "sales",     label: "Sales",        icon: "sales",        path: "/sales" },
  { id: "transactions", label: "Transactions", icon: "transactions", path: "/transactions" },
  { id: "help",      label: "Help",         icon: "help",         path: "/help" },
  { id: "support",   label: "Support",      icon: "support",      path: "/support" },
];
