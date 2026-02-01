const mongoose = require('mongoose');
const { customAlphabet } = require('nanoid'); 


const nanoid = customAlphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 8);

const orderSchema = new mongoose.Schema({
  trackingCode: {
    type: String,
    unique: true,
    default: () => nanoid() 
  },

  customer: {
    name: { type: String, required: true },
    phone: { type: String, required: true }
  },

  pickupAddress: { type: String, required: true },
  deliveryAddress: { type: String, required: true },

  packages: { type: Number, required: true },
  weight: { type: Number },

  status: {
    type: String,
    enum: ['creada', 'asignada', 'recogida', 'en_transito', 'entregada', 'con_problemas'],
    default: 'creada'
  },

  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },

  notes: [String],
  deliveryPhoto: String

}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);