"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  List,
  PieChart,
  Target,
  BarChart3,
  Settings,
  X,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Tableau de bord", href: "/dashboard" },
  { icon: List, label: "Transactions", href: "/transactions" },
  { icon: Target, label: "Budget", href: "/budget" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: PieChart, label: "Épargne", href: "/savings" },
  { icon: Settings, label: "Paramètres", href: "/settings" },
];

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function Sidebar({ open, setOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay pour mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed md:static inset-y-0 left-0 z-50 w-64 bg-card-bg border-r border-card-border transition-transform duration-300 transform md:transform-none",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-card-border">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Wallet className="w-5 h-5 text-primary" />
                </div>
                <span>Budget Control</span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="md:hidden cursor-pointer p-1 hover:bg-hover-bg rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors cursor-pointer",
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-hover-bg hover:text-foreground"
                  )}
                  onClick={() => setOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-card-border">
            <p className="text-xs text-muted-foreground text-center">
              Budget Control v1.0
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
