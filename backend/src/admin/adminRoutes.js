const express = require('express');
const controller = require('./adminController');

const router = express.Router();

const addCrudRoutes = (path, handlers) => {
  router.get(`/${path}`, handlers.getAll);
  router.post(`/${path}`, handlers.create);
  router.put(`/${path}/:id`, handlers.update);
  router.delete(`/${path}/:id`, handlers.remove);
};

addCrudRoutes('menu', controller.menu);
addCrudRoutes('tables', controller.tables);
addCrudRoutes('staff', controller.staff);
addCrudRoutes('inventory', controller.inventory);

router.get('/sales', controller.getSales);

module.exports = router;