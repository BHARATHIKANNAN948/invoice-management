import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';


function BrandCreate_Component() {

    const [loading, setLoading] = useState(false)
    const [submit, setSubmit] = useState(false)
    const [brandName, setBrandName] = useState('')
    const navigate = useNavigate()


    const brandCreate = (e) => {
        e.preventDefault();
        setSubmit(true);



        if (!brandName) {
            return;
        }

        setLoading(true)


        let apiData = {
            brandName: brandName
        };

        const apiCall = LoginAPI.brandCreate(apiData)

        apiCall
            .then((responseData) => {
                if (responseData?.apiStatus?.code === '200') {
                    setLoading(false)
                    setSubmit(false)
                    navigate('/brand-list');
                    setBrandName("")
                    toast.success(responseData?.apiStatus?.message);
                } else {
                    toast.error(responseData?.apiStatus?.message);
                    setLoading(false)
                }
            })
            .catch((error) => {
                setLoading(false)
                console.error("Brand create error:", error);
                toast.error("Something went wrong. Please try again.");
            });
    };

    return (
        <>
            <div class="card">
                <div class="card-body">
                    <div className='text-start'>
                        <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Brands<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Brand Create</span></h6>
                        <h5>Brand Create</h5>
                    </div>
                    <form>
                        <div className="row justify-content-center mt-4">
                            <div className="col-md-6 mb-3 text-start">
                                <label className="form-label required-star">
                                    Brand Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your brand name"
                                    onChange={(e) => setBrandName(e.target.value)}
                                    style={submit && brandName.length === 0 ? { borderColor: 'red' } : {}}

                                />
                                {submit && brandName.length === 0 && <div className="text-danger text-left">Brand name is required</div>}

                            </div>
                        </div>

                        <div class="d-flex gap-2 mt-3 justify-content-center">
                            <Link to="/brand-list">
                                <button type="submit" class="btn" style={{ backgroundColor: '#E4E6EF' }}>
                                    Cancel
                                </button>
                            </Link>
                            <button type="submit" onClick={brandCreate} class="btn btn-primary">
                                {loading ? "Submitting..." : "Submit"}                                </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default BrandCreate_Component;