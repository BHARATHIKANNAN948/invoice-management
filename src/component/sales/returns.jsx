import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoginAPI from "../../api/LoginApi";
import { toast } from "react-toastify";
import DeleteModal from "../delete_model";
import Loading from "../common/loading/loading";
import PaginationComponent from "../pagination_model";

function SalesReturn_Component() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);

  const [deleteId, setDeleteId] = useState("");

  useEffect(() => {
    StockSummaryList(currentPage);
  }, [currentPage]);

  const StockSummaryList = (page) => {
    setLoading(true);

    const apiData = {
      pageIndex: page - 1,
      dataLength: recordsPerPage,
    };

    LoginAPI.salesReturnList(apiData)
      .then((responseData) => {
        if (responseData?.apiStatus?.code === "200") {
          setLoading(false);
          setList(responseData?.responseData?.salesReturnData || []);
          setTotalRecords(responseData?.responseData?.totalRecordCount || 0);
        } else {
          setList([]);
          setLoading(false);
          // toast.error(responseData?.apiStatus?.message || "Failed to fetch data");
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error fetching customer details:", error);
        toast.error("An error occurred while fetching data.");
      });
  };

  const handleDelete = () => {
    LoginAPI.salesReturnDelete(deleteId)
      .then((responseData) => {
        if (responseData.apiStatus.code == "200") {
          const newTotalRecords = totalRecords - 1;
          setTotalRecords(newTotalRecords);
          let totalPages = Math.ceil(newTotalRecords / recordsPerPage);
          if (currentPage > totalPages) {
            setCurrentPage(totalPages || 1);
          } else if (currentPage < 1) {
            setCurrentPage(1);
          }
          StockSummaryList(currentPage);
          toast.success(responseData?.apiStatus?.message);
        } else {
          toast.error(responseData?.apiStatus?.message);
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error during login:", error);
        toast.error("An error occurred during login.");
      });
  };

  return (
    <>
      <div class="card">
        <div class="card-body">
          <div class="d-flex justify-content-between mb-3">
            <div className="text-start">
              <h6
                className=" pt-2"
                style={{ fontSize: "15px", color: "#585555" }}
              >
                <i class="ti ti-home"></i>
                <i class="ti ti-chevron-right"></i>Sales Returns
                <i class="ti ti-chevron-right"></i>
                <span style={{ color: "gray" }}>Sales Returns</span>
              </h6>
              <h5>Sales Returns</h5>
            </div>
            <div>
              <Link to="/sales-returns/create">
                {" "}
                <button type="button" class="btn btn-primary m-1">
                  Add +
                </button>
              </Link>
            </div>
          </div>
          <div class="table-responsive text-start">
            <table class="table mb-0 text-nowrap varient-table align-middle fs-3">
              <thead>
                <tr>
                  <th scope="col" class="text-muted sno-col">
                    S.no
                  </th>
                  <th scope="col" class="text-muted">
                    Product name
                  </th>
                  <th scope="col" class="text-muted">
                    Quantity
                  </th>
                  <th scope="col" class="text-muted">
                    Date
                  </th>
                  <th scope="col" class="text-muted">
                    Reason
                  </th>
                  <th scope="col" class="text-muted action-col">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="8" className="text-center">
                      <Loading />
                    </td>
                  </tr>
                ) : list.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center">
                      No Data Found
                    </td>
                  </tr>
                ) : (
                  list?.map((data, index) => (
                    <tr key={index}>
                      <td className="sno-col">
                        {(currentPage - 1) * recordsPerPage + index + 1}
                      </td>
                      <td class="">
                        <span>{data.product_name}</span>
                      </td>
                      <td class="">{data.return_qty || "-"}</td>
                      <td>{data.return_date || "-"}</td>
                      <td>{data.reason || "-"}</td>
                      <td class="text-dark fw-medium action-col">

                        <span
                          className="icon-btn icon-delete"
                          data-bs-toggle="modal"
                          data-bs-target="#deletepopup"
                           onClick={() => setDeleteId(data?.return_id)}
                        >
                          <i className="ti ti-trash fs-5"></i>
                        </span>
                        {/* <span style={{ color: "#df0c0c", cursor: "pointer" }}>
                          <i
                            class="ti ti-trash fs-5"
                            data-bs-toggle="modal"
                            data-bs-target="#deletepopup"
                            onClick={() => setDeleteId(data?.return_id)}
                          ></i>
                        </span> */}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {list.length > 0 && (
              <div className="pagination-design mt-3">
                <PaginationComponent
                  currentPage={currentPage}
                  totalPages={Math.ceil(totalRecords / recordsPerPage)}
                  onPageChange={(page) => setCurrentPage(page)}
                />
              </div>
            )}

          </div>

          <DeleteModal
            id="deletepopup"
            onConfirm={handleDelete}
            message={
              <>
                Are you sure <br />
                you want to delete this sales return?
              </>
            }
          />
        </div>
      </div>
    </>
  );
}

export default SalesReturn_Component;

