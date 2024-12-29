import jwt from "jsonwebtoken";
import User from "../models/usersModels.js";
import Admin from "../models/authModels.js";

export const authenticateToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    try {
      const admin = await Admin.findById(decoded.id);
      const user = await User.findById(decoded.id);
      if (!user && !admin) {
        return res
          .status(401)
          .json({ message: "User not found. Invalid Token" });
      }
      req.user = user;
      next();
    } catch (error) {
      return res.status(500).json({ message: "Internal server error" });
    }
  });
};

export const emailApiKeyVerify = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  const emailApiKey = req.headers["x-email-api-key"];

  if (!emailApiKey) {
    return res.status(401).json({ message: "No email API key provided" });
  }

  const decodedEmailApiKey = Buffer.from(emailApiKey, "base64").toString(
    "utf-8"
  );

  if (decodedEmailApiKey !== process.env.EMAIL_API_KEY) {
    return res.status(401).json({ message: "Invalid email API key" });
  }

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    try {
      const admin = await Admin.findById(decoded.id);
      const user = await User.findById(decoded.id);
      if (!user && !admin) {
        return res
          .status(401)
          .json({ message: "User not found. Invalid Token" });
      }
      req.user = user;
      next();
    } catch (error) {
      return res.status(500).json({ message: "Internal server error" });
    }
  });
};
