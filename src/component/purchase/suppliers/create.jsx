import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';


function SuppliersCreate_Component() {

    const navigate = useNavigate()
     const [loading, setLoading] = useState(false)
        const [submit, setSubmit] = useState(false)
    let regexValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i
     const [urlValue,setUrlValue] = useState("")
       const [editId,setEditId] = useState("")

       useEffect(() => {
    const queryParams = window.location.pathname;
    const myArray = queryParams.split("/");
    console.log(myArray);
    
    setUrlValue(myArray[2])
    const supplierId = myArray[3];
    setEditId(supplierId)
  }, [])

    useEffect(() => {
  if (editId) {
    handleGetSupplier(editId);
  }
}, [editId]);



           const [formData, setFormData] = useState({
      supplierName: "",
      phone: "",
      email: "",
      address: ""
    });

           const handleOnChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};
    
const supplierCreate = (e) => {
    e.preventDefault()
    setSubmit(true)

  if (!formData.supplierName) return;

  if (!formData.email) return;

  if (!regexValidation.test(formData.email)) return;

    const apiData = {
         ...(urlValue === "edit" && { supplier_id: editId }),
        supplier_name:formData.supplierName,
        phone:formData.phone,
        email:formData.email,
        address:formData.address
    }

    //  const apiCall = LoginAPI.supplierCreate(apiData)
      const apiCall = urlValue === "create"
    ? LoginAPI.supplierCreate(apiData)
    : LoginAPI.supplierUpdate(apiData);

        
                apiCall
                    .then((responseData) => {
                        if (responseData?.apiStatus?.code == '200') {
                            setLoading(false)
                            setSubmit(false)
                            navigate('/suppliers-list');
                            toast.success(responseData?.apiStatus?.message);
                        } else {
                            toast.error(responseData?.apiStatus?.message);
                            setLoading(false)
                        }
                    })
                    .catch((error) => {
                        setLoading(false)
                        console.error("Supplier create error:", error);
                        toast.error("Something went wrong. Please try again.");
                    });

}


 const handleGetSupplier = (supplirId) => {
      LoginAPI.supplierGet(supplirId)
         .then((responseData) => {
            console.log(responseData);
            
            if (responseData?.apiStatus?.code === '200') {
        const supplier = responseData?.responseData;

  
         
 setFormData({
    supplierName: supplier?.[0].supplier_name || '',
    phone:supplier?.[0].phone||'',
    email:supplier?.[0].email||"",
    address:supplier?.[0].address||''
    
  });;
      } else {
        toast.error(responseData?.message);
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
                    <div className='text-start'>
                        <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Supplier List<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Supplier {urlValue=="Create"?"Create":"Edit"}</span></h6>
                        <h5>Supplier {urlValue=="Create"?"Create":"Edit"}</h5>
                    </div>

                  <form >
  <div className="row text-start mt-4">

    {/* Supplier Name */}
    <div className="col-md-6 mb-3">
      <label className="form-label required-star">Supplier Name</label>
      <input
        type="text"
        className="form-control"
        name="supplierName"
        value={formData.supplierName}
        onChange={handleOnChange}
        placeholder="Enter the Supplier Name"
        style={submit&&formData.supplierName.length==0?{borderColor:'red'}:{}}
      />
      {submit&&formData.supplierName.length==0?<div className='text-danger'>Supplier name is required</div>:""}
    </div>

    {/* Phone */}
    <div className="col-md-6 mb-3">
      <label className="form-label">Phone No</label>
      <input
        type="tel"
        className="form-control"
        name="phone"
        value={formData.phone}
        onChange={handleOnChange}
        maxLength={12}
        placeholder="Enter the Phone No"
      />
    </div>

    {/* Email */}
    <div className="col-md-6 mb-3">
      <label className="form-label required-star">Email</label>
      <input
        type="email"
        className="form-control"
        name="email"
        value={formData.email}
        onChange={handleOnChange}
        placeholder="Enter the Email"
       style={submit &&  !regexValidation.test(formData.email)
                          ? { borderColor: "red" }
                          : {}}
      />
       {submit && formData.email.trim() === "" && (
    <div className="text-danger">Email is required</div>
  )}

  {submit &&
    formData.email.trim() !== "" &&
    !regexValidation.test(formData.email) && (
      <div className="text-danger">Invalid email format</div>
  )}
    </div>

    {/* Address */}
    <div className="col-md-6 mb-3">
      <label className="form-label">Address</label>
      <input
        type="text"
        className="form-control"
        name="address"
        value={formData.address}
        onChange={handleOnChange}
        placeholder="Enter the Address"
      />
    </div>

  </div>

  {/* Buttons */}
  <div className="d-flex gap-2 mt-3 justify-content-center">
    <Link to="/suppliers-list">
      <button type="button" className="btn" style={{ backgroundColor: '#E4E6EF' }}>
        Cancel
      </button>
    </Link>

    <button type="submit" onClick={supplierCreate} className="btn btn-primary">
      {urlValue=="create"?"Create":"Update"}
    </button>
  </div>
</form>

                </div>
            </div>
        </>
    )
}

export default SuppliersCreate_Component;