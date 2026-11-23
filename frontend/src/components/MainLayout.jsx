import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function MainLayout() {
  return (
    <div className="main-layout">
      <Sidebar />
      
      <div className="main-content">
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;