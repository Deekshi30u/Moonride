const express = require('express');
const router = express.Router();

// Create payment order
router.post('/create-order', (req, res) => {
  const order = {
    id: 'order_' + Date.now(),
    amount: req.body.amount || 100000,
    currency: 'INR',
    receipt: 'receipt_' + Date.now()
  };
  
  res.json({
    success: true,
    order
  });
});

// Verify payment
router.post('/verify', (req, res) => {
  res.json({
    success: true,
    message: 'Payment verified successfully'
  });
});

// Get payment methods
router.get('/methods', (req, res) => {
  const methods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      description: 'Pay with your credit or debit card'
    },
    {
      id: 'upi',
      name: 'UPI',
      description: 'Pay using UPI apps like Google Pay, PhonePe'
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      description: 'Pay using your bank account'
    }
  ];
  
  res.json({
    success: true,
    methods
  });
});

module.exports = router;
