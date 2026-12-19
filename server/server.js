
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

require("dotenv").config();

// Validate required environment variables at startup
if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is not configured");
  process.exit(1);
}

const app = express();

// Security headers
app.use(helmet());

// Restrict CORS to the frontend origin
const corsOptions = {
  origin: process.env.CORS_ORIGIN || "http://localhost:5173"
};

app.use(cors(corsOptions));

// Limit request body size
app.use(express.json({ limit: "100kb" }));

// Rate limiting for authentication routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts, try later"
  }
});

// Apply rate limiting to login and registration
app.use("/api/auth", authLimiter);
app.use("/api/auth", authRoutes);

// Task routes
app.use("/api/tasks", taskRoutes);

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TaskFlow API is running"
  });
});

// Server configuration
const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
