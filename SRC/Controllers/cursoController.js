const CursoModel = require('../Models/cursoModel');

const CursoController = {
    listarTodos: async (req, res) => {
        try {
            const cursos = await CursoModel.getAll();
            res.json(cursos);
        } catch (e) { res.status(500).json({ error: e.message }); }
    },
    criar: async (req, res) => {
        try {
            const novo = await CursoModel.create(req.body);
            res.status(201).json(novo);
        } catch (e) { res.status(500).json({ error: e.message }); }
    },
    atualizar: async (req, res) => {
        try {
            const atualizado = await CursoModel.update(req.params.id, req.body);
            res.json(atualizado);
        } catch (e) { res.status(500).json({ error: e.message }); }
    },
    deletar: async (req, res) => {
        try {
            await CursoModel.delete(req.params.id);
            res.json({ message: 'Curso excluído' });
        } catch (e) { res.status(500).json({ error: e.message }); }
    }
};

module.exports = CursoController;