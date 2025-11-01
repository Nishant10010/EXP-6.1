# Connecting React Frontend to Express API Using Axios

## Objective

Learn how to connect a React frontend application to a backend Express.js API using Axios to fetch data. This project helps you understand how to integrate frontend and backend parts of a full stack application and handle HTTP requests in React.

## Project Overview

This repository contains:
- A simple Express.js API that returns a list of products (each with a name and price)
- A React frontend application with a component that uses Axios to fetch product data
- Proper error handling and loading states
- Instructions for running both frontend and backend locally

---

## Backend Section: Express.js API

### Setup

1. Create a new directory for the backend:
```bash
mkdir server
cd server
npm init -y
npm install express cors
```

### Sample Express.js Code

Create `server.js` file:

```javascript
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Enable CORS for frontend requests
app.use(cors());

// Sample products data
const products = [
  { id: 1, name: 'Laptop', price: 999.99 },
  { id: 2, name: 'Mobile Phone', price: 599.99 },
  { id: 3, name: 'Headphones', price: 199.99 },
  { id: 4, name: 'Tablet', price: 349.99 },
  { id: 5, name: 'Smart Watch', price: 249.99 }
];

// Route to fetch all products
app.get('/api/products', (req, res) => {
  try {
    // Simulate API delay
    setTimeout(() => {
      res.json({
        success: true,
        data: products,
        message: 'Products fetched successfully'
      });
    }, 500);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
```

### Running the Backend

```bash
cd server
node server.js
```

The API will be available at `http://localhost:5000`

---

## Frontend Section: React Component with Axios

### Setup

1. Create a React app:
```bash
npx create-react-app client
cd client
npm install axios
```

### Sample React Component

Create `ProductsList.jsx` component:

```javascript
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProductsList.css';

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Make API call to backend
      const response = await axios.get('http://localhost:5000/api/products');
      
      if (response.data.success) {
        setProducts(response.data.data);
      } else {
        setError('Failed to fetch products');
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 
        'Error fetching products. Make sure the backend is running on http://localhost:5000'
      );
      console.error('Error details:', err);
    } finally {
      setLoading(false);
    }
  };

  // Render loading state
  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="container">
        <div className="error">
          <p>❌ {error}</p>
          <button onClick={fetchProducts}>Retry</button>
        </div>
      </div>
    );
  }

  // Render products list
  return (
    <div className="container">
      <h1>Product Catalog</h1>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="price">${product.price.toFixed(2)}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;
```

### Component Styling

Create `ProductsList.css`:

```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.product-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.product-card h3 {
  margin-top: 0;
  color: #333;
}

.price {
  font-size: 1.5em;
  color: #27ae60;
  font-weight: bold;
  margin: 10px 0;
}

.product-card button {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
  font-size: 1em;
  transition: background-color 0.3s ease;
}

.product-card button:hover {
  background-color: #2980b9;
}

.loading {
  text-align: center;
  font-size: 1.2em;
  color: #666;
  padding: 40px;
}

.error {
  background-color: #fee;
  border: 1px solid #fcc;
  border-radius: 4px;
  padding: 20px;
  text-align: center;
  color: #c00;
}

.error button {
  background-color: #c00;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
  transition: background-color 0.3s ease;
}

.error button:hover {
  background-color: #a00;
}
```

### Update App.js

Modify `src/App.js` to use the ProductsList component:

```javascript
import React from 'react';
import ProductsList from './components/ProductsList';
import './App.css';

function App() {
  return (
    <div className="App">
      <ProductsList />
    </div>
  );
}

export default App;
```

### Running the Frontend

```bash
cd client
npm start
```

The React app will open at `http://localhost:3000`

---

## How to Run Locally

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Step 1: Start the Backend Server

```bash
cd server
npm install
node server.js
```

You should see: `Server is running on http://localhost:5000`

### Step 2: Start the Frontend Application

In a new terminal:

```bash
cd client
npm install
npm start
```

The browser will automatically open to `http://localhost:3000`

### Step 3: Verify the Connection

1. The React app should display a list of 5 products with their names and prices
2. Each product card displays:
   - Product name
   - Price in USD format
   - "Add to Cart" button
3. Initially shows "Loading products..." while fetching data

---

## Error Handling

The component handles the following scenarios:

### Loading State
- Displays "Loading products..." while fetching data from the API
- Prevents multiple simultaneous requests

### Error State
- Displays error message if the backend is not running
- Shows helpful message: "Make sure the backend is running on http://localhost:5000"
- Provides a "Retry" button to attempt fetching again
- Logs detailed error information to the browser console

### Connection Issues

If you see the error "Error fetching products. Make sure the backend is running":

1. Verify the backend server is running on port 5000
2. Check that CORS is enabled in the Express app
3. Ensure both frontend and backend are running on the same network
4. Check the browser console for detailed error messages
5. Try refreshing the page or clicking the "Retry" button

---

## Project Structure

```
react-express-axios-products/
├── server/
│   ├── server.js
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductsList.jsx
│   │   │   └── ProductsList.css
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
└── README.md
```

---

## Key Concepts Covered

✅ **Express.js API Creation**: Building RESTful endpoints
✅ **CORS Configuration**: Enabling cross-origin requests
✅ **Axios HTTP Client**: Making GET requests from React
✅ **React Hooks**: Using useState and useEffect
✅ **Async/Await**: Handling asynchronous API calls
✅ **Error Handling**: Gracefully handling network and API errors
✅ **Loading States**: Providing user feedback during data fetching
✅ **Responsive UI**: Grid layout that adapts to screen size
✅ **Full Stack Integration**: Connecting frontend to backend

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS errors | Ensure `cors` package is installed and `app.use(cors())` is in server.js |
| Port 5000 already in use | Change PORT in server.js or kill the process using port 5000 |
| "Cannot find module" errors | Run `npm install` in both server and client directories |
| Blank page on frontend | Open browser console to check for errors |
| Products not displaying | Verify backend is running and responding at `/api/products` |

---

## Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [Axios Documentation](https://axios-http.com/)
- [React Hooks Guide](https://react.dev/reference/react)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## License

MIT License - Feel free to use this project for learning purposes.
