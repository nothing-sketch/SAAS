const authMiddleware = require("../../middleware/auth.middleware");
const express = require("express");
const router = express.Router();

const { register, login } = require("./auth.controller");

// Registration API
router.post("/register", register);

// Login API
router.post("/login", login);
// Protected Profile API
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        status: "success",
        message: "You are authenticated",
        userId: req.user.userId
    });
});

module.exports = router;