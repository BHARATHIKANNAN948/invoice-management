import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import './purchase.css'
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';


function PurchaseCreate_Component() {

    const navigate = useNavigate()

    const [purchaseDropDownList,setPurchaseDropdwonList] = useState([])
    const [supplierDropDownList,setSupplierDropdwonList] = useState([])
 const [loading, setLoading] = useState(false)
    const [submit, setSubmit] = useState(false)

    useEffect(()=>{
fetchSupplierDropDownList()
fetchPurchaseDropDownList()
    },[])

const [formData, setFormData] = useState({
  supplierId: "",
  purchaseDate: "",
  invoiceNo: "",
  supplierName: "",
  totalAmount: "",
  paidAmount: "",
  balanceAmount: "",
  items: [
    { product_id: "", qty: "", cost_price: "" }
  ]
});


const handleOnChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};


const handleItemChange = (index, e) => {
  const { name, value } = e.target;

  const updatedItems = [...formData.items];
  updatedItems[index][name] = value;

  setFormData({
    ...formData,
    items: updatedItems
  });
};


const addItem = () => {
  setFormData((prev) => ({
    ...prev,
    items: [
      ...prev.items,
      { product_id: "", qty: "", cost_price: "" }
    ]
  }));
};



const removeItem = (index) => {
  setFormData((prev) => ({
    ...prev,
    items: prev.items.filter((_, i) => i !== index)
  }));
};



const fetchPurchaseDropDownList = () => {
  const apiData = {}
  LoginAPI?.purchaseDropDown(apiData).then((res) => {
    if (res?.apiStatus?.code === '200') {
      setPurchaseDropdwonList(res?.responseData?.products || []);
    }
  });
};

const fetchSupplierDropDownList = () => {
  const apiData = {}
  LoginAPI?.supplierDropDown(apiData).then((res) => {
    if (res?.apiStatus?.code === '200') {
      setSupplierDropdwonList(res?.responseData?.supplierData || []);
      console.log(res?.responseData?.supplierData);
      
    }
  });
};


