const Materia = require('../models/materia.models');

module.exports.getMateria = async (_, res) => {
    try {
        const materias = await Materia.findAll();
        res.json(materias);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al obtener las materias' });
    }
};

module.exports.getMateriaById = async (req, res) => {
    try {
        const materia = await Materia.findByPk(req.params.materiaId);
        if (!materia) {
            return res.status(404).json({ mensaje: 'Materia no encontrada' });
        }
        res.json(materia);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al obtener la materia' });
    }
};

module.exports.createMateria = async (req, res) => {
    try {
        const { nombre } = req.body;
        const materiaNueva = await Materia.create({ nombre });
        res.status(201).json(materiaNueva);
    } catch (err) {
        res.status(400).json({ mensaje: err.message || 'Error al crear la materia' });
    }
};

module.exports.updateMateria = async (req, res) => {
    try {
        const materia = await Materia.findByPk(req.params.materiaId);
        if (!materia) {
            return res.status(404).json({ mensaje: 'Materia no encontrada' });
        }
        await materia.update({ nombre: req.body.nombre });
        res.json(materia);
    } catch (err) {
        res.status(400).json({ mensaje: err.message || 'Error al actualizar la materia' });
    }
};

module.exports.deleteMateria = async (req, res) => {
    try {
        const materia = await Materia.findByPk(req.params.materiaId);
        if (!materia) {
            return res.status(404).json({ mensaje: 'Materia no encontrada' });
        }
        await materia.destroy();
        res.json({ mensaje: 'Materia eliminada exitosamente' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar la materia' });
    }
};
