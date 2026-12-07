// research-meta
// id: research.labs.curvas-elipticas-schoof.experimentos.xp-ida-e-volta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Ida e volta entre o primo p e o grafo supersingular de 2-isogenias X_p (vértices = j supersingulares em F_{p^2};
// M[i][k] = multiplicidade de j_k como raiz de Phi_2(j_i, Y)).
//   IDA:   p -> X_p, raízes por Cantor–Zassenhaus em F_{p^2} (não por força bruta).
//   VOLTA A (grafo):  medida reversível pi (pi_i M_ik = pi_k M_ki), escalada para cair em {1,1/2,1/3}; p := 1 + 12 * soma(pi).
//                     É a fórmula de massa de Eichler (publicada), lida no grafo.
//   VOLTA B (polinômio característico): n = grau; traços t_k = tr(M^k). Mede se (n, t_1..t_K) separa os primos.
//   CONFERE: n(p) = floor(p/12) + {0,1,1,2}; t_1 = (1-(-8/p))/2 + (1-(-7/p)) + (1-(-4/p))/2  [fórmula derivada no chat,
//            hipótese a conferir]; linhas de M somam 3.
// Uso: node xp-ida-e-volta.js [pMax=2000] [K=4]   (também é módulo: exporta construirXp, tracos, ...)
'use strict';
const PMAX = Number(process.argv[2] || 2000), K = Number(process.argv[3] || 4);

const ehPrimo = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const powmod = (b, e, m) => { let r = 1n, B = BigInt(b) % BigInt(m), E = BigInt(e), M = BigInt(m); while (E > 0n) { if (E & 1n) r = r * B % M; B = B * B % M; E >>= 1n; } return Number(r); };
const legendre = (a, p) => { a = ((a % p) + p) % p; if (a === 0) return 0; return powmod(a, (p - 1) / 2, p) === 1 ? 1 : -1; };

function corpo(p) {
  // F_{p^2} = F_p[w]/(w^2 - r), r não-resíduo
  let r = p - 1; if (p % 4 !== 3) { for (let n = 2; ; n++) if (legendre(n, p) === -1) { r = n; break; } }
  const md = x => { x %= p; return x < 0 ? x + p : x; };
  const F = {
    p, r, zero: [0, 0], um: [1, 0],
    add: (u, v) => [md(u[0] + v[0]), md(u[1] + v[1])],
    sub: (u, v) => [md(u[0] - v[0]), md(u[1] - v[1])],
    mul: (u, v) => [md(u[0] * v[0] % p + r * (u[1] * v[1] % p)), md(u[0] * v[1] + u[1] * v[0])],
    iz: u => u[0] === 0 && u[1] === 0,
    inv: u => { const nrm = md(u[0] * u[0] % p - r * (u[1] * u[1] % p)); const ni = powmod(nrm, p - 2, p); return [md(u[0] * ni), md(-u[1] * ni)]; },
    cst: k => { const P = BigInt(p); return [Number(((BigInt(k) % P) + P) % P), 0]; },
  };
  return F;
}

// polinômios: arrays de coeficientes em F_{p^2}, índice = grau
function polyOps(F) {
  const trim = a => { a = a.slice(); while (a.length && F.iz(a[a.length - 1])) a.pop(); return a; };
  const divmod = (a, b) => { a = trim(a); b = trim(b); const q = []; const ib = F.inv(b[b.length - 1]);
    while (a.length >= b.length) { const c = F.mul(a[a.length - 1], ib), s = a.length - b.length; q[s] = c;
      for (let i = 0; i < b.length; i++) a[s + i] = F.sub(a[s + i], F.mul(c, b[i])); a = trim(a); }
    for (let i = 0; i < q.length; i++) if (!q[i]) q[i] = F.zero; return [q, a]; };
  const mul = (a, b) => { if (!a.length || !b.length) return []; const c = Array.from({ length: a.length + b.length - 1 }, () => F.zero);
    for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) c[i + j] = F.add(c[i + j], F.mul(a[i], b[j])); return trim(c); };
  const mulmod = (a, b, m) => divmod(mul(a, b), m)[1];
  const powmodP = (a, e, m) => { let r = [F.um], b = divmod(a, m)[1]; e = BigInt(e); while (e > 0n) { if (e & 1n) r = mulmod(r, b, m); b = mulmod(b, b, m); e >>= 1n; } return r; };
  const gcd = (a, b) => { a = trim(a); b = trim(b); while (b.length) { const r = divmod(a, b)[1]; a = b; b = r; } const il = F.inv(a[a.length - 1]); return a.map(c => F.mul(c, il)); };
  const sub = (a, b) => { const n = Math.max(a.length, b.length), c = []; for (let i = 0; i < n; i++) c.push(F.sub(a[i] || F.zero, b[i] || F.zero)); return trim(c); };
  const ev = (a, x) => { let v = F.zero; for (let i = a.length - 1; i >= 0; i--) v = F.add(F.mul(v, x), a[i]); return v; };
  return { trim, divmod, mul, mulmod, powmodP, gcd, sub, ev };
}

