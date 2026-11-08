// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-diagrama
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme: desenvolver o caminho "um número por aresta, combinado" (remocao-ordem-2026-11-08.md §3d)
// para melhorar a busca. Versão C comprimida: o número de cada aresta tirada (u, v) é a regra "u e v não entram
// juntos". Aplicar as regras na ordem dos vértices dá um diagrama em camadas: o estado depois de decidir as
// posições 0..i-1 é o conjunto das posições futuras ainda permitidas, e estados iguais se FUNDEM (é isso que
// encolhe o número de 2^n − 1 bits). Se o estado é uma clique de G, a conta fecha com a linha |S| de Pascal (§3b).
// Ideias da literatura usadas como ferramenta: cota por coloração gulosa para podar estados, e diagrama
// "apertado" (largura máxima L, estados excedentes fundidos por união), que dá um teto para ω.
// Unidade: operação sobre uma palavra de 32 bits conta 1 (conjunto de n bits custa W = ceil(n/32)).
// Uso: node aresta-diagrama.js conferir
//      node aresta-diagrama.js largura "n;n;..."
//      node aresta-diagrama.js cota "n:p;..." [arquivos DIMACS ...]
const fs = require('fs'), path = require('path');
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const B1 = 1n, Z = 0n, M32 = 0xffffffffn, bit = i => B1 << BigInt(i);
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const pc = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
const nova = n => [...Array(n)].map(() => Array(n).fill(0));
const aleat = (n, p, s) => { const r = rng(s), a = nova(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) a[i][j] = a[j][i] = 1; return a; };
const fam = {
  'G(n,0.5)': (n, s) => aleat(n, .5, s), 'G(n,0.7)': (n, s) => aleat(n, .7, s), 'G(n,0.9)': (n, s) => aleat(n, .9, s),
  'Kn-emp': n => { const a = nova(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(j === i + 1 && i % 2 === 0)) a[i][j] = a[j][i] = 1; return a; },
  'Kn-C3s': n => { const a = nova(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) a[i][j] = a[j][i] = 1; return a; },
  'plantado': (n, s) => { const r = rng(s), a = nova(n), k = Math.floor(n / 3); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < .5 || j < k) a[i][j] = a[j][i] = 1; return a; },
};
// ---- ordens dos vértices (a "posição" das arestas) ----
function ordem(n, adj, tipo) {
  const g = v => adj[v].reduce((s, x) => s + x, 0), id = [...Array(n).keys()];
  if (tipo === 'indice') return id;
  if (tipo === 'grau-') return id.sort((a, b) => g(b) - g(a));               // grau em G decrescente
  if (tipo === 'grau+') return id.sort((a, b) => g(a) - g(b));               // grau em G crescente
  // 'rcm': Cuthill-McKee reverso no grafo H das arestas tiradas: deixa as regras curtas (u e v perto na ordem)
  const h = v => n - 1 - g(v), visto = Array(n).fill(false), out = [];
  for (const r of id.slice().sort((a, b) => h(a) - h(b))) { if (visto[r]) continue; visto[r] = true; const fila = [r];
    while (fila.length) { const u = fila.shift(); out.push(u);
      const viz = id.filter(w => w !== u && !adj[u][w] && !visto[w]).sort((a, b) => h(a) - h(b)); for (const w of viz) { visto[w] = true; fila.push(w); } } }
  return out.reverse();
}
// ---- o diagrama ----
class Teto extends Error {}
function diagrama(n, adj, ord, o = {}) {
  const W = (n + 31) >>> 5, lista = !!o.lista, L = o.larg || Infinity, capNos = o.capNos || 3e6; let ops = 0;
  const NF = ord.map(u => ord.reduce((m, w, j) => w !== u && adj[u][w] ? m | bit(j) : m, Z));
  const ehClique = S => { let x = S; while (x) { const v = baixo(x); ops += 2 * W; x &= ~bit(v); if (x & ~NF[v]) return false; } return true; };
  const cota = S => { let U = S, k = 0; while (U) { k++; let Q = U; ops += W; while (Q) { const v = baixo(Q); ops += 3 * W; Q &= ~NF[v] & ~bit(v); U &= ~bit(v); } } return k; };
  const pascal = t => { const r = [1n]; for (let j = 1; j <= t; j++) r.push(r[j - 1] * BigInt(t - j + 1) / BigInt(j)); return r; };
  let best = o.best0 || 0, nos = 1, largMax = 1; const fim = [];
  const fecha = (S, val) => { const t = pc(S); ops += W; if (val.w + t > best) best = val.w + t;
    if (lista) { const r = pascal(t); for (let k = 0; k < val.c.length; k++) if (val.c[k]) for (let j = 0; j <= t; j++) fim[k + j] = (fim[k + j] || 0n) + val.c[k] * r[j]; } };
  let camada = new Map([[(B1 << BigInt(n)) - B1, lista ? { w: 0, c: [1n] } : { w: 0 }]]);
  for (let i = 0; i < n && camada.size; i++) {
    const prox = new Map(), bi = bit(i);
    const junta = (S, w, c) => { ops += W; const v = prox.get(S);
      if (!v) prox.set(S, lista ? { w, c } : { w });
      else { if (w > v.w) v.w = w; if (lista) for (let k = 0; k < c.length; k++) v.c[k] = (v.c[k] || 0n) + c[k]; } };
    for (const [S, val] of camada) {
      if (o.pascal && ehClique(S)) { fecha(S, val); continue; }
      if (o.poda && val.w + cota(S) <= best) continue;
      const S0 = S & ~bi; ops += W;
      if (S & bi) { const S1 = S0 & NF[i]; ops += W; junta(S1, val.w + 1, lista ? [0n, ...val.c] : null); }
      junta(S0, val.w, lista ? val.c.slice() : null);
    }
    let arr = null;
    if (prox.size > L) {           // diagrama apertado: fica com os L − 1 de maior w, funde o resto por união
      arr = [...prox].sort((a, b) => b[1].w - a[1].w); let U = Z, w = 0;
      for (const [S, v] of arr.slice(L - 1)) { U |= S; ops += W; if (v.w > w) w = v.w; }
      prox.clear(); for (const [S, v] of arr.slice(0, L - 1)) prox.set(S, v);
      const k = prox.get(U); if (k) { if (w > k.w) k.w = w; } else prox.set(U, { w });
    }
    nos += prox.size; if (prox.size > largMax) largMax = prox.size; if (nos > capNos) throw new Teto();
    camada = prox;
  }
  for (const [S, val] of camada) fecha(S, val);
  return { omega: best, lista: fim, nos, largMax, ops };
}
// ---- referências ----
function bruta(n, adj) { const a = Array(n + 1).fill(0n);
  for (let S = 0; S < 2 ** n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(i); let ok = true;
    for (let x = 0; x < v.length && ok; x++) for (let y = x + 1; y < v.length; y++) if (!adj[v[x]][v[y]]) { ok = false; break; } if (ok) a[v.length]++; }
  return a; }
