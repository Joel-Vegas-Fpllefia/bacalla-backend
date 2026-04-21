import Bacala from "../models/Bacala.js";

// Listar todos los bacala
const get_bacala = async (req, res) => {
  try {
    const dades = await Bacala.find().sort({ createdAt: -1 });
    res.json({
      total: dades.length,
      dades,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Filtrar por id
const get_bacala_id = async (req, res) => {
  try {
    const bacala = await Bacala.findById(req.params.id);
    if (!bacala) {
      return res.status(404).json({
        error: "Bacala No encontrado",
      });
    }
    res.json(bacala);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Crear bacala
const create_bacala = async (req,res) => {
  try {
    const nova = await Bacala.create(req.body);
    res.status(201).json(nova);
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
export { get_bacala, get_bacala_id,create_bacala};
