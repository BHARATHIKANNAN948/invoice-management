import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom";
import LoginAPI from '../../api/LoginApi';
import { toast } from 'react-toastify';
import DeleteModal from '../delete_model';
import Loading from '../common/loading/loading';
import PaginationComponent from '../pagination_model';

function LowStockReport_Component() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1);
    const [recordsPerPage] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [categoryDeleteId, setCategoryDeleteId] = useState("")

    useEffect(() => {
        StockSummaryList(currentPage)
    }, [currentPage]);

    const StockSummaryList = (page) => {
        setLoading(true);

        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage,
        };

        LoginAPI.lowStockReport(apiData)
            .then((responseData) => {
                if (responseData?.apiStatus?.code === "200") {
                    setLoading(false);
                    setList(responseData?.responseData?.LowStockData || []);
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

    return (
        <>
            {/* <div class="col-12"> */}
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex justify-content-between mb-3">
                            <div className='text-start'>
                                <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Inventory<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Low Stock Report</span></h6>
                                <h5>Low Stock Report</h5>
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
                                            Current Stock
                                        </th>
                                        <th scope="col" class="text-muted">
                                           Minimum Stock
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="4" className="text-center"><Loading /></td>
                                        </tr>
                                    ) : list.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="text-center">No Data Found</td>
                                        </tr>
                                    ) : (list?.map((data, index) => (
                                        <tr key={index}>
                                            <td className='sno-col'>{(currentPage - 1) * recordsPerPage + index + 1}</td>
                                            <td class="">
                                                <span>{data.product_name}</span>
                                            </td>
                                            <td class="">{data.current_stock}</td>
                                            <td class="">{data.min_stock}</td>
                                        </tr>
                                    )))}
                                </tbody>
                            </table>

                            <div className="pagination-design mt-3">
                                <PaginationComponent
                                    currentPage={currentPage}
                                    totalPages={Math.ceil(totalRecords / recordsPerPage)}
                                    onPageChange={(page) => setCurrentPage(page)}
                                />
                            </div>
                        </div>

                        <DeleteModal
                            id="deletepopup"
                            // onConfirm={handleDelete}
                            message={
                                <>
                                    Are you sure <br />
                                    you want to delete this category?
                                </>
                            } />
                    </div>
                </div>
            {/* </div> */}
        </>
    )
}

export default LowStockReport_Component;