'use strict';
/**
 * s0_diag_curvas.js — B-001 item 1 (auditoria LT-014 / §43).
 * Determina EMPIRICAMENTE o discriminante CM de cada curva usada em
 * codigo/conjectura_ressonador.js, e o compara com o rotulo `disc` do fonte.
 * Metodo: a_p por contagem direta em ~60 primos bons; o disc do order CM e o
 * unico |D| tal que 4p - a_p^2 = |D| * b^2 para TODO p ordinario.
 */
const fs = require('fs');
const path = require('path');
const L = require('./lib_cm.js');

const ANTIGAS = [
    { A: 0, B: 1, rot: -3 }, { A: 1, B: 0, rot: -4 },
    { A: -35, B: -98, rot: -7 }, { A: -30, B: 56, rot: -8 },
    { A: -120, B: 506, rot: -11 }, { A: -15, B: 22, rot: -12 },
    { A: -595, B: 5586, rot: -19 }, { A: -7370, B: 243528, rot: -43 },
];
// curvas canonicas de codigo/correcao_e_funcao_L.js, convertidas para forma curta
// (Y^2 = X^3 - 27 c4 X - 54 c6, Q-isomorfa, mesmo a_p para p>3)
const CORRIGIDAS = [
    { A: 0, B: 1, rot: -3 }, { A: 1, B: 0, rot: -4 },
    { A: -2835, B: -71442, rot: -7 },
    { A: -4320, B: 96768, rot: -8 },
    { A: -9504, B: 365904, rot: -11 },
    { A: -49248, B: 4210704, rot: -19 },
    { A: -1114560, B: 452901456, rot: -43 },
];

function jInv(A, B) {
    const num = 1728 * 4 * Math.pow(A, 3);
    const den = 4 * Math.pow(A, 3) + 27 * B * B;
    return den === 0 ? null : num / den;
}
function singular(A, B, p) {
    const Am = ((A % p) + p) % p, Bm = ((B % p) + p) % p;
    return ((4 * ((Am * Am) % p) % p * Am) % p + (27 * ((Bm * Bm) % p)) % p) % p === 0;
}
function discCM(A, B) {
    const ps = L.sieve(400).filter(p => p > 3 && !singular(A, B, p));
    const dados = [];
    for (const p of ps) {
        const ap = L.apBrute(A, B, p);
        if (ap === 0) continue;              // supersingular: nao informa
        dados.push([p, ap, 4 * p - ap * ap]);
        if (dados.length >= 40) break;
    }
    const cands = [];
    for (let D = 3; D <= 2000; D++) {
        if (D % 4 !== 0 && D % 4 !== 3) continue;   // disc de ordem: -D = 0,1 mod 4
        let ok = true;
        for (const [, , v] of dados) {
            if (v % D !== 0) { ok = false; break; }
            const b = Math.round(Math.sqrt(v / D));
            if (b * b !== v / D) { ok = false; break; }
        }
        if (ok) cands.push(-D);
    }
    return { cands, nAmostra: dados.length, fracSS: 1 - dados.length / ps.length };
}

const rel = { antigas: [], corrigidas: [] };
console.log('=== curvas de codigo/conjectura_ressonador.js (rotulo vs CM real) ===');
for (const c of ANTIGAS) {
    const d = discCM(c.A, c.B);
    const j = jInv(c.A, c.B);
    const veredito = d.cands.length === 0 ? 'SEM CM (nenhum |D| serve)' :
        (d.cands.includes(c.rot) ? 'OK' : 'ROTULO ERRADO -> ' + d.cands.join(','));
    rel.antigas.push({ ...c, j, cands: d.cands, veredito });
    console.log(`  y^2=x^3${c.A >= 0 ? '+' : ''}${c.A}x${c.B >= 0 ? '+' : ''}${c.B}  rotulo=${c.rot}  j=${j}  D_CM=${JSON.stringify(d.cands)}  ${veredito}`);
}
console.log('\n=== curvas canonicas (correcao_e_funcao_L.js -> forma curta) ===');
for (const c of CORRIGIDAS) {
    const d = discCM(c.A, c.B);
    const j = jInv(c.A, c.B);
    const veredito = d.cands.includes(c.rot) ? 'OK' : 'FALHA ' + d.cands.join(',');
    rel.corrigidas.push({ ...c, j, cands: d.cands, veredito });
    console.log(`  A=${c.A} B=${c.B}  rotulo=${c.rot}  j=${j}  D_CM=${JSON.stringify(d.cands)}  ${veredito}`);
}
fs.writeFileSync(path.join(__dirname, 'ck_diag_curvas.json'), JSON.stringify(rel, null, 1));
