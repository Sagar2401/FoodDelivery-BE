import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import menuRoutes from "./routes/menu.js";
import orderRoutes from "./routes/orders.js";
import authRoutes from "./routes/auth.js";
import { startOrderStatusCron } from "./jobs/orderStatusJob.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/menu", menuRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// Health check
app.get("/api/health", (req, res) => {
  console.log("Health check endpoint hit");
  res.json({ status: "OK", message: "Food Delivery API is running" });
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/food-delivery")
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
    // Start automatic order status updates (interval from env)
    startOrderStatusCron();
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });

export default app;
