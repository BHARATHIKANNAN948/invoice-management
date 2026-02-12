import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import InvoiceCreate_Component from "../../../component/billing&accounts/invoices/create";

function InvoiceCreate_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <InvoiceCreate_Component />
          </div>

        </div>
        <Footer />

      </div>
    </DashboardLayout>
  );
}

export default InvoiceCreate_View;
