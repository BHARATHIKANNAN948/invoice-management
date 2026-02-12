import React, { useEffect, useState } from 'react'
import Img1 from "../../../assets/images/profile/user-3.jpg";
import Img2 from "../../../assets/images/profile/user-5.jpg";
import Img3 from "../../../assets/images/profile/user-6.jpg";
import Img4 from "../../../assets/images/profile/user-7.jpg";
import Img5 from "../../../assets/images/profile/user-8.jpg";
import "./list.css";
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';
import PaginationComponent from '../../pagination_model';
import DeleteModal from '../../delete_model';
import { Link, useNavigate } from "react-router-dom";
import Loading from '../../common/loading/loading';
import ViewModal from '../../common/view-modal';


function RetailList_Component() {
    const [customerRetailList, setCustomerRetailList] = useState([])
    const [expanded, setExpanded] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    //   const [totalItems, setTotalItems] = useState(0);
    const itemsPerPage = 10;
    const [loading, setLoading] = useState(false)
    const [recordsPerPage] = useState(10);
    const [customerType, setCustomerType] = useState("retail");
    const [totalRecords, setTotalRecords] = useState(0);

    const [showModal, setShowModal] = useState(false);
    const [selectedData, setSelectedData] = useState(null)

    const totalPages = Math.ceil(totalRecords / itemsPerPage);
    const showPagination = totalRecords > itemsPerPage;
    const [customerId, setCustomerId] = useState("")
    const navigate = useNavigate()
    const handlePageChange = (page) => {
        setCurrentPage(page);
        setExpanded(null);
    };

    useEffect(() => {
        if (customerType) {
            handleCustometRetailList(currentPage)
        }
    }, [currentPage, customerType]);

    const handleCustometRetailList = (page) => {
        setLoading(true);

        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage,
            customer_type: customerType,
        };

        LoginAPI.customersList(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code === "200") {
                    setLoading(false);
                    setCustomerRetailList(responseData?.responseData?.customerData || []);
                    setTotalRecords(responseData?.responseData?.totalRecordCount || 0);
                } else {
                    setCustomerRetailList([]);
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
        LoginAPI.customersDelete(customerId)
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
                    handleCustometRetailList(currentPage);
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

            <div class="card">
                <div class="card-body">
                   <div class="d-flex justify-content-between align-items-center mb-3">
            <div className="text-start">
              <h6
                className=" pt-2"
                style={{ fontSize: "15px", color: "#585555" }}
              >
                <i class="ti ti-home"></i>
                <i class="ti ti-chevron-right"></i>Customers
                <i class="ti ti-chevron-right"></i>
                <span style={{ color: "gray" }}>Retail Customers</span>
              </h6>
              <h5 className="heading-wrapper">
                <span
                  className={`heading-text ${
                    customerType === "wholesale" ? "slide-in" : "slide-out"
                  }`}
                >
                  {customerType === "wholesale"
                    ? "Wholesale Customers List"
                    : "Retail Customers List"}
                </span>
              </h5>
            </div>
            <div className="containerz">
              <div className="toggle-wrapper">
                <input
                  type="checkbox"
                  id="toggle"
                  checked={customerType === "retail"}
                  onChange={(e) =>
                    setCustomerType(e.target.checked ? "retail" : "wholesale")
                  }
                />
 
                <label htmlFor="toggle" className="toggle">
                  <span className="toggle-left px-1">Wholesale</span>
                  <span className="toggle-right">Retail</span>
                  <span className="toggle-slider"></span>
                </label>
              </div>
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
                                        Email
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Phone No
                                    </th>
                                    <th scope="col" class="text-muted">
                                        Address
                                    </th>
                                    <th scope="col" class="text-muted action-col">
                                        Action
                                    </th>


                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <td colSpan="7" className="text-center"><Loading /></td>
                                ) : customerRetailList?.length === 0 ? (
                                    <td colSpan="7" className="text-center">No Data Found</td>
                                ) : (
                                    customerRetailList?.map((item, index) => (
                                        <tr key={item.id}>
                                            <td className='sno-col'>{index + 1}</td>
                                            <td>{item.customer_type}</td>
                                            <td>{item.name}</td>
                                            <td>{item.email}</td>
                                            <td>{item.phone}</td>
                                            <td>{item.address}</td>
                                            {/* <td class="text-dark fw-medium gap-5 action-col">
                                                <span style={{ color: "#1e68d8", cursor: "pointer", gap: "100px" }} onClick={() => handleView(item)}><i class="ti ti-eye fs-5 p-1"></i></span>
                                                <Link style={{ color: "#0b8107", cursor: "pointer", gap: "10px" }}
                                                    to={`/add-customer/edit/${item?.id}`}
                                                ><i class="ti ti-edit fs-5 p-1"></i></Link>
                                                <span onClick={() => setCustomerId(item?.id)} data-bs-target="#deletepopup" data-bs-toggle="modal"
                                                    style={{ color: "#df0c0c", cursor: "pointer", gap: "10px" }}><i class="ti ti-trash fs-5 p-1"></i></span>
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
                                                    className="icon-btn icon-edit"
                                                    onClick={() => navigate(`/add-customer/edit/${item?.id}`)}
                                                >
                                                    <i className="ti ti-edit fs-5"></i>
                                                </span>

                                                <span
                                                    className="icon-btn icon-delete"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#deletepopup"
                                                    onClick={() => setCustomerId(item?.id)}
                                                >
                                                    <i className="ti ti-trash fs-5"></i>
                                                </span>

                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>

                        </table>
                        {/* Pagination */}
                        {customerRetailList?.length > 0 && (
                            <div className="pagination-design mt-3">
                                <PaginationComponent
                                    currentPage={currentPage}
                                    totalPages={Math.ceil(totalPages / recordsPerPage)}
                                    onPageChange={(page) => setCurrentPage(page)}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <DeleteModal
                onConfirm={handleDelete}
                loading={loading}
                message={
                    <>
                        Are you sure <br />
                        you want to delete this customer?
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

export default RetailList_Component;