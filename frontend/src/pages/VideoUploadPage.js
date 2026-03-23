import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { uploadAPI } from '../api/api';
import InstructionCarousel from '../components/InstructionCarousel';
import ValidationPopup from '../components/ValidationPopup';
import './VideoUploadPage.css';

const VideoUploadPage = () => {
  const { userId, userProfile, addUpload, showValidation } = useContext(AppContext);
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [validation, setValidation] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  if (!userProfile) {
    return (
      <div className="container" style={{ paddingTop: '2rem' }}>
        <div className="alert alert-warning">
          ⚠️ Please create a dog profile first before uploading videos.
        </div>
      </div>
    );
  }

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileSelection = (file) => {
    if (file.type.startsWith('video/')) {
      setSelectedFile(file);
    } else {
      alert('Please select a valid video file');
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelection(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('Please select a video first');
      return;
    }

    setLoading(true);

    try {
      const response = await uploadAPI.uploadVideo(
        userId,
        userProfile.userId || 'dog1',
        { name: selectedFile.name, size: selectedFile.size },
        userProfile.breed
      );

      if (response.status === 202) {
        // Breed validation warning
        setValidation(response.data);
      } else {
        // Upload successful
        addUpload(response.data.data);
        setUploadSuccess(true);
        setTimeout(() => {
          navigate('/report');
        }, 2000);
      }
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmUpload = async () => {
    setLoading(true);
    try {
      const response = await uploadAPI.confirmUpload('confirm', {
        userId,
        selected_breed: userProfile.breed
      });
      addUpload(response.data.data);
      setValidation(null);
      setUploadSuccess(true);
      setTimeout(() => {
        navigate('/report');
      }, 2000);
    } catch (error) {
      console.error('Confirmation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReupload = () => {
    setValidation(null);
    setSelectedFile(null);
  };

  return (
    <div className="video-upload-page">
      <div className="container">
        <div className="upload-header">
          <h1>📹 Upload Video</h1>
          <p>Record your dog's walking gait for analysis</p>
        </div>

        {uploadSuccess && (
          <div className="alert alert-success">
            ✅ Video uploaded successfully! Analyzing now...
          </div>
        )}

        {/* Instruction Carousel */}
        <InstructionCarousel />

        {/* Upload Section */}
        <div className="upload-section">
          <div className="card">
            <h2 className="card-title">Upload Your Video</h2>

            {/* Drag & Drop Area */}
            <div
              className={`drag-drop-area ${dragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="drag-drop-content">
                <div className="drag-icon">📂</div>
                <h3>Drag & Drop Your Video Here</h3>
                <p>or click to browse</p>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileInput}
                  className="file-input"
                  id="video-input"
                />
              </div>
            </div>

            {/* Selected File Display */}
            {selectedFile && (
              <div className="selected-file">
                <div className="file-info">
                  <span className="file-icon">🎬</span>
                  <div className="file-details">
                    <div className="file-name">{selectedFile.name}</div>
                    <div className="file-size">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => setSelectedFile(null)}
                >
                  ✕
                </button>
              </div>
            )}

            {/* Upload Button */}
            <div className="upload-actions">
              <button
                className="btn btn-primary btn-large"
                onClick={handleUpload}
                disabled={!selectedFile || loading}
              >
                {loading ? '⏳ Uploading...' : '🚀 Upload & Analyze'}
              </button>
              {selectedFile && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSelectedFile(null)}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Video Requirements */}
        <div className="requirements-section">
          <h3>Video Requirements</h3>
          <div className="requirements-grid">
            <div className="requirement-item">
              <span className="req-icon">⏱️</span>
              <div>
                <h4>Duration</h4>
                <p>10-15 seconds minimum</p>
              </div>
            </div>
            <div className="requirement-item">
              <span className="req-icon">📐</span>
              <div>
                <h4>Resolution</h4>
                <p>720p or higher recommended</p>
              </div>
            </div>
            <div className="requirement-item">
              <span className="req-icon">🎥</span>
              <div>
                <h4>Format</h4>
                <p>MP4, MOV, or WebM</p>
              </div>
            </div>
            <div className="requirement-item">
              <span className="req-icon">💾</span>
              <div>
                <h4>File Size</h4>
                <p>Up to 500 MB</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Validation Popup */}
      <ValidationPopup
        isOpen={validation !== null}
        breed={userProfile.breed}
        onConfirm={handleConfirmUpload}
        onReupload={handleReupload}
      />
    </div>
  );
};

export default VideoUploadPage;
