# NirmalaCollection&Sarees E-Commerce API

A comprehensive RESTful API for managing an e-commerce store specializing in sarees and dresses. Built with Node.js, Express, and MongoDB using Mongoose.

## 🎯 Features

- **Product Management**: Create, read, update, and delete products
- **Filtering**: Filter products by category, price range, and availability
- **Data Validation**: Comprehensive input validation using express-validator
- **Error Handling**: Robust error handling with descriptive messages
- **Pagination**: Support for paginated responses
- **MongoDB Integration**: Using Mongoose for schema validation and database operations
- **Environment Variables**: Secure configuration using dotenv
- **MVC Architecture**: Clean separation of concerns

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account or local MongoDB instance
- A valid MongoDB connection string

## 🚀 Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd /Users/srikanthsamudrala/api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Create a `.env` file (or update the existing one)
   - Add your MongoDB connection string:
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
   NODE_ENV=development
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   For development with auto-reload:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5000`

## 📚 Product Model

```javascript
{
  productId: String (UUID),
  name: String,
  category: String (Enum: "Saree", "Dress"),
  fabric: String,
  price: Number,
  discountPrice: Number (optional),
  size: String (Enum: "XS", "S", "M", "L", "XL", "XXL", "Free Size"),
  color: String,
  stockQuantity: Number,
  description: String,
  images: [String],
  availability: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints

### 1. Create a New Product
**POST** `/api/products`

Request body:
```json
{
  "name": "Silk Saree",
  "category": "Saree",
  "fabric": "Pure Silk",
  "price": 5000,
  "discountPrice": 4500,
  "size": "Free Size",
  "color": "Red",
  "stockQuantity": 10,
  "description": "Beautiful traditional silk saree with intricate designs",
  "images": ["https://example.com/image1.jpg", "https://example.com/image2.jpg"]
}
```

Response:
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "productId": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Silk Saree",
    ...
  }
}
```

### 2. Get All Products
**GET** `/api/products?page=1&limit=10`

Query parameters:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Products per page (default: 10)

### 3. Get Product by ID
**GET** `/api/products/:id`

Path parameter:
- `id`: Product ID (UUID)

### 4. Update Product
**PUT** `/api/products/:id`

Path parameter:
- `id`: Product ID (UUID)

Request body (all fields optional):
```json
{
  "name": "Updated Name",
  "price": 5500,
  "stockQuantity": 15
}
```

### 5. Delete Product
**DELETE** `/api/products/:id`

Path parameter:
- `id`: Product ID (UUID)

### 6. Get Products by Category
**GET** `/api/products/category/:category?page=1&limit=10`

Path parameter:
- `category`: Either "Saree" or "Dress"

Query parameters:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Products per page (default: 10)

### 7. Get Products by Price Range
**GET** `/api/products/price?min=1000&max=5000&page=1&limit=10`

Query parameters:
- `min` (required): Minimum price
- `max` (required): Maximum price
- `page` (optional): Page number (default: 1)
- `limit` (optional): Products per page (default: 10)

### 8. Get Available Products
**GET** `/api/products/available?page=1&limit=10`

Query parameters:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Products per page (default: 10)

### 9. Health Check
**GET** `/api/health`

## 🧪 Testing with cURL

### Create a product:
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Designer Dress",
    "category": "Dress",
    "fabric": "Cotton Blend",
    "price": 2000,
    "discountPrice": 1800,
    "size": "M",
    "color": "Blue",
    "stockQuantity": 20,
    "description": "Elegant cotton blend dress perfect for any occasion",
    "images": ["https://example.com/dress1.jpg"]
  }'
```

### Get all products:
```bash
curl http://localhost:5000/api/products
```

### Get products by category:
```bash
curl http://localhost:5000/api/products/category/Saree
```

### Get products by price range:
```bash
curl http://localhost:5000/api/products/price?min=1000&max=5000
```

### Update a product:
```bash
curl -X PUT http://localhost:5000/api/products/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 5500,
    "stockQuantity": 15
  }'
```

### Delete a product:
```bash
curl -X DELETE http://localhost:5000/api/products/550e8400-e29b-41d4-a716-446655440000
```

## 📁 Project Structure

```
├── config/
│   └── database.js          # MongoDB connection setup
├── controllers/
│   └── productController.js # Product business logic
├── middleware/
│   └── validation.js        # Express-validator rules
├── models/
│   └── Product.js           # Mongoose product schema
├── routes/
│   └── productRoutes.js     # API route definitions
├── server.js                # Main server file
├── package.json             # Project dependencies
├── .env                     # Environment variables (keep private)
├── .env.example             # Example environment file
├── .gitignore               # Git ignore patterns
└── README.md                # This file
```

## 🔒 Security Notes

1. **Never commit `.env` file** - It contains sensitive information like database credentials
2. **Always validate inputs** - Use the provided validation middleware
3. **Use environment variables** for sensitive data
4. **Enable MongoDB IP whitelist** for production

## 🐛 Troubleshooting

### MongoDB Connection Error
- Verify your `MONGO_URI` in `.env` is correct
- Check if MongoDB Atlas allows your IP address
- Ensure the database user has proper permissions

### Port Already in Use
- Change the `PORT` in `.env` file
- Or kill the process using the port: `lsof -ti:5000 | xargs kill -9`

### Validation Errors
- Check request body format matches the schema
- Ensure all required fields are provided
- Verify enum values are correct (Category: "Saree" or "Dress")

## 📝 API Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation description",
  "data": { /* response data */ },
  "pagination": { /* pagination info if applicable */ }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error information"
}
```

## 🔄 Future Enhancements

- User authentication and authorization
- Order management system
- Shopping cart functionality
- Review and rating system
- Payment gateway integration
- Inventory management
- Admin dashboard
- Search functionality
- Email notifications

## 📄 License

MIT License - Feel free to use this project for commercial or personal purposes.

## 👨‍💻 Author

NirmalaCollection&Sarees

## 📞 Support

For issues or questions, please refer to the documentation or create an issue.

---

**Happy Coding! 🚀**
