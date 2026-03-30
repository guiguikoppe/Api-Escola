const TurmaModel = require('../Models/turmaModel');

const TurmaController = {
    listarTodas: async (req, res) => {
        try {
            const turmas = await TurmaModel.getAll();
            res.json(turmas);
        } catch (e) { res.status(500).json({ error: e.message }); }
    },
    criar: async (req, res) => {
        try {
            const nova = await TurmaModel.create(req.body);
            res.status(201).json(nova);
        } catch (e) { res.status(500).json({ error: e.message }); }
    },
    atualizar: async (req, res) => {
        try {
            const atualizada = await TurmaModel.update(req.params.id, req.body);
            res.json(atualizada);
        } catch (e) { res.status(500).json({ error: e.message }); }
    },
    deletar: async (req, res) => {
        try {
            await TurmaModel.delete(req.params.id);
            res.json({ message: 'Turma excluída' });
        } catch (e) { res.status(500).json({ error: e.message }); }
    }
};

module.exports = TurmaController;