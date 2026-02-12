import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import SuppliersList_Component from "../../../component/purchase/suppliers/list";

function SuppliersList_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <SuppliersList_Component />
          </div>
        </div>
        <Footer />
      </div>
    </DashboardLayout>
  );
}

export default SuppliersList_View;
