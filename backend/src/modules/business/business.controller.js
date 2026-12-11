
const prisma = require("../../config/prisma");

async function createBusiness(req, res) {

    try {

        const name = req.body.name;
        const businessType = req.body.businessType;
        const platform = req.body.platform;
        const address = req.body.address;
        const contactNumber = req.body.contactNumber;

        if (!name || name.trim() === "") {
            return res.status(400).json({
                status: "error",
                message: "Business name is required."
            });
        }

        const business = await prisma.business.create({

            data: {
                name: name.trim(),
                businessType: businessType,
                platform: platform,
                address: address,
                contactNumber: contactNumber,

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


// Get Latest Business
async function getMyBusiness(req, res) {

    try {

        console.log("1. Business API called");
        console.log("2. User ID:", req.user.userId);

        const membership = await prisma.businessMember.findFirst({

            where: {
                userId: req.user.userId
            },

            orderBy: {
                createdAt: "desc"
            },

            include: {
                business: true
            }

        });

        console.log("3. Database query completed");
        console.log("4. Membership:", membership);

        if (!membership) {

            return res.status(404).json({
                status: "error",
                message: "No business found."
            });

        }

        return res.status(200).json({

            status: "success",
            business: membership.business

        });

    } catch (error) {

        console.log("Business API Error:", error);

        return res.status(500).json({
            status: "error",
            message: "Failed to load business information."
        });

    }
}


module.exports = {
    createBusiness,
    getMyBusiness
};
