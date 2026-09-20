const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🔥 Better: store both id + name
    shop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // worker
      required: true,
    },
    shopName: {
      type: String,
      required: true,
    },

    // 📄 File (basic for now)
    fileName: {
      type: String,
    },
    originalName: {
      type: String,
    },

    // 🖨️ Print options
    copies: {
      type: Number,
      required: true,
      min: 1,
    },
    printType: {
      type: String,
      enum: ["bw", "color"],
      required: true,
    },
    sides: {
      type: String,
      enum: ["single", "double"],
      required: true,
    },
    paperSize: {
      type: String,
      enum: ["A4", "A3"],
      default: "A4",
    },
    pages: {
      type: String, // "all" or "1-3,5"
      required: true,
    },

    // 💰 Price
    price: {
      type: Number,
      required: true,
    },

    // 📦 Status
    status: {
      type: String,
      enum: ["Pending", "Printing", "Ready", "Completed"],
      default: "Pending",
    },

    // 🔐 Pickup
    pickupCode: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);