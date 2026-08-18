'use strict';
/**
 * s2_predicao.js — B-001 item 2. Densidade PREVISTA de p com q | N_p, ZERO
 * parametro ajustado, derivada da teoria CM (Deuring; Serre 1972; Lang-Trotter
 * LNM 504) + Chebotarev.
 *
 * Enunciado usado: para E/Q com CM pela ordem de discriminante D e q primo
 * impar, q nao dividindo D nem o condutor, a imagem de Gal(Qbar/Q) em
 * Aut(E[q]) = GL_2(F_q) e o NORMALIZADOR N(C) de um subgrupo de Cartan C,
 * split se (D/q)=+1 e nao-split se (D/q)=-1; Frob_p cai em C sse p e split em
 * K=Q(sqrt D). N_p = det(Frob_p - I) mod q. Chebotarev => equidistribuicao.
 *
 * Deducoes (fechadas, sem ajuste):
 *   (D/q)=+1 : delta_+(q) = (3q-4) / (2 (q-1)^2)
 *   (D/q)=-1 : delta_-(q) = (q+2) / (2 (q^2-1))
 *   sem CM (imagem = GL_2(F_q)) : delta_0(q) = (q^3-2q) / ((q^2-1)(q^2-q))
 * "excesso" (a quantidade de conjectura_ressonador.js) = delta * q.
 *
 * Este script NAO ajusta nada: so avalia as formulas e as CONFERE por
 * enumeracao exaustiva dos grupos para q pequeno.
 */
const fs = require('fs');
const path = require('path');
const L = require('./lib_cm.js');

// ── enumeracao exaustiva (ground truth das formulas) ──
function det2(m, q) { return ((m[0] * m[3] - m[1] * m[2]) % q + q) % q; }
function detMinusI(m, q) { return ((((m[0] - 1) * (m[3] - 1) - m[1] * m[2]) % q) + q) % q; }

function enumSplit(q) {
    const C = [], coset = [];
    for (let a = 1; a < q; a++) for (let b = 1; b < q; b++) C.push([a, 0, 0, b]);
    for (let b = 1; b < q; b++) for (let c = 1; c < q; c++) coset.push([0, b, c, 0]);
    return { C, coset };
}
function enumNonsplit(q) {
    let n = 2; while (L.legendre(n, q) !== -1) n++;      // nao-residuo
    const C = [], coset = [];
    for (let a = 0; a < q; a++) for (let b = 0; b < q; b++) {
        if (a === 0 && b === 0) continue;
        C.push([a, (n * b) % q, b, a]);                   // a + b*sqrt(n)
        coset.push([a, (q - (n * b) % q) % q, b, (q - a) % q]); // (a+b sqrt n) * sigma
    }
    return { C, coset, n };
}
function fracZero(list, q) { return list.filter(m => detMinusI(m, q) === 0).length / list.length; }

function enumGL2(q) {
    const all = [];
    for (let a = 0; a < q; a++) for (let b = 0; b < q; b++) for (let c = 0; c < q; c++) for (let d = 0; d < q; d++) {
        if (det2([a, b, c, d], q) !== 0) all.push([a, b, c, d]);
    }
    return all;
}

const fmlSplit = q => (3 * q - 4) / (2 * (q - 1) ** 2);
const fmlInert = q => (q + 2) / (2 * (q * q - 1));
const fmlGen = q => (q ** 3 - 2 * q) / ((q * q - 1) * (q * q - q));

const rel = { checagem: [], tabela: [] };
console.log('=== item 2: conferencia das formulas por enumeracao exaustiva do grupo ===');
for (const q of [5, 7, 11, 13]) {
    const s = enumSplit(q), ns = enumNonsplit(q);
    const dSplit = 0.5 * fracZero(s.C, q) + 0.5 * fracZero(s.coset, q);
    const dInert = 0.5 * fracZero(ns.C, q) + 0.5 * fracZero(ns.coset, q);
    let dGen = null;
    if (q <= 13) { const g = enumGL2(q); dGen = fracZero(g, q); }
    const row = {
        q,
        enum_split: dSplit, formula_split: fmlSplit(q),
        enum_inert: dInert, formula_inert: fmlInert(q),
        enum_gen: dGen, formula_gen: fmlGen(q),
        ok: Math.abs(dSplit - fmlSplit(q)) < 1e-12 && Math.abs(dInert - fmlInert(q)) < 1e-12 &&
            (dGen === null || Math.abs(dGen - fmlGen(q)) < 1e-12)
    };
    rel.checagem.push(row);
    console.log(`  q=${q}: split enum=${dSplit.toFixed(9)} fml=${fmlSplit(q).toFixed(9)} | inert enum=${dInert.toFixed(9)} fml=${fmlInert(q).toFixed(9)} | GL2 enum=${dGen === null ? '-' : dGen.toFixed(9)} fml=${fmlGen(q).toFixed(9)}  ${row.ok ? 'PASS' : 'FAIL'}`);
}

console.log('\n=== item 2: excesso PREVISTO (= densidade * q), zero parametro ajustado ===');
console.log('q\texc_split\texc_inert\tratio_pred\texc_generica');
for (const q of L.Q_PRIMOS) {
    const es = fmlSplit(q) * q, ei = fmlInert(q) * q, eg = fmlGen(q) * q;
    rel.tabela.push({ q, excesso_split: es, excesso_inert: ei, ratio: es / ei, excesso_generica: eg });
    console.log(`${q}\t${es.toFixed(4)}\t\t${ei.toFixed(4)}\t\t${(es / ei).toFixed(4)}\t\t${eg.toFixed(4)}`);
}
console.log('\nlimites q->inf: exc_split -> 3/2, exc_inert -> 1/2, ratio -> 3, exc_generica -> 1');
fs.writeFileSync(path.join(__dirname, 'ck_predicao_item2.json'), JSON.stringify(rel, null, 1));
