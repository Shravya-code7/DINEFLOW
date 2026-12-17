const { getIO } = require('../socket');

const emitNewOrder = (order) => {
  const io = getIO();
  if (io) io.emit('order:new', order);
};

const emitStatusChanged = (order) => {
  const io = getIO();
  if (io) io.emit('order:statusChanged', order);
};

module.exports = { emitNewOrder, emitStatusChanged };