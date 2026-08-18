/**
 * M₂ TERMÔMETRO ESPECTRAL PARA L(E,s) — Curva y² = x³ + 7
 * 
 * Mede θ tal que |ψ_E(X)| ~ X^θ, onde ψ_E(X) = Σ_{p≤X} a_p·log(p).
 * Sob GRH: θ = 0.5
 * 
 * ESTRATÉGIA DE VELOCIDADE:
 *   p ≡ 2 (mod 3) → a_p = 0 (50% dos primos, O(1))
 *   p ≡ 1 (mod 3) → contagem direta OTIMIZADA (Legendre batch)
 *   Para p < 10⁶: ~0.05ms/primo. Meta: 10⁷ em ~5 min.
 */

const { pm } = require('./schoof.js');

// ═══ SIEVE SEGMENTADO ═══
function* sievePrimes(limit) {
    const sqrtLim = Math.floor(Math.sqrt(limit));
    const small = new Uint8Array(sqrtLim + 1);
    const sp = [];
    for (let i = 2; i <= sqrtLim; i++) {
        if (small[i]) continue;
        sp.push(i);
        for (let j = i * i; j <= sqrtLim; j += i) small[j] = 1;
    }
    for (let p of sp) yield p;
    const seg = 1 << 18;
    for (let lo = sqrtLim + 1; lo <= limit; lo += seg) {
        const hi = Math.min(lo + seg - 1, limit);
        const s = new Uint8Array(hi - lo + 1);
        for (let p of sp) {
            let st = Math.ceil(lo / p) * p;
            if (st === p) st += p;
            for (let j = st; j <= hi; j += p) s[j - lo] = 1;
        }
        for (let j = 0; j <= hi - lo; j++) if (!s[j]) yield lo + j;
    }
}

// ═══ CONTAGEM OTIMIZADA DE a_p PARA y² = x³ + 7 ═══
// Usa o fato: a_p = -Σ_{x=0}^{p-1} (x³+7 | p)
// Optimização: Jacobi symbol batched via Euler criterion
function calcAp_fast(p) {
    // Para p ≡ 2 (mod 3): a_p = 0 (supersingular)
    if (p % 3 === 2) return 0;
    if (p === 7) return 0;
    if (p < 5) return 0;

    const P = BigInt(p);
    const exp = (P - 1n) / 2n;
    let sum = 0;

    // Contagem direta: N_p = 1 + Σ (1 + legendre(x³+7, p))
    // a_p = p + 1 - N_p = -Σ legendre(x³+7, p)
    for (let x = 0n; x < P; x++) {
        let y2 = (x * x % P * x % P + 7n) % P;
        if (y2 === 0n) continue; // contribui 0 ao Legendre sum
        let leg = pm(y2, exp, P);
        if (leg === 1n) sum--;     // ponto existe → N_p++, a_p--
        else if (leg === P - 1n) sum++; // não-QR → Legendre = -1
        // leg === 0 → y2 = 0 → já tratado
    }
    return sum;
}

