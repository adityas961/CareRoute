const mongoose = require('mongoose');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
dotenv.config();

const User = require('./models/User');

async function testToken() {
    await mongoose.connect(process.env.MONGO_URI);
    const user = await User.findOne();
    if (!user) return console.log("No users found");

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
    const req = {
        header: () => `Bearer ${token}`
    };
    const res = {
        status: (code) => ({
            json: (data) => console.log('AUTH FAILED', code, data)
        })
    };
    const next = () => console.log('AUTH SUCCESS');

    const authMiddleware = require('./middleware/auth');
    authMiddleware(req, res, next);
    process.exit(0);
}
testToken();
