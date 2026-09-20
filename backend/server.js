// server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");

// ✅ routes
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const shopRoutes = require("./routes/shopRoutes");

const app = express();

const server = http.createServer(app);

// ✅ middleware
app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// ✅ routes
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/shops", shopRoutes);

// ✅ test route
app.get("/", (req, res) => {
  res.send("PrintEase Backend Running");
});

// make io accessible globally
app.set("io", io);

// ✅ port
const PORT = process.env.PORT || 5000;

// ✅ DB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });