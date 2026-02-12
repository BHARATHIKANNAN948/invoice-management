import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';
import {
    IconChevronRight,
} from "@tabler/icons-react";
import { IconChevronLeft } from "@tabler/icons-react";
import LoginAPI from "../../../api/LoginApi";
import { toast } from "react-toastify";
import DeleteModal from "../../delete_model";
import PaginationComponent from "../../pagination_model";
import Loading from "../../common/loading/loading";


function SuppliersList_Component() {
  const navigate = useNavigate();
    const [supplierList, setSupplierList] = useState([])
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1);
    const [recordsPerPage] = useState(5);
    const [totalRecords, setTotalRecords] = useState(0);
    const [supplierDeleteId, setSupplierDeleteId] = useState("")

    useEffect(() => {
        handleSupplierList(currentPage)
    }, [currentPage]);

    const handleSupplierList = (page) => {
        setLoading(true);

        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage,
        };

        LoginAPI.supplier_list(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code == "200") {
                    setLoading(false);

                    setSupplierList(responseData?.responseData?.suppliersData || []);
                    setTotalRecords(responseData?.responseData?.totalRecordCount || 0);
                } else {
                    setSupplierList([]);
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
        LoginAPI.supplierDelete(supplierDeleteId)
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
                    handleSupplierList(currentPage);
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
                                <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Supplier<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Supplier List</span></h6>
                                <h5>Supplier List</h5>
                            </div>
                            <div>
                                <Link to="/suppliers-list/create">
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
                                            Supplier Name
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Phone No
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Email
                                        </th>
                                        <th scope="col" class="text-muted">
                                            Address
                                        </th>

                                        <th scope="col" class="text-muted action-col">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="6" className="text-center"><Loading /></td>

                                        </tr>
                                    ) : supplierList.length == 0 ? <tr>
                                        <td colSpan="6" className="text-center">No Data Found</td>
                                    </tr> : (
                                        supplierList?.map((item, index) => (
                                            <tr key={item.id}>
                                                <td className="sno-col">{(currentPage - 1) * recordsPerPage + index + 1}</td>
                                                <td>{item?.supplier_name}</td>
                                                <td>{item?.phone}</td>
                                                <td>{item?.email}</td>
                                                <td>{item?.address}</td>
                                                <td class="text-dark fw-medium action-col">

                                                        <span
                                                            className="icon-btn icon-edit"
                                                            onClick={() => navigate(`/suppliers-list/edit/${item?.supplier_id}`)}
                                                        >
                                                            <i className="ti ti-edit fs-5"></i>
                                                        </span>

                                                        <span
                                                            className="icon-btn icon-delete"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#deletepopup"
                                                            onClick={() => setSupplierDeleteId(item.supplier_id)}
                                                        >
                                                            <i className="ti ti-trash fs-5"></i>
                                                        </span>
                                                    {/* <span style={{ color: "#1e68d8", cursor: "pointer" }}><i class="ti ti-eye fs-5"></i></span> */}
                                                    {/* <Link to={`/suppliers-list/edit/${item?.supplier_id}`} style={{ color: "#0b8107", cursor: "pointer", textDecoration: 'none' }}><i class="ti ti-edit fs-5 mx-2" ></i></Link> */}
                                                    {/* <span style={{ color: "#df0c0c", cursor: "pointer" }} data-bs-toggle="modal" data-bs-target="#deletepopup" onClick={() => setSupplierDeleteId(item.supplier_id)}><i class="ti ti-trash fs-5"></i></span> */}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>



                            </table>
                            {/* Pagination */}

                            {supplierList?.length > 0 && (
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

            <DeleteModal
                onConfirm={handleDelete}
                loading={loading}
                message={
                    <>
                        Are you sure <br />
                        you want to delete this supplier?
                    </>
                } />

        </>
    )
}

export default SuppliersList_Component;