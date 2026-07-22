const Matricula = require('../models/matricula.model');
const Estudiante = require('../models/estudiante.models');
const Materia = require('../models/materia.models');

// Crea el registro que une un estudiante con una materia.
module.exports.matricularEstudiante = async (req, res) => {
    try {
        // Se aceptan ambos nombres para conservar tu ruta actual y facilitar el uso.
        const EstudianteId = req.body.EstudianteId || req.body.estudianteId;
        const MateriaId = req.body.MateriaId || req.body.materiaId;

        if (!EstudianteId || !MateriaId) {
            return res.status(400).json({ mensaje: 'EstudianteId y MateriaId son obligatorios' });
        }

        const estudiante = await Estudiante.findByPk(EstudianteId);
        const materia = await Materia.findByPk(MateriaId);
        if (!estudiante || !materia) {
            return res.status(404).json({ mensaje: 'El estudiante o la materia no existen' });
        }

        const matriculaExistente = await Matricula.findOne({ where: { EstudianteId, MateriaId } });
        if (matriculaExistente) {
            return res.status(400).json({ mensaje: 'El estudiante ya está matriculado en esta materia' });
        }

        const matriculaNueva = await Matricula.create({ EstudianteId, MateriaId });
        res.status(201).json(matriculaNueva);
    } catch (err) {
        res.status(500).json({ mensaje: 'Ocurrió un error al registrar la matrícula' });
    }
};

// Devuelve las materias que tiene matriculadas un estudiante.
module.exports.getEstudianteMatriculado = async (req, res) => {
    try {
        const { EstudianteId } = req.params;
        const matriculas = await Matricula.findAll({
            where: { EstudianteId },
            include: [{ model: Materia, as: 'materia' }]
        });
        res.json(matriculas);
    } catch (err) {
        res.status(500).json({ mensaje: 'Ocurrió un problema al obtener materias matriculadas' });
    }
};

module.exports.deleteEstudianteMatriculado = async (req, res) => {
    try {
        const { EstudianteId, MateriaId } = req.params;
        const matriculaEliminada = await Matricula.destroy({
            where: { EstudianteId, MateriaId }
        });

        if (!matriculaEliminada) {
            return res.status(404).json({ mensaje: 'No se encontró la matrícula' });
        }
        res.json({ mensaje: 'Matrícula eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar la matrícula' });
    }
};
