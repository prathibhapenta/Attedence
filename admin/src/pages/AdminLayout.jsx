import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import "./AdminLayout.css";

function AdminLayout() {
  return (
    <div className="admin-wrapper">
      <Sidebar />

      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;