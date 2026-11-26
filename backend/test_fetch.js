const mongoose = require('mongoose');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
dotenv.config();

const User = require('./models/User');

async function testFetch() {
    await mongoose.connect(process.env.MONGO_URI);
    const user = await User.findOne();
    if (!user) return console.log("No users found");

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
    const response = await fetch('http://localhost:5000/api/analyze-symptoms', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ symptoms: 'headache' })
    });
    
    const text = await response.text();
    console.log('HTTP STATUS:', response.status);
    console.log('RESPONSE TEXT:', text);
    process.exit(0);
}
testFetch();
