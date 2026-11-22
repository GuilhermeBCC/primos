// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.ajudantes-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe dos ajudantes. Conta inteira, exata.
// A. torre (OrdLargeJ): no grupo (Z/2^(s+2))^* / +-1, volta curta (ordem <= J) so se J*(l+1) >= 2^(s+2).
// B. Behrend (noRel_image + HostThickOrbit): esfera escrita em base 4Ld nao tem relacao curta;
//    posta no circulo, com volta > 4L, qualquer janela de L passos ve no maximo dois marcados.
// C. Vandiver fraco (so o truque de CongruenceNumberRankThree / PropGK / CorGK):
//    um inteiro nao nulo limita a soma de todos os primos l; um segundo primo p' cobre l = p.
// Fora do modelo: por que Sha <= v_l(tr(Frob) - Eisenstein) (a parte funda: OneChar),
//    contar formas de U(3), os outros casos (II, III, V, Z), a existencia dos corpos.
'use strict';
let contas = 0, falhas = 0;
const q = { 'l menos um': 0, 'esquecer J': 0, 'sem esfera': 0, 'base pequena': 0, 'circulo curto': 0, 'so um primo': 0 };
const ok = b => { contas++; if (!b) falhas++; };

// A
for (let s = 1; s <= 10; s++) {
  const M = 2 ** (s + 2);
  for (let l = 3; l <= 2 * M + 1; l += 2) {
    let v = l % M, ord = 1;
    while (v !== 1 && v !== M - 1) { v = v * l % M; ord++; }
    ok(ord * (l + 1) >= M);
    if (ord * (l - 1) < M) q['l menos um']++;
    if (l + 1 < M) q['esquecer J']++;
  }
}

// B
const caixa = (S, d) => Array.from({ length: d ** S }, (_, x) => Array.from({ length: S }, (_, i) => Math.floor(x / d ** i) % d));
const num = (v, B) => v.reduce((r, x, i) => r + x * B ** i, 0);
function livre(T, L) {
  for (const a of T) for (const b of T) for (const c of T) {
    if (a === b || a === c || b === c) continue;
    for (let i = -L; i <= L; i++) for (let j = -L; j <= L; j++) if (i && j && i !== j && j * (b - a) === i * (c - a)) return false;
  }
  return true;
}
function esfera(S, d) {
  const g = new Map();
  for (const v of caixa(S, d)) { const k = v.reduce((r, x) => r + x * x, 0); g.set(k, (g.get(k) || []).concat([v])); }
  return [...g.values()];
}
for (let L = 2; L <= 4; L++) for (let S = 2; S <= 3; S++) for (let d = 2; d <= 5; d++) {
  const B = 4 * L * d;
  for (const g of esfera(S, d)) {
    ok(livre([...new Set(g.map(v => num(v, B)))], L));
    if (!livre([...new Set(g.map(v => num(v, 2)))], L)) q['base pequena']++;
  }
  if (!livre(caixa(S, d).map(v => num(v, B)), L)) q['sem esfera']++;
}
const mdc = (a, b) => b ? mdc(b, a % b) : a;
function piorJanela(T, n, L, h) {
  const m = new Uint8Array(n);
  for (const x of T) m[x % n] = 1;
  let pior = 0;
  for (let t = 0; t < n; t++) {
    let c = 0;
    for (let i = 0; i < L; i++) c += m[(t + i * h) % n];
    if (c > pior) pior = c;
  }
  return pior;
}
for (const [L, d] of [[3, 2], [3, 3], [4, 2]]) {
  const T = esfera(2, d).sort((a, b) => b.length - a.length)[0].map(v => num(v, 4 * L * d));
  const n = 4 * L * Math.max(...T) + 1;
  for (let h = 1; h < n; h++) if (n / mdc(h, n) > 4 * L) ok(piorJanela(T, n, L, h) <= 2);
}
// circulo curto: tres marcados livres de relacao curta, mas o circulo da a volta
for (let L = 3; L <= 4; L++) for (let n = 4 * L + 1; n <= 40; n++) for (let a = 1; a < n; a++) for (let b = a + 1; b < n; b++) {
  const T = [0, a, b];
  if (4 * L * b < n || !livre(T, L)) continue;
  for (let h = 1; h < n; h++) if (n / mdc(h, n) > 4 * L && piorJanela(T, n, L, h) > 2) { q['circulo curto']++; break; }
}

// C: tracos a (|a| <= 3p^e) contra Eisenstein p^(2e)+p^e+1
const abs = x => x < 0n ? -x : x;
function fatores(x) {
  const m = new Map();
  for (let d = 2n; d * d <= x; d++) while (x % d === 0n) { m.set(d, (m.get(d) || 0n) + 1n); x /= d; }
  if (x > 1n) m.set(x, (m.get(x) || 0n) + 1n);
  return m;
}
function pega(p, e, tracos) {
  const pe = p ** BigInt(e), val = new Map();
  let NN = 1n;
  for (const a of tracos) {
    const dif = abs(pe * pe + pe + 1n - a);
    NN *= dif;
    for (const [l, v] of fatores(dif)) val.set(l, (val.get(l) || 0n) + v);
  }
  return { NN, val, teto: (6n * pe * pe) ** BigInt(tracos.length) };
}
for (const [p, r] of [[7n, 11n], [11n, 7n], [13n, 7n], [7n, 13n]]) for (let e = 1; e <= 2; e++)
  for (let formas = 1; formas <= 4; formas++) for (let semente = 0n; semente < 30n; semente++) {
    const faz = pr => {
      const pe = pr ** BigInt(e);
      return pega(pr, e, Array.from({ length: formas }, (_, i) => (semente * 37n + BigInt(i) * 19n) % (6n * pe) - 3n * pe));
    };
    const P = faz(p), R = faz(r);
    ok(P.NN !== 0n && P.NN <= P.teto);
    let tudo = 1n;
    for (const l of new Set([...P.val.keys(), ...R.val.keys()])) {
      const vp = P.val.get(l) || 0n, vr = R.val.get(l) || 0n;
      tudo *= l ** (l === p ? vr : l === r ? vp : vp < vr ? vp : vr);
    }
    ok(tudo <= P.NN * R.NN);
    if (tudo > P.NN) q['so um primo']++;
  }
console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
