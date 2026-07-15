const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'brain.db');
const db = new Database(dbPath);

console.log("Importando Catálogo de Técnicas e vinculando aos algoritmos...");

// Insert New Frontier
const insF = db.prepare("INSERT OR IGNORE INTO frontiers (id, title, status, icon, color) VALUES (?, ?, ?, ?, ?)");
insF.run('F-11', 'Catálogo de Técnicas', 'ativa', '🛠️', '#8b5cf6');

// Connect to Objective 1 (Geração de Primos) and others broadly
const insConn = db.prepare("INSERT OR IGNORE INTO connections (from_id, to_id, type, label) VALUES (?, ?, ?, ?)");
insConn.run('O-01', 'F-11', 'drives', null);
insConn.run('O-02', 'F-11', 'drives', null);

// Insert Techniques as Claims
const techniques = [
  { id: 'T-01', text: 'Roda Primorial', detail: 'Eliminação prévia de múltiplos. Roda 210 e 510510 provaram ser os sweet spots.', status: 'confirmed' },
  { id: 'T-03', text: 'Decomposição em Spokes', detail: 'Transforma crivo com stride variável em múltiplos crivos de stride fixo P.', status: 'confirmed' },
  { id: 'T-05', text: 'Bijeção Multiplicativa (Cayley)', detail: 'Permite calcular offset inicial de qualquer primo via tabela sem mod_inv.', status: 'confirmed' },
  { id: 'T-11', text: 'Predição CRT do SPF', detail: 'Uso de Tabela CRT para prever menor fator primo em O(1).', status: 'confirmed' },
  { id: 'H-01', text: 'Segmentação L1', detail: 'Blocos exatos de 32KB para zero cache-misses.', status: 'confirmed' },
  { id: 'H-04', text: 'Tractor Propagation', detail: 'Propagar posições entre segmentos em vez de re-calcular. 32x mais rápido.', status: 'confirmed' },
  { id: 'H-07', text: 'OpenMP Parallelization', detail: 'Saturação de cores dividindo Spokes dinamicamente (schedule dynamic).', status: 'confirmed' },
  { id: 'H-12', text: 'GPU Compute (CUDA)', detail: 'Orquestração massiva de kernels para cálculos com limites > 100B.', status: 'partial' },
  { id: 'H-14', text: 'Multi-Spoke Sieve', detail: 'Bitmap independente por spoke (P=510510). 92.160 threads lógicas triviais.', status: 'confirmed' }
];

const insC = db.prepare("INSERT OR IGNORE INTO claims (id, text, status, frontier_id, detail, date) VALUES (?, ?, ?, ?, ?, ?)");
for (const t of techniques) {
  insC.run(t.id, t.text, t.status, 'F-11', t.detail, '2026-05-16');
}

// Connect Techniques to Algorithms (Algorithms are C-090, C-091, C-096, C-098, C-099)
// C-090: WaveBitCayleyFusion V2
// C-091: SpokeBitElevationFracV3
// C-096: Torus V32 (GPU)
// C-098: Aetheris V45 Kangaroo
// C-099: V47 Elev. Cúbica
const links = [
  // SpokeBit
  { from: 'T-01', to: 'C-091' },
  { from: 'T-03', to: 'C-091' },
  { from: 'H-01', to: 'C-091' },
  { from: 'H-04', to: 'C-091' },
  { from: 'H-07', to: 'C-091' },
  { from: 'H-14', to: 'C-091' },
  // WaveBit Cayley
  { from: 'T-05', to: 'C-090' },
  { from: 'T-01', to: 'C-090' },
  // GPU / Cripto / Fatoração
  { from: 'H-12', to: 'C-096' },
  { from: 'H-12', to: 'C-098' },
  { from: 'H-12', to: 'C-099' },
  // CRT SPF
  { from: 'T-11', to: 'C-099' }
];

for (const l of links) {
  insConn.run(l.from, l.to, 'contains', 'Utiliza');
}

console.log("Técnicas importadas e conectadas!");
