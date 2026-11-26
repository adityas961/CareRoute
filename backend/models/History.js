const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['symptom', 'routine'],
        required: true
    },
    // Used for symptom checker
    input_text: {
        type: String,
    },
    // Used for routine
    answers: {
        type: Object,
    },
    // The raw JSON result from AI
    result_data: {
        type: Object,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('History', historySchema);
