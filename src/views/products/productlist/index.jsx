import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import ProductList_Component from "../../../component/products/productlist/list";

function ProductList_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner footer-btm-view">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <ProductList_Component />
          </div>
        </div>
        <Footer />
      </div>
    </DashboardLayout>
  );
}

export default ProductList_View;
