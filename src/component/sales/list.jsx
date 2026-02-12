import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom";
import LoginAPI from '../../api/LoginApi';
import { toast } from 'react-toastify';
import DeleteModal from '../delete_model';
import Loading from '../common/loading/loading';
import PaginationComponent from '../pagination_model';
import ViewModal from '../common/view-modal';

function SalesList_Component() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1);
    const [recordsPerPage] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [categoryDeleteId, setCategoryDeleteId] = useState("")
    const [showModal, setShowModal] = useState(false);
    const [selectedData, setSelectedData] = useState(null);
    useEffect(() => {
        StockSummaryList(currentPage)
    }, [currentPage]);




    const handleView = (row) => {
        setSelectedData(row);
        setShowModal(true);
    };


    const StockSummaryList = (page) => {
        setLoading(true);

        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage,
        };

        LoginAPI.salesList(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code === "200") {
                    setLoading(false);
                    setList(responseData?.responseData?.salesData || []);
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
        LoginAPI.salesDelete(categoryDeleteId)
            .then((responseData) => {
                if (responseData.apiStatus.code == '200') {
                    const newTotalRecords = totalRecords - 1;
                    setTotalRecords(newTotalRecords);
                    let totalPages = Math.ceil(newTotalRecords / recordsPerPage);
                    if (currentPage > totalPages) {
                        setCurrentPage(totalPages || 1);
                    }
                    else if (currentPage < 1) {
                        setCurrentPage(1);
                    }
                    StockSummaryList(currentPage);
                    toast.success(responseData?.apiStatus?.message);
                } else {
                    toast.error(responseData?.apiStatus?.message);
                }
            })
            .catch((error) => {
                setLoading(false)
                console.error("Error during login:", error);
                toast.error("An error occurred during login.");
            });
    };

    return (
        <>
            {/* <div class="col-12"> */}
            <div class="card">
                <div class="card-body">
                    <div class="d-flex justify-content-between mb-3">
                        <div className='text-start'>
                            <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Sales<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Sales List</span></h6>
                            <h5>Sales List</h5>
                        </div>
                        <div>
                            <Link to="/sales-list/create">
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
                                        Customer name
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Sales date
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Sales type
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Total amount
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Paid amount
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Balance amount
                                    </th>
                                    <th scope="col" class="text-muted action-col">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="8" className="text-center"><Loading /></td>
                                    </tr>
                                ) : list.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="text-center">No Data Found</td>
                                    </tr>
                                ) : (list?.map((data, index) => (
                                    <tr key={index}>
                                        <td className='sno-col'>{(currentPage - 1) * recordsPerPage + index + 1}</td>
                                        <td class="">
                                            <span>{data.customer_name || '-'}</span>
                                        </td>
                                        <td class="">{data.sale_date}</td>
                                        <td class="">{data.sale_type}</td>
                                        <td class="">{data.total_amount}</td>
                                        <td>{data.paid_amount || "-"}</td>
                                        <td>{data.balance_amount || "-"}</td>
                                        <td class="px-0 text-dark fw-medium action-col">
                                            <span
                                                className="icon-btn icon-view"
                                                data-bs-toggle="modal"
                                                data-bs-target="#vendorview"
                                               onClick={() => handleView(data)}
                                            >
                                                <i className="ti ti-eye fs-5"></i>
                                            </span>

                                            {/* <span
                                                className="icon-btn icon-edit"
                                                onClick={() => navigate(`/product-list/edit/${listData.product_id}`)}
                                            >
                                                <i className="ti ti-edit fs-5"></i>
                                            </span> */}

                                            <span
                                                className="icon-btn icon-delete"
                                                data-bs-toggle="modal"
                                                data-bs-target="#deletepopup"
                                                onClick={() => setCategoryDeleteId(data?.sale_id)}
                                            >
                                                <i className="ti ti-trash fs-5"></i>
                                            </span>
                                            {/* <span style={{ color: "#1e68d8", cursor: "pointer" }} onClick={() => handleView(data)}><i class="ti ti-eye fs-5 mx-2"></i></span> */}
                                            {/* <span data-bs-toggle="modal"
                                                onClick={() => setCategoryDeleteId(data?.sale_id)}
                                                data-bs-target="#deletepopup" style={{ color: "#df0c0c", cursor: "pointer" }}><i class="ti ti-trash fs-5"></i></span> */}
                                        </td>
                                    </tr>
                                )))}
                            </tbody>
                        </table>

                        {list?.length > 0 && (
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
                                you want to delete this sales data?
                            </>
                        } />

                    <ViewModal
                        show={showModal}
                        data={selectedData}
                        onClose={() => setShowModal(false)}
                    />
                </div>
            </div>
            {/* </div> */}
        </>
    )
}

export default SalesList_Component;