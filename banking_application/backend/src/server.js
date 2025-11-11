require("dotenv").config();
const express = require("express");
const cors = require("cors");

require("./config/database");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Request logging - MUST BE BEFORE ROUTES
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "Banking API v1.0 - Server is running" });
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Test route works!" });
});

// Load routes
console.log("📂 Loading routes...");

const authRoutes = require("./routes/authRoutes");
console.log("  ✓ authRoutes");

const userRoutes = require("./routes/userRoutes");
console.log("  ✓ userRoutes");

const accountRoutes = require("./routes/accountRoutes");
console.log("  ✓ accountRoutes");

const transactionRoutes = require("./routes/transactionRoutes");
console.log("  ✓ transactionRoutes");

const loanRoutes = require("./routes/loanRoutes");
console.log("  ✓ loanRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/accounts", accountRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/loans", loanRoutes);
console.log("  ✓ /api/loans mounted");

console.log("✅ All routes mounted");

const errorHandler = require("./middleware/errorHandler");

app.use((req, res, next) => {
  console.log(`❌ 404: ${req.method} ${req.url}`);
  res.status(404).json({ message: `Route not found: ${req.url}` });
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`🚀 Server: http://localhost:${port}`);
  console.log(`📍 API: http://localhost:${port}/api`);
});

module.exports = app;
