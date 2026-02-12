let endpoints = {
  SIGNIN: "login",
  SIGNOUT: "logout",


  PRODUCTLIST: "product/list",
  PRODUCTCREATE: "product/create",
  PRODUCTGET: "product/get/:id",
  PRODUCTACTIVE: "product/activation/1:id",
  PRODUCTUPDATE: "product/update",
  PRODUCTDELETE: "product/delete/:id",
  PRODUCTIMPORT: "product/importproduct",
  PRODUCTEXPORT: "product/sampleTemplate",

  //CUSTERMERS ENDPOINTS
  CUSTOMERSLIST:"customers/list",
  CUSTOMERSCREATE :"customers/create",
  CUSTOMERSGET :"customers/get/:id",
  CUSTOMERSUPDATE :"customers/update",
  CUSTOMERSDELETE :"customers/delete/:id",

   // CATEGORY ENDPOINTS
  CATEGORTLIST:"categories/list",
  CATEGORYCREATE :"categories/create",
  CATEGORYDELETE :"categories/delete/:id",


    // BRANDS ENDPOINTS
  BRANDLIST:"brand/list",
  BRANDCREATE :"brand/create",
  BRANDDELETE :"brand/delete/:id",

  // PURCHASE ENDPOINTS
  PURCHASELIST:"purchases/list",
  PURCHASECREATE :"purchases/create",
  PURCHASEDELETE :"purchases/delete/:id",
  SUPPLIERDROPDWON:"purchases/supplierList", 
  PURCHASEDROPDOWN :"purchases/productList",
  PURCHASE_RETURNS_LIST :"purchases/purchaseReturnList",
  PURCHASE_RETURNS_CREATE :"purchases/returnpurchases",
  PURCHASE_RETURNS_DELETE :"purchases/returnsdelete/:id",

  // SUPPLIER ENDPOINTS
  SUPPLIER_LIST: "suppliers/list",
  SUPPLIERCREATE:"suppliers/create",
  SUPPLIERUPDATE:"suppliers/update",
  SUPPLIERDELETE:"suppliers/delete/:id",
  SUPPLIERGET:"suppliers/get/:id",

  // inventory
  STOCKSUMMARY: "inventory/stockSummery",
  LOWSTOCKREPORT: "inventory/lowstock",

  // sales,
  SALESLIST: "sales/list",
  SALESCREATE: "sales/create",
  SALESDELETE: "sales/delete/:id",
  SALESRETURNLIST: "sales/returnlist",

  SALESRETURNCREATE: "sales/salesreturn",
  SALESRETURNDELETE: "sales/returndelete/:id",

  // customer,
  CUSTOMERPAYMENTLIST: "customers/list",
  CUSTOMERCREAITLIST: "customers/creditList",

  // Billing /Supplier
  SUPPLIERLIST:"suppliers/supplierPaymentList",

  // REPORTS ENDPOINTS
  SALESREPORT: "report/salesReport",
  SALESREPORT_EXPORT: "report/salesReport/export",
  PURCHASEREPORT: "report/purchaseReport",
  PURCHASEREPORT_EXPORT: "report/purchaseReport/export",
  PROFITREPORT: "report/profitLoss",
  STOCKREPORT: "report/stockValuation",
  STOCKREPORT_EXPORT: "report/stockValuation/export",
  OUTSTANDINGREPORT: "report/outstandingReport",
  OUTSTANDINGREPORT_EXPORT: "report/outstandingReport/export",

    // BILLING&ACCOUNTS ENDPOINTS
  INVOICELIST :"orders/list",
  INVOICREATE : "orders/create",
  INVOICEGET : "orders/get/:id",
  INVOICEUPDATE : "orders/update",
  INVOICEDELETE : "orders/delete/:id",
 
  INVOICEPURCHASESLIST:"/purchases/productList",



};

