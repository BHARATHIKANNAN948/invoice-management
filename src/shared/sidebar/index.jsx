import React, { useContext, useEffect, useState } from "react";
import LogoImg from "../../assets/images/logos/billing-logo.png";
import { Link, useLocation } from "react-router-dom";
import './index.css';
import { SidebarContext } from "../navbar/SidebarContext";

function Sidebar() {
  const location = useLocation();
  const { setIsSidebarOpen } = useContext(SidebarContext);
  const [openMenu, setOpenMenu] = useState(false);
  const [openMenu1, setOpenMenu1] = useState(false);
  const [openMenuSupplier, setOpenMenuSupplier] = useState(false);
  const [openMenu2, setOpenMenu2] = useState(false);
  const [openMenu3, setOpenMenu3] = useState(false);
  const [openMenu4, setOpenMenu4] = useState(false);
  const [openMenu5, setOpenMenu5] = useState(false);
  const [openMenu6, setOpenMenu6] = useState(false);
  const [openMenu7, setOpenMenu7] = useState(false);
  const toggleMenu = () => { setOpenMenu((prev) => !prev); };
  const toggleMenu1 = () => { setOpenMenu1((prev) => !prev); };
  const toggleMenu2 = () => { setOpenMenu2((prev) => !prev); };
  const toggleMenu3 = () => { setOpenMenu3((prev) => !prev); };
  const toggleMenu4 = () => { setOpenMenu4((prev) => !prev); };
  const toggleMenu5 = () => { setOpenMenu5((prev) => !prev); };
  const toggleMenu6 = () => { setOpenMenu6((prev) => !prev); };
  const toggleMenu7 = () => { setOpenMenu7((prev) => !prev); };
  const toggleMenu8 = () => { setOpenMenuSupplier((prev) => !prev); };

  // product,
  const isProductRoute =
    location.pathname.startsWith("/product") ||
    location.pathname.startsWith("/brand-list") ||
    location.pathname.startsWith("/price-level") ||
    location.pathname.startsWith("/category-list");

  useEffect(() => {
    if (isProductRoute) {
      setOpenMenu(true);
    }
  }, [location.pathname]);


  const isActive = (path) => location.pathname === path;

  // purchase,

  const isProductRoute1 =
    location.pathname.startsWith("/purchase") 
    // location.pathname.startsWith("/suppliers-list");

  // suplier,

  const isSupplier =
    location.pathname.startsWith("/suppliers-list")

  // customer,

  const isCustomerRoute =
    location.pathname.startsWith("/add-customer") ||
    location.pathname.startsWith("/retail-list") ||
    location.pathname.startsWith("/wholesale-list") ||
    location.pathname.startsWith("/credit-list") ||
    location.pathname.startsWith("/payments-list");
  useEffect(() => {
    if (isCustomerRoute) {
      setOpenMenu4(true);
    }
  }, [location.pathname]);

  // billing,

  const isBillingRoute =
    location.pathname.startsWith("/invoice-list") ||
    location.pathname.startsWith("/invoice-list/create") ||
    location.pathname.startsWith("/receipt-list") ||
    location.pathname.startsWith("/supplier-list");
  useEffect(() => {
    if (isBillingRoute) {
      setOpenMenu5(true);
    }
  }, [location.pathname]);

  // reports,

  const isProductRoute6 =
    location.pathname.startsWith("/sales-report") ||
    location.pathname.startsWith("/report-purchase") ||
    location.pathname.startsWith("/profit-loss-report") ||
    location.pathname.startsWith("/stock-valuation-report") ||
    location.pathname.startsWith("/outstanding-report");
  useEffect(() => {
    if (isProductRoute6) {
      setOpenMenu6(true);
    }
  }, [location.pathname]);

  // Inventory
  const isInventory =
    location.pathname.startsWith("/stock-summary") ||
    location.pathname.startsWith("/low-stock-report");
  useEffect(() => {
    if (isInventory) {
      setOpenMenu2(true);
    }
  }, [location.pathname]);

  // Inventory
  const isSales =
    location.pathname.startsWith("/sales-list") ||
    location.pathname.startsWith("/sales-returns");
  useEffect(() => {
    if (isSales) {
      setOpenMenu3(true);
    }
  }, [location.pathname]);


  return (
    <>
      <aside className="left-sidebar" style={{ top: 0 }}>
        {/* <!-- Sidebar scroll--> */}
        <div>
          <div class="brand-logo d-flex align-items-center justify-content-between">
            <Link to={"/dashboard"} class="text-nowrap logo-img">
              <img src={LogoImg} alt="" style={{ width: "100%" }} />
            </Link>
            <div
              className="close-btn d-xl-none d-block cursor-pointer"
              onClick={() => setIsSidebarOpen(false)}
            >
              <i className="ti ti-x fs-6"></i>
            </div>
          </div>
          {/* <!-- Sidebar navigation--> */}
          <nav
            class="sidebar-nav scroll-sidebar"
            data-simplebar=""
            style={{ height: "calc(100vh - 90px)" }}

          >
            <ul id="sidebarnav">
              <li
                class={`mt-4 mb-3 sidebar-item ${isActive("/dashboard") ? "active" : ""}`}
              >
                <Link
                  class={`sidebar-link ${isActive("/dashboard") ? "active" : ""}`}
                  to={"/dashboard"}
                  aria-expanded="false"
                >
                  <i class="ti ti-layout-dashboard"></i>
                  <span class="hide-menu">Dashboard</span>
                </Link>
              </li>
              <li class={`mb-3 sidebar-item ${openMenu3 || isSales ? "active" : ""}`}>
                <a
                  className={`sidebar-link justify-content-between has-arrow ${isSales ? "active" : ""
                    }`}
                  onClick={toggleMenu3}
                  aria-expanded={openMenu3 || isSales ? "true" : "false"}
                >
                  <div class="d-flex align-items-center gap-2">
                    <span class="d-flex">
                      <i class="ti ti-trending-up"></i>
                    </span>
                    <span class="hide-menu">Sales	Management</span>
                  </div>
                </a>
                <ul
                  className={`first-level collapse ${openMenu3 || isSales ? "show" : ""
                    }`}
                >

                  <li class="sidebar-item">
                    <Link
                      to="/sales-list"
                      // class={`sidebar-link justify-content-between ${location.pathname === "/sales-list" ? "active" : ""
                      //   }`}
                      className={`sidebar-link justify-content-between ${location.pathname.startsWith("/sales-list") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-receipt fs-5"></i>
                        </div>
                        <span class="hide-menu"> Sales List</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/sales-returns"
                      // class={`sidebar-link justify-content-between ${location.pathname === "/sales-returns" ? "active" : ""
                      //   }`}
                      className={`sidebar-link justify-content-between ${location.pathname.startsWith("/sales-returns") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-receipt-refund fs-5"></i>
                        </div>
                        <span class="hide-menu">Sales Returns</span>
                      </div>
                    </Link>
                  </li>
                </ul>
              </li>
              <li className={`mb-3 sidebar-item ${(openMenu5 || isBillingRoute) ? "active" : ""}`}>
                <a
                  className={`sidebar-link justify-content-between has-arrow ${(openMenu5 || isBillingRoute) ? "active" : ""}`}
                  onClick={toggleMenu5}
                  aria-expanded={(openMenu5 || isBillingRoute) ? "true" : "false"}
                >
                  <div className="d-flex align-items-center gap-2">
                    <span className="d-flex">
                      <i className="ti ti-file-invoice"></i>
                    </span>
                    <span className="hide-menu">Billing & Payments</span>
                  </div>
                </a>
                <ul
                  class={`first-level collapse ${openMenu5 ? "show" : ""}`}
                  aria-expanded={openMenu5}
                >
                  <li className="sidebar-item">
                    <Link
                      to="/invoice-list"
                      className={`sidebar-link ${isActive("/invoice-list") || isActive("/invoice-list/create") ? "active" : ""}`}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div className="round-16 d-flex align-items-center justify-content-center">
                          <i className="ti ti-receipt-2 fs-5"></i>
                        </div>
                        <span className="hide-menu">Invoices</span>
                      </div>
                    </Link>
                  </li>
                  {/* <li class="sidebar-item">
                    <Link
                      to="/home"
                      class={`sidebar-link ${location.pathname === "/home" ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-1">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-circle"></i>
                        </div>
                        <span class="hide-menu">Receipts</span>
                      </div>
                    </Link>
                  </li> */}
                  <li className="sidebar-item">
                    <Link
                      to="/supplier-list"
                      className={`sidebar-link ${isActive("/supplier-list") || isActive("/supplier-list/create") ? "active" : ""}`}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div className="round-16 d-flex align-items-center justify-content-center">
                          <i className="ti ti-cash-banknote fs-5"></i>
                        </div>
                        <span className="hide-menu">Supplier Payments</span>
                      </div>
                    </Link>
                  </li>
                </ul>
              </li>
              <li className={`mb-3 sidebar-item ${(openMenu || isProductRoute) ? "active" : ""}`}>
                <a
                  className={`sidebar-link justify-content-between has-arrow ${isProductRoute ? "active" : ""
                    }`}
                  onClick={toggleMenu}
                  aria-expanded={(openMenu || isProductRoute) ? "true" : "false"}
                >
                  <div className="d-flex align-items-center gap-2">
                    <span className="d-flex">
                      <i className="ti ti-box"></i>
                    </span>
                    <span className="hide-menu">Product Management</span>
                  </div>
                </a>

                <ul className={`first-level collapse ${(openMenu || isProductRoute) ? "show" : ""}`}>
                  <li className="sidebar-item">
                    <Link
                      to="/product-list"
                      className={`sidebar-link ${location.pathname.startsWith("/product-list") ? "active" : ""
                        }`}

                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-package fs-5"></i>
                        </div>
                        <span class="hide-menu">Product List</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/category-list"
                      // className={`sidebar-link ${isActive("/category-list") ? "active" : ""
                      //   }`}
                      className={`sidebar-link ${location.pathname.startsWith("/category-list") ? "active" : ""
                        }`}

                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-category fs-5"></i>
                        </div>
                        <span class="hide-menu">Categories</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/brand-list"
                      // className={`sidebar-link ${isActive("/brand-list") ? "active" : ""
                      //   }`}
                      className={`sidebar-link ${location.pathname.startsWith("/brand-list") ? "active" : ""
                        }`}

                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-tag fs-5"></i>
                        </div>
                        <span class="hide-menu">Brands</span>
                      </div>
                    </Link>
                  </li>
                  {/* <li class="sidebar-item">
                    <Link
                      to="/price-level"
                      className={`sidebar-link ${isActive("/price-level") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-1">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-circle"></i>
                        </div>
                        <span class="hide-menu">Price Levels</span>
                      </div>
                    </Link>
                  </li> */}
                </ul>
              </li>
              <li className={`mb-3 sidebar-item ${(openMenuSupplier || isSupplier) ? "active" : ""}`}>
                <a
                  className={`sidebar-link justify-content-between has-arrow ${isSupplier ? "active" : ""
                    }`}
                  onClick={toggleMenu8}
                  aria-expanded={(openMenuSupplier || isSupplier) ? "true" : "false"}
                >
                  <div className="d-flex align-items-center gap-2">
                    <span className="d-flex">
                      <i class="ti ti-truck"></i>
                    </span>
                    <span className="hide-menu">Supplier Management </span>
                  </div>
                </a>

                <ul className={`first-level collapse ${(openMenuSupplier || isSupplier) ? "show" : ""}`}>
                  <li class="sidebar-item">
                    <Link
                      to="/suppliers-list"
                      // className={`sidebar-link ${isActive("/suppliers-list") ? "active" : ""
                      //   }`}
                      className={`sidebar-link ${location.pathname.startsWith("/suppliers-list") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-truck fs-5"></i>
                        </div>
                        <span class="hide-menu">Suppliers</span>
                      </div>
                    </Link>
                  </li>
                </ul>
              </li>
              <li className={`mb-3 sidebar-item ${(openMenu1 || isProductRoute1) ? "active" : ""}`}>
                <a
                  className={`sidebar-link justify-content-between has-arrow ${isProductRoute1 ? "active" : ""
                    }`}
                  onClick={toggleMenu1}
                  aria-expanded={(openMenu1 || isProductRoute1) ? "true" : "false"}
                >
                  <div className="d-flex align-items-center gap-2">
                    <span className="d-flex">
                      <i class="ti ti-shopping-cart"></i>
                    </span>
                    <span className="hide-menu">Purchase Management </span>
                  </div>
                </a>

                <ul className={`first-level collapse ${(openMenu1 || isProductRoute1) ? "show" : ""}`}>
                  <li className="sidebar-item">
                    <Link
                      to="/purchase-list/create"
                      className={`sidebar-link ${isActive("/purchase-list/create") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-file-plus fs-5"></i>
                        </div>
                        <span class="hide-menu">New Purchase</span>
                      </div>
                    </Link>
                  </li>
                  <li className="sidebar-item">
                    <Link
                      to="/purchase-list"
                      className={`sidebar-link ${isActive("/purchase-list") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-file-text fs-5"></i>
                        </div>
                        <span class="hide-menu">Purchase List</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/purchase-returns-list"
                      // className={`sidebar-link ${isActive("/purchase-returns-list") ? "active" : ""
                      //   }`}
                      className={`sidebar-link ${location.pathname.startsWith("/purchase-returns-list") ? "active" : ""
                        }`}

                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-file-minus fs-5"></i>
                        </div>
                        <span class="hide-menu">Purchase Returns</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/suppliers-list"
                      // className={`sidebar-link ${isActive("/suppliers-list") ? "active" : ""
                      //   }`}
                      className={`sidebar-link ${location.pathname.startsWith("/suppliers-list") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-truck fs-5"></i>
                        </div>
                        <span class="hide-menu">Suppliers</span>
                      </div>
                    </Link>
                  </li>
                </ul>
              </li>
              <li class={`mb-3 sidebar-item ${openMenu2 || isInventory ? "active" : ""}`}>
                <a
                  className={`sidebar-link justify-content-between has-arrow ${isInventory ? "active" : ""
                    }`}
                  // href="javascript:void(0)"
                  onClick={toggleMenu2}
                  aria-expanded={openMenu2 || isInventory ? "true" : "false"}
                >
                  <div class="d-flex align-items-center gap-2">
                    <span class="d-flex">
                      <i class="ti ti-archive"></i>
                    </span>
                    <span class="hide-menu">Inventory	Management</span>
                  </div>
                </a>
                <ul
                  className={`first-level collapse ${openMenu2 || isInventory ? "show" : ""
                    }`}
                >

                  <li class="sidebar-item">
                    <Link
                      to="/stock-summary"
                      class={`sidebar-link justify-content-between ${location.pathname === "/stock-summary" ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-box fs-5"></i>
                        </div>
                        <span class="hide-menu">Stock Summary</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/low-stock-report"
                      class={`sidebar-link justify-content-between ${location.pathname === "/low-stock-report" ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-alert-triangle fs-5"></i>
                        </div>
                        <span class="hide-menu">Low Stock Report</span>
                      </div>
                    </Link>
                  </li>
                </ul>
              </li>
              <li
                className={`mb-3 sidebar-item ${openMenu4 || isCustomerRoute ? "active" : ""
                  }`}
              >
                <a
                  className={`sidebar-link justify-content-between has-arrow ${isCustomerRoute ? "active" : ""
                    }`}
                  onClick={toggleMenu4}
                  aria-expanded={
                    openMenu4 || isCustomerRoute ? "true" : "false"
                  }
                >
                  <div className="d-flex align-items-center gap-2">
                    <span className="d-flex">
                      <i className="ti ti-users"></i>
                    </span>
                    <span className="hide-menu">Customers Management</span>
                  </div>
                </a>

                <ul
                  className={`first-level collapse ${openMenu4 || isCustomerRoute ? "show" : ""
                    }`}
                >
                  <li className="sidebar-item">
                    <Link
                      to="/add-customer"
                      className={`sidebar-link ${isActive("/add-customer") ? "active" : ""
                        }`}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div className="round-16 d-flex align-items-center justify-content-center">
                          <i className="ti ti-user-plus fs-5"></i>
                        </div>
                        <span className="hide-menu">Add Customers</span>
                      </div>
                    </Link>
                  </li>

                  <li className="sidebar-item">
                    <Link
                      to="/retail-list"
                      className={`sidebar-link ${isActive("/retail-list") ? "active" : ""
                        }`}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div className="round-16 d-flex align-items-center justify-content-center">
                          <i className="ti ti-shopping-cart fs-5"></i>
                        </div>
                        <span className="hide-menu">Retail Customers</span>
                      </div>
                    </Link>
                  </li>

                  {/* <li className="sidebar-item">
                    <Link
                      to="/wholesale-list"
                      className={`sidebar-link ${isActive("/wholesale-list") ? "active" : ""
                        }`}
                    >
                      <div className="d-flex align-items-center gap-1">
                        <div className="round-16 d-flex align-items-center justify-content-center">
                          <i className="ti ti-circle"></i>
                        </div>
                        <span className="hide-menu">Wholesale Customers</span>
                      </div>
                    </Link>
                  </li> */}

                  <li className="sidebar-item">
                    <Link
                      to="/credit-list"
                      className={`sidebar-link ${isActive("/credit-list") ? "active" : ""
                        }`}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div className="round-16 d-flex align-items-center justify-content-center">
                          <i className="ti ti-credit-card fs-5"></i>
                        </div>
                        <span className="hide-menu">Credit Customers</span>
                      </div>
                    </Link>
                  </li>

                  <li className="sidebar-item">
                    <Link
                      to="/payments-list"
                      className={`sidebar-link ${isActive("/payments-list") ? "active" : ""
                        }`}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div className="round-16 d-flex align-items-center justify-content-center">
                          <i className="ti ti-cash fs-5"></i>
                        </div>
                        <span className="hide-menu">Customer Payments</span>
                      </div>
                    </Link>
                  </li>
                </ul>
              </li>
              <li class={`mb-3 sidebar-item ${(openMenu6 || isProductRoute6) ? "active" : ""}`}>
                <a
                  className={`sidebar-link justify-content-between has-arrow ${isProductRoute6 ? "active" : ""
                    }`}
                  // href="javascript:void(0)"
                  onClick={toggleMenu6}
                  aria-expanded={(openMenu6 || isProductRoute6) ? "true" : "false"}
                >
                  <div class="d-flex align-items-center gap-2">
                    <span class="d-flex">
                      <i class="ti ti-report-analytics"></i>
                    </span>
                    <span class="hide-menu">Reports </span>
                  </div>
                </a>
                <ul
                  class={`first-level collapse ${(openMenu6 || isProductRoute6) ? "show" : ""}`}
                  aria-expanded={openMenu6}
                >
                  <li class="sidebar-item">
                    <Link
                      to="/sales-report"
                      className={`sidebar-link ${isActive("/sales-report") ? "active" : ""
                        }`}
                    >

                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-chart-line fs-5"></i>
                        </div>
                        <span class="hide-menu">
                          Sales Report</span>
                      </div>


                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/report-purchase"
                      className={`sidebar-link ${isActive("/report-purchase") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-chart-bar fs-5"></i>
                        </div>
                        <span class="hide-menu">
                          Purchase Report</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/profit-loss-report"
                      className={`sidebar-link ${isActive("/profit-loss-report") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-scale fs-5"></i>
                        </div>
                        <span class="hide-menu">
                          Profit & Loss</span>
                      </div>
                    </Link>

                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/stock-valuation-report"
                      className={`sidebar-link ${isActive("/stock-valuation-report") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-box fs-5"></i>
                        </div>
                        <span class="hide-menu">
                          Stock Valuation
                        </span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/outstanding-report"
                      className={`sidebar-link ${isActive("/outstanding-report") ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-2">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-clock fs-5"></i>
                        </div>
                        <span class="hide-menu">
                          Outstanding Report</span>
                      </div>
                    </Link>
                  </li>
                </ul>
              </li>
              {/* <li class={`mb-3 sidebar-item ${openMenu7 ? "active" : ""}`}>
                <a
                  class="sidebar-link justify-content-between has-arrow"
                  // href="javascript:void(0)"
                  onClick={toggleMenu7}
                  aria-expanded={openMenu7}
                >
                  <div class="d-flex align-items-center gap-3">
                    <span class="d-flex">
                      <i class="ti ti-settings"></i>
                    </span>
                    <span class="hide-menu">Users & Settings</span>
                  </div>
                </a>
                <ul
                  class={`first-level collapse ${openMenu7 ? "show" : ""}`}
                  aria-expanded={openMenu7}
                >
                  <li class="sidebar-item">
                    <Link
                      to="/home"
                      class={`sidebar-link ${location.pathname === "/home" ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-1">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-circle"></i>
                        </div>
                        <span class="hide-menu">Users</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <Link
                      to="/home"
                      class={`sidebar-link ${location.pathname === "/home" ? "active" : ""
                        }`}
                    >
                      <div class="d-flex align-items-center gap-1">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-circle"></i>
                        </div>
                        <span class="hide-menu">
                          Roles & Permissions</span>
                      </div>
                    </Link>
                  </li>
                  <li class="sidebar-item">
                    <a class="sidebar-link justify-content-between" href="#">
                      <div class="d-flex align-items-center gap-1">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-circle"></i>
                        </div>
                        <span class="hide-menu">
                          Company Profile</span>
                      </div>
                    </a>
                  </li>
                  <li class="sidebar-item">
                    <a class="sidebar-link justify-content-between" href="#">
                      <div class="d-flex align-items-center gap-1">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-circle"></i>
                        </div>
                        <span class="hide-menu">

                          Tax Settings
                        </span>
                      </div>
                    </a>
                  </li>
                  <li class="sidebar-item">
                    <a class="sidebar-link justify-content-between" href="#">
                      <div class="d-flex align-items-center gap-1">
                        <div class="round-16 d-flex align-items-center justify-content-center">
                          <i class="ti ti-circle"></i>
                        </div>
                        <span class="hide-menu">
                          Invoice Settings</span>
                      </div>
                    </a>
                  </li>
                </ul>
              </li> */}
            </ul>
          </nav>
          {/* <!-- End Sidebar navigation --> */}
        </div >
        {/* <!-- End Sidebar scroll--> */}
      </aside >
    </>
  );
}

export default Sidebar;
