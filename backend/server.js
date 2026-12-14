
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
  path: path.join(__dirname, ".env"),
});

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

console.log("Auth routes:", authRoutes);
console.log("Auth routes type:", typeof authRoutes);
console.log("Is router:", typeof authRoutes === "function");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

console.log("authRoutes value:", authRoutes);
console.log("authRoutes type:", typeof authRoutes);

// Routes
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Hirely API is running");
});

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
