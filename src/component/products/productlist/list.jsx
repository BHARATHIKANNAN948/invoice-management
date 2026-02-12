import React, { useEffect, useRef, useState } from 'react'
import Img1 from "../../../assets/images/profile/user-3.jpg";
import Img2 from "../../../assets/images/profile/user-5.jpg";
import Img3 from "../../../assets/images/profile/user-6.jpg";
import Img4 from "../../../assets/images/profile/user-7.jpg";
import noImage from "../../../assets/images/profile/no_Image.png";
import { Link, useNavigate } from "react-router-dom";
import './index.css'
import LoginAPI from '../../../api/LoginApi';
import { baseURL } from '../../../api/api';
import Loading from '../../common/loading/loading';
import PaginationComponent from '../../pagination_model';
import { toast } from 'react-toastify';
import DeleteModal from '../../delete_model';
import './index.css'

function ProductList_Component() {
    const navigate = useNavigate();
    const [files, setFiles] = useState([]);
    const [productListData, setproductListData] = useState([]);
    const [productListView, setproductListView] = useState("");
    const [loading, setLoading] = useState(false);
    const [submit, setSubmit] = useState(false);
    const [productDeleteId, setproductDeleteId] = useState("");
    const [fileName, setFileName] = useState("");
    const [file, setFile] = useState(null);
    const fileInputRef = useRef(null);
    const handleImportFileChange = (event) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setFileName(selectedFile.name);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    const [currentPage, setCurrentPage] = useState(1);
    const [recordsPerPage] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);

    const handleProductList = (page) => {
        setLoading(true)
        const apiData = {
            pageIndex: page - 1,
            dataLength: recordsPerPage
        };
        LoginAPI.productlist(apiData)
            .then((responseData) => {
                if (responseData.apiStatus.code == '200') {
                    setLoading(false)
                    setproductListData(responseData.responseData.products)
                    setTotalRecords(responseData.responseData.totalRecordCount)
                } else {
                    if (responseData.apiStatus.code == "404") {
                        setproductListData([]);
                    }
                    // toast.error(responseData.apiStatus.message);
                    setLoading(false)
                }
            })
            .catch((error) => {
                setLoading(false);
                // handleError(error);
                console.error("Error while fetching store details:", error);
                // toast.error("An error occurred while fetching store details.");
            });
    }
    const handleDelete = () => {
        LoginAPI.productdelete(productDeleteId)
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
                    handleProductList(currentPage);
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
    const handleView = (data) => {
        if (data) {
            console.log(data)
            setproductListView(data)
        }
    }
    const handleImport = async () => {
        setSubmit(true);
        if (!file) { return }
        const formData = new FormData();
        formData.append("productFile", file);
        try {
            const response = await LoginAPI.productImport(formData);
            if (response.apiStatus?.code == "200") {
                handleProductList(currentPage)
                toast.success(response.apiStatus.message);
                setSubmit(false);
                document.getElementById("closepopup")?.click();
            } else {
                toast.error(response.apiStatus?.message || "File import failed.");
            }
        } catch (error) {
            console.error("Import Error:", error);
            // toast.error("An error occurred while importing the file.");
        }
    };
    const handleExport = async (name) => {
        try {
            let response;
            if (name === "withData") {
                response = await LoginAPI.exportStore();
            } else {
                response = await LoginAPI.productExport();
            }

            // Validate that the response is a Blob-compatible object or ArrayBuffer
            if (!response || (typeof response !== "object" && typeof response !== "string")) {
                throw new Error("Invalid file data received.");
            }

            const blob = new Blob([response], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            // Validate that blob has size
            if (blob.size === 0) {
                throw new Error("Empty file received from server.");
            }

            const today = new Date();
            const formattedDate = `${today.getMonth() + 1}-${today.getDate()}-${today.getFullYear().toString().slice(-2)}`;
            const fileName = `product_data_${formattedDate}.xlsx`;

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            // Only show toast after successful download trigger
            toast.success(`File downloaded: ${fileName}`);
        } catch (error) {
            console.error("Error downloading file:", error);
            toast.error("Failed to download the file. Please try again.");
        }
    };
    useEffect(() => {
        handleProductList(currentPage)
    }, [currentPage])
    return (
        <>
            {/* <div class="col-12"> */}
            <div class="card">
                <div class="card-body">
                    <div class="d-flex justify-content-between mb-3">
                        <div className='text-start'>
                            <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Products<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Product List</span></h6>
                            <h5>Product List</h5>
                        </div>
                        <div>
                            <button type="button" class="btn btn-primary m-1" data-bs-toggle="modal" data-bs-target="#importbtn">
                                <i class="ti ti-arrow-left"></i> Import
                            </button>
                            <Link to="/product-list/create">
                                <button type="button" class="btn btn-primary m-1">
                                    Add <i class="ti ti-plus"></i>
                                </button>
                            </Link>
                        </div>
                    </div>
                    <div class="table-responsive text-start">
                        {
                            loading ? (
                                <Loading />
                            ) : productListData.length === 0 ? (
                                <p className="table-list-nodata or-text" style={{ textAlign: "center", marginTop: "40px" }}><span>No data found</span></p>
                            ) : (
                                <>
                                    <table class="table mb-0 text-nowrap varient-table align-middle fs-3">
                                        <thead>
                                            <tr>
                                                <th scope="col" class=" text-muted text-center sno-col">
                                                    S.No
                                                </th>
                                                <th scope="col" class=" text-muted">
                                                    Product name
                                                </th>
                                                <th scope="col" class=" text-muted">
                                                    Rate
                                                </th>
                                                <th scope="col" class=" text-muted">
                                                    Quantity
                                                </th>
                                                <th scope="col" class=" text-muted">
                                                    Brand
                                                </th>
                                                <th scope="col" class=" text-muted">
                                                    Category
                                                </th>
                                                <th scope="col" class=" text-muted">
                                                    Status
                                                </th>
                                                <th scope="col" class=" text-muted action-col">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {productListData.map((listData, ind) => (
                                                <tr>
                                                    <td className="text-center align-middle sno-col" key={ind}>{(currentPage - 1) * recordsPerPage + ind + 1}</td>
                                                    <td class="">
                                                        <div class="d-flex align-items-center">
                                                            <img
                                                                src={listData.product_image ? baseURL + listData.product_image : noImage}
                                                                class="productImg"
                                                                width="40"
                                                                alt="flexy"
                                                            />
                                                            <div class="ms-3">
                                                                <h6 class="mb-0 fw-bolder">{listData.product_name}</h6>
                                                                {/* <span class="text-muted"></span> */}
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td class=" align-middle">{listData.price || '-'}</td>
                                                    <td class="text-center align-middle">{listData.current_stock || '-'}</td>
                                                    <td class=" align-middle">{listData.brand_name || '-'}</td>
                                                    <td class=" align-middle">{listData.categorie_name || '-'}</td>
                                                    <td class=" align-middle">
                                                        <span className={`badge ${listData.stock_status === "OUT OF STOCK" ? "outofstack-status"
                                                            : listData.stock_status === "IN STOCK" ? "instock-status" : ""
                                                            }`}>
                                                            {listData.stock_status}
                                                        </span>
                                                    </td>
                                                    <td className="text-dark fw-medium align-middle action-col">

                                                        <span
                                                            className="icon-btn icon-view"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#vendorview"
                                                            onClick={() => handleView(listData)}
                                                        >
                                                            <i className="ti ti-eye fs-5"></i>
                                                        </span>

                                                        <span
                                                            className="icon-btn icon-edit"
                                                            onClick={() => navigate(`/product-list/edit/${listData.product_id}`)}
                                                        >
                                                            <i className="ti ti-edit fs-5"></i>
                                                        </span>

                                                        <span
                                                            className="icon-btn icon-delete"
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#deletepopup"
                                                            onClick={() => setproductDeleteId(listData?.product_id)}
                                                        >
                                                            <i className="ti ti-trash fs-5"></i>
                                                        </span>

                                                    </td>

                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>

                                    {productListData.length > 0 && (
                                        <div className="pagination-design mt-3">
                                            <PaginationComponent
                                                currentPage={currentPage}
                                                totalPages={Math.ceil(totalRecords / recordsPerPage)}
                                                onPageChange={(page) => setCurrentPage(page)}
                                            />
                                        </div>
                                    )}


                                </>
                            )}
                    </div>

                    {/* import popup */}
                    <div class="modal fade" id="importbtn" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                        <div class="modal-dialog modal-lg">
                            <div class="modal-content">
                                <div className="modal-header d-flex justify-content-between align-items-center">
                                    {/* Left side: Title */}
                                    <h1 className="modal-title fs-5" id="exampleModalLabel">
                                        Import product
                                    </h1>

                                    {/* Right side: Buttons */}
                                    <div className="d-flex align-items-center">
                                        <button type="button" className="btn btn-primary me-2" onClick={() => handleExport("withoutData")}>
                                            <i class="ti ti-arrow-right"></i> Export
                                        </button>
                                        <button
                                            onClick={() => { setFileName(""); setSubmit(false) }}
                                            type="button"
                                            className="btn-close"
                                            data-bs-dismiss="modal"
                                            aria-label="Close"
                                        ></button>
                                    </div>
                                </div>

                                <div class="modal-body">
                                    <div className="import-upload-wrapper">
                                        {/* Left Upload Box */}
                                        <div className="import-upload-box" style={submit && !file ? { border: '1.6px dashed rgba(var(--bs-danger-rgb)' } : {}}>
                                            <div className="import-upload-icon"><i class="ti ti-upload"></i></div>

                                            <label className="import-browse-btn">
                                                Browse
                                                <input
                                                    type="file"
                                                    multiple
                                                    accept=".xlsx"
                                                    hidden
                                                    onChange={handleImportFileChange} ref={fileInputRef}
                                                />
                                            </label>

                                            <p className="import-drop-text">or drop a file here</p>
                                            <div className="d-flex justify-content-center">
                                                {/* <div className="import-file-list">
                                                    {file.map((file, index) => (
                                                        <div className="import-file-item" key={index}>
                                                            <span className="import-file-name">{file.name}</span>
                                                            <button className="import-delete-btn" onClick={() => { setFileName('') }}>
                                                                <i class="ti ti-x fs-5"></i>
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div> */}

                                                {fileName && (
                                                    <div className="import-drop-text file-name mt-2">Selected File: {fileName}</div>
                                                )}
                                            </div>

                                        </div>

                                        {/* Right Uploaded Files */}

                                    </div>
                                    {submit && !file && (
                                        <div className="text-center import-drop-text text-danger error-message-required mt-2">
                                            Excel file is required
                                        </div>
                                    )}
                                </div>
                                <div class="modal-footer justify-content-center">
                                    <button type="button" id="closepopup" class="btn" data-bs-dismiss="modal" style={{ background: "#dbdbdb" }} onClick={() => { setFileName(""); setSubmit(false) }}>Close</button>
                                    <button type="button" class="btn btn-primary" onClick={handleImport}> <i class="ti ti-arrow-left"></i> Import</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* delete popup */}
                    <DeleteModal
                        onConfirm={handleDelete}
                        loading={loading}
                        message={
                            <>
                                Are you sure <br />
                                you want to delete this product?
                            </>
                        } />
                    <div className="modal fade" id="vendorview" aria-labelledby="vendorviewLabel" aria-hidden="true">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content all-modal-content">
                                <div className="modal-header vendor-view-header">
                                    <h1 className="modal-title fs-6 mb-3 text-center" id="vendorviewLabel">Product View</h1>
                                </div>
                                <div className="p-0 modal-body text-center ">
                                    <div className="row">
                                        <div className="col-md-4 mt-n1 vendor-login-icon store-view-label">
                                            <img src={productListView.product_image ? baseURL + productListView.product_image : noImage} alt="" />
                                            <p className="p-0 mt-n4 mb-1">{productListView.product_name}</p>
                                        </div>
                                        <div className="col-md-8 mt-1">
                                            <div className="d-flex gap-3">
                                                <div className="text-start store-view-label">
                                                    <p className="mb-1">Product Name:</p>
                                                    <p className="mb-1">Rate:</p>
                                                    <p className="mb-1">Quantity:</p>
                                                    {productListView.brand_name ? <p className="mb-1">Brand:</p> : <></>}
                                                    {productListView.categorie_name ? <p className="mb-1">Category:</p> : <></>}
                                                    <p className="mb-1">Status:</p>
                                                </div>
                                                <div className="text-start store-view-label">
                                                    <p className="mb-1">{productListView.product_name ?? ""}</p>
                                                    <p className="mb-1">{productListView.price ?? ""}</p>
                                                    <p className="mb-1">{productListView.current_stock ?? ""}</p>
                                                    <p className="mb-1">{productListView.brand_name ?? ""}</p>
                                                    <p className="mb-1 ml-n2">{productListView.categorie_name ?? ""}</p>
                                                    <p className="mb-1 ml-n2">
                                                        <span className={`badge ${productListView.stock_status === "OUT OF STOCK" ? "bg-danger"
                                                            : productListView.stock_status === "IN STOCK" ? "bg-warning" : ""
                                                            }`}>
                                                            {productListView.stock_status}
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer text-end vendor-view-footer">
                                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal"
                                    // onClick={resetForm}
                                    >Close</button>
                                    {/*<button type="button" class="btn btn-primary">Save changes</button>*/}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* </div> */}
        </>
    )
}

export default ProductList_Component;