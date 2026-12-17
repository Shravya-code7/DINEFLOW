
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'DineFlow API is running' });
});

// DEV ONLY
require('./dev/stubModels');
app.use('/api', require('./dev/devRoutes'));

// MODULE 4
app.use('/api/orders', require('./routes/orderRoutes'));

// MODULE 6
app.use('/api/admin', require('./admin/adminRoutes'));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
