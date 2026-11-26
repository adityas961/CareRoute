const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const History = require('./models/History');
const featureController = require('./controllers/featureController');

async function run() {
    await mongoose.connect(process.env.MONGO_URI);
    let user = await User.findOne();
    if (!user) {
        user = await User.create({ email: 'test@test.com', password: 'abc' });
    }

    const req = {
        body: { symptoms: 'headache' },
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
    
    await featureController.analyzeSymptoms(req, res);
    process.exit(0);
}
run();
