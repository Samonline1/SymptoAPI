// Model import
const User = require("../models/user");
// Key generator
const crypto = require("crypto");


// Controller
const registerUser = async (req, res) => {
    try {
        // Body read
        const { email } = req.body

        // Input check
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        // User lookup
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(200).json({
                success: true,
                message: "User already exists",
                apiKey: existingUser.apiKey
            });
        }

        // User create
        const apiKey = crypto.randomBytes(24).toString("hex");
        const newUser = await User.create({
            email,
            apiKey
        });
        return res.status(201).json({
            success: true,
            message: "User created successfully",
            apiKey: newUser.apiKey
        });

    } catch (error) {
        // Error response
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}

// Export
module.exports = { registerUser };
