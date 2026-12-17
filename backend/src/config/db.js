const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error('MONGO_URI is missing. Create backend/.env (see .env.example).');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host} / ${conn.connection.name}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.error('Check: password, Atlas Network Access (IP allow list), and the connection string.');
    process.exit(1);
  }
};

module.exports = connectDB;