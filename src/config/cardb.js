const mongoose = require('mongoose');
const env = require('dotenv');
env.config();

const connectDb = async () => {
    await mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log('MongoDB connected');
    })
    .catch((error)=>{
        console.log(`MongoDB connection failed: ${error.message}`);
        process.exit(1);
    })
}

module.exports = connectDb;