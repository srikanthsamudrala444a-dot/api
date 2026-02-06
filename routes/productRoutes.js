import express from 'express';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getProductsByPriceRange,
  getAvailableProducts,
} from '../controllers/productController.js';
import {
  validateCreateProduct,
  validateUpdateProduct,
  validateProductId,
  validateCategory,
} from '../middleware/validation.js';

const router = express.Router();

// Product CRUD operations
router.post('/', validateCreateProduct, createProduct);
router.get('/', getAllProducts);
router.get('/available', getAvailableProducts);
router.get('/category/:category', validateCategory, getProductsByCategory);
router.get('/price', getProductsByPriceRange);
router.get('/:id', validateProductId, getProductById);
router.put('/:id', validateProductId, validateUpdateProduct, updateProduct);
router.delete('/:id', validateProductId, deleteProduct);

export default router;
