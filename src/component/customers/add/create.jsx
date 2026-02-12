import React, {useEffect, useState } from 'react'
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';
import { Link, useNavigate,useLocation } from "react-router-dom";

function CustomersAdd_Component() {
    const[custumerName,setCustumerName]=useState('');
    const[customerType,setcustomerType]=useState('');
    const[phoneNo,setphoneNo]=useState('');
    const[address,setaddress]=useState('');
    const[email,setemail]=useState('');
    const [loading, setLoading] = useState(false)
    const [submit, setSubmit] = useState(false)
    const navigate = useNavigate()
    const [editId, setEditId] = useState(null);
    const [editValue, setEditValue] = useState(null);
    const [urlValue, setUrlValue] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        email: "",
        customer_type: "",
    });

     const custumerCreate = (e) => {
    e.preventDefault();
    setSubmit(true);
    console.log("true");
      if (
        !formData.name ||
        !formData.phone ||
        !formData.customer_type||
        !formData.address ||
        !formData.email
    ) {
        return;
    }
 
    setLoading(true)
   let apiData = {
    // name :custumerName,
    // customer_type :customerType,
    // phone :phoneNo,
    // address :address,
    // email :email
       ...formData,
   };
 
  const apiCall = LoginAPI.customersCreate(apiData)
  apiCall
    .then((responseData) => {
        if (responseData?.apiStatus?.code === '200') {
          setLoading(false)
          setSubmit(false)
           navigate('/retail-list');
           setFormData({
                name: "",
                phone: "",
                address: "",
                email: "",
                customer_type: "",
            });
          toast.success(responseData?.apiStatus?.message);
        } else {
          toast.error(responseData?.apiStatus?.message);
          setLoading(false)
        }
      })
      .catch((error) => {
        setLoading(false)
      console.error("Customer create error:", error);
    toast.error("Something went wrong. Please try again.");
      });  
    };

  useEffect(() => {
            const queryParams = window.location.pathname;
            const myArray = queryParams.split("/");
            console.log(myArray);
        
            setUrlValue(myArray[2])
            const customerId = myArray[3];
            setEditId(customerId)
        }, [])
    useEffect(() => {
    if (editId) {
        handleCustometRetailGet(editId);
    }
    }, [editId]);

  const handleCustometRetailGet = () => {
    setLoading(true);
   
    LoginAPI.customersGet(editId)
      .then((responseData) => {
        if (responseData?.apiStatus?.code === "200") {
          setLoading(false);
          setEditValue(responseData.responseData[0]|| []);
          console.log("Edit Data:",editValue);
        } else {
          setEditId([]);
          setLoading(false);
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error fetching customer details:", error);
        toast.error("An error occurred while fetching data.");
      });
    };
    
    
const custumerUpdate = (e) => {
    e.preventDefault();
    setSubmit(true);
    
    console.log("true");
    if (!formData.name || !formData.phone || !formData.address || !formData.email || !formData.customer_type) {
      return;
    }
 
    setLoading(true)
 
   let apiData = {
    id: editId,       
    ...formData,
   };
 
  const apiCall = LoginAPI.customersupdate(apiData)
   
  apiCall
    .then((responseData) => {
        if (responseData?.apiStatus?.code === '200') {
          setLoading(false)
          setSubmit(false)
           navigate('/retail-list');
           setCustumerName("")
           setcustomerType("")
           setphoneNo("")
           setaddress("")
           setemail("")
          toast.success(responseData?.apiStatus?.message);
        } else {
          toast.error(responseData?.apiStatus?.message);
          setLoading(false)
        }
      })
      .catch((error) => {
        setLoading(false)
      console.error("Customer create error:", error);
    toast.error("Something went wrong. Please try again.");
      });  
    };

    useEffect(() => {
    if (editValue) {
        setFormData({
        name: editValue.name || "",
        phone: editValue.phone || "",
        address: editValue.address || "",
        email: editValue.email || "",
        customer_type: editValue.customer_type || "",
        });
    }
    }, [editValue]);
 

    return (
        <>
            <div class="card">
                <div class="card-body">
                    <div className='text-start'>
                        <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}>
                            <i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Customers<i class="ti ti-chevron-right"></i>
                            <span style={{ color: "gray" }}>{editValue?"Edit customer":"Add Customers"}</span></h6>
                        <h5 className="mt-2">{editValue?"Edit Customer":"Add Customer"}</h5>
                    </div>
                    <form>
                        <div className="row text-start mt-4">
                            <div class="col-md-6 mb-3">
                                <label for="exampleInputEmail1" class="form-label required-star">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    class="form-control"
                                    id="exampleInputEmail1"
                                    aria-describedby="emailHelp"
                                    placeholder="Enter the Name"
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                    value={formData.name}
                                    style={submit && formData.name.length === 0 ? { borderColor: 'red' } : {}}
                                />
                                {/* <div id="emailHelp" class="form-text text-danger">
                                    *Enter Valid Email
                                </div> */}
                                 {submit && formData.name.length === 0 && <div className="text-danger text-left">Customer name is required</div>}
                            </div>
                            
                            <div class="col-md-6 mb-3">
                                <label for="disabledSelect" class="form-label required-star">
                                    choose option
                                </label>
                                <select id="disabledSelect" class="form-select" 
                                value={formData.customer_type}
                                 onChange={(e) =>
                                        setFormData({ ...formData, customer_type: e.target.value })
                                    }
                                    style={submit && formData.customer_type.length === 0 ? { borderColor: 'red' } : {}}
                                
                                >
                                    <option value="" disabled>Select Customer Type</option>
                                    <option value="retail">Retail</option>
                                    <option value="wholesale">Wholesale</option>
                                </select>
                                 {submit && formData.customer_type.length === 0 && <div className="text-danger text-left">Customer type is required</div>}

                            </div>
                            
                            <div class="col-md-6 mb-3">
                                <label for="disabledTextInput" class="form-label required-star">
                                    Phone No
                                </label>
                                <input
                                    type="text"
                                    id="disabledTextInput"
                                    class="form-control"
                                    placeholder="Enter the Phone No"
                                     onChange={(e) =>
                                        setFormData({ ...formData, phone: e.target.value })
                                    }
                                    style={submit && formData.phone.length === 0 ? { borderColor: 'red' } : {}}
                                    value={formData.phone||""}

                                />
                                     {submit && formData.phone.length === 0 && <div className="text-danger text-left">Phone Number is required</div>}

                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="disabledTextInput" class="form-label required-star">
                                    Address
                                </label>
                                <input
                                    type="text"
                                    id="disabledTextInput"
                                    class="form-control"
                                    placeholder="Enter the Address"
                                    onChange={(e) =>
                                        setFormData({ ...formData, address: e.target.value })
                                    }
                                    style={submit && formData.address.length === 0 ? { borderColor: 'red' } : {}}
                                    value={formData.address||""}

                                />
                                 {submit && formData.address.length === 0 && <div className="text-danger text-left">Address is required</div>}
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="disabledTextInput" class="form-label required-star">
                                    Email
                                </label>
                                <input
                                    type="text"
                                    id="disabledTextInput"
                                    class="form-control"
                                    placeholder="Enter the Email"
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    style={submit && formData.email.length === 0 ? { borderColor: 'red' } : {}}
                                    value={formData.email||""}

                                />
                                 {submit && formData.email.length === 0 && <div className="text-danger text-left">Email is required</div>}
                            </div>
                            
                        </div>
                        <div class="d-flex gap-2 mt-3 justify-content-center">
                            <Link to="/retail-list">
                                <button type="submit" class="btn" style={{ backgroundColor: '#E4E6EF' }}>
                                    Cancel
                                </button>
                            </Link>
                            <button
                                type="button"
                                className={`btn ${loading ? 'btn-secondary' : 'btn-primary'}`}
                                disabled={loading}
                                onClick={editId ? custumerUpdate : custumerCreate}
                                >
                                {loading ? "Updating..." : editId ? "Update" : "Submit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default CustomersAdd_Component;