const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize.config');
const Estudiante = require('./estudiante.models');
const Materia = require('./materia.models');

const Matricula = sequelize.define('Matricula', {
    fechaMatricula: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        allowNull: false
    }
}, {
    timestamps: false
});

// Relacion muchos a muchos: un estudiante puede tener muchas materias
// y una materia puede tener muchos estudiantes.
Estudiante.belongsToMany(Materia, { through: Matricula, foreignKey: 'EstudianteId' });
Materia.belongsToMany(Estudiante, { through: Matricula, foreignKey: 'MateriaId' });

// Estas relaciones permiten usar include en los controladores de Matricula.
Matricula.belongsTo(Estudiante, { foreignKey: 'EstudianteId' });
Matricula.belongsTo(Materia, { foreignKey: 'MateriaId', as: 'materia' });

module.exports = Matricula;
