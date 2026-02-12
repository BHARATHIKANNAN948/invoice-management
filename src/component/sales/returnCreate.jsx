import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LoginAPI from "../../api/LoginApi";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
 
function SalesReturnCreate_Component() {
 
  const [purchasesList, setPurchasesList] = useState([]);
 
  const [salesReturnData, setSalesReturnData] = useState({
    sales_id: "",
    product_id: "",
    quantity: "",
    reason: "",
  });
 
  useEffect(() => {
    LoginAPI.invoicePurchasesList().then((res) => {
      if (res?.apiStatus?.code === "200") {
        setPurchasesList(res.responseData.products || []);
      }
    });
  }, []);
 
  const navigate = useNavigate();
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    const apiData = {
      sale_id: Number(salesReturnData.sales_id),
      product_id: Number(salesReturnData.product_id),
      qty: Number(salesReturnData.quantity),
      reason: salesReturnData.reason,
    };
 
    LoginAPI.salesReturnCreate(apiData)
      .then((res) => {
        if (res?.apiStatus?.code == "200") {
            toast.success(res?.apiStatus?.message || "Sales return created successfully");
            navigate("/sales-returns");
        }
        else {
            toast.error(res?.apiStatus?.message || "Failed to create sales return");
        }
        })
        .catch((error) => {
            console.error("Error creating sales return:", error);
            toast.error("An error occurred while creating sales return.");
        });
  }
 
  return (
    <div class="card">
      <div class="card-body">
        <div className="text-start">
          <h6 className=" pt-2" style={{ fontSize: "15px", color: "#585555" }}>
            <i class="ti ti-home"></i>
            <i class="ti ti-chevron-right"></i>Sales Returns
            <i class="ti ti-chevron-right"></i>
            <span style={{ color: "gray" }}>Sales Returns Create</span>
          </h6>
          <h5>Sales Returns Create</h5>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="row text-start mt-4">
            <div class="col-md-4 mb-3">
              <label for="disabledSelect" class="form-label">
                Sales Id
              </label>
              <input
                type="text"
                className="form-control"
                name="clientContact"
                value={salesReturnData.sales_id}
                inputMode="numeric"
                maxLength={15}
                pattern="[0-9]*"
                onChange={(e) => {
                  const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
                  setSalesReturnData({...salesReturnData, sales_id: onlyNumbers});
                }}
              />
            </div>
            {/* <div class="col-md-6 mb-3">
              <label for="exampleInputEmail1" class="form-label">
                Product Id
              </label>
              <select
                className="form-control"
                value={salesReturnData.product_id}
                onChange={(e) => {
                  const updated = Number(e.target.value);
                  setSalesReturnData({...salesReturnData, product_id: updated});
                }}
              >
                <option value={0}>Select Product</option>
                {purchasesList.map((item) => (
                  <option key={item.product_id} value={item.product_id}>
                    {item.product_name}
                  </option>
                ))}
              </select>
            </div> */}
 
            <div class="col-md-4 mb-3">
              <label for="disabledTextInput" class="form-label">
                Quantity
              </label>
              <input
                type="text"
                className="form-control"
                name="clientContact"
                value={salesReturnData.quantity}
                inputMode="numeric"
                maxLength={15}
                pattern="[0-9]*"
                onChange={(e) => {
                  const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
                  setSalesReturnData({...salesReturnData, quantity: onlyNumbers});
                }}
              />
            </div>
            <div class="col-md-4 mb-3">
              <label for="disabledTextInput" class="form-label">
                Reason
              </label>
              <input
                type="text"
                id="disabledTextInput"
                class="form-control"
                placeholder="Enter reason"
                value={salesReturnData.reason}
                onChange={(e) => {
                  setSalesReturnData({...salesReturnData, reason: e.target.value});
                }}
              />
            </div>
          </div>
          <div class="d-flex gap-2 mt-3 justify-content-center">
            <Link to="/sales-returns">
              <button
                type="button"
                class="btn"
                style={{ backgroundColor: "#E4E6EF" }}
              >
                Cancel
              </button>
            </Link>
            <button type="submit" class="btn btn-primary">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
 
export default SalesReturnCreate_Component;
 
 