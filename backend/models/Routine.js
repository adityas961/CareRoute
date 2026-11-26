const mongoose = require('mongoose');

const routineSchema = new mongoose.Schema({
    answers: {
        type: Object,
        required: true
    },
    overall_score: {
        type: Number,
        required: true
    },
    category_scores: {
        type: Object,
        required: true
    },
    recommendations: {
        type: [String],
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Routine', routineSchema);
