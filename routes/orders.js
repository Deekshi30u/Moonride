const express = require('express');
const router = express.Router();

// Mock orders data
const mockOrders = [
  {
    _id: '1',
    orderItems: [
      {
        name: 'Electric Tractor Model E-100',
        quantity: 1,
        price: 150000,
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop',
        product: '1'
      }
    ],
    user: {
      _id: '1',
      name: 'Demo User',
      email: 'demo@example.com'
    },
    shippingInfo: {
      address: '123 Main St',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      pinCode: '560001',
      phoneNo: '9876543210'
    },
    paymentInfo: {
      id: 'pay_123456789',
      status: 'succeeded'
    },
    paidAt: new Date(),
    itemsPrice: 150000,
    taxPrice: 27000,
    shippingPrice: 0,
    totalPrice: 177000,
    orderStatus: 'Processing',
    deliveredAt: null,
    createdAt: new Date()
  }
];

// Get all orders (admin)
router.get('/', (req, res) => {
  res.json({
    success: true,
    orders: mockOrders
  });
});

// Get single order
router.get('/:id', (req, res) => {
  const order = mockOrders.find(o => o._id === req.params.id);
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }
  
  res.json({
    success: true,
    order
  });
});

// Create new order
router.post('/', (req, res) => {
  const newOrder = {
    _id: Date.now().toString(),
    orderItems: req.body.orderItems || [],
    user: {
      _id: '1',
      name: 'Demo User',
      email: 'demo@example.com'
    },
    shippingInfo: req.body.shippingInfo || {},
    paymentInfo: {
      id: 'pay_' + Date.now(),
      status: 'succeeded'
    },
    paidAt: new Date(),
    itemsPrice: req.body.itemsPrice || 0,
    taxPrice: req.body.taxPrice || 0,
    shippingPrice: req.body.shippingPrice || 0,
    totalPrice: req.body.totalPrice || 0,
    orderStatus: 'Processing',
    deliveredAt: null,
    createdAt: new Date()
  };
  
  mockOrders.push(newOrder);
  
  res.status(201).json({
    success: true,
    order: newOrder
  });
});

// Get my orders
router.get('/my-orders', (req, res) => {
  res.json({
    success: true,
    orders: mockOrders
  });
});

module.exports = router;
