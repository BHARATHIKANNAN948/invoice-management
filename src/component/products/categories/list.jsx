import React, { useEffect, useState } from 'react'
import Img1 from "../../../assets/images/profile/user-3.jpg";
import Img2 from "../../../assets/images/profile/user-5.jpg";
import Img3 from "../../../assets/images/profile/user-6.jpg";
import Img4 from "../../../assets/images/profile/user-7.jpg";
import Img5 from "../../../assets/images/profile/user-8.jpg";
import { Link } from "react-router-dom";
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';
import DeleteModal from '../../delete_model';
import PaginationComponent from '../../pagination_model';
import Loading from '../../common/loading/loading.jsx';

function CategoryList_Component() {

    const [categoryList, setCategoryList] = useState([])
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1);
    const [recordsPerPage] = useState(5);
    const [totalRecords, setTotalRecords] = useState(0);
    const [categoryDeleteId, setCategoryDeleteId] = useState("")


    useEffect(() => {
        handleCategoryList(currentPage)
    }, [currentPage]);

    const handleCategoryList = (page) => {
        setLoading(true);

        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage,
        };

        LoginAPI.categorylist(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code === "200") {
                    setLoading(false);
                    setCategoryList(responseData?.responseData?.categoryData || []);
                    setTotalRecords(responseData?.responseData?.totalRecordCount || 0);
                } else {
                    setCategoryList([]);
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
        LoginAPI.categoryDelete(categoryDeleteId)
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
                    handleCategoryList(currentPage);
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
                            <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Products<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Category List</span></h6>
                            <h5>Category</h5>
                        </div>
                        <div>
                            <Link to="/category-list/create">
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
                                    <th scope="col" class="px-0 text-muted sno-col">
                                        S.no
                                    </th>
                                    <th scope="col" class="px-0 text-muted">
                                        Category Name
                                    </th>

                                    <th scope="col" class="px-0 text-muted action-col">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="3" className="text-center"><Loading /></td>
                                    </tr>
                                ) : categoryList.length === 0 ? (
                                    <tr>
                                        <td colSpan="3" className="text-center">No Data Found</td>
                                    </tr>
                                ) : (
                                    categoryList?.map((item, index) => (
                                        <tr key={item.id}>
                                            <td className="sno-col">{(currentPage - 1) * recordsPerPage + index + 1}</td>
                                            <td class="px-0 mb-0 fw-bolder">{item.categorie_name}</td>
                                            <td class="px-0 text-dark fw-medium action-col">
                                                <span
                                                    className="icon-btn icon-delete"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#deletepopup"
                                                    onClick={() => setCategoryDeleteId(item?.id)}
                                                >
                                                    <i className="ti ti-trash fs-5"></i>
                                                </span>
                                                {/* <span data-bs-toggle="modal"
                                                    onClick={() => setCategoryDeleteId(item?.id)}
                                                    data-bs-target="#deletepopup" style={{ color: "#df0c0c", cursor: "pointer" }}><i class="ti ti-trash fs-5"></i></span> */}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>


                        </table>

                        {categoryList.length > 0 && (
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
                        you want to delete this category?
                    </>
                } />


        </>
    )
}

export default CategoryList_Component;