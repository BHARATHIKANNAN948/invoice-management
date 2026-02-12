import API_EP_BOOK from "./endpoints";
import API from "./api";

const signinAPIEP = API_EP_BOOK.SIGNIN_API_EP;
const signoutAPIEP = API_EP_BOOK.SIGN_OUT_API_EP

const productlist = API_EP_BOOK.PRODUCTLIST_API_EP;
const productcreate = API_EP_BOOK.PRODUCTCREATE_API_EP;
const productget = API_EP_BOOK.PRODUCTGET_API_EP;
const productupdate = API_EP_BOOK.PRODUCTUPDATE_API_EP;
const productImport = API_EP_BOOK.PRODUCTIMPORT_API_EP;
const productExport = API_EP_BOOK.PRODUCTEXPORT_API_EP;
const productdelete = API_EP_BOOK.PRODUCTDELETE_API_EP

// CATEGORY API ENDPOINTS
 
const categoryList = API_EP_BOOK.CATEGORYLIST_API_EP
const categoryCreate  = API_EP_BOOK.CATEGORYCREATE_API_EP
const categoryDelete = API_EP_BOOK.CATEGORYDELETE_API_EP

// BRAND API ENDPOINTS
 
const brandList = API_EP_BOOK.BRANDLIST_API_EP
const brandCreate  = API_EP_BOOK.BRANDCREATE_API_EP
const brandDelete = API_EP_BOOK.BRANDDELETE_API_EP

// PURCHASE API ENDPOINTS

const purchaseList = API_EP_BOOK.PURCHASELIST_API_EP
const purchaseCreate = API_EP_BOOK.PURCHASECREATE_API_EP
const purchaseDelete = API_EP_BOOK.PURCHASEDELETE_API_EP
const purchaseDropdDown = API_EP_BOOK.PURCHASEDROPDOWN_API_EP
const supplierDropDown = API_EP_BOOK.SUPPLIERDROPDWON_API_EP
const purchaseReturnsList = API_EP_BOOK.PURCHASE_RETURNS_LIST_API_EP
const purchaseReturnsCreate = API_EP_BOOK.PURCHASE_RETURNS_CREATE_API_EP
const purchaseReturnsDelete = API_EP_BOOK.PURCHASE_RETURNS_DELETE_API_EP

// SUPPPLIER API ENDPOINTS

const supplier_List = API_EP_BOOK.SUPPLIER_LIST_API_EP
const supplierCreate = API_EP_BOOK.SUPPLIERCREATE_API_EP
const supplierDelete = API_EP_BOOK.SUPPLIERDELETE_API_EP
const supplierGet = API_EP_BOOK.SUPPLIERGET_API_EP
const supplierUpdate = API_EP_BOOK.SUPPLIERUPDATE_API_EP



// inventory
const stockSummary = API_EP_BOOK.STOCKSUMMARY_API_EP
const lowStockReport = API_EP_BOOK.LOWSTOCKREPORT_API_EP

// inventory
const salesList = API_EP_BOOK.SALESLIST_API_EP
const salesCreate = API_EP_BOOK.SALESCREATE_API_EP
const salesDelete = API_EP_BOOK.SALESDELETE_API_EP
const salesReturnList = API_EP_BOOK.SALESRETURNLIST_API_EP

const salesReturnCreate = API_EP_BOOK.SALESRETURNCREATE_API_EP
const salesReturnDelete = API_EP_BOOK.SALESRETURNDELETE_API_EP

// customer
const customerpaymentlist = API_EP_BOOK.CUSTOMERPAYMENTLIST_API_EP;
const creditlist = API_EP_BOOK.CUSTOMERCREAITLIST_API_EP;

// Billing/Supplier Endpoints

const supplierlist = API_EP_BOOK.SUPPLIERLIST_API_EP;

// REPORTS API ENDPOINTS
 
const salesReport = API_EP_BOOK.SALESREPORT_API_EP;
const salesReportExport = API_EP_BOOK.SALESREPORT_EXPORT_API_EP;
const purchaseReport = API_EP_BOOK.PURCHASEREPORT_API_EP;
const purchaseReportExport = API_EP_BOOK.PURCHASEREPORT_EXPORT_API_EP;
const profitLoss = API_EP_BOOK.PROFITREPORT_API_EP;
const profitLossExport = API_EP_BOOK.PROFITREPORT_EXPORT_API_EP;
const stockValuation = API_EP_BOOK.STOCKREPORT_API_EP;
const outstandingReport = API_EP_BOOK.OUTSTANDINGREPORT_API_EP;
const outstandingReportExport = API_EP_BOOK.OUTSTANDINGREPORT_EXPORT_API_EP;
const stockValuationExport = API_EP_BOOK.STOCKREPORT_EXPORT_API_EP;


