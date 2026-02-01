const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      next();
    } catch(err) {
      return res.status(401).json({ message: 'Token no válido' });
    }
  } else {
    return res.status(401).json({ message: 'No autorizado, sin token' });
  }
};

module.exports = { protect };
