// exp21_extend_p3000.js — Extend dataset to p ≤ 3000
const fs = require('fs');

function modpow(b, e, m) {
    b = ((b%m)+m)%m; let r=1n, bb=BigInt(b), ee=BigInt(e), mm=BigInt(m);
    while(ee>0n){if(ee&1n)r=(r*bb)%mm;bb=(bb*bb)%mm;ee>>=1n;}return Number(r);
}

const data = JSON.parse(fs.readFileSync('c7_full_analysis.json'));
const existing = new Set(data.map(d => d.p));
console.log('Existing: %d primes, max p=%d', data.length, Math.max(...data.map(d=>d.p)));

// Find primes p≡1(mod 4) in range (2417, 3000]
const newPrimes = [];
for (let p = 2421; p <= 3000; p += 4) {
    if (existing.has(p)) continue;
    let ok = true;
    for (let d = 2; d*d <= p; d++) if (p%d === 0) { ok = false; break; }
    if (ok) newPrimes.push(p);
}
console.log('New primes to compute: %d', newPrimes.length);
console.log(newPrimes.join(', '));

for (let idx = 0; idx < newPrimes.length; idx++) {
    const p = newPrimes[idx];
    const t0 = Date.now();
    
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++) chi[x] = modpow(x, (p-1)/2, p) === p-1 ? -1 : 1;
    
    // Find u: p = a² + b², u = a² - b²
    let a, b;
    for (a = 1; a*a < p; a++) {
        const rem = p - a*a;
        b = Math.round(Math.sqrt(rem));
        if (b*b === rem) {
            if (a % 2 === 0) [a,b] = [b,a]; // a odd
            break;
        }
    }
    const u = a*a - b*b;
    
    // Gamma and gammaSize
    const gamma = [];
    for (let v = 2; v < p; v++) {
        if (chi[v] === 1 && chi[(v-1+p)%p] === 1) gamma.push(v);
    }
    const gammaSize = gamma.length;
    
    // Build adjacency for Gamma
    const gN = gamma.length;
    const adj = new Array(gN);
    for (let i = 0; i < gN; i++) {
        adj[i] = [];
        for (let j = i+1; j < gN; j++) {
            if (chi[((gamma[i]-gamma[j])%p+p)%p] === 1) {
                adj[i].push(j);
            }
        }
    }
    
    // c3g (triangles in Gamma) = c5
    let c3g = 0;
    for (let i = 0; i < gN; i++) {
        const ni = new Set(adj[i]);
        for (const j of adj[i]) {
            for (const k of adj[j].filter(x => x > j)) {
                if (ni.has(k)) c3g++;
            }
        }
    }
    
    // c4g (4-cliques in Gamma)
    let c4g = 0;
    for (let i = 0; i < gN; i++) {
        const ni = new Set(adj[i]);
        for (let ji = 0; ji < adj[i].length; ji++) {
            const j = adj[i][ji];
            const nij = adj[j].filter(x => x > j && ni.has(x));
            for (let ki = 0; ki < nij.length; ki++) {
                const k = nij[ki];
                for (let li = ki+1; li < nij.length; li++) {
                    const l = nij[li];
                    if (chi[((gamma[k]-gamma[l])%p+p)%p] === 1) c4g++;
                }
            }
        }
    }
    
    // c7 (5-cliques in Gamma) — most expensive
    const t_c5 = Date.now();
    let c7 = 0;
    // Build full adjacency for Gamma (undirected, using Set for fast lookup)
    const adjFull = new Array(gN);
    for (let i = 0; i < gN; i++) adjFull[i] = new Set();
    for (let i = 0; i < gN; i++) {
        for (const j of adj[i]) {
            adjFull[i].add(j);
            adjFull[j].add(i);
        }
    }
    
    for (let a = 0; a < gN; a++) {
        const na = [];
        for (const j of adjFull[a]) if (j > a) na.push(j);
        for (let bi = 0; bi < na.length; bi++) {
            const b = na[bi];
            const nab = na.filter(j => j > b && adjFull[b].has(j));
            for (let ci = 0; ci < nab.length; ci++) {
                const c = nab[ci];
                const nabc = nab.filter(j => j > c && adjFull[c].has(j));
                for (let di = 0; di < nabc.length; di++) {
                    const d = nabc[di];
                    for (let ei = di+1; ei < nabc.length; ei++) {
                        const e = nabc[ei];
                        if (adjFull[d].has(e)) c7++;
                    }
                }
            }
        }
    }
    const t_c5_end = Date.now();
    
    // Frobenius traces a_p(v)
    const ap = new Int16Array(p);
    for (let v = 2; v < p; v++) {
        let s = 0;
        for (let t = 0; t < p; t++) {
            const prod = Number((BigInt(t) * BigInt((t-1+p)%p) % BigInt(p) * BigInt((t-v+p)%p) % BigInt(p) + BigInt(p)) % BigInt(p));
            if (prod !== 0) s += chi[prod];
        }
        ap[v] = -s;
    }
    
    // Genus-2 traces g2A(v)
    const g2a = new Int16Array(p);
    for (let v = 2; v < p; v++) {
        const w = Number(BigInt(v)*BigInt(v) % BigInt(p));
        let s = 0;
        for (let x = 0; x < p; x++) {
            const prod = Number((BigInt(x) * BigInt((x-1+p)%p) % BigInt(p) * BigInt((x-v+p)%p) % BigInt(p) * BigInt((x-w+p)%p) % BigInt(p) + BigInt(p)) % BigInt(p));
            if (prod !== 0) s += chi[prod];
        }
        g2a[v] = s;
    }
    
    // All invariants
    let invA=0,invB=0,invC=0,invH=0,T1=0,T2=0,M2=0,M3=0,M4=0;
    let Tv2=0,Tm2=0,Tq2=0,Sdisc2=0;
    let G2_A_1=0,G2_A_2=0,G2_A_t=0,G2_A_t2=0,G2_A_cross1=0,G2_A_cross2=0;
    let M4_vert=0,M4_tw=0,M4_disc=0;
    let M6_vert=0,M6_tw=0,M6_disc=0,M8_vert=0;
    let sym2_cross=0, cross_ap_sq=0;
    let g2a2_ap2=0,g2a4_vert=0,g2a2_ap4=0,g2a_ap3=0,g2a3_ap=0;
    let g2a_ap_tw=0,g2a2_tw=0;
    let S3_vert=0,S3_tw=0,S3sq_vert=0;
    
    for (let v = 2; v < p; v++) {
        const cv = chi[v], cvm = chi[(v-1+p)%p];
        const a = ap[v], g = g2a[v];
        const a2=a*a, a3=a2*a, a4=a2*a2, a6=a4*a2;
        const vp1 = (v+1)%p;
        
        T1 += a; M2 += a2; M3 += a3; M4 += a4;
        if (cv !== 0) { T2 += cv*a; Tv2 += cv*a2; }
        if (cvm !== 0) Tm2 += cvm*a2;
        
        if (cv !== 0 && cvm !== 0) {
            const prefix = cv*cvm;
            invA += prefix*a;
            invB += cv*a; // Note: invB used different def in older code, keeping consistent
            invC += cvm*a;
            M4_vert += prefix*a4;
            M6_vert += prefix*a6;
            M8_vert += prefix*a4*a4;
            
            G2_A_1 += prefix*g;
            G2_A_2 += prefix*g*g;
            G2_A_cross1 += prefix*g*a;
            g2a2_ap2 += prefix*g*g*a2;
            g2a4_vert += prefix*g*g*g*g;
            g2a2_ap4 += prefix*g*g*a4;
            g2a_ap3 += prefix*g*a3;
            g2a3_ap += prefix*g*g*g*a;
            
            const sym3 = a3 - 2*p*a;
            S3_vert += prefix * sym3;
            S3sq_vert += prefix * sym3*sym3;
        }
        
        if (vp1 !== 0 && chi[vp1] !== 0) {
            const tw = cvm * chi[vp1];
            if (cvm !== 0) {
                invH += tw*a;
                Tq2 += tw*a2;
                M4_tw += tw*a4;
                M6_tw += tw*a6;
                G2_A_t += tw*g;
                G2_A_t2 += tw*g*g;
                G2_A_cross2 += tw*g*a;
                g2a_ap_tw += tw*g*a;
                g2a2_tw += tw*g*g;
                const sym3 = a3 - 2*p*a;
                S3_tw += tw * sym3;
            }
        }
        
        const disc = Number((BigInt(v) * BigInt((v-1+p)%p) % BigInt(p) * BigInt(vp1)) % BigInt(p));
        if (disc !== 0) {
            Sdisc2 += chi[disc]*a2;
            M4_disc += chi[disc]*a4;
            M6_disc += chi[disc]*a6;
        }
    }
    
    // invB/C with correct definitions from original code
    invB = 0; invC = 0;
    for (let v = 2; v < p; v++) {
        if (chi[v] !== 0 && chi[(v-1+p)%p] !== 0) {
            invB += chi[v]*chi[(v-1+p)%p]; // This was the "sum" version
        }
    }
    // Recompute invA/B/C matching original definitions
    invA=0; invB=0; invC=0; invH=0;
    for (let v = 2; v < p; v++) {
        const cv=chi[v], cvm=chi[(v-1+p)%p], a=ap[v];
        if (cv!==0 && cvm!==0) invA += cv*cvm*a;
        if (cv!==0) invB += cv*a;
        if (cvm!==0) invC += cvm*a;
        const vp1=(v+1)%p;
        if (vp1!==0 && chi[(v-1+p)%p]!==0 && chi[vp1]!==0) invH += chi[(v-1+p)%p]*chi[vp1]*a;
    }
    
    const P1_sq = invA * invA;
    
    // Cross products: sym2_cross, cross_ap_sq
    for (let x = 2; x < p; x++) {
        for (let y = x+1; y < p; y++) {
            const exy = chi[((x-y)%p+p)%p];
            if (exy === 0) continue;
            sym2_cross += exy * ap[x]*ap[x] * ap[y]*ap[y];
            
            if (chi[x]!==0 && chi[(x-1+p)%p]!==0 && chi[y]!==0 && chi[(y-1+p)%p]!==0) {
                cross_ap_sq += chi[x]*chi[(x-1+p)%p]*chi[y]*chi[(y-1+p)%p]*exy * ap[x]*ap[x]*ap[y]*ap[y];
            }
        }
    }
    
    // Edge products in Gamma
    let edge_a2a2=0, edge_a3a=0, triple_ap=0;
    for (let i = 0; i < gN; i++) {
        const a = gamma[i];
        for (const j of adj[i]) {
            const b = gamma[j];
            edge_a2a2 += ap[a]*ap[a]*ap[b]*ap[b];
            edge_a3a += ap[a]*ap[a]*ap[a]*ap[b] + ap[a]*ap[b]*ap[b]*ap[b];
            // Triangles for triple_ap
            for (const k of adj[j].filter(x => x > j && adjFull[i].has(x))) {
                const c = gamma[k];
                triple_ap += ap[a]*ap[b]*ap[c];
            }
        }
    }
    
    // Genus-2 families B and C
    let G2_B_1=0,G2_B_2=0,G2_B_t=0,G2_B_t2=0,G2_B_cross1=0,G2_B_cross2=0;
    let G2_C_1=0,G2_C_2=0,G2_C_t=0,G2_C_t2=0,G2_C_cross1=0,G2_C_cross2=0;
    for (let v = 2; v < p; v++) {
        const cv=chi[v], cvm=chi[(v-1+p)%p], vp1=(v+1)%p;
        // Family B: w = v+1
        const wB = vp1;
        let gB = 0;
        for (let x = 0; x < p; x++) {
            const prod = Number((BigInt(x)*BigInt((x-1+p)%p)%BigInt(p)*BigInt((x-v+p)%p)%BigInt(p)*BigInt((x-wB+p)%p)%BigInt(p)+BigInt(p))%BigInt(p));
            if (prod !== 0) gB += chi[prod];
        }
        // Family C: w = 2v mod p
        const wC = (2*v) % p;
        let gC = 0;
        for (let x = 0; x < p; x++) {
            const prod = Number((BigInt(x)*BigInt((x-1+p)%p)%BigInt(p)*BigInt((x-v+p)%p)%BigInt(p)*BigInt((x-wC+p)%p)%BigInt(p)+BigInt(p))%BigInt(p));
            if (prod !== 0) gC += chi[prod];
        }
        
        if (cv!==0 && cvm!==0) {
            G2_B_1 += cv*cvm*gB; G2_B_2 += cv*cvm*gB*gB;
            G2_B_cross1 += cv*cvm*gB*ap[v];
            G2_C_1 += cv*cvm*gC; G2_C_2 += cv*cvm*gC*gC;
            G2_C_cross1 += cv*cvm*gC*ap[v];
        }
        if (vp1!==0 && cvm!==0 && chi[vp1]!==0) {
            const tw = cvm*chi[vp1];
            G2_B_t += tw*gB; G2_B_t2 += tw*gB*gB; G2_B_cross2 += tw*gB*ap[v];
            G2_C_t += tw*gC; G2_C_t2 += tw*gC*gC; G2_C_cross2 += tw*gC*ap[v];
        }
    }
    
    const elapsed = ((Date.now()-t0)/1000).toFixed(1);
    const cliqueT = ((t_c5_end-t_c5)/1000).toFixed(1);
    
    const entry = {
        p, u, gammaSize, c5: c3g, c4g, c7,
        invA, invB, invC, invH, P1_sq, T1, T2, M2, M3, M4, Tv2, Tm2, Tq2, Sdisc2,
        G2_A_1, G2_A_2, G2_A_t, G2_A_t2, G2_A_cross1, G2_A_cross2,
        G2_B_1, G2_B_2, G2_B_t, G2_B_t2, G2_B_cross1, G2_B_cross2,
        G2_C_1, G2_C_2, G2_C_t, G2_C_t2, G2_C_cross1, G2_C_cross2,
        Rankin3: null,
        M4_vert, M4_tw, M4_disc, M6_vert, M6_tw, M6_disc, M8_vert,
        sym2_cross, cross_ap_sq,
        g2a2_ap2, g2a4_vert, g2a2_ap4, g2a_ap3, g2a3_ap,
        g2a_ap_tw, g2a2_tw,
        S3_vert, S3_tw, S3sq_vert,
        edge_a2a2, edge_a3a, triple_ap,
        cross_ap_cube: 0 // skip for speed
    };
    
    data.push(entry);
    data.sort((a,b) => a.p - b.p);
    fs.writeFileSync('c7_full_analysis.json', JSON.stringify(data, null, 2));
    
    console.log('[%d/%d] p=%d c7=%d c4g=%d |G|=%d clique=%ss total=%ss',
        idx+1, newPrimes.length, p, c7, c4g, gammaSize, cliqueT, elapsed);
}

console.log('Done! Total primes:', data.length);
