"use client";

import { create } from "zustand";

interface AppStore {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  toggleTheme: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  showTransactionModal: boolean;
  setShowTransactionModal: (show: boolean) => void;
  showBudgetModal: boolean;
  setShowBudgetModal: (show: boolean) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  theme: typeof window !== "undefined" ? (localStorage.getItem("theme") as "light" | "dark") || "dark" : "dark",
  setTheme: (theme) => {
    set({ theme });
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", theme);
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  },
  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === "light" ? "dark" : "light";
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", newTheme);
        if (newTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
      return { theme: newTheme };
    }),
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  showTransactionModal: false,
  setShowTransactionModal: (show) => set({ showTransactionModal: show }),
  showBudgetModal: false,
  setShowBudgetModal: (show) => set({ showBudgetModal: show }),
  loading: false,
  setLoading: (loading) => set({ loading }),
}));
