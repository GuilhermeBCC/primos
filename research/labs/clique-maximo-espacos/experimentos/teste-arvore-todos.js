// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-arvore-todos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
// Confere a "Árvore de todos os cliques" da página cliques-duas-cores.html, pedida pelo Guilherme em 2026-10-31
// porque a árvore de fileiras não mostra os cliques com buraco (no K4, 7 = {1,2,4} e 8 = {1,3,4}). Para cada grafo:
// (1) a linha K_m tem C(n,m) nós; (2) os índices são 0 … 2^n − n − 2, sem repetir e sem faltar, e batem com a
// contagem lexicográfica (arestas primeiro); (3) cada nó de m ≥ 3 vértices liga nos seus m filhos;
// (4) a primeira linha, de cima para baixo, com clique de uma cor só tem tamanho max(ω azul, ω vermelho) da força bruta;
// (5) ligações da mesma linha: da linha dos triângulos para cima, cada nó tem m·(n−m) vizinhos que trocam um
// vértice, a aresta da ligação é {a,b} dos vértices trocados, e na linha K_m cada aresta do K_n aparece C(n−2, m−1)
// vezes; na última linha (m = 2) não há ligação; com "todas" marcado, o desenho tem um número de aresta por ligação;
// (6) no 3D, nos formatos cone e soma, a menor distância entre dois nós é impressa e precisa passar de 0,3.
// atualizado_em 2026-10-31: (5) e (6) acrescentados junto com as abas e o 3D (versão 29 da página); versão 30: sem
// ligação na última linha, número em toda ligação, formato cone; versão 33: (7) escolhendo um nó de 3 vértices, ficam
// apagados (class "longe") todos os nós menos ele, os 3 filhos, os n−3 pais e os 3·(n−3) vizinhos da mesma linha;
// versão 35: (8) com esse nó escolhido e a caixa K3 desligada, o 3D não tem nenhum nó de 3 vértices nem ligação que
// toque neles, e há uma caixa por camada (n − 1); versão 38: (9) em todo nó, produto dos primos da cor mod produto
// dos primos do clique cheio dá 0 exatamente quando o nó é clique daquela cor.
// Uso: node teste-arvore-todos.js cliques-duas-cores.html
const fs = require("fs");
const js = fs.readFileSync(process.argv[2], "utf8").split("<script>")[1].split("</script>")[0];
const topo = js.slice(0, js.indexOf("(() => {")), fonte = js.slice(js.indexOf("  // Árvore de todos os cliques"), js.indexOf("\n  function render() {"));
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const sub = x => String(x);
const C = (n, k) => { if (k < 0 || k > n) return 0; let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return Math.round(x); };
const comb = (n, k) => { const o = []; (function rec(s, c) { if (c.length === k) { o.push(c.join(",")); return; } for (let v = s; v <= n; v++) rec(v + 1, [...c, v]); })(1, []); return o; };
function grafo(n, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const b0 = Array(n).fill(0), b1 = Array(n).fill(0), col = [...Array(n)].map(() => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const c = rnd() < 0.5 ? 0 : 1; col[i][j] = col[j][i] = c; (c ? b1 : b0)[i] |= 1 << j; (c ? b1 : b0)[j] |= 1 << i; }
  return { adj: [b0, b1], col };
}
const omega = (n, adj) => { let w = 0; for (let T = 1; T < 1 << n; T++) { let ok = true; for (let v = 0; v < n && ok; v++) if (T >> v & 1) { const r = T & ~(1 << v); if ((adj[v] & r) !== r) ok = false; } if (ok) w = Math.max(w, pop(T)); } return w; };
let falhou = false;
const casos = [[4, null], [5, null]];
for (const n of [4, 5, 6, 7, 8]) for (const sem of [1, 2, 3]) casos.push([n, sem]);
for (const [n, sem] of casos) {
  const g = sem ? grafo(n, sem * 7919 + n) : { adj: [[...Array(n).keys()].map(v => ((1 << n) - 1) & ~(1 << v)), Array(n).fill(0)], col: [...Array(n)].map(() => Array(n).fill(0)) };
  const els = {}, el = id => (els[id] ||= { setAttribute() {}, innerHTML: "", textContent: "" });
  const r = new Function("n", "pop", "sub", "$", "hl", "A", "col", "NAME", `${topo}; ${fonte}; drawTodos(A); const svg1 = $("aSvg").innerHTML, tit1 = $("aTitle").textContent; hl = [...nosA.values()].find(w => w.m === 3) || null; drawTodos(A); esconde3.add(3); draw3D(); return { nosA, viz: vizinhosLinha, p3: posicoes3D("cone"), p3s: posicoes3D("soma"), svg: svg1, tit: tit1, svgSel: $("aSvg").innerHTML, e3: $("eSvg").innerHTML, caixas: $("eCamadas").innerHTML, porMod };`)(n, pop, sub, el, null, { adj: g.adj }, g.col, ["azul", "vermelho"]);
  const nos = [...r.nosA.values()];
  const porLinha = [...Array(n + 1).keys()].filter(m => m >= 2).every(m => nos.filter(w => w.m === m).length === C(n, m));
  const idx = nos.map(w => w.idx).sort((a, b) => a - b), seq = idx.every((v, i) => v === i) && idx.length === 2 ** n - n - 1;
  const ordem = []; for (let k = 2; k <= n; k++) ordem.push(...comb(n, k));
  const lex = nos.every(w => ordem.indexOf(w.vs.join(",")) === w.idx);
  const ligas = (r.svg.match(/<path class="tedge f/g) || []).length, ligasEsp = nos.reduce((a, w) => a + (w.m > 2 ? w.m : 0), 0);
  const w = Math.max(omega(n, g.adj[0]), omega(n, g.adj[1])), primeira = +(/primeira linha com clique de uma cor só é K(\d+)/.exec(r.tit) || [])[1];
  let vizOk = true; const usoAresta = new Map();
  for (const no of nos) {
    const V = r.viz(no);
    if (V.length !== (no.m >= 3 ? no.m * (n - no.m) : 0)) vizOk = false;
    for (const l of V) {
      const sai = no.vs.filter(v => !l.f.vs.includes(v)), entra = l.f.vs.filter(v => !no.vs.includes(v));
      if (sai.length !== 1 || entra.length !== 1 || [sai[0], entra[0]].sort((a, b) => a - b).join() !== l.e.join() || ordem.indexOf(l.e.join(",")) !== l.id) vizOk = false;
      if (l.f.T > no.T) { const k = no.m + ":" + l.id; usoAresta.set(k, (usoAresta.get(k) || 0) + 1); }
    }
  }
  for (let m = 3; m < n; m++) for (let id = 0; id < C(n, 2); id++) if (usoAresta.get(m + ":" + id) !== C(n - 2, m - 1)) vizOk = false;
  if ([...usoAresta.keys()].some(k => k.startsWith("2:"))) vizOk = false;
  let ligLinhaEsp = 0; for (let m = 3; m < n; m++) ligLinhaEsp += C(n, m) * m * (n - m) / 2;
  const numeros = (r.svg.match(/<g data-e=/g) || []).length;
  const dist = P => { const pts = [...P.values()]; let d = Infinity; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) d = Math.min(d, Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], pts[i][2] - pts[j][2])); return d; };
  const dmin = dist(r.p3), dminS = dist(r.p3s);
  const longeTem = (r.svgSel.match(/<g class="longe" data-a=/g) || []).length, longeEsp = n >= 4 ? nos.length - (1 + 3 + (n - 3) + 3 * (n - 3)) : 0;
  // (8) camada K3 desligada no 3D, com um nó de 3 vértices escolhido: nenhum nó de 3 vértices, e só as ligações
  // que não tocam a camada (pai–filho de m ≥ 5; mesma linha de 4 ≤ m < n)
  const nos3 = [...r.e3.matchAll(/data-a="(\d+)"/g)].map(x => +x[1]), sem3 = nos3.every(T => pop(T) !== 3) && nos3.length === nos.length - C(n, 3);
  let pf3 = 0, ml3 = 0; for (let m = 5; m <= n; m++) pf3 += C(n, m) * m; for (let m = 4; m < n; m++) ml3 += C(n, m) * m * (n - m) / 2;
  const pfTem = (r.e3.match(/<path class="tedge f/g) || []).length, mlTem = (r.e3.match(/ data-e=/g) || []).length, caixas = (r.caixas.match(/type="checkbox"/g) || []).length;
  // (9) mod: para todo nó, produto da cor mod valor do clique cheio = 0 exatamente quando o nó é clique daquela cor
  const modOk = nos.every(w => { const md = r.porMod(w.T); return [0, 1].every(c => (md.resto[c] === 0n) === (w.c === c || (w.m === 2 && g.col[w.vs[0] - 1][w.vs[1] - 1] === c))); });
  const camOk = sem3 && pfTem === pf3 && mlTem === ml3 && caixas === n - 1;
  const ok = modOk && camOk && longeTem === longeEsp && porLinha && seq && lex && ligas === ligasEsp && primeira === w && vizOk && numeros === ligLinhaEsp && dmin > 0.3 && dminS > 0.3;
  if (!ok) falhou = true;
  console.log(`${sem ? `n=${n} semente ${sem}` : `K${n} completo`}`.padEnd(18) + ` | nós=${nos.length} por_linha=${porLinha ? "C(n,m)" : "ERRADO"} índices_0..${2 ** n - n - 2}=${seq ? "sim" : "NÃO"} lex=${lex ? "sim" : "NÃO"} | ligações=${ligas} esperado=${ligasEsp} | primeira linha K${primeira} ω=${w} | mesma_linha=${vizOk ? "ok" : "ERRADO"} números=${numeros} esperado=${ligLinhaEsp} | apagados_ao_escolher=${longeTem} esperado=${longeEsp} | sem_K3: nós=${nos3.length} pai_filho=${pfTem}/${pf3} mesma_linha=${mlTem}/${ml3} caixas=${caixas} ${camOk ? "ok" : "ERRADO"} | mod=${modOk ? "ok" : "ERRADO"} | 3D_dist_min cone=${dmin.toFixed(3)} soma=${dminS.toFixed(3)} | ${ok ? "PASSOU" : "FALHOU"}`);
}
console.log(falhou ? "FALHOU" : "PASSOU");
process.exit(falhou ? 1 : 0);
