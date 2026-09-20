const express = require("express");
const router = express.Router();

// ✅ use your upload middleware file
const upload = require("../middleware/upload");

const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  getOrderById,
  verifyPickupCode,
} = require("../controllers/orderController");

const { protect, authorize } = require("../middleware/authMiddleware");


// ================= USER ROUTES =================

// ✅ Create order with file upload
router.post(
  "/",
  protect,
  authorize("user"),
  upload.single("file"),
  createOrder
);

// Get logged-in user's orders
router.get("/my", protect, authorize("user"), getUserOrders);

// Get single order
router.get("/:id", protect, getOrderById);


// ================= WORKER ROUTES =================

// Get all orders (worker)
router.get("/", protect, authorize("worker"), getAllOrders);

// Update order status
router.put("/:id/status", protect, authorize("worker"), updateOrderStatus);

// Verify pickup code
router.post(
  "/:id/verify",
  protect,
  authorize("worker"),
  verifyPickupCode
);

module.exports = router;