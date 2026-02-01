const User = require('../models/User');

const getDomiciliarios = async (req, res) => {
  const users = await User.find({ role: 'domiciliario' }).select('-password');
  res.json(users);
};

module.exports = { getDomiciliarios };
git