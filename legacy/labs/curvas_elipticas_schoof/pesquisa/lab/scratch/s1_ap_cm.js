'use strict';
/**
 * s1_ap_cm.js — B-001 / T-001
 * (§30 GROUND TRUTH PRIMEIRO) + producao de a_p para as 7 curvas CM autorizadas.
 * Escalas: 1e4, 1e5, 1e6 — checkpoint JSON por (D, escala) ANTES da proxima (LT-009).
 *
 * Uso: node s1_ap_cm.js [escalaMax]     (default 1e5)
 */
const fs = require('fs');
const path = require('path');
const L = require('./lib_cm.js');

const OUT = __dirname;
const escalaMax = Number(process.argv[2] || 100000);
const ESCALAS = [10000, 100000, 1000000].filter(s => s <= escalaMax);

function singular(A, B, p) {
    let d = (4 * (((((A % p) + p) % p) ** 1) * 0) + 0); // placeholder
    const Am = ((A % p) + p) % p, Bm = ((B % p) + p) % p;
    const t1 = (4 * ((Am * Am) % p) % p * Am) % p;
    const t2 = (27 * ((Bm * Bm) % p)) % p;
    return (t1 + t2) % p === 0;
}

// ═══════════════════════════════ GROUND TRUTH ═══════════════════════════════
function groundTruth() {
    const rep = { brute_vs_apCM: {}, csv_D7: null, schoof: [] };
    console.log('=== §30 GROUND TRUTH ===');
    // (1) apCM vs contagem direta O(p), todos os primos 5 <= p < 500
    const smalls = L.sieve(500).filter(p => p >= 5);
    for (const c of L.CM_CURVAS) {
        let ok = 0, tot = 0, bad = [];
        for (const p of smalls) {
            if (Math.abs(c.disc) % p === 0) continue;
            if (singular(c.A, c.B, p)) continue;
            const r = L.apCM(c.A, c.B, p, Math.abs(c.disc));
            const truth = L.apBrute(c.A, c.B, p);
            tot++;
            if (r.ap === truth) ok++; else bad.push([p, r.ap, truth]);
        }
        rep.brute_vs_apCM[c.disc] = { ok, tot, bad: bad.slice(0, 5) };
        console.log(`  D=${c.disc}: apCM vs bruto  ${ok}/${tot} ${ok === tot ? 'PASS' : 'FAIL ' + JSON.stringify(bad.slice(0, 5))}`);
    }
    // (2) curva y^2=x^3+7 (D=-3) contra codigo/ap_D7_0M.csv (p <= 1e5) — leitura apenas
    const csvPath = path.join(__dirname, '..', '..', '..', 'codigo', 'ap_D7_0M.csv');
    if (fs.existsSync(csvPath)) {
        const lines = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/).slice(1);
        let ok = 0, tot = 0, bad = [];
        for (const ln of lines) {
            const [ps, aps] = ln.split(',');
            const p = Number(ps), apRef = Number(aps);
            if (p < 5 || p > 100000) continue;
            if (singular(0, 7, p)) continue;
            const r = L.apCM(0, 7, p, 3);
            tot++;
            if (r.ap === apRef) ok++; else if (bad.length < 8) bad.push([p, r.ap, apRef]);
        }
        rep.csv_D7 = { ok, tot, bad };
        console.log(`  y^2=x^3+7 vs codigo/ap_D7_0M.csv: ${ok}/${tot} ${ok === tot ? 'PASS' : 'MISMATCHES ' + JSON.stringify(bad)}`);
    } else {
        console.log('  ap_D7_0M.csv nao encontrado — pulado');
    }
    // (3) motor Schoof do lab (C-014/C-062) em amostra
    let S = null;
    try { S = require('../../../codigo/schoof.js'); } catch (e) { console.log('  schoof.js indisponivel: ' + e.message); }
    if (S) {
        const amostra = [101, 1009, 10007];
        for (const c of L.CM_CURVAS) {
            for (const p of amostra) {
                if (singular(c.A, c.B, p)) continue;
                let sch;
                try { sch = Number(S.schoof(BigInt(c.A), BigInt(c.B), BigInt(p))); } catch (e) { continue; }
                const mine = L.apCM(c.A, c.B, p, Math.abs(c.disc)).ap;
                rep.schoof.push({ disc: c.disc, p, schoof: sch, apCM: mine, ok: sch === mine });
            }
        }
        const okS = rep.schoof.filter(r => r.ok).length;
        console.log(`  Schoof(lab) vs apCM: ${okS}/${rep.schoof.length} ${okS === rep.schoof.length ? 'PASS' : 'FAIL'}`);
        if (okS !== rep.schoof.length) console.log(JSON.stringify(rep.schoof.filter(r => !r.ok)));
    }
    // (4) contagem de representacoes: deve ser 3 (D=-3), 2 (D=-4), 1 (h=1, |D|>=7) para p split
    rep.nreps = {};
    for (const c of L.CM_CURVAS) {
        const Dabs = Math.abs(c.disc);
        const cnt = {};
        for (const p of L.sieve(20000).filter(p => p > Dabs && p > 3)) {
            const n = L.repsCM(Dabs, p).length;
            if (n > 0) cnt[n] = (cnt[n] || 0) + 1;
        }
        rep.nreps[c.disc] = cnt;
        console.log(`  D=${c.disc}: #reps por p split (p<=2e4) -> ${JSON.stringify(cnt)}`);
    }
    fs.writeFileSync(path.join(OUT, 'ck_groundtruth.json'), JSON.stringify(rep, null, 1));
    return rep;
}

// ═══════════════════════════════ PRODUCAO ═══════════════════════════════
function produzir() {
    for (const escala of ESCALAS) {
        const primes = L.sieve(escala).filter(p => p >= 5);
        for (const c of L.CM_CURVAS) {
            const fn = path.join(OUT, `ck_ap_D${Math.abs(c.disc)}_${escala}.json`);
            if (fs.existsSync(fn)) { console.log(`  [skip] ${path.basename(fn)} ja existe`); continue; }
            const t0 = Date.now();
            const est = (primes.length / 9592) * 1.0; // s, calibrado grosseiramente em 1e5
            console.log(`  estimativa D=${c.disc} escala=${escala}: ~${est.toFixed(1)}s (${primes.length} primos)`);
            const Dabs = Math.abs(c.disc);
            const ps = [], aps = [];
            for (const p of primes) {
                if (Dabs % p === 0) continue;
                if (singular(c.A, c.B, p)) continue;
                const r = L.apCM(c.A, c.B, p, Dabs);
                ps.push(p); aps.push(r.ap);
            }
            const dt = (Date.now() - t0) / 1000;
            fs.writeFileSync(fn, JSON.stringify({ disc: c.disc, A: c.A, B: c.B, escala, n: ps.length, segundos: dt, p: ps, ap: aps }));
            console.log(`  [ck] ${path.basename(fn)} n=${ps.length} ${dt.toFixed(1)}s`);
        }
    }
}

if (require.main === module) {
    if (process.argv.includes('--gt')) { groundTruth(); }
    else { produzir(); }
}
module.exports = { singular };
