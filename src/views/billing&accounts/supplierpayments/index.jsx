import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import SupplierList_Component from "../../../component/billing&accounts/supplierpayments/index";


function SupplierList_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <SupplierList_Component />
          </div>
        </div>
                    <Footer />

      </div>
    </DashboardLayout>
  );
}

export default SupplierList_View;