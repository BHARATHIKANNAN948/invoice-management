import React, { useEffect, useReducer, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CKEditor } from "ckeditor4-react";
import { toast } from "react-toastify";
import LoginAPI from "../../../api/LoginApi";
import { baseURL } from "../../../api/api";
import Loading from "../../common/loading/loading";

function ProductCreate_Component() {
    const editorInstanceRef = useRef(null);
    const [submit, setSubmit] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length > 0) {
    const previewUrl = URL.createObjectURL(selectedFiles[0]);

    dispatch({
      type: "ADD_FILES",
      payload: selectedFiles,
    });

    dispatch({
      type: "SET_PREVIEW_IMAGE",
      payload: previewUrl,
    });
  }
    };

    const removeFile = (index) => {
    dispatch({ type: "REMOVE_FILE", payload: index });
    dispatch({ type: "SET_PREVIEW_IMAGE", payload: "" });
    };
  const initialState = {
    productId: "",
    productName: "",
    categoryId: "",
    brandId: "",
    quantity: "",
    price: "",
    retailPrice: "",
    wholesalePrice: "",
    minStock: "",
    description: "",
    files: [],
    categoryList: [],
    brandList:[],
    setValue:"",
    getId:"",
    product_img:""
  };

  const formReducer = (state, action) => {
  switch (action.type) {
    case "HANDLE_CHANGE":
      if (state[action.payload.name] === action.payload.value) return state;
      return { ...state, [action.payload.name]: action.payload.value };

    case "ADD_FILES":
      return { ...state, files: action.payload };
    case "SET_PREVIEW_IMAGE":
        return {
            ...state,
            previewImg: action.payload
        };
        
    case "REMOVE_FILE":
      return { ...state, files: state.files.filter((_, i) => i !== action.payload) };

    case "SET_CATEGORY_LIST":
      if (state.categoryList === action.payload) return state;
      return { ...state, categoryList: action.payload };

    case "SET_BRAND_LIST":
      if (state.brandList === action.payload) return state;
      return { ...state, brandList: action.payload };

    case "GET_ID_URL":
      return { ...state, setvalue: action.payload.setvalue, getId: action.payload.getId };

    case "SET_PRODUCT_DATA":
      return { ...state, ...action.payload };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
};


  const [state, dispatch] = useReducer(formReducer, initialState);
  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch({
      type: "HANDLE_CHANGE",
      payload: { name, value },
    });
  };
  const navigate = useNavigate();
    
  const handleCategoryList = () => {
    const apiData = {};
    LoginAPI.categorylist(apiData)
        .then((responseData) => {
        if (responseData?.apiStatus?.code === "200") {
            dispatch({ 
                type: "SET_CATEGORY_LIST", 
                payload: responseData?.responseData?.categoryData || [] 
            });
            console.log(state.categoryList,"cat")
        } else {
            state.categoryList([]);
        }
        })
        .catch((error) => {
        console.error("Error fetching customer details:", error);
        });
    };
  const handlebrandList = () => {
    const apiData = {};
    LoginAPI.brandlist(apiData)
        .then((responseData) => {
        if (responseData?.apiStatus?.code === "200") {
            dispatch({ 
                type: "SET_BRAND_LIST", 
                payload: responseData?.responseData?.brandData || [] 
            });
            console.log(state.brandList,"cat")
        } else {
            state.brandList([]);
        }
        })
        .catch((error) => {
        console.error("Error fetching customer details:", error);
        });
    };
  const productCreate = (e) => {
    e.preventDefault();
    setSubmit(true);

    if (!state.productName||!state.quantity||!state.price||!state.retailPrice||!state.wholesalePrice||!state.minStock ||state.files.length === 0 && !state.product_img) {
      return;
    }
    setIsLoading(true);
    const formData = new FormData();
        if(state.setvalue==="edit"){
             formData.append("product_id",state.getId);
        }
        formData.append("product_name", state.productName);
        formData.append("category_id", state.categoryId || "");
        formData.append("brand_id", state.brandId || "");
        formData.append("quantity", state.quantity);
        formData.append("price", state.price);
        formData.append("retail_price", state.retailPrice);
        formData.append("wholesale_price", state.wholesalePrice);
        formData.append("min_stock", state.minStock);
        // const plainDescription = state.description.replace(/<[^>]+>/g, "");
        formData.append("description", state.description || "");
        state.files.forEach((file) => {
        formData.append("main_image", file);
        });
        console.log(formData,"formData")
    const apiCall = state.setvalue === "create" ? LoginAPI.productcreate(formData) : LoginAPI.productupdate(formData);
      apiCall
      .then((responseData) => {
        if (responseData?.apiStatus?.code == "200") {
          setIsLoading(false);
          setSubmit(false);

          navigate("/product-list");

          // optional: reset form
          dispatch({ type: "RESET_FORM" });

          toast.success(responseData?.apiStatus?.message);
        } else {
          setIsLoading(false);
          toast.error(responseData?.apiStatus?.message);
        }
      })
      .catch((error) => {
        setIsLoading(false);
        console.error("Product create error:", error);
        toast.error("Something went wrong. Please try again.");
      });
  };
  const productListGet = async (id) => {
    console.log(id,"id")
    setLoading(true);
      try {
         // Make the API call with the provided ID
         const responseData = await LoginAPI.productget(id);
         if (responseData.apiStatus.code === '200') {
            const data = responseData?.responseData.product;
            dispatch({
            type: "SET_PRODUCT_DATA",
            payload: {
            productId: data.product_id?.toString(),
            productName: data.product_name,
            categoryId: data.categorie_id?.toString(),
            brandId: data.brand_id?.toString(),
            quantity: data.current_stock,
            price: data.price,
            retailPrice: data.retail_price,
            wholesalePrice: data.wholesale_price,
            minStock: data.min_stock,
            description: data.description,
            product_img: data.product_image,
            },
        });
        setLoading(false);
        if (data.product_image) {
        dispatch({
        type: "SET_FILES",
        payload: [data.product_image],
        });
        setLoading(false);
        }
         } else {
            toast.error(`get failed: ${responseData.apiStatus.message}`);
            setLoading(false);
         }
      } catch (error) {
        setLoading(false);
         console.error("Error during API call:", error);
      }
   };

    useEffect(() => {
        const queryParams = window.location.pathname;
        const myArray = queryParams.split("/");
        dispatch({
        type: "GET_ID_URL",
        payload: {
        setvalue: myArray[2],
        getId: myArray[3],
        },
    });
    console.log(state.setvalue,"valuezzz")
    },[]);

   useEffect(()=>{
    if (state.getId) {
        console.log(state.getId,"IDzzz")
    productListGet(state.getId)
    }
   },[state.getId])
  useEffect(() => {
    if (editorInstanceRef.current && state.description !== editorInstanceRef.current.getData()) {
      editorInstanceRef.current.setData(state.description || "");
    }
  }, [state.description]);
  const [editorReady, setEditorReady] = useState(false);

  useEffect(() => {
    setEditorReady(true);
  }, []);
  console.log(state.setvalue,"value")
   useEffect(()=>{
    handleCategoryList();
    handlebrandList();
   },[])
  return (
    <>
      <div class="card">
        <div class="card-body">
          <div className="text-start">
            <h6
              className=" pt-2"
              style={{ fontSize: "15px", color: "#585555" }}
            >
              <i class="ti ti-home"></i>
              <i class="ti ti-chevron-right"></i>Product List
              <i class="ti ti-chevron-right"></i>
              <span style={{ color: "gray" }}>Product {state.setvalue==="edit" ? "Edit":"Create" } </span>
            </h6>
            <h5>Product {state.setvalue==="edit" ? "Edit":"Create" }</h5>
          </div>
          <form autoComplete="off">
          {
            loading ? (
                <Loading/>
            ) :  (
            <>
            <div className="row text-start mt-4">
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label required-star">
                  Product Name
                </label>
                <input
                  type="text"
                  id="disabledTextInput"
                  name="productName"
                  value={state.productName}
                  onChange={handleChange}
                  style={
                    submit && state.productName.length === 0
                      ? { borderColor: "rgba(var(--bs-danger-rgb)" }
                      : {}
                  }
                  class="form-control"
                  placeholder="Enter your product name"
                />
                {submit && state.productName.length === 0 && (
                  <div className="text-danger text-left">
                    Product name is required
                  </div>
                )}
              </div>
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label">
                  Category Name
                </label>
                <select id="disabledSelect" name="categoryId"           
                class="form-select"
                value={state.categoryId || ""}       
                onChange={handleChange}        
                onClick={handleCategoryList}>
                <option value="" disabled>Select Category</option>
                {state.categoryList.map((dropData)=>(
                    <option key={dropData.id} value={dropData.id.toString()}>{dropData.categorie_name}</option>
                    ))}
                </select>
              </div>
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label">
                  Brand Name
                </label>
                <select name="brandId" id="disabledSelect" class="form-select"
                value={state.brandId || ""}
                onChange={handleChange}
                onClick={handlebrandList}>
                <option value="" disabled>Select Brand</option>
                {state.brandList.map((dropData)=>(
                <option key={dropData.id} value={dropData.id.toString()}>{dropData.brand_name}</option>
                ))}
                </select>
              </div>
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label required-star">
                  Quantity
                </label>
                <input
                  type="text"
                  id="disabledTextInput"
                  name="quantity"
                  value={state.quantity}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    handleChange({ target: { name: "quantity", value } });
                    }}
                  style={
                    submit && state.quantity.length === 0
                      ? { borderColor: "rgba(var(--bs-danger-rgb)" }
                      : {}
                  }
                  class="form-control"
                  placeholder="Enter your quantity"
                />
                {submit && state.quantity.length === 0 && (
                  <div className="text-danger text-left">
                    Quantity is required
                  </div>
                )}
              </div>
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label required-star">
                  Price
                </label>
                <input
                  type="text"
                  id="disabledTextInput"
                  name="price"
                  value={state.price}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    handleChange({ target: { name: "price", value } });
                    }}
                  style={
                    submit && state.price.length === 0
                      ? { borderColor: "rgba(var(--bs-danger-rgb)" }
                      : {}
                  }
                  class="form-control"
                  placeholder="Enter your price"
                />
                {submit && state.price.length === 0 && (
                  <div className="text-danger text-left">Price is required</div>
                )}
              </div>
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label required-star">
                  Retail Price
                </label>
                <input
                  type="text"
                  id="disabledTextInput"
                  name="retailPrice"
                  value={state.retailPrice}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    handleChange({ target: { name: "retailPrice", value } });
                    }}
                  style={
                    submit && state.retailPrice.length === 0
                      ? { borderColor: "rgba(var(--bs-danger-rgb)" }
                      : {}
                  }
                  class="form-control"
                  placeholder="Enter your retail price"
                />
                {submit && state.retailPrice.length === 0 && (
                  <div className="text-danger text-left">
                    Retail price is required
                  </div>
                )}
              </div>
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label required-star">
                  Wholesale Price
                </label>
                <input
                  type="text"
                  id="disabledTextInput"
                  name="wholesalePrice"
                  value={state.wholesalePrice}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    handleChange({ target: { name: "wholesalePrice", value } });
                    }}
                  style={
                    submit && state.wholesalePrice.length === 0
                      ? { borderColor: "rgba(var(--bs-danger-rgb)" }
                      : {}
                  }
                  class="form-control"
                  placeholder="Enter your wholesale price"
                />
                {submit && state.wholesalePrice.length === 0 && (
                  <div className="text-danger text-left">
                    Wholesale price is required
                  </div>
                )}
              </div>
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label required-star">
                  Min Stock
                </label>
                <input
                  type="text"
                  id="disabledTextInput"
                  name="minStock"
                  value={state.minStock}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    handleChange({ target: { name: "minStock", value } });
                    }}
                  style={
                    submit && state.minStock.length === 0
                      ? { borderColor: "rgba(var(--bs-danger-rgb)" }
                      : {}
                  }
                  class="form-control"
                  placeholder="Enter your min stock"
                />
                {submit && state.minStock.length === 0 && (
                  <div className="text-danger text-left">
                    Min stock is required
                  </div>
                )}
              </div>
              <div class="col-md-8 mb-3">
                <label for="disabledTextInput" class="form-label">
                  Description
                </label>
                {editorReady &&
                <CKEditor
                  config={{
                    toolbar: [
                      [
                        "Bold",
                        "Italic",
                        "Underline",
                        "Strike",
                        "Image",
                        "Table",
                        "Link",
                        "Unlink",
                        "Anchor",
                      ],
                      ["NumberedList", "BulletedList", "Outdent", "Indent"],
                      ["JustifyLeft", "JustifyCenter", "JustifyRight"],
                      ["Styles", "Format", "Font", "FontSize"],
                    ],
                    resize_enabled: false,
                    versionCheck: false,
                    removePlugins: "about",
                    ignoreUnsupportedBanner: true,
                  }}
                  onInstanceReady={(event) => {
                    editorInstanceRef.current = event.editor;
                    if (state.description) {
                      event.editor.setData(state.description);
                    }
                  }}
                  onChange={(event) => {
                    const data = event.editor.getData();

                    dispatch({
                      type: "HANDLE_CHANGE",
                      payload: {
                        name: "description",
                        value: data,
                      },
                    });
                  }}
                />
                }
              </div>
            
              <div class="col-md-4 mb-3">
                <label for="disabledTextInput" class="form-label required-star">
                  Main Image
                </label>
                <div className="import-upload-wrapper">
                <div className="productimg-upload-box" style={{
                    borderColor:
                        submit && state.files.length === 0 &&
                        !state.product_img ? "rgba(var(--bs-danger-rgb)" : undefined,
                    padding: state.files.length > 0 || state.product_img ? "5px 20px" : "80px",
                    }}>
                    <div className="import-upload-icon"><i class="ti ti-upload"></i></div>

                    <label className="import-browse-btn">
                        Browse
                        <input
                            type="file"
                            multiple
                            accept=".jpg,.jpeg,.png,.webp"
                            hidden
                            onChange={handleFileChange}
                        />
                    </label>

                    <p className="import-drop-text">or drop a file here</p>
                        <div className="d-flex justify-content-center">
                    <div className="import-file-list">
                        {/* {state.files.map((file, index) => (
                            <div className="import-file-item" key={index}>
                                <span className="import-file-name">{file.name}</span>
                                <button className="import-delete-btn" onClick={() => removeFile(index)}>
                                    <i class="ti ti-x fs-5"></i>
                                </button>
                            </div>
                        ))} */}
                        {state.previewImg ? (
                        <>
                            <img className="productget-img mt-n3" src={state.previewImg} alt="preview" />
                            <p className="import-drop-text mt-2">
                            {state.files[0]?.name} 
                            {/* <i class="ti ti-x fs-5" ></i> */}
                            </p>
                        </>
                        ) : state.product_img ? (
                        <>
                            <img
                            className="productget-img mt-n3"
                            src={baseURL + state.product_img}
                            alt="product"
                            />
                            <p className="import-drop-text mt-2">
                            {state.product_img.split("/").pop()}
                            </p>
                        </>
                        ) : null}
                        {/* <img class="productget-img" src={baseURL+state.product_img} alt="" />
                        <p class="import-drop-text mt-2">{state.product_img?.split("/").pop()}</p> */}
                    </div>
                </div>
                </div>
                
            </div>
                </div>


            </div>
            <div class="d-flex gap-2 mt-3 justify-content-center" >
              <Link to="/product-list">
                <button
                //   onClick={() => dispatch({ type: "RESET_FORM" })}
                  type="submit"
                  class="btn"
                  style={{ backgroundColor: "#E4E6EF" } }
                >
                  Cancel
                </button>
              </Link>
              <button
                type="submit"
                class="btn btn-primary"
                disabled={isLoading}
                onClick={productCreate}
              >
                {state.setvalue === "edit" ? isLoading ? "Update..." : "Update": isLoading ? "Submit..." : "Submit" }
              </button>
            </div>
            </>
                                 )}
          </form>
        </div>
      </div>
      
    </>
  );
}

export default ProductCreate_Component;
