import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import ProductCreate_Component from "../../../component/products/productlist/create";

function ProductCreate_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner footer-btm-view">
         <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <ProductCreate_Component />
            <Footer />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ProductCreate_View;
