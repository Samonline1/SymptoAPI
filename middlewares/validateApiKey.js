const User = require('../models/user');

const validateApiKey = async (req, res, next) => {
    try {
        const key = req.headers['x-api-key'];

        if (!key) {
            return res.status(401).json({ error: "API key is required" });
        }


        const user = await User.findOne({ apiKey: key });

        if (!user) {
            return res.status(403).json({ error: 'Invalid API key' });
        }

        req.user = user;

        // console.log(req.user);


        next();

    } catch (error) {
        return res.status(500).json({ error: "Server error" });
    }


}

module.exports = { validateApiKey };