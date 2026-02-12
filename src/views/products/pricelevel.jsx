import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Navbar from "../../shared/navbar";
import Footer from "../../shared/footer";
import Brand_Component from "../../component/products/pricelevel";
import PriceLevel_Component from "../../component/products/pricelevel";

function PriceLevel_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
         <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <PriceLevel_Component />
            <Footer />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default PriceLevel_View;
