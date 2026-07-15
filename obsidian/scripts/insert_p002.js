/**
 * insert_p002.js — Insere claims P-002 (Motor CM + Zeros L(E,s) secp256k1)
 * Aprovado por Guilherme em 2026-05-21
 */
const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'brain.db');
const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const insCl = db.prepare(`
  INSERT OR IGNORE INTO claims (id, text, status, frontier_id, detail, date) 
  VALUES (?, ?, ?, ?, ?, ?)
`);

const insCo = db.prepare(`
  INSERT OR IGNORE INTO connections (from_id, to_id, type, label)
  VALUES (?, ?, ?, ?)
`);

const tx = db.transaction(() => {
    // === CLAIMS ===
    
    insCl.run(
        'C-016',
        'Motor CM O(log³p): Cornacchia + Legendre mod 3',
        'confirmed',
        'F-02',
        '14.351/14.351 testes (3 curvas D=7,1,2), 0 falhas, speedup 700×. Cornacchia Euclidiano O(log²p) + filtro Legendre a_p≡-Leg(D,p) mod 3 + eliminação por pontos Jacobiana. Arquivo: cm_engine.cpp',
        '2026-05-21'
    );
    
    insCl.run(
        'C-017',
        '33/33 zeros L(E,s) secp256k1 vs LMFDB (GRH γ≈19.7)',
        'confirmed',
        'F-02',
        'Computação independente dos 33 zeros de L(E,s) para y²=x³+7 (21168.ce2, N=21168, ε=+1). Motor CM + Mellin/theta. Erro < 6e-3. Todos na linha crítica Re(s)=1. L(E,1)=3.041≠0 → rank 0. Arquivo: zeros_LE_v11.cpp. Doc R3: R3_ZEROS_LE_21168ce2.md',
        '2026-05-21'
    );
    
    insCl.run(
        'C-018',
        'Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), NÃO uniforme',
        'confirmed',
        'F-02',
        'Distribuição de a_p/(2√p) para curvas CM d=-3 segue arco-seno (não uniforme nem semicircular). Verificado com 664K primos: centro [-0.1,0.1] → 0.318 (teórico 1/π=0.318), bordas [-1,-0.9] → 1.433 (teórico 1.435). Consequência do teorema de Hecke (equidistribuição de arg(π_p) em Z[ω]). Arquivo: funcao_L_v2.cpp',
        '2026-05-21'
    );
    
    // === CONNECTIONS ===
    
    // C-016 (Motor CM) drives C-017 (zeros)
    insCo.run('C-016', 'C-017', 'drives', 'Motor CM gera a_p para theta');
    
    // C-016 drives C-018 (Sato-Tate)
    insCo.run('C-016', 'C-018', 'drives', 'Motor CM produz distribuição');
    
    // C-014 (Schoof) relates to C-016 (Motor CM) — alternative approaches
    insCo.run('C-014', 'C-016', 'supports', 'Schoof genérico, CM especializado');
    
    // C-015 (Sato-Tate genéricas) relates to C-018 (Sato-Tate CM)
    insCo.run('C-015', 'C-018', 'drives', 'Semicírculo vs arco-seno');
    
    // C-010 (Ressonador) supports C-016
    insCo.run('C-010', 'C-016', 'supports', 'Lei do Ressonador → filtro Legendre');
    
    console.log('✅ 3 claims inseridos: C-016, C-017, C-018');
    console.log('✅ 5 conexões criadas');
});

tx();

// Verify
const claims = db.prepare("SELECT id, text, status FROM claims WHERE id IN ('C-016','C-017','C-018')").all();
console.log('\n📋 Verificação:');
claims.forEach(c => console.log(`  ${c.id}: ${c.status} — ${c.text}`));

const conns = db.prepare("SELECT from_id, to_id, type, label FROM connections WHERE from_id IN ('C-016','C-015','C-014','C-010') AND to_id IN ('C-016','C-017','C-018')").all();
console.log(`\n🔗 Conexões (${conns.length}):`);
conns.forEach(c => console.log(`  ${c.from_id} → ${c.to_id} (${c.type}: ${c.label})`));

const stats = {
    total: db.prepare('SELECT COUNT(*) as c FROM claims').get().c,
    confirmed: db.prepare("SELECT COUNT(*) as c FROM claims WHERE status='confirmed'").get().c,
    retracted: db.prepare("SELECT COUNT(*) as c FROM claims WHERE status='retracted'").get().c,
};
console.log(`\n📊 Stats: ${stats.total} claims (${stats.confirmed} confirmados, ${stats.retracted} retratados)`);

db.close();
