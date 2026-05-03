// Model import
const User = require('../models/user');

// Service helper
const resetUsage = async (user) => {
    // Time check
    const now = new Date();

    // Day count
    const daysPassed = (now - user.resetUsageCount) / (1000 * 60 * 60 * 24);

    // Reset rule
    if (daysPassed >= 30) {
        user.usageCount = 0;
        user.resetUsageCount = now;
        await user.save();
    }

};

// Export
module.exports = { resetUsage };
