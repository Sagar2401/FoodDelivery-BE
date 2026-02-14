# Food Delivery Backend API

Backend API for the food delivery order management system built with Node.js, Express, and MongoDB.

## Features

- RESTful API endpoints for menu and orders
- MongoDB integration for data persistence
- Input validation using express-validator
- Comprehensive test suite using Jest and Supertest
- Real-time order status updates support

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file based on `.env.example`:

```bash
PORT=6000
MONGODB_URI=mongodb://localhost:27017/food-delivery
NODE_ENV=development
```

3. Make sure MongoDB is running locally or update `MONGODB_URI` to your MongoDB instance.

4. Run the server:

```bash
npm run dev
```

## API Endpoints

### Menu

- `GET /api/menu` - Get all available menu items
- `GET /api/menu/:id` - Get a single menu item by ID

### Orders

- `POST /api/orders` - Create a new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get a single order by ID
- `PATCH /api/orders/:id/status` - Update order status
- `DELETE /api/orders/:id` - Delete an order

## Testing

Run tests:

```bash
npm test
```

## Order Status Flow

1. Order Received (default)
2. Preparing
3. Out for Delivery
4. Delivered
# FoodDelivery-BE
