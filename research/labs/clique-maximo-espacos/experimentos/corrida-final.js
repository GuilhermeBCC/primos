// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.corrida-final
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-27
// Pedido do Guilherme (2026-11-09, claims-certas §37): corrida final. Dois worker_threads na mesma matriz: a busca
// comum (omegaContado, ordem dos rótulos) e a escada com alvo (§33) + núcleo (§36, NUCLEO=1: depois do nível 1,
// k+1 vivos que formam clique dão ω = k+1 (§35); senão a busca comum roda só nos vivos). Sem CEDO. O primeiro que
// prova vence e encerra o outro; LIMITE ms por grafo. Grafos: as famílias das §29, §33, §34.
// Base copiada de escada-alvo.js.
// Acréscimo (2026-11-22, §74): TENTA_R=lim tenta temCliqueLim ao fim de cada rodada da descida e para se achar K_m.
// Acréscimo (2026-11-22, §73): PERFIL_T=1 imprime testes, mortes e trabalho por passo, rodada e folga.
// Acréscimo (2026-11-18, §69): TRABALHO=1 imprime degraus e nós do teto por passo da descida e no total da thread.
// Acréscimo (2026-11-18, §67): MATA=lim (MATA_F=f) mata no descascar o v de folga ≤ f cuja vizinhança a busca limitada prova sem K_{m-1}.
// Acréscimo (2026-11-17, §66): EXATO=lim procura K_{m-1} em N(v) (limite de nós) nos vértices de folga 0 e 1 da rodada 1: o teto perfeito mataria quem não tem.
// Acréscimo (2026-11-17, §65): PODA=c parte W pelo complemento sem as arestas com menos de c não-vizinhos comuns; Σ teto das partes é teto (vale p/ qualquer partição).
// Acréscimo (2026-11-17, §65): CACHE_P=1 guarda o teto de cada pedaço do complemento em tPartido3 (pedaços repetem entre vértices).
// Acréscimo (2026-11-14, §63): ADAPTA_UMA=1 decide o ADAPTA no primeiro passo da descida e usa a decisão nos seguintes.
// Acréscimo (2026-11-14, §62): PERFIL_D=1 imprime, por passo da descida, ms em viz e no teto, rodadas e folgas da rodada 1.
// Acréscimo (2026-11-13, §61): TENTA=passou busca K_m só entre os vértices que já passaram no teste da rodada 1 (todo K_m passa).
// Acréscimo (2026-11-13, §60): TENTA=1 tenta temCliqueLim (TENTA_LIM nós) durante o descascar da descida e para ao achar K_m.
// Acréscimo (2026-11-13, §59): a descida imprime, por passo, ms do descascar, vivos e custo da busca nos vivos.
// Acréscimo (2026-11-12, §58): LARGURA=Q faz o teto do topo com escadaLargura (Q ordens, r subindo junto).
// Acréscimo (2026-11-12, §58): DEGRAUS=rmax ORDENS_TESTE=q imprime teto e ms por degrau em q ordens e sai.
// Acréscimo (2026-11-12, §57): TETO_UNICO=1 (com DESCE_JUNTO) calcula guloso e teto do topo numa thread "teto" e só
// então lança a escada e a descida com esses valores.
// Acréscimo (2026-11-11, §56): DESCE_JUNTO=1 põe na corrida uma terceira thread, a escada que desce do teto (§45),
// ao lado da busca comum e da escada de ESCADA.
// Acréscimo (2026-11-11, §54): ADAPTA=B: no descascar, depois de B testes da rodada 1, se as ordens extras baixaram o
// teto em média menos de 1, desliga as extras até o fim daquele descascar.
// Acréscimo (2026-11-11, §54): com ORDENS>1, SINAL imprime "folga em 1 ordem/folga no mínimo das ordens".
// Acréscimo (2026-11-11, §53): o híbrido imprime ms até o teto, do primeiro descascar e total; SO_ESC=1 roda só a
// escada (sem a thread da busca comum dividindo a máquina).
// Acréscimo (2026-11-11, §52): ORDENS_DESCE=r usa r ordens só na descida do híbrido (o topo e o primeiro descascar
// seguem com ORDENS).
// Acréscimo (2026-11-11, §51): ORDENS=r faz o teto do topo e o do descascar como mínimo em r ordens (tetoOrd).
// Acréscimo (2026-11-11, §50): REORDENA=g põe primeiro os vértices de folga ≥ g (mesmo grafo, outros rótulos).
// Acréscimo (2026-11-10, §49): FOLGA_H=g só deixa o CEDO desistir se a menor folga teto(N(v)) − (m−1) dos testes
// já feitos for ≥ g (com g = 0 é o CEDO de antes). SINAL=B imprime a folga do teto nos B primeiros testes do nível 1 e sai.
// Acréscimo (2026-11-10, §48): CEDO_H=B faz o primeiro descascar do híbrido desistir após B testes sem morte e
// descer o grafo inteiro até k+1 (os descascar da descida rodam sem desistir).
// Acréscimo (2026-11-10, §47): ESCADA=hibrido faz o nível 1 com m = k+1; com vivos, desce dentro deles (§45).
// Acréscimo (2026-11-10, §46): ESCADA=desce troca o nível 1 + núcleo do worker da escada pela escada que desce
// do teto (§45), com temClique copiado de perfil-escada-junta.js.
// Acréscimo (2026-11-10, §44): "P:t:m:p:s" = junção de t cópias de plantado(m,p,s,rng(31)) sem 20 arestas.
// Acréscimo (2026-11-10, §42): GULOSO=busca troca o guloso do worker da escada por cliqueBusca (§41, copiado de
// perfil-escada-junta.js).
// Acréscimo (2026-11-09, §39): argumento "J:t:m:p,..." monta junções de t cópias de G(m,p) (rng(31)) sem 20 arestas.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function omega(A, V0) { let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, V0); return best; }
function dsatur(A, V) { const cor = new Map(); let k = 0; for (let p = 0; p < V.length; p++) { let v = -1, bs = -1, bg = -1; for (const u of V) if (!cor.has(u)) { const s = new Set(); let g = 0; for (const w of V) if (A[u][w]) { g++; if (cor.has(w)) s.add(cor.get(w)); } if (s.size > bs || (s.size === bs && g > bg)) { bs = s.size; bg = g; v = u; } }
  const s = new Set(); for (const w of V) if (A[v][w] && cor.has(w)) s.add(cor.get(w)); let c = 0; while (s.has(c)) c++; cor.set(v, c); k = Math.max(k, c + 1); }
  const cl = Array.from({ length: k }, () => []); for (const [v, c] of cor) cl[c].push(v); return cl; }
const MAXP = 16;
// buracos ímpares induzidos de tamanho 5 e 7 dentro de V (caminhos induzidos que fecham)
function buracos(A, V, tamanhos = [5, 7], limite = 20000) { const emV = new Set(V), achados = [], vistos = new Set();
  for (const L of tamanhos) { for (const a of V) { const cam = [a];
      (function ext() { if (achados.length >= limite) return; const u = cam[cam.length - 1];
        if (cam.length === L) { if (A[u][a]) { const k = [...cam].sort((x, y) => x - y).join(","); if (!vistos.has(k)) { vistos.add(k); achados.push([...cam]); } } return; }
        for (const w of V) { if (w <= a || cam.includes(w) || !A[u][w]) continue; let ok = true; for (let i = 0; i < cam.length - 1; i++) if (A[cam[i]][w] && !(i === 0 && cam.length === L - 1)) { ok = false; break; } if (!ok) continue; cam.push(w); ext(); cam.pop(); } })(); } }
  return achados; }
function pecasBuracos(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const H = buracos(A, V), toca = new Map();
  for (const h of H) for (const v of h) toca.set(v, (toca.get(v) || 0) + 1);
  H.sort((x, y) => x.reduce((s, v) => s + toca.get(v), 0) - y.reduce((s, v) => s + toca.get(v), 0));
  const usado = new Set(), P = []; for (const h of H) if (h.every(v => !usado.has(v))) { h.forEach(v => usado.add(v)); P.push({ v: h, w: 2 }); }
  const resto = V.filter(v => !usado.has(v)); for (const c of (resto.length ? dsatur(A, resto) : [])) P.push({ v: c, w: 1 });
  return juntar(A, P); }