const purchaseCreateAndUpdate = (e) => {
    e.preventDefault();
setSubmit(true)

if(!formData.purchaseDate || !formData.invoiceNo) {
    return
}

const apiData = {
supplier_id :formData.supplierId ,
supplier_invoice_no : formData.invoiceNo,
purchase_date :formData.purchaseDate ,
total_amount : formData.totalAmount,
paid_amount :formData.paidAmount ,
balance_amount : formData.balanceAmount,
items :formData.items

}

 const apiCall = LoginAPI.purchaseCreate(apiData)

        apiCall
            .then((responseData) => {
                if (responseData?.apiStatus?.code === '200') {
                    setLoading(false)
                    setSubmit(false)
                    navigate('/purchase-list');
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
                        <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Purchase<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>New Purchase</span></h6>
                        <h5>Purchase Create</h5>
                    </div>
                    <form>


                       <div className="row text-start mt-4">

  <div className="col-md-6 mb-3">
    <label className="form-label">Supplier Id</label>
    <select
      className="form-control"
      name="supplierId"
      value={formData.supplierId}
      onChange={handleOnChange}
    >
      <option value="" disabled>Select Supplier</option>
  {supplierDropDownList?.map((item) => (
  <option key={item.supplier_id} value={item.supplier_id}>
    {item.supplier_name}
  </option>
))}

    </select>
  </div>

  <div className="col-md-6 mb-3">
    <label className="form-label required-star">Purchase Date</label>
    <input
      type="date"
      className="form-control"
      name="purchaseDate"
      value={formData.purchaseDate}
      onChange={handleOnChange}
onClick={(e) => e.target.showPicker?.()}
style={submit && formData.purchaseDate.length==0?{borderColor:'red'}:{}}
    />
    {submit&&formData.purchaseDate.length==0?<div className='text-danger'>Purchase date is required</div>:""}
  </div>

  <div className="col-md-6 mb-3">
    <label className="form-label required-star">Supplier Invoice No</label>
    <input
      type="text"
      className="form-control"
      name="invoiceNo"
      placeholder="Enter Supplier Invoice No"
      value={formData.invoiceNo}
      onChange={handleOnChange}
      style={submit && formData.invoiceNo.length==0?{borderColor:'red'}:{}}

    />
    {submit&&formData.invoiceNo.length==0?<div className='text-danger'>Supplier invoice no is required</div>:""}

  </div>

  <div className="col-md-6 mb-3">
    <label className="form-label">Supplier Name</label>
    <input
      type="text"
      className="form-control"
      name="supplierName"
      placeholder="Enter Supplier Name"
      value={formData.supplierName}
      onChange={handleOnChange}
    />
  </div>

  <div className="col-md-4 mb-3">
    <label className="form-label">Total Amount</label>
    <input
      type="number"
      className="form-control"
      name="totalAmount"
      value={formData.totalAmount}
      onChange={handleOnChange}
    />
  </div>

  <div className="col-md-4 mb-3">
    <label className="form-label">Paid Amount</label>
    <input
      type="number"
      className="form-control"
      name="paidAmount"
      value={formData.paidAmount}
      onChange={handleOnChange}
    />
  </div>

  <div className="col-md-4 mb-3">
    <label className="form-label">Balance Amount</label>
    <input
      type="number"
      className="form-control"
      name="balanceAmount"
      value={formData.balanceAmount}
      onChange={handleOnChange}
    />
  </div>

  <h5 className="mt-4 mb-4">Items</h5>

 {formData.items.map((item, index) => (
        <div className="row mb-3 align-items-end" key={index}>

          {/* equal width columns */}
          <div className="col">
            <label className="form-label">Product Id</label>
            <select
              className="form-control"
              name="product_id"
              value={item.product_id}
              onChange={(e) => handleItemChange(index, e)}
            >
              <option value="" disabled>Select</option>
              {purchaseDropDownList.map((p) => (
                <option key={p.product_id} value={p.product_id}>
                  {p.product_name}
                </option>
              ))}
            </select>
          </div>

          <div className="col">
             <label className="form-label">Quantity</label>
            <input
              type="number"
              className="form-control"
              name="qty"
              placeholder="Qty"
              value={item.quantity}
              onChange={(e) => handleItemChange(index, e)}
            />
          </div>

          <div className="col">
             <label className="form-label">Cost Price</label>
            <input
              type="number"
              className="form-control"
              name="cost_price"
              placeholder="Cost"
              value={item.costPrice}
              onChange={(e) => handleItemChange(index, e)}
            />
          </div>

          {/* button auto width */}
         <div className="col-md-1 d-flex gap-2">
                  {index === 0 ? (
                    formData.items.length === 1 ? (
                      <i
                        className="ti ti-plus fs-4 icon-btn icon-add"
                        onClick={addItem}
                      ></i>
                    ) : (
                      <i
                        className="ti ti-minus fs-4 icon-btn icon-remove"
                        onClick={() => removeItem(index)}
                      ></i>
                    )
                  ) : (
                    <>
                      <i
                        className="ti ti-plus fs-4 icon-btn icon-add"
                        onClick={addItem}
                      ></i>
 
                      <i
                        className="ti ti-minus fs-4 icon-btn icon-remove"
                        onClick={() => removeItem(index)}
                      ></i>
                    </>
                  )}
                </div>

        </div>
      ))}


</div>



                        <div class="d-flex gap-2 mt-3 justify-content-center">
                            <Link to="/purchase-list">
                                <button type="submit" class="btn" style={{ backgroundColor: '#E4E6EF' }}>
                                    Cancel
                                </button>
                            </Link>
                            <button onClick={purchaseCreateAndUpdate} type="submit" class="btn btn-primary">
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default PurchaseCreate_Component;