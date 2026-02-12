import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';


function PurchaseReturnsCreate_Component() {
    const navigate = useNavigate()

        const [productDropDownList,setProductDropdwonList] = useState([])
 const [loading, setLoading] = useState(false)
    const [submit, setSubmit] = useState(false)

        useEffect(()=>{
            fetchPurchaseDropDownList()
        },[])

       const [formData, setFormData] = useState({
//   purchaseId: "",
  productId: "",
  quantity: "",
  returnDate: "",
  reason: ""
});


        const handleOnChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};


        const fetchPurchaseDropDownList = () => {
          const apiData = {}
          LoginAPI?.purchaseDropDown(apiData).then((res) => {
            if (res?.apiStatus?.code === '200') {
              setProductDropdwonList(res?.responseData?.products || []);
            }
          });
        };


        const purchaseReturnsCreateAndUpdate = (e) => {
            e.preventDefault();
        setSubmit(true)
        
        if(!formData.productId) {
            return
        }
        
        const apiData = {
        purchase_id :formData.purchaseId ,
        product_id : formData.productId,
        qty :formData.quantity ,
        return_date : formData.returnDate,
        reason :formData.reason ,
       
        
        }
        
         const apiCall = LoginAPI.purchaseReturnsCreate(apiData)
        
                apiCall
                    .then((responseData) => {
                        if (responseData?.apiStatus?.code == '200') {
                            setLoading(false)
                            setSubmit(false)
                            navigate('/purchase-returns-list');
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
        
        }
        
    
    return (
        <>
            <div class="card">
                <div class="card-body">
                    <div className='text-start'>
                        <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Purchase Returns List<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Purchase Returns Create</span></h6>
                        <h5>Purchase Returns Create</h5>
                    </div>

                    <form>
  <div className="row text-start mt-4">

    {/* Purchase Id */}

    {/* <div className="col-md-6 mb-3">
      <label className="form-label required-star">Purchase Id</label>
      <input
        type="text"
        className="form-control"
        name="purchaseId"
        value={formData.purchaseId}
        onChange={handleOnChange}
        placeholder="Enter Purchase Id"
        style={submit&&formData.purchaseId.length==0?{borderColor:'red'}:{}}
      />
      {submit&&formData.purchaseId.length==0?<div className='text-danger'>Purchase id is required</div>:""}
    </div> */}

    {/* Product Dropdown */}
    <div className="col-md-6 mb-3">
      <label className="form-label required-star">Product</label>

      <select
        className="form-control"
        name="productId"
        value={formData.productId}
        onChange={handleOnChange}
        style={submit&&formData.productId.length==0?{borderColor:"red"}:{}}
      >
        <option value="" disabled>Select Product</option>

        {productDropDownList?.map((item) => (
          <option key={item.product_id} value={item.product_id}>
            {item.product_name}
          </option>
        ))}

      </select>
    {submit&&formData.productId.length==0?<div className='text-danger'>Product id is required</div>:""}

    </div>

    {/* Quantity */}
    <div className="col-md-6 mb-3">
      <label className="form-label">Quantity</label>
      <input
        type="number"
        className="form-control"
        name="quantity"
        value={formData.quantity}
        onChange={handleOnChange}
        placeholder="Enter Quantity"
      />
    </div>

    {/* Return Date */}
    <div className="col-md-6 mb-3">
      <label className="form-label">Return Date</label>
      <input
        type="date"
        className="form-control"
        name="returnDate"
        value={formData.returnDate}
        onChange={handleOnChange}
        onFocus={(e) => e.target.showPicker?.()}
      />
    </div>

    {/* Reason */}
    <div className="col-md-6 mb-3">
      <label className="form-label">Reason</label>
      <input
        type="text"
        className="form-control"
        name="reason"
        value={formData.reason}
        onChange={handleOnChange}
        placeholder="Enter reason"
      />
    </div>

  </div>

  {/* Buttons */}
  <div className="d-flex gap-2 mt-3 justify-content-center">
    <Link to="/purchase-returns-list">
      <button type="button" className="btn" style={{ backgroundColor: '#E4E6EF' }}>
        Cancel
      </button>
    </Link>

    <button onClick={purchaseReturnsCreateAndUpdate} type="submit" className="btn btn-primary">
      Submit
    </button>
  </div>
</form>

                </div>
            </div>
        </>
    )
}

export default PurchaseReturnsCreate_Component;