function pecas(A, V) { if (!V.length) return { teto: 0, pecas: [] }; return juntar(A, dsatur(A, V).map(c => ({ v: c, w: 1 }))); }
function juntar(A, P) {
  let mudou = true; while (mudou) { mudou = false;
    for (let a = 0; a < P.length && !mudou; a++) for (let b = a + 1; b < P.length && !mudou; b++) {
      const ab = [...P[a].v, ...P[b].v]; if (ab.length <= MAXP) { const w = omega(A, ab); if (w < P[a].w + P[b].w) { P[a] = { v: ab, w }; P.splice(b, 1); mudou = true; break; } }
      for (let c = b + 1; c < P.length; c++) { const abc = [...ab, ...P[c].v]; if (abc.length > MAXP) continue; const w = omega(A, abc); if (w < P[a].w + P[b].w + P[c].w) { P[a] = { v: abc, w }; P.splice(c, 1); P.splice(b, 1); mudou = true; break; } } } }
  return { teto: P.reduce((s, p) => s + p.w, 0), pecas: P }; }
// nível 1 com um teto qualquer na vizinhança
function sobra1(A, m, teto) { const n = A.length; const vivo = new Set([...Array(n).keys()]); let mudou = true;
  while (mudou) { mudou = false; for (const v of [...vivo]) { const W = [...vivo].filter(u => A[v][u]); if (W.length < m - 1 || teto(A, W) < m - 1) { vivo.delete(v); mudou = true; } } } return vivo.size; }
const tCores = (A, W) => dsatur(A, W).length, tPecas = (A, W) => pecas(A, W).teto, tBuracos = (A, W) => pecasBuracos(A, W).teto;
function juncao(base, t) { const b = base.length, n = b * t; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : Math.floor(i / b) !== Math.floor(j / b) ? 1 : base[i % b][j % b])); }
const C5 = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => +(Math.abs(i - j) === 1 || Math.abs(i - j) === 4)));
function grotzsch() { const A = Array.from({ length: 11 }, () => Array(11).fill(0)), e = (a, b) => { A[a][b] = A[b][a] = 1; }; for (let i = 0; i < 5; i++) { e(i, (i + 1) % 5); e(5 + i, (i + 1) % 5); e(5 + i, (i + 4) % 5); e(5 + i, 10); } return A; }
function perturba(A, tirar, base, r) { const B = A.map(l => [...l]), cruz = []; for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) if (B[i][j] && Math.floor(i / base) !== Math.floor(j / base)) cruz.push([i, j]);
  for (let k = 0; k < tirar; k++) { const [i, j] = cruz.splice(Math.floor(r() * cruz.length), 1)[0]; B[i][j] = B[j][i] = 0; } return B; }
