// Mongoose import
const mongoose = require('mongoose');


// Schema setup
const user = mongoose.Schema({
    // Email field
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // Key field
    apiKey: {
        type: String,
        required: true,
        unique: true
    },

    // Limit field
    monthlyLimit: {
        type: Number,
        default: 100
    },

    // Usage field
    usageCount: {
        type: Number,
        default: 0
    },
    // Reset field
    resetUsageCount: {
        type: Date,
        default: Date.now
    },
})

// Model export
module.exports = mongoose.model("user", user);
