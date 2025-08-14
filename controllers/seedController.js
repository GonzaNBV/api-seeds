const Seed = require('../models/Seed');
exports.getAllSeeds = async (req, res) => {
  try {
    const seeds = await Seed.find();
    res.status(200).json(seeds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getSeedById = async (req, res) => {
    try {
        const seed = await Seed.findById(req.params.id);
        if (!seed) {
            return res.status(404).json({ message: 'Semilla no encontrada' });
        }
        res.status(200).json(seed);
    } catch (error) {
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
};
exports.createSeed = async (req, res) => {
  try {
    const seed = new Seed(req.body);
    await seed.save();
    res.status(201).json(seed);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
exports.updateSeed = async (req, res) => {
  try {
    const seed = await Seed.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!seed) {
      return res.status(404).json({ message: 'Semilla no encontrada' });
    }
    res.status(200).json(seed);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
exports.deleteSeed = async (req, res) => {
  try {
    const seed = await Seed.findByIdAndDelete(req.params.id);
    if (!seed) {
      return res.status(404).json({ message: 'Semilla no encontrada' });
    }
    res.status(200).json({ message: 'Semilla eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};