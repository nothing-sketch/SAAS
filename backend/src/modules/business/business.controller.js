
const prisma = require("../../config/prisma");

async function createBusiness(req, res) {

    try {

        const name = req.body.name;

        if (!name || name.trim() === "") {
            return res.status(400).json({
                status: "error",
                message: "Business name is required."
            });
        }

        const business = await prisma.business.create({

            data: {
                name: name.trim(),

                members: {
                    create: {
                        userId: req.user.userId,
                        role: "OWNER"
                    }
                }
            }

        });

        res.status(201).json({
            status: "success",
            message: "Business created successfully.",
            business: business
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            status: "error",
            message: "Failed to create business."
        });

    }
}

module.exports = { createBusiness };
