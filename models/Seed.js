const mongoose = require('mongoose');
const SeedSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  climaIdeal: { type: String, required: true, trim: true },
  tiempoGerminacion: { type: Number, required: true },
  profundidadSiembra: Number,
  epocaSiembra: String,
  riego: String,
  alturaMaxima: Number,
  descripcion: String,
  stock: { type: Number, required: true, default: 0 },
  precio: { type: Number, required: true },
  imagen: String
}, { timestamps: true });
module.exports = mongoose.model('Seed', SeedSchema);