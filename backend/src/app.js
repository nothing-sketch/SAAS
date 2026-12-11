
const express = require("express");
const cors = require("cors");
const authRoutes = require("./modules/auth/auth.routes");
const businessRoutes = require("./modules/business/business.routes");
const salesRoutes = require("./modules/sales/sales.routes");
const app = express();


// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/business", businessRoutes);
app.use("/api/sales", salesRoutes);
// Home route
app.get("/", (req, res) => {
    res.send("Small Business SaaS API is running!");
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "API is healthy"
    });
});

module.exports = app;
