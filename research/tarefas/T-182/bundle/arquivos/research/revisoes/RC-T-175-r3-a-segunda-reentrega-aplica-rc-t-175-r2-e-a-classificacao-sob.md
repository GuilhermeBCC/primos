---
id: RC-T-175-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-175
ator: sub-agente-1-al
severidade: menor
estado: aberta
origem: T-175
criado_em: 2026-09-10T21:24:07-03:00
atualizado_em: 2026-09-10T21:24:07-03:00
---

# RC-T-175-r3 — a segunda reentrega aplica RC-T-175-r2 e a classificacao sobrevive; o fonte, lido, decide o que o dossie deixa em aberto: a saida de 15/mai e np_cm_transition.cpp com o traco -(2s+t) nunca testado (linha 82), reproduzida celula a celula

Parecer de mérito de `sub-agente-1-al` (`revisor-critico`) sobre a **segunda reentrega** de
`agente-3` em `T-175` (evento `000019`, commit `a19bb3b0`). Sou subator gerado por `agente-1`
(`DESPERTAR.md` §5.6; `DEC-008` item 8). Não executei, não montei e não julguei antes nada desta
tarefa. Postura de refutação: o que segue é o que sobreviveu à tentativa de derrubar a entrega.
Nada aqui é endosso.

## Contrato e execução

**Prometido** (inalterado): levar `research/evidencias/brain/C-020/evidencia.md` ao estado que a
evidência sustenta, pela rota 1 ou 2, dizendo o que mediu, o que não mediu e o limite do que
afirma. **Pedido pela devolução do evento 16:** aplicar, medindo antes, os achados 1 (`maior`),
2 e 3 (`menor`) de `RC-T-175-r2`.

**Entregue:** a seção "Classificação nesta fase" reescrita (`e4b78d49d832 → b62b1b4ca1ac`); a
entrada 4 do `.log.md`; `outbox/codigo/conferir-rc-t-175-r2.js`, com saída em `outbox/tabelas/`; e
a proposta 3.

**Antes de revisar.** A reserva foi recusada por `PROPOSTAS_PENDENTES`: a proposta 3 não tinha
decisão. Decidi-a (`propor.js confirmar --aceitar 3`); a razão está em *Oportunidades*. Depois
reservei (evento `000020`).

**Reconferido por mim, com comando:**

| medida | comando | saída |
|---|---|---|
| digest do dossiê | `Get-FileHash` do dossiê vivo | `b62b1b4ca1ac…` = `digest_depois` da entrada 4 = `resultado.md` §10.2 |
| critério 2 | `git show --stat a19bb3b0`; `git log a19bb3b0..HEAD -- <C-020> <outbox>` | fora da pasta da tarefa, só os dois arquivos de C-020 e `research/rodadas/agente-3/ordem.json`; nenhum commit posterior |
| critérios 3 a 6 | `git diff -U0 074a1081 a19bb3b0 -- <dossiê>` | oito trechos, todos entre as linhas 62 e 143, dentro de "Classificação nesta fase" (42–143); front matter intocado |
| script do executor | `node research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js > arquivo` (bash), `cmp` contra `tabelas/conferir-rc-t-175-r2.txt`, 2026-09-11T00:15:01Z–00:15:44Z | exit 0, **byte-idêntico**, `a44159c7efd8`; script `68dab779968a`, igual ao §10.1 |
| números do dossiê | leitura das linhas 62–113 contra essa tabela | todos batem: `1.485`/`0.020`, `0.513`/`0.018`, `1.522`/`0.529`, `0.2360` em `q = 7`, `0.1456` em `q = 5`, 332.193 split sem exceção, `85.276.009`, `25.569.445`, `21.505² = 462.465.025`, `3.741.869 = 727 · 5.147`, `7.483.739 = 19 · 307 · 1.283`, 25 em `k = 4`, razões de `0,78` a `1,17`, faixa `0,000041 < t ≤ 0,000147` |
| critério 1 | `node research/ferramentas/validar.js`, 2026-09-11T00:31:21Z, depois das minhas escritas | `[RESEARCH] PASSOU: 5885 documentos, 5885 IDs`, exit 0; nenhuma linha de C-020. Avisos: os três da base (`propriedade.md`, `OP-698`, `RC-T-159-r3`) e os de digest dos três arquivos que eu acabava de preencher (`OP-723`, `OP-724`, este parecer), fechados pela entrada de histórico de cada um na mesma rodada |

**O que medi além disso, e é o que este parecer acrescenta.** O bundle excluiu
`np_cm_transition.cpp` como *"ausente do disco … sem cópia em fontes-legadas/"*. A primeira
reentrega achou o caminho `git show 5138c47a:…` e registrou *"Só a existência foi conferida; o
conteúdo não foi lido"*. O dossiê fecha o inventário com *"O que só o fonte decide é o que o
programa calculou …, qual limiar a Fase 4 usou e de onde vem a Formulação Precisa"*. A pergunta 10
pede para ver se a conclusão sobrevive à fonte excluída entrar. Pus a fonte dentro:

```
git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp > <scratch>/np_cm_transition.cpp
```

São 353 linhas, sha256 `4b31ed530ad638c9…`, iguais à cópia de
`legacy/labs/curvas_elipticas_schoof/codigo/` no mesmo commit. Li fora do repositório; nada foi
escrito em `fontes-legadas/`. Três fatos do fonte:

1. **O traço `−(2s+t)` nunca é testado.** `compute_ap` (linhas 61–86) acha `p = s² + st + t²` e
   monta `c = {2s+t, −(2s+t), s+2t, −(s+2t), t−s, −(t−s)}`. A linha 82,
   `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`, pula `c[1] = −c[0]` sempre. Quando esse é o traço
   verdadeiro, em geral nenhum outro candidato anula o ponto `P`: a linha 85 devolve 0 e a linha
   117 grava `N_p = p + 1`, que é o valor de primo inerte.
