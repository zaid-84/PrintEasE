const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    shopName: {
      type: String,
      required: true,
    },
    copies: Number,
    printType: String, // bw | color
    sides: String, // single | double
    pages: String, // all | 1-3,5
    price: Number,
    status: {
      type: String,
      enum: ["Pending", "Printing", "Ready", "Completed"],
      default: "Pending",
    },
    pickupCode: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
