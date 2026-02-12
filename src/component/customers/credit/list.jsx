import React, { useEffect } from 'react'
import { Link } from "react-router-dom";
// import "./list.css";
import { useState } from 'react';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';
import Loading from '../../common/loading/loading';
import PaginationComponent from '../../pagination_model';


function CreditList_Component() {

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

        LoginAPI.creditlist(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code === "200") {
                    setLoading(false);
                    setCustomerList(responseData?.responseData?.creditCustomerData || []);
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
            {/* <div class="col-12"> */}
            <div class="card">
                <div class="card-body">
                    <div class="d-flex justify-content-between mb-3">
                        <div className='text-start'>
                            <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Customers<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Credit Customer</span></h6>
                            <h5> Credit customers List</h5>
                        </div>

                    </div>
                    <div>
                        <div class="table-responsive text-start">
                            <table class="table mb-0 text-nowrap varient-table align-middle fs-3 ">
                                <thead>
                                    <tr>
                                        <th scope="col" class="text-muted sno-col">
                                            S.no
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Name
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Phone
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Email
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Sale Type
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Credit Invoices
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Total Sales Amount
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Total Paid Amount
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Total Credit Amount
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Last Purchase Date
                                        </th>


                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="10" className="text-center"><Loading /></td>
                                        </tr>
                                    ) : customerList.length === 0 ? (
                                        <tr>
                                            <td colSpan="10" className="text-center">No Data Found</td>
                                        </tr>
                                    ) : (
                                        customerList?.map((item, index) => (
                                            <tr key={item.id}>
                                                <td className='sno-col'>{(currentPage - 1) * recordsPerPage + index + 1}</td>
                                                <td class="fw-bolder">{item.name}</td>
                                                <td class="fw-bolder">{item.phone}</td>
                                                <td class="fw-bolder">{item.email}</td>
                                                <td class="fw-bolder">{item.sale_type}</td>
                                                <td class="fw-bolder">{item.credit_invoices}</td>
                                                <td class="fw-bolder">{item.total_sales_amount}</td>
                                                <td class="fw-bolder">{item.total_paid_amount}</td>
                                                <td class="fw-bolder">{item.total_credit_amount}</td>
                                                <td class="fw-bolder">{item.last_purchase_date}</td>

                                            </tr>
                                        ))
                                    )}
                                </tbody>

                            </table>


                        </div>

                        {customerList?.length > 0 && (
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
        </>
    )
}

export default CreditList_Component;