function bbmc(n, adj) {   // o "nosso BBMC" das notas anteriores (grau decrescente, coloração em todo nó), mesma unidade
  const W = (n + 31) >>> 5; let ops = 0, best = 0, nos = 0;
  const ord = ordem(n, adj, 'grau-'), N = ord.map(u => ord.reduce((m, w, j) => w !== u && adj[u][w] ? m | bit(j) : m, Z));
  const desce = (P, tam) => { nos++; if (tam > best) best = tam; const vs = [], cor = []; let U = P, k = 0;
    while (U) { k++; let Q = U; ops += W; while (Q) { const v = baixo(Q); ops += 3 * W; Q &= ~N[v] & ~bit(v); U &= ~bit(v); vs.push(v); cor.push(k); } }
    let R = P; for (let i = vs.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = vs[i]; ops += 2 * W; desce(R & N[v], tam + 1); R &= ~bit(v); } };
  desce((B1 << BigInt(n)) - B1, 0); return { omega: best, ops, nos }; }
function guloso(n, adj) { const ord = ordem(n, adj, 'grau-'); const S = []; for (const v of ord) if (S.every(u => adj[u][v])) S.push(v); return S.length; }
function lerDimacs(arq) { const buf = fs.readFileSync(arq); let n = 0, a;
  if (arq.endsWith('.b')) { const nl = buf.indexOf(10), Lp = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + Lp).toString();
    n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); a = nova(n); let q = nl + 1 + Lp;
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7))) a[i][j] = a[j][i] = 1; q += (i >> 3) + 1; } }
  else for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/); if (t[0] === 'p') { n = Number(t[2]); a = nova(n); } else if (t[0] === 'e' && t[1] !== t[2]) a[t[1] - 1][t[2] - 1] = a[t[2] - 1][t[1] - 1] = 1; }
  return { n, a }; }
