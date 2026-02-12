import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import LoginAPI from '../../api/LoginApi';
import { toast } from 'react-toastify';
 
function SalesCreate_Component() {
 
    const [loading, setLoading] = useState(false)
    const [submit, setSubmit] = useState(false)
    const [salestype, setSalseType] = useState("")
    const [customerid, setCustomerId] = useState('')
    const [orderdate, setOrderDate] = useState('')
    const [totalamount, setTotalAmount] = useState('')
    const [paidamount, setPaidamount] = useState('')
    const [balanceamount, setBalanceAmount] = useState('')
    const [Productsid, setProductsId] = useState('')
    const [quantity, setQuantity] = useState('')
    const [price, setPrice] = useState('')
    const [taxamount, setTaxAmount] = useState('')
    const [purchasesList, setPurchasesList] = useState([]);
 
 
 
    const navigate = useNavigate()
 
    const handleChange = (event) => {
        // 3. Update state when the user selects a new option
        setSalseType(event.target.value);
    };
    const SalseCreate = (e) => {
        e.preventDefault();
        setSubmit(true);
 
        console.log("true");
 
        setLoading(true)
 
 
        let apiData = {
            sale_type: salestype,
            customer_id: customerid,
            sale_date: orderdate,
            total_amount: taxamount,
            paid_amount: paidamount,
            balance_amount: balanceamount,
            items: [{
                product_id: Productsid,
                qty: quantity,
                price: price,
                tax_amount: taxamount,
            }]
 
        };
 
 
        const apiCall = LoginAPI.salesCreate(apiData)
 
        apiCall
            .then((responseData) => {
 
                if (responseData?.apiStatus?.code === '200') {
                    setLoading(false)
                    setSubmit(false)
                    navigate('/sales-list');
                    toast.success(responseData?.apiStatus?.message);
                } else {
                    toast.error(responseData?.apiStatus?.message);
                    setLoading(false)
                }
            })
            .catch((error) => {
                setLoading(false)
                console.error("Category create error:", error);
                toast.error("Something went wrong. Please try again.");
            });
    };
 
    useEffect(() => {
        LoginAPI.invoicePurchasesList().then((res) => {
            if (res?.apiStatus?.code === "200") {
                setPurchasesList(res.responseData.products || []);
            }
        });
    }, []);
 
    return (
        <div class="card">
            <div class="card-body">
                <div className='text-start'>
                    <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Sales<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Sales Create</span></h6>
                    <h5>Sales Create</h5>
                </div>
                <form>
                    <div className="row text-start mt-4">
 
                        <div class="col-md-4 mb-3">
                            <label for="disabledSelect" class="form-label">
                                Sales type
                            </label>
                            <select id="disabledSelect" class="form-select"
                                value={salestype} onChange={handleChange}
                            >
 
                                <option value={""} disabled>Select sales type</option>
                                <option value={"retail"}>Retail price</option>
 
                                <option value={"wholesale"}>Wholesale price</option>
                            </select>
                        </div>
                        <div class="col-md-4 mb-3">
                            <label for="exampleInputEmail1" class="form-label">
                                Customer ID
                            </label>
                            <input
                                type="text"
                                class="form-control"
                                placeholder="Enter customer id"
                                onChange={(e) => setCustomerId(e.target.value)}
                                value={customerid}
                            />
                        </div>
                        <div className="col-md-4 mb-3">
                            <label className="form-label">Order Date</label>
                            <input
                                type="date"
                                className="form-control"
                                name="orderDate"
                                onChange={(e) => setOrderDate(e.target.value)}
                                value={orderdate}
                            />
                        </div>
                        <div class="col-md-4 mb-3">
                            <label for="disabledTextInput" class="form-label">
                                Total amount
                            </label>
                            <input
                                type="text"
                                id="disabledTextInput"
                                class="form-control"
                                placeholder="Enter total amount"
                                onChange={(e) => setTotalAmount(e.target.value)}
                                value={totalamount}
                            />
                        </div>
                        <div class="col-md-4 mb-3">
                            <label for="disabledTextInput" class="form-label">
                                Paid amount
                            </label>
                            <input
                                type="text"
                                id="disabledTextInput"
                                class="form-control"
                                placeholder="Enter paid amount"
                                onChange={(e) => setPaidamount(e.target.value)}
                                value={paidamount}
                            />
                        </div>
                        <div class="col-md-4 mb-3">
                            <label for="disabledTextInput" class="form-label">
                                Balance amount
                            </label>
                            <input
                                type="text"
                                id="disabledTextInput"
                                class="form-control"
                                placeholder="Enter balance amount"
                                onChange={(e) => setBalanceAmount(e.target.value)}
                                value={balanceamount}
                            />
                        </div>



                        {/* <div class="col-md-4 mb-3"> */}
                            <label for="disabledTextInput" class="form-label">
                                Products
                            </label>
                            <div className="row">



                                <div class="col-md-3 mb-3">
                                    <select
                                        id="disabledSelect" class="form-select"
                                        value={Productsid}
                                        onChange={(e) =>
                                            setProductsId(e.target.value)
                                        }
                                    >
                                        <option value={0}>Select product</option>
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
                                        id="disabledTextInput"
                                        class="form-control"
                                        placeholder="Enter quantity"
                                        onChange={(e) => setQuantity(e.target.value)}
                                        value={quantity}
 
                                    />
                                </div>
                                <div className="col-md-3">
 
                                    <input
                                        type="text"
                                        id="disabledTextInput"
                                        class="form-control"
                                        placeholder="Enter price"
                                        onChange={(e) => setPrice(e.target.value)}
                                        value={price}
                                    />
                                </div>
                                <div className="col-md-3">
 
                                    <input
                                        type="text"
                                        id="disabledTextInput"
                                        class="form-control"
                                        placeholder="Enter tax amount"
                                        onChange={(e) => setTaxAmount(e.target.value)}
                                        value={taxamount}
                                    />
                                </div>
                            </div>
                        {/* </div> */}
                    </div>
                    <div class="d-flex gap-2 mt-3 justify-content-center">
                        <Link to="/sales-list">
                            <button type="submit" class="btn" style={{ backgroundColor: '#E4E6EF' }}>
                                Cancel
                            </button>
                        </Link>
                        <button type="submit" class="btn btn-primary" onClick={SalseCreate}>
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
 
export default SalesCreate_Component;
 