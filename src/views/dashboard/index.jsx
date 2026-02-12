import React from 'react'
import DashboardLayout from '../../layouts/DashboardLayout'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/footer'
import Dashboard_Component from '../../component/dashboard'

function Dashboard_View() {
  return (
    <>
      <DashboardLayout>
        <div class="body-wrapper">
          <Navbar />
          <div class="body-wrapper-inner footer-btm-view">
            <div class="m-4 mb-0" style={{ paddingTop: '85px' }}>
              <Dashboard_Component />

            </div>
          </div>
          <Footer />
        </div>
      </DashboardLayout>
    </>
  )
}

export default Dashboard_View