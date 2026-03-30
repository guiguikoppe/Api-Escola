const AlunoModel = require('../Models/alunoModel');

const AlunoController = {
    listarTudo: async (req, res) => {
        try {
            const dados = await AlunoModel.getRelatorioCompleto();
            res.status(200).json(dados);
        } catch (erro) {
            res.status(500).json({ error: 'Erro ao buscar dados dos alunos', details: erro.message });
        }
    },

    buscarPorRM: async (req, res) => {
        try {
            const { rm } = req.params;
            const aluno = await AlunoModel.getById(rm);
            if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado' });
            res.status(200).json(aluno);
        } catch (erro) {
            res.status(500).json({ error: 'Erro ao buscar aluno', details: erro.message });
        }
    },

    listarSimples: async (req, res) => {
    try {
        const dados = await AlunoModel.getAllSimples();
        res.status(200).json(dados);
    } catch (erro) {
        res.status(500).json({ error: 'Erro ao buscar alunos simples' });
    }
},

criar: async (req, res) => {
        try {
            const novoAluno = await AlunoModel.create(req.body);
            res.status(201).json(novoAluno);
        } catch (erro) {
            res.status(500).json({ error: erro.message });
        }
    },

    atualizar: async (req, res) => {
        try {
            const alunoAtualizado = await AlunoModel.update(req.params.rm, req.body);
            res.status(200).json(alunoAtualizado);
        } catch (erro) {
            res.status(500).json({ error: erro.message });
        }
    },

    deletar: async (req, res) => {
        try {
            const resultado = await AlunoModel.delete(req.params.rm);
            res.status(200).json(resultado);
        } catch (erro) {
            res.status(500).json({ error: erro.message });
        }
    }
};

module.exports = AlunoController;