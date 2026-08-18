/**
 * exp14_R0_R1_factorization.js — Factor R0 and R1 via H-functions
 * ================================================================
 * 
 * R1 representative (pop=9, size=12):
 * χ(x)·χ(y)·χ(z)·χ(z-1)·χ(w)·χ(w-1)·χ(x-y)·χ(x-w)·χ(y-z)
 * 
 * z-factors: χ(z)·χ(z-1)·χ(y-z) = χ(z(z-1)(y-z))
 *   Note: z(z-1)(y-z) = -z(z-1)(z-y), so χ(z(z-1)(y-z)) = χ(z(z-1)(z-y)) [χ(-1)=1]
 *   Σ_t χ(t(t-1)(t-y)) = -a_p(E_{0,1,y}) where E: S²=T(T-1)(T-y)
 * 
 * w-factors: χ(w)·χ(w-1)·χ(x-w) = χ(w(w-1)(x-w))
 *   Σ_t χ(t(t-1)(t-x)) = -a_p(E_{0,1,x})
 * 
 * KEY: z couples ONLY to y, w couples ONLY to x!
 * So for the UNORDERED sum (no z<w constraint):
 *   R1_unord = Σ_{x,y} prefix(x,y) × H_z(y) × H_w(x)
 * 
 * But with z<w ordering, we need:
 *   Σ_{z<w} h(z;y)·k(w;x) = (1/2)[H_z·H_w - Σ_t h(t;y)·k(t;x)]
 *   (or similar, accounting for z≠w)
 * 
 * Actually: Σ_{z<w,z≠w} = (1/2)(Σ_z·Σ_w - Σ_{z=w})
 *   = (1/2)(H_z·H_w - Σ_t h(t)·k(t))
 * 
 * And Σ_t h(t;y)·k(t;x) = Σ_t χ(t(t-1)(y-t)) · χ(t(t-1)(x-t))
 *   = Σ_t χ(t²(t-1)²(y-t)(x-t))
 *   = Σ_t χ((y-t)(x-t))  [since χ(t²(t-1)²) = 1 for t≠0,1]
 *   
 * And Σ_{t∈F_p} χ((x-t)(y-t)) = -1 for x≠y (standard result!)
 */

function modpow(b, e, m) {
    b = ((b%m)+m)%m; let r=1n, bb=BigInt(b), ee=BigInt(e), mm=BigInt(m);
    while(ee>0n){if(ee&1n)r=(r*bb)%mm;bb=(bb*bb)%mm;ee>>=1n;}return Number(r);
}

