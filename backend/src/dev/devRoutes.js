const express = require('express');
const { MenuItem, Table } = require('./stubModels');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.get(
  '/menu',
  asyncHandler(async (req, res) => {
    const items = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json({ success: true, count: items.length, data: items });
  })
);

router.get(
  '/tables',
  asyncHandler(async (req, res) => {
    const tables = await Table.find().sort({ number: 1 });
    res.json({ success: true, count: tables.length, data: tables });
  })
);

module.exports = router;