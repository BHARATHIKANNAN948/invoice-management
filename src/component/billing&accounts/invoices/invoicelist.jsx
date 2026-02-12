import React from 'react'
import Img1 from "../../../assets/images/profile/user-3.jpg";
import Img2 from "../../../assets/images/profile/user-5.jpg";
import Img3 from "../../../assets/images/profile/user-6.jpg";
import Img4 from "../../../assets/images/profile/user-7.jpg";
import Img5 from "../../../assets/images/profile/user-8.jpg";
import { Link } from "react-router-dom";
import { useState, useEffect } from 'react';
import LoginApi from '../../../api/LoginApi';
import { toast } from 'react-toastify';
import Loading from '../../common/loading/loading';
import PaginationComponent from '../../pagination_model';
import DeleteModal from '../../delete_model';
import { useNavigate } from 'react-router-dom';
import ViewModal from '../../common/view-modal';

function InvoiceList_Component() {

    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [recordsPerPage] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);

    const [showModal, setShowModal] = useState(false);
    const [selectedData, setSelectedData] = useState(null);

    const handleView = (row) => {
        setSelectedData(row);
        setShowModal(true);
    };


    const [invoiceList, setInvoiceList] = useState([]);
    const [invoiceDeleteId, setInvoiceDeleteId] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        handleInvoiceList(currentPage);
    }, [currentPage]);

    const handleInvoiceList = (page) => {

        setLoading(true);

        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage,
        };

        LoginApi.invoiceList(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code == 200) {
                    setLoading(false);
                    setInvoiceList(responseData?.responseData?.orderDetails || []);
                    setTotalRecords(responseData?.responseData?.totalRecordCount || 0);
                } else {
                    setInvoiceList([]);
                    setLoading(false);
                    toast.error(responseData?.apiStatus?.message || "Failed to fetch data");
                }
            })
            .catch((error) => {
                setLoading(false);
                console.error("Error fetching customer details:", error);
                toast.error("An error occurred while fetching data.");
            });
    };

    const handleDelete = () => {
        LoginApi.invoiceDelete(invoiceDeleteId)
            .then((responseData) => {
                if (responseData.apiStatus.code == 200) {
                    const newTotalRecords = totalRecords - 1;
                    setTotalRecords(newTotalRecords);
                    let totalPages = Math.ceil(newTotalRecords / recordsPerPage);
                    if (currentPage > totalPages) {
                        setCurrentPage(totalPages || 1);
                    }
                    else if (currentPage < 1) {
                        setCurrentPage(1);
                    }
                    handleInvoiceList(currentPage);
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

            <div class="card">
                <div class="card-body">
                    <div class="d-flex justify-content-between mb-3">
                        <div className='text-start'>
                            <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}>
                                <i class="ti ti-home"></i>
                                <i class="ti ti-chevron-right"></i>
                                Invoices
                                <i class="ti ti-chevron-right"></i>
                                <span style={{ color: "gray" }}>Invoice List</span>
                            </h6>
                            <h5>Invoice List</h5>
                        </div>

                        <div class="text-end mb-3">
                            <Link to="/invoice-list/create">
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
                                    <th scope="col" class="px-0 text-muted sno-col">S.no</th>
                                    <th scope="col" class="px-0 text-muted">Customer</th>
                                    <th scope="col" class="px-0 text-muted">Contact No</th>
                                    <th scope="col" class="px-0 text-muted">Amount</th>
                                    <th scope="col" class="px-0 text-muted">Payment</th>
                                    <th scope="col" class="px-0 text-muted">Date</th>
                                    <th scope="col" class="px-0 text-muted action-col">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="12" className="text-center"><Loading /></td>
                                    </tr>
                                ) : invoiceList.length === 0 ? (
                                    <tr>
                                        <td colSpan="12" className="text-center">No Data Found</td>
                                    </tr>
                                ) : (
                                    invoiceList?.map((item, index) => (
                                        <tr key={index}>
                                            <td className='sno-col'>{(currentPage - 1) * recordsPerPage + index + 1}</td>

                                            <td className="px-0">
                                                <div className="d-flex align-items-center">
                                                    <div className="ms-3">
                                                        <h6 className="mb-0 fw-bolder">{item.client_name}</h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-0">{item.client_contact}</td>

                                            <td className="px-0">₹{item.grand_total}</td>

                                            <td className="px-0">
                                                Paid: ₹{item.paid} <br />
                                                Due: ₹{item.due}
                                            </td>

                                            <td className="px-0">{item.order_date.split(" ")[0]}</td>

                                            {/* <td className="px-0 text-dark fw-medium action-col">
                                                <span style={{ color: "#1e68d8", cursor: "pointer" }} onClick={() => handleView(item)}>
                                                    <i className="ti ti-eye fs-5"></i>
                                                </span>
                                                <span style={{ color: "#0b8107", cursor: "pointer" }} className="mx-2"
                                                        onClick={() => { navigate(`/invoice-list/edit/${item.order_id}`) }}>
                                                        <i className="ti ti-edit fs-5"></i>
                                                    </span>
                                                <span data-bs-toggle="modal"
                                                    onClick={() => {
                                                        setInvoiceDeleteId(item?.order_id)
                                                    }}
                                                    data-bs-target="#deletepopup" style={{ color: "#df0c0c", cursor: "pointer" }}><i class="ti ti-trash fs-5"></i></span>
                                            </td> */}
                                            <td className="text-dark fw-medium align-middle action-col">

                                                <span
                                                    className="icon-btn icon-view"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#vendorview"
                                                    onClick={() => handleView(item)}
                                                >
                                                    <i className="ti ti-eye fs-5"></i>
                                                </span>

                                                <span
                                                    className="icon-btn icon-delete"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#deletepopup"
                                                    onClick={() => {
                                                        setInvoiceDeleteId(item?.order_id)
                                                    }}
                                                >
                                                    <i className="ti ti-trash fs-5"></i>
                                                </span>

                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>

                        {invoiceList.length > 0 &&
                            <div className="pagination-design mt-3">
                                <PaginationComponent
                                    currentPage={currentPage}
                                    totalPages={Math.ceil(totalRecords / recordsPerPage)}
                                    onPageChange={(page) => setCurrentPage(page)}
                                />
                            </div>}

                    </div>

                </div>
            </div>

            <DeleteModal
                onConfirm={handleDelete}
                loading={loading}
                message={
                    <>
                        Are you sure <br />
                        you want to delete this invoice?
                    </>
                } />

            <ViewModal
                show={showModal}
                data={selectedData}
                onClose={() => setShowModal(false)}
            />

        </>
    )
}

export default InvoiceList_Component;