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
import qnaRoutes from "./routes/qnaRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import connectDB from "./config/database.js";
import loggerMiddleware, {
  errorLoggerMiddleware,
  logger,
} from "./middleware/loggerMiddleware.js";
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
  if (!(await Admin.findOne({ email: process.env.ADMIN_EMAIL }))) {
    logger.info("Creating admin user: " + process.env.ADMIN_EMAIL);

    if (!process.env.ADMIN_PASSWORD) {
      throw new Error("ADMIN_PASSWORD is not defined in environment variables");
    }

    const admin_password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await Admin.insertMany([
      {
        email: process.env.ADMIN_EMAIL,
        password: admin_password,
      },
    ]);
  }
});

// Add other routes
app.use("/server/api/magazine", magazineRoutes);
app.use("/server/api/user", userRoutes);
app.use("/server/api/subscribers", subscriberRoutes);
app.use("/server/api/auth", authRoutes);
app.use("/server/api/articles", articleRoutes);
app.use("/server/api/email", magazineEmailRoutes);
app.use("/server/api/file", fileRoutes);
app.use("/server/api/qna", qnaRoutes);

app.get("/server/api", async (req, res) => {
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
