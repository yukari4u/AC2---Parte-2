
const express = require('express');
const router = express.Router(); 
const controller = require('../controllers/professoresControllers'); 

router.get('/', controller.listarTodosProfessores);

router.get('/:id', controller.buscarProfessorPorID);

router.get('/:id/turmas', controller.listarTurmasProfessor);

router.get('/departamento/:departamento', controller.listarProfessoresPorDepartamento);

router.put('/:id', controller.atualizarProfessor);

router.post('/:id/turmas', controller.adicionarTurmaProfessor);

router.delete('/:id', controller.removerProfessor);

module.exports = router; 