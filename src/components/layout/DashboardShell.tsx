"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";

const spring = { type: "spring" as const, stiffness: 300, damping: 20 };

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMdUp, setIsMdUp] = useState(false);

  useEffect(() => {
    const tabletMq = window.matchMedia(
      "(min-width: 768px) and (max-width: 1023px)",
    );
    const desktopMq = window.matchMedia("(min-width: 768px)");

    const applyTablet = () => {
      if (tabletMq.matches) setCollapsed(true);
    };
    const applyDesktop = () => setIsMdUp(desktopMq.matches);

    applyTablet();
    applyDesktop();
    tabletMq.addEventListener("change", applyTablet);
    desktopMq.addEventListener("change", applyDesktop);
    return () => {
      tabletMq.removeEventListener("change", applyTablet);
      desktopMq.removeEventListener("change", applyDesktop);
    };
  }, []);

  const sidebarWidth = collapsed ? 72 : 224;
  const mainPaddingLeft = isMdUp ? sidebarWidth : 0;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        activeId={activeId}
        onNavigate={setActiveId}
        mobileOpen={mobileOpen}
        onMobileOpenChange={setMobileOpen}
      />
      <motion.main
        className="min-h-screen pb-20 pt-14 md:pb-0 md:pt-0"
        initial={false}
        animate={{ paddingLeft: mainPaddingLeft }}
        transition={spring}
        style={{ willChange: "padding-left" }}
      >
        <div className="mesh-gradient min-h-screen">
          <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8 lg:px-8">
            {children}
          </div>
        </div>
      </motion.main>
    </div>
  );
}
