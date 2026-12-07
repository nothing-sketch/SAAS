
const express = require("express");
const router = express.Router();

const { createBusiness } = require("./business.controller");
const authMiddleware = require("../../middleware/auth.middleware");

router.post("/", authMiddleware, createBusiness);

module.exports = router;
