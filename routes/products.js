const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { isAuthenticatedUser, authorizeRoles } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Mock products data
const mockProducts = [
  {
    _id: '1',
    name: 'Electric Tractor Model E-100',
    description: 'High-performance electric tractor for modern farming',
    price: 150000,
    discountPercentage: 10,
    category: 'Electric Tractors',
    stock: 15,
    ratings: 4.5,
    numOfReviews: 25,
    images: [
      { url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop' }
    ],
    specifications: {
      power: '50 HP',
      batteryCapacity: '100 kWh',
      range: '8 hours',
      weight: '2.5 tons'
    }
  },
  {
    _id: '2',
    name: 'Smart Battery Pack Pro',
    description: 'Advanced battery system for electric farming equipment',
    price: 75000,
    discountPercentage: 0,
    category: 'Battery Packs',
    stock: 30,
    ratings: 4.8,
    numOfReviews: 18,
    images: [
      { url: 'https://images.unsplash.com/photo-1609592806598-ef472b1f7b1c?w=400&h=300&fit=crop' }
    ],
    specifications: {
      capacity: '50 kWh',
      voltage: '400V',
      cycleLife: '2000 cycles',
      warranty: '3 years'
    }
  },
  {
    _id: '3',
    name: 'Solar Charging Station',
    description: 'Eco-friendly solar charging solution for electric tractors',
    price: 120000,
    discountPercentage: 15,
    category: 'Charging Stations',
    stock: 8,
    ratings: 4.6,
    numOfReviews: 12,
    images: [
      { url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop' }
    ],
    specifications: {
      powerOutput: '25 kW',
      solarCapacity: '30 kWp',
      chargingTime: '4-6 hours',
      efficiency: '95%'
    }
  },
  {
    _id: '4',
    name: 'IoT Farming Controller',
    description: 'Smart controller for precision agriculture',
    price: 45000,
    discountPercentage: 5,
    category: 'Accessories',
    stock: 50,
    ratings: 4.3,
    numOfReviews: 35,
    images: [
      { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop' }
    ],
    specifications: {
      connectivity: '4G/WiFi',
      sensors: 'GPS, Soil, Weather',
      batteryLife: '24 hours',
      range: '500m'
    }
  }
];

// Get all products
router.get('/', (req, res) => {
  const { search, category, minPrice, maxPrice, rating, page = 1 } = req.query;
  
  let filteredProducts = [...mockProducts];
  
  // Search filter
  if (search) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  // Category filter
  if (category && category !== 'All') {
    filteredProducts = filteredProducts.filter(product =>
      product.category === category
    );
  }
  
  // Price filter
  if (minPrice || maxPrice) {
    filteredProducts = filteredProducts.filter(product => {
      const price = product.price;
      return (!minPrice || price >= parseInt(minPrice)) &&
             (!maxPrice || price <= parseInt(maxPrice));
    });
  }
  
  // Rating filter
  if (rating) {
    filteredProducts = filteredProducts.filter(product =>
      product.ratings >= parseInt(rating)
    );
  }
  
  // Pagination
  const productsPerPage = 12;
  const startIndex = (page - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    products: paginatedProducts,
    currentPage: parseInt(page),
    totalPages: Math.ceil(filteredProducts.length / productsPerPage),
    totalProducts: filteredProducts.length,
    productsPerPage
  });
});

// Get single product
router.get('/:id', (req, res) => {
  const product = mockProducts.find(p => p._id === req.params.id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.json({
    success: true,
    product
  });
});

// Get featured products
router.get('/featured', (req, res) => {
  const featuredProducts = mockProducts.filter(product => product.ratings >= 4.5);
  
  res.json({
    success: true,
    products: featuredProducts
  });
});

// Get new arrivals
router.get('/new-arrivals', (req, res) => {
  const newArrivals = mockProducts.slice(0, 4);
  
  res.json({
    success: true,
    products: newArrivals
  });
});

module.exports = router;