//BILLING&ACCOUNTS API ENDPOINTS
 
const invoiceList = API_EP_BOOK.INVOICELIST_API_EP
const invoiceCreate = API_EP_BOOK.INVOICREATE_API_EP
const invoiceGet = API_EP_BOOK.INVOICEGET_API_EP
const invoiceUpdate = API_EP_BOOK.INVOICEUPDATE_API_EP
const invoiceDelete = API_EP_BOOK.INVOICEDELETE_API_EP
 
const invoicePurchasesList = API_EP_BOOK.INVOICEPURCHASESLIST_API_EP

// CUSTUMERS API ENDPOINTS
const customersList = API_EP_BOOK.CUSTOMERLIST_API_EP
const customersCreate  = API_EP_BOOK.CUSTOMERSCREATE_API_EP
const customersUpdate  = API_EP_BOOK.CUSTOMERSUPDATE_API_EP
const customersGet = API_EP_BOOK.CUSTOMERGET_API_EP
const customersDelete = API_EP_BOOK.CUSTOMERDELETE_API_EP


const LoginAPI = {
  signInAPI: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(signinAPIEP, requestAPIData);
    return getResponse;
  },

  signOutAPI: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(signoutAPIEP, requestAPIData);
    return getResponse;
  },


  // PROJECT API METHODS
 
  productlist: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(productlist, requestAPIData);
    return getResponse;
  },
  productcreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(productcreate, requestAPIData);
    return getResponse;
  },
 
  productImport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(productImport, requestAPIData);
    return getResponse;
  },
  productExport: function () {
        const apiUrl = productExport.url;
        const requestAPIData = {
            url: apiUrl,
            method: productExport.method,
            authorization: productExport.authorization,
        };
        return API(requestAPIData);
    },
  // projectimg: function (apiData) {
  //   const requestAPIData = {
  //     bodyData: apiData,
  //   };
  //   const getResponse = API(projectimg, requestAPIData);
  //   return getResponse;
  // },
 
  productupdate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(productupdate, requestAPIData);
    return getResponse;
  },
 
  productget: function (id) {
    const url = productget.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: productget.method,
      authorization: productget.authorization,
    };
    return API(requestAPIData);
  },
 
  productdelete: function (id) {
    const url = productdelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: productdelete.method,
      authorization: productdelete.authorization,
    };
    return API(requestAPIData);
  },

  // PROJECT API METHODS END
 
 // CATEGORY API METHODS START
 
   categorylist: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(categoryList, requestAPIData);
    return getResponse;
  },
 
   categoryCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(categoryCreate, requestAPIData);
    return getResponse;
  },
 
  categoryDelete: function (id) {
    const url = categoryDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: categoryDelete.method,
      authorization: categoryDelete.authorization,
    };
    return API(requestAPIData);
  },
 
 
  // CATEGORY API METHODS END

  // BRAND API METHODS START
 
   brandlist: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(brandList, requestAPIData);
    return getResponse;
  },
 
   brandCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(brandCreate, requestAPIData);
    return getResponse;
  },
 
  brandDelete: function (id) {
    const url = brandDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: brandDelete.method,
      authorization: brandDelete.authorization,
    };
    return API(requestAPIData);
  },
 
 
  // BRAND API METHODS END

  // PURCHASE API METHOD START

  
   purchaselist: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(purchaseList, requestAPIData);
    return getResponse;
  },
 
     purchaseDropDown: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(purchaseDropdDown, requestAPIData);
    return getResponse;
  },
    supplierDropDown: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(supplierDropDown, requestAPIData);
    return getResponse;
  },
   purchaseCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(purchaseCreate, requestAPIData);
    return getResponse;
  },

     purchaseReturnslist: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(purchaseReturnsList, requestAPIData);
    return getResponse;
  },
 
     purchaseReturnsCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(purchaseReturnsCreate, requestAPIData);
    return getResponse;
  },
 
  purchaseDelete: function (id) {
    const url = purchaseDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: purchaseDelete.method,
      authorization: purchaseDelete.authorization,
    };
    return API(requestAPIData);
  },
 purchaseReturnsDelete: function (id) {
    const url = purchaseReturnsDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: purchaseReturnsDelete.method,
      authorization: purchaseReturnsDelete.authorization,
    };
    return API(requestAPIData);
  },


  // PURCHASE API END

  // SUPPLIER API START

