// rebuild_db.js — Reconstrói brain.db a partir da SSoT (REGISTRY.md), de forma CIRÚRGICA.
// Diferente de sync_registry.js (aditivo-only), este:
//   - PURGA claims/frontiers que não existem no REGISTRY (fantasmas de reorganizações antigas)
//   - PROPAGA as retrações do §3 (que o sync não trata)
//   - LIMPA connections órfãs (que referenciam nós purgados)
//   - PRESERVA objectives, next_steps e connections válidas (não vêm do REGISTRY)
// Faz backup do db antes de qualquer alteração. Tudo numa transação.
//
//   node rebuild_db.js

const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const REGISTRY = path.join(__dirname, 'obsidian', 'brain', 'REGISTRY.md');
const DB = path.join(__dirname, 'obsidian', 'data', 'brain.db');

const reg = fs.readFileSync(REGISTRY, 'utf8');
const lines = reg.split('\n');

// --- Parse claims (§2): segue o header "### Fronteira F-NN" ou "### Objetivo O-NN" mais próximo ---
const claims = [];
let curF = null;
for (const line of lines) {
  const fm = line.match(/###\s+(?:Fronteira|Objetivo)\s+([FO]-\d+)/);
  if (fm) { curF = fm[1]; continue; }
  const cm = line.match(/^\|\s*(C-\d+)\s*\|\s*([^|]+)\|\s*([^|]+)\|/);
  if (cm && curF) {
    const st = cm[3];
    const status = st.includes('❌') ? 'retracted'
                 : (st.includes('🟡') || st.includes('⚠️')) ? 'partial'
                 : 'confirmed';
    claims.push({ id: cm[1], text: cm[2].trim(), status, frontier: curF });
  }
}
const regClaimIds = new Set(claims.map(c => c.id));

// --- Parse retrações (§3): | R-NN | claim_text | date | reason | evidencia | ---
const retractions = [];
for (const line of lines) {
  const rm = line.match(/^\|\s*(R-\d+)\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|/);
  if (rm) retractions.push({ id: rm[1], claim_text: rm[2].trim(), date: rm[3].trim(), reason: rm[4].trim() });
}

// --- Frontiers válidas: headers "### F-NN:" do §1 ---
const regFront = new Set([...reg.matchAll(/^###\s+(F-\d+):/gm)].map(m => m[1]));

console.log(`REGISTRY parseado: ${claims.length} claims, ${retractions.length} retrações, frontiers válidas [${[...regFront].sort().join(',')}]`);

// --- Backup ---
const BAK = DB + '.bak.' + new Date().toISOString().replace(/[:.]/g, '-');
fs.copyFileSync(DB, BAK);
console.log('Backup criado:', path.basename(BAK));

const db = new Database(DB);
const count = t => db.prepare(`SELECT COUNT(*) n FROM ${t}`).get().n;
const before = { claims: count('claims'), frontiers: count('frontiers'), retractions: count('retractions'), connections: count('connections'), objectives: count('objectives'), next_steps: count('next_steps') };

// FK checks OFF durante o rebuild coordenado (deletes multi-tabela em ordem arbitrária);
// a consistência final é garantida pela purga de connections órfãs + integrity_check.
db.pragma('foreign_keys = OFF');
db.exec('BEGIN');
try {
  // 1. Purga frontiers-fantasma (não no REGISTRY §1, não objetivo)
  let delF = 0;
  for (const { id } of db.prepare('SELECT id FROM frontiers').all())
    if (!regFront.has(id) && !/^O-/.test(id)) { db.prepare('DELETE FROM frontiers WHERE id=?').run(id); delF++; }

  // 2. Upsert claims do REGISTRY (texto/status/frontier atuais)
  const today = new Date().toISOString().slice(0, 10);
  for (const c of claims) {
    db.prepare('INSERT OR IGNORE INTO claims (id,text,status,frontier_id,date) VALUES (?,?,?,?,?)').run(c.id, c.text, c.status, c.frontier, today);
    db.prepare("UPDATE claims SET text=?, status=?, frontier_id=?, updated_at=datetime('now') WHERE id=?").run(c.text, c.status, c.frontier, c.id);
  }
  // 3. Purga claims-fantasma (não no REGISTRY)
  let delC = 0;
  for (const { id } of db.prepare('SELECT id FROM claims').all())
    if (!regClaimIds.has(id)) { db.prepare('DELETE FROM claims WHERE id=?').run(id); delC++; }

  // 4. Propaga retrações (idempotente)
  for (const r of retractions)
    db.prepare('INSERT OR IGNORE INTO retractions (id,claim_text,reason,claim_id,date) VALUES (?,?,?,NULL,?)').run(r.id, r.claim_text, r.reason, r.date);

  // 5. Purga connections órfãs (nó inexistente após limpeza)
  const valid = new Set([
    ...db.prepare('SELECT id FROM objectives').all().map(r => r.id),
    ...db.prepare('SELECT id FROM frontiers').all().map(r => r.id),
    ...db.prepare('SELECT id FROM claims').all().map(r => r.id),
  ]);
  let delConn = 0;
  for (const c of db.prepare('SELECT id,from_id,to_id FROM connections').all())
    if (!valid.has(c.from_id) || !valid.has(c.to_id)) { db.prepare('DELETE FROM connections WHERE id=?').run(c.id); delConn++; }

  db.exec('COMMIT');
  console.log(`Purgado: ${delF} frontiers, ${delC} claims, ${delConn} connections órfãs.`);
} catch (e) {
  db.exec('ROLLBACK');
  console.error('ERRO — rollback aplicado:', e.message);
  process.exit(1);
}

const after = { claims: count('claims'), frontiers: count('frontiers'), retractions: count('retractions'), connections: count('connections'), objectives: count('objectives'), next_steps: count('next_steps') };
console.log('\n  tabela        antes -> depois');
for (const k of Object.keys(before)) console.log(`  ${k.padEnd(12)} ${String(before[k]).padStart(4)} -> ${after[k]}`);
console.log('\n  integrity:', db.pragma('integrity_check')[0].integrity_check);
