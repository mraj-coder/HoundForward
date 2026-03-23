import React from 'react';
import './ReportCard.css';

const ReportCard = ({ report, type = 'basic' }) => {
  const getStatusColor = (score) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#f59e0b';
    return '#ef4444';
  };

  const getStatusText = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    return 'Needs Attention';
  };

  return (
    <div className="report-card">
      <div className="report-header">
        <h3 className="report-title">
          {type === 'basic' ? '📊 Basic Report' : '📈 Advanced Report'}
        </h3>
        <span className="report-date">
          {new Date(report.generatedDate).toLocaleDateString()}
        </span>
      </div>

      <div className="report-score-section">
        <div className="score-circle" style={{ borderColor: getStatusColor(report.healthScore) }}>
          <div className="score-value">{report.healthScore}</div>
          <div className="score-max">/100</div>
        </div>
        <div className="score-status">
          <div className="status-badge" style={{ backgroundColor: getStatusColor(report.healthScore) }}>
            {getStatusText(report.healthScore)}
          </div>
          <p className="trend-text">📈 {report.trend}</p>
        </div>
      </div>

      <div className="report-details">
        <div className="details-row">
          <span className="detail-label">Overall Status:</span>
          <span className="detail-value">{report.overallStatus}</span>
        </div>

        {type === 'advanced' && report.gaitAnalysis && (
          <>
            <div className="divider"></div>
            <h4 className="section-title">Gait Analysis</h4>
            <div className="details-row">
              <span className="detail-label">Symmetry:</span>
              <span className="detail-value">{report.gaitAnalysis.symmetry}</span>
            </div>
            <div className="details-row">
              <span className="detail-label">Stride:</span>
              <span className="detail-value">{report.gaitAnalysis.stride}</span>
            </div>
            <div className="details-row">
              <span className="detail-label">Posture:</span>
              <span className="detail-value">{report.gaitAnalysis.posture}</span>
            </div>
          </>
        )}

        {type === 'advanced' && report.comparisons && (
          <>
            <div className="divider"></div>
            <h4 className="section-title">Comparisons</h4>
            <div className="details-row">
              <span className="detail-label">Breed Average:</span>
              <span className="detail-value">{report.comparisons.breedAverage}</span>
            </div>
            <div className="details-row">
              <span className="detail-label">Age Group:</span>
              <span className="detail-value">{report.comparisons.ageGroup}</span>
            </div>
            <div className="details-row">
              <span className="detail-label">Global Average:</span>
              <span className="detail-value">{report.comparisons.globalAverage}</span>
            </div>
          </>
        )}
      </div>

      <div className="report-recommendations">
        <h4 className="section-title">💡 Recommendations</h4>
        <ul className="recommendations-list">
          {report.recommendations.map((rec, idx) => (
            <li key={idx}>{rec}</li>
          ))}
        </ul>
      </div>

      {type === 'advanced' && report.sharable && (
        <div className="report-footer">
          <button className="btn btn-primary btn-small">
            📄 Download PDF
          </button>
          <button className="btn btn-secondary btn-small">
            📧 Share with Vet
          </button>
        </div>
      )}
    </div>
  );
};

export default ReportCard;
