const mongoose = require('mongoose');

const subscriberSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'unsubscribed'],
        default: 'pending'
    },
    confirmationToken: {
        type: String,
        required: true
    },
    confirmedAt: {
        type: Date
    },
    unsubscribedAt: {
        type: Date
    }
}, {
    timestamps: true
});

// Index for faster queries
subscriberSchema.index({ email: 1 });
subscriberSchema.index({ status: 1 });

module.exports = mongoose.model('Subscriber', subscriberSchema);