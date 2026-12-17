const Counter = require('../models/Counter');

const generateKotNumber = async () => {
  const counter = await Counter.findOneAndUpdate(
    { _id: 'kot' },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return `KOT-${String(counter.seq).padStart(4, '0')}`;
};

module.exports = generateKotNumber;