import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import LoginAPI from '../../../api/LoginApi';
import { toast } from 'react-toastify';
 
 
function CategoryCreate_Component() {
 
      const [loading, setLoading] = useState(false)
        const [submit, setSubmit] = useState(false)
    const [categoryName,setCategoryName] = useState('')
    const navigate = useNavigate()
 
 
     const categoryCreate = (e) => {
    e.preventDefault();
    setSubmit(true);
 
    console.log("true");
   
 
    if (!categoryName) {
      return;
    }
 
    setLoading(true)
 
 
   let apiData = {
    categoriesName :categoryName
   };
 
  const apiCall = LoginAPI.categoryCreate(apiData)
   
  apiCall
    .then((responseData) => {
        if (responseData?.apiStatus?.code === '200') {
          setLoading(false)
          setSubmit(false)
           navigate('/category-list');
           setCategoryName("")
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
 
 
    return (
        <>
            <div class="card">
                <div class="card-body">
                    <div className='text-start'>
                        <h6 className=' pt-2' style={{ fontSize: "15px", color: "#585555" }}><i class="ti ti-home"></i><i class="ti ti-chevron-right"></i>Categories<i class="ti ti-chevron-right"></i><span style={{ color: "gray" }}>Category Create</span></h6>
                        <h5>Category Create</h5>
                    </div>
                    <form>
                        <div className="row justify-content-center mt-4">
                            <div className="col-md-6 mb-3 text-start">
                                <label className="form-label required-star">
                                    Category Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your Category name"
                                    onChange={(e)=>setCategoryName(e.target.value)}
                                     style={submit && categoryName.length === 0 ? { borderColor: 'red' } : {}}
                                />
                      {submit && categoryName.length === 0 && <div className="text-danger text-left">Category name is required</div>}
 
                            </div>
 
                        </div>
 
                        <div class="d-flex gap-2 mt-3 justify-content-center">
                            <Link to="/category-list">
                                <button type="submit" class="btn" style={{ backgroundColor: '#E4E6EF' }}>
                                    Cancel
                                </button>
                            </Link>
                            <button onClick={categoryCreate} type="submit" class="btn btn-primary">
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
 
export default CategoryCreate_Component;