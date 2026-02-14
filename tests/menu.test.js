import request from "supertest";
import mongoose from "mongoose";
import app from "../server.js";
import MenuItem from "../models/MenuItem.js";

describe("Menu API", () => {
  beforeAll(async () => {
    const mongoUri =
      process.env.MONGODB_URI || "mongodb://localhost:27017/food-delivery-test";
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await MenuItem.deleteMany({});
  });

  describe("GET /api/menu", () => {
    it("should return an empty array when no menu items exist", async () => {
      const response = await request(app).get("/api/menu");
      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    it("should return all available menu items", async () => {
      const menuItem1 = await MenuItem.create({
        name: "Pizza",
        description: "Delicious pizza",
        price: 12.99,
        image: "https://example.com/pizza.jpg",
        available: true,
      });

      const menuItem2 = await MenuItem.create({
        name: "Burger",
        description: "Tasty burger",
        price: 8.99,
        image: "https://example.com/burger.jpg",
        available: true,
      });

      const response = await request(app).get("/api/menu");
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
      expect(response.body[0].name).toBe(menuItem1.name);
    });

    it("should not return unavailable items", async () => {
      await MenuItem.create({
        name: "Unavailable Item",
        description: "Not available",
        price: 10.99,
        image: "https://example.com/item.jpg",
        available: false,
      });

      const response = await request(app).get("/api/menu");
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(0);
    });
  });

  describe("GET /api/menu/:id", () => {
    it("should return a menu item by ID", async () => {
      const menuItem = await MenuItem.create({
        name: "Pizza",
        description: "Delicious pizza",
        price: 12.99,
        image: "https://example.com/pizza.jpg",
      });
      const response = await request(app).get(`/api/menu/${menuItem._id}`);
      expect(response.status).toBe(200);
      expect(response.body.name).toBe("Pizza");
      expect(response.body.price).toBe(12.99);
    });

    it("should return 404 for non-existent menu item", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app).get(`/api/menu/${fakeId}`);
      expect(response.status).toBe(404);
    });
  });
});
