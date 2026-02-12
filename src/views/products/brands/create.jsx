import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import BrandCreate_Component from "../../../component/products/brands/create";

function BrandCreate_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <BrandCreate_Component />
            <Footer />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default BrandCreate_View;