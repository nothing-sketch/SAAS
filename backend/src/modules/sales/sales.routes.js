const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middleware/auth.middleware");
const { createOrder } = require("./sales.controller");

// Authentication
router.use(authMiddleware);

// Create Order
router.post("/", createOrder);

module.exports = router;