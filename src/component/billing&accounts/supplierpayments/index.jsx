import React, { useEffect } from 'react'
import { Link } from "react-router-dom";
// import "./list.css";
import { useState } from 'react';
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';
import Loading from '../../common/loading/loading';
import PaginationComponent from '../../pagination_model';


function SupplierList_Component() {

    const [expanded, setExpanded] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [customerList, setCustomerList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [recordsPerPage] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const itemsPerPage = 10;

    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const showPagination = totalItems > itemsPerPage;

    const handlePageChange = (page) => {
        setCurrentPage(page);
        setExpanded(null);
    };


    useEffect(() => {
        handleCategoryList(currentPage)
    }, [currentPage]);





    const handleCategoryList = (page) => {
        setLoading(true);

        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage,
        };

        LoginAPI.supplierlist(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code === 200) {
                    setLoading(false);
                    setCustomerList(responseData?.responseData.supplierPayment || []);
                    setTotalRecords(responseData?.responseData?.totalRecordCount || 0);
                } else {
                    setCustomerList([]);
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
    return (
        <>
            <div class="card">
                <div class="card-body">
                    <div className="text-start">
                        <h6 className="pt-2" style={{ fontSize: "15px", color: "#585555" }}>
                            <i className="ti ti-home"></i>
                            <i className="ti ti-chevron-right"></i>
                            Suppliers
                            <i className="ti ti-chevron-right"></i>
                            <span style={{ color: "gray" }}>Supplier Payment List</span>
                        </h6>
                        <h5>Supplier Payment List</h5>
                    </div>

                    {/* <div className="text-end mb-3">
                                <Link to="/supplier-list/create">
                                    <button type="button" className="btn btn-primary m-1">
                                        Add +
                                    </button>
                                </Link>
                            </div> */}


                    <div class="table-responsive text-start">
                        <table class="table mb-0 text-nowrap varient-table align-middle fs-3">
                            <thead>
                                <tr>
                                    <th scope="col" className="px-0 text-muted sno-col">S.no</th>
                                    <th scope="col" className="px-0 text-muted">Supplier</th>
                                    <th scope="col" className="px-0 text-muted">Total Purchase Amount</th>
                                    <th scope="col" className="px-0 text-muted">Total Paid Amount</th>
                                    <th scope="col" className="px-0 text-muted">Pending Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="text-center"><Loading /></td>
                                    </tr>
                                ) : customerList.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center">No Data Found</td>
                                    </tr>
                                ) : (
                                    customerList.map((item, index) => (
                                        <tr key={item.id}>
                                            <td className='sno-col'>{(currentPage - 1) * recordsPerPage + index + 1}</td>

                                            <td class="px-0 mb-0 fw-bolder">{item.supplier_name}</td>
                                            <td class="px-0 mb-0 fw-bolder">{item.total_purchase_amount}</td>
                                            <td class="px-0 mb-0 fw-bolder">{item.total_paid_amount}</td>
                                            <td class="px-0 mb-0 fw-bolder">{item.pending_amount}</td>

                                        </tr>
                                    ))
                                )}
                            </tbody>

                        </table>
                        {/* Pagination */}

                        {customerList.length > 0 && (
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
        </>
    )
}

export default SupplierList_Component;