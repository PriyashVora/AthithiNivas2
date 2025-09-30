import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar({ open, onClose }) {
  const items = [
    { to: "/guest/profile", label: "Profile" },
    { to: "/guest/bookings", label: "My Bookings" },
    { to: "/guest/loyalty", label: "Loyalty Points" },
    { to: "/guest/reviews", label: "Reviews" },
  ];

  return (
    <>
      {/* mobile overlay */}
      {open && (
        <div
          className="guest-overlay"
          onClick={onClose}
        />
      )}

      <aside
        className={`guest-sidebar-drawer ${open ? "open" : ""}`}
        aria-hidden={!open}
      >
        <nav className="sidebar-nav">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
              onClick={onClose}
            >
              {it.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