// raízes distintas em F_q de g (que se fatora em lineares distintos), Cantor–Zassenhaus
function raizesDistintas(g, F, P, semente) {
  g = P.trim(g); if (g.length <= 1) return [];
  if (g.length === 2) { const il = F.inv(g[1]); return [F.sub(F.zero, F.mul(g[0], il))]; }
  const q = BigInt(F.p) * BigInt(F.p), e = (q - 1n) / 2n;
  for (let t = 0; ; t++) {
    const d = [(semente.s = (semente.s * 1103515245 + 12345) % 2147483648) % F.p, (semente.s = (semente.s * 1103515245 + 12345) % 2147483648) % F.p];
    const h = P.sub(P.powmodP([d, F.um], e, g), [F.um]);
    const f1 = P.gcd(g, h.length ? h : [F.zero]);
    if (f1.length > 1 && f1.length < g.length) return raizesDistintas(f1, F, P, semente).concat(raizesDistintas(P.divmod(g, f1)[0], F, P, semente));
    if (t > 200) throw new Error('CZ não separou');
  }
}

function construirXp(p) {
  const F = corpo(p), P = polyOps(F), semente = { s: 12345 + p };
  const C = [1488, 162000, 40773375, 8748000000, 157464000000000].map(F.cst);
  const phiEm = X => { const X2 = F.mul(X, X), X3 = F.mul(X2, X);
    const c2 = F.sub(F.add(F.sub(F.zero, X2), F.mul(C[0], X)), C[1]);
    const c1 = F.add(F.add(F.mul(C[0], X2), F.mul(C[2], X)), C[3]);
    const c0 = F.sub(F.add(F.sub(X3, F.mul(C[1], X2)), F.mul(C[3], X)), C[4]);
    return [c0, c1, c2, F.um]; };
  // vértice inicial: j em F_p com a_p = 0 (supersingular sobre F_p; existe para p >= 5)
  let j0 = -1;
  for (let j = 0; j < p && j0 < 0; j++) {
    let A, B; if (j === 0) { A = 0; B = 1; } else if (j === 1728 % p) { A = p - 1; B = 0; } else { const k = ((1728 - j) % p + p) % p; A = 3 * j % p * k % p; B = 2 * j % p * k % p * k % p; }
    // supersingular sse #E(F_p) = p+1; teste por ordem de pontos aleatórios é mais caro; usamos soma de Legendre O(p)
    let s = 0; for (let x = 0; x < p; x++) s += legendre(((x * x % p) * x + A * x + B) % p, p); if (s === 0) j0 = j;
  }
  const chave = u => u[0] * p + u[1];
  const vert = [[j0, 0]], idx = new Map([[chave([j0, 0]), 0]]), lin = [];
  for (let i = 0; i < vert.length; i++) {
    const f = phiEm(vert[i]);
    const Yq = P.powmodP([F.zero, F.um], BigInt(p) * BigInt(p), f);
    const g = P.gcd(f, P.sub(Yq, [F.zero, F.um]));
    const rs = raizesDistintas(g, F, P, semente);
    const viz = new Map(); let tot = 0;
    for (const y of rs) { let m = 0, h = f; while (h.length > 1 && F.iz(P.ev(h, y))) { m++; h = P.divmod(h, [F.sub(F.zero, y), F.um])[0]; }
      const k = chave(y); if (!idx.has(k)) { idx.set(k, vert.length); vert.push(y); } viz.set(idx.get(k), (viz.get(idx.get(k)) || 0) + m); tot += m; }
    if (tot !== 3) throw new Error(`p=${p}: vértice ${vert[i]} soma ${tot} != 3`);
    lin.push(viz);
  }
  return { n: vert.length, lin, vert };
}

