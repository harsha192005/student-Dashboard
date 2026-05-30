"use client";

import { LayoutGroup, motion } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Home,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const spring = { type: "spring" as const, stiffness: 300, damping: 20 };

const NAV_ITEMS = [
  { id: "home", label: "Dashboard", icon: Home },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "learn", label: "Learning", icon: GraduationCap },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeId: string;
  onNavigate: (id: string) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

function NavHighlight({ layoutId }: { layoutId: string }) {
  return (
    <motion.span
      layoutId={layoutId}
      className="absolute inset-0 rounded-xl bg-white/[0.08] ring-1 ring-white/[0.06]"
      transition={spring}
      initial={false}
    />
  );
}

interface NavListProps {
  layoutId: string;
  activeId: string;
  onNavigate: (id: string) => void;
  collapsed?: boolean;
  onItemClick?: () => void;
}

function NavList({
  layoutId,
  activeId,
  onNavigate,
  collapsed = false,
  onItemClick,
}: NavListProps) {
  return (
    <LayoutGroup id={layoutId}>
      <ul className="relative flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onItemClick?.();
                }}
                className={cn(
                  "relative flex w-full items-center rounded-xl py-2.5 text-sm font-medium transition-colors",
                  isActive ? "text-white" : "text-white/50 hover:text-white/80",
                  collapsed
                    ? "justify-center px-0"
                    : "gap-3 px-3",
                )}
                aria-current={isActive ? "page" : undefined}
                aria-label={collapsed ? item.label : undefined}
                title={collapsed ? item.label : undefined}
              >
                {isActive && <NavHighlight layoutId={`${layoutId}-pill`} />}
                <Icon className="relative z-10 h-5 w-5 shrink-0" aria-hidden />
                {!collapsed && (
                  <span className="relative z-10 truncate">{item.label}</span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </LayoutGroup>
  );
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  activeId,
  onNavigate,
  mobileOpen,
  onMobileOpenChange,
}: SidebarProps) {
  const sidebarWidth = collapsed ? 72 : 224;

  return (
    <>
      {/* Desktop / tablet sidebar */}
      <motion.nav
        className="fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-white/[0.06] bg-[#08080c]/95 backdrop-blur-xl md:flex"
        aria-label="Main navigation"
        initial={false}
        animate={{ width: sidebarWidth }}
        transition={spring}
        style={{ willChange: "width" }}
      >
        <div
          className={cn(
            "flex border-b border-white/[0.06]",
            collapsed
              ? "flex-col items-center gap-2 py-3"
              : "h-14 items-center justify-between px-3",
          )}
        >
          <div
            className={cn(
              "flex items-center overflow-hidden",
              collapsed ? "justify-center" : "min-w-0 gap-2",
            )}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500">
              <GraduationCap className="h-4 w-4 text-white" aria-hidden />
            </div>
            {!collapsed && (
              <motion.span
                className="truncate text-sm font-semibold text-white"
                initial={false}
                animate={{ opacity: 1 }}
                transition={spring}
              >
                NexusLearn
              </motion.span>
            )}
          </div>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="shrink-0 rounded-lg p-2 text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden p-2">
          <NavList
            layoutId="desktop-sidebar"
            activeId={activeId}
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
        </div>
      </motion.nav>

      {/* Mobile header */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b border-white/[0.06] bg-[#08080c]/95 px-4 backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500">
            <GraduationCap className="h-4 w-4 text-white" aria-hidden />
          </div>
          <span className="text-sm font-semibold text-white">NexusLearn</span>
        </div>
        <button
          type="button"
          onClick={() => onMobileOpenChange(!mobileOpen)}
          className="rounded-lg p-2 text-white/60 hover:bg-white/[0.06] hover:text-white"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          role="presentation"
          onClick={() => onMobileOpenChange(false)}
          onKeyDown={(e) => e.key === "Escape" && onMobileOpenChange(false)}
        />
      )}
      <motion.nav
        className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/[0.06] bg-[#08080c] md:hidden"
        aria-label="Mobile navigation"
        initial={false}
        animate={{ x: mobileOpen ? 0 : -280 }}
        transition={spring}
        style={{ pointerEvents: mobileOpen ? "auto" : "none" }}
      >
        <div className="mt-16 flex-1 overflow-y-auto p-2">
          <NavList
            layoutId="mobile-drawer"
            activeId={activeId}
            onNavigate={onNavigate}
            onItemClick={() => onMobileOpenChange(false)}
          />
        </div>
      </motion.nav>

      {/* Mobile bottom navigation */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-white/[0.06] bg-[#08080c]/95 backdrop-blur-xl md:hidden"
        aria-label="Bottom navigation"
      >
        <LayoutGroup id="bottom-nav">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="relative flex flex-1 flex-col items-center gap-1 py-3 text-[10px] font-medium"
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <NavHighlight layoutId="bottom-nav-pill" />
                )}
                <Icon
                  className={cn(
                    "relative z-10 h-5 w-5",
                    isActive ? "text-violet-400" : "text-white/45",
                  )}
                  aria-hidden
                />
                <span
                  className={cn(
                    "relative z-10",
                    isActive ? "text-white" : "text-white/45",
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </LayoutGroup>
      </nav>
    </>
  );
}