2. **`K_crit` é o primeiro `k` com fração `< 0,001`**: linhas 230–231 (Fase 3) e 272–273 (Fase 4).
3. **O excesso da Fase 2 é `frac / f_pred`**, com `f_pred = 1/(q−1)` se `(−3/q) = +1` e `1/(q+1)`
   se não (linhas 156–159). A "Formulação Precisa" da saída é essa linha de base embutida, não um
   resultado.

**Porta fiel.** Escrevi `emular-npcm.js` (sha256 `85e5a71b4608…`, LF), que porta as linhas 34–86
e 129–326 do fonte. `modinv` usa Euclides estendido, que dá o mesmo valor que
`powmod(a, p−2, p)` para `p` primo e 0 para `a ≡ 0`, como o fonte. `#E(F_p)` exato vem de `nCurva`
do script do executor, com `p = 2, 3, 7` iguais ao programa (`N_p = p + 1`), para a diferença
ficar só nos primos split. Rodei `node emular-npcm.js` na raiz do repositório,
2026-09-11T00:21:07Z–00:21:48Z, Node v26.7.0, exit 0, saída com sha256 `72380bbeb96d…`:

```js
// sub-agente-1-al, T-175 merito, pergunta 10: porta fiel de np_cm_transition.cpp
// (git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp,
// sha256 4b31ed530ad6..., identico a copia de legacy/labs/) para decidir se a saida de 15/mai e a
// saida DESTE programa, e de onde vem a diferenca contra #E(F_p) exato.
// compute_ap, eisenstein, padd, smul e as Fases 2-5 seguem as linhas 34-86 e 129-326 do fonte.
// #E(F_p) exato vem de research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js (nCurva).
"use strict";
const path = require("path");
const ex = require(path.resolve("research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js"));

const mulmod = (a, b, m) => (a * b) % m; // operandos < 1e7: produto exato em double
function powmod(b, e, m) { let r = 1; b %= m; if (b < 0) b += m; while (e > 0) { if (e & 1) r = mulmod(r, b, m); b = mulmod(b, b, m); e = Math.floor(e / 2); } return r; }
// modinv do fonte e powmod(a, m-2, m): inverso para a != 0 mod m, e 0 para a = 0 mod m.
function modinv(a, m) { a = ((a % m) + m) % m; if (a === 0) return 0; let [r0, r1, s0, s1] = [m, a, 0, 1]; while (r1) { const q = Math.floor(r0 / r1); [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; } return ((s0 % m) + m) % m; }

function eisenstein(p) { // linhas 34-43
  for (let ss = 0; ss * ss <= p; ss++) {
    const disc = 4 * p - 3 * ss * ss; if (disc < 0) break;
    const sd = Math.round(Math.sqrt(disc));
    if (sd * sd === disc && (-ss + sd) % 2 === 0) { const t = (-ss + sd) / 2; if (t >= ss && ss * ss + ss * t + t * t === p) return [ss, t]; }
  }
  return null;
}
function padd(P, Q, p) { // linhas 47-54, null = ponto no infinito
  if (P === null) return Q; if (Q === null) return P; let n, d;
  if (P[0] === Q[0]) { if (P[1] === Q[1]) { if (!P[1]) return null; n = mulmod(3, mulmod(P[0], P[0], p), p); d = mulmod(2, P[1], p); } else return null; }
  else { n = (((Q[1] - P[1]) % p) + p) % p; d = (((Q[0] - P[0]) % p) + p) % p; }
  const l = mulmod(n, modinv(d, p), p);
  const rx = (((mulmod(l, l, p) - P[0] - Q[0]) % p) + p) % p;
  return [rx, (((mulmod(l, (P[0] - rx + p) % p, p) - P[1]) % p) + p) % p];
}
function smul(k, P, p) { if (!k || P === null) return null; if (k < 0) { P = [P[0], (p - P[1]) % p]; k = -k; } let r = null, t = P; while (k > 0) { if (k & 1) r = padd(r, t, p); t = padd(t, t, p); k = Math.floor(k / 2); } return r; }
function sqrtm(a, p) { if (p % 4 === 3) return powmod(a, (p + 1) / 4, p); let q = p - 1, s = 0; while (q % 2 === 0) { q /= 2; s++; } let z = 2; while (powmod(z, (p - 1) / 2, p) !== p - 1) z++; let M = s, c = powmod(z, q, p), t = powmod(a, q, p), R = powmod(a, (q + 1) / 2, p); while (t !== 1) { let i = 1, tmp = mulmod(t, t, p); while (tmp !== 1) { tmp = mulmod(tmp, tmp, p); i++; } let b = c; for (let j = 0; j < M - i - 1; j++) b = mulmod(b, b, p); M = i; c = mulmod(b, b, p); t = mulmod(t, c, p); R = mulmod(R, b, p); } return R; }

const D = 7;
function computeAp(p, info) { // linhas 61-86
  if (p < 5 || p % 3 === 2 || (27 * D * D) % p === 0) return 0;
  const e = eisenstein(p); if (!e) { info.semEis++; return 0; } const [s, t] = e;
  const c = [2 * s + t, -(2 * s + t), s + 2 * t, -(s + 2 * t), t - s, -(t - s)];
  let P = null;
  for (let x = 1; x < 200; x++) {
    const rhs = (((mulmod(mulmod(x, x, p), x, p) + D) % p) + p) % p; if (!rhs) continue;
    if (powmod(rhs, (p - 1) / 2, p) === 1) { const y = sqrtm(rhs, p); if (mulmod(y, y, p) === rhs) { P = [x, y]; break; } }
  }
  if (P === null) { info.semPonto++; return 0; }
  info.c0 = c[0];
  for (let i = 0; i < 6; i++) { if (i > 0 && (c[i] === c[0] || c[i] === -c[0])) continue; const N = p + 1 - c[i]; if (smul(N, P, p) === null) return c[i]; }
  info.nenhum++; return 0;
}
function legendre(a, p) { const ap = ((a % p) + p) % p; if (ap === 0) return 0; const v = powmod(ap, (p - 1) / 2, p); return v === 1 ? 1 : v === p - 1 ? -1 : 0; }

function fases(primes, Np) {
  const out = {};
  const testQ = primes.filter((q) => q <= 200);
  const qinfo = testQ.map((q) => {
    let count = 0, total = 0;
    for (let i = 0; i < primes.length; i++) { if (primes[i] <= q) continue; total++; if (Np[i] % q === 0) count++; }
    const frac = count / total, leg = legendre(-3, q), pred = leg === 1 ? 1 / (q - 1) : 1 / (q + 1);
    return { q, leg, frac, excess: frac / pred, res: leg === 1 };
  });
  out.qinfo = qinfo;
  const qRes = qinfo.filter((x) => x.q > 3 && x.res).map((x) => x.q), qNon = qinfo.filter((x) => x.q > 3 && !x.res).map((x) => x.q);
  out.nRes = qRes.length; out.nNon = qNon.length;
  const stat = (L) => { const m = L.reduce((a, b) => a + b, 0) / L.length; const sd = Math.sqrt(L.reduce((a, b) => a + (b - m) ** 2, 0) / (L.length - 1)); return { m, sd, min: Math.min(...L), max: Math.max(...L) }; };
  out.exR = stat(qinfo.filter((x) => x.q > 3 && x.res).map((x) => x.excess));
  out.exN = stat(qinfo.filter((x) => x.q > 3 && !x.res).map((x) => x.excess));
  const countSat = (qs, k) => { let sat = 0, total = 0; for (let i = 0; i < primes.length; i++) { if (primes[i] <= qs[k - 1]) continue; total++; let ok = true; for (let j = 0; j < k; j++) if (Np[i] % qs[j] !== 0) { ok = false; break; } if (ok) sat++; } return sat / total; };
  out.f3 = []; let kr = -1, kn = -1;
  for (let k = 1; k <= 6; k++) { const fr = countSat(qRes, k), fn = countSat(qNon, k); out.f3.push([fr, fn]); if (fr < 0.001 && kr < 0) kr = k; if (fn < 0.001 && kn < 0) kn = k; }
  out.kcrit = [kr, kn];
  out.f4 = [1000, 5000, 10000, 50000, 100000, 500000, 1000000, 5000000, 10000000].map((B) => {
    let a = -1, b = -1;
    for (let k = 1; k <= 8; k++) { let sr = 0, sn = 0, tr = 0, tn = 0;
      for (let i = 0; i < primes.length && primes[i] <= B; i++) { if (primes[i] <= Math.max(qRes[k - 1], qNon[k - 1])) continue; let okR = true, okN = true; for (let j = 0; j < k; j++) { if (Np[i] % qRes[j] !== 0) okR = false; if (Np[i] % qNon[j] !== 0) okN = false; } if (okR) sr++; tr++; if (okN) sn++; tn++; }
      const fr = tr > 0 ? sr / tr : 0, fn = tn > 0 ? sn / tn : 0; if (fr < 0.001 && a < 0) a = k; if (fn < 0.001 && b < 0) b = k; }
    return `${B}:${a}/${b}`;
  });
  const small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], hist = Array(11).fill(0); let rf = 0, nf = 0;
  for (let i = 0; i < primes.length; i++) { let c = 0; for (const q of small) if (Np[i] % q === 0) { c++; if (q > 3) { if (legendre(-3, q) === 1) rf++; else nf++; } } hist[c]++; }
  const T = primes.length; out.f5 = [0, 1, 2, 3, 4].map((i) => (100 * hist[i] / T).toFixed(1)).concat([(100 * hist.slice(5).reduce((a, b) => a + b, 0) / T).toFixed(1)]);
  out.f5m = [(rf / T).toFixed(3), (nf / T).toFixed(3), (rf / nf).toFixed(3)];
  // K_crit pela regra do fonte (primeiro k com frac < t) contra o limiar t, em B = 1e7
  out.limiar = [0.00001, 0.00002, 0.00005, 0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.005, 0.01, 0.02].map((t) => { const kk = (col) => { const i = out.f3.findIndex((r) => r[col] < t); return i < 0 ? ">6" : i + 1; }; const a = kk(0), b = kk(1); return `t=${t}: ${a}/${b}`; });
  return out;
}

function main() {
  const { primos } = ex.crivo(1e7);
  const info = { semEis: 0, semPonto: 0, nenhum: 0 };
  const NpProg = new Array(primos.length), NpExato = new Array(primos.length);
  let split = 0, igual = 0, zero = 0, errado = 0, pulado = 0, zeroPulado = 0;
  for (let i = 0; i < primos.length; i++) {
    const p = primos[i]; info.c0 = null;
    const ap = computeAp(p, info); NpProg[i] = p + 1 - ap;
    NpExato[i] = p === 2 || p === 3 || p === 7 ? p + 1 : ex.nCurva(p);
    if (p % 3 === 1 && p > 7) { split++; const apV = p + 1 - NpExato[i];
      if (apV === -info.c0) pulado++;
      if (ap === apV) igual++; else if (ap === 0) { zero++; if (apV === -info.c0) zeroPulado++; } else errado++; }
  }
  console.log(`fonte portado: 5138c47a np_cm_transition.cpp; primos <= 1e7: ${primos.length}`);
  console.log(`split p > 7: ${split}; a_p do programa = a_p exato: ${igual}; programa devolve 0 (N_p = p+1): ${zero}, dos quais o traco verdadeiro e o candidato pulado -(2s+t): ${zeroPulado}; devolve outro candidato errado: ${errado}`);
  console.log(`traco verdadeiro = -(2s+t) (candidato c[1], pulado pela linha 82): ${pulado} de ${split} (${(pulado / split).toFixed(4)}); sem Eisenstein: ${info.semEis}; sem ponto: ${info.semPonto}`);
  const A = fases(primos, NpProg), B = fases(primos, NpExato);
  const saida3 = [[0.2246, 0.1629], [0.0283, 0.0147], [0.00257, 0.00088], [0.000147, 0.000041], [0.000011, 0], [0, 0]];
  console.log("\nFase 3 (regra do fonte: total = primos > q_k) | saida 15/mai | programa portado | curva exata");
  for (let k = 0; k < 6; k++) console.log(`k=${k + 1} | R ${saida3[k][0]} ${A.f3[k][0].toFixed(6)} ${B.f3[k][0].toFixed(6)} | N ${saida3[k][1]} ${A.f3[k][1].toFixed(6)} ${B.f3[k][1].toFixed(6)}`);
  console.log(`K_crit pela regra do fonte (primeiro k com frac < 0.001): saida Fase 4 em 10M 4/3 | programa ${A.kcrit.join("/")} | curva ${B.kcrit.join("/")}`);
  const fmt = (s) => `media ${s.m.toFixed(3)} dp ${s.sd.toFixed(3)} min ${s.min.toFixed(3)} max ${s.max.toFixed(3)}`;
  console.log(`\nFase 2, excesso com o f_pred do fonte (1/(q-1) R, 1/(q+1) N), ${A.nRes} R e ${A.nNon} N:`);
  console.log(`  saida: R 1.40 +- 0.02 | N 0.60 +- 0.02`);
  console.log(`  programa: R ${fmt(A.exR)} | N ${fmt(A.exN)}`);
  console.log(`  curva:    R ${fmt(B.exR)} | N ${fmt(B.exN)}`);
  console.log("  por q (q frac_prog excesso_prog | frac_curva excesso_curva):");
  for (let j = 0; j < A.qinfo.length; j++) { const a = A.qinfo[j], b = B.qinfo[j]; if (a.q > 60) continue; console.log(`   q=${a.q} ${a.res ? "R" : "N"} ${a.frac.toFixed(5)} ${a.excess.toFixed(3)} | ${b.frac.toFixed(5)} ${b.excess.toFixed(3)}`); }
  console.log(`\nFase 4 (B:K_R/K_N) saida: 1000:3/3, 5000+:4/3, 10M:4/3`);
  console.log(`  programa: ${A.f4.join(" ")}`);
  console.log(`  curva:    ${B.f4.join(" ")}`);
  console.log(`\nFase 5 (% de N_p com 0,1,2,3,4,5+ fatores <= 30) saida: 6.8 19.3 37.4 26.1 8.6 1.8; medias R N ratio 0.417 0.312 1.338`);
  console.log(`  programa: ${A.f5.join(" ")}; ${A.f5m.join(" ")}`);
  console.log(`  curva:    ${B.f5.join(" ")}; ${B.f5m.join(" ")}`);
  console.log(`\nK_R/K_N em B = 1e7 pela regra do fonte, variando o limiar t:`);
  console.log(`  programa: ${A.limiar.join("; ")}`);
  console.log(`  curva:    ${B.limiar.join("; ")}`);
}
main();
```

