 import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
     <NavLink to="/admin/home">Home</NavLink>
      <NavLink to="/admin/start-class" className="nav-link">
        Start Class
      </NavLink>

      <NavLink to="/admin/attendance" className="nav-link">
        Attendance
      </NavLink>
    </div>
  );
}

export default Sidebar;