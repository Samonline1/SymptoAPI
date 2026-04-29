const User = require("../models/user");
const crypto = require("crypto");


const registerUser = async (req, res) => {
    try {
        const { email } = req.body

        // check email
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        // exiting user check 
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(200).json({
                success: true,
                message: "User already exists",
                apiKey: existingUser.apiKey
            });
        }

        // create user 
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
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}

module.exports = { registerUser };