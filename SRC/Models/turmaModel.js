const pool = require('../Config/database');

const TurmaModel = {
    getAll: async () => {
        const res = await pool.query('SELECT * FROM Turmas ORDER BY Idt');
        return res.rows;
    },
    create: async (dados) => {
        const { nomet, cursoid, qtdalu } = dados;
        const res = await pool.query('INSERT INTO Turmas (Nomet, CursoID, QtdAlu) VALUES ($1, $2, $3) RETURNING *', [nomet, cursoid, qtdalu]);
        return res.rows[0];
    },
    update: async (id, dados) => {
        const { nomet, cursoid, qtdalu } = dados;
        const res = await pool.query('UPDATE Turmas SET Nomet=$1, CursoID=$2, QtdAlu=$3 WHERE Idt=$4 RETURNING *', [nomet, cursoid, qtdalu, id]);
        return res.rows[0];
    },
    delete: async (id) => {
        await pool.query('DELETE FROM Turmas WHERE Idt = $1', [id]);
        return { message: 'Turma removida' };
    }
};

module.exports = TurmaModel;