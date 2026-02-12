import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import '../src/assets/css/styles.min.css';
import '../src/assets/css/styles.min.css.map';
import Login_View from './views/login';
import Dashboard_View from './views/dashboard';
import ProductList_View from './views/products/productlist/index';
import ProductCreate_View from './views/products/productlist/create';
import Brands_View from './views/products/brands/list';
import PriceLevel_View from './views/products/pricelevel';
import CategoryList_View from './views/products/categories/list';
import CategoryCreate_View from './views/products/categories/create';
import BrandCreate_View from './views/products/brands/create';
import PurchaseList_View from './views/purchase/purchase-list';
import PurchaseCreate_View from './views/purchase/purchase-list/create';
import SuppliersList_View from './views/purchase/suppliers';
import SuppliersCreate_View from './views/purchase/suppliers/create';
import PurchaseReturnsList_View from './views/purchase/purchase-returns';
import PurchaseReturnsCreate_View from './views/purchase/purchase-returns/create';
import Credits_View from './views/customers/credit/list';
import Payments_View from './views/customers/payments/list';
import Retail_View from './views/customers/retail/list';
import Customer_Create from './views/customers/add/create';
import InvoiceList_View from './views/billing&accounts/invoices/invoiceslist';
import InvoiceCreate_View from './views/billing&accounts/invoices/create';
import SalesReport_View from './views/reports/SalesReport/list';
import SalesReportCreate_View from './views/reports/SalesReport/create';
import PurchaseReport_View from './views/reports/Purchase Report/list';
import PurchaseReportCreate_View from './views/reports/Purchase Report/create';
import ProfitLoss_View from './views/reports/Profit & Loss/list';
import ProfitLossCreate_View from './views/reports/Profit & Loss/create';
import StockValuation_View from './views/reports/Stock Valuation/list';
import StockValuationCreate_View from './views/reports/Stock Valuation/create';
import OutstantingReport_View from './views/reports/Outstanding Report/list';
import OutstantingReportCreate_View from './views/reports/Outstanding Report/create';
import SupplierList_View from './views/billing&accounts/supplierpayments/index';
import SupplierCreate_View from './views/billing&accounts/supplierpayments/create';
import { SidebarProvider } from './shared/navbar/SidebarContext';
import StockSummary_View from './views/inventory/stock';
import LowStockReport_View from './views/inventory/lowstock';
import SalesList_View from './views/sales/list';
import SalesReturn_View from './views/sales/returns';
import SalesCreate_Component from './component/sales/salesCreate';
import SalesCreate_View from './views/sales/salesCreate';
import SalesReturnCreate_View from './views/sales/salesReturnCreate';

function App() {
  return (
    <div className="App">
      <SidebarProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login_View />} />
            {/* <Route path="*" element={<DataNot_Found />} /> */}
            <Route path="/dashboard" element={<Dashboard_View />} />
            <Route path="/product-list" element={<ProductList_View />} />
            <Route path="/product-list/create" element={<ProductCreate_View />} />
            <Route path="/product-list/edit/:id" element={<ProductCreate_View />} />
            <Route path="/price-level" element={<PriceLevel_View />} />
            <Route path="/category-list" element={<CategoryList_View />} />
            <Route path="/category-list/create" element={<CategoryCreate_View />} />
            <Route path="/brand-list" element={<Brands_View />} />
            <Route path="/brand-list/create" element={<BrandCreate_View />} />
            <Route path='/purchase-list' element={<PurchaseList_View />} />
            <Route path='/purchase-list/create' element={<PurchaseCreate_View />} />
            <Route path='/suppliers-list/create' element={<SuppliersCreate_View />} />
            <Route path='/suppliers-list/edit/:id' element={<SuppliersCreate_View />} />
            <Route path='/suppliers-list' element={<SuppliersList_View />} />
            <Route path='/purchase-returns-list' element={<PurchaseReturnsList_View />} />
            <Route path='/purchase-returns-list/create' element={<PurchaseReturnsCreate_View />} />
            <Route path="/credit-list" element={<Credits_View />} />
            <Route path="/retail-list" element={<Retail_View />} />
            <Route path="/payments-list" element={<Payments_View />} />
            <Route path="/add-customer" element={<Customer_Create />} />
            <Route path="/add-customer/edit/:id" element={<Customer_Create />} />
            <Route path="/invoice-list" element={<InvoiceList_View />} />
            <Route path="/invoice-list/create" element={<InvoiceCreate_View />} />
            <Route path="/invoice-list/edit/:id" element={<InvoiceCreate_View />} />

            <Route path="/sales-report" element={<SalesReport_View />} />
            <Route path="/sales-report/create" element={<SalesReportCreate_View />} />
            <Route path="/report-purchase" element={<PurchaseReport_View />} />
            <Route path="/purchase-report/create" element={<PurchaseReportCreate_View />} />
            <Route path="/profit-loss-report" element={<ProfitLoss_View />} />
            <Route path="/profit-loss-report/create" element={<ProfitLossCreate_View />} />
            <Route path="/stock-valuation-report" element={<StockValuation_View />} />
            <Route path="/stock-valuation-report/create" element={<StockValuationCreate_View />} />
            <Route path="/outstanding-report" element={<OutstantingReport_View />} />
            <Route path="/outstanding-report/create" element={<OutstantingReportCreate_View />} />
            <Route path="/supplier-list" element={<SupplierList_View />} />
            <Route path="/supplier-list/create" element={<SupplierCreate_View />} />
            <Route path="/stock-summary" element={<StockSummary_View />} />
            <Route path="/low-stock-report" element={<LowStockReport_View />} />
            <Route path="/sales-list" element={<SalesList_View />} />
            <Route path="/sales-list/create" element={<SalesCreate_View />} />
            <Route path="/sales-returns" element={<SalesReturn_View />} />
              <Route path="/sales-returns/create" element={<SalesReturnCreate_View />} />
          </Routes>
        </BrowserRouter>
      </SidebarProvider>

      <ToastContainer
        className="toast-position"
        position="bottom-right"
        autoClose={1000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        // theme="dark"
        style={{ width: "500px" }}
      />
    </div>
  );
}

export default App;
