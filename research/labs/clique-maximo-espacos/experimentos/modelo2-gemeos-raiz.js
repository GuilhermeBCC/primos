// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.modelo2-gemeos-raiz
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pedido do Guilherme (2026-11-30): medir as duas hipóteses abertas de modelo2-coprimos-2026-11-30.md.
//  E  gêmeos: grafo "inflado" de um H com t vértices, cada vértice vira uma classe de s gêmeos.
//     falsos gêmeos = classe independente (mesma vizinhança, sem aresta entre si);
//     gêmeos verdadeiros = classe clique (mesma vizinhança fechada).
//     Pergunta: os estados do contador por máscara dependem de t (classes) ou de s?
//  F  inteiros 1..N com corte em √N: primos > √N entram por grupo (no máximo um número do grupo no clique),
//     estado = só primos <= √N. Confere contra o contador cheio (N <= 60) e contra a seção A (k = 2,3,4).
// Uso: node modelo2-gemeos-raiz.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const crivo = M => { const c = new Uint8Array(M + 1), o = []; for (let i = 2; i <= M; i++) if (!c[i]) { o.push(i); for (let j = i * i; j <= M; j += i) c[j] = 1; } return o; };
const PR = crivo(5000);

// contador por máscara (BigInt nas máscaras e nas contagens), com grupos opcionais "no máximo um"
function contador(n, masc, blocos, K) {
  let est = new Map([[0n, [1n, ...Array(K).fill(0n)]]]), pico = 1;
  for (const bloco of blocos) { const nov = new Map([...est].map(([k, c]) => [k, c.slice()]));   // cópia: sem isso, máscara 0 soma no próprio estado
    for (const [mask, c] of est) for (const v of bloco) if (!(mask & masc[v])) { const k2 = mask | masc[v]; let a = nov.get(k2); if (!a) { a = Array(K + 1).fill(0n); nov.set(k2, a); }
      if (K === 0) a[0] += c[0]; else for (let s = 0; s < K; s++) a[s + 1] += c[s]; }
    est = nov; pico = Math.max(pico, est.size); }
  const tot = Array(K + 1).fill(0n); for (const c of est.values()) c.forEach((x, i) => { tot[i] += x; });
  return { tot, estados: est.size, pico };
}
const mascaras = (n, grupos) => { const m = Array(n).fill(0n); grupos.forEach((I, i) => I.forEach(x => { m[x] |= 1n << BigInt(i); })); return m; };
function coberturaGulosa(n, A) {
  const coberta = Array.from({ length: n }, () => new Uint8Array(n)), grupos = [];
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v] && !coberta[u][v]) {
    const I = [u, v];
    for (;;) { let melhor = -1, ganho = -1;
      for (let w = 0; w < n; w++) if (!I.includes(w) && I.every(x => !A[x][w])) { const g = I.filter(x => !coberta[x][w]).length; if (g > ganho) { ganho = g; melhor = w; } }
      if (melhor < 0) break; I.push(melhor); }
    for (const a of I) for (const b of I) if (a !== b) coberta[a][b] = 1;
    grupos.push(I);
  }
  return grupos;
}
const confere = (n, m, A) => { for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!!A[u][v] !== ((m[u] & m[v]) === 0n)) return false; return true; };
const forcaBruta = (n, A) => { let c = 0n; const rec = (cand) => { for (let i = 0; i < cand.length; i++) { c++; rec(cand.slice(i + 1).filter(w => A[cand[i]][w])); } }; rec([...Array(n).keys()]); return c; };
const soma = a => a.reduce((x, y) => x + y, 0n);

