const pool = require('../Config/database');

const CursoModel = {
    getAll: async () => {
        const res = await pool.query('SELECT * FROM Curso ORDER BY Idc');
        return res.rows;
    },
    create: async (dados) => {
        const { nomec, dtaber } = dados;
        const res = await pool.query('INSERT INTO Curso (Nomec, DTaber) VALUES ($1, $2) RETURNING *', [nomec, dtaber]);
        return res.rows[0];
    },
    update: async (id, dados) => {
        const { nomec, dtaber } = dados;
        const res = await pool.query('UPDATE Curso SET Nomec=$1, DTaber=$2 WHERE Idc=$3 RETURNING *', [nomec, dtaber, id]);
        return res.rows[0];
    },
    delete: async (id) => {
        await pool.query('DELETE FROM Curso WHERE Idc = $1', [id]);
        return { message: 'Curso removido' };
    }
};

module.exports = CursoModel;