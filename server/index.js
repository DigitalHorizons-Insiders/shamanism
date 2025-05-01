import express from "express";
import cors from "cors";
import Admin from "./models/authModels.js";
import dotenv from "dotenv";
import magazineRoutes from "./routes/magazineRoutes.js";
import subscriberRoutes from "./routes/subscriberRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import magazineEmailRoutes from "./routes/magazineEmailRoutes.js";
import qnaRoutes from "./routes/qnaRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import whatsHotRoutes from "./routes/whatsHotRoutes.js";
import astrologyRoutes from "./routes/astologyRoutes.js";
import connectDB from "./config/database.js";
import { retreatRoutes } from "./routes/retreatsRoutes.js";
import bcrypt from "bcryptjs";
import serverless from "serverless-http";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "Authorization", "x-email-api-key"]
  })
);

app.use(express.json());
app.use(express.text({ type: "text/html" }));

// Initialize database connection outside the handler
let dbInitialized = false;

const initializeDB = async () => {
  if (!dbInitialized) {
    await connectDB();
    if (!(await Admin.findOne({ email: process.env.ADMIN_EMAIL }))) {
      console.log("Creating admin user: " + process.env.ADMIN_EMAIL);
      const admin_password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
      await Admin.insertMany([
        {
          email: process.env.ADMIN_EMAIL,
          password: admin_password,
        },
      ]);
      console.log("Admin user created successfully.");
    }
    dbInitialized = true;
  }
};

app.use("/api/magazine", magazineRoutes);
app.use("/api/user", userRoutes);
app.use("/api/subscribers", subscriberRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/email", magazineEmailRoutes);
app.use("/api/file", fileRoutes);
app.use("/api/qna", qnaRoutes);
app.use("/api/posts", whatsHotRoutes);
app.use("/api/astrology", astrologyRoutes);
app.use("/api/retreats", retreatRoutes);

app.get("/", async (req, res) => {
  res.json({ message: "Welcome to the Shamanism." });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  initializeDB();
  console.log(`Server running on port ${PORT}`);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

export const handler = async (event, context) => {
  await initializeDB(); // Initialize DB on first invocation
  return serverless(app)(event, context);
};
