// ============================================================
// CONFIGURAÇÃO DO BANCO DE DADOS PostgreSQL
// ============================================================

require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT) || 5432,
});

// ============================================================
// TESTAR CONEXÃO E EXIBIR A VIEW
// ============================================================

const testarConexao = async () => {
  try {
    const client = await pool.connect();
    console.log('✅ Conectado ao PostgreSQL com sucesso!');
    
    // Consulta a view definida no banco
    const res = await client.query('SELECT * FROM vw_dados_aluno');
    
    console.log('\n--- Dados da View (vw_dados_aluno) ---');
    console.table(res.rows);

    client.release();
  } catch (erro) {
    console.error('❌ Erro ao conectar ou consultar a View:', erro.message);
  }
};

// Executa o teste ao iniciar o arquivo
testarConexao();

// ============================================================
// EXPORTAR O POOL
// ============================================================

module.exports = pool;