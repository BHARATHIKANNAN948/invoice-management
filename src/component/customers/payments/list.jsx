import React, { useEffect } from 'react'
import { Link } from "react-router-dom";
// import "./list.css";
import { useState } from 'react';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';
import Loading from '../../common/loading/loading';
import PaginationComponent from '../../pagination_model';


function PaymentList_Component() {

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

        LoginAPI.customerpaymentlist(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code === "200") {
                    setLoading(false);
                    setCustomerList(responseData?.responseData?.customerData || []);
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
                    <div class="d-flex justify-content-between mb-3">
                        <div className='text-start'>
                            <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Customers<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Customer Payments</span></h6>
                            <h5>Payments List</h5>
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
                                        Customer Type
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Name
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Phone No
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Address
                                    </th>


                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="text-center"><Loading /></td>
                                    </tr>
                                ) : customerList.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center">No Data Found</td>
                                    </tr>
                                ) : (
                                    customerList?.map((item, index) => (
                                        <tr key={item.id}>
                                            <td className='sno-col'>{(currentPage - 1) * recordsPerPage + index + 1}</td>
                                            <td class="mb-0 fw-bolder">{item.customer_type || "-"}</td>
                                            <td class="mb-0 fw-bolder">{item.name}</td>
                                            <td class="mb-0 fw-bolder">{item.phone}</td>
                                            <td class="mb-0 fw-bolder">{item.address}</td>
                                            {/* <td class="text-dark fw-medium">
 
                                                    <span data-bs-toggle="modal"
                                                    onClick={()=>setCategoryDeleteId(item?.id)}
                                                        data-bs-target="#deletepopup" style={{ color: "#df0c0c", cursor: "pointer" }}><i class="ti ti-trash fs-5"></i></span>
                                                </td> */}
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



                        {/* Pagination */}
                        {/* {showPagination && (
                                <div className="d-flex justify-content-end align-items-center mt-3 mb-3">
                                    <nav>
                                        <ul className="pagination mb-0">
                                            <li
                                                className={`page-item ${currentPage === 1 ? "disabled" : ""
                                                    }`}
                                            >
                                                <button
                                                    className="page-link"
                                                    onClick={() => handlePageChange(currentPage - 1)}
                                                    disabled={currentPage === 1}
                                                >
                                                    <IconChevronLeft size={16} />
                                                </button>
                                            </li>

                                            {[...Array(totalPages)].map((_, index) => (
                                                <li
                                                    key={index + 1}
                                                    className={`page-item ${currentPage === index + 1 ? "active" : ""
                                                        }`}
                                                >
                                                    <button
                                                        className="page-link"
                                                        onClick={() => handlePageChange(index + 1)}
                                                    >
                                                        {index + 1}
                                                    </button>
                                                </li>
                                            ))}

                                            <li
                                                className={`page-item ${currentPage === totalPages ? "disabled" : ""
                                                    }`}
                                            >
                                                <button
                                                    className="page-link"
                                                    onClick={() => handlePageChange(currentPage + 1)}
                                                    disabled={currentPage === totalPages}
                                                >
                                                    <IconChevronRight size={16} />
                                                </button>
                                            </li>
                                        </ul>
                                    </nav>
                                </div>
                            )} */}
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentList_Component;