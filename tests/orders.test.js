import request from 'supertest';
import mongoose from 'mongoose';
import app from '../server.js';
import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';

describe('Orders API', () => {
  let menuItem1, menuItem2;

  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/food-delivery-test';
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Order.deleteMany({});
    await MenuItem.deleteMany({});

    menuItem1 = await MenuItem.create({
      name: 'Pizza',
      description: 'Delicious pizza',
      price: 12.99,
      image: 'https://example.com/pizza.jpg',
      available: true,
    });

    menuItem2 = await MenuItem.create({
      name: 'Burger',
      description: 'Tasty burger',
      price: 8.99,
      image: 'https://example.com/burger.jpg',
      available: true,
    });
  });

  describe('POST /api/orders', () => {
    it('should create a new order with valid data', async () => {
      const orderData = {
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [
          { menuItemId: menuItem1._id.toString(), quantity: 2 },
          { menuItemId: menuItem2._id.toString(), quantity: 1 },
        ],
      };

      const response = await request(app)
        .post('/api/orders')
        .send(orderData);

      expect(response.status).toBe(201);
      expect(response.body.customerName).toBe('John Doe');
      expect(response.body.status).toBe('Order Received');
      expect(response.body.items).toHaveLength(2);
      expect(response.body.totalAmount).toBe(12.99 * 2 + 8.99 * 1);
    });

    it('should return 400 for missing required fields', async () => {
      const orderData = {
        customerName: 'John Doe',
        // Missing address and phone
        items: [{ menuItemId: menuItem1._id.toString(), quantity: 1 }],
      };

      const response = await request(app)
        .post('/api/orders')
        .send(orderData);

      expect(response.status).toBe(400);
      expect(response.body.errors).toBeDefined();
    });

    it('should return 400 for empty items array', async () => {
      const orderData = {
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [],
      };

      const response = await request(app)
        .post('/api/orders')
        .send(orderData);

      expect(response.status).toBe(400);
    });

    it('should return 404 for non-existent menu item', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const orderData = {
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [{ menuItemId: fakeId.toString(), quantity: 1 }],
      };

      const response = await request(app)
        .post('/api/orders')
        .send(orderData);

      expect(response.status).toBe(404);
    });

    it('should return 400 for unavailable menu item', async () => {
      const unavailableItem = await MenuItem.create({
        name: 'Unavailable',
        description: 'Not available',
        price: 10.99,
        image: 'https://example.com/item.jpg',
        available: false,
      });

      const orderData = {
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [{ menuItemId: unavailableItem._id.toString(), quantity: 1 }],
      };

      const response = await request(app)
        .post('/api/orders')
        .send(orderData);

      expect(response.status).toBe(400);
    });
  });

  describe('GET /api/orders', () => {
    it('should return all orders', async () => {
      const order1 = await Order.create({
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [{ menuItemId: menuItem1._id, name: 'Pizza', price: 12.99, quantity: 1 }],
        totalAmount: 12.99,
      });

      const order2 = await Order.create({
        customerName: 'Jane Smith',
        customerAddress: '456 Oak Ave',
        customerPhone: '987-654-3210',
        items: [{ menuItemId: menuItem2._id, name: 'Burger', price: 8.99, quantity: 1 }],
        totalAmount: 8.99,
      });

      const response = await request(app).get('/api/orders');
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
    });
  });

  describe('GET /api/orders/:id', () => {
    it('should return a single order by ID', async () => {
      const order = await Order.create({
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [{ menuItemId: menuItem1._id, name: 'Pizza', price: 12.99, quantity: 1 }],
        totalAmount: 12.99,
      });

      const response = await request(app).get(`/api/orders/${order._id}`);
      expect(response.status).toBe(200);
      expect(response.body.customerName).toBe('John Doe');
    });

    it('should return 404 for non-existent order', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app).get(`/api/orders/${fakeId}`);
      expect(response.status).toBe(404);
    });
  });

  describe('PATCH /api/orders/:id/status', () => {
    it('should update order status', async () => {
      const order = await Order.create({
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [{ menuItemId: menuItem1._id, name: 'Pizza', price: 12.99, quantity: 1 }],
        totalAmount: 12.99,
        status: 'Order Received',
      });

      const response = await request(app)
        .patch(`/api/orders/${order._id}/status`)
        .send({ status: 'Preparing' });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('Preparing');
    });

    it('should return 400 for invalid status', async () => {
      const order = await Order.create({
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [{ menuItemId: menuItem1._id, name: 'Pizza', price: 12.99, quantity: 1 }],
        totalAmount: 12.99,
      });

      const response = await request(app)
        .patch(`/api/orders/${order._id}/status`)
        .send({ status: 'Invalid Status' });

      expect(response.status).toBe(400);
    });
  });

  describe('DELETE /api/orders/:id', () => {
    it('should delete an order', async () => {
      const order = await Order.create({
        customerName: 'John Doe',
        customerAddress: '123 Main St',
        customerPhone: '123-456-7890',
        items: [{ menuItemId: menuItem1._id, name: 'Pizza', price: 12.99, quantity: 1 }],
        totalAmount: 12.99,
      });

      const response = await request(app).delete(`/api/orders/${order._id}`);
      expect(response.status).toBe(200);

      const deletedOrder = await Order.findById(order._id);
      expect(deletedOrder).toBeNull();
    });
  });
});
