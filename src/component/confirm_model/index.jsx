import React from "react";
 
const ConfirmModal = ({ id, onConfirm, message }) => {
  return (
    <div className="modal fade" id={id} tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          {/* Header */}
          <div className="modal-header">
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
 
          {/* Body */}
          <div className="modal-body text-center">
            <h6>
              <i
                className="ti ti-alert-circle fs-6 text-warning"
                style={{ color: "orange" }}
              ></i>
            </h6>
 
            <h5>{message || "Are you sure?"}</h5>
          </div>
 
          {/* Footer */}
          <div className="modal-footer justify-content-center">
            <button
              type="button"
              className="btn"
              style={{ background: "#dbdbdb" }}
              data-bs-dismiss="modal"
            >
              Cancel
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
 
export default ConfirmModal;