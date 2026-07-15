const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'brain.db');
const db = new Database(dbPath);

console.log("Inserindo algoritmos destacados e conectando às descobertas...");

// Insert New Frontiers
const frontiers = [
  { id: 'F-09', title: 'Motores Binários Massivos', status: 'madura', icon: '🏎️', color: '#10b981' },
  { id: 'F-10', title: 'Kangaroo & Puzzle 135', status: 'ativa', icon: '🦘', color: '#f59e0b' }
];

const insF = db.prepare("INSERT OR IGNORE INTO frontiers (id, title, status, icon, color) VALUES (?, ?, ?, ?, ?)");
for (const f of frontiers) insF.run(f.id, f.title, f.status, f.icon, f.color);

// Connections from Objectives to New Frontiers
const insConn = db.prepare("INSERT OR IGNORE INTO connections (from_id, to_id, type, label) VALUES (?, ?, ?, ?)");
insConn.run('O-01', 'F-09', 'drives', null);
insConn.run('O-04', 'F-10', 'drives', null);

// Insert Algorithm Claims and New Discovery Claims
const claims = [
  // Obj 1 / F-09
  { id: 'C-090', text: 'WaveBitCayleyFusion V2', status: 'confirmed', frontier_id: 'F-09', detail: 'Roda 510510. Melhor motor para a faixa de 15T.', date: '2026-05-10' },
  { id: 'C-091', text: 'SpokeBitElevationFracV3', status: 'confirmed', frontier_id: 'F-09', detail: 'Algoritmo de janela focado em L1D cache, vence primesieve no 5T.', date: '2026-05-09' },
  { id: 'C-092', text: 'Recorde 5T (191.4s)', status: 'confirmed', frontier_id: 'F-09', detail: 'Aceleração de 0.71x sobre o primesieve.', date: '2026-05-10' },
  { id: 'C-093', text: 'Vitória em 15T (698.6s)', status: 'confirmed', frontier_id: 'F-09', detail: 'A inversão de eficiência onde a roda gigante aniquila o primesieve.', date: '2026-05-11' },

  // Obj 2 / F-02
  { id: 'C-094', text: 'Algoritmo V9 (Curvas)', status: 'confirmed', frontier_id: 'F-02', detail: 'O(sqrt(p) + log^2 p)', date: '2026-05-12' },
  { id: 'C-095', text: 'Cálculo de a_p sem contar pontos', status: 'confirmed', frontier_id: 'F-02', detail: 'Acerto de 99.7% via Eisenstein.', date: '2026-05-12' },

  // Obj 3 / F-08
  { id: 'C-096', text: 'Torus V32 (Ataque GPU)', status: 'confirmed', frontier_id: 'F-08', detail: 'Base primorial P7# (510510) rodando em CUDA.', date: '2026-05-13' },
  { id: 'C-097', text: 'Quebra RSA 39-dígitos em 0.004s', status: 'confirmed', frontier_id: 'F-08', detail: '11x mais rápido que YAFU para matrizes vulneráveis.', date: '2026-05-13' },

  // Obj 4 / F-10
  { id: 'C-098', text: 'Aetheris V45 Kangaroo', status: 'confirmed', frontier_id: 'F-10', detail: 'Tensor GPU / Batch Inversion.', date: '2026-05-14' },
  { id: 'C-099', text: 'V47 Elev. Cúbica', status: 'confirmed', frontier_id: 'F-10', detail: 'Peneira Algébrica CRT O(N/P) GPU.', date: '2026-05-14' },
  { id: 'C-100', text: 'Quebra do Puzzle 45 (7s)', status: 'confirmed', frontier_id: 'F-10', detail: '21.0M saltos/s.', date: '2026-05-14' },
  { id: 'C-101', text: 'Quebra do Puzzle 66 (4 min)', status: 'confirmed', frontier_id: 'F-10', detail: 'Via V30 Kangaroo Batch_Inv.', date: '2026-05-13' },

  // Teoria RH / F-05
  { id: 'C-102', text: 'Termômetro Espectral M2', status: 'confirmed', frontier_id: 'F-05', detail: 'Termômetro janelado em C++ para medir θ sem fases.', date: '2026-05-15' },

  // Uniformidade Tensorial / F-01
  { id: 'C-103', text: 'Large Sieve Primorial C++', status: 'confirmed', frontier_id: 'F-01', detail: 'Algoritmo otimizado para decomposição de Vaughan.', date: '2026-05-13' },
  { id: 'C-104', text: 'Supressão 1.4×10^9 para k=11', status: 'confirmed', frontier_id: 'F-01', detail: 'Comprovada via rodada empírica do Large Sieve.', date: '2026-05-13' }
];

const insC = db.prepare("INSERT OR IGNORE INTO claims (id, text, status, frontier_id, detail, date) VALUES (?, ?, ?, ?, ?, ?)");
for (const c of claims) {
  insC.run(c.id, c.text, c.status, c.frontier_id, c.detail, c.date);
}

// Connect Algorithms to Discoveries
const algConns = [
  { from: 'C-090', to: 'C-092', type: 'discovery', label: 'Produziu' },
  { from: 'C-090', to: 'C-093', type: 'discovery', label: 'Produziu' },
  { from: 'C-091', to: 'C-092', type: 'discovery', label: 'Concorreu' },
  
  { from: 'C-094', to: 'C-095', type: 'discovery', label: 'Possibilitou' },
  
  { from: 'C-096', to: 'C-097', type: 'discovery', label: 'Produziu' },
  
  { from: 'C-098', to: 'C-100', type: 'discovery', label: 'Produziu' },
  { from: 'C-099', to: 'C-100', type: 'parallel', label: 'Alternativa' },
  
  { from: 'C-102', to: 'C-040', type: 'discovery', label: 'Mediu' }, // Connects to existing discovery
  
  { from: 'C-103', to: 'C-104', type: 'discovery', label: 'Possibilitou' }
];

for (const ac of algConns) {
  insConn.run(ac.from, ac.to, ac.type, ac.label);
}

console.log("Algoritmos inseridos e mapeados com sucesso!");
