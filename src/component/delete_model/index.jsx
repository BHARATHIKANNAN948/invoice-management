import React from "react";
 
const DeleteModal = ({ id = "deletepopup", onConfirm, message }) => {
  return (
    <div
      className="modal fade"
      id={id}
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
 
          <div className="modal-header">
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
 
          <div className="modal-body text-center">
            <h6>
              <i className="ti ti-trash-x fs-6 text-danger" style={{ color: "red" }}></i>
            </h6>
            <h5>{message || "Are you sure you want to delete this data?"}</h5>
          </div>
 
          <div className="modal-footer justify-content-center">
            <button
              type="button"
              className="btn"
              style={{ background: "#dbdbdb" }}
              data-bs-dismiss="modal"
            >
              Close
            </button>
 
            <button
              type="button"
              className="btn btn-primary"
              onClick={onConfirm}
              data-bs-dismiss="modal"
            >
              Yes
            </button>
          </div>
 
        </div>
      </div>
    </div>
  );
};
 
export default DeleteModal;