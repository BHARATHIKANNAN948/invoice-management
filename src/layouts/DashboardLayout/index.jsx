import React, { useContext, useEffect } from "react";
import Sidebar from "../../shared/sidebar";
import "./index.css";
import { SidebarContext } from "../../shared/navbar/SidebarContext";

function DashboardLayout(props) {
    const { isSidebarOpen } = useContext(SidebarContext);
 
  useEffect(() => {
    const wrapper = document.getElementById("main-wrapper");
    wrapper.className = `page-wrapper ${
      isSidebarOpen ? "show-sidebar" : "mini-sidebar"
    }`;
  }, [isSidebarOpen]);
 
  return (
    <>
      <div
          className="page-wrapper mini-sidebar"
        id="main-wrapper"
        data-layout="vertical"
        data-navbarbg="skin6"
        data-sidebartype="full"
        data-sidebar-position="fixed"
        data-header-position="fixed"
        style={{overflowX:"hidden"}}
      >
        <Sidebar />
        <>{props.children}</>
      </div>
    </>
  );
}

export default DashboardLayout;
