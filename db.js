// connection file  for mongoose database 

const mongoose = require('mongoose');
require('dotenv').config();

async function connectDB () {
    await mongoose.connect(process.env.MONGODB_LOCAL);
    console.log('MongoDB connected');
}

module.exports = {connectDB, mongoose};

