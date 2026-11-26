const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const History = require('./models/History');
const featureController = require('./controllers/featureController');

async function run() {
    await mongoose.connect(process.env.MONGO_URI);
    let user = await User.findOne();

    const answers = {
        1: "7-8",
        2: "3-4 times a week",
        3: "6-8",
        4: "Rarely",
        5: "Low",
        6: "1-2 hours",
        7: "Every hour"
    };

    const req = {
        body: { answers },
        user: { userId: user._id }
    };
    
    const res = {
        status: (code) => ({
            json: (data) => console.log('STATUS', code, data)
        }),
        json: (data) => {
            console.log('SUCCESS JSON:', data);
        }
    };
    
    await featureController.analyzeRoutine(req, res);
    process.exit(0);
}
run();