console.log('== E. Gêmeos: estados contra classes (t) e tamanho da classe (s) ==');
const t = 8, H = Array.from({ length: t }, () => new Uint8Array(t));
for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) if (rnd() < .5) H[i][j] = H[j][i] = 1;
const cliquesH = forcaBruta(t, H);
console.log(`H: t=${t} vértices, ${cliquesH} cliques não vazios`);
console.log('tipo        s  n   cliques(G)  estados_guloso  estados_canonico  representa');
for (const tipo of ['falsos', 'verdadeiros']) for (const s of [1, 2, 3, 4]) {
  const n = t * s, cls = v => Math.floor(v / s);
  const A = Array.from({ length: n }, (_, u) => Uint8Array.from({ length: n }, (_, v) => +(u !== v && (cls(u) === cls(v) ? tipo === 'verdadeiros' : !!H[cls(u)][cls(v)]))));
  const bruto = forcaBruta(n, A);
  const mg = mascaras(n, coberturaGulosa(n, A)), rg = contador(n, mg, [...Array(n).keys()].map(v => [v]), n);
  // canônica: cobertura de H levantada às classes; classe sem grupo ganha o próprio primo (falsos gêmeos);
  // para gêmeos verdadeiros a classe é clique, então cada vértice só herda os primos da classe.
  const gH = coberturaGulosa(t, H), grupos = gH.map(I => I.flatMap(a => [...Array(s).keys()].map(i => a * s + i)));
  if (tipo === 'falsos') for (let a = 0; a < t; a++) if (!gH.some(I => I.includes(a))) grupos.push([...Array(s).keys()].map(i => a * s + i));
  const mc = mascaras(n, grupos), ok = confere(n, mc, A);
  const rc = ok ? contador(n, mc, [...Array(n).keys()].map(v => [v]), n) : null;
  console.log(`${tipo.padEnd(11)} ${s}  ${String(n).padEnd(3)} ${String(bruto).padEnd(11)} ${String(rg.estados).padEnd(15)} ${ok ? String(rc.estados).padEnd(17) : 'n/a'.padEnd(17)} guloso=${confere(n, mg, A)} canonico=${ok}  bate=${soma(rg.tot) - 1n === bruto && (!rc || soma(rc.tot) - 1n === bruto)}`);
}

console.log('\n== F. Inteiros 1..N com corte em √N ==');
function raiz(N) {
  const r = Math.floor(Math.sqrt(N)), peq = PR.filter(p => p <= r), grandes = PR.filter(p => p > r && p <= N);
  const masc = Array(N).fill(0n), grupoDe = Array(N).fill(-1);
  for (let x = 1; x <= N; x++) { peq.forEach((p, i) => { if (x % p === 0) masc[x - 1] |= 1n << BigInt(i); }); const q = grandes.find(p => x % p === 0); if (q) grupoDe[x - 1] = q; }
  const blocos = []; for (let x = 0; x < N; x++) if (grupoDe[x] < 0) blocos.push([x]);
  for (const q of grandes) blocos.push([...Array(N).keys()].filter(x => grupoDe[x] === q));
  return { ...contador(N, masc, blocos, N <= 400 ? peq.length + grandes.length + 1 : 0), peq: peq.length, grandes: grandes.length };
}
const cheio = { 30: 31231n, 40: 214271n, 50: 2815999n, 60: 16162815n };   // seção D de modelo2-coprimos.js, já corrigida; 30 e 40 conferidos por força bruta
const secaoA = { 100: [3043n, 47086n, 454240n], 200: [12231n, 387439n, 7814301n], 400: [48677n, 3056038n, 121917097n] };
console.log('N     primos<=√N  primos>√N  estados_finais  pico   cliques(todas)                       confere');
for (const N of [30, 40, 50, 60, 100, 200, 400, 1000, 2000]) {
  const t0 = Date.now(), r = raiz(N), tot = (r.tot.length > 1 ? soma(r.tot) : r.tot[0]) - 1n;   // N > 400: só o total
  let conf = '-'; if (cheio[N]) conf = String(tot === cheio[N]); if (secaoA[N]) conf = String([2, 3, 4].every((k, i) => r.tot[k] === secaoA[N][i]));
  console.log(`${String(N).padEnd(5)} ${String(r.peq).padEnd(11)} ${String(r.grandes).padEnd(10)} ${String(r.estados).padEnd(15)} ${String(r.pico).padEnd(6)} ${String(tot).padEnd(36)} ${conf}  (${Date.now() - t0} ms)`);
}