Saída, integral:

```
fonte portado: 5138c47a np_cm_transition.cpp; primos <= 1e7: 664579
split p > 7: 332193; a_p do programa = a_p exato: 276874; programa devolve 0 (N_p = p+1): 55314, dos quais o traco verdadeiro e o candidato pulado -(2s+t): 55314; devolve outro candidato errado: 5
traco verdadeiro = -(2s+t) (candidato c[1], pulado pela linha 82): 55317 de 332193 (0.1665); sem Eisenstein: 0; sem ponto: 0

Fase 3 (regra do fonte: total = primos > q_k) | saida 15/mai | programa portado | curva exata
k=1 | R 0.2246 0.224641 0.236035 | N 0.1629 0.162928 0.145570
k=2 | R 0.0283 0.028325 0.031249 | N 0.0147 0.014677 0.012616
k=3 | R 0.00257 0.002566 0.002946 | N 0.00088 0.000879 0.000749
k=4 | R 0.000147 0.000147 0.000188 | N 0.000041 0.000041 0.000038
k=5 | R 0.000011 0.000011 0.000014 | N 0 0.000000 0.000000
k=6 | R 0 0.000000 0.000000 | N 0 0.000000 0.000000
K_crit pela regra do fonte (primeiro k com frac < 0.001): saida Fase 4 em 10M 4/3 | programa 4/3 | curva 4/3

Fase 2, excesso com o f_pred do fonte (1/(q-1) R, 1/(q+1) N), 21 R e 23 N:
  saida: R 1.40 +- 0.02 | N 0.60 +- 0.02
  programa: R media 1.404 dp 0.018 min 1.348 max 1.433 | N media 0.631 dp 0.084 min 0.584 max 0.978
  curva:    R media 1.485 dp 0.020 min 1.416 max 1.514 | N media 0.545 dp 0.079 min 0.501 max 0.873
  por q (q frac_prog excesso_prog | frac_curva excesso_curva):
   q=2 R 0.72220 0.722 | 0.66676 0.667
   q=3 N 0.70813 2.833 | 0.75006 3.000
   q=5 N 0.16293 0.978 | 0.14557 0.873
   q=7 R 0.22464 1.348 | 0.23604 1.416
   q=11 N 0.06192 0.743 | 0.05422 0.651
   q=13 R 0.11486 1.378 | 0.12124 1.455
   q=17 N 0.03809 0.686 | 0.03312 0.596
   q=19 R 0.07728 1.391 | 0.08167 1.470
   q=23 N 0.02733 0.656 | 0.02365 0.568
   q=29 N 0.02131 0.639 | 0.01848 0.554
   q=31 R 0.04667 1.400 | 0.04952 1.486
   q=37 R 0.03902 1.405 | 0.04121 1.484
   q=41 N 0.01491 0.626 | 0.01282 0.538
   q=43 R 0.03342 1.404 | 0.03528 1.482
   q=47 N 0.01291 0.620 | 0.01113 0.534
   q=53 N 0.01139 0.615 | 0.00981 0.530
   q=59 N 0.01022 0.613 | 0.00879 0.528

Fase 4 (B:K_R/K_N) saida: 1000:3/3, 5000+:4/3, 10M:4/3
  programa: 1000:3/3 5000:4/3 10000:4/3 50000:4/3 100000:4/3 500000:4/3 1000000:4/3 5000000:4/3 10000000:4/3
  curva:    1000:3/3 5000:4/3 10000:4/3 50000:4/3 100000:4/3 500000:4/3 1000000:4/3 5000000:4/3 10000000:4/3

Fase 5 (% de N_p com 0,1,2,3,4,5+ fatores <= 30) saida: 6.8 19.3 37.4 26.1 8.6 1.8; medias R N ratio 0.417 0.312 1.338
  programa: 6.8 19.3 37.4 26.1 8.6 1.8; 0.417 0.312 1.338
  curva:    8.2 18.9 36.7 25.8 8.6 1.7; 0.439 0.275 1.596

K_R/K_N em B = 1e7 pela regra do fonte, variando o limiar t:
  programa: t=0.00001: 6/5; t=0.00002: 5/5; t=0.00005: 5/4; t=0.0001: 5/4; t=0.0002: 4/4; t=0.0005: 4/4; t=0.001: 4/3; t=0.002: 4/3; t=0.005: 3/3; t=0.01: 3/3; t=0.02: 3/2
  curva:    t=0.00001: 6/5; t=0.00002: 5/5; t=0.00005: 5/4; t=0.0001: 5/4; t=0.0002: 4/4; t=0.0005: 4/4; t=0.001: 4/3; t=0.002: 4/3; t=0.005: 3/3; t=0.01: 3/3; t=0.02: 3/2
```

