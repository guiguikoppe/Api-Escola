const express = require('express');
const router = express.Router();
const TurmaController = require('../Controllers/turmaController');

router.get('/', TurmaController.listarTodas);
router.post('/', TurmaController.criar);
router.put('/:id', TurmaController.atualizar);
router.delete('/:id', TurmaController.deletar);

module.exports = router;