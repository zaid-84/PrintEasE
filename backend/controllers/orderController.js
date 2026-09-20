const Order = require("../models/Order");
const User = require("../models/User");

// ================= CREATE ORDER =================
exports.createOrder = async (req, res) => {
  try {
    const {
      shop,
      shopName,
      copies,
      printType,
      sides,
      paperSize,
      pages,
      price,
    } = req.body;

    // 🔐 generate pickup code
    const pickupCode = Math.floor(100000 + Math.random() * 900000);

    // ✅ get file from multer
    const fileName = req.file?.filename || "No file";
    const originalName = req.file?.originalname || "No file";

    // (optional) verify shop exists
    const shopUser = await User.findById(shop);
    if (!shopUser) {
      return res.status(404).json({ message: "Shop not found" });
    }

    const order = new Order({
      user: req.user.id,
      shop,
shopName:
  shopName ||
  shopUser?.shopName ||
  shopUser?.name ||
  "Unknown Shop",
      fileName,
      originalName,
      copies,
      printType,
      sides,
      paperSize,
      pages,
      price,
      pickupCode,
    });

    await order.save();

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Order creation failed" });
  }
};

// ================= USER → GET OWN ORDERS =================
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }) .populate("user", "name"); Y.sort("-createdAt");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= WORKER → GET OWN ORDERS =================
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      shop: req.user.id,
    }).sort("-createdAt");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// ================= WORKER → UPDATE STATUS =================
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true } // ✅ VERY IMPORTANT
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // 🔥 socket emit AFTER update
    const io = req.app.get("io");
    io.emit("orderUpdated", order);

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET ORDER BY ID =================
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (
      order.user.toString() !== req.user.id &&
      req.user.role !== "worker"
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= VERIFY PICKUP CODE =================
exports.verifyPickupCode = async (req, res) => {
  try {
    const { code } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.pickupCode !== code) {
      return res.status(400).json({ message: "Invalid pickup code" });
    }

    order.status = "Completed";
    await order.save();

    res.json({ message: "Order completed successfully", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};