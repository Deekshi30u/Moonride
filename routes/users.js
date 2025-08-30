const express = require('express');
const router = express.Router();

// Mock users data
const mockUsers = [
  {
    _id: '1',
    name: 'Demo User',
    email: 'demo@example.com',
    role: 'user',
    avatar: {
      public_id: 'avatars/demo',
      url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    createdAt: new Date()
  },
  {
    _id: '2',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin',
    avatar: {
      public_id: 'avatars/admin',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    createdAt: new Date()
  }
];

// Get all users (admin)
router.get('/', (req, res) => {
  res.json({
    success: true,
    users: mockUsers
  });
});

// Get single user
router.get('/:id', (req, res) => {
  const user = mockUsers.find(u => u._id === req.params.id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  
  res.json({
    success: true,
    user
  });
});

// Update user profile
router.put('/profile', (req, res) => {
  const updatedUser = {
    _id: '1',
    name: req.body.name || 'Demo User',
    email: req.body.email || 'demo@example.com',
    role: 'user',
    avatar: {
      public_id: 'avatars/demo',
      url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    createdAt: new Date()
  };
  
  res.json({
    success: true,
    user: updatedUser
  });
});

// Change password
router.put('/change-password', (req, res) => {
  res.json({
    success: true,
    message: 'Password updated successfully'
  });
});

module.exports = router;
