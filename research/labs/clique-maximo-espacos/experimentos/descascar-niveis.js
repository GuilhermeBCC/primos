// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.descascar-niveis
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Continuação de contagem-inferior.js, pedida pelo Guilherme (2026-11-02): de qual nível cada grafo precisa?
// Descascar no nível J, para provar "não existe K_m" (m = ω+1):
//   para i < J: um i-clique S fica vivo só se está em >= m - i (i+1)-cliques vivos;
//   para i = J: S fica vivo só se há >= m - J vértices w com S ∪ {w} tendo todos os J-subconjuntos vivos.
//   Repete até parar. Tudo morto = prova. Nível J = ω sempre prova (só sobraria um K_{ω+1}), então J <= ω.
// Mede o menor J que prova, quantos cliques o nível guardou (trabalho) e ms, contra a ramificação com cores.
// Conferência: em m = ω nunca mata tudo (para com erro).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const LIMITE = 2e6;
// cliques por tamanho até J; null se passar do LIMITE
function cliquesAte(A, J) { const n = A.length, niveis = [null, [...Array(n).keys()].map(v => [v])]; let tot = n;
  for (let i = 2; i <= J; i++) { const prox = []; for (const S of niveis[i - 1]) for (let w = S[S.length - 1] + 1; w < n; w++) { let ok = true; for (const u of S) if (!A[u][w]) { ok = false; break; } if (ok) prox.push([...S, w]); } tot += prox.length; if (tot > LIMITE) return null; niveis.push(prox); }
  return { niveis, tot }; }
function descascar(A, m, J, C) { const n = A.length, vivo = [null]; for (let i = 1; i <= J; i++) vivo.push(new Set(C.niveis[i].map(S => S.join(","))));
  const chave = arr => arr.slice().sort((a, b) => a - b).join(",");
  let mudou = true; while (mudou) { mudou = false;
    for (let i = J; i >= 1; i--) { for (const k of [...vivo[i]]) { const S = k.split(",").map(Number); let s = 0;
        for (let w = 0; w < n && s < m - i; w++) { if (S.includes(w)) continue; let adj = true; for (const u of S) if (!A[u][w]) { adj = false; break; } if (!adj) continue;
          if (i < J) { if (vivo[i + 1].has(chave([...S, w]))) s++; }
          else { let todos = true; for (let x = 0; x < S.length && todos; x++) if (!vivo[J].has(chave([...S.filter((_, y) => y !== x), w]))) todos = false; if (todos) s++; } }
        if (s < m - i) { vivo[i].delete(k); mudou = true; } } } }
  return vivo[1].size; }
function omega(A) { const n = A.length, t0 = performance.now(); let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, [...Array(n).keys()]); return [best, performance.now() - t0]; }
function menorNivel(A) { const [w, msR] = omega(A), m = w + 1;
  for (let J = 1; J <= w; J++) { const C = cliquesAte(A, J); if (!C) return { w, J: null, msR, cap: J };
    const t0 = performance.now(); const sobra = descascar(A, m, J, C); const ms = performance.now() - t0;
    if (sobra === 0) { if (descascar(A, w, J, C) === 0) throw new Error("matou um K_ω que existe"); return { w, J, tot: C.tot, ms, msR }; } }
  throw new Error("nível ω não provou"); }
const r = rng(113);
function grafo(n, q, pl = 0) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
  const vs = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, pl); for (const a of vs) for (const b of vs) if (a !== b) A[a][b] = 1; return A; }
const moonMoser = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i !== j && Math.floor(i / 3) !== Math.floor(j / 3) ? 1 : 0));
function paley(p) { const qr = new Set(); for (let x = 1; x < p; x++) qr.add(x * x % p); return Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => i !== j && qr.has(((i - j) % p + p) % p) ? 1 : 0)); }
// (1) distribuição em grafos pequenos
const dist = {}; let totP = 0;
for (let t = 0; t < 600; t++) { const n = 8 + t % 5, A = grafo(n, [0.3, 0.5, 0.7, 0.85][t % 4]); const R = menorNivel(A); totP++; const ch = `J=${R.J} de ω=${R.w}`; dist[ch] = (dist[ch] || 0) + 1; }
console.log(`DISTRIBUICAO | 600 grafos de 8 a 12 vertices | menor nivel J que prova "nao existe K_(ω+1)" | ${Object.entries(dist).sort().map(([k, v]) => k + ": " + v).join(" | ")}`);
// (2) grafos maiores e famílias
console.log("CASO | grafo | ω | menor nível J | cliques guardados até J | ms descascar no nível J | ms ramificação (prova inteira)");
for (const [nome, A] of [["G(30,0.5)", grafo(30, 0.5)], ["G(30,0.7)", grafo(30, 0.7)], ["G(30,0.9)", grafo(30, 0.9)], ["G(40,0.7)", grafo(40, 0.7)], ["G(60,0.5)", grafo(60, 0.5)], ["G(60,0.7)", grafo(60, 0.7)], ["G(60,0.9)", grafo(60, 0.9)], ["G(60,0.5)+K15", grafo(60, 0.5, 15)], ["Paley 13", paley(13)], ["Paley 29", paley(29)], ["Paley 37", paley(37)], ["Moon-Moser 15", moonMoser(15)], ["Moon-Moser 24", moonMoser(24)]]) {
  const R = menorNivel(A);
  console.log(`CASO | ${nome} | ${R.w} | ${R.J ?? "> " + (R.cap - 1) + " (passou de " + LIMITE + " cliques)"} | ${R.tot ?? "-"} | ${R.ms === undefined ? "-" : R.ms.toFixed(1)} | ${R.msR.toFixed(1)}`); }
