import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import ProductCreate_Component from "../../../component/products/productlist/create";
import CategoryList_Component from "../../../component/products/categories/list";
import CategoryCreate_Component from "../../../component/products/categories/create";

function CategoryCreate_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <CategoryCreate_Component/>
            <Footer />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default CategoryCreate_View;