import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Optional authentication - adds user to req if token is valid, but doesn't require it
export const optionalAuthenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select("-password");
        if (user) {
          req.user = user;
        }
      } catch (error) {
        // Invalid token, continue without user
      }
    }
    next();
  } catch (error) {
    next();
  }
};
