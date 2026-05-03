// Model import
const User = require('../models/user');
// Reset helper
const { resetUsage } = require('../services/resetUsage');

// Middleware
const validateApiKey = async (req, res, next) => {
    try {
        // Header read
        const key = req.headers['x-api-key'];

        // Key check
        if (!key) {
            return res.status(401).json({ error: "API key is required" });
        }


        // User lookup
        const user = await User.findOne({ apiKey: key });

        // User check
        if (!user) {
            return res.status(403).json({ error: 'Invalid API key' });
        }

        // Reset check
        await resetUsage(user);

        // Request attach
        req.user = user;

        // console.log(req.user);


        // Continue flow
        next();

    } catch (error) {
        // Error response
        return res.status(500).json({ error: "Server error" });
    }


}

// Export
module.exports = { validateApiKey };
