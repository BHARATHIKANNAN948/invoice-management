import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import SuppliersCreate_Component from "../../../component/purchase/suppliers/create";

function SuppliersCreate_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <SuppliersCreate_Component />
          </div>
        </div>
        <Footer />
      </div>
    </DashboardLayout>
  );
}

export default SuppliersCreate_View;
