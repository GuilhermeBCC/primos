const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'brain.db');
const db = new Database(dbPath);

console.log("Importando pesquisas concluídas (Coordenadas, Quadrado-Primo, Teorias)...");

// Insert Objective O-00
const insO = db.prepare("INSERT OR IGNORE INTO objectives (id, title, status, icon) VALUES (?, ?, ?, ?)");
insO.run('O-00', 'Arquivo Fundacional', 'concluida', '🏛️');

// Insert New Frontiers
const frontiers = [
  { id: 'F-12', title: 'Coordenadas Primoriais', status: 'concluida', icon: '📐', color: '#14b8a6' },
  { id: 'F-13', title: 'Relação Quadrado-Primo', status: 'concluida', icon: '🔲', color: '#14b8a6' },
  { id: 'F-14', title: 'Acervo de Teorias', status: 'concluida', icon: '📚', color: '#14b8a6' }
];

const insF = db.prepare("INSERT OR IGNORE INTO frontiers (id, title, status, icon, color) VALUES (?, ?, ?, ?, ?)");
for (const f of frontiers) insF.run(f.id, f.title, f.status, f.icon, f.color);

// Connections from O-00 to New Frontiers
const insConn = db.prepare("INSERT OR IGNORE INTO connections (from_id, to_id, type, label) VALUES (?, ?, ?, ?)");
insConn.run('O-00', 'F-12', 'drives', null);
insConn.run('O-00', 'F-13', 'drives', null);
insConn.run('O-00', 'F-14', 'drives', null);

// Insert Claims
const claims = [
  // F-12 Coordenadas Primoriais
  { id: 'C-120', text: 'Dual Endereço/Odômetro', detail: '(c_1,...,c_{k-1}) = spoke, c_k = giro', frontier_id: 'F-12' },
  { id: 'C-121', text: 'Cascata nos contadores', detail: 'g_0(s,p) = -s * W^{-1} mod p (zero erros)', frontier_id: 'F-12' },
  { id: 'C-122', text: 'Entropia harmônica', detail: 'Decai harmonicamente ~ 1/p', frontier_id: 'F-12' },
  { id: 'C-123', text: 'Ponteiros Pearson', detail: 'Pearson = -0.662, Cohen\'s d = 3.35', frontier_id: 'F-12' },
  { id: 'C-124', text: 'Carries mixed-radix', detail: '99.1% dos primos mudam de spoke', frontier_id: 'F-12' },
  { id: 'C-125', text: '6 Teoremas Formais', detail: 'T1 a T6 provados em Coordenadas Primoriais', frontier_id: 'F-12' },
  { id: 'C-126', text: 'Inviabilidade de previsão de gaps', detail: 'H=3.8 bits, ruído inquebrável por funções elementares', frontier_id: 'F-12' },

  // F-13 Relação Quadrado-Primo
  { id: 'C-130', text: 'Camada ω=1', detail: 'Primos e Quadrados de Primos habitam a mesma camada geométrica ω=1.', frontier_id: 'F-13' },
  { id: 'C-131', text: 'Cadeia Causal de Densidade', detail: '6/π² existe → Primos indistinguíveis em resíduos → Gaps forçam deficiência sqfree.', frontier_id: 'F-13' },
  { id: 'C-132', text: 'Anti-correlação C₂', detail: 'C₂ = (16/π²) × ∏R(p) emerge da deficiência obrigatória de sub-fatores.', frontier_id: 'F-13' },

  // F-14 Teorias
  { id: 'C-140', text: '13 Contribuições (C01-C13)', detail: 'Acervo consolidado das reflexões teóricas iniciais que formaram o motor.', frontier_id: 'F-14' },
  { id: 'C-141', text: 'Fita como Objeto Fundamental (C13)', detail: 'Inversão do PNT: O foco muda dos primos em si para o "espaço restante" na fita.', frontier_id: 'F-14' }
];

const insC = db.prepare("INSERT OR IGNORE INTO claims (id, text, status, frontier_id, detail, date) VALUES (?, ?, ?, ?, ?, ?)");
for (const c of claims) {
  insC.run(c.id, c.text, 'confirmed', c.frontier_id, c.detail, '2026-05-16');
}

// Map some cross connections to other objectives
// For instance: Fita (C-141) is the basis for Uniformidade Tensorial and Motor Binário
insConn.run('C-141', 'O-01', 'discovery', 'Inspirou');
insConn.run('C-121', 'F-07', 'discovery', 'Base para O(1)');
insConn.run('C-126', 'F-06', 'contains', 'Fundamento Gaps');

console.log("Arquivo Fundacional importado e conectado!");
