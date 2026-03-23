import React from 'react';
import './ValidationPopup.css';

const ValidationPopup = ({ isOpen, onConfirm, onReupload, breed }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onReupload}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>⚠️ Breed Validation</h2>
          <button className="modal-close" onClick={onReupload}>×</button>
        </div>

        <div className="modal-body">
          <p className="validation-message">
            This video may not match the selected breed: <strong>{breed}</strong>
          </p>
          <p className="validation-hint">
            Please confirm if this is correct or re-upload the video.
          </p>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onReupload}>
            Re-upload
          </button>
          <button className="btn btn-primary" onClick={onConfirm}>
            Confirm & Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default ValidationPopup;
