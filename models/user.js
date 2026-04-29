const mongoose = require('mongoose');


const user = mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    apiKey: {
        type: String,
        required: true,
        unique: true
    },

    monthlyLimit: {
        type: Number,
        default: 1000
    },

    usageCount: {
        type: Number,
        default: 0
    },

})

module.exports = mongoose.model("user", user);