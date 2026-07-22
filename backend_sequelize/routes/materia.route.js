const MateriaController = require('../controllers/materia.controllers')
const router = require("express").Router();

router.get('/materia', MateriaController.getMateria);
router.post('/materia', MateriaController.createMateria);
router.get('/materia/:materiaId', MateriaController.getMateriaById);
router.put('/materia/:materiaId', MateriaController.updateMateria);
router.delete('/materia/:materiaId', MateriaController.deleteMateria);

module.exports = router;
