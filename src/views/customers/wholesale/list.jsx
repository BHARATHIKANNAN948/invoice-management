import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import WholesaleList_Component from "../../../component/customers/wholesale/list";

function Wholesale_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
         <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <WholesaleList_Component />
            <Footer />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Wholesale_View;