supplier_list: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(supplier_List, requestAPIData);
    return getResponse;
  },
 
   supplierCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(supplierCreate, requestAPIData);
    return getResponse;
  },

     supplierUpdate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(supplierUpdate, requestAPIData);
    return getResponse;
  },
 
  supplierDelete: function (id) {
    const url = supplierDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: supplierDelete.method,
      authorization: supplierDelete.authorization,
    };
    return API(requestAPIData);
  },

    supplierGet: function (supplierId) {
        const apiUrl = supplierGet.url.replace(':id', supplierId);
        const requestAPIData = {
            url: apiUrl,
            method: supplierGet.method,
            authorization: supplierGet.authorization
        };
        return API(requestAPIData);
    },



  // inventory

  stockSummary: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(stockSummary, requestAPIData);
    return getResponse;
  },
  lowStockReport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(lowStockReport, requestAPIData);
    return getResponse;
  },

  // sales

  salesList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(salesList, requestAPIData);
    return getResponse;
  },
  salesCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(salesCreate, requestAPIData);
    return getResponse;
  },
  salesDelete: function (id) {
    const url = salesDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: salesDelete.method,
      authorization: salesDelete.authorization,
    };
    return API(requestAPIData);
  },
  salesReturnList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(salesReturnList, requestAPIData);
    return getResponse;
  },

  salesReturnCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(salesReturnCreate, requestAPIData);
    return getResponse;
  },
 
  salesReturnDelete: function (id) {
    const url = salesReturnDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: salesReturnDelete.method,
      authorization: salesReturnDelete.authorization,
    };
    return API(requestAPIData);
  },
 

  // customer

  customerpaymentlist: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(customerpaymentlist, requestAPIData);
    return getResponse;
  },


  creditlist: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(creditlist, requestAPIData);
    return getResponse;
  },


  // Billing/Supplier End Points

   supplierlist: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(supplierlist, requestAPIData);
    return getResponse;
  },


   // REPORTS API METHODS START
  salesReport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(salesReport, requestAPIData);
    return getResponse;
  },
 
  salereportExport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(salesReportExport, requestAPIData);
    return getResponse;
  },
 
  purchaseReport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(purchaseReport, requestAPIData);
    return getResponse;
  },
 
  purchaseReportExport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(purchaseReportExport, requestAPIData);
    return getResponse;
  },
 
  profitLoss: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(profitLoss, requestAPIData);
    return getResponse;
  },
 
  profitLossExport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(profitLossExport, requestAPIData);
    return getResponse;
  },
 
  stockValuation: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(stockValuation, requestAPIData);
    return getResponse;
  },
 
  stockValuationExport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(stockValuationExport, requestAPIData);
    return getResponse;
  },
 
  outstandingReport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(outstandingReport, requestAPIData);
    return getResponse;
  },
 
  outstandingReportExport: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(outstandingReportExport, requestAPIData);
    return getResponse;
  },
 
  // REPORTS API METHODS END
 
 


  // BILLING&ACCOUNTS API METHODS START
 
  invoiceList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(invoiceList, requestAPIData);
    return getResponse;
  },
 
  invoiceCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(invoiceCreate, requestAPIData);
    return getResponse;
  },
  invoiceGet: function (id) {
    const url = invoiceGet.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: invoiceGet.method,
      authorization: invoiceGet.authorization,
    };
    return API(requestAPIData);
  },
 
  invoiceUpdate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(invoiceUpdate, requestAPIData);
    return getResponse;
  },
 
  invoiceDelete: function (id) {
    const url = invoiceDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: invoiceDelete.method,
      authorization: invoiceDelete.authorization,
    };
    return API(requestAPIData);
  },
 
  invoicePurchasesList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(invoicePurchasesList, requestAPIData);
    return getResponse;
  },
 
  // BILLING&ACCOUNTS API METHODS END


  //CUSTUMERS API METHODS START
  customersCreate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(customersCreate, requestAPIData);
    return getResponse;
  },
  customersList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(customersList, requestAPIData);
    return getResponse;
  },
  customersDelete: function (id) {
    const url = customersDelete.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: customersDelete.method,
      authorization: customersDelete.authorization,
    };
    return API(requestAPIData);
  },
   customersGet: function (editId) {
    const url = customersGet.url.replace(":id", editId);
    const requestAPIData = {
      url: url,
      method: customersGet.method,
      authorization: customersGet.authorization,
    };
    return API(requestAPIData);
  },
    customersupdate: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(customersUpdate, requestAPIData);
    return getResponse;
  },

};
export default LoginAPI;
