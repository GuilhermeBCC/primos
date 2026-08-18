// Medir o custo REAL de computar C(G) para grafos aleatórios
// de tamanho crescente (densidade 0.5, como vizinhança de Paley)

function randomGraph(n, prob) {
    const a = [];
    for (let i = 0; i < n; i++) a[i] = new Uint8Array(n);
    for (let i = 0; i < n; i++)
        for (let j = i+1; j < n; j++)
            if (Math.random() < prob) { a[i][j] = 1; a[j][i] = 1; }
    return a;
}

function cliquePoly(adj, n) {
    const poly = [1];
    for (let k = 1; k <= n; k++) {
        let count = 0;
        function go(cl, s) {
            if (cl.length === k) { count++; return; }
            for (let v = s; v < n; v++) {
                let ok = true;
                for (const u of cl) if (!adj[u][v]) { ok = false; break; }
                if (ok) go([...cl, v], v + 1);
            }
        }
        go([], 0);
        if (count === 0) break;
        poly.push(count);
    }
    return poly;
}

console.log('Custo real de C(G) para grafos aleatórios G(n, 0.5):');
console.log('────────────────────────────────────────────────────');
console.log(' |G|  │  ω  │ Tempo       │ Scaling │ n^ω        │ Polinomial?');
console.log('──────┼─────┼─────────────┼─────────┼────────────┼───────────');

let prevT = 0;
for (const sz of [10, 15, 20, 25, 30, 35, 40, 45, 50, 60]) {
    const g = randomGraph(sz, 0.5);
    const t0 = performance.now();
    const poly = cliquePoly(g, sz);
    const dt = performance.now() - t0;
    const w = poly.length - 1;
    const ratio = prevT > 0.01 ? (dt / prevT).toFixed(1) + '×' : '—';
    const nw = Math.pow(sz, w);
    const tStr = dt < 1000 ? dt.toFixed(1) + 'ms' : (dt / 1000).toFixed(1) + 's';
    const isPoly = w <= 5 ? '✅ O(n^' + w + ')' : '⚠️  ω=' + w;
    
    console.log(
        String(sz).padStart(4) + '  │  ' + String(w).padStart(2) + ' │ ' +
        tStr.padStart(11) + ' │ ' + ratio.padStart(7) + ' │ ' +
        nw.toExponential(1).padStart(10) + ' │ ' + isPoly
    );
    prevT = dt;
    if (dt > 15000) { console.log('  (timeout)'); break; }
}
