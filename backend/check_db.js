const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const History = require('./models/History');

async function checkDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB Cloud successfully.');
        
        const userCount = await User.countDocuments();
        console.log(`Number of registered users: ${userCount}`);
        
        const historyCount = await History.countDocuments();
        console.log(`Number of history entries saved: ${historyCount}`);
        
        process.exit(0);
    } catch (err) {
        console.error('Database connection failed:', err);
        process.exit(1);
    }
}

checkDB();
