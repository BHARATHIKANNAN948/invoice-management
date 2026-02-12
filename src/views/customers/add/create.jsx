import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import CustomersAdd_Component from "../../../component/customers/add/create";

function Customer_Create() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <CustomersAdd_Component />
          </div>
        </div>
        <Footer />
      </div>
    </DashboardLayout>
  );
}

export default Customer_Create;