function sorteado(n, q, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1; return A; }
const tMin = (A, W) => Math.min(tPecas(A, W), tBuracos(A, W));
function blowup(base, s) { const b = base.length, n = b * s; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : Math.floor(i / s) === Math.floor(j / s) ? 1 : base[Math.floor(i / s)][Math.floor(j / s)])); }
const ciclo = k => Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => +(Math.abs(i - j) === 1 || Math.abs(i - j) === k - 1)));
const comp = A => A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x));
function juntaVarios(...Gs) { const n = Gs.reduce((s, g) => s + g.length, 0), A = Array.from({ length: n }, () => Array(n).fill(1)); let o = 0; for (const g of Gs) { for (let i = 0; i < g.length; i++) for (let j = 0; j < g.length; j++) A[o + i][o + j] = g[i][j]; o += g.length; } for (let i = 0; i < n; i++) A[i][i] = 0; return A; }
function pecasAnti(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x));
  const H = [...buracos(A, V).map(h => ({ v: h, w: 2 })), ...buracos(C, V, [7, 9]).map(h => ({ v: h, w: (h.length - 1) / 2 }))];
  for (const h of H) if (omega(A, h.v) !== h.w) throw new Error("peça com ω errado");
  const toca = new Map(); for (const h of H) for (const v of h.v) toca.set(v, (toca.get(v) || 0) + 1);
  H.sort((x, y) => (x.v.length - x.w) / x.v.length > (y.v.length - y.w) / y.v.length ? -1 : 1);
  const usado = new Set(), P = []; for (const h of H) if (h.v.every(v => !usado.has(v))) { h.v.forEach(v => usado.add(v)); P.push(h); }
  const resto = V.filter(v => !usado.has(v)); for (const c of (resto.length ? dsatur(A, resto) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tTres = (A, W) => Math.min(tMin(A, W), pecasAnti(A, W).teto);
const r = rng(191);
const NOS_MAX = 200000;
const custo = { nos: 0, estourou: 0, chamadas: 0 };
// buracos ímpares induzidos de qualquer tamanho 5..MAXP dentro de V; a = menor vértice do ciclo
function buracosQualquer(A, V) { const achados = [], vistos = new Set(); let nos = 0, estourou = false; custo.chamadas++;
  for (const a of V) { const cam = [a], em = new Set([a]);
    (function ext() { if (nos >= NOS_MAX) { estourou = true; return; } nos++; const u = cam[cam.length - 1];
      for (const w of V) { if (w <= a || em.has(w) || !A[u][w]) continue;
        let ok = true; for (let i = 1; i < cam.length - 1; i++) if (A[cam[i]][w]) { ok = false; break; } if (!ok) continue;
        if (cam.length >= 2 && A[a][w]) { const L = cam.length + 1; if (L >= 5 && L % 2 === 1) { const h = [...cam, w], k = [...h].sort((x, y) => x - y).join(","); if (!vistos.has(k)) { vistos.add(k); achados.push(h); } } continue; }
        if (cam.length + 1 >= MAXP) continue; cam.push(w); em.add(w); ext(); cam.pop(); em.delete(w); if (estourou) return; } })();
    if (estourou) break; }
  custo.nos += nos; if (estourou) custo.estourou++; return achados; }
function pecasQualquer(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = comp(A);
  const H = [...buracosQualquer(A, V).map(h => ({ v: h, w: 2 })), ...buracosQualquer(C, V).map(h => ({ v: h, w: (h.length - 1) / 2 }))];
  for (const h of H) if (omega(A, h.v) !== h.w) throw new Error("peça com ω errado");
  H.sort((x, y) => (x.v.length - x.w) / x.v.length > (y.v.length - y.w) / y.v.length ? -1 : 1);
  const usado = new Set(), P = []; for (const h of H) if (h.v.every(v => !usado.has(v))) { h.v.forEach(v => usado.add(v)); P.push(h); }
  const resto = V.filter(v => !usado.has(v)); for (const c of (resto.length ? dsatur(A, resto) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tQuatro = (A, W) => Math.min(tTres(A, W), pecasQualquer(A, W).teto);
const rep = (g, t) => juntaVarios(...Array(t).fill(g));
const zera = () => { custo.nos = 0; custo.estourou = 0; custo.chamadas = 0; };
// Pedido do Guilherme (2026-11-03, claims-certas §12): em vez de listar TODOS os buracos, achar UM, tirar seus vértices
// e repetir. Primeiro antiburacos (buraco no complemento), depois buracos no grafo, depois cores no resto, e por fim
// o mesmo juntar() guloso. Pergunta: o teto piora em relação a listar todos, e quanto o custo cai?
const custoUm = { nos: 0, estourou: 0 };
function buracoUm(A, V) { let nos = 0, achado = null;
  for (const a of V) { const cam = [a], em = new Set([a]);
    (function ext() { if (nos >= NOS_MAX) return; nos++; const u = cam[cam.length - 1];
      for (const w of V) { if (achado || nos >= NOS_MAX) return; if (w <= a || em.has(w) || !A[u][w]) continue;
        let ok = true; for (let i = 1; i < cam.length - 1; i++) if (A[cam[i]][w]) { ok = false; break; } if (!ok) continue;
        if (cam.length >= 2 && A[a][w]) { const L = cam.length + 1; if (L >= 5 && L % 2 === 1) { achado = [...cam, w]; return; } continue; }
        if (cam.length + 1 >= MAXP) continue; cam.push(w); em.add(w); ext(); cam.pop(); em.delete(w); } })();
    if (achado || nos >= NOS_MAX) break; }
  custoUm.nos += nos; if (!achado && nos >= NOS_MAX) custoUm.estourou++; return achado; }
function pecasUm(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = comp(A), P = []; let livres = [...V];
  for (const [G, peso] of [[C, L => (L - 1) / 2], [A, () => 2]]) { let h;
    while ((h = buracoUm(G, livres))) { const p = { v: h, w: peso(h.length) }; if (omega(A, h) !== p.w) throw new Error("peça com ω errado"); P.push(p); const s = new Set(h); livres = livres.filter(v => !s.has(v)); } }
  for (const c of (livres.length ? dsatur(A, livres) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tUm = (A, W) => Math.min(tTres(A, W), pecasUm(A, W).teto);
// Pedido do Guilherme (2026-11-03, claims-certas §13): pegar uma peça só quando ela sai mais barata que as cores.
// Regra exata: aceita o buraco h se w(h) + cores(resto sem h) < cores(resto). Cada aceite baixa a conta estritamente,
// e juntar() só baixa, então o teto final nunca passa das cores do DSATUR em V. Busca os candidatos um a um (antiburacos
// primeiro, depois buracos) e testa no máximo TESTES por rodada.
const TESTES = 60, custoB = { nos: 0, testes: 0 };
function varreBuracos(A, V, fn) { let nos = 0, parar = false;
  for (const a of V) { const cam = [a], em = new Set([a]);
    (function ext() { if (nos >= NOS_MAX) return; nos++; const u = cam[cam.length - 1];
      for (const w of V) { if (parar || nos >= NOS_MAX) return; if (w <= a || em.has(w) || !A[u][w]) continue;
        let ok = true; for (let i = 1; i < cam.length - 1; i++) if (A[cam[i]][w]) { ok = false; break; } if (!ok) continue;
        if (cam.length >= 2 && A[a][w]) { const L = cam.length + 1; if (L >= 5 && L % 2 === 1 && fn([...cam, w])) { parar = true; return; } continue; }
        if (cam.length + 1 >= MAXP) continue; cam.push(w); em.add(w); ext(); cam.pop(); em.delete(w); } })();
    if (parar || nos >= NOS_MAX) break; }
  custoB.nos += nos; }
function pecasBarato(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = comp(A), P = []; let livres = [...V], base = dsatur(A, livres).length;
  for (;;) { let pego = null;
    for (const [G, peso] of [[C, L => (L - 1) / 2], [A, () => 2]]) { if (pego) break; let t = 0;
      varreBuracos(G, livres, h => { if (++t > TESTES) return true; custoB.testes++; const s = new Set(h), resto = livres.filter(v => !s.has(v)), w = peso(h.length), c = resto.length ? dsatur(A, resto).length : 0;
        if (w + c < base) { pego = { h, w, resto, c }; return true; } return false; }); }
    if (!pego) break; if (omega(A, pego.h) !== pego.w) throw new Error("peça com ω errado");
    P.push({ v: pego.h, w: pego.w }); livres = pego.resto; base = pego.c; }
  for (const c of (livres.length ? dsatur(A, livres) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tBarato = (A, W) => pecasBarato(A, W).teto, tFinal = (A, W) => Math.min(tTres(A, W), tBarato(A, W));
const corta = (A, n) => A.slice(0, n).map(l => l.slice(0, n));
// Pedido do Guilherme (2026-11-03, claims-certas §15): nível 2 nos grafos que escaparam do nível 1. Para testar K_m
// (m = ω + 1): um vértice morre se tem menos de m − 1 vizinhos vivos ou se o teto nos vizinhos vivos fica < m − 1; uma
// aresta viva uv morre se o teto nos vizinhos comuns vivos (ligados a u e a v por arestas vivas) fica < m − 2. Repete
// até parar. Se nada sobrar, não existe K_m. O teto é o mesmo da §14 (menor entre o de três e o barato).
// Comparação: o branch-and-bound omega() deste arquivo, que acha ω e prova que não há maior.
let chamadas = 0;
const teto = (A, W) => { chamadas++; return W.length === 0 ? 0 : tPartido2(A, W); };
function descascar(A, m, nivel) { const n = A.length, vivo = new Set([...Array(n).keys()]), E = new Set(), k = (a, b) => a < b ? a * n + b : b * n + a;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) E.add(k(i, j));
  const viz = v => [...vivo].filter(u => u !== v && E.has(k(u, v)));
  let mudou = true, rodadas = 0;
  while (mudou) { mudou = false; rodadas++;
    for (const v of [...vivo]) { const N = viz(v); if (N.length < m - 1 || teto(A, N) < m - 1) { vivo.delete(v); for (const u of N) E.delete(k(u, v)); mudou = true; } }
    if (nivel >= 2 && !mudou) for (const e of [...E]) { const a = Math.floor(e / n), b = e % n; if (!vivo.has(a) || !vivo.has(b)) { E.delete(e); continue; }
      const W = [...vivo].filter(u => u !== a && u !== b && E.has(k(u, a)) && E.has(k(u, b)));
      if (W.length < m - 2 || teto(A, W) < m - 2) { E.delete(e); mudou = true; } } }
  return { vivos: vivo.size, arestas: [...E].filter(e => vivo.has(Math.floor(e / n)) && vivo.has(e % n)).length, rodadas }; }
let nosBB = 0;
function omegaContado(A, V0) { let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { nosBB++; if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, V0); return best; }
// Pedido do Guilherme (2026-11-03, claims-certas §19): caçar uma família que peça o nível 3, isto é, onde o nível 2
// ainda deixa vértices vivos. Não roda a busca comum (em Grötzsch com t ≥ 9 ela levaria horas): parte do clique guloso
// k e testa K_{k+1}. Se o nível 2 zera, ω = k está provado. Se sobra algo, há duas leituras: o guloso ficou abaixo de ω,
// ou o grafo pede nível ≥ 3. Para distinguir, a saída traz o ω conhecido quando há (junção pura: soma das partes).
const quebras = { co: 0, g: 0 };
function embaralha(A, r) { const n = A.length, p = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return A.map((_, i) => A.map((__, j) => A[p[i]][p[j]])); }
// peça por "menos vizinhos na peça primeiro": começa no vértice de menor grau em W; a cada passo, entre os que não
// fecham triângulo, põe o que tem menos vizinhos já na peça (empate: menor grau em W).
function pecasTri2(A, W) { const resto = new Set(W), g = new Map(W.map(v => [v, W.reduce((s, u) => s + A[v][u], 0)])); let soma = 0;
  while (resto.size) { let s0 = null; for (const v of resto) if (s0 === null || g.get(v) < g.get(s0)) s0 = v;
    const P = [s0]; resto.delete(s0); let aresta = false; const nIn = new Map([...resto].map(v => [v, A[v][s0]]));
    while (true) { let best = null;
      for (const v of resto) { const nv = P.filter(a => A[v][a]); let tri = false;
        for (let i = 0; i < nv.length && !tri; i++) for (let j = i + 1; j < nv.length; j++) if (A[nv[i]][nv[j]]) { tri = true; break; }
        if (tri) continue; if (best === null || nIn.get(v) < nIn.get(best) || (nIn.get(v) === nIn.get(best) && g.get(v) < g.get(best))) best = v; }
      if (best === null) break; if (nIn.get(best) > 0) aresta = true; P.push(best); resto.delete(best); for (const v of resto) nIn.set(v, nIn.get(v) + A[v][best]); }
    soma += aresta ? 2 : 1; }
  return soma; }
const tTri = (A, W) => W.length ? pecasTri2(A, W) : 0;
let USAR_K4 = true;
const tBase = (A, W) => Math.min(tFinal(A, W), tTri(A, W), USAR_K4 ? tK4(A, W) : Infinity);
function pedacos(W, liga) { const resto = new Set(W), out = [];
  while (resto.size) { const s = resto.values().next().value, p = [s], fila = [s]; resto.delete(s);
    while (fila.length) { const v = fila.pop(); for (const u of [...resto]) if (liga(u, v)) { resto.delete(u); p.push(u); fila.push(u); } } out.push(p); }
  return out; }
function tPartido(A, W) { if (!W.length) return 0;
  const co = pedacos(W, (u, v) => !A[u][v]); if (co.length > 1) { quebras.co++; return Math.min(co.reduce((s, P) => s + tPartido(A, P), 0), tBase(A, W)); }
  const g = pedacos(W, (u, v) => A[u][v]); if (g.length > 1) { quebras.g++; return Math.min(Math.max(...g.map(P => tPartido(A, P))), tBase(A, W)); }
  return tBase(A, W); }
function cliqueGuloso(A) { const n = A.length; let melhor = [];
  for (let s = 0; s < n; s++) { const K = [s]; let C = [...Array(n).keys()].filter(u => A[s][u]);
    while (C.length) { let b = C[0], bg = -1; for (const u of C) { const g = C.reduce((x, w) => x + A[u][w], 0); if (g > bg) { bg = g; b = u; } } K.push(b); C = C.filter(u => u !== b && A[b][u]); }
    if (K.length > melhor.length) melhor = K; } return melhor.length; }
function mycielski(A) { const n = A.length, N = 2 * n + 1, B = Array.from({ length: N }, () => Array(N).fill(0)), e = (x, y) => { B[x][y] = B[y][x] = 1; };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i][j]) { e(i, j); e(n + i, j); } for (let i = 0; i < n; i++) e(2 * n, n + i); return B; }
function degrau(A, W, r) { const t0 = performance.now(); nosBB = 0; if (!W.length) return { teto: 0, pecas: 0, maior: 0, nos: 0, ms: 0 };
  const resto = new Set(W), g = new Map(W.map(v => [v, W.reduce((s, u) => s + A[v][u], 0)])); let soma = 0, pecas = 0, maior = 0;
  while (resto.size) { let s0 = null; for (const v of resto) if (s0 === null || g.get(v) < g.get(s0)) s0 = v;
    const P = [s0]; resto.delete(s0); const nIn = new Map([...resto].map(v => [v, A[v][s0]]));
    while (true) { let best = null;
      for (const v of resto) { if (best !== null && (nIn.get(v) > nIn.get(best) || (nIn.get(v) === nIn.get(best) && g.get(v) >= g.get(best)))) continue;
        const X = P.filter(a => A[v][a]); if (X.length >= r && omegaContado(A, X) >= r) continue; best = v; }
      if (best === null) break; P.push(best); resto.delete(best); for (const v of resto) nIn.set(v, nIn.get(v) + A[v][best]); }
    soma += omegaContado(A, P); pecas++; maior = Math.max(maior, P.length); }
  TRAB.deg++; TRAB.nos += nosBB; return { teto: soma, pecas, maior, nos: nosBB, ms: performance.now() - t0 }; }
const TRAB = { deg: 0, nos: 0, busca: 0 }, TRABALHO = process.env.TRABALHO === "1"; // §69: trabalho do teto (degraus e nós de omegaContado dentro de degrau), não depende da máquina
const FRAC = 0.6, MODO = process.argv[3] || "escada", custoE = { nos: 0, degraus: 0, rmax: 0 };
function escada(A, W) { if (!W.length) return 0; let melhor = Infinity, semGanho = 0;
  for (let r = 2; ; r++) { const d = degrau(A, W, r); custoE.nos += d.nos; custoE.degraus++; custoE.rmax = Math.max(custoE.rmax, r); if (d.teto < melhor) { melhor = d.teto; semGanho = 0; } else semGanho++;
    if (d.maior > FRAC * W.length || r + 1 >= melhor || semGanho >= 2) break; }
  return melhor; }
const folha = (A, W) => MODO === "escada+tfinal" ? Math.min(tFinal(A, W), escada(A, W)) : escada(A, W);
function tPartido2(A, W) { if (!W.length) return 0;
  const co = pedacos(W, (u, v) => !A[u][v]); if (co.length > 1) return Math.min(co.reduce((s, P) => s + tPartido2(A, P), 0), folha(A, W));
  const g = pedacos(W, (u, v) => A[u][v]); if (g.length > 1) return Math.min(Math.max(...g.map(P => tPartido2(A, P))), folha(A, W));
  return folha(A, W); }
function plantado(n, p, s, r) { const A = sorteado(n, p, r), perm = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const C = perm.slice(0, s), emC = new Set(C), alvo = Math.round(p * (n - 1));
  for (const a of C) for (const b of C) if (a !== b) A[a][b] = 1;
  for (const v of C) { const fora = [...Array(n).keys()].filter(u => !emC.has(u) && A[v][u]);
    for (let i = fora.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [fora[i], fora[j]] = [fora[j], fora[i]]; }
    let g = A[v].reduce((x, y) => x + y, 0); while (g > alvo && fora.length) { const u = fora.pop(); A[v][u] = A[u][v] = 0; g--; } }
  return A; }
const COM = (process.env.MODO || "alvo") !== "sem"; let nEsc = 0, nDeg = 0;
function escada(A, W, alvo = -Infinity) { if (!W.length) return 0; if (LARG_TOPO && W.length === A.length) return escadaLargura(A, W, alvo, LARG_TOPO); let melhor = Infinity, semGanho = 0; nEsc++;
  for (let r = 2; ; r++) { const d = degrau(A, W, r); nDeg++; if (d.teto < melhor) { melhor = d.teto; semGanho = 0; } else semGanho++;
    if ((COM && melhor <= alvo) || d.maior > FRAC * W.length || r + 1 >= melhor || semGanho >= 2) break; }
  return melhor; }
// §65: CACHE_P=1 guarda o teto de cada pedaço do complemento (chamado sem alvo, logo só depende de A e da lista P em ordem)
const PODA = +(process.env.PODA || 0); // §65
const PERFIL_E = process.env.PERFIL_E === "1"; let E65 = null; // §65: escada no W inteiro depois da soma dos pedaços
const CACHE_P = process.env.CACHE_P === "1", cacheP = new WeakMap(); let cacheHit = 0, cacheMiss = 0;
function tPedaco(A, P) { if (!CACHE_P) return tPartido3(A, P); let M = cacheP.get(A); if (!M) cacheP.set(A, M = new Map()); const key = P.join(","); let t = M.get(key); if (t === undefined) { cacheMiss++; t = tPartido3(A, P); M.set(key, t); } else cacheHit++; return t; }
function tPartido3(A, W, alvo = -Infinity) { if (!W.length) return 0; if (!COM) alvo = -Infinity;
  const topo = E65 && alvo !== -Infinity, tq = topo ? performance.now() : 0; const co = pedacos(W, (u, v) => !A[u][v]); if (co.length > 1) { const ts = topo ? performance.now() : 0; const s = co.reduce((x, P) => x + tPedaco(A, P), 0); if (topo) { E65.nSoma++; E65.msSoma += performance.now() - ts; E65.msPartes += ts - tq; E65.tamPed.push(co.length); } if (s <= alvo) { if (topo) E65.somaFecha++; return s; } if (!E65 || alvo === -Infinity) return Math.min(s, escada(A, W, alvo));
    const t0 = performance.now(), e = escada(A, W, alvo), dt = performance.now() - t0; E65.n++; E65.ms += dt; if (e < s) E65.melhora++; if (e <= alvo) { E65.fecha++; E65.msFecha += dt; } const f = Math.min(3, s - alvo - 1); E65.porFolga[f] = (E65.porFolga[f] || 0) + dt; return Math.min(s, e); }
  let sp = Infinity; if (PODA && W.length > 2) { const tp = topo ? performance.now() : 0; // §65: qualquer partição de W dá ω(W) ≤ Σ ω(parte); parte pelo complemento sem as arestas de poucos não-vizinhos comuns
    const comum = (u, v) => { let c = 0; for (const w of W) if (w !== u && w !== v && !A[u][w] && !A[v][w] && ++c >= PODA) return c; return c; };
    const pod = pedacos(W, (u, v) => !A[u][v] && comum(u, v) >= PODA); if (pod.length > 1) { sp = pod.reduce((x, P) => x + tPedaco(A, P), 0); if (topo) { E65.nPoda++; E65.msPoda += performance.now() - tp; } if (sp <= alvo) { if (topo) E65.fechaPoda++; return sp; } } else if (topo) { E65.podaUm++; E65.msPoda += performance.now() - tp; } }
  const tg0 = topo ? performance.now() : 0; const g = pedacos(W, (u, v) => A[u][v]); if (g.length > 1) { const s = Math.max(...g.map(P => tPartido3(A, P, alvo))); return s <= alvo ? s : Math.min(s, sp, escada(A, W, alvo)); }
  if (!topo) return Math.min(sp, escada(A, W, alvo)); const e = Math.min(sp, escada(A, W, alvo)); E65.semCo++; E65.msSemCo += performance.now() - tg0; if (e <= alvo) E65.semCoFecha++; return e; }
const PERFIL_T = process.env.PERFIL_T === "1"; let PT = null, nosOrdem1 = 0; // §73: trabalho por passo, rodada e folga
function descascar(A, m, nivel) { const n = A.length, vivo = new Set([...Array(n).keys()]), E = new Set(), k = (a, b) => a < b ? a * n + b : b * n + a;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) E.add(k(i, j));
  const viz = v => [...vivo].filter(u => u !== v && E.has(k(u, v)));
  let mudou = true, rodada = 0, testados = 0, mortos = 0, minFolga = Infinity, quedas = 0, nQ = 0, contT = 0; const ord0 = ordensAgora, passou = new Set(); if (ADAPTA_UMA && adaptaDec !== null) ordensAgora = adaptaDec;
  while (mudou) { mudou = false; rodada++; const tR = performance.now(), mR = mortos; let tsR = 0;
    if (TENTA && !TENTA_PASSOU && rodada === 1) { tentativas++; if (temCliqueLim(A, [...vivo], m, TENTA_LIM)) { ordensAgora = ord0; return { vivos: vivo.size, vivo: [...vivo], achou: true }; } }
    for (const v of [...vivo]) { if (TENTA && !TENTA_PASSOU && ++contT % TENTA_CADA === 0) { tentativas++; if (temCliqueLim(A, [...vivo], m, TENTA_LIM)) { ordensAgora = ord0; return { vivos: vivo.size, vivo: [...vivo], achou: true }; } }
      tsR++; const tw0 = TRAB.nos, tb0 = TRAB.busca; const tv0 = PERFIL_D ? performance.now() : 0; const N = viz(v), tv1 = PERFIL_D ? performance.now() : 0, oA = ordensAgora, tt = N.length < m - 1 ? -1 : tetoOrd(A, N, m - 2);
      if (PD) { PD.viz += tv1 - tv0; const dt = performance.now() - tv1; PD.teto += dt; if (oA > 1) { PD.tetoMulti += dt; PD.nMulti++; } if (rodada === 1) { const f = N.length < m - 1 ? "curta" : String(Math.max(-3, Math.min(5, tt - (m - 1)))); PD.folga[f] = (PD.folga[f] || 0) + 1; PD.msFolga[f] = (PD.msFolga[f] || 0) + dt; } } if (rodada === 1 && ADAPTA && ordensAgora > 1 && N.length >= m - 1) { quedas += ultimoT1 - tt; nQ++; if (nQ === ADAPTA && quedas / nQ < 1) ordensAgora = 1; if (nQ === ADAPTA && ADAPTA_UMA) adaptaDec = ordensAgora; } if (rodada === 1) minFolga = Math.min(minFolga, tt - (m - 1)); let morreBusca = false; if (MATA && N.length >= m - 1 && tt >= m - 1 && tt - (m - 1) <= MATA_F) { const t0 = performance.now(), tem = temCliqueLim(A, N, m - 1, MATA); if (MT) { MT.n++; MT.ms += performance.now() - t0; if (tem) MT.tem++; else if (ultimoParou) MT.parou++; } if (!tem && !ultimoParou) { morreBusca = true; if (MT) MT.mortes++; } }
      if (PT) { const f = N.length < m - 1 ? "curta" : String(Math.max(-3, Math.min(3, tt - (m - 1)))), kk = `r${rodada} f${f}`, x = PT[kk] = PT[kk] || { t: 0, mortes: 0, nos: 0, busca: 0, nosExtra: 0 }; x.t++; x.nos += TRAB.nos - tw0; x.busca += TRAB.busca - tb0; if (oA > 1) x.nosExtra += TRAB.nos - tw0 - nosOrdem1; if (N.length < m - 1 || tt < m - 1 || morreBusca) x.mortes++; }
      if (N.length < m - 1 || tt < m - 1 || morreBusca) { vivo.delete(v); for (const u of N) E.delete(k(u, v)); mudou = true; mortos++; }
      else if (TENTA && TENTA_PASSOU && rodada === 1) { passou.add(v); if (passou.size >= m && (passou.size - m) % TENTA_CADA === 0) { tentativas++; const P = [...passou].filter(u => vivo.has(u)); if (P.length >= m && temCliqueLim(A, P, m, TENTA_LIM)) { ordensAgora = ord0; return { vivos: vivo.size, vivo: [...vivo], achou: true, passou: P.length }; } } }
      if (EX && rodada === 1 && N.length >= m - 1 && tt - (m - 1) >= 0 && tt - (m - 1) <= 1) { const f = tt - (m - 1), t0 = performance.now(), tem = temCliqueLim(A, N, m - 1, EXATO), dt = performance.now() - t0; const c = tem ? "tem" : ultimoParou ? "indeciso" : "nao_tem"; const kk = `f${f}_${c}`; EX[kk] = (EX[kk] || 0) + 1; EX.ms += dt; }
      if (rodada === 1 && ++testados === CEDO && mortos === 0 && minFolga >= FOLGA) { ordensAgora = ord0; return { vivos: vivo.size, vivo: [...vivo], desistiu: true }; } }
    if (PD) PD.rodadas.push(`r${rodada}: ${tsR} testes, ${mortos - mR} mortos, ${(performance.now() - tR).toFixed(0)} ms`);
    if (TENTA_R && naDescida && mudou && vivo.size >= m && temCliqueLim(A, [...vivo], m, TENTA_R)) { achouNaRodada = rodada; ordensAgora = ord0; return { vivos: vivo.size, vivo: [...vivo], achou: true }; }
    if (nivel >= 2 && !mudou) for (const e of [...E]) { const a = Math.floor(e / n), b = e % n; if (!vivo.has(a) || !vivo.has(b)) { E.delete(e); continue; }
      const W = [...vivo].filter(u => u !== a && u !== b && E.has(k(u, a)) && E.has(k(u, b)));
      if (W.length < m - 2 || tPartido3(A, W, m - 3) < m - 2) { E.delete(e); mudou = true; } }
    // §85 (OP-996 parte a; truss de Krpan-Povh com d = 1): nivel >= 3 e nada mudou. A aresta ab morre se nenhum
    // triângulo abw tem vizinhança comum W2 com teto >= m - 3 (todo K_m com a, b passa por algum w de W).
    if (nivel >= 3 && !mudou) for (const e of [...E]) { const a = Math.floor(e / n), b = e % n; if (!vivo.has(a) || !vivo.has(b)) { E.delete(e); continue; }
      TRI.a++; const W = [...vivo].filter(u => u !== a && u !== b && E.has(k(u, a)) && E.has(k(u, b))); let vive = false;
      if (W.length >= m - 2) for (const w of W) { const W2 = W.filter(u => u !== w && E.has(k(u, w))); if (W2.length >= m - 3 && tPartido3(A, W2, m - 4) >= m - 3) { vive = true; break; } }
      if (!vive) { E.delete(e); mudou = true; TRI.m++; } } }
  ordensAgora = ord0; return { vivos: vivo.size, vivo: [...vivo] }; }
// §85: nível do descascar dentro da descida (ESCADA=desce). 1 = só vértices, a referência congelada da §75 e da §80;
// 2 = mais a regra de aresta (d = 0); 3 = mais a de triângulo (d = 1). Sem a variável, 1.
const NIVEL_DESCE = +(process.env.NIVEL_DESCE || 1), TRI = { a: 0, m: 0 }; // TRI: arestas testadas e mortas pela regra de triângulo
const BB = process.env.BB === "1", NUCLEO = +(process.env.NUCLEO || 0); let CEDO = +(process.env.CEDO || 0); const FOLGA = +(process.env.FOLGA_H || 0), ORDENS = +(process.env.ORDENS || 1), ORDENS_DESCE = +(process.env.ORDENS_DESCE || ORDENS); let ordensAgora = ORDENS; const ADAPTA = +(process.env.ADAPTA || 0);
// §51: o teto depende da ordem de W (desempates); com ORDENS=r roda tPartido3 em W e em r−1 ordens sorteadas (rng(97) a
// cada chamada) e fica com o menor, parando assim que ele já basta (≤ alvo). Cada ordem dá um teto válido.
// §58: escada "em largura": Q ordens de W (a dada e Q−1 sorteadas com rng(97)), sobe r em todas ao mesmo tempo e para
// assim que alguma chega a ≤ alvo; cada ordem segue as paradas da escada (FRAC, r+1 ≥ melhor, dois sem ganho).
function escadaLargura(A, W, alvo, Q) { const r0 = rng(97), E = [];
  for (let q = 0; q < Q; q++) { const Wq = [...W]; if (q > 0) for (let a = Wq.length - 1; a > 0; a--) { const b = Math.floor(r0() * (a + 1)); [Wq[a], Wq[b]] = [Wq[b], Wq[a]]; } E.push({ W: Wq, melhor: Infinity, sem: 0, ativo: true }); }
  let melhor = Infinity;
  for (let r = 2; E.some(e => e.ativo); r++) for (const e of E) { if (!e.ativo) continue; const d = degrau(A, e.W, r); nDeg++;
    if (d.teto < e.melhor) { e.melhor = d.teto; e.sem = 0; } else e.sem++; melhor = Math.min(melhor, e.melhor); if (melhor <= alvo) return melhor;
    if (d.maior > FRAC * W.length || r + 1 >= e.melhor || e.sem >= 2) e.ativo = false; }
  return melhor; }
// no topo, com LARGURA=Q, a chamada da escada no grafo inteiro (dentro de tPartido3) vira escadaLargura
let LARG_TOPO = 0;
function tetoTopo(A, V, k) { const L = +(process.env.LARGURA || 0); if (!L) return tetoOrd(A, V, k);
  LARG_TOPO = L; const t = tPartido3(A, V, k); LARG_TOPO = 0; return t; }
let ultimoT1 = 0; // §54: teto da primeira ordem na última chamada de tetoOrd
function tetoOrd(A, W, alvo) { const tO = E65 ? performance.now() : 0; const t = tetoOrd0(A, W, alvo); if (E65) { E65.nTeto++; E65.msTeto += performance.now() - tO; } return t; }
function tetoOrd0(A, W, alvo) { const tP = E65 ? performance.now() : 0, nO = TRAB.nos; let t = tPartido3(A, W, alvo); nosOrdem1 = TRAB.nos - nO; if (E65) { E65.nP1++; E65.msP1 += performance.now() - tP; } ultimoT1 = t; if (ordensAgora <= 1) return t; const r = rng(97);
  for (let i = 1; i < ordensAgora && t > alvo; i++) { const W2 = [...W]; for (let a = W2.length - 1; a > 0; a--) { const b = Math.floor(r() * (a + 1)); [W2[a], W2[b]] = [W2[b], W2[a]]; } t = Math.min(t, tPartido3(A, W2, alvo)); }
  return t; }
// refaz o sorteio de plantado() com a mesma semente para saber quais vértices formam o clique plantado
function cPlantado(n, p, s0, seed) { const r = rng(seed); sorteado(n, p, r); const perm = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; } return perm.slice(0, s0); }
function cliqueGulosoLista(A) { const n = A.length, out = [];
  for (let s = 0; s < n; s++) { const K = [s]; let C = [...Array(n).keys()].filter(u => A[s][u]);
    while (C.length) { let b = C[0], bg = -1; for (const u of C) { const g = C.reduce((x, w) => x + A[u][w], 0); if (g > bg) { bg = g; b = u; } } K.push(b); C = C.filter(u => u !== b && A[b][u]); }
    out.push(K); } return out.sort((a, b) => b.length - a.length); }
const INICIOS = +(process.env.INICIOS || 10), PASSOS = +(process.env.PASSOS || 5000), TABU = +(process.env.TABU || 7);
function buscaLocal(A, K0, r) { const n = A.length, emK = new Uint8Array(n), falta = new Int32Array(n), tabu = new Int32Array(n);
  let K = [...K0]; for (const v of K) emK[v] = 1; for (let u = 0; u < n; u++) for (const v of K) if (u !== v && !A[u][v]) falta[u]++;
  let melhor = K.length;
  const poe = u => { emK[u] = 1; K.push(u); for (let w = 0; w < n; w++) if (w !== u && !A[u][w]) falta[w]++; };
  const tira = v => { emK[v] = 0; K = K.filter(x => x !== v); for (let w = 0; w < n; w++) if (w !== v && !A[v][w]) falta[w]--; };
  for (let p = 1; p <= PASSOS; p++) {
    const add = []; for (let u = 0; u < n; u++) if (!emK[u] && falta[u] === 0) add.push(u);
    if (add.length) { poe(add[Math.floor(r() * add.length)]); if (K.length > melhor) melhor = K.length; continue; }
    const tr = []; for (let u = 0; u < n; u++) if (!emK[u] && falta[u] === 1 && tabu[u] < p) tr.push(u);
    if (!tr.length) break; const u = tr[Math.floor(r() * tr.length)], v = K.find(x => x !== u && !A[u][x]);
    tira(v); tabu[v] = p + TABU; poe(u); }
  return melhor; }
function cliqueBusca(A) { const L = cliqueGulosoLista(A), r = rng(7), vistos = new Set(); let melhor = L[0].length, ini = 0;
  for (const K of L) { const c = [...K].sort((a, b) => a - b).join(","); if (vistos.has(c)) continue; vistos.add(c);
    melhor = Math.max(melhor, buscaLocal(A, K, r)); if (++ini >= INICIOS) break; } return melhor; }
if (process.env.GULOSO === "busca") cliqueGuloso = cliqueBusca;
// existe K_m dentro de V0? B&B com cores (como omegaContado) que para no primeiro K_m achado (§45)
// §60: tenta achar K_m em V0 gastando no máximo lim nós; devolve true se achou (falso não prova nada)
function temCliqueLim(A, V0, m, lim) { const n0 = nosBB; let achou = false, parou = false; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (achou || parou) return; if (++nosBB - n0 > lim) { parou = true; return; } if (t >= m) { achou = true; return; } if (!P.length) return; const o = cores(P); for (let i = o.length - 1; i >= 0 && !achou && !parou; i--) { const [v, c] = o[i]; if (t + c < m) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, V0); ultimoParou = parou; TRAB.busca += nosBB - n0; return achou; }
let ultimoParou = false; const MATA = +(process.env.MATA || 0), MATA_F = +(process.env.MATA_F || 1); let MT = null; // §67: MATA=lim mata v se a busca limitada prova que N(v) não tem K_{m-1}
 const EXATO = +(process.env.EXATO || 0); let EX = null; // §66: EXATO=lim testa K_{m-1} em N(v) para os vértices de folga 0 e 1 da rodada 1
const ADAPTA_UMA = process.env.ADAPTA_UMA === "1"; let adaptaDec = null; // §63: decisão do ADAPTA guardada para toda a descida
const PERFIL_D = process.env.PERFIL_D === "1"; let PD = null; // §62: perfil do descascar
const TENTA_R = +(process.env.TENTA_R || 0); let naDescida = false, achouNaRodada = 0; // §74: TENTA_R=lim procura K_m nos vivos ao fim de cada rodada da descida
let TENTA = null; const TENTA_ON = !!process.env.TENTA, TENTA_PASSOU = process.env.TENTA === "passou"; const TENTA_CADA = +(process.env.TENTA_CADA || 20), TENTA_LIM = +(process.env.TENTA_LIM || 20000); let tentativas = 0;
function temClique(A, V0, m) { let achou = false; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { nosBB++; if (achou) return; if (t >= m) { achou = true; return; } if (!P.length) return; const o = cores(P); for (let i = o.length - 1; i >= 0 && !achou; i--) { const [v, c] = o[i]; if (t + c < m) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, V0); return achou; }
const { Worker, isMainThread, parentPort, workerData } = require("worker_threads");
const LIMITE = +(process.env.LIMITE || 3600000);
const H3 = mycielski(mycielski(comp(ciclo(7)))), H4 = mycielski(mycielski(comp(ciclo(9))));
// §87: ADVERSARIO=cereja|triangulo tira as 20 arestas entre peças COM vizinho comum no complemento, para enganar o corte
// da §84 ("ausência sem vizinho comum"). cereja: y numa peça, x e z não vizinhos noutra; tira xy e zy (10 vezes).
// triangulo: x, y, z em três peças; tira xy, xz e yz (6 vezes, mais 1 cereja). Desligado, nada muda.
function perturbaAdv(A, base, r, modo) { const B = A.map(l => [...l]), n = B.length, t = n / base, pe = i => Math.floor(i / base), sorte = k => Math.floor(r() * k);
  const tira = (i, j) => { B[i][j] = B[j][i] = 0; }; let tirou = 0;
  const cereja = () => { for (let tent = 0; tent < 100000; tent++) { const y = sorte(n); let a = sorte(t); if (a === pe(y)) continue;
      const x = a * base + sorte(base), z = a * base + sorte(base); if (x === z || B[x][z] || !B[x][y] || !B[z][y]) continue;
      tira(x, y); tira(z, y); tirou += 2; return; } throw new Error("ADVERSARIO cereja: sem par não vizinho"); };
  if (modo === "triangulo") { if (t < 3) throw new Error("ADVERSARIO triangulo pede 3 peças");
    for (let k = 0; k < 6; k++) for (let tent = 0; tent < 100000; tent++) { const ps = [sorte(t), sorte(t), sorte(t)]; if (new Set(ps).size < 3) continue;
      const [x, y, z] = ps.map(p => p * base + sorte(base)); if (!B[x][y] || !B[x][z] || !B[y][z]) continue; tira(x, y); tira(x, z); tira(y, z); tirou += 3; break; } }
  while (tirou < 20) cereja(); return B; }
const ADV = process.env.ADVERSARIO;
const pj = (H, t) => embaralha(ADV ? perturbaAdv(juncao(H, t), H.length, rng(11), ADV) : perturba(juncao(H, t), 20, H.length, rng(11)), rng(5));
const graf = [
  ...[8, 10, 12, 13, 14, 15, 16].map(t => [`juncao de ${t} Grotzsch sem 20 arestas`, () => pj(grotzsch(), t)]),
  ["juncao pura de 10 Grotzsch", () => embaralha(juncao(grotzsch(), 10), rng(5))],
  ["juncao de 4 H_3 sem 20 arestas", () => pj(H3, 4)], ["juncao de 3 H_4 sem 20 arestas", () => pj(H4, 3)],
  ["juncao de 8 G(15,0.6) sem 20 arestas", () => pj(sorteado(15, 0.6, rng(31)), 8)],
  ["G(70,0.7)", () => sorteado(70, 0.7, rng(13))], ["G(80,0.75)", () => sorteado(80, 0.75, rng(13))],
  ["G(100,0.75)", () => sorteado(100, 0.75, rng(13))], ["G(100,0.85)", () => sorteado(100, 0.85, rng(13))],
  ["G(120,0.8)", () => sorteado(120, 0.8, rng(13))], ["plantado n=120 p=0.8 s=26", () => plantado(120, 0.8, 26, rng(29))]];
if (!isMainThread) { const { modo, A } = workerData, t0 = performance.now(), V = [...Array(A.length).keys()], ESC = modo === "desce" ? "desce" : process.env.ESCADA;
  if (modo === "teto") { const k = cliqueGuloso(A), tg = tetoTopo(A, V, k); parentPort.postMessage({ modo, k, tg, ms: performance.now() - t0 }); } // §57
  else if (modo === "bb") { nosBB = 0; const w = omegaContado(A, V); parentPort.postMessage({ modo, w, ms: performance.now() - t0, info: `${nosBB} nos` }); }
  else { const k = workerData.k ?? cliqueGuloso(A), tg = workerData.tg ?? tetoTopo(A, V, k); let w = null, info = `guloso ${k}, teto ${tg}, ${(performance.now() - t0).toFixed(0)} ms ate o teto`;
    if (tg <= k) { w = k; info += ", nivel 0"; }
    else if (ESC === "hibrido") { const CH = +(process.env.CEDO_H || 0); CEDO = CH; const t1 = performance.now(), d = descascar(A, k + 1, 1); CEDO = 0; w = k; info += `, primeiro descascar ${(performance.now() - t1).toFixed(0)} ms`; // §47, §48, §53
      info += d.desistiu ? `, nivel 1 desistiu apos ${CH} testes sem morte` : `, nivel 1, ${d.vivos} vivos`;
      if (d.vivos > 0) { // todo K_m com m > k está nos vivos; desce dentro deles, do menor teto até k+2 (k+1 se o nível 1 desistiu)
        const S = d.vivo, B = S.map(i => S.map(j => A[i][j])), VS = [...S.keys()], u = Math.min(tg, tPartido3(B, VS, k)); let passos = 0; ordensAgora = ORDENS_DESCE; adaptaDec = null;
        for (let mm = u; mm > (d.desistiu ? k : k + 1); mm--) { passos++; TENTA = process.env.TENTA ? { m: mm } : null; naDescida = true; const e = descascar(B, mm, 1); naDescida = false; TENTA = null; if (e.achou || (e.vivos >= mm && temClique(B, e.vivo, mm))) { w = mm; break; } }
        if (w === k && !d.desistiu && temClique(B, VS, k + 1)) w = k + 1; info += `, teto nos vivos ${u}, desce ${passos} passos`; } info += `, total ${(performance.now() - t0).toFixed(0)} ms`; }
    else if (ESC === "desce") { w = k; let passos = 0; adaptaDec = null; // §45: desce m do teto até k+1
      const pp = []; // §59: por passo, m, ms do descascar, vivos, nós e ms de temClique
      for (let mm = tg; mm > k; mm--) { passos++; const t1 = performance.now(); TENTA = process.env.TENTA ? { m: mm } : null; tentativas = 0; const tr0 = { ...TRAB }; PT = PERFIL_T ? {} : null; cacheHit = 0; cacheMiss = 0; EX = EXATO ? { ms: 0 } : null; MT = MATA ? { n: 0, mortes: 0, tem: 0, parou: 0, ms: 0 } : null; E65 = PERFIL_E ? { nTeto: 0, msTeto: 0, nP1: 0, msP1: 0, nSoma: 0, nPoda: 0, fechaPoda: 0, podaUm: 0, msPoda: 0, msSemCo: 0, semCoFecha: 0, msSoma: 0, msPartes: 0, somaFecha: 0, semCo: 0, tamPed: [], n: 0, ms: 0, melhora: 0, fecha: 0, msFecha: 0, porFolga: {} } : null; PD = PERFIL_D ? { viz: 0, teto: 0, tetoMulti: 0, nMulti: 0, folga: {}, msFolga: {}, rodadas: [] } : null; naDescida = true; achouNaRodada = 0; const d = descascar(A, mm, NIVEL_DESCE), t2 = performance.now(); naDescida = false; const ptTxt = PT ? ` <PT ${JSON.stringify(PT)} PT>` : ""; PT = null; const pdTxt = PD ? ` {viz ${PD.viz.toFixed(0)} ms, teto ${PD.teto.toFixed(0)} ms, teto com ordens extras ${PD.tetoMulti.toFixed(0)} ms em ${PD.nMulti} testes; ${PD.rodadas.join(", ")}; folga r1 ${Object.keys(PD.folga).sort((a, b) => (a === "curta" ? -9 : +a) - (b === "curta" ? -9 : +b)).map(f => `${f}: ${PD.folga[f]} v, ${PD.msFolga[f].toFixed(0)} ms`).join(" | ")}}` : ""; PD = null; TENTA = null; let achou = !!d.achou, nb = 0, tb = 0;
        if (!achou && d.vivos >= mm) { nosBB = 0; const t3 = performance.now(); achou = temClique(A, d.vivo, mm); nb = nosBB; tb = performance.now() - t3; }
        pp.push(`m${mm}: descascar ${(t2 - t1).toFixed(0)} ms${ptTxt}${TRABALHO ? ` [trabalho ${TRAB.deg - tr0.deg} degraus, ${TRAB.nos - tr0.nos} nos, ${TRAB.busca - tr0.busca} nos de busca limitada]` : ""}${MT ? ` <busca ${MT.n} testes, ${MT.mortes} mortes, ${MT.tem} tem, ${MT.parou} no limite, ${MT.ms.toFixed(0)} ms>` : ""}${EX ? ` <exato ${JSON.stringify(Object.fromEntries(Object.entries(EX).map(([k, v]) => [k, Math.round(v)])))}>` : ""}${E65 ? ` <tetoOrd ${E65.nTeto} chamadas, ${E65.msTeto.toFixed(0)} ms; primeira ordem ${E65.nP1} chamadas, ${E65.msP1.toFixed(0)} ms | soma dos pedacos: ${E65.nSoma} chamadas, ${E65.msSoma.toFixed(0)} ms, fecha so com a soma ${E65.somaFecha}, pedacos por chamada ${Math.min(...E65.tamPed)}..${Math.max(...E65.tamPed)}, poda: ${E65.nPoda} partidas, fecha ${E65.fechaPoda}, ${E65.podaUm} sem partir, ${E65.msPoda.toFixed(0)} ms, sem divisao ${E65.semCo} (${E65.msSemCo.toFixed(0)} ms, fecha ${E65.semCoFecha}), ms partindo ${E65.msPartes.toFixed(0)} | escada no W apos soma: ${E65.n} chamadas, ${E65.ms.toFixed(0)} ms, melhora ${E65.melhora}, fecha ${E65.fecha} (${E65.msFecha.toFixed(0)} ms); ms por soma-menos-alvo-menos-1 ${JSON.stringify(Object.fromEntries(Object.entries(E65.porFolga).map(([k, v]) => [k, Math.round(v)])))}>` : ""}${CACHE_P ? ` (cache ${cacheHit} acertos, ${cacheMiss} faltas)` : ""}${pdTxt}, ${d.vivos} vivos${achouNaRodada ? `, achou ao fim da rodada ${achouNaRodada}` : ""}${TENTA_ON ? `, ${tentativas} tentativas${d.achou ? ` (achou${d.passou ? ` entre ${d.passou} que passaram` : ""})` : ""}` : ""}${d.vivos >= mm ? `, busca ${nb} nos ${tb.toFixed(0)} ms` : ""}`); if (achou) { w = mm; break; } }
      info += `${NIVEL_DESCE >= 3 ? `, triangulo ${TRI.a} testadas ${TRI.m} mortas` : ""}, desce ${passos} passos${ADAPTA_UMA ? `, ordens decididas ${adaptaDec}` : ""} [${pp.join("; ")}]`; }
    else { const d = descascar(A, k + 1, 1); info += `, nivel 1, ${d.vivos} vivos`;
      if (d.vivos === 0) w = k;
      else if (d.vivos === k + 1 && d.vivo.every(a => d.vivo.every(b => a === b || A[a][b]))) { w = k + 1; info += " formam clique"; }
      else { nosBB = 0; const wn = omegaContado(A, d.vivo); w = Math.max(k, wn); info += `, nucleo ${nosBB} nos`; } }
    if (TRABALHO) info += `, trabalho total ${TRAB.deg} degraus, ${TRAB.nos} nos, ${TRAB.busca} nos de busca limitada`; parentPort.postMessage({ modo, w, ms: performance.now() - t0, info }); } }
else {
  const sel = (process.argv[2] || "todos").split(",");
  console.log(`FINAL | LIMITE=${LIMITE} ms por grafo`);
  console.log("FINAL | grafo | n | vencedor | ω provado | ms ate a prova | busca comum | escada+nucleo");
  // "J:t:m:p" = junção de t cópias de G(m,p) (rng(31)) sem 20 arestas, rótulos rng(5)
  // §76: "Z:t:sp:se" = junção de t Grötzsch sem 20 arestas, perturbação rng(sp), rótulos rng(se); Z:10:11:5 é a junção 10 de `graf`
  const lista = sel[0].startsWith("J:") || sel[0].startsWith("P:") || sel[0].startsWith("Z:") ? sel.map(x => { const [q, t, m, p, c] = x.split(":"); if (q === "Z") return [`juncao de ${t} Grotzsch sem 20 arestas, sementes ${m} e ${p}`, () => embaralha(perturba(juncao(grotzsch(), +t), 20, 11, rng(+m)), rng(+p))]; return q === "P" ? [`juncao de ${t} plantado(${m},${p},${c}) sem 20 arestas`, () => pj(plantado(+m, +p, +c, rng(31)), +t)] : [`juncao de ${t} G(${m},${p}) sem 20 arestas`, () => pj(sorteado(+m, +p, rng(31)), +t)]; })
    : graf.filter(([x]) => sel[0] === "todos" || sel.some(s => x.includes(s)));
  if (ADV) for (const x of lista) x[0] += ` (adversario ${ADV})`; // §87
  // §50: REORDENA=g renomeia os vértices para que os de folga teto(N(v)) − k ≥ g (medida no grafo inteiro) venham
  // primeiro, em folga decrescente; é o mesmo grafo com outros rótulos, e o descascar testa na ordem dos rótulos.
  // Depois corrige: os 20 primeiros com folga < g nos rótulos novos vão para o fim (até 8 voltas).
  function reordena(A, g) { const n = A.length, k = cliqueGuloso(A), fol = [...Array(n).keys()].map(v => { const N = [...Array(n).keys()].filter(u => A[v][u]); return tPartido3(A, N, k - 1) - k; });
    const ord = [...Array(n).keys()].sort((x, y) => fol[y] - fol[x] || x - y);
    console.log(`REORDENA | guloso ${k} | folga >= ${g}: ${fol.filter(x => x >= g).length} | folga < 0: ${fol.filter(x => x < 0).length} | de ${n}`);
    // o teto depende dos rótulos (desempates); repete: mede a folga dos 20 primeiros nos rótulos novos e manda os que
    // falham para o fim, até 8 vezes
    let B = ord.map(i => ord.map(j => A[i][j]));
    for (let it = 1; it <= 8; it++) { const f20 = [...Array(20).keys()].map(v => tPartido3(B, [...Array(n).keys()].filter(u => B[v][u]), k - 1) - k), ruins = f20.map((x, i) => x < g ? i : -1).filter(i => i >= 0);
      console.log(`REORDENA | volta ${it} | folgas dos 20 primeiros: ${f20.join(" ")}`); if (!ruins.length) break;
      const o2 = [...[...Array(n).keys()].filter(i => !ruins.includes(i)), ...ruins]; B = o2.map(i => o2.map(j => B[i][j])); }
    return B; }
  // §58: DEGRAUS=rmax ORDENS_TESTE=q imprime, para q ordens do grafo inteiro (a dos rótulos e q−1 sorteadas como em
  // tetoOrd), o teto e os ms de cada degrau r = 2..rmax da escada, sem alvo, e sai.
  if (process.env.DEGRAUS) { const RM = +process.env.DEGRAUS, Q = +(process.env.ORDENS_TESTE || 3);
    for (const [nome, f] of lista) { const A = f(), n = A.length, k = cliqueGuloso(A), r0 = rng(97); console.log(`DEGRAUS | ${nome} | n ${n} | guloso ${k}`);
      for (let q = 0; q < Q; q++) { const W = [...Array(n).keys()]; if (q > 0) for (let a = W.length - 1; a > 0; a--) { const b = Math.floor(r0() * (a + 1)); [W[a], W[b]] = [W[b], W[a]]; }
        const linha = []; for (let r = 2; r <= RM; r++) { const d = degrau(A, W, r); linha.push(`r${r}: ${d.teto} (${d.ms.toFixed(0)} ms)`); if (d.teto <= k) break; }
        console.log(`DEGRAUS | ordem ${q} | ${linha.join(" | ")}`); } }
    process.exit(0); }
  // §81: DUMP=pasta grava cada grafo da lista em JSON ({ nome, linhas: "0110…" por vértice }), sem rodar nada, e sai
  if (process.env.DUMP) { for (const [nome, f] of lista) { const A = f(); require("fs").writeFileSync(require("path").join(process.env.DUMP, nome.replace(/[^A-Za-z0-9.,()=-]+/g, "_") + ".json"), JSON.stringify({ nome, linhas: A.map(l => l.map(x => x ? 1 : 0).join("")) })); console.log("DUMP | " + nome + " | " + A.length); }
    process.exit(0); }
  // §49: SINAL=B mede, sem corrida, a folga teto(N(v)) − k dos B primeiros testes do descascar com m = k+1 (morre se < 0)
  if (process.env.SINAL) { const B = +process.env.SINAL; for (const [nome, f] of lista) { const A = process.env.REORDENA ? reordena(f(), +process.env.REORDENA) : f(), n = A.length, k = cliqueGuloso(A), fol = []; let ms = 0;
      for (let v = 0; v < B && v < n; v++) { const N = [...Array(n).keys()].filter(u => A[v][u]), t1 = performance.now(); fol.push(ORDENS > 1 ? `${tPartido3(A, N, k - 1) - k}/${tetoOrd(A, N, k - 1) - k}` : tPartido3(A, N, k - 1) - k); ms += performance.now() - t1; }
      console.log(`SINAL | ${nome} | n ${n} | guloso ${k} | folgas dos ${B} primeiros: ${fol.join(" ")} | min ${Math.min(...fol.map(x => +String(x).split("/").pop()))} | ms ${ms.toFixed(0)}`); }
    process.exit(0); }
  (async () => { for (const [nome, f] of lista) { const A = process.env.REORDENA ? reordena(f(), +process.env.REORDENA) : f(), t0 = performance.now();
      const res = await new Promise(ok => { const ws = [], fim = {}; let feito = false;
        const acabar = venc => { if (feito) return; feito = true; clearTimeout(tm); ws.forEach(x => x.terminate()); ok({ venc, fim }); };
        const tm = setTimeout(() => acabar(null), LIMITE);
        const UNICO = process.env.TETO_UNICO && process.env.DESCE_JUNTO; let esperados = 0; // §57: UNICO = guloso e teto do topo numa thread só
        const lanca = (modo, extra = {}) => { const w = new Worker(__filename, { workerData: { modo, A, ...extra } }); ws.push(w); if (modo !== "teto") esperados++;
          w.on("message", m => { if (m.modo === "teto") { fim.teto = m; if (!feito) { lanca("esc", { k: m.k, tg: m.tg }); lanca("desce", { k: m.k, tg: m.tg }); } return; }
            fim[m.modo] = m; if (m.w !== null) acabar(m); else if (Object.keys(fim).filter(x => x !== "teto").length === esperados && (!UNICO || fim.teto)) acabar(null); }); };
        if (UNICO) { if (!process.env.SO_ESC) lanca("bb"); lanca("teto"); }
        else for (const modo of [...(process.env.SO_ESC ? ["esc"] : ["bb", "esc"]), ...(process.env.DESCE_JUNTO ? ["desce"] : [])]) lanca(modo); });
      const ms = performance.now() - t0, d = m => m ? `${m.w ?? "-"}, ${m.ms.toFixed(0)} ms, ${m.info}` : "interrompido";
      console.log(`FINAL | ${nome} | ${A.length} | ${res.venc ? ({ bb: "busca comum", esc: "escada", desce: "descida" })[res.venc.modo] : "NINGUEM"} | ${res.venc ? res.venc.w : "-"} | ${ms.toFixed(0)} | ${d(res.fim.bb)} | ${d(res.fim.esc)}${process.env.DESCE_JUNTO ? ` | ${d(res.fim.desce)}` : ""}`); } })(); }
