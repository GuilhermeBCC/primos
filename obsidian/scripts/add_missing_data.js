const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'brain.db');
const db = new Database(dbPath);

console.log("Adicionando Fronteiras e Conexões ausentes para O-02 e O-03...");

// Insert Frontiers
db.prepare("INSERT OR IGNORE INTO frontiers (id, title, status, icon, color) VALUES (?, ?, ?, ?, ?)").run('F-07', 'Algoritmos de Primalidade', 'concluida', '🔍', '#0ea5e9');
db.prepare("INSERT OR IGNORE INTO frontiers (id, title, status, icon, color) VALUES (?, ?, ?, ?, ?)").run('F-08', 'Wheel Factorization', 'ativa', '⚙️', '#10b981');

// Insert Connections
db.prepare("INSERT OR IGNORE INTO connections (from_id, to_id, type) VALUES (?, ?, ?)").run('O-02', 'F-07', 'drives');
db.prepare("INSERT OR IGNORE INTO connections (from_id, to_id, type) VALUES (?, ?, ?)").run('O-03', 'F-08', 'drives');

// Insert Claims
const claims = [
  { id: 'C-080', text: 'Motor BPSW híbrido ultra-rápido', status: 'confirmed', frontier_id: 'F-07', detail: 'Implementação C++ nativa sem falsos positivos conhecidos na base de teste.', date: '2026-04-15' },
  { id: 'C-081', text: 'Certificados de Primalidade de Lucas', status: 'confirmed', frontier_id: 'F-07', detail: 'Geração de certificados de primalidade em tempo polinomial logarítmico.', date: '2026-04-18' },
  { id: 'C-082', text: 'Arquitetura SpokeBit V8 (Matrioska)', status: 'confirmed', frontier_id: 'F-08', detail: 'Uso de wheel factorization {7,11,13,17} OMP em 8 spokes. 1.6x mais veloz que primesieve_src.', date: '2026-05-08' },
  { id: 'C-083', text: 'Fatoração de Pollard-Rho Paralelo', status: 'partial', frontier_id: 'F-08', detail: 'Identificação de fatores primos pequenos em números de 135-bits antes da etapa de Curvas Elípticas.', date: '2026-05-10' }
];

const stmt = db.prepare("INSERT OR IGNORE INTO claims (id, text, status, frontier_id, detail, date) VALUES (?, ?, ?, ?, ?, ?)");
for (const c of claims) {
  stmt.run(c.id, c.text, c.status, c.frontier_id, c.detail, c.date);
}

console.log("Banco de dados atualizado com sucesso!");
