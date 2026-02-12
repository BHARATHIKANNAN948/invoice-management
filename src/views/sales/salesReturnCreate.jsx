import React from 'react'
import DashboardLayout from '../../layouts/DashboardLayout';
import Navbar from '../../shared/navbar';
import Footer from '../../shared/footer';
import SalesReturnCreate_Component from '../../component/sales/returnCreate';

function SalesReturnCreate_View() {
    return (
        <>
            <DashboardLayout>
                <div class="body-wrapper">
                    <Navbar />
                    <div class="body-wrapper-inner footer-btm-view">
                        <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
                            <SalesReturnCreate_Component />
                        </div>
                    </div>
                    <Footer />
                </div>
            </DashboardLayout>
        </>
    )
}

export default SalesReturnCreate_View;