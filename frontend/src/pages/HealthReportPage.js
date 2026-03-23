import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { reportAPI } from '../api/api';
import ReportCard from '../components/ReportCard';
import './HealthReportPage.css';

const HealthReportPage = () => {
  const { userId, uploads } = useContext(AppContext);
  const [basicReport, setBasicReport] = useState(null);
  const [advancedReport, setAdvancedReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reportType, setReportType] = useState('basic');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const basic = await reportAPI.getBasicReport(userId);
      setBasicReport(basic.data);

      // Get advanced report if multiple uploads
      if (uploads && uploads.length >= 2) {
        const advanced = await reportAPI.getAdvancedReport(userId);
        setAdvancedReport(advanced.data);
      }
    } catch (error) {
      console.error('Failed to fetch reports:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="health-report-page">
      <div className="container">
        <div className="report-header">
          <h1>📊 Health Reports</h1>
          <p>Your dog's gait health analysis and insights</p>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Generating reports...</p>
          </div>
        ) : (
          <>
            {/* Report Type Selector */}
            <div className="report-selector">
              <button
                className={`selector-btn ${reportType === 'basic' ? 'active' : ''}`}
                onClick={() => setReportType('basic')}
              >
                📋 Basic Report
              </button>
              {advancedReport && (
                <button
                  className={`selector-btn ${reportType === 'advanced' ? 'active' : ''}`}
                  onClick={() => setReportType('advanced')}
                >
                  📈 Advanced Report
                </button>
              )}
            </div>

            {/* Reports Display */}
            {reportType === 'basic' && basicReport && (
              <ReportCard report={basicReport} type="basic" />
            )}

            {reportType === 'advanced' && advancedReport && (
              <ReportCard report={advancedReport} type="advanced" />
            )}

            {!advancedReport && reportType === 'advanced' && (
              <div className="info-card">
                <p>
                  Advanced reports are available after multiple uploads.
                  Continue uploading videos to unlock detailed comparisons and trends.
                </p>
              </div>
            )}

            {/* Upload History */}
            {uploads && uploads.length > 0 && (
              <div className="upload-history">
                <h3>📱 Upload History</h3>
                <div className="history-list">
                  {uploads.map((upload, idx) => (
                    <div key={idx} className="history-item">
                      <div className="history-date">
                        {new Date(upload.date).toLocaleDateString()}
                      </div>
                      <div className="history-score">
                        Score: <strong>{upload.healthScore}</strong>
                      </div>
                      <div className="history-trend">{upload.trend}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HealthReportPage;
