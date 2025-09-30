import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/navbar";
import "./GuestLayout.css";

export default function GuestLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="guest-root">
      {/* Navbar (fixed at top) */}
      <Navbar onToggleSidebar={() => setSidebarOpen((p) => !p)} />

      {/* Sidebar drawer (mobile) / fixed (desktop) */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content area — this should be the only vertical-scrolling element */}
      <main className="guest-main" onClick={() => setSidebarOpen(false)}>
        <div className="guest-main-inner">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
