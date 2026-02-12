import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoginAPI from "../../../api/LoginApi";
import Loading from "../../common/loading/loading";
import ConfirmModal from "../../confirm_model";
import PaginationComponent from "../../pagination_model";
import { toast } from "react-toastify";

function PurchaseReport_Component() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [recordsPerPage] = useState(10);

  // Fetch Report
  const fetchPurchaseReport = async () => {
    try {
      setLoading(true);

      const payload = {
        pageIndex: currentPage - 1,
        dataLength: recordsPerPage,
        from_date: fromDate,
        to_date: toDate,
      };

      const res = await LoginAPI.purchaseReport(payload);

      if (res?.apiStatus?.code === 200) {
        setReportData(res?.responseData?.reportData);
        setTotalRecords(res?.responseData?.totalRecordCount || 0);
        console.log("Purchase Report Data:", res.responseData);
      }
    } catch (error) {
      console.error("Error fetching report:", error);
    } finally {
      setLoading(false);
    }
  };

  // Export to Excel using Blob from API
  const exportToExcel = async () => {
    try {
      setLoading(true);

      if (!fromDate || !toDate) {
        toast.error("Please select both From Date and To Date");
        return;
      }

      const payload = {
        pageXOffset: currentPage - 1,
        dataLength: recordsPerPage,
        from_date: fromDate,
        to_date: toDate,
        export: 1,
      };

      console.log("Starting export...");

      const response = await LoginAPI.purchaseReportExport(payload);

      const blob = new Blob([response], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      if (!blob || blob.size === 0) {
        throw new Error("Received empty file from server");
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Purchase_Report_${fromDate}_to_${toDate}.xlsx`;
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

  // Call API on page load
  useEffect(() => {
    if (fromDate && toDate) {
      fetchPurchaseReport();
    }
  }, [fromDate, toDate]);

  return (
    <>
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
                <span style={{ color: "gray" }}>Purchase Reports</span>
              </h6>

              <h5>Purchase Report</h5>
            </div>

            <div>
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
          <div className="row mb-4 justify-content-center">
            <div className="col-md-4">
              <input
                type="date"
                className="form-control"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                onClick={(e) => e.target.showPicker()}
              />
            </div>
            <div className="col-md-4">
              <input
                type="date"
                className="form-control"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                onClick={(e) => e.target.showPicker()}
              />
            </div>
          </div>

          {/* Table */}
          <div className="table-responsive text-start">
            <table className="table mb-0 text-nowrap varient-table align-middle fs-3">
              <thead>
                <tr>
                  <th className="sno-col">S No</th>
                  <th>Supplier Invoice No</th>
                  <th>Purchase Date</th>
                  <th>Supplier Name</th>
                  <th>Total Qty</th>
                  <th>Total Amount</th>
                  <th>Paid Amount</th>
                  <th>Balance Amount</th>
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
                    <td colSpan="8" className="text-center">
                       <strong> No Records Found</strong> <br /> Select a date range to view the report
                    </td>
                  </tr>
                )}

                {/* Data Rows */}
                {!loading &&
                  reportData.map((item, index) => (
                    <tr key={index}>
                      <td className="sno-col">{index + 1}</td>
                      <td>{item.supplier_invoice_no || "-"}</td>
                      <td>{item.purchase_date || "-"}</td>
                      <td>{item.supplier_name || "-"}</td>
                      <td>{item.total_qty || 0}</td>
                      <td>{item.total_amount || 0}</td>
                      <td>{item.paid_amount || 0}</td>
                      <td>{item.balance_amount || 0}</td>
                    </tr>
                  ))}
              </tbody>
            </table>

            <div className="pagination-design mt-3">
              {reportData.length > 0 && (
                <PaginationComponent
                  currentPage={currentPage}
                  totalPages={Math.ceil(totalRecords / recordsPerPage)}
                  onPageChange={(page) => setCurrentPage(page)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <ConfirmModal
        id="exportConfirmModal"
        message="Are you sure you want to export the data?"
        onConfirm={exportToExcel}
      />
    </>
  );
}

export default PurchaseReport_Component;