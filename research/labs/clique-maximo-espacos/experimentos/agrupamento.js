// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.agrupamento
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Ideia do Guilherme (2026-11-04), "agrupamento": o primeiro clique que encontra, cresce o máximo possível; quando não
// dá mais, troca o clique por UM vértice que guarda o tamanho do clique. Repete até não sobrar vértice solto.
// Implementação (escolhas do agente, declaradas):
//   AGRUPAR: pega o menor vértice solto, junta sempre o vértice solto ligado a todos do grupo que tem mais vizinhos
//            soltos dentro dos candidatos; para quando ninguém mais entra. O grupo vira um supervértice de peso |grupo|.
//   Grafo dos grupos: dois grupos se ligam se existe pelo menos uma aresta entre eles. Montar isso lê TODOS os pares
//            de vértices (regra "toda aresta conta", regras-de-exclusao.md): cada par conta presente ou ausente.
//   PISO  = maior grupo (é um clique de verdade).
//   TETO1 = clique de maior peso no grafo dos grupos (dedução: os grupos que um clique K toca se ligam dois a dois,
//           e a soma dos pesos é >= |K|).
//   TETO2 = igual, mas cada grupo escolhido só conta os membros que têm vizinho em todos os outros grupos escolhidos
//           (dedução: os membros de K passam nesse filtro; continua >= |K|).
//   Se PISO = TETO, o agrupamento CERTIFICA ω sem busca no grafo original.
// Passos: 1 por operação de máscara (E, OU, contagem), 1 por leitura de par de vértices.
// Uso: node agrupamento.js todos N | node agrupamento.js amostra N Q | node agrupamento.js denso N Q | node agrupamento.js exemplo N AUSENTES
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
let n = 0, passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function omegaBK(adj) { // BK com pivô e corte simples; também conta passos, para comparação
  let best = 0;
  (function rec(R, P, X) {
    passos++; if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (pc(R) + pc(P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { passos++; rec(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  return best;
}
function agrupar(adj) {
  const G = []; let soltos = (1 << n) - 1;
  while (soltos) {
    const v = 31 - Math.clz32(soltos & -soltos); let grupo = 1 << v, cand = soltos & adj[v]; soltos &= ~(1 << v); passos += 2;
    while (cand) { // cresce o máximo possível
      let melhor = -1, mg = -1; for (const u of bits(cand)) { passos++; const g = pc(cand & adj[u]); if (g > mg) { mg = g; melhor = u; } }
      grupo |= 1 << melhor; soltos &= ~(1 << melhor); cand &= adj[melhor]; passos += 3;
    }
    G.push(grupo);
  }
  const k = G.length, qadj = new Array(k).fill(0);
  passos += n * (n - 1) / 2; // ler todos os pares, presentes e ausentes
  for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) { let liga = false; for (const v of bits(G[i])) if (adj[v] & G[j]) { liga = true; break; } if (liga) { qadj[i] |= 1 << j; qadj[j] |= 1 << i; } }
  return { G, qadj };
}
function teto1({ G, qadj }) { // clique de maior peso no grafo dos grupos
  const w = G.map(pc); let best = 0;
  (function rec(soma, P) { passos++; if (soma > best) best = soma; let resto = 0; for (const i of bits(P)) resto += w[i]; if (soma + resto <= best) return;
    for (const i of bits(P)) { passos++; rec(soma + w[i], P & qadj[i] & ~((2 << i) - 1)); } })(0, (1 << G.length) - 1);
  return best;
}
function teto2({ G, qadj }, adj) { // cada grupo conta só membros com vizinho em todos os outros grupos escolhidos
  let best = 0; const k = G.length;
  const viz = (s, T) => (adj[s] & T) !== 0;
  (function rec(esc, el, P) { // esc: grupos escolhidos; el[i]: membros elegíveis do grupo i
    passos++;
    let soma = 0; for (const i of esc) soma += pc(el[i]); if (soma > best) best = soma;
    let resto = 0; for (const i of bits(P)) resto += pc(el[i]); if (soma + resto <= best) return;
    for (const i of bits(P)) {
      passos++; const el2 = el.slice();
      for (const j of [...esc, ...bits(P & qadj[i] & ~((2 << i) - 1))]) { let e = 0; for (const s of bits(el2[j])) if (viz(s, el[i])) e |= 1 << s; el2[j] = e; passos++; }
      let ei = 0; for (const s of bits(el[i])) if (esc.every(j => viz(s, el2[j]))) ei |= 1 << s; el2[i] = ei; passos++;
      rec([...esc, i], el2, P & qadj[i] & ~((2 << i) - 1));
    }
  })([], G.slice(), (1 << k) - 1);
  return best;
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = bit => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const ausDe = adj => { const o = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (!(adj[a] >> b & 1)) o.push(`${a + 1}-${b + 1}`); return o.join(','); };
const t0 = Date.now();
const S = { tot: 0, piso: 0, t1: 0, t2: 0, cert: 0, pMax: { agr: 0, bk: 0 }, pSoma: { agr: 0, bk: 0 }, ex: {}, errT2: 0 };
function medir(adj) {
  passos = 0; const om = omegaBK(adj), pbk = passos;
  passos = 0; const q = agrupar(adj), piso = Math.max(...q.G.map(pc)), t1 = teto1(q), t2 = teto2(q, adj), pagr = passos;
  if (piso > om || t1 < om || t2 < om || t2 > t1) throw new Error(`cota violada: piso ${piso} t1 ${t1} t2 ${t2} ω ${om} [${ausDe(adj)}]`);
  S.tot++; if (piso === om) S.piso++; if (t1 === om) S.t1++; if (t2 === om) S.t2++; if (piso === t2) S.cert++;
  S.errT2 = Math.max(S.errT2, t2 - om);
  for (const [k, v] of [['agr', pagr], ['bk', pbk]]) { S.pMax[k] = Math.max(S.pMax[k], v); S.pSoma[k] += v; }
  const marca = (nome, cond) => { if (cond && !S.ex[nome]) S.ex[nome] = `ω=${om} grupos=[${q.G.map(g => bits(g).map(x => x + 1).join('')).join(' ')}] piso=${piso} teto1=${t1} teto2=${t2} ausentes=[${ausDe(adj)}]`; };
  marca('piso abaixo de ω', piso < om); marca('teto1 acima de ω', t1 > om); marca('teto2 acima de ω', t2 > om);
}
function relatar(cab) {
  const p = x => `${(100 * x / S.tot).toFixed(2)}%`;
  console.log(`${cab} | grafos=${S.tot} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`  piso = ω: ${p(S.piso)} | teto1 = ω: ${p(S.t1)} | teto2 = ω: ${p(S.t2)} (maior excesso ${S.errT2}) | certificado (piso = teto2): ${p(S.cert)}`);
  console.log(`  passos medio/MAXIMO: agrupamento+tetos ${(S.pSoma.agr / S.tot).toFixed(0)}/${S.pMax.agr} | BK ${(S.pSoma.bk / S.tot).toFixed(0)}/${S.pMax.bk}`);
  for (const [k, v] of Object.entries(S.ex)) console.log(`  primeiro exemplo de "${k}": ${v}`);
}
if (modo === 'todos') { n = +a1; const E = n * (n - 1) / 2; for (let g = 0; g < 2 ** E; g++) medir(adjDe(e => g >> e & 1)); relatar(`TODOS | n=${n}`); }
else if (modo === 'amostra') { n = +a1; const Q = +a2, r = rng(6060 + n); for (let i = 0; i < Q; i++) { const q = 0.05 + 0.93 * r(); medir(adjDe(() => r() < q)); } relatar(`AMOSTRA | n=${n}`); }
else if (modo === 'denso') { n = +a1; const Q = +a2, r = rng(6161 + n); for (let i = 0; i < Q; i++) { const q = 0.75 + 0.2 * r(); medir(adjDe(() => r() < q)); } relatar(`DENSO | n=${n}`); }
else if (modo === 'exemplo') { // exemplo N AUSENTES: mostra os grupos passo a passo
  n = +a1; const aus = a2.split(',').map(s => s.split('-').map(t => +t - 1)); const adj = new Array(n).fill((1 << n) - 1).map((x, i) => x & ~(1 << i));
  for (const [x, y] of aus) { adj[x] &= ~(1 << y); adj[y] &= ~(1 << x); }
  const q = agrupar(adj);
  console.log(`EXEMPLO n=${n} ausentes=[${a2}] | ω=${omegaBK(adj)}`);
  q.G.forEach((g, i) => console.log(`  grupo ${i + 1}: {${bits(g).map(x => x + 1).join(',')}} peso ${pc(g)} | liga com grupos: ${bits(q.qadj[i]).map(j => j + 1).join(',') || 'nenhum'}`));
  console.log(`  piso=${Math.max(...q.G.map(pc))} teto1=${teto1(q)} teto2=${teto2(q, adj)}`);
}
