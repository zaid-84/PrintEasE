const express = require("express");
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderById,
  verifyPickupCode,
} = require("../controllers/orderController");


const { protect, authorize } = require("../middleware/authMiddleware");

// USER
router.post("/", protect, authorize("user"), createOrder);
router.get("/my", protect, authorize("user"), getUserOrders);
router.get("/:id", protect, getOrderById);

// WORKER
router.get("/", protect, authorize("worker"), getAllOrders);
router.put("/:id/status", protect, authorize("worker"), updateOrderStatus);
router.post(
  "/:id/verify",
  protect,
  authorize("worker"),
  verifyPickupCode
);

module.exports = router;
