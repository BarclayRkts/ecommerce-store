import React from "react";
import { NavLink } from "react-router-dom";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
}

const SidebarItem = ({ icon, label, to }: SidebarItemProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `admin-sidebar-link ${
          isActive
            ? "admin-sidebar-link-active"
            : "admin-sidebar-link-inactive"
        } `}
    >
      {icon}
      <span className="admin-sidebar-label">{label}</span>
    </NavLink>
  );
};

export default SidebarItem;