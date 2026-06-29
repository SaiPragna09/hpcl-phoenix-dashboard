import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

type MainLayoutProps = {
  children: React.ReactNode;
};

function MainLayout({ children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="
      flex
      min-h-screen
      bg-[#1C1F26]
      relative
      overflow-hidden
    "
    >
      {/* Top Right Glow */}
      <div
        className="
        absolute
        top-0
        right-0
        w-[700px]
        h-[700px]
        bg-orange-500/[0.03]
        blur-[180px]
        rounded-full
        -z-10
        pointer-events-none
      "
      />

      {/* Bottom Left Glow */}
      <div
        className="
        absolute
        bottom-0
        left-0
        w-[600px]
        h-[600px]
        bg-cyan-500/[0.02]
        blur-[180px]
        rounded-full
        -z-10
        pointer-events-none
      "
      />

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 relative z-10 min-w-0 flex flex-col">
        <Header
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        />

        <main className="p-4 sm:p-6 lg:p-10 text-white relative z-10 min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;