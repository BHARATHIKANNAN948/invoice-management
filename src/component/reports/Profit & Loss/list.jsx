import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoginAPI from "../../../api/LoginApi";
import Loading from "../../common/loading/loading";
import ConfirmModal from "../../confirm_model";
import PaginationComponent from "../../pagination_model";
import { toast } from "react-toastify";
// import { saveAs } from "file-saver";

function ProfitLoss_Component() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [dataLength, setDataLength] = useState(10);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [recordsPerPage] = useState(10);
  // Fetch Report
  const fetchProfitLossReport = async () => {
    try {
      setLoading(true);

      const payload = {
        from_date: fromDate,
        to_date: toDate,
        export: 0,
        pageIndex,
        dataLength,
      };

      const res = await LoginAPI.profitLoss(payload);

      if (res?.apiStatus?.code === "200") {
        setReportData(res?.responseData?.profitLossList);
        setTotalRecords(res?.responseData?.totalRecords || 0);
        console.log("Profit Loss Report Data:", res.responseData);
      }
    } catch (error) {
      console.error("Error fetching report:", error);
    } finally {
      setLoading(false);
    }
  };

  const exportToExcel = async () => {
    try {
      setLoading(true);

      if (!fromDate || !toDate) {
        toast.error("Please select both From Date and To Date");
        return;
      }

      const payload = {
        from_date: fromDate,
        to_date: toDate,
        export: 1,
      };

      console.log("Starting export...");

      const response = await LoginAPI.profitLossExport(payload);

      const blob = new Blob([response], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      if (!blob || blob.size === 0) {
        throw new Error("Received empty file from server");
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Sales_Report_${fromDate}_to_${toDate}.xlsx`;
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
      fetchProfitLossReport();
    }
  }, [fromDate, toDate, pageIndex, dataLength]);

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
                <span style={{ color: "gray" }}>Profit Loss Reports</span>
              </h6>

              <h5>Profit Loss Report</h5>
            </div>
            <div>
              <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#exportConfirmModal"
              >
                Export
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
                  <th className="sno-col">S No </th>
                  <th>Product Name</th>
                  <th>Total Sold Quantity</th>
                  <th>Total sales Amount</th>
                  <th>Total Purchase Amount</th>
                  <th>Profit Loss</th>
                  <th>Profit or Loss</th>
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
                    <tr>
                      <td className="sno-col">{index + 1}</td>
                      <td>{item.product_name || "-"}</td>
                      <td>{item.total_sold_quantity || 0}</td>
                      <td>{item.total_sales_amount || 0}</td>
                      <td>{item.total_purchase_amount || 0}</td>
                      <td>{item.profit_loss || 0}</td>
                      <td>{item.profit_or_loss || 0}</td>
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

export default ProfitLoss_Component;