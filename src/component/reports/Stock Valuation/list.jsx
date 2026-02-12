import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoginAPI from "../../../api/LoginApi";
import Loading from "../../common/loading/loading";
import ConfirmModal from "../../confirm_model";
import PaginationComponent from "../../pagination_model";
import { toast } from "react-toastify";
 
function StockValuation_Component() {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
 
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
 
  // Fetch Report
  const fetchStockValuation = async () => {
    try {
      setLoading(true);
 
      const payload = {
        pageIndex: currentPage - 1,
        dataLength: recordsPerPage,
      };
 
      const res = await LoginAPI.stockValuation(payload);
 
      if (res?.apiStatus?.code == 200) {
        setReportData(res?.responseData?.reportData || []);
        setTotalRecords(res?.responseData?.totalRecordCount);
        console.log(
          "Stock Valuation Report Data:",
          res?.responseData?.totalRecordCount,
        );
      }
    } catch (error) {
      console.error("Error fetching report:", error);
    } finally {
      setLoading(false);
    }
  };
 
  // Export Excel (Call API and Download Blob)
  const exportToExcel = async () => {
    try {
      setLoading(true);
 
      const payload = {
        pageIndex: currentPage - 1,
        dataLength: recordsPerPage,
        export: 1,
      };
 
      console.log("Starting export...");
 
      const response = await LoginAPI.stockValuationExport(payload);
 
      const blob = new Blob([response], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
 
      if (!blob || blob.size === 0) {
        throw new Error("Received empty file from server");
      }
 
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Stock_Valuation_Report.xlsx`;
      document.body.appendChild(a);
      a.click();
 
      a.remove();
      window.URL.revokeObjectURL(url);
 
      console.log("File downloaded successfully!");
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("Failed to download report");
    } finally {
      setLoading(false);
    }
  };
  // Auto Load Data
  useEffect(() => {
    fetchStockValuation();
  }, [currentPage]);
 
  return (
    <>
      {/* <div className="col-12"> */}
        <div className="card">
          <div className="card-body">
            {/* Header */}
            <div className="d-flex justify-content-between mb-3">
              <div className="text-start">
                <h6
                  className="pt-2"
                  style={{ fontSize: "15px", color: "#585555" }}
                >
                  <i className="ti ti-home"></i>
                  <i className="ti ti-chevron-right"></i>
                  Reports
                  <i className="ti ti-chevron-right"></i>
                  <span style={{ color: "gray" }}>Stock Valuation</span>
                </h6>
 
                <h5>Stock Valuation Report</h5>
              </div>
 
              {/* Export Button */}
              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#exportConfirmModal"
                  disabled={loading}
                >
                  {loading ? "Exporting..." : "Export"}
                </button>
              </div>
            </div>
 
            {/* Table */}
            <div className="table-responsive text-start">
              <table className="table mb-0 text-nowrap varient-table align-middle fs-3">
                <thead>
                  <tr>
                    <th className="sno-col">S No</th>
                    <th>Product Name</th>
                    <th>Current Stock</th>
                    <th>Last Purchase Price</th>
                    <th>Stock Value</th>
                  </tr>
                </thead>
 
                <tbody>
                  {/* Loading */}
                  {loading && (
                    <tr>
                      <td colSpan="12" className="text-center">
                        <Loading />
                      </td>
                    </tr>
                  )}
 
                  {/* No Data */}
                  {!loading && reportData.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No Records Found
                      </td>
                    </tr>
                  )}
 
                  {/* Data Rows */}
                  {!loading &&
                    reportData.map((item, index) => (
                      <tr key={index}>
                        <td className="sno-col">
                          {(currentPage - 1) * recordsPerPage + index + 1}
                        </td>
                        <td>{item.product_name || "-"}</td>
                        <td>{item.current_stock || "-"}</td>
                        <td>{item.last_purchase_price || "-"}</td>
                        <td>{item.stock_value || 0}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {reportData.length > 0 && (
                <div className="pagination-design mt-3">
                  <PaginationComponent
                    currentPage={currentPage}
                    totalPages={Math.ceil(totalRecords / recordsPerPage)}
                    onPageChange={(page) => setCurrentPage(page)}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      {/* </div> */}
 
      {/* Confirm Modal */}
      <ConfirmModal
        id="exportConfirmModal"
        message="Are you sure you want to export the data?"
        onConfirm={exportToExcel}
      />
    </>
  );
}
 
export default StockValuation_Component;