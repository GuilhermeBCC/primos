// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.descida-dois-lados
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02), sobre o "jeito 2" da §23: dividir o grafo em dois a partir da falta de uma aresta,
// seguir até achar o primeiro clique; descobrir QUAL aresta escolher para achar o maior clique; e fazer o mesmo no grafo
// contrário (complemento), atacando dos dois lados ao mesmo tempo.
// Descida: S começa com todos os vértices; se há aresta ausente {u,v} em S, ramifica. A busca é em profundidade (o
// primeiro ramo primeiro), então a primeira folha é o "primeiro clique". Regras de escolha:
//   R0  primeira aresta ausente pela ordem dos índices; ramos "tira u", "tira v"            (a da §23)
//   R1  u = vértice com MAIS arestas ausentes em S, v = o vizinho ausente dele com mais ausentes; "tira u" primeiro
//   R2  ramifica no vértice u de R1: "tira u" ou "fica u" (fica u ⇒ tira TODOS os vizinhos ausentes de u de uma vez)
//   R3  R2 + reduções com prova curta (relatório §10): vértice sem ausente fica (P1); vértice com uma só ausente {u,w}
//       ⇒ algum clique máximo de S tem u, então tira w (P2)
//   R4  R3, mas escolhe u com MENOS ausentes (>0) e tenta "fica u" primeiro (vai direto em direção a um clique)
// Lado contrário: no complemento, uma aresta de G é uma "ausente". A mesma descida no complemento acha conjuntos
// independentes de G, e um clique de G usa no máximo um vértice de cada conjunto independente. Partir S em conjuntos
// independentes (coloração gulosa = descida gulosa no complemento) dá o limite de cima ω(S) ≤ número de partes.
// Limites comparados: "emparelhamento" (|S| − ausentes disjuntas, da §23) e "cores" (lado contrário).
// Mede: tamanho do primeiro clique, nós até ele, nós até achar ω, nós até provar (fim da busca).
// Uso: node descida-dois-lados.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const cores = (P, adj) => { let c = 0; while (P) { c++; let Q = P; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; P &= ~b; } } return c; };
function mcq(n, adj) {
  let best = 0, nos = 0;
  const expande = (tam, P) => {
    nos++; if (!P) { if (tam > best) best = tam; return; }
    const ordem = [], cor = []; let U = P, c = 0;
    while (U) { c++; let Q = U; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; U &= ~b; ordem.push(v); cor.push(c); } }
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, P & adj[v]); P &= ~(1 << v); }
  };
  expande(0, (1 << n) - 1);
  return { w: best, nos };
}
const TETO_NOS = 5e6;
function descida(n, adj, regra, limite) {
  let best = 0, nos = 0, primeiro = 0, nosPrimeiro = 0, nosOtimo = 0, estourou = false;
  const ausentes = (S, u) => S & ~adj[u] & ~(1 << u);
  const desce = S0 => {
    if (estourou) return;
    if (++nos > TETO_NOS) { estourou = true; return; }
    let S = S0;
    if (regra >= 3) { // reduções P1/P2 até parar
      let mudou = true;
      while (mudou) { mudou = false; let R = S; while (R) { const b = R & -R, u = 31 - Math.clz32(b); R ^= b; const a = ausentes(S, u); if (a && (a & (a - 1)) === 0) { S &= ~a; R &= ~a; mudou = true; } } }
    }
    const s = pop(S); if (s <= best) return;
    // escolhe u
    let u = -1, mu = regra === 4 ? 99 : -1, emp = 0, R = S;
    if (limite === "emparelhamento") { let M = S; while (M) { const b = M & -M, x = 31 - Math.clz32(b); M ^= b; const f = M & ~adj[x]; if (f) { M &= ~(f & -f); emp++; } } }
    R = S;
    while (R) { const b = R & -R, x = 31 - Math.clz32(b); R ^= b; const m = pop(ausentes(S, x)); if (m === 0) continue;
      if (regra === 0) { if (u < 0) u = x; }
      else if (regra === 4 ? m < mu : m > mu) { mu = m; u = x; } }
    if (u < 0) { // S é clique
      if (!primeiro) { primeiro = s; nosPrimeiro = nos; }
      best = s; nosOtimo = nos; return;
    }
    const lim = limite === "cores" ? cores(S, adj) : s - emp;
    if (lim <= best) return;
    const au = ausentes(S, u);
    if (regra <= 1) {
      let v;
      if (regra === 0) v = 31 - Math.clz32(au & -au);
      else { let mv = -1, A = au; while (A) { const b = A & -A, x = 31 - Math.clz32(b); A ^= b; const m = pop(ausentes(S, x)); if (m > mv) { mv = m; v = x; } } }
      desce(S & ~(1 << u)); desce(S & ~(1 << v));
    } else if (regra === 4) { desce(S & ~au); desce(S & ~(1 << u)); }
    else { desce(S & ~(1 << u)); desce(S & ~au); }
  };
  desce((1 << n) - 1);
  return { w: estourou ? null : best, nos, primeiro, nosPrimeiro, nosOtimo };
}
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
const mm = n => { const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i] |= 1 << j; return adj; };
const plantado = (n, p, k, semente) => { const adj = aleatorio(n, p, semente); for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (i !== j) adj[i * 2] |= 1 << (j * 2); return adj; };
const VARIANTES = [];
for (const r of [0, 1, 2, 3, 4]) VARIANTES.push([`R${r} + emparelh.`, r, "emparelhamento"]);
for (const r of [3, 4]) VARIANTES.push([`R${r} + cores`, r, "cores"]);
let falhou = false;
// 1) correção e "o primeiro clique já é o maior?" em grafos pequenos
console.log("600 grafos de 12, 16 e 20 vértices (densidades 0.3, 0.5, 0.7, 0.9):");
console.log("variante          | resposta = ramificação | primeiro clique = ω | média de nós até provar");
const peq = []; for (const n of [12, 16, 20]) for (let s = 0; s < 200; s++) peq.push([n, aleatorio(n, [0.3, 0.5, 0.7, 0.9][s % 4], s * 7919 + n)]);
const ws = peq.map(([n, adj]) => mcq(n, adj).w);
for (const [nome, r, l] of VARIANTES) {
  let ok = true, prim = 0, soma = 0;
  peq.forEach(([n, adj], i) => { const d = descida(n, adj, r, l); if (d.w !== ws[i]) ok = false; if (d.primeiro === ws[i]) prim++; soma += d.nos; });
  if (!ok) falhou = true;
  console.log(`${nome.padEnd(17)} | ${(ok ? "sim" : "NÃO").padStart(22)} | ${(prim + " de " + peq.length).padStart(19)} | ${(soma / peq.length).toFixed(1).padStart(23)}`);
}
// 2) grafos de 30 vértices
const casos = [];
for (const p of [0.5, 0.7, 0.9, 0.95]) casos.push([`G(30, ${p})`, aleatorio(30, p, 12345 + 30)]);
casos.push(["G(30,0.5)+K12", plantado(30, 0.5, 12, 777)], ["Moon–Moser 30", mm(30)]);
console.log(`\ngrafos de 30 vértices; cada célula = primeiro clique / nós até ele / nós até achar ω / nós até provar (teto ${TETO_NOS} nós)`);
console.log("grafo          | ω  | nós ramif. | " + VARIANTES.map(([nome]) => nome.padEnd(30)).join(" | "));
for (const [nome, adj] of casos) {
  const r = mcq(30, adj), cel = [];
  for (const [, rg, l] of VARIANTES) { const d = descida(30, adj, rg, l); if (d.w !== null && d.w !== r.w) { falhou = true; cel.push("RESPOSTA DIFERENTE"); continue; } cel.push(`${d.primeiro}/${d.nosPrimeiro}/${d.nosOtimo}/${d.w === null ? ">" + TETO_NOS : d.nos}`); }
  console.log(`${nome.padEnd(14)} | ${String(r.w).padStart(2)} | ${String(r.nos).padStart(10)} | ${cel.map(x => x.padEnd(30)).join(" | ")}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
