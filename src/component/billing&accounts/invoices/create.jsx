import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./create.css";
import LoginAPI from "../../../api/LoginApi";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

function InvoiceCreate_Component() {
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const addProductRow = () => {
    setProductName((prev) => [...prev, 0]);
    setQuantity((prev) => [...prev]);
    setRateValue((prev) => [...prev]);
  };

  const removeProductRow = (index) => {
    setProductName((prev) => prev.filter((_, i) => i !== index));
    setQuantity((prev) => prev.filter((_, i) => i !== index));
    setRateValue((prev) => prev.filter((_, i) => i !== index));
  };

  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [orderDate, setOrderDate] = useState("");

  const [productName, setProductName] = useState([0]);
  const [quantity, setQuantity] = useState([]);
  const [rateValue, setRateValue] = useState([]);

  const [subTotalValue, setSubTotalValue] = useState(0);
  const [vatValue, setVatValue] = useState(0);
  const [discount, setDiscount] = useState();
  const [totalAmountValue, setTotalAmountValue] = useState(0);
  const [grandTotalValue, setGrandTotalValue] = useState(0);
  const [paid, setPaid] = useState();
  const [dueValue, setDueValue] = useState(0);

  const [paymentType, setPaymentType] = useState(1);
  const [paymentStatus, setPaymentStatus] = useState(1);
  const [purchasesList, setPurchasesList] = useState([]);

  useEffect(() => {
    LoginAPI.invoicePurchasesList().then((res) => {
      if (res?.apiStatus?.code === "200") {
        setPurchasesList(res.responseData.products || []);
      }
    });
  }, []);

  useEffect(() => {
    if (isEditMode) {
      invoiceView();
    }
  }, [id]);

  const invoiceView = () => {
    LoginAPI.invoiceGet(id)
      .then((responseData) => {
        if (responseData?.apiStatus?.code == "200") {
          const details = responseData.responseData.orderDetails;
          const items = responseData.responseData.orderItems || [];
          setInitialRowCount(items.length);
          setOrderDate(details.order_date?.split(" ")[0] || "");
          setCustomerName(details.client_name || "");
          setCustomerContact(details.client_contact || "");

          setProductName(
            items.length ? items.map((i) => Number(i.product_id)) : [0],
          );
          setQuantity(
            items.length
              ? items.map((i) => Number(i.quantity == 0 ? "" : i.quantity))
              : [0],
          );
          setRateValue(items.length ? items.map((i) => Number(i.rate)) : [0]);

          setSubTotalValue(Number(details.sub_total) || 0);
          setVatValue(Number(details.vat) || 0);
          setTotalAmountValue(Number(details.total_amount) || 0);
          setDiscount(Number(details.discount) || 0);
          setGrandTotalValue(Number(details.grand_total) || 0);
          setPaid(Number(details.paid) || 0);
          setDueValue(Number(details.due) || 0);
          setPaymentType(Number(details.payment_type) || 1);
          setPaymentStatus(Number(details.payment_status) || 1);
        } else {
          toast.error(
            responseData?.apiStatus?.message || "Failed to load invoice",
          );
        }
      })
      .catch(() => toast.error("Failed to load invoice"));
  };

  const calculateTotals = () => {
    const subTotal = quantity.reduce(
      (sum, qty, i) => sum + qty * (rateValue[i] || 0),
      0,
    );

    const vat = (subTotal * 18) / 100;
    const totalAmount = subTotal + vat;
    const grandTotal = totalAmount - Number(discount || 0);
    const due = grandTotal - Number(paid || 0);

    setSubTotalValue(subTotal);
    setVatValue(vat);
    setTotalAmountValue(totalAmount);
    setGrandTotalValue(grandTotal);
    setDueValue(due);

    return {
      subTotal,
      vat,
      totalAmount,
      grandTotal,
      due,
    };
  };

  useEffect(() => {
    calculateTotals();
  }, [quantity, rateValue, discount, paid]);

  const invoiceCreate = (e) => {
    e.preventDefault();
    calculateTotals();

    const apiData = {
      orderDate,
      customerName,
      customerContact,
      productName,
      quantity,
      rateValue,
      discount,
      dueValue,
      subTotalValue,
      grandTotalValue,
      totalAmountValue,
      vatValue,
      paid,
      paymentType,
      paymentStatus,
    };

    if (isEditMode) {
      apiData.order_id = id;
    }

    const apiCall = isEditMode
      ? LoginAPI.invoiceUpdate(apiData)
      : LoginAPI.invoiceCreate(apiData);
    apiCall
      .then((res) => {
        if (res?.apiStatus?.code == "200") {
          toast.success(res?.apiStatus?.message || "Invoice updated");
          navigate("/invoice-list");
        } else {
          toast.error(res?.apiStatus?.message || "Failed to update invoice");
        }
      })
      .catch((error) => {
        console.error("Invoice update error:", error);
        toast.error("Something went wrong. Please try again.");
      });
  };

  // test
  const [initialRowCount, setInitialRowCount] = useState(0);
  const initialRowCountRef = useRef(0);

  useEffect(() => {
    if (
      isEditMode &&
      initialRowCountRef.current === 0 &&
      productName.length > 0
    ) {
      initialRowCountRef.current = productName.length;
    }
  }, [isEditMode, productName]);

  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex justify-content-between mb-3">
          <div className="text-start">
            <h6
              className=" pt-2"
              style={{ fontSize: "15px", color: "#585555" }}
            >
              <i class="ti ti-home"></i>
              <i class="ti ti-chevron-right"></i>
              Invoices
              <i class="ti ti-chevron-right"></i>
              <span style={{ color: "gray" }}>
                {isEditMode ? "Invoice Update" : "Invoice Create"}
              </span>
            </h6>
            <h5>{isEditMode ? "Invoice Update" : "Invoice Create"}</h5>
          </div>
        </div>

        <form onSubmit={invoiceCreate}>
          {/* Customer Info */}
          <div className="row text-start mt-4">
            <div className="col-md-3 mb-3">
              <label className="form-label">Invoice No</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Your Invoice No"
              />
            </div>
            <div className="col-md-3 mb-3">
              <label className="form-label">Order Date</label>
              <input
                type="date"
                className="form-control"
                name="orderDate"
                onClick={(e) => e.target.showPicker()}
                value={orderDate || today}
                onChange={(e) => setOrderDate(e.target.value)}
              />
            </div>
 
            <div className="col-md-3 mb-3">
              <label className="form-label">Customer Name</label>
              <select
                className="form-select"
                name="clientName"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              >
                <option value="">Select Customer</option>
                <option value="Arun Kumar">Guna</option>
                <option value="Vijay Kumar">Guru</option>
              </select>
 
            </div>
 
            <div className="col-md-3 mb-3">
              <label className="form-label">Customer Contact</label>
              <input
                type="text"
                className="form-control"
                name="clientContact"
                value={customerContact}
                inputMode="numeric"
                maxLength={15}
                pattern="[0-9]*"
                onChange={(e) => {
                  const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
                  setCustomerContact(onlyNumbers);
                }}
              />
            </div>
          </div>

          <div>
            <p className="form-label text-start">Products</p>
            {productName.map((item, index) => (
              <div className="row mb-2 align-items-center" key={index}>
                <div className="col-md-5">
                  <select
                    className="form-control form-select"
                    value={productName[index]}
                    onChange={(e) => {
                      const updated = [...productName];
                      updated[index] = Number(e.target.value);
                      setProductName(updated);
                    }}
                    disabled={isEditMode && index < initialRowCount}
                  >
                    <option value={0}>Select Product</option>
                    {purchasesList.map((item) => (
                      <option key={item.product_id} value={item.product_id}>
                        {item.product_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Quantity"
                    value={quantity[index] || ""}
                    inputMode="numeric"
                    maxLength={15}
                    pattern="[0-9]*"
                    onChange={(e) => {
                      const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");

                      const updated = [...quantity];
                      updated[index] =
                        onlyNumbers === "" ? "" : Number(onlyNumbers);
                      setQuantity(updated);
                    }}
                    disabled={isEditMode && index < initialRowCount}
                  />
                </div>

                <div className="col-md-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Rate"
                    value={rateValue[index] || ""}
                    inputMode="decimal"
                    pattern="[0-9]*"
                    onChange={(e) => {
                      const value = e.target.value;

                      const onlyNumbers = value.replace(/[^0-9]/g, "");

                      const updated = [...rateValue];
                      updated[index] =
                        onlyNumbers === "" ? "" : Number(onlyNumbers);
                      setRateValue(updated);
                    }}
                    disabled={isEditMode && index < initialRowCount}
                  />
                </div>

                <div className="col-md-1 d-flex gap-2">
                  {index === 0 ? (
                    productName.length === 1 ? (
                      <i
                        className="ti ti-plus fs-4 icon-btn icon-add"
                        onClick={addProductRow}
                      ></i>
                    ) : (
                      <i
                        className="ti ti-minus fs-4 icon-btn icon-remove"
                        onClick={() => removeProductRow(index)}
                      ></i>
                    )
                  ) : (
                    <>
                      <i
                        className="ti ti-plus fs-4 icon-btn icon-add"
                        onClick={addProductRow}
                      ></i>

                      <i
                        className="ti ti-minus fs-4 icon-btn icon-remove"
                        onClick={() => removeProductRow(index)}
                      ></i>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Amount */}
          <div className="row text-start mt-4">
            <div className="col-md-4 mb-3">
              <label className="form-label">Subtotal</label>
              <input
                type="number"
                className="form-control"
                value={subTotalValue}
                readOnly
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">VAT</label>
              <input
                type="number"
                className="form-control"
                value={vatValue}
                readOnly
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Discount</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={15}
                pattern="[0-9]*"
                className="form-control"
                name="discount"
                value={discount}
                onChange={(e) => {
                  const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
                  setDiscount(onlyNumbers);
                }}
              />
            </div>
          </div>

          {/* Payment */}
          <div className="row text-start mt-4">
            <div className="col-md-4 mb-3">
              <label className="form-label">Grand Total</label>
              <input
                type="number"
                className="form-control"
                value={grandTotalValue}
                readOnly
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Paid</label>
              <input
                name="paid"
                value={paid}
                type="text"
                inputMode="numeric"
                maxLength={15}
                pattern="[0-9]*"
                className="form-control"
                onChange={(e) => {
                  const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
                  setPaid(onlyNumbers);
                }}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Due</label>
              <input
                type="number"
                className="form-control"
                value={dueValue}
                readOnly
              />
            </div>
          </div>

          <div className="d-flex gap-2 mt-3 justify-content-center">
            <Link to="/invoice-list">
              <button
                type="button"
                className="btn"
                style={{ backgroundColor: "#E4E6EF" }}
              >
                Cancel
              </button>
            </Link>
            <button type="submit" className="btn btn-primary">
              {isEditMode ? "Update" : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InvoiceCreate_Component;