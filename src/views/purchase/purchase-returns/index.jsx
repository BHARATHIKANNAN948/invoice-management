import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import PurchaseReturnsList_Component from "../../../component/purchase/purchase-returns/list";

function PurchaseReturnsList_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <PurchaseReturnsList_Component />
          </div>
        </div>
        <Footer />
      </div>
    </DashboardLayout>
  );
}

export default PurchaseReturnsList_View;
