const protect = (req, res, next) => {
  req.user = {
    _id: null,
    name: 'Demo Waiter',
    role: 'waiter',
  };
  next();
};

const authorize = (...allowedRoles) => (req, res, next) => {
  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'You are not authorized to perform this action',
    });
  }

  next();
};

module.exports = { protect, authorize };