function run(p) {
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++) chi[x] = modpow(x, (p-1)/2, p) === p-1 ? -1 : 1;
    const nn = p - 2;
    
    // Precompute a_p(E_{0,1,v}): curve Y² = X(X-1)(X-v) for each v ∈ {2,...,p-1}
    // a_p = -Σ_{t∈F_p} χ(t(t-1)(t-v))
    const ap_01v = new Float64Array(p);
    for (let v = 2; v < p; v++) {
        let H = 0;
        for (let t = 0; t < p; t++) {
            const arg = (t * ((t-1+p)%p) % p * ((t-v+p)%p)) % p;
            if (arg > 0) H += chi[arg];
        }
        ap_01v[v] = -H; // a_p = -H_full
    }
    
    // Also compute a_p(E_{x,y}): curve Y² = X(X-x)(X-y) for later comparison
    // (too expensive for all pairs, do it on-the-fly)
    
    // ===== R1 DECOMPOSITION =====
    // R1 per-subset: prefix = χ(x)·χ(y)·χ(x-y)
    // h(z; y) = χ(z(z-1)(y-z)) → H_z(y) = Σ over valid z
    // k(w; x) = χ(w(w-1)(x-w)) → H_w(x) = Σ over valid w
    
    // For unordered (z,w) with z≠w:
    // Σ_{z≠w} h(z)·k(w) = H_z·H_w - Σ_t h(t)·k(t)
    // 
    // For ordered z<w: this is NOT the same as (1/2)(H_z·H_w - diagonal)
    // because h and k are different functions!
    // Σ_{z<w} h(z)k(w) + Σ_{w<z} h(z)k(w) = H_z·H_w - diagonal
    // But Σ_{z<w} h(z)k(w) ≠ Σ_{w<z} h(z)k(w) in general
    // So Σ_{z<w} h(z)k(w) ≠ (1/2)(H_z·H_w - diag)
    //
    // HOWEVER: the orbit sum has size 12 = 24/2
    // The stabilizer swaps z↔w AND simultaneously transforms the prefix
    // So the orbit sum effectively includes BOTH z<w and w<z orderings
    // Let me just compute directly and compare.
    
    // Direct R1 orbit sum (for one orbit of size 12):
    // Sum over all 12 subsets in the orbit = sum over (x<y<z<w) of 12 different products
    // But since all orbits in P1 give the same value, I can use the P1 stored values
    
    // Instead, compute the H-based quantities and see what matches
    
    let R1_direct = 0; // Direct computation for verification
    for (let ix = 0; ix < nn; ix++) {
        const x = ix + 2;
        for (let iy = ix + 1; iy < nn; iy++) {
            const y = iy + 2;
            for (let iz = iy + 1; iz < nn; iz++) {
                const z = iz + 2;
                for (let iw = iz + 1; iw < nn; iw++) {
                    const w = iw + 2;
                    // P1 rep factors: χ(x)·χ(y)·χ(z)·χ(z-1)·χ(w)·χ(w-1)·χ(x-y)·χ(x-w)·χ(y-z)
                    const val = chi[x]*chi[y]*chi[z]*chi[z-1]
                        *chi[w]*chi[w-1]
                        *chi[((x-y)%p+p)%p]*chi[((x-w)%p+p)%p]*chi[((y-z)%p+p)%p];
                    R1_direct += val;
                }
            }
        }
    }
    
    // H-based computation
    // For the orbit sum, the S₄ symmetry mixes things.
    // Let me compute the PRODUCT-based decomposition:
    // Σ_{x<y} χ(x)χ(y)χ(x-y) × [Σ_{z∈V\{x,y}} h(z;y)] × [Σ_{w∈V\{x,y,z}} k(w;x)]
    // This is NOT simple because w depends on z (w ∈ V\{x,y,z})
    
    // Better: compute for each (x,y):
    //   H_z(x,y) = Σ_{t∈V\{x,y}} χ(t(t-1)(y-t))  [z-sum over valid t]
    //   H_w(x,y) = Σ_{t∈V\{x,y}} χ(t(t-1)(x-t))  [w-sum over valid t]
    //   D(x,y) = Σ_{t∈V\{x,y}} χ(t(t-1)(y-t)) · χ(t(t-1)(x-t))
    //          = Σ_t χ((y-t)(x-t))  [since χ(t²(t-1)²)=1 for t≠0,1]
    //
    // Then: Σ_{z,w∈V\{x,y}, z≠w} h(z)k(w) = H_z·H_w - D
    // And:  Σ_{z<w} h(z)k(w) + Σ_{z>w} h(z)k(w) = H_z·H_w - D
    //
    // For the ORBIT SUM (with both orderings via S₄):
    // orbsum includes both z<w and w<z, so it's H_z·H_w - D
    
    let R1_Hz_Hw = 0;
    let R1_D = 0;
    let R1_product = 0;
    
    // Also compute quantities in terms of a_p
    let sum_prefix_ap01x_ap01y = 0;
    let sum_prefix_ap01x = 0;
    let sum_prefix_ap01y = 0;
    
    for (let ix = 0; ix < nn; ix++) {
        const x = ix + 2;
        const cx = chi[x];
        for (let iy = ix + 1; iy < nn; iy++) {
            const y = iy + 2;
            const cy = chi[y];
            const cxy = chi[((x-y)%p+p)%p];
            const prefix = cx * cy * cxy;
            
            // H_z = Σ_{t∈V\{x,y}} χ(t(t-1)(y-t))
            let Hz = 0, Hw = 0, D = 0;
            for (let it = 0; it < nn; it++) {
                const t = it + 2;
                if (t === x || t === y) continue;
                const hz = chi[t] * chi[t-1] * chi[((y-t)%p+p)%p];
                const kw = chi[t] * chi[t-1] * chi[((x-t)%p+p)%p];
                Hz += hz;
                Hw += kw;
                D += chi[((y-t)%p+p)%p] * chi[((x-t)%p+p)%p]; // h·k with χ(t²(t-1)²)=1
            }
            
            R1_Hz_Hw += prefix * Hz * Hw;
            R1_D += prefix * D;
            R1_product += prefix * (Hz * Hw - D);
            
            sum_prefix_ap01x_ap01y += prefix * ap_01v[x] * ap_01v[y];
            sum_prefix_ap01x += prefix * ap_01v[x];
            sum_prefix_ap01y += prefix * ap_01v[y];
        }
    }
    
    // H_z(y) ≈ -a_p(E_{0,1,y}) minus corrections for t=0,1
    // t=0: χ(0) = 0, no change
    // t=1: χ(1·0·(y-1)) = 0, no change (since t-1=0)
    // So H_z(y) = -a_p(E_{0,1,y}) - [t=x term] - [t=y term is excluded]
    // t=x: χ(x(x-1)(y-x)), so H_z = -a_p(E_{0,1,y}) - χ(x(x-1)(y-x))
    //     = -a_p(E_{0,1,y}) - χ(x)χ(x-1)χ(y-x)
    
    console.log(`p=${p}:`);
    console.log(`  R1_direct (1 subset)    = ${R1_direct}`);
    console.log(`  R1_product (Hz·Hw - D)  = ${R1_product}`);
    console.log(`  R1_Hz·Hw                = ${R1_Hz_Hw}`);
    console.log(`  R1_D                    = ${R1_D}`);
    console.log(`  Σ prefix·a01x·a01y      = ${sum_prefix_ap01x_ap01y}`);
    console.log(`  Σ prefix·a01x           = ${sum_prefix_ap01x}`);
    console.log(`  Σ prefix·a01y           = ${sum_prefix_ap01y}`);
    
    // Check: does the orbit sum = R1_product × some factor?
    // P1 values: {97:-660, 101:608, ...}
    // R1_direct is for ONE of the P1 subsets
    // The orbit sum (12 subsets) should be 12 × R1_direct if all subsets give same value
    // But they don't! Different subsets in the orbit have different products
    
    // Check R1_product vs R1_direct
    if (R1_direct !== 0) {
        console.log(`  R1_product / R1_direct  = ${R1_product / R1_direct}`);
    }
    
    return { p, R1_direct, R1_product, sum_ap01: sum_prefix_ap01x_ap01y };
}

const primes = [97, 101, 109, 113, 137, 149];
console.log('R0/R1 FACTORIZATION VIA H-FUNCTIONS');
console.log('h(z;y) = χ(z(z-1)(y-z)) → E_{0,1,y}: Y²=X(X-1)(X-y)');
console.log('k(w;x) = χ(w(w-1)(x-w)) → E_{0,1,x}: Y²=X(X-1)(X-x)');
console.log('='.repeat(60));

for (const p of primes) {
    run(p);
    console.log();
}
