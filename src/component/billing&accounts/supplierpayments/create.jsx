import React from "react";
import { Link } from "react-router-dom";

function SupplierCreate_Component() {
  return (
    <>
      <div className="card">
        <div className="card-body">
          <div className="text-start">
            <h6
              className="pt-2"
              style={{ fontSize: "15px", color: "#585555" }}
            >
              <i className="ti ti-home"></i>
              <i className="ti ti-chevron-right"></i>
              Supplier List
              <i className="ti ti-chevron-right"></i>
              <span style={{ color: "gray" }}>Supplier Create</span>
            </h6>
            <h5>Supplier Create</h5>
          </div>

          <form>
            <div className="row text-start mt-4">
              <div className="col-md-4 mb-3">
                <label className="form-label">Supplier Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter supplier name"
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Contact Number</label>
                <input
                  type="text"
                  maxLength={10}
                  className="form-control"
                  placeholder="Enter contact number"
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter supplier email"
                />
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">Address</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Enter address"
                ></textarea>
              </div>
            </div>

            <div className="d-flex gap-2 mt-3 justify-content-center">
              <Link to="/supplier-list">
                <button
                  type="button"
                  className="btn"
                  style={{ backgroundColor: "#E4E6EF" }}
                >
                  Cancel
                </button>
              </Link>
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default SupplierCreate_Component;