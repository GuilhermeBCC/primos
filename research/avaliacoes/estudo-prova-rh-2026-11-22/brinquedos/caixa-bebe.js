// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.caixa-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe de tensor_closed, parte HerrExtensionClass. Conta inteira, exata.
// A. dedo-duro (locR): x0 * prod_c (x0^(q-1) - xc^(q-1)) so nao zera na reta (1,0,...,0). Chaves: kWkey e kSkey zeram na reta.
// B. conserto (t44): se L mexe certo no primeiro digito, corrige digito a digito ate p^c.
// C. caixa = produto de pedacos: prod(1 - k_j) >= 1 - soma k_j (shareProd).
// D. erro bem fundo nao estraga: diagonal + p^c*lixo ainda se desfaz pagando o maior expoente (factors_of_perturb).
// Fora do modelo: Witt, reticulado, contagem dos blocos (kapP), de onde saem os blocos padrao.
'use strict';
let contas = 0, falhas = 0;
const q = { 'dedo-duro sem um fator': 0, 'chave sem potencia': 0, 'conserto um passo a menos': 0, 'pior pedaco em vez de soma': 0, 'erro raso': 0 };
const mod = (a, m) => ((a % m) + m) % m;
const pot = (a, e, m) => { let r = 1; a = mod(a, m); for (; e; e = Math.floor(e / 2)) { if (e % 2) r = r * a % m; a = a * a % m; } return r; };
const vetores = (p, k) => Array.from({ length: p ** k }, (_, n) => Array.from({ length: k }, (_, i) => Math.floor(n / p ** i) % p));

// A
for (const p of [2, 3, 5, 7]) for (const k of [2, 3]) {
  const todos = vetores(p, k).filter(v => v.some(Boolean));
  for (const x of todos) {
    const fator = c => pot(x[0], p - 1, p) - pot(x[c], p - 1, p);
    let R = x[0]; for (let c = 1; c < k; c++) R = mod(R * fator(c), p);
    const naReta = x.slice(1).every(v => v === 0);
    contas++;
    if ((R !== 0) !== naReta) falhas++;
    let menos = x[0]; for (let c = 1; c < k - 1; c++) menos = mod(menos * fator(c), p);
    if ((menos !== 0) !== naReta) q['dedo-duro sem um fator']++;
    for (let l = 1; l < p; l++) {
      const y = x.map(v => l * v % p);
      for (let c = 1; c < k; c++) {
        contas++;
        if (mod(y[c] * pot(x[0], p, p) - y[0] * pot(x[c], p, p), p)) falhas++;
        if (mod(y[c] * pot(x[0], 2, p) - y[0] * pot(x[c], 2, p), p)) q['chave sem potencia']++;
      }
    }
    for (const z of todos) {
      if (mod(z.reduce((s, v, i) => s + v * x[i], 0), p)) continue;
      contas++;
      if (mod(z.reduce((s, v, i) => s + v * pot(x[i], p, p), 0), p)) falhas++;
    }
  }
}

// B e D: matrizes pequenas
const ap = (M, v) => M.map(l => l[0] * v[0] + l[1] * v[1]);
for (const p of [2, 3, 5]) for (let c = 1; c <= 4; c++) for (const N of vetores(p, 4)) {
  const L = [[1 + p * N[0], p * N[1]], [p * N[2], 1 + p * N[3]]], P = p ** c;
  for (const s of vetores(p, 2)) {
    const alvo = [s[0] + 1, s[1]];
    let F = [0, 0], antes = F;
    for (let n = 0; n < c; n++) { antes = F; const LF = ap(L, F); F = F.map((f, i) => mod(f + alvo[i] - LF[i], P)); }
    contas++;
    if (ap(L, F).some((v, i) => mod(v - alvo[i], P))) falhas++;
    if (ap(L, antes).some((v, i) => mod(v - alvo[i], P))) q['conserto um passo a menos']++;
  }
  for (let a = 0; a <= c; a++) for (let b = 0; b <= c; b++) {
    const B = [[p ** a + P * N[0], P * N[1]], [P * N[2], p ** b + P * N[3]]];
    let det = B[0][0] * B[1][1] - B[0][1] * B[1][0], v = 0;
    let ok = det !== 0;
    if (ok) {
      while (det % p === 0) { det /= p; v++; }
      ok = B.flat().every(x => x * p ** Math.max(a, b) % p ** v === 0);
    }
    if (a < c && b < c) { contas++; if (!ok) falhas++; } else if (!ok) q['erro raso']++;
  }
}

// C
for (let r = 1; r <= 6; r++) for (const n of [2, 3, 4]) for (const bons of vetores(r + 1, n)) {
  const total = r ** n, cheios = bons.reduce((a, b) => a * b, 1), buracos = bons.map(g => r - g);
  const unidade = r ** (n - 1);
  contas++;
  if (cheios < total - buracos.reduce((a, b) => a + b, 0) * unidade) falhas++;
  if (cheios < total - Math.max(...buracos) * unidade) q['pior pedaco em vez de soma']++;
}
console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
