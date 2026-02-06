import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      default: uuidv4,
      unique: true,
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Please provide a product name'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
    },
    category: {
      type: String,
      enum: ['Saree', 'Dress'],
      required: [true, 'Please select a category: Saree or Dress'],
    },
    fabric: {
      type: String,
      required: [true, 'Please provide fabric type'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please provide product price'],
      min: [0, 'Price cannot be negative'],
    },
    discountPrice: {
      type: Number,
      min: [0, 'Discount price cannot be negative'],
      validate: {
        validator: function (value) {
          return !value || value < this.price;
        },
        message: 'Discount price must be less than the original price',
      },
    },
    size: {
      type: String,
      required: [true, 'Please provide size'],
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'],
    },
    color: {
      type: String,
      required: [true, 'Please provide color'],
      trim: true,
    },
    stockQuantity: {
      type: Number,
      required: [true, 'Please provide stock quantity'],
      min: [0, 'Stock quantity cannot be negative'],
      default: 0,
    },
    description: {
      type: String,
      required: [true, 'Please provide product description'],
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    images: {
      type: [String],
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: 'Please provide at least one image URL',
      },
    },
    availability: {
      type: Boolean,
      default: function () {
        return this.stockQuantity > 0;
      },
    },
  },
  {
    timestamps: true,
  }
);

// Auto-update availability based on stock quantity
productSchema.pre('save', function (next) {
  this.availability = this.stockQuantity > 0;
  next();
});

const Product = mongoose.model('Product', productSchema);

export default Product;
