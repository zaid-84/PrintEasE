const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
  },
  phone: {
  type: String,
  required: true,
},
  password: String,
  role: {
    type: String,
    enum: ["user", "worker"],
    default: "user",
  },
  role: {
  type: String,
  enum: ["user", "worker"],
},
shopName: String,
});

module.exports = mongoose.model("User", userSchema);