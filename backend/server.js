const express = require("express");
const cors = require("cors");
require("dotenv").config();

const certificateRoutes = require("./routes/certificates");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/certificates", certificateRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Blockchain Certificate API is running",
    contract: process.env.CONTRACT_ADDRESS,
    network: process.env.RPC_URL?.includes("localhost") ? "local" : "testnet",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: err.message });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}`);
  console.log(`📋 Contract: ${process.env.CONTRACT_ADDRESS}`);
  console.log(`🔗 Network: ${process.env.RPC_URL}`);
});
