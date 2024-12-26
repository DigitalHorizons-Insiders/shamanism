import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import bodyParser from "body-parser";
import Admin from "./models/authModels.js";
import dotenv from "dotenv";
import path from "path";
import magazineRoutes from "./routes/magazineRoutes.js";
import subscriberRoutes from "./routes/subscriberRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import magazineEmailRoutes from "./routes/magazineEmailRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import connectDB from "./config/database.js";
import loggerMiddleware, {
  errorLoggerMiddleware,
  logger,
} from "./middleware/loggerMiddleware.js";
import protectedRoute from "./routes/protectedRoute.js";
import { dirname } from "path";
import { fileURLToPath } from "url";
import morgan from "morgan";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config();

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URL, // Allow requests from your frontend
    credentials: true, // Allow sending credentials (cookies or Authorization headers)
  })
);
app.use(loggerMiddleware);
app.use(errorLoggerMiddleware);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Connect to database
connectDB().then(async () => {
  logger.info("Creating admin user");
  if (!(await Admin.findOne({ email: admin_email }))) {
    await Admin.insertMany([{ email: admin_email, password: hashed_password }]);
  }
});

// Add other routes
app.use("/magazine", magazineRoutes);
app.use("/user", userRoutes);
app.use("/subscribers", subscriberRoutes);
app.use("/auth", authRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api", protectedRoute);
app.use("/email", magazineEmailRoutes);
app.use("/file", fileRoutes);

// Admin seed
const admin_email = "pandeyajit233@gmail.com";
const admin_password = "admin123";

const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};
const hashed_password = await hashPassword(admin_password);

app.get("/", async (req, res) => {
  if (!(await Admin.findOne({ email: admin_email }))) {
    await Admin.insertMany([{ email: admin_email, password: hashed_password }]);
  }
  res.json({ message: "Welcome to the Shamanism" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});