function voltaPelaMassa(X) { // pi_i M_ik = pi_k M_ki ; pi em racionais com denominador 6
  const n = X.n, pi6 = new Array(n).fill(0); pi6[0] = 6; const fila = [0]; let consistente = true;
  // acha razões por BFS; trabalha com frações num/den para não perder exatidão
  const num = new Array(n).fill(0), den = new Array(n).fill(0); num[0] = 1; den[0] = 1;
  while (fila.length) { const i = fila.shift(); for (const [k, mik] of X.lin[i]) { const mki = X.lin[k].get(i) || 0;
      if (mki === 0) { consistente = false; continue; }
      const nn = num[i] * mik, dd = den[i] * mki; // pi_k = pi_i * M_ik / M_ki
      if (den[k] === 0) { num[k] = nn; den[k] = dd; fila.push(k); } else if (num[k] * dd !== nn * den[k]) consistente = false; } }
  // escala: os pesos verdadeiros são 2/|Aut| em {1, 1/2, 1/3}; aceita toda escala c que leva todos os pesos a esse
  // conjunto, com no máximo um vértice de peso 1/2 (j=1728) e no máximo um de peso 1/3 (j=0).
  // Uma escala só = inverso único; mais de uma = o grafo não decide p.
  const vals = num.map((a, i) => a / den[i]); const mx = Math.max(...vals), ok = v => [1, 1 / 2, 1 / 3].some(w => Math.abs(v - w) < 1e-9);
  const ps = [1, 1 / 2, 1 / 3].map(w => w / mx).filter(c => vals.every(v => ok(c * v)) && vals.filter(v => Math.abs(c * v - 1 / 2) < 1e-9).length <= 1 && vals.filter(v => Math.abs(c * v - 1 / 3) < 1e-9).length <= 1).map(c => Math.round(1 + 12 * vals.reduce((s, v) => s + c * v, 0)));
  return { consistente, pDecod: ps.length === 1 ? ps[0] : NaN, candidatos: ps };
}

function tracos(X, K) { // t_k = tr(M^k), k=1..K, por M^k e_i
  const t = new Array(K).fill(0);
  for (let i = 0; i < X.n; i++) { let v = new Map([[i, 1]]);
    for (let k = 0; k < K; k++) { const w = new Map(); for (const [a, c] of v) for (const [b, m] of X.lin[a]) w.set(b, (w.get(b) || 0) + c * m); v = w; t[k] += v.get(i) || 0; } }
  return t;
}

const nFormula = p => Math.floor(p / 12) + ({ 1: 0, 5: 1, 7: 1, 11: 2 })[p % 12];
const t1Formula = p => (1 - legendre(-8, p)) / 2 + (1 - legendre(-7, p)) + (1 - legendre(-4, p)) / 2;

module.exports = { construirXp, tracos, voltaPelaMassa, legendre, ehPrimo, nFormula, t1Formula };
if (require.main === module) {
  const linhas = []; let falhaN = 0, falhaT1 = 0, falhaMassa = 0, inconsist = 0; const ambiguos = [], exMassa = []; const exT1 = [];
  const t0 = Date.now();
  for (let p = 5; p <= PMAX; p++) {
    if (!ehPrimo(p)) continue;
    const X = construirXp(p), m = voltaPelaMassa(X), t = tracos(X, K);
    if (X.n !== nFormula(p)) falhaN++;
    if (t[0] !== t1Formula(p)) { falhaT1++; if (exT1.length < 5) exT1.push({ p, t1: t[0], formula: t1Formula(p) }); }
    if (!m.consistente) inconsist++;
    if (m.candidatos.length > 1) ambiguos.push([p, m.candidatos]); else if (m.pDecod !== p) { falhaMassa++; exMassa.push([p, m.candidatos]); }
    linhas.push({ p, n: X.n, t });
  }
  console.log(`primos 5..${PMAX}: ${linhas.length} grafos X_p construídos em ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`n(p) = floor(p/12)+{0,1,1,2}: falhas ${falhaN}`);
  console.log(`t_1 = tr M contra fórmula de laços: falhas ${falhaT1}`, exT1);
  console.log(`VOLTA A (massa no grafo): reversibilidade inconsistente em ${inconsist} grafos; p decodificado errado em ${falhaMassa}`, exMassa.slice(0, 5), '; grafos onde a massa não decide (escalas válidas > 1):', ambiguos);
  for (let k = 0; k <= K; k++) {
    const g = new Map(); for (const L of linhas) { const c = [L.n, ...L.t.slice(0, k)].join(','); if (!g.has(c)) g.set(c, []); g.get(c).push(L.p); }
    const col = [...g.values()].filter(v => v.length > 1);
    const colGrandes = col.filter(v => v.some(p => p >= 17));
    console.log(`VOLTA B com (n, t_1..t_${k}): ${col.length} classes com >1 primo; envolvendo p>=17: ${colGrandes.length}`, colGrandes.slice(0, 6), col.filter(v => v.every(p => p < 17)));
  }
}
