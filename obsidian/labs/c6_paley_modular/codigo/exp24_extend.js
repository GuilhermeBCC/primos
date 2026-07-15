// exp24: Extend dataset with primes p > 2969, computing ALL invariants
const fs = require('fs');
function modpow(b,e,m){b=((b%m)+m)%m;let r=1n,bb=BigInt(b),ee=BigInt(e),mm=BigInt(m);while(ee>0n){if(ee&1n)r=(r*bb)%mm;bb=(bb*bb)%mm;ee>>=1n;}return Number(r);}

const data = JSON.parse(fs.readFileSync('c7_full_analysis.json'));
const maxP = Math.max(...data.map(d => d.p));
console.log('Current max p = %d, N = %d', maxP, data.length);

// Find primes p ≡ 1 (mod 4) from maxP+1 to 3500
function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) if (n % i === 0 || n % (i+2) === 0) return false;
    return true;
}

const newPrimes = [];
for (let p = maxP + 1; p <= 3500; p++) {
    if (p % 4 === 1 && isPrime(p)) newPrimes.push(p);
}
console.log('New primes to compute: %d (%d to %d)', newPrimes.length, newPrimes[0], newPrimes[newPrimes.length-1]);

const t0 = Date.now();
let cumT = 0;

for (let pi = 0; pi < newPrimes.length; pi++) {
    const p = newPrimes[pi];
    const t1 = Date.now();
    
    // Gaussian decomposition
    let ga = 0, gb = 0;
    for (let a = 1; a * a <= p; a += 2) {
        const rem = p - a * a;
        const b = Math.round(Math.sqrt(rem));
        if (b * b === rem && b % 2 === 0) { ga = a; gb = b; break; }
    }
    if (ga === 0) { // try negative a
        for (let a = 1; a * a <= p; a += 2) {
            const rem = p - a * a;
            const b = Math.round(Math.sqrt(rem));
            if (b * b === rem && b % 2 === 0) { ga = a; gb = b; break; }
        }
    }
    const u = ga * ga - gb * gb;
    
    // chi
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++) chi[x] = modpow(x, (p-1)/2, p) === p-1 ? -1 : 1;
    
    // ap (Frobenius traces)
    const ap = new Int16Array(p);
    for (let v = 2; v < p; v++) {
        let s = 0;
        for (let t = 0; t < p; t++) {
            const pr = Number((BigInt(t)*BigInt((t-1+p)%p)%BigInt(p)*BigInt((t-v+p)%p)%BigInt(p)+BigInt(p))%BigInt(p));
            if (pr !== 0) s += chi[pr];
        }
        ap[v] = -s;
    }
    
    // g2a (genus-2 traces)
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
    
    // Vertex invariants
    let invA=0, invB=0, invC=0, invH=0, P1=0, Tq2=0, Sdisc2=0, M4_vert=0;
    let G2_A_cross2=0, vert_e1=0;
    for (let i = 0; i < gN; i++) {
        const v = gamma[i], a = ap[v];
        invA += chi[(v+1)%p] * a;
        invB += chi[v] * a;
        invC += a * a;
        invH += chi[((BigInt(v)*BigInt(v)%BigInt(p)-1n+BigInt(p))%BigInt(p))] * a;
        P1 += chi[(v+1)%p] * a;
        Tq2 += chi[v] * a * a;
        const disc = Number((BigInt(v)*BigInt(v-1)%BigInt(p)+BigInt(p))%BigInt(p));
        Sdisc2 += (disc > 0 ? chi[disc] : 0) * a * a;
        M4_vert += a * a * a * a;
        G2_A_cross2 += chi[((BigInt(v)*BigInt(v)%BigInt(p)-1n+BigInt(p))%BigInt(p))] * g2a[v] * a;
        vert_e1 += a;
    }
    const P1_sq = P1 * P1;
    
    // Edge invariants
    let nEdges = 0, edge_e2 = 0, edge_e1 = 0;
    for (let i = 0; i < gN; i++) {
        for (let j = i + 1; j < gN; j++) {
            if (adjSet[i].has(j)) {
                nEdges++;
                edge_e2 += ap[gamma[i]] * ap[gamma[j]];
                edge_e1 += ap[gamma[i]] + ap[gamma[j]];
            }
        }
    }
    
    // Triangle invariants
    let c5 = 0, tri_e2 = 0, tri_g2 = 0, tri_g2_e2 = 0;
    for (let i = 0; i < gN; i++) {
        for (const j of adj[i]) {
            if (j <= i) continue;
            for (const k of adj[j]) {
                if (k <= j || !adjSet[i].has(k)) continue;
                c5++;
                const ai=ap[gamma[i]], aj=ap[gamma[j]], ak=ap[gamma[k]];
                tri_e2 += ai*aj + aj*ak + ak*ai;
                const gi=g2a[gamma[i]], gj=g2a[gamma[j]], gk=g2a[gamma[k]];
                tri_g2 += gi*aj*ak + gj*ai*ak + gk*ai*aj;
                tri_g2_e2 += gi*gj + gj*gk + gk*gi;
            }
        }
    }
    
    // 4-clique count + q_e2
    let c4g = 0, q_e2 = 0;
    for (let a = 0; a < gN; a++) {
        for (const b of adj[a]) {
            if (b <= a) continue;
            for (const c of adj[b]) {
                if (c <= b || !adjSet[a].has(c)) continue;
                for (const d of adj[c]) {
                    if (d <= c || !adjSet[a].has(d) || !adjSet[b].has(d)) continue;
                    c4g++;
                    const va=[ap[gamma[a]],ap[gamma[b]],ap[gamma[c]],ap[gamma[d]]];
                    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)q_e2+=va[i]*va[j];
                }
            }
        }
    }
    
    // 5-cliques: c7, e1, e2, e3, e4, p2
    let c7=0, quint_e1=0, quint_e2=0, quint_e3=0, quint_e4=0, quint_p2=0;
    for (let a = 0; a < gN; a++) {
        for (const b of adj[a]) {
            if (b <= a) continue;
            for (const c of adj[b]) {
                if (c <= b || !adjSet[a].has(c)) continue;
                for (const dd of adj[c]) {
                    if (dd <= c || !adjSet[a].has(dd) || !adjSet[b].has(dd)) continue;
                    for (const e of adj[dd]) {
                        if (e <= dd || !adjSet[a].has(e) || !adjSet[b].has(e) || !adjSet[c].has(e)) continue;
                        c7++;
                        const va=[ap[gamma[a]],ap[gamma[b]],ap[gamma[c]],ap[gamma[dd]],ap[gamma[e]]];
                        for(let i=0;i<5;i++){
                            quint_e1+=va[i];
                            quint_p2+=va[i]*va[i];
                            for(let j=i+1;j<5;j++){
                                quint_e2+=va[i]*va[j];
                                for(let k=j+1;k<5;k++){
                                    quint_e3+=va[i]*va[j]*va[k];
                                    for(let l=k+1;l<5;l++) quint_e4+=va[i]*va[j]*va[k]*va[l];
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    
    const entry = {
        p, u, gammaSize: gN, c5, c4g, c7,
        invA, invB, invC, invH, P1_sq, Tq2, Sdisc2, M4_vert,
        G2_A_cross2, edge_e2, edge_e1, vert_e1, nEdges,
        tri_e2, tri_g2, tri_g2_e2,
        q_e2, quint_e1, quint_e2, quint_e3, quint_e4, quint_p2
    };
    
    data.push(entry);
    
    const dt = (Date.now() - t1) / 1000;
    cumT += dt;
    console.log('[%d/%d] p=%d |G|=%d c7=%d e3=%.2e t=%.1fs total=%.1fs',
        pi+1, newPrimes.length, p, gN, c7, quint_e3, dt, cumT);
    
    // Save after each prime (these are expensive!)
    fs.writeFileSync('c7_full_analysis.json', JSON.stringify(data, null, 2));
}

console.log('Dataset extended to %d primes, max p=%d', data.length, data[data.length-1].p);
console.log('Total time: %.1fs', (Date.now() - t0) / 1000);
