// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-sem-v-com-vizinhos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Testa a divisão do Guilherme "K_n = 2 cópias de K_{n−1}" usada para PROCURAR o maior clique.
// As três árvores são binárias e dividem pelo vértice v: um galho "sem v", outro "com v".
//   A (contar):            "com v" segue com todos os vértices que sobram → folhas = 2^n subconjuntos.
//   B (só vizinhos):       "com v" segue só com os vizinhos de v → folhas = cliques do grafo.
//   C (vizinhos + corte):  como B, mas corta o galho se tamanho + candidatos ≤ melhor achado.
// Confere: o maior clique (ω) das três bate com a força bruta; folhas de B = cliques contados na força bruta;
// no grafo completo, folhas de B = 2^n. No fim, o mesmo para um K_n de duas cores (maior clique de uma cor).
// Uso: node teste-sem-v-com-vizinhos.js
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };

function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  return adj;
}
const completo = n => [...Array(n).keys()].map(v => ((1 << n) - 1) & ~(1 << v));
const ehClique = (adj, S) => { for (let r = S; r; r &= r - 1) { const v = 31 - Math.clz32(r & -r); if ((adj[v] & S) !== (S & ~(1 << v))) return false; } return true; };

function bruto(n, adj) { // marca cada subconjunto como clique ou não, do menor para o maior
  const ok = new Uint8Array(1 << n); ok[0] = 1; let cliques = 1, omega = 0;
  for (let S = 1; S < 1 << n; S++) {
    const v = 31 - Math.clz32(S & -S), resto = S & (S - 1);
    if (ok[resto] && (adj[v] & resto) === resto) { ok[S] = 1; cliques++; omega = Math.max(omega, pop(S)); }
  }
  return { cliques, omega };
}

function arvoreA(n, adj) {
  let folhas = 0, omega = 0;
  (function rec(i, S) {
    if (i === n) { folhas++; if (ehClique(adj, S)) omega = Math.max(omega, pop(S)); return; }
    rec(i + 1, S); rec(i + 1, S | (1 << i));
  })(0, 0);
  return { folhas, omega };
}

function arvoreBC(n, adj, corta) {
  let folhas = 0, omega = 0;
  (function rec(P, tam) {
    if (corta && tam + pop(P) <= omega) { folhas++; return; }
    if (!P) { folhas++; omega = Math.max(omega, tam); return; }
    const v = 31 - Math.clz32(P & -P), sem = P & ~(1 << v);
    rec(sem & adj[v], tam + 1); // com v: só os vizinhos de v continuam
    rec(sem, tam);              // sem v
  })(n >= 31 ? -1 >>> 0 : (1 << n) - 1, 0);
  return { folhas, omega };
}

let falhou = false;
console.log("grafo            | ω bruto | ω A ω B ω C | cliques(bruto) | folhas A | folhas B | folhas C");
const casos = [["K5 completo", 5, completo(5)], ["K10 completo", 10, completo(10)], ["K16 completo", 16, completo(16)]];
for (const n of [10, 16, 20]) for (const sem of [1, 2, 3]) casos.push([`G(${n},½) #${sem}`, n, aleatorio(n, 0.5, sem * 7919 + n)]);
for (const n of [24, 28]) for (const sem of [1, 2]) casos.push([`G(${n},½) #${sem}`, n, aleatorio(n, 0.5, sem * 7919 + n)]);
for (const [nome, n, adj] of casos) {
  const br = n <= 20 ? bruto(n, adj) : null, A = n <= 20 ? arvoreA(n, adj) : null, B = arvoreBC(n, adj, false), Cc = arvoreBC(n, adj, true);
  const ok = Cc.omega === B.omega && (!br || (br.omega === A.omega && br.omega === B.omega && br.cliques === B.folhas && A.folhas === 2 ** n));
  if (!ok) falhou = true;
  console.log(`${nome.padEnd(16)} | ${String(br ? br.omega : "-").padStart(7)} | ${A ? A.omega : "-"}   ${B.omega}   ${Cc.omega}  | ${String(br ? br.cliques : "-").padStart(14)} | ${String(A ? A.folhas : "-").padStart(8)} | ${String(B.folhas).padStart(8)} | ${String(Cc.folhas).padStart(8)}${ok ? "" : "  FALHOU"}`);
}

console.log("\nK_n de duas cores (azul/vermelho ao acaso): maior clique de uma cor só");
console.log("n  | ω azul ω verm (bruto) | ω azul ω verm (C) | folhas B azul+verm | folhas C azul+verm | 2^n");
for (const n of [10, 14, 18, 20]) {
  const az = aleatorio(n, 0.5, 31 * n + 5), vm = az.map((m, v) => ((1 << n) - 1) & ~(1 << v) & ~m);
  const ba = bruto(n, az), bv = bruto(n, vm);
  const Ba = arvoreBC(n, az, false), Bv = arvoreBC(n, vm, false), Ca = arvoreBC(n, az, true), Cv = arvoreBC(n, vm, true);
  const ok = ba.omega === Ca.omega && bv.omega === Cv.omega && Ba.folhas === ba.cliques && Bv.folhas === bv.cliques;
  if (!ok) falhou = true;
  console.log(`${String(n).padEnd(2)} | ${ba.omega}      ${bv.omega}             | ${Ca.omega}      ${Cv.omega}         | ${String(Ba.folhas + Bv.folhas).padStart(18)} | ${String(Ca.folhas + Cv.folhas).padStart(18)} | ${2 ** n}${ok ? "" : "  FALHOU"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
