const express = require('express');
const router = express.Router();

// Generate mock report
router.get('/:userId', (req, res) => {
  const { userId } = req.params;

  const report = {
    reportId: `report_${Date.now()}`,
    userId,
    generatedDate: new Date(),
    healthScore: Math.floor(Math.random() * 30) + 70,
    overallStatus: 'Good',
    recommendations: [
      'Continue regular exercise routine',
      'Monitor gait consistency',
      'Maintain healthy weight'
    ],
    previousScores: [75, 78, 80, 85, 88],
    trend: 'Improving',
    report_type: 'basic'
  };

  res.json(report);
});

// Advanced report (after multiple uploads)
router.get('/advanced/:userId', (req, res) => {
  const { userId } = req.params;

  const advancedReport = {
    reportId: `report_adv_${Date.now()}`,
    userId,
    generatedDate: new Date(),
    healthScore: 85,
    overallStatus: 'Excellent',
    gaitAnalysis: {
      symmetry: 'Normal',
      stride: 'Consistent',
      posture: 'Good'
    },
    riskFactors: [],
    recommendations: [
      'Maintain current exercise regimen',
      'Regular vet checkups recommended',
      'Continue uploading for trend analysis'
    ],
    previousScores: [75, 78, 80, 85, 88, 86, 89, 91],
    comparisons: {
      breedAverage: 82,
      ageGroup: 84,
      globalAverage: 80
    },
    trend: 'Strongly Improving',
    report_type: 'advanced',
    sharable: true,
    pdfReady: true
  };

  res.json(advancedReport);
});

module.exports = router;
