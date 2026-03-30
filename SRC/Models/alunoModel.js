const pool = require('../Config/database');

const AlunoModel = {
    // Busca todos os dados da View que você criou
    getRelatorioCompleto: async () => {
        const res = await pool.query('SELECT * FROM vw_dados_aluno');
        return res.rows;
    },

    // Exemplo de busca por um RM específico
    getById: async (rm) => {
        const res = await pool.query('SELECT * FROM Aluno WHERE RM = $1', [rm]);
        return res.rows[0];
    },

    getAllSimples: async () => {
    const res = await pool.query('SELECT * FROM Aluno ORDER BY RM');
    return res.rows;
},
create: async (dados) => {
        const { nome, email, tel, turma } = dados;
        const sql = 'INSERT INTO Aluno (Nome, Email, Tel, Turma) VALUES ($1, $2, $3, $4) RETURNING *';
        const res = await pool.query(sql, [nome, email, tel, turma]);
        return res.rows[0];
    },

    update: async (rm, dados) => {
        const { nome, email, tel, turma } = dados;
        const sql = 'UPDATE Aluno SET Nome=$1, Email=$2, Tel=$3, Turma=$4 WHERE RM=$5 RETURNING *';
        const res = await pool.query(sql, [nome, email, tel, turma, rm]);
        return res.rows[0];
    },

    delete: async (rm) => {
        await pool.query('DELETE FROM Aluno WHERE RM = $1', [rm]);
        return { message: 'Aluno removido com sucesso' };
    }
};

module.exports = AlunoModel;