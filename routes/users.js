const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { getDomiciliarios } = require('../controllers/userController');

router.get('/', protect, authorize('coordinador'), getDomiciliarios);

module.exports = router;
