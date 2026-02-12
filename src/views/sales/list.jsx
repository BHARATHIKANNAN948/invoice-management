import React from 'react'
import StockSummary_Component from '../../component/inventory/stock';
import DashboardLayout from '../../layouts/DashboardLayout';
import Navbar from '../../shared/navbar';
import Footer from '../../shared/footer';
import SalesList_Component from '../../component/sales/list';

function SalesList_View() {
    return (
        <>
            <DashboardLayout>
                <div class="body-wrapper">
                    <Navbar />
                    <div class="body-wrapper-inner footer-btm-view">
                        <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
                            <SalesList_Component />
                        </div>
                    </div>
                    <Footer />
                </div>
            </DashboardLayout>
        </>
    )
}

export default SalesList_View;