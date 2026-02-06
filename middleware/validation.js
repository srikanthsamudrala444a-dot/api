import { body, param, query } from 'express-validator';

// Validation for creating a product
export const validateCreateProduct = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 3, max: 100 })
    .withMessage('Product name must be between 3 and 100 characters'),
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn(['Saree', 'Dress'])
    .withMessage('Category must be either "Saree" or "Dress"'),
  body('fabric')
    .trim()
    .notEmpty()
    .withMessage('Fabric type is required'),
  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('discountPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Discount price must be a positive number'),
  body('size')
    .notEmpty()
    .withMessage('Size is required')
    .isIn(['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'])
    .withMessage('Invalid size. Must be one of: XS, S, M, L, XL, XXL, Free Size'),
  body('color')
    .trim()
    .notEmpty()
    .withMessage('Color is required'),
  body('stockQuantity')
    .notEmpty()
    .withMessage('Stock quantity is required')
    .isInt({ min: 0 })
    .withMessage('Stock quantity must be a non-negative integer'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),
  body('images')
    .isArray({ min: 1 })
    .withMessage('At least one image URL is required')
    .custom((value) => {
      return value.every((url) => typeof url === 'string' && url.trim().length > 0);
    })
    .withMessage('All image entries must be non-empty strings'),
];

// Validation for updating a product
export const validateUpdateProduct = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Product name must be between 3 and 100 characters'),
  body('category')
    .optional()
    .isIn(['Saree', 'Dress'])
    .withMessage('Category must be either "Saree" or "Dress"'),
  body('fabric')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Fabric type cannot be empty'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('discountPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Discount price must be a positive number'),
  body('size')
    .optional()
    .isIn(['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'])
    .withMessage('Invalid size. Must be one of: XS, S, M, L, XL, XXL, Free Size'),
  body('color')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Color cannot be empty'),
  body('stockQuantity')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock quantity must be a non-negative integer'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),
  body('images')
    .optional()
    .isArray({ min: 1 })
    .withMessage('At least one image URL is required'),
];

// Validation for product ID parameter
export const validateProductId = [
  param('id')
    .notEmpty()
    .withMessage('Product ID is required'),
];

// Validation for category parameter
export const validateCategory = [
  param('category')
    .isIn(['Saree', 'Dress'])
    .withMessage('Invalid category. Must be either "Saree" or "Dress"'),
];
