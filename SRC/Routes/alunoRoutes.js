const express = require('express');
const router = express.Router();
const AlunoController = require('../Controllers/alunoController');

router.get('/simples', AlunoController.listarSimples);


router.get('/relatorio', AlunoController.listarTudo);

router.get('/:rm', AlunoController.buscarPorRM);

// Criar novo aluno
router.post('/', AlunoController.criar);

// Atualizar aluno existente
router.put('/:rm', AlunoController.atualizar);

// Deletar aluno
router.delete('/:rm', AlunoController.deletar);

module.exports = router;