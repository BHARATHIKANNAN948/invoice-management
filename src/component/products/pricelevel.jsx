import React from 'react'
 
function PriceLevel_Component() {
    return (
        <>
            <div className="col-12">
                <div className="card">
                    <div className="card-body">
                        <div className="d-flex justify-content-between mb-3">
                            <div className='text-start'>
                                <h6 className='pt-2' style={{fontSize:"15px",color:"#585555"}}>
                                    <i className="ti ti-home"></i>
                                    <i className="ti ti-chevron-right"></i>
                                    Products
                                    <i className="ti ti-chevron-right"></i>
                                    <span style={{color:"gray"}}>Product List</span>
                                </h6>
                                <h5>Price Level</h5>
                            </div>
                        </div>
 
                        <form>
                            <div className="row text-start">
                                <div className="col-md-6 mb-4">
                                    <label className="form-label">Retail Price</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter retail price"
                                    />
                                </div>
 
                                <div className="col-md-6 mb-4">
                                    <label className="form-label">Wholesale Price</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter wholesale price"
                                    />
                                </div>
 
                             
                                <div className="col-12 mt-4 text-center">
                                    <button
                                        type="submit"
                                        className="btn btn-primary px-5"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </div>
                        </form>
 
                    </div>
                </div>
            </div>
        </>
    )
}
 
export default PriceLevel_Component;