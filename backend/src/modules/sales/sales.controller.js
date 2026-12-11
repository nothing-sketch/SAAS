const prisma = require("../../config/prisma");

async function createOrder(req, res) {
    try {
        const {
            customerName,
            customerPhone,
            deliveryAddress,
            orderSource,
            items,
            discount,
            deliveryCharge
        } = req.body;

        // Basic validation
        if (!customerName || !customerPhone || !deliveryAddress) {
            return res.status(400).json({
                status: "error",
                message: "Customer information is required."
            });
        }

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                status: "error",
                message: "At least one item is required."
            });
        }

        // Find user's business
        const membership = await prisma.businessMember.findFirst({
            where: {
                userId: req.user.userId
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        if (!membership) {
            return res.status(404).json({
                status: "error",
                message: "No business found."
            });
        }

        // Calculate subtotal
        let subtotal = 0;

        for (const item of items) {
            if (
                !item.productName ||
                !Number.isInteger(Number(item.quantity)) ||
                Number(item.quantity) <= 0 ||
                !Number.isFinite(Number(item.unitPrice)) ||
                Number(item.unitPrice) < 0
            ) {
                return res.status(400).json({
                    status: "error",
                    message: "Invalid order item information."
                });
            }

            subtotal += Number(item.quantity) * Number(item.unitPrice);
        }

        // Calculate final total
        const discountAmount = Number(discount || 0);
        const deliveryAmount = Number(deliveryCharge || 0);

        if (
            !Number.isFinite(discountAmount) ||
            !Number.isFinite(deliveryAmount) ||
            discountAmount < 0 ||
            deliveryAmount < 0 ||
            discountAmount > subtotal
        ) {
            return res.status(400).json({
                status: "error",
                message: "Invalid discount or delivery charge."
            });
        }

        subtotal = Number(subtotal.toFixed(2));

        const total = Number(
            (subtotal - discountAmount + deliveryAmount).toFixed(2)
        );

        // Create order
        const order = await prisma.order.create({
            data: {
                orderNumber: `ORD-${Date.now()}-${require("crypto").randomBytes(3).toString("hex")}`,
                businessId: membership.businessId,
                customerName,
                customerPhone,
                deliveryAddress,
                orderSource,
                subtotal: subtotal.toFixed(2),
                discount: discountAmount.toFixed(2),
                deliveryCharge: deliveryAmount.toFixed(2),
                total: total.toFixed(2),

                items: {
                    create: items.map((item) => ({
                        productName: item.productName,
                        quantity: Number(item.quantity),
                        unitPrice: Number(item.unitPrice).toFixed(2),
                        subtotal: (
                            Number(item.quantity) * Number(item.unitPrice)
                        ).toFixed(2)
                    }))
                }
            },
            include: {
                items: true
            }
        });

        return res.status(201).json({
            status: "success",
            message: "Order created successfully.",
            order
        });

    } catch (error) {
        console.log("Create Order Error:", error);

        return res.status(500).json({
            status: "error",
            message: "Failed to create order."
        });
    }
}

module.exports = {
    createOrder,
    getAllOrders
};
// Get All Orders
async function getAllOrders(req, res) {
    try {
        // Find user's business
        const membership = await prisma.businessMember.findFirst({
            where: {
                userId: req.user.userId
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        if (!membership) {
            return res.status(404).json({
                status: "error",
                message: "No business found."
            });
        }

        // Get all orders
        const orders = await prisma.order.findMany({
            where: {
                businessId: membership.businessId
            },
            include: {
                items: true
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            status: "success",
            totalOrders: orders.length,
            orders
        });

    } catch (error) {
        console.log("Get Orders Error:", error);

        return res.status(500).json({
            status: "error",
            message: "Failed to load orders."
        });
    }
}