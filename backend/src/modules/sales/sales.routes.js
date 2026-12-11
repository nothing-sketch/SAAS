
const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middleware/auth.middleware");

const {
    createOrder,
    getAllOrders
} = require("./sales.controller");

// Authentication
router.use(authMiddleware);

// Create Order
router.post("/", createOrder);

// Get All Orders
router.get("/", getAllOrders);

module.exports = router;
