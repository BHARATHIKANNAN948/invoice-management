import React from 'react'
import DashboardLayout from '../../layouts/DashboardLayout';
import Navbar from '../../shared/navbar';
import Footer from '../../shared/footer';
import LowStockReport_Component from '../../component/inventory/lowstock';

function LowStockReport_View() {
    return (
        <>
            <DashboardLayout>
                <div class="body-wrapper">
                    <Navbar />
                    <div class="body-wrapper-inner footer-btm-view">
                        <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
                            <LowStockReport_Component />
                        </div>
                    </div>
                    <Footer />
                </div>
            </DashboardLayout>
        </>
    )
}

export default LowStockReport_View;