let API_EP_BOOK = {
  SIGNIN_API_EP: {
    url: endpoints.SIGNIN,
    method: "POST",
    authorization: false,
  },
  SIGN_OUT_API_EP: {
          url: endpoints.SIGNOUT,
           method: 'GET', 
           authorization: true  
        },


  PRODUCTLIST_API_EP: {
    url: endpoints.PRODUCTLIST,
    method: "POST",
    authorization: true,
  },
  PRODUCTCREATE_API_EP: {
    url: endpoints.PRODUCTCREATE,
    method: "POST",
    authorization: true,
  },
  PRODUCTGET_API_EP: {
    url: endpoints.PRODUCTGET,
    method: "GET",
    authorization: true,
  },
  PRODUCTACTIVE_API_EP: {
    url: endpoints.PRODUCTACTIVE,
    method: "GET",
    authorization: true,
  },
  PRODUCTUPDATE_API_EP: {
    url: endpoints.PRODUCTUPDATE,
    method: "POST",
    authorization: true,
  },
  PRODUCTIMPORT_API_EP: {
    url: endpoints.PRODUCTIMPORT,
    method: "POST",
    authorization: true,
  },
  PRODUCTEXPORT_API_EP: {
    url: endpoints.PRODUCTEXPORT,
    method: "GET",
    authorization: true,
  },
  PRODUCTDELETE_API_EP: {
    url: endpoints.PRODUCTDELETE,
    method: "DELETE",
    authorization: true,
  },

  // CATEGORT_API_ENDPOINTS
 
  CATEGORYLIST_API_EP: {
    url:endpoints.CATEGORTLIST,
    method:"POST",
    authorization:true
  },
  CATEGORYCREATE_API_EP: {
    url:endpoints.CATEGORYCREATE,
    method:"POST",
    authorization:true
  },
 CATEGORYDELETE_API_EP: {
    url: endpoints.CATEGORYDELETE,
    method: "DELETE",
    authorization: true,
  },

 // BRANDS_API_ENDPOINTS
 
  BRANDLIST_API_EP: {
    url:endpoints.BRANDLIST,
    method:"POST",
    authorization:true
  },
  BRANDCREATE_API_EP: {
    url:endpoints.BRANDCREATE,
    method:"POST",
    authorization:true
  },
 BRANDDELETE_API_EP: {
    url: endpoints.BRANDDELETE,
    method: "DELETE",
    authorization: true,
  },

 // PURCHASE_API_ENDPOINTS
 
  PURCHASELIST_API_EP: {
    url:endpoints.PURCHASELIST,
    method:"POST",
    authorization:true
  },
  PURCHASECREATE_API_EP: {
    url:endpoints.PURCHASECREATE,
    method:"POST",
    authorization:true
  },
 PURCHASEDELETE_API_EP: {
    url: endpoints.PURCHASEDELETE,
    method: "DELETE",
    authorization: true,
  },
   SUPPLIERDROPDWON_API_EP: {
    url:endpoints.SUPPLIERDROPDWON,
    method:"POST",
    authorization:true
  },
  PURCHASEDROPDOWN_API_EP: {
    url:endpoints.PURCHASEDROPDOWN,
    method:"POST",
    authorization:true
  },
   PURCHASE_RETURNS_LIST_API_EP: {
    url:endpoints.PURCHASE_RETURNS_LIST,
    method:"POST",
    authorization:true
  },
  PURCHASE_RETURNS_CREATE_API_EP: {
    url:endpoints.PURCHASE_RETURNS_CREATE,
    method:"POST",
    authorization:true
  },
   PURCHASE_RETURNS_DELETE_API_EP: {
    url: endpoints.PURCHASE_RETURNS_DELETE,
    method: "DELETE",
    authorization: true,
  },

  // SUPPLIER_API_ENDPOINTS
  SUPPLIER_LIST_API_EP: {
    url:endpoints.SUPPLIER_LIST,
    method:"POST",
    authorization:true
  },
  SUPPLIERCREATE_API_EP: {
    url:endpoints.SUPPLIERCREATE,
    method:"POST",
    authorization:true
  },
   SUPPLIERUPDATE_API_EP: {
    url:endpoints.SUPPLIERUPDATE,
    method:"POST",
    authorization:true
  },
 SUPPLIERDELETE_API_EP: {
    url: endpoints.SUPPLIERDELETE,
    method: "DELETE",
    authorization: true,
  },
   SUPPLIERGET_API_EP: {
    url: endpoints.SUPPLIERGET,
    method: "GET",
    authorization: true,
  },

  // Inventory,

  STOCKSUMMARY_API_EP: {
    url: endpoints.STOCKSUMMARY,
    method: "POST",
    authorization: true
  },
  LOWSTOCKREPORT_API_EP: {
    url: endpoints.LOWSTOCKREPORT,
    method: "POST",
    authorization: true
  },

  // Sales,

  SALESLIST_API_EP: {
    url: endpoints.SALESLIST,
    method: "POST",
    authorization: true
  },
  SALESCREATE_API_EP: {
    url: endpoints.SALESCREATE,
    method: "POST",
    authorization: true
  },
  SALESDELETE_API_EP: {
    url: endpoints.SALESDELETE,
    method: "DELETE",
    authorization: true,
  },
  SALESRETURNLIST_API_EP: {
    url: endpoints.SALESRETURNLIST,
    method: "POST",
    authorization: true
  },

  SALESRETURNCREATE_API_EP: {
    url: endpoints.SALESRETURNCREATE,
    method: "POST",
    authorization: true
  },
 
  SALESRETURNDELETE_API_EP: {
    url: endpoints.SALESRETURNDELETE,
    method: "DELETE",
    authorization: true,
  },

  // customer,

  CUSTOMERPAYMENTLIST_API_EP: {
    url: endpoints.CUSTOMERPAYMENTLIST,
    method: "POST",
    authorization: true
  },

  CUSTOMERCREAITLIST_API_EP: {
    url: endpoints.CUSTOMERCREAITLIST,
    method: "POST",
    authorization: true
  },


  // BIILING/SUPPLIER API ENDPOINTS

  SUPPLIERLIST_API_EP: {
    url:endpoints.SUPPLIERLIST,
    method:"POST",
    authorization: true
  },

    // REPORTS_API_ENDPOINTS
  SALESREPORT_API_EP: {
    url: endpoints.SALESREPORT,
    method: "POST",
    authorization: true,
  },
  SALESREPORT_EXPORT_API_EP: {
    url: endpoints.SALESREPORT_EXPORT,
    method: "POST",
    authorization: true,
  },
  PURCHASEREPORT_API_EP: {
    url: endpoints.PURCHASEREPORT,
    method: "POST",
    authorization: true,
  },
   PURCHASEREPORT_EXPORT_API_EP: {
    url: endpoints.PURCHASEREPORT_EXPORT,
    method: "POST",
    authorization: true,
  },
  PROFITREPORT_API_EP: {
    url: endpoints.PROFITREPORT,
    method: "POST",
    authorization: true,
  },
  PROFITREPORT_EXPORT_API_EP: {
    url: endpoints.PROFITREPORT,
    method: "POST",
    authorization: true,
  },
  STOCKREPORT_API_EP: {
    url: endpoints.STOCKREPORT,
    method: "POST",
    authorization: true,
  },
  STOCKREPORT_EXPORT_API_EP: {
    url: endpoints.STOCKREPORT_EXPORT,
    method: "POST",
    authorization: true,
  },
  OUTSTANDINGREPORT_API_EP: {
    url: endpoints.OUTSTANDINGREPORT,
    method: "POST",
    authorization: true,
  },
  OUTSTANDINGREPORT_EXPORT_API_EP: {
    url: endpoints.OUTSTANDINGREPORT_EXPORT,
    method: "POST",
    authorization: true,
  },

    //  BILLING&ACCOUNTS_API_ENDPOINTS
 
  INVOICELIST_API_EP: {
    url:endpoints.INVOICELIST,
    method:"POST",
    authorization:true
  },
 
  INVOICREATE_API_EP: {
    url:endpoints.INVOICREATE,
    method:"POST",
    authorization:true
  },
 
  INVOICEGET_API_EP: {
    url:endpoints.INVOICEGET,
    method:"GET",
    authorization:true
  },
 
  INVOICEUPDATE_API_EP: {
    url:endpoints.INVOICEUPDATE,
    method:"POST",
    authorization:true
  },
 
  INVOICEDELETE_API_EP: {
    url: endpoints.INVOICEDELETE,
    method: "DELETE",
    authorization: true,
  },
 
  INVOICEPURCHASESLIST_API_EP: {
    url:endpoints.INVOICEPURCHASESLIST,
    method:"POST",
    authorization:true
  },

  // CUSTOMER API METHODS 

  CUSTOMERSCREATE_API_EP: {
    url:endpoints.CUSTOMERSCREATE,
    method:"POST",
    authorization:true
  },
  CUSTOMERLIST_API_EP: {
    url:endpoints.CUSTOMERSLIST,
    method:"POST",
    authorization:true
  },
   CUSTOMERDELETE_API_EP: {
    url: endpoints.CUSTOMERSDELETE,
    method: "DELETE",
    authorization: true,
  },
   CUSTOMERGET_API_EP: {
    url: endpoints.CUSTOMERSGET,
    method: "GET",
    authorization: true,
  },
  CUSTOMERSUPDATE_API_EP: {
    url: endpoints.CUSTOMERSUPDATE,
    method: "POST",
    authorization: true,
  },
 

};

export default API_EP_BOOK;
