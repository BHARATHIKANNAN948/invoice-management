import React from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import Navbar from "../../../shared/navbar";
import Footer from "../../../shared/footer";
import StockValuation_Component from "../../../component/reports/Stock Valuation/list";

function StockValuation_View() {
  return (
    <DashboardLayout>
      <div class="body-wrapper">
        <Navbar />
        <div class="body-wrapper-inner">
          <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
            <StockValuation_Component />
          </div>
        </div>
        <Footer />

      </div>
    </DashboardLayout>
  );
}

export default StockValuation_View;
