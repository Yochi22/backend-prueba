const Order = require('../models/Order');


exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);

    
    const publicOrder = {
      trackingCode: order.trackingCode,
      customer: order.customer,
      pickupAddress: order.pickupAddress,
      deliveryAddress: order.deliveryAddress,
      packages: order.packages,
      weight: order.weight,
      status: order.status,
      createdAt: order.createdAt
    };

    res.status(201).json(publicOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


exports.getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('assignedTo', 'name');
  res.json(orders);
};


exports.assignOrder = async (req, res) => {
  const { domiciliarioId } = req.body;

  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: 'Orden no encontrada' });
  }

  order.assignedTo = domiciliarioId;
  order.status = 'asignada';
  await order.save();

  res.json(order);
};


exports.updateOrderStatus = async (req, res) => {
  const { status, note } = req.body;

  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: 'Orden no encontrada' });
  }

  order.status = status;
  if (note) order.notes.push(note);

  await order.save();
  res.json(order);
};


exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ assignedTo: req.user.id });
  res.json(orders);
};

exports.trackOrder = async (req, res) => {
  try {
    const { trackingCode } = req.params;

    const order = await Order.findOne({ trackingCode });

    if (!order) {
      return res.status(404).json({ message: 'Orden no encontrada' });
    }

    const publicOrder = {
      trackingCode: order.trackingCode,
      status: order.status,
      customer: order.customer,
      pickupAddress: order.pickupAddress,
      deliveryAddress: order.deliveryAddress,
      packages: order.packages,
      weight: order.weight,
      notes: order.notes, 
      updatedAt: order.updatedAt
    };

    res.json(publicOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

