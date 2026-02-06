import Product from '../models/Product.js';
import { validationResult } from 'express-validator';

// Create a new product
export const createProduct = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, category, fabric, price, discountPrice, size, color, stockQuantity, description, images } = req.body;

    const product = new Product({
      name,
      category,
      fabric,
      price,
      discountPrice,
      size,
      color,
      stockQuantity,
      description,
      images,
    });

    const savedProduct = await product.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: savedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message,
    });
  }
};

// Get all products with optional pagination
export const getAllProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalProducts = await Product.countDocuments();
    const products = await Product.find().skip(skip).limit(limit).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Products retrieved successfully',
      data: products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalProducts / limit),
        totalProducts,
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving products',
      error: error.message,
    });
  }
};

// Get product by ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findOne({ productId: id });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product retrieved successfully',
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving product',
      error: error.message,
    });
  }
};

// Update product by ID
export const updateProduct = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { id } = req.params;
    const updateData = req.body;

    // Validate category if provided
    if (updateData.category && !['Saree', 'Dress'].includes(updateData.category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category. Must be either "Saree" or "Dress"',
      });
    }

    const product = await Product.findOneAndUpdate({ productId: id }, updateData, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating product',
      error: error.message,
    });
  }
};

// Delete product by ID
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findOneAndDelete({ productId: id });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message,
    });
  }
};

// Get products by category
export const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    // Validate category
    if (!['Saree', 'Dress'].includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category. Must be either "Saree" or "Dress"',
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalProducts = await Product.countDocuments({ category });
    const products = await Product.find({ category }).skip(skip).limit(limit).sort({ createdAt: -1 });

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No products found in category: ${category}`,
      });
    }

    res.status(200).json({
      success: true,
      message: `${category}s retrieved successfully`,
      data: products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalProducts / limit),
        totalProducts,
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving products by category',
      error: error.message,
    });
  }
};

// Get products by price range
export const getProductsByPriceRange = async (req, res) => {
  try {
    const { min, max } = req.query;

    // Validate inputs
    if (min === undefined || max === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both min and max price parameters',
      });
    }

    const minPrice = parseFloat(min);
    const maxPrice = parseFloat(max);

    if (isNaN(minPrice) || isNaN(maxPrice)) {
      return res.status(400).json({
        success: false,
        message: 'Price values must be valid numbers',
      });
    }

    if (minPrice < 0 || maxPrice < 0) {
      return res.status(400).json({
        success: false,
        message: 'Price values cannot be negative',
      });
    }

    if (minPrice > maxPrice) {
      return res.status(400).json({
        success: false,
        message: 'Minimum price cannot be greater than maximum price',
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalProducts = await Product.countDocuments({
      price: { $gte: minPrice, $lte: maxPrice },
    });

    const products = await Product.find({
      price: { $gte: minPrice, $lte: maxPrice },
    })
      .skip(skip)
      .limit(limit)
      .sort({ price: 1 });

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No products found in price range ₹${minPrice} - ₹${maxPrice}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Products retrieved successfully',
      data: products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalProducts / limit),
        totalProducts,
        limit,
      },
      priceRange: {
        min: minPrice,
        max: maxPrice,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving products by price range',
      error: error.message,
    });
  }
};

// Get available products
export const getAvailableProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalProducts = await Product.countDocuments({ availability: true });
    const products = await Product.find({ availability: true }).skip(skip).limit(limit).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Available products retrieved successfully',
      data: products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalProducts / limit),
        totalProducts,
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving available products',
      error: error.message,
    });
  }
};
