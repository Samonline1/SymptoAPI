const User = require('../models/user');

const incrementUsage = async (apiKey) => {
    await User.findOneAndUpdate(
        { apiKey },
        { $inc: { usageCount: 1 } },
        { returnDocument: 'after' });
};

module.exports = { incrementUsage };
