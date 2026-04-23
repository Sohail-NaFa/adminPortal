import { ROLES } from "./roles";

export const DEMO_CREDENTIALS = [
  { email: "aria@nexus.io",   password: "super123",   role: ROLES.SUPER_ADMIN, name: "Aria Nakamura",  avatar: "AN" },
  { email: "dev@nexus.io",    password: "admin123",   role: ROLES.ADMIN,       name: "Dev Patel",      avatar: "DP" },
  { email: "sophie@nexus.io", password: "finance123", role: ROLES.FINANCE,     name: "Sophie Laurent", avatar: "SL" },
  { email: "omar@nexus.io",   password: "sales123",   role: ROLES.SALES,       name: "Omar Hassan",    avatar: "OH" },
];

export const CURRENT_USER = { name: "Aria Nakamura", avatar: "AN", email: "aria@nexus.io" };

export const MOCK_USERS = [
  { id: 1, name: "Aria Nakamura",  email: "aria@nexus.io",   role: ROLES.SUPER_ADMIN, status: "Active",   joined: "Jan 12, 2024", avatar: "AN" },
  { id: 2, name: "Dev Patel",      email: "dev@nexus.io",    role: ROLES.ADMIN,       status: "Active",   joined: "Feb 3, 2024",  avatar: "DP" },
  { id: 3, name: "Sophie Laurent", email: "sophie@nexus.io", role: ROLES.FINANCE,     status: "Active",   joined: "Mar 7, 2024",  avatar: "SL" },
  { id: 4, name: "Marcus Webb",    email: "marcus@nexus.io", role: ROLES.SALES,       status: "Inactive", joined: "Apr 14, 2024", avatar: "MW" },
  { id: 5, name: "Yuki Tanaka",    email: "yuki@nexus.io",   role: ROLES.ADMIN,       status: "Active",   joined: "May 22, 2024", avatar: "YT" },
  { id: 6, name: "Elena Rossi",    email: "elena@nexus.io",  role: ROLES.FINANCE,     status: "Active",   joined: "Jun 1, 2024",  avatar: "ER" },
  { id: 7, name: "Omar Hassan",    email: "omar@nexus.io",   role: ROLES.SALES,       status: "Active",   joined: "Jul 9, 2024",  avatar: "OH" },
];

export const MOCK_TRANSACTIONS = [
  { id: "TXN-001", user: "Aria Nakamura",  amount: 12450.0, type: "Credit", status: "Completed", date: "Apr 18, 2025", method: "Wire" },
  { id: "TXN-002", user: "Dev Patel",      amount: 3200.5,  type: "Debit",  status: "Pending",   date: "Apr 19, 2025", method: "Card" },
  { id: "TXN-003", user: "Sophie Laurent", amount: 8900.0,  type: "Credit", status: "Completed", date: "Apr 20, 2025", method: "ACH"  },
  { id: "TXN-004", user: "Marcus Webb",    amount: 560.75,  type: "Debit",  status: "Failed",    date: "Apr 20, 2025", method: "Card" },
  { id: "TXN-005", user: "Yuki Tanaka",    amount: 21000.0, type: "Credit", status: "Completed", date: "Apr 21, 2025", method: "Wire" },
  { id: "TXN-006", user: "Elena Rossi",    amount: 1450.0,  type: "Debit",  status: "Completed", date: "Apr 22, 2025", method: "ACH"  },
];

export const MOCK_SALES = [
  { id: "SALE-001", product: "Nexus Pro Plan",    rep: "Marcus Webb", revenue: 4800,  deals: 12, region: "APAC", trend: "+18%" },
  { id: "SALE-002", product: "Enterprise Suite",  rep: "Omar Hassan", revenue: 32000, deals: 4,  region: "EMEA", trend: "+42%" },
  { id: "SALE-003", product: "Starter Pack",      rep: "Marcus Webb", revenue: 1200,  deals: 40, region: "AMER", trend: "+7%"  },
  { id: "SALE-004", product: "Analytics Add-on",  rep: "Omar Hassan", revenue: 9600,  deals: 16, region: "APAC", trend: "+29%" },
];

export const HELP_ARTICLES = [
  { id: 1, title: "Getting Started with Nexus Admin",        category: "Onboarding",     views: 1240, helpful: 98 },
  { id: 2, title: "Managing User Roles & Permissions",       category: "Access Control", views: 876,  helpful: 95 },
  { id: 3, title: "Understanding Transaction Reports",       category: "Finance",        views: 654,  helpful: 91 },
  { id: 4, title: "Sales Pipeline Configuration",           category: "Sales",          views: 430,  helpful: 88 },
];

export const SUPPORT_TICKETS = [
  { id: "TKT-201", subject: "Cannot access transaction module", user: "Dev Patel",   priority: "High",   status: "Open",        created: "Apr 21, 2025" },
  { id: "TKT-202", subject: "Export CSV not working",           user: "Elena Rossi", priority: "Medium", status: "In Progress", created: "Apr 20, 2025" },
  { id: "TKT-203", subject: "Dashboard widgets missing",        user: "Yuki Tanaka", priority: "Low",    status: "Resolved",    created: "Apr 19, 2025" },
  { id: "TKT-204", subject: "2FA setup issue",                  user: "Omar Hassan", priority: "High",   status: "Open",        created: "Apr 22, 2025" },
];