// ---- modos ----
const ORDENS = ['indice', 'grau-', 'grau+', 'rcm'];
const modo = process.argv[2];
if (modo === 'conferir') {
  let ok = 0, tot = 0, okC = 0;
  for (let n = 1; n <= 14; n++) for (const f of Object.values(fam)) for (let s = 1; s <= 2; s++) { const adj = f(n, n * 53 + s), ref = bruta(n, adj);
    const om = ref.reduce((m, x, k) => x ? k : m, 0);
    for (const t of ORDENS) { const ord = ordem(n, adj, t);
      for (const pascal of [false, true]) { tot++; const r = diagrama(n, adj, ord, { lista: true, pascal });
        if (r.omega === om && ref.every((x, k) => x === (r.lista[k] || 0n))) ok++; else console.log('ERRO lista', n, t, pascal); }
      tot++; const p = diagrama(n, adj, ord, { poda: true, pascal: true, best0: guloso(n, adj) }); if (p.omega === om) ok++; else console.log('ERRO poda', n, t);
      for (const L of [1, 2, 4]) { tot++; const c = diagrama(n, adj, ord, { larg: L }); if (c.omega >= om) { ok++; okC++; } else console.log('ERRO cota', n, t, L, c.omega, om); } } }
  console.log('conferencia: certo em', ok, 'de', tot, '(lista por tamanho e omega contra forca bruta, n=1..14; cota apertada >= omega em', okC, 'casos)');
} else if (modo === 'largura') {
  const ns = (process.argv[3] || '20;30;40').split(';').map(Number);
  console.log('n | grafo | omega | 2^n | ordem | nos exato | largura max | nos exato+Pascal | nos com poda | ops com poda | nos BBMC | ops BBMC');
  for (const n of ns) for (const [nome, f] of Object.entries(fam)) { const adj = f(n, n * 31 + 1), b = bbmc(n, adj), g0 = guloso(n, adj);
    for (const t of ORDENS) { const ord = ordem(n, adj, t); let e = '>cap', lm = '>cap', ep = '>cap', pd = '>cap', po = '>cap';
      try { const r = diagrama(n, adj, ord, {}); e = r.nos; lm = r.largMax; } catch (x) { if (!(x instanceof Teto)) throw x; }
      try { ep = diagrama(n, adj, ord, { pascal: true }).nos; } catch (x) { if (!(x instanceof Teto)) throw x; }
      try { const r = diagrama(n, adj, ord, { pascal: true, poda: true, best0: g0 }); pd = r.nos; po = r.ops; if (r.omega !== b.omega) console.log('DIVERGE', n, nome, t); } catch (x) { if (!(x instanceof Teto)) throw x; }
      console.log(`${n} | ${nome} | ${b.omega} | ${2 ** n} | ${t} | ${e} | ${lm} | ${ep} | ${pd} | ${po} | ${b.nos} | ${b.ops}`); } }
} else if (modo === 'lista') {   // crescimento do diagrama exato com a lista por tamanho inteira
  const casos = (process.argv[3] || '40:0.9').split(';').map(s => s.split(':').map(Number));
  console.log('n | p | omega | ordem | nos (lista+Pascal) | largura max | ops | total de cliques | 2^(n/2)');
  for (const [n, p] of casos) { const adj = aleat(n, p, n * 31 + 1);
    for (const t of ['grau+', 'rcm']) { let lin = '>cap';
      try { const r = diagrama(n, adj, ordem(n, adj, t), { lista: true, pascal: true });
        lin = `${r.omega} | ${t} | ${r.nos} | ${r.largMax} | ${r.ops} | ${r.lista.slice(1).reduce((s, x) => s + (x || 0n), 0n)}`; }
      catch (x) { if (!(x instanceof Teto)) throw x; lin = `? | ${t} | >3e6 | | |`; }
      console.log(`${n} | ${p} | ${lin} | ${2 ** (n / 2)}`); } }
} else if (modo === 'cota') {
  const casos = [];
  for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, aleat(n, p, n * 31 + 1)]); }
  for (const arq of process.argv.slice(4)) { const { n, a } = lerDimacs(arq); casos.push([path.basename(arq), n, a]); }
  console.log('grafo | n | omega | cota cores (raiz) | ordem | ' + [16, 64, 256, 1024].map(L => `cota diagrama L=${L} (ops)`).join(' | '));
  for (const [nome, n, adj] of casos) { const b = bbmc(n, adj), N = (B1 << BigInt(n)) - B1;
    const ordG = ordem(n, adj, 'grau-'), NF = ordG.map(u => ordG.reduce((m, w, j) => w !== u && adj[u][w] ? m | bit(j) : m, Z));
    let U = N, k = 0; while (U) { k++; let Q = U; while (Q) { const v = baixo(Q); Q &= ~NF[v] & ~bit(v); U &= ~bit(v); } }
    for (const t of ['grau-', 'grau+', 'rcm']) { const ord = ordem(n, adj, t);
      const cs = [16, 64, 256, 1024].map(L => { const r = diagrama(n, adj, ord, { larg: L, capNos: 1e9 }); return `${r.omega} (${r.ops})`; });
      console.log(`${nome} | ${n} | ${b.omega} | ${k} | ${t} | ${cs.join(' | ')}`); } }
} else console.log('uso: conferir | largura "n;..." | cota "n:p;..." [arquivos DIMACS]');
