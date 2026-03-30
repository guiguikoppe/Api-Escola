const express = require('express');
const router = express.Router();
const CursoController = require('../Controllers/cursoController');

router.get('/', CursoController.listarTodos);
router.post('/', CursoController.criar);
router.put('/:id', CursoController.atualizar);
router.delete('/:id', CursoController.deletar);

module.exports = router;