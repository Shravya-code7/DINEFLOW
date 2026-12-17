require('dotenv').config();
const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const { initSocket } = require('./socket');

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const start = async () => {
  await connectDB();

  const server = http.createServer(app);
  initSocket(server, CLIENT_URL);

  server.listen(PORT, () => {
    console.log(`DineFlow API running on http://localhost:${PORT}`);
  });
};

start();