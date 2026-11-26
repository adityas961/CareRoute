const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
if (process.env.MONGO_URI && process.env.MONGO_URI !== 'your_mongodb_connection_string_here') {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log('Connected to MongoDB Cloud'))
        .catch(err => console.error('MongoDB connection error:', err));
} else {
    console.log('No valid MONGO_URI provided. Skipping database connection.');
}

// Mount Routers
const authRoutes = require('./routes/authRoutes');
const featureRoutes = require('./routes/featureRoutes');

app.use('/api/auth', authRoutes);
app.use('/api', featureRoutes);

app.listen(PORT, () => {
    console.log(`Node.js server running on http://localhost:${PORT}`);
});
