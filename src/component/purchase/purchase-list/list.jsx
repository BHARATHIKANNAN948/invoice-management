import React, { useEffect } from 'react'
import Img1 from "../../../assets/images/profile/user-3.jpg";
import Img2 from "../../../assets/images/profile/user-5.jpg";
import Img3 from "../../../assets/images/profile/user-6.jpg";
import Img4 from "../../../assets/images/profile/user-7.jpg";
import Img5 from "../../../assets/images/profile/user-8.jpg";
import { Link } from "react-router-dom";
import "./toggle.css"
import { useState } from 'react';
import {
    IconChevronRight,
} from "@tabler/icons-react";
import { IconChevronLeft } from "@tabler/icons-react";
import { toast } from 'react-toastify';
import LoginAPI from '../../../api/LoginApi';
import PaginationComponent from '../../pagination_model';
import DeleteModal from '../../delete_model';
import Loading from '../../common/loading/loading';
import ViewModal from '../../common/view-modal';


function PurchaseList_Component() {

    const [purchaseList, setPurchaseList] = useState([])
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1);
    const [recordsPerPage] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [purchaseDeleteId, setPurchaseDeleteId] = useState("")
    const [showModal, setShowModal] = useState(false);
    const [selectedData, setSelectedData] = useState(null);

    useEffect(() => {
        handlePurchaseList(currentPage)
    }, [currentPage]);

    const handlePurchaseList = (page) => {
        setLoading(true);

        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage,
        };

        LoginAPI.purchaselist(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code === "200") {
                    setLoading(false);

                    setPurchaseList(responseData?.responseData?.purchases || []);
                    setTotalRecords(responseData?.responseData?.totalRecords || 0);
                } else {
                    setPurchaseList([]);
                    setLoading(false);
                    // toast.error(responseData?.apiStatus?.message || "Failed to fetch data");
                }
            })
            .catch((error) => {
                setLoading(false);
                console.error("Error fetching brands details:", error);
                toast.error("An error occurred while fetching data.");
            });
    };

    const handleDelete = () => {
        LoginAPI.purchaseDelete(purchaseDeleteId)
            .then((responseData) => {
                if (responseData.apiStatus.code === '200') {
                    const newTotalRecords = totalRecords - 1;
                    setTotalRecords(newTotalRecords);
                    let totalPages = Math.ceil(newTotalRecords / recordsPerPage);
                    if (currentPage > totalPages) {
                        setCurrentPage(totalPages || 1);
                    }
                    else if (currentPage < 1) {
                        setCurrentPage(1);
                    }
                    handlePurchaseList(currentPage);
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

    const handleView = (row) => {
        setSelectedData(row);
        setShowModal(true);
    };



    return (
        <>
            {/* <div class="col-12"> */}
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex justify-content-between mb-3">
                            <div className='text-start'>
                                <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Purchase<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Purchase List</span></h6>
                                <h5>Purchase List</h5>
                            </div>
                            <div>
                                <Link to="/purchase-list/create">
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
                                            Purchase Id
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Purchase Date
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Supplier Invoice No
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Supplier Name
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Total Amount
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Paid Amount
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Balance Amount
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Total Items
                                        </th>

                                        <th scope="col" class="text-muted action-col">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="10" className="text-center"><Loading /></td>
                                        </tr>
                                    ) : purchaseList.length === 0 ? (
                                        <tr>
                                            <td colSpan="10" className="text-center">No Data Found</td>
                                        </tr>
                                    ) : (
                                        purchaseList?.map((item, index) => (
                                            <tr key={item.id}>
                                                <td className='sno-col'>{(currentPage - 1) * recordsPerPage + index + 1}</td>
                                                <td>{item?.purchase_id || '-'}</td>
                                                <td>{item?.purchase_date || '-'}</td>
                                                <td>{item?.supplier_invoice_no || '-'}</td>
                                                <td>{item?.supplier_name || '-'}</td>
                                                <td>{item?.total_amount || '-'}</td>
                                                <td>{item?.paid_amount || '-'}</td>
                                                <td>{item?.balance_amount || '-'}</td>
                                                <td>{item?.total_items || '-'}</td>
                                                <td class="text-dark fw-medium action-col">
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
                                                          onClick={() => setPurchaseDeleteId(item.purchase_id)}
                                                        >
                                                            <i className="ti ti-trash fs-5"></i>
                                                        </span>
                                                    {/* <span style={{ color: "#1e68d8", cursor: "pointer" }} onClick={() => handleView(item)}><i class="ti ti-eye fs-5 mx-2"></i></span> */}
                                                    {/* <span style={{ color: "#0b8107", cursor: "pointer" }}><i class="ti ti-edit fs-5"></i></span> */}
                                                    {/* <span style={{ color: "#df0c0c", cursor: "pointer" }} data-bs-toggle="modal" data-bs-target="#deletepopup" onClick={() => setPurchaseDeleteId(item.purchase_id)}><i class="ti ti-trash fs-5"></i></span> */}
                                                </td>
                                            </tr>
                                        )
                                        ))
                                    }

                                </tbody>



                            </table>
                            {/* Pagination */}




                        </div>
                        {purchaseList.length > 0 && (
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
            {/* </div> */}


            <DeleteModal
                onConfirm={handleDelete}
                loading={loading}
                message={
                    <>
                        Are you sure <br />
                        you want to delete this purchase?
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

export default PurchaseList_Component;