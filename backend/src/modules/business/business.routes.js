
const express = require("express");
const router = express.Router();

const {
    createBusiness,
    getMyBusiness
} = require("./business.controller");

const authMiddleware = require("../../middleware/auth.middleware");

router.post("/", authMiddleware, createBusiness);

router.get("/my-business", authMiddleware, getMyBusiness);

module.exports = router;
