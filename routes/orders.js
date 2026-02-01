const express = require('express');
const router = express.Router();

const { trackOrder } = require('../controllers/orderController');


router.get('/track/:trackingCode', trackOrder);


const {
  createOrder,
  getAllOrders,
  assignOrder,
  updateOrderStatus,
  getMyOrders
} = require('../controllers/orderController');

const { protect, authorize } = require('../middleware/auth');


router.post('/', createOrder);


router.get('/', protect, authorize('coordinador'), getAllOrders);
router.put('/:id/assign', protect, authorize('coordinador'), assignOrder);


router.get('/my-orders', protect, authorize('domiciliario'), getMyOrders);
router.put('/:id/status', protect, authorize('domiciliario'), updateOrderStatus);



module.exports = router;
