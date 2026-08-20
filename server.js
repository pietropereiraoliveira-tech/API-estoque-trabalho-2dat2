// Nome(s): __________________________
const express = require('express');
const fs = require('fs');
const app = express();
const ARQUIVO = 'alunos.json';
app.use(express.json()); // permite ler o corpo (body) em JSON
// Lê os alunos do arquivo e retorna um array
function lerAlunos() {
return JSON.parse(fs.readFileSync(ARQUIVO, 'utf-8'));
}
// Salva o array de volta no arquivo
function salvarAlunos(alunos) {
fs.writeFileSync(ARQUIVO, JSON.stringify(alunos, null, 2));
}
// GET /alunos -> lista todos (PRONTA)
app.get('/alunos', (req, res) => {
res.json(lerAlunos());
});
// POST /alunos -> matricula um novo aluno (PRONTA)
app.post('/alunos', (req, res) => {
const alunos = lerAlunos();
const novo = { id: Date.now(), ...req.body };
alunos.push(novo);
salvarAlunos(alunos);
res.status(201).json(novo);
});
// ===== COMPLETE AQUI: GET /alunos/:id, PUT e DELETE =====
app.get('/alunos/:id', (req, res) => {
const alunos = lerAlunos();
const aluno = alunos.find(a => a.id === parseInt(req.params.id));
if (!aluno) {
res.status(404).json({ error: 'Aluno não encontrado' });
} else {
res.json(aluno);
}
});
app.put('/alunos/:id', (req, res) => {
const alunos = lerAlunos();
const index = alunos.findIndex(a => a.id === parseInt(req.params.id));
if (index === -1) {
res.status(404).json({ error: 'Aluno não encontrado' });
} else {
alunos[index] = { ...alunos[index], ...req.body };
salvarAlunos(alunos);
res.json(alunos[index]);
}
});
app.delete('/alunos/:id', (req, res) => {
const alunos = lerAlunos();
const index = alunos.findIndex(a => a.id === parseInt(req.params.id));
if (index === -1) {
res.status(404).json({ error: 'Aluno não encontrado' });
} else {
alunos.splice(index, 1);
salvarAlunos(alunos);
res.status(204).end();
}
});
app.listen(3000, () => {
console.log('Academia rodando em http://localhost:3000');
});