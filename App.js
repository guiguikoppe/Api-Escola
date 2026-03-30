const express = require('express');
const app = express();

// Importar as rotas
const alunoRoutes = require('./SRC/Routes/alunoRoutes');
const cursoRoutes = require('./SRC/Routes/cursoRoutes');
const turmaRoutes = require('./SRC/Routes/turmaRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.send(`
        <h1>Menu API Escola</h1>
        <p>Alunos (Simples): localhost:3000/alunos/simples</p>
        <p>Alunos (Relatorio): localhost:3000/alunos/relatorio</p>
        <p>Cursos: localhost:3000/cursos</p>
        <p>Turmas: localhost:3000/turmas</p>
    `);
});

// Registrar rotas
app.use('/alunos', alunoRoutes);
app.use('/cursos', cursoRoutes);
app.use('/turmas', turmaRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor ON em http://localhost:${PORT}`);
});