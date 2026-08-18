// exp23: Compute quint_e3, quint_e4, quint_p2, tri_g2 for existing primes
// These require re-enumerating 5-cliques (for e3/e4) and triangles (for g2)
const fs = require('fs');
function modpow(b,e,m){b=((b%m)+m)%m;let r=1n,bb=BigInt(b),ee=BigInt(e),mm=BigInt(m);while(ee>0n){if(ee&1n)r=(r*bb)%mm;bb=(bb*bb)%mm;ee>>=1n;}return Number(r);}

const data = JSON.parse(fs.readFileSync('c7_full_analysis.json'));
const N = data.length;
const t0 = Date.now();
let cumT = 0;

for (let idx = 0; idx < N; idx++) {
    const d = data[idx], p = d.p;
    if (d.quint_e3 !== undefined && d.tri_g2 !== undefined) {
        console.log('[%d/%d] p=%d SKIP (already done)', idx+1, N, p);
        continue;
    }
    const t1 = Date.now();
    
    // Compute chi, ap, g2a
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++) chi[x] = modpow(x, (p-1)/2, p) === p-1 ? -1 : 1;
    
    const ap = new Int16Array(p);
    for (let v = 2; v < p; v++) {
        let s = 0;
        for (let t = 0; t < p; t++) {
            const pr = Number((BigInt(t)*BigInt((t-1+p)%p)%BigInt(p)*BigInt((t-v+p)%p)%BigInt(p)+BigInt(p))%BigInt(p));
            if (pr !== 0) s += chi[pr];
        }
        ap[v] = -s;
    }
    
    const g2a = new Float64Array(p);
    for (let v = 2; v < p; v++) {
        let s = 0;
        const v2 = Number(BigInt(v)*BigInt(v)%BigInt(p));
        for (let x = 0; x < p; x++) {
            const pr = Number((BigInt(x)*BigInt((x-1+p)%p)%BigInt(p)*BigInt((x-v+p)%p)%BigInt(p)*BigInt((x-v2+p)%p)%BigInt(p)+BigInt(p))%BigInt(p));
            if (pr !== 0) s += chi[pr];
        }
        g2a[v] = s;
    }
    
    // Build Gamma
    const gamma = [];
    for (let v = 2; v < p; v++) if (chi[v] === 1 && chi[(v-1+p)%p] === 1) gamma.push(v);
    const gN = gamma.length;
    
    // Adjacency
    const adj = Array.from({length: gN}, () => []);
    const adjSet = Array.from({length: gN}, () => new Set());
    for (let i = 0; i < gN; i++) {
        for (let j = i + 1; j < gN; j++) {
            if (chi[((gamma[i] - gamma[j]) % p + p) % p] === 1) {
                adj[i].push(j); adj[j].push(i);
                adjSet[i].add(j); adjSet[j].add(i);
            }
        }
    }
    
    // Triangles with genus-2
    let tri_g2 = 0, tri_g2_e2 = 0;
    for (let i = 0; i < gN; i++) {
        for (const j of adj[i]) {
            if (j <= i) continue;
            for (const k of adj[j]) {
                if (k <= j || !adjSet[i].has(k)) continue;
                const ai = ap[gamma[i]], aj = ap[gamma[j]], ak = ap[gamma[k]];
                const gi = g2a[gamma[i]], gj = g2a[gamma[j]], gk = g2a[gamma[k]];
                tri_g2 += gi*aj*ak + gj*ai*ak + gk*ai*aj;
                tri_g2_e2 += gi*gj + gj*gk + gk*gi; // genus-2 pair products over triangles
            }
        }
    }
    d.tri_g2 = tri_g2;
    d.tri_g2_e2 = tri_g2_e2;
    
    // 5-cliques: e3, e4, p2
    let quint_e3 = 0, quint_e4 = 0, quint_p2 = 0;
    
    for (let a = 0; a < gN; a++) {
        for (const b of adj[a]) {
            if (b <= a) continue;
            for (const c of adj[b]) {
                if (c <= b || !adjSet[a].has(c)) continue;
                for (const dd of adj[c]) {
                    if (dd <= c || !adjSet[a].has(dd) || !adjSet[b].has(dd)) continue;
                    for (const e of adj[dd]) {
                        if (e <= dd || !adjSet[a].has(e) || !adjSet[b].has(e) || !adjSet[c].has(e)) continue;
                        const va = [ap[gamma[a]], ap[gamma[b]], ap[gamma[c]], ap[gamma[dd]], ap[gamma[e]]];
                        // e3: C(5,3)=10 triples
                        for (let i = 0; i < 5; i++)
                            for (let j = i+1; j < 5; j++)
                                for (let k = j+1; k < 5; k++)
                                    quint_e3 += va[i]*va[j]*va[k];
                        // e4: C(5,4)=5 quadruples
                        for (let i = 0; i < 5; i++) {
                            let prod = 1;
                            for (let j = 0; j < 5; j++) if (j !== i) prod *= va[j];
                            quint_e4 += prod;
                        }
                        // p2: Σ ai²
                        for (let i = 0; i < 5; i++) quint_p2 += va[i]*va[i];
                    }
                }
            }
        }
    }
    
    d.quint_e3 = quint_e3;
    d.quint_e4 = quint_e4;
    d.quint_p2 = quint_p2;
    
    const dt = (Date.now() - t1) / 1000;
    cumT += dt;
    console.log('[%d/%d] p=%d |G|=%d c7=%d e3=%.2e e4=%.2e g2=%.2e t=%.1fs total=%.1fs',
        idx+1, N, p, gN, d.c7, quint_e3, quint_e4, tri_g2, dt, cumT);
    
    // Save every 10 primes
    if ((idx + 1) % 10 === 0) {
        fs.writeFileSync('c7_full_analysis.json', JSON.stringify(data, null, 2));
    }
}

fs.writeFileSync('c7_full_analysis.json', JSON.stringify(data, null, 2));
console.log('Done in %.1fs', (Date.now() - t0) / 1000);
