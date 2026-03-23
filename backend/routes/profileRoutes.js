const express = require('express');
const router = express.Router();

// Mock user data
let mockUsers = {
  user1: {
    userId: 'user1',
    name: 'John Doe',
    email: 'john@example.com',
    dog: {
      dogId: 'dog1',
      name: 'Max',
      breed: 'Golden Retriever',
      dob: '2020-03-15',
      age: 4,
      weight: 32,
      weightUnit: 'kg',
      coatType: 'Long-haired',
      knownConditions: []
    },
    totalPoints: 150,
    currentStreak: 5,
    badges: ['First Upload', 'Week Warrior'],
    profileCompletionBonus: true
  }
};

// Create or update dog profile
router.post('/', (req, res) => {
  const { userId, dog } = req.body;

  if (!userId || !dog) {
    return res.status(400).json({ error: 'userId and dog data required' });
  }

  mockUsers[userId] = {
    ...mockUsers[userId],
    dog: dog,
    profileCompletionBonus: true
  };

  res.status(201).json({
    message: 'Profile created successfully',
    data: mockUsers[userId]
  });
});

// Get user profile
router.get('/:userId', (req, res) => {
  const { userId } = req.params;

  if (!mockUsers[userId]) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json(mockUsers[userId]);
});

// Get all profiles (for leaderboard)
router.get('/', (req, res) => {
  res.json(Object.values(mockUsers));
});

module.exports = router;