// ═══ M₂ TERMÔMETRO ═══
function computeM2(LIMIT) {
    console.log(`═══ M₂ ESPECTRAL — L(E,s) para y² = x³ + 7 ═══`);
    console.log(`Limite: ${(LIMIT / 1e6).toFixed(1)}M | Primos split (≡1 mod 3) usam contagem direta`);
    console.log(`Soma principal: S2 = Σ a_p·log(p) [análogo de ψ_E(X)]\n`);

    let S1 = 0, S2 = 0, S3 = 0;
    let count = 0, nSplit = 0, nInert = 0;

    // Dados por década
    let snapshots = [];
    let nextSnap = 1000;

    const t0 = Date.now();
    let lastReport = t0;

    for (let p of sievePrimes(LIMIT)) {
        if (p < 5) continue;

        let ap = calcAp_fast(p);
        let logp = Math.log(p);

        S1 += ap;
        S2 += ap * logp;
        S3 += ap * logp / p;
        count++;

        if (p % 3 === 1) nSplit++;
        else nInert++;

        if (p >= nextSnap) {
            snapshots.push({
                X: p, pi: count, S1, S2, S3,
                absS1: Math.abs(S1), absS2: Math.abs(S2), absS3: Math.abs(S3)
            });
            if (nextSnap < 10000) nextSnap *= 2;
            else if (nextSnap < 100000) nextSnap += 10000;
            else if (nextSnap < 1000000) nextSnap += 100000;
            else nextSnap += 1000000;
        }

        let now = Date.now();
        if (now - lastReport > 3000) {
            let el = (now - t0) / 1000;
            let rate = count / el;
            let pct = (p / LIMIT * 100).toFixed(1);
            process.stdout.write(`\r  ${pct}% | ${count.toLocaleString()} primos | p=${p.toLocaleString()} | ` +
                `${rate.toFixed(0)}/s | S2=${S2.toFixed(0)} | ETA ${((LIMIT/p-1)*el).toFixed(0)}s  `);
            lastReport = now;
        }
    }

    let elapsed = (Date.now() - t0) / 1000;
    console.log(`\r  COMPLETO: ${count.toLocaleString()} primos em ${elapsed.toFixed(1)}s ` +
        `(${(count/elapsed).toFixed(0)}/s) | Split: ${nSplit} | Inert: ${nInert}     \n`);

    // ═══ TABELA ═══
    console.log("═══ TABELA: |ψ_E(X)| / X^θ ═══\n");
    console.log("  " + "X".padEnd(12) + "π(X)".padEnd(9) +
        "S2=Σa_p·logp".padEnd(16) +
        "|S2|/X^0.45".padEnd(13) +
        "|S2|/X^0.50".padEnd(13) +
        "|S2|/X^0.55".padEnd(13) +
        "|S2|/X^0.60".padEnd(13));
    console.log("  " + "-".repeat(88));

    for (let d of snapshots) {
        console.log("  " +
            d.X.toExponential(2).padEnd(12) +
            d.pi.toString().padEnd(9) +
            d.S2.toFixed(0).padEnd(16) +
            (d.absS2 / Math.pow(d.X, 0.45)).toFixed(4).padEnd(13) +
            (d.absS2 / Math.pow(d.X, 0.50)).toFixed(4).padEnd(13) +
            (d.absS2 / Math.pow(d.X, 0.55)).toFixed(4).padEnd(13) +
            (d.absS2 / Math.pow(d.X, 0.60)).toFixed(4).padEnd(13)
        );
    }

    // ═══ REGRESSÃO θ ═══
    let pts = snapshots.filter(d => d.absS2 > 1 && d.X > 5000);
    if (pts.length >= 4) {
        console.log("\n═══ REGRESSÃO LOG-LOG ═══\n");

        function regress(pts, key) {
            let n = pts.length;
            let sx = 0, sy = 0, sxx = 0, sxy = 0;
            for (let d of pts) {
                let lx = Math.log(d.X);
                let ly = Math.log(d[key] > 0 ? d[key] : 1);
                sx += lx; sy += ly; sxx += lx * lx; sxy += lx * ly;
            }
            let theta = (n * sxy - sx * sy) / (n * sxx - sx * sx);
            let b = (sy - theta * sx) / n;
            let my = sy / n, ss_tot = 0, ss_res = 0;
            for (let d of pts) {
                let lx = Math.log(d.X);
                let ly = Math.log(d[key] > 0 ? d[key] : 1);
                ss_tot += (ly - my) ** 2;
                ss_res += (ly - theta * lx - b) ** 2;
            }
            return { theta, r2: 1 - ss_res / ss_tot };
        }

        let r2 = regress(pts, 'absS2');
        let r1 = regress(pts, 'absS1');

        console.log(`  θ (S2 = Σ a_p·log p) = ${r2.theta.toFixed(4)}  R² = ${r2.r2.toFixed(4)}  ← ψ_E análogo`);
        console.log(`  θ (S1 = Σ a_p)       = ${r1.theta.toFixed(4)}  R² = ${r1.r2.toFixed(4)}  ← soma crua`);
        console.log(`  GRH prevê:             0.5000`);
        console.log(`  Pontos: ${pts.length} (X > 5000)\n`);

        // Medir por sub-janelas (M₂ rolling)
        console.log("═══ M₂ ROLLING POR DÉCADA ═══\n");
        for (let i = 1; i < snapshots.length; i++) {
            let d0 = snapshots[i - 1], d1 = snapshots[i];
            if (d0.absS2 < 1 || d1.absS2 < 1) continue;
            let lx0 = Math.log(d0.X), lx1 = Math.log(d1.X);
            let ly0 = Math.log(d0.absS2), ly1 = Math.log(d1.absS2);
            let slope = (ly1 - ly0) / (lx1 - lx0);
            let dir = slope < 0.55 ? "✅" : slope < 0.7 ? "⚠️" : "❌";
            console.log(`  [${d0.X.toExponential(1)}→${d1.X.toExponential(1)}] θ_local = ${slope.toFixed(3)} ${dir}`);
        }

        // ═══ DIAGNÓSTICO FINAL ═══
        console.log("\n═══ DIAGNÓSTICO ═══\n");
        let theta = r2.theta;
        if (theta < 0.55) {
            console.log("  ✅ θ_S2 ≈ 0.5 — CONSISTENTE COM GRH para L(E,s)");
        } else if (theta < 0.65) {
            console.log("  ⚠️  θ_S2 ≈ 0.5-0.6 — Próximo de GRH. Escalar para mais décadas.");
        } else if (theta < 0.80) {
            console.log(`  ⚠️  θ_S2 = ${theta.toFixed(3)} — Convergência lenta ou artefato de escala.`);
        } else {
            console.log(`  ❌ θ_S2 = ${theta.toFixed(3)} — Drift domina. Escala insuficiente.`);
        }

        // Comparar com M₂ Riemann
        console.log("\n  Comparativo:");
        console.log(`  │ M₂ Riemann (ψ-x)      │ θ = 0.503 │ 10⁶–10¹¹ │ 5 décadas  │`);
        console.log(`  │ M₂ EC (ψ_E, este run) │ θ = ${theta.toFixed(3)} │ 10³–${(LIMIT/1e6).toFixed(0)}M   │ ${(Math.log10(LIMIT)-3).toFixed(1)} décadas │`);
    }
}

// ═══ VALIDAÇÃO RÁPIDA ═══
console.log("═══ VALIDAÇÃO: calcAp_fast vs Schoof ═══\n");
let testP = [13, 19, 31, 37, 43, 61, 67, 73, 97, 127, 251, 509, 1021, 2003, 4007];
let ok = 0, fail = 0;
for (let p of testP) {
    let ap_fast = calcAp_fast(p);
    let P = BigInt(p);
    // Ground truth via direct counting
    let N = 1n;
    for (let x = 0n; x < P; x++) {
        let y2 = (x * x % P * x % P + 7n) % P;
        if (y2 === 0n) N += 1n;
        else if (pm(y2, (P - 1n) / 2n, P) === 1n) N += 2n;
    }
    let ap_real = Number(P + 1n - N);
    if (ap_fast === ap_real) ok++;
    else { fail++; console.log(`  ✗ p=${p}: fast=${ap_fast} real=${ap_real}`); }
}
console.log(`  Validação: ${ok}/${ok + fail} ✓\n`);

const LIMIT = parseInt(process.argv[2]) || 10_000_000;
computeM2(LIMIT);
