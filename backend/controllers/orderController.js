const Order = require("../models/Order");

// USER → CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const {
      shopName,
      copies,
      printType,
      sides,
      pages,
      price,
    } = req.body;

    const pickupCode = Math.floor(100000 + Math.random() * 900000).toString();

    const order = await Order.create({
      user: req.user.id,
      shopName,
      copies,
      printType,
      sides,
      pages,
      price,
      pickupCode,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// USER → GET OWN ORDERS
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort("-createdAt");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// WORKER → GET ALL ORDERS
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort("-createdAt");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// WORKER → UPDATE STATUS
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// USER → GET ORDER BY ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Allow only owner or worker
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
// WORKER → VERIFY PICKUP CODE & COMPLETE ORDER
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
