import React from "react";

const ViewModal = ({ show, onClose, data }) => {
  if (!show || !data) return null;

  return (
    <>
      <div className="modal show d-block">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">View Details</h5>
              <button className="btn-close" onClick={onClose}></button>
            </div>

            <div className="modal-body text-start" style={{margin:'0px 20px'}}>

              {Object.entries(data).map(([key, value]) => (
                <div key={key} className="row mb-2">
                  <div className="col-5 fw-bold text-capitalize p-1">
                    {key}
                  </div>
                  <div className="col-7">
                    {value || "-"}
                  </div>
                </div>
              ))}

            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>

          </div>
        </div>
      </div>

      <div className="modal-backdrop show"></div>
    </>
  );
};

export default ViewModal;