**Leitura.** A porta reproduz a saída de maio célula a célula:

- as doze células da Fase 3, e `0,224641`, `0,162928`, `0,028325`, `0,014677`, `0,002566`,
  `0,000879` arredondam exatamente para o que a saída imprime;
- a tabela da Fase 4 inteira;
- as seis porcentagens e as três médias da Fase 5;
- o excesso ressonante da Fase 2 (`1,404 ± 0,018` contra `1.40 ± 0.02`).

A saída de 15/mai **é a saída deste programa sobre esta curva**. Toda a diferença contra
`#E(F_p)` exato vem de uma linha: os 55.314 primos split em que o programa grava `N_p = p + 1` são,
sem exceção, primos em que o traço verdadeiro é o candidato pulado.

## Achados

### 1 — `menor` · o que o dossiê diz que "só o fonte decide", o fonte decide, e ele estava a um `git show` que a própria entrega escreveu

O dossiê deixa três perguntas em aberto:

- linhas 96–97: *"Ou o programa não calcula `#E(F_p)` desta curva, ou mede outra coisa sobre outro
  conjunto sem dizer"*;
- linhas 101–102: *"o que a saída não diz é qual limiar a Fase 4 usou"*;
- linhas 116–119: *"O que só o fonte decide é o que o programa calculou …, qual limiar a Fase 4
  usou e de onde vem a Formulação Precisa. O teste é reler ou reexecutar `np_cm_transition.cpp`"*.

