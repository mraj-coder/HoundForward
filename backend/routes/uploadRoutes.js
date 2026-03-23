const express = require('express');
const router = express.Router();

// Mock upload data
let mockUploads = [
  {
    uploadId: 'upload1',
    userId: 'user1',
    dogId: 'dog1',
    videoUrl: '/videos/sample1.mp4',
    healthScore: 85,
    trend: 'Improving',
    date: new Date('2024-03-15'),
    breedMatch: true
  },
  {
    uploadId: 'upload2',
    userId: 'user1',
    dogId: 'dog1',
    videoUrl: '/videos/sample2.mp4',
    healthScore: 88,
    trend: 'Stable',
    date: new Date('2024-03-20'),
    breedMatch: true
  }
];

// Simulate video upload
router.post('/', (req, res) => {
  const { userId, dogId, video, breed } = req.body;

  if (!userId || !dogId || !video) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Simulate breed validation (30% chance of mismatch alert)
  const breedMismatch = Math.random() > 0.7;

  if (breedMismatch) {
    return res.status(202).json({
      validation: 'warning',
      message: 'This video may not match selected breed',
      breed: breed,
      requiresConfirmation: true
    });
  }

  // Generate random health score
  const healthScore = Math.floor(Math.random() * 30) + 70; // 70-100
  const trend = ['Improving', 'Stable', 'Needs Attention'][Math.floor(Math.random() * 3)];

  const newUpload = {
    uploadId: `upload${Date.now()}`,
    userId,
    dogId,
    videoUrl: `/videos/video_${Date.now()}.mp4`,
    healthScore,
    trend,
    date: new Date(),
    breedMatch: true
  };

  mockUploads.push(newUpload);

  res.status(201).json({
    message: 'Video processed successfully',
    data: newUpload,
    pointsEarned: 10
  });
});

// Confirm breed mismatch (re-upload or confirm)
router.post('/confirm', (req, res) => {
  const { action, uploadData } = req.body;

  if (action === 'confirm') {
    const healthScore = Math.floor(Math.random() * 30) + 70;
    const newUpload = {
      uploadId: `upload${Date.now()}`,
      ...uploadData,
      healthScore,
      breedMatch: true,
      date: new Date()
    };

    mockUploads.push(newUpload);
    return res.status(201).json({
      message: 'Upload confirmed',
      data: newUpload,
      pointsEarned: 10
    });
  }

  res.json({ message: 'Ready for re-upload' });
});

// Get user uploads
router.get('/:userId', (req, res) => {
  const { userId } = req.params;
  const userUploads = mockUploads.filter(u => u.userId === userId);
  res.json({ uploads: userUploads, totalUploads: userUploads.length });
});

module.exports = router;
