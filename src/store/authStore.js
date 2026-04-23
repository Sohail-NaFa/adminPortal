import { create } from "zustand";
import { ROLES } from "../config/roles";

export const useAuthStore = create((set) => ({
  user: {
    name: "Aria Nakamura",
    avatar: "AN",
    email: "aria@nexus.io",
    role: ROLES.SUPER_ADMIN,
  },
  isLoggedIn: false,
  sidebarOpen: false,
  theme: 'dark',
  setRole: (role) => set((state) => ({ user: { ...state.user, role } })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  login: (userData) => set((s) => ({ isLoggedIn: true, user: { ...s.user, ...userData } })),
  logout: () => set({ isLoggedIn: false }),
  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
}));