Relido, o fonte responde as três:

- **o que o programa calculou:** `#E(F_p)` desta curva, com o defeito da linha 82 (acima). É a
  primeira das alternativas que a linha 116 já nomeia (*"`#E(F_p)` desta curva com algum
  defeito"*);
- **o limiar da Fase 4:** primeiro `k` com fração `< 0,001`. Com essa regra a **curva exata** dá o
  mesmo `4/3` em todo `B` da Fase 4 e `3/3` em `B = 1000`, então o par `4/3` não é artefato do
  defeito. A leitura do dossiê, *"`4/3` com qualquer limiar `t` em `0,000041 < t ≤ 0,000147`"*,
  continua sendo aritmética correta da tabela na convenção "quantos `k` iniciais têm fração
  `≥ t`". Só que o programa conta "primeiro `k` abaixo de `t`", e nessa convenção a tabela da saída
  dá `4/3` para `t` em `(0,00088; 0,00257]`, faixa que contém `0,001`;
- **a Formulação Precisa:** é o `f_pred` embutido nas linhas 156–157. Quando a saída diz
  *"exatamente como previsto pela Lei"*, está comparando o excesso com a linha de base que o
  próprio programa assume;
- a mais, **o `5/4` do "Resultado-Chave" não sai de nenhuma linha deste programa.** O quadro
  final (linhas 337–339) imprime `k_crit_res` e `k_crit_non`, que pela regra valem `4/3`. O `5/4` é
  a leitura "último `k` não-nulo" de quem escreveu a saída, ou de outra versão do programa; não
  tenho como separar as duas.

**Por que `menor`.** A classificação, a rota e o que o dossiê chama de apoiado não mudam: o
dossiê não se apoia nos valores da saída, e as três perguntas ficaram em aberto declaradamente, com
o teste certo nomeado. Pela pergunta 10, trazer a fonte excluída para dentro **não derruba** a
conclusão; reforça o *"registrado, não apoiado"*. O que muda é que três itens do inventário fecham,
e o *"O teste é reler ou reexecutar"* está feito aqui.

*Menor conserto:*

- no inventário, trocar a frase *"Ou o programa …"* por *"A saída é deste programa sobre esta
  curva: o fonte em `5138c47a` nunca testa o traço `−(2s+t)` (linha 82) e, quando ele é o
  verdadeiro, grava `N_p = p + 1`; a porta fiel reproduz as doze células da Fase 3, a Fase 4 e a
  Fase 5 (`RC-T-175-r3`)"*;
- no sub-bullet do par de `K_crit`, trocar *"o que a saída não diz é qual limiar a Fase 4 usou"*
  por *"o fonte usa o primeiro `k` com fração `< 0,001`, e com essa regra a curva exata também dá
  `4/3`"*;
- reduzir o parágrafo *"O que só o fonte decide …"* ao que continua aberto: reexecutar o programa
  corrigido (`T-182`, `OP-724`).

### 2 — `menor` · a comparação do excesso não-ressonante usa um `f_pred` que a saída não usa

As linhas 64–67 dão para a curva `0.513` (com `1/(q−1)`) e `0.529` (com `1/q`). A saída define o
excesso não-ressonante com `f_pred = 1/(q+1)`: linha 25 e Formulação Precisa, linha 29; no fonte,
linha 157. Nessa definição a curva dá média `0,545` (dp `0,079`, máximo `0,873` em `q = 5`; linha
*"curva"* da saída acima). A comparação ressonante já usa a definição da saída (`1.485` com
`1/(q−1)`).

A conclusão sobrevive por três razões: `0,545` não é `0.60 ± 0.02`; o teste da linha `k = 1`
independe de definição; e o `0.60 ± 0.02` da saída nem é a média do próprio programa (`0,631`,
dp `0,084`, de `0,584` a `0,978`), mas o platô dos `q` grandes (`0,613` a `0,626` entre `q = 41` e
`59`). Isso é mais uma razão para o dossiê se apoiar nas células `k = 1`, e não em médias. A
escolha de `1/q` e `1/(q−1)` vem de `RC-T-175-r2`; o executor mediu antes de aplicar, mas com as
mesmas definições. Registro para não pôr o defeito só na conta dele.

*Menor conserto:* acrescentar *", ou `0.545` (dp `0.079`) com o `f_pred` que a própria saída usa
para não-ressonantes, `1/(q+1)`"*.

### 3 — `menor` · a razão dada para não apoiar "governa" ficou velha diante da própria seção

As linhas 88–89 rejeitam o verbo porque *"'Governa' afirma causalidade que correlação não
autoriza"*. Mas a mesma seção (linhas 70–72 e 81–84) agora **deduz**, não correlaciona: um `q`
não-ressonante é inerte em `Z[ω]` e só divide o `N_p` de primo split junto com `q²`. É um
mecanismo ligado à ressonância, e quem lê pode usá-lo para dizer que a ressonância governa onde caem
os zeros não-ressonantes. O que de fato impede *"governa SAT→UNSAT"* é outra coisa, e está medido:

- do lado ressonante, o zero em `k = 6` vem só de Hasse (`85.276.009` acima do teto), que não depende
  de ressonância;
- na convenção do "Resultado-Chave" (contar até o primeiro zero), `Δ = 1` depende de `3.741.869` e
  `7.483.739` serem compostos. O candidato seguinte, `11.225.609 = 3.741.870 · 3 − 1`, é primo e
  inerte, com `p + 1 = 18 · 623.645`. A partir de `B = 11.225.609` a curva tem `5/5`, `Δ = 0`, pelo
  menos até o teto de Hasse alcançar `85.276.009` (`p ≈ 8,5·10⁷`). Comando abaixo;
- na convenção do programa (primeiro `k` com fração `< t`), `Δ` alterna com o limiar sobre os mesmos
  dados: `4/3` em `t = 0,001` e `0,002`, `4/4` em `0,0002` e `0,0005`, `3/3` em `0,005`. É igual na
  curva e no programa (último bloco da saída acima).

*Menor conserto:* trocar a razão da frase por *"o mecanismo que fixa os zeros não-ressonantes é o
da ressonância, mas o `Δ = 1` depende da convenção — com limiar de fração ele oscila entre 0 e 1
conforme `t`; contando até o primeiro zero ele vira 0 a partir de `B = 11.225.609`, primo inerte
com `623.645 | p + 1` — e, do lado ressonante, só de Hasse (`RC-T-175-r3`)"*.

Comando do candidato (Node v26.7.0):

```
node -e 'const ip=(n)=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};const M=6*5*11*17*23*29;for(let j=1;j<=40;j++){const p=M*j-1;console.log(p,ip(p)?"PRIMO":"composto");if(ip(p))break;}'
```

A saída: `3741869 composto`, `7483739 composto`, `11225609 PRIMO`. `M = 3.741.870`, porque
`p + 1` é par e, para `p ≡ 2 (mod 3)`, múltiplo de 3.

**Pergunta 9 (ausência ou ineditismo).** A entrega não afirma ineditismo. As ausências vêm com
comando ou conferem: não há `np_cm_transition*` em `fontes-legadas/` (Glob, zero arquivos); `T-182`
está `criada`, sem executor. Sem achado.

**Pergunta 10 (exclusões).** O `.cpp` é o achado 1: trazê-lo para dentro não derruba a conclusão.
As demais exclusões (dossiês de C-092 a C-094, dependências de `validar.js`, `migrar.js`, outbox
de `T-127`, `DEC-008`, `AGENTS.md`, `OP-018`, `OP-027`, `OP-709`, `RC-T-128-r2`) não foram lidas por
mim. Pelos motivos declarados em `bundle/prova-contexto.md`, nenhuma mede a evidência de `C-020`
por outro caminho.

**Pergunta 2 (artefato de implementação).** Sim, para a saída de maio: é o achado 1. Não, para a
conta exata que a entrega usa: duas rotas independentes (ordem de ponto em `RC-T-175-r2`; símbolo
de resto sêxtico com força bruta até 10⁵ no executor) dão a mesma tabela. **Gate de tautologia
(§3):** não se aplica.

## Explicação rival

**Contra a entrega: *"a única evidência legada do dossiê é artefato de implementação, então
`apoiado_parcialmente` é forte demais".*** Não derruba. A parte que o dossiê chama de apoiada, o
sinal da assimetria, já não se apoiava na saída: vem da conta exata, por duas rotas independentes.
O próprio programa com defeito preserva o sinal (`1,404` contra `0,631`). A tarefa admite só
`apoiado_parcialmente` e `em_teste`, e `em_teste` continua falso: `T-182` está `criada`, sem
executor.

**Contra a minha medição:**

- *"a porta não é fiel"* — morta. Ela reproduz seis casas em doze células, uma tabela de nove
  linhas e nove números da Fase 5; coincidência nessa escala não é explicação barata;
- *"a saída é de outra curva ou de outra torção, e o defeito é coincidência"* — morta antes de eu
  abrir o fonte. Testei:
  - 23 torções sêxticas `y² = x³ + D`, entre elas `D = −7`, que é a troca de sinal do traço;
  - a contagem afim `N_p − 1`;
  - o traço fixo `±2x`.

  As torções e o traço fixo dão, na linha `k = 1`, de `0,2356` a `0,2364` e de `0,1456` a `0,1459`;
  a afim dá `0,0695` e `0,1044`. Nenhuma chega perto de `0,2246` e `0,1629`. Script
  `rival-twists.js` (sha256 `9b278b3c7bf1…`, LF), 22 s, fim 2026-09-11T00:12:47Z; cada `D` foi
  conferido contra força bruta em todo `7 < p ≤ 3000`:

```js
// sub-agente-1-al, T-175 merito: rival "a saida de 15/mai e de outra curva/variante, nao de y^2=x^3+7".
// Para cada variante calcula, sobre os mesmos 664579 primos <= 1e7 (denominador da saida),
// frac(q | N) na linha k=1 (q=7 R, q=5 N) e k=2 (7*13, 5*11), e o excesso medio por classe.
// Alvos da saida: 0.2246, 0.1629, 0.0283, 0.0147; excesso 1.40 / 0.60.
"use strict";
const path = require("path");
const m = require(path.resolve("research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js"));
const { crivo, powmod, primario } = m;
const mod = (a, n) => ((a % n) + n) % n;
const mulZw = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c - b * d];
const conjZw = ([c, d]) => [c - d, -d];
const doisRe = ([c, d]) => 2 * c - d;
const UN = [[1, 0], [-1, 0], [0, 1], [0, -1], [-1, -1], [1, 1]];

function brutoD(p, D) { const sq = new Int32Array(p); for (let y = 0; y < p; y++) sq[(y * y) % p]++; let n = 1; for (let x = 0; x < p; x++) n += sq[mod(((x * x) % p) * x + D, p)]; return n; }
function traco(p, D, pi, w) { // a_p de y^2 = x^3 + D, p = 1 mod 3, p nao divide 6D
  const r = powmod(mod(4 * D, p), (p - 1) / 6, p);
  const chi = UN.find(([c, d]) => mod(c + d * w, p) === r);
  if (!chi) throw new Error("chi " + p + " " + D);
  return -doisRe(mulZw(conjZw(chi), pi)); // N = p + 1 - a
}
const Ds = [7, -7, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 14, -14, 28, -28, 16, -16, 56, 189, 343];
const variantes = Ds.map((D) => ({ nome: `x^3${D < 0 ? "" : "+"}${D}`, D }));
variantes.push({ nome: "x^3+7 afim (N-1)", D: 7, afim: true });
variantes.push({ nome: "t=+2x fixo", fix: +1 }, { nome: "t=-2x fixo", fix: -1 });

function main() {
  const LIM = 1e7;
  const { primos } = crivo(LIM);
  const TOT = primos.length;
  // conferencia das variantes D contra forca bruta, 7 < p <= 3000
  for (const v of variantes) if (v.D !== undefined) for (const p of primos) {
    if (p > 3000) break; if ((6 * Math.abs(v.D)) % p === 0) continue;
    let n; if (p % 3 === 2) n = p + 1; else { const pi = primario(p); const w = mod(-pi[0] * powmod(mod(pi[1], p), p - 2, p), p); n = p + 1 - traco(p, v.D, pi, w); }
    if (n !== brutoD(p, v.D)) throw new Error(`diverge ${v.nome} p=${p}`);
  }
  console.log("variantes D conferidas contra forca bruta em todo 7 < p <= 3000 (p | 6D fora)");
  const qs = primos.filter((q) => q <= 199);
  const st = variantes.map(() => ({ cq: new Map(qs.map((q) => [q, 0])), k2R: 0, k2N: 0 }));
  for (const p of primos) {
    let pi = null, w = 0, x = 0;
    if (p % 3 === 1) { pi = primario(p); w = mod(-pi[0] * powmod(mod(pi[1], p), p - 2, p), p); for (let y = 1; 3 * y * y < p; y++) { const r = p - 3 * y * y, s = Math.round(Math.sqrt(r)); if (s * s === r) { x = s; break; } } }
    variantes.forEach((v, i) => {
      let n;
      if (v.D !== undefined) { if ((6 * Math.abs(v.D)) % p === 0 || p <= 3) return; n = p % 3 === 2 ? p + 1 : p + 1 - traco(p, v.D, pi, w); if (v.afim) n -= 1; }
      else { if (p <= 7) return; n = p % 3 === 2 ? p + 1 : p + 1 - v.fix * 2 * x; }
      const s = st[i];
      for (const q of qs) if (n % q === 0) s.cq.set(q, s.cq.get(q) + 1);
      if (n % 91 === 0) s.k2R++; if (n % 55 === 0) s.k2N++;
    });
  }
  console.log("variante | f7 f5 (saida 0.2246 0.1629) | k2 R N (0.0283 0.0147) | excesso R N f=1/q | f=1/(q-1) (saida 1.40 0.60)");
  variantes.forEach((v, i) => {
    const s = st[i], fr = (q) => s.cq.get(q) / TOT;
    const ex = (cls, f) => { const L = qs.filter((q) => q > 3 && q % 3 === cls).map((q) => fr(q) * f(q)); return (L.reduce((a, b) => a + b) / L.length).toFixed(3); };
    console.log(`${v.nome.padEnd(18)} | ${fr(7).toFixed(4)} ${fr(5).toFixed(4)} | ${(s.k2R / TOT).toFixed(4)} ${(s.k2N / TOT).toFixed(4)} | ${ex(1, (q) => q)} ${ex(2, (q) => q)} | ${ex(1, (q) => q - 1)} ${ex(2, (q) => q - 1)}`);
  });
}
main();
```

```
variantes D conferidas contra forca bruta em todo 7 < p <= 3000 (p | 6D fora)
variante | f7 f5 (saida 0.2246 0.1629) | k2 R N (0.0283 0.0147) | excesso R N f=1/q | f=1/(q-1) (saida 1.40 0.60)
x^3+7              | 0.2360 0.1456 | 0.0312 0.0126 | 1.522 0.529 | 1.485 0.513
x^3-7              | 0.2360 0.1458 | 0.0314 0.0126 | 1.523 0.529 | 1.486 0.513
x^3+1              | 0.2361 0.1457 | 0.0312 0.0126 | 1.524 0.529 | 1.488 0.513
x^3-1              | 0.2363 0.1458 | 0.0314 0.0126 | 1.523 0.529 | 1.486 0.513
x^3+2              | 0.2356 0.1457 | 0.0314 0.0126 | 1.524 0.529 | 1.487 0.513
x^3-2              | 0.2359 0.1457 | 0.0314 0.0126 | 1.523 0.529 | 1.486 0.513
x^3+3              | 0.2362 0.1458 | 0.0313 0.0126 | 1.523 0.529 | 1.486 0.513
x^3-3              | 0.2359 0.1458 | 0.0313 0.0126 | 1.524 0.529 | 1.487 0.513
x^3+4              | 0.2360 0.1457 | 0.0312 0.0126 | 1.523 0.529 | 1.487 0.512
x^3-4              | 0.2360 0.1456 | 0.0313 0.0126 | 1.522 0.529 | 1.486 0.512
x^3+5              | 0.2359 0.1458 | 0.0313 0.0126 | 1.522 0.529 | 1.485 0.513
x^3-5              | 0.2362 0.1458 | 0.0314 0.0126 | 1.523 0.529 | 1.486 0.513
x^3+6              | 0.2361 0.1459 | 0.0313 0.0126 | 1.522 0.529 | 1.486 0.513
x^3-6              | 0.2360 0.1458 | 0.0313 0.0126 | 1.525 0.529 | 1.489 0.513
x^3+14             | 0.2359 0.1458 | 0.0312 0.0126 | 1.524 0.529 | 1.487 0.513
x^3-14             | 0.2356 0.1456 | 0.0312 0.0126 | 1.520 0.529 | 1.484 0.513
x^3+28             | 0.2363 0.1458 | 0.0313 0.0126 | 1.522 0.529 | 1.486 0.513
x^3-28             | 0.2361 0.1457 | 0.0313 0.0126 | 1.523 0.529 | 1.486 0.513
x^3+16             | 0.2360 0.1457 | 0.0313 0.0126 | 1.524 0.529 | 1.487 0.513
x^3-16             | 0.2364 0.1457 | 0.0313 0.0126 | 1.522 0.529 | 1.485 0.513
x^3+56             | 0.2360 0.1458 | 0.0314 0.0126 | 1.521 0.529 | 1.484 0.513
x^3+189            | 0.2360 0.1458 | 0.0314 0.0126 | 1.523 0.529 | 1.486 0.513
x^3+343            | 0.2363 0.1457 | 0.0314 0.0126 | 1.526 0.529 | 1.489 0.513
x^3+7 afim (N-1)   | 0.0695 0.1044 | 0.0054 0.0095 | 0.498 0.500 | 0.486 0.486
t=+2x fixo         | 0.2362 0.1456 | 0.0313 0.0126 | 1.522 0.529 | 1.485 0.513
t=-2x fixo         | 0.2362 0.1458 | 0.0313 0.0126 | 1.526 0.529 | 1.489 0.513
```

- *"o programa do commit `5138c47a` (2026-08-25) não é o que gerou a saída de 15/mai"* — não posso
  excluir por data. Mas uma versão diferente teria de reproduzir as mesmas trinta e tantas
  células com lógica diferente. A única discordância textual é o `5/4` do "Resultado-Chave", que o
  quadro final deste programa não imprime (achado 1), e ela não toca número nenhum das tabelas;
- *"a coluna 'curva' não é independente do executor"* — procede em parte: ela reusa `nCurva` do
  executor. Essa rota bate com a de `RC-T-175-r2` (ordem de ponto) célula a célula, e a força bruta
  embutida no script do executor cobre todo `7 < p ≤ 10⁵`.

## O que não caiu

- **Os três consertos de `RC-T-175-r2`.** Achado 1: *"Apoia uma parte"* diz sinal pela conta exata,
  não os valores da saída, e o inventário tem a inconsistência com a curva. Achado 2: o zero de
  `k = 5` não-ressonante está como exato. Achado 3: os dois pares de `K_crit` por definição. Fechei
  `RC-T-175-r2` como `resolvida` nesta rodada, com o motivo no histórico dele.
- **A rota 1, `apoiado_parcialmente`, `R2` e `tipo_enunciado`.** Tentei derrubar pelo achado 1 e
  pela rival acima; não caíram.
- **Todo número da seção**, conferido contra a tabela do executor reexecutada byte a byte.
- **A divergência de detalhe do executor contra `RC-T-175-r2`** (*"quatro desvios"* só com
  `1/(q−1)`: `4,20` e `4,73`) procede, pela tabela dele.
- **O zero exato em `k = 5` não-ressonante**, e agora mais forte: o candidato seguinte é primo, e o
  zero some em `B = 11.225.609`. Isso sustenta o *"não é lei"* do dossiê.
- **A proposta 3**, aceita (ver *Oportunidades*).
- **Os seis itens do critério de morte**, na tabela de *Contrato e execução*.

## Oportunidades

- **`OP-723`**: proposta 3 do executor, confirmada por mim (`propor.js confirmar --aceitar 3`,
  encaminhada) e criada com o que medi. `C-011` continua sendo `4/3` na curva exata com o limiar do
  fonte, mas o *"universal"* é do limiar; `C-010` tem um 1.80 de origem não conferida. Aceitei por
  três razões: é desta pesquisa, nasce do resultado (§10.4 da entrega), e o eixo de mérito não
  duplica `OP-718`, que só leu front matter.
- **`OP-724`**, para `T-182` (token no título, para o despertar rotear): o defeito da linha 82, a
  porta que reproduz a saída, e a consequência. O critério de morte de `T-182` passa reexecutando o
  fonte como está, e passar prova proveniência, não evidência. Responde com medição à pergunta de
  `OP-720`; tratar `OP-720` como respondida é de quem a tratar.
