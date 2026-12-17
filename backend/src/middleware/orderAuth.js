// DEV: fake login. At integration, replace with the team's real middleware, e.g.
// module.exports = require('./auth');   // must export { protect, authorize }
module.exports = require('../dev/devAuth');