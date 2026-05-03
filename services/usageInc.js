// Model import
const User = require('../models/user');

// Service helper
const incrementUsage = async (apiKey) => {
    // Counter update
    await User.findOneAndUpdate(
        { apiKey },
        { $inc: { usageCount: 1 } },
        { returnDocument: 'after' });
};

// Export
module.exports = { incrementUsage };
