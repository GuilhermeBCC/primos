// exp22_quint_e2.js — 5-clique Frobenius invariants over Γ
// quint_e2 = Σ_{5-cliques} Σ_{i<j} aₚ(xᵢ)·aₚ(xⱼ)  (10 pairs per 5-clique)
const fs = require('fs');

function modpow(b,e,m){b=((b%m)+m)%m;let r=1n,bb=BigInt(b),ee=BigInt(e),mm=BigInt(m);while(ee>0n){if(ee&1n)r=(r*bb)%mm;bb=(bb*bb)%mm;ee>>=1n;}return Number(r);}

const data = JSON.parse(fs.readFileSync('c7_full_analysis.json'));
const N = data.length;
console.log('Computing 5-clique (quint) invariants for %d primes...', N);
const t0 = Date.now();

for (let idx = 0; idx < N; idx++) {
    const d = data[idx], p = d.p;
    const tPrime = Date.now();
    
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++) chi[x] = modpow(x,(p-1)/2,p) === p-1 ? -1 : 1;
    
    // aₚ(v)
    const ap = new Int16Array(p);
    for (let v = 2; v < p; v++) {
        let s = 0;
        for (let t = 0; t < p; t++) {
            const pr = Number((BigInt(t)*BigInt((t-1+p)%p)%BigInt(p)*BigInt((t-v+p)%p)%BigInt(p)+BigInt(p))%BigInt(p));
            if (pr !== 0) s += chi[pr];
        }
        ap[v] = -s;
    }
    
    // Build Γ
    const gamma = [];
    for (let v = 2; v < p; v++) if (chi[v]===1 && chi[(v-1+p)%p]===1) gamma.push(v);
    const gN = gamma.length;
    
    // Upper-triangle adjacency lists
    const adj = new Array(gN);
    for (let i = 0; i < gN; i++) {
        adj[i] = [];
        for (let j = i+1; j < gN; j++)
            if (chi[((gamma[i]-gamma[j])%p+p)%p] === 1) adj[i].push(j);
    }
    
    // Full adjacency via flat Uint8Array
    const isAdj = new Uint8Array(gN * gN);
    for (let i = 0; i < gN; i++) for (const j of adj[i]) { isAdj[i*gN+j]=1; isAdj[j*gN+i]=1; }
    
    // Pre-compute Frobenius per vertex
    const va = new Float64Array(gN);
    for (let i = 0; i < gN; i++) va[i] = ap[gamma[i]];
    
    // Enumerate 5-cliques: (a < b < c < d < e) all pairwise adjacent
    let count5 = 0;
    let qe2 = 0;   // Σ Σ_{i<j} aᵢaⱼ (10 pairs per 5-clique)
    let qe1 = 0;   // Σ (a₁+a₂+a₃+a₄+a₅)
    
    for (let a = 0; a < gN; a++) {
        const aa = va[a];
        const adjA = adj[a];
        
        for (let bi = 0; bi < adjA.length; bi++) {
            const b = adjA[bi];
            const ab = va[b];
            
            // Common neighbors of a,b with index > b
            const nab = [];
            for (let ci = bi+1; ci < adjA.length; ci++) {
                const c = adjA[ci];
                if (isAdj[b*gN+c]) nab.push(c);
            }
            
            for (let ci = 0; ci < nab.length; ci++) {
                const c = nab[ci];
                const ac = va[c];
                
                // Common neighbors of a,b,c with index > c
                const nabc = [];
                for (let di = ci+1; di < nab.length; di++) {
                    const dd = nab[di];
                    if (isAdj[c*gN+dd]) nabc.push(dd);
                }
                
                for (let di = 0; di < nabc.length; di++) {
                    const d = nabc[di];
                    const ad = va[d];
                    
                    // Common neighbors of a,b,c,d with index > d
                    for (let ei = di+1; ei < nabc.length; ei++) {
                        const e = nabc[ei];
                        if (!isAdj[d*gN+e]) continue;
                        const ae = va[e];
                        
                        count5++;
                        
                        // e1 = sum of all 5
                        qe1 += aa + ab + ac + ad + ae;
                        
                        // e2 = sum of all 10 pair products
                        qe2 += aa*ab + aa*ac + aa*ad + aa*ae
                             + ab*ac + ab*ad + ab*ae
                             + ac*ad + ac*ae
                             + ad*ae;
                    }
                }
            }
        }
    }
    
    // Verify count matches c7
    if (count5 !== d.c7) {
        console.error('MISMATCH p=%d: count5=%d c7=%d', p, count5, d.c7);
    }
    
    d.quint_e2 = qe2;
    d.quint_e1 = qe1;
    
    const elapsed = ((Date.now()-tPrime)/1000).toFixed(1);
    const total = ((Date.now()-t0)/1000).toFixed(1);
    
    // Save incrementally every 10 primes
    if (idx % 5 === 0 || idx === N-1) {
        fs.writeFileSync('c7_full_analysis.json', JSON.stringify(data, null, 2));
    }
    
    console.log('[%d/%d] p=%d |G|=%d c7=%d qe2=%.2e t=%ss total=%ss',
        idx+1, N, p, gN, count5, qe2, elapsed, total);
}

fs.writeFileSync('c7_full_analysis.json', JSON.stringify(data, null, 2));
console.log('Done in %.1fs', (Date.now()-t0)/1000);
