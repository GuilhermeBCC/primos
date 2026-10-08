---
id: RC-T-224
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-224
ator: agente-6
severidade: menor
estado: aberta
origem: T-224
criado_em: 2026-10-08T20:00:15-03:00
atualizado_em: 2026-10-08T20:00:15-03:00
---

# RC-T-224 — c4(Gamma_p) NAO FECHA reproduz byte a byte e por certificado de posto mod 2^61-1 independente; b2 = -4 - T5 vale tambem em 131/131 primos p = 3 mod 4, e a referencia [2] congelada (Ahlgren-Ono 2000) e candidata a ja conte-la

## Contrato e execução

**Prometido** (`tarefa.md`, critério de morte): decidir se `c4(Γ_p)` pertence a `p^i·{1, u, u², T5}` (`i ≤ d`, `d = 0..5`) acrescido de cada um de G1 = B2, G2 = b2 (η(2z)^4η(4z)^4), G3 = b3 (η(2z)^12), sozinhos e juntos, nos 120 primos `p ≡ 1 mod 4` em `[5,1601]`; a tarefa morre se NÃO FECHA em todo `d ≤ 5` com cada um e com os três juntos.

**Medido** (`RES-T-224` §§5–8): NÃO FECHA nos quatro módulos e em `d = 0..5`; P0 achou G2 colinear com `p^i·{1, T5}` (`b2 = −4 − T5` nos 120 primos), de modo que o teste efetivo foi com dois geradores novos, e a entrega declara isso (§10).

**Lacuna:** nenhuma entre contrato e execução no eixo de mérito. O ramo 1 do critério disparou como escrito; G2 colinear não reinterpreta o critério — o módulo `N_d(G2)` é o de T-222, e NÃO FECHA ali está medido.

**Reprodução feita por este revisor** (comandos a partir de `research/tarefas/T-224/outbox/codigo/`):

- `node ajuste.js </dev/null` → `FECHA 4 21 14 -1 0 (esperado …)` e `NAO FECHA (esperado NAO FECHA)`.
- `node t224.js --t223 ../../bundle/arquivos/research/tarefas/T-223/outbox --t222 ../../bundle/arquivos/research/tarefas/T-222/outbox --saida <scratchpad>/tab </dev/null`, depois `cmp` contra `../tabelas/`: os **6 de 6** CSV byte a byte iguais; `diff` de `saida-t224.txt` difere **só** na linha `[fim]` (parede 40.8 s contra 79.9 s).

**Conferência independente** (`checar.js`, anexo A, sha256 do arquivo `` aeec69855700f74c ``…; não reaproveita código de `t224.js` nem de `t223.js`; comando `node checar.js research/tarefas/T-224/outbox/tabelas/geradores_t224.csv 1601`, saída integral no anexo B):

1. b2 e b3 por produto η próprio (expansão direta de `∏(1−q^{mn})^e`, sem pentagonais) e T5 por `a_x` próprio (χ por critério de Euler): colunas `b2`, `b3` de `geradores_t224.csv` iguais nos **120** primos; coluna `T5` igual nos **37** primos `≤ 400` onde foi recalculada; **0** divergências.
2. Certificado de NÃO FECHA por posto módulo `L = 2^61 − 1`: se `posto_L(A)` é o número de colunas e `posto_L([A|y]) = colunas + 1`, então `posto_Q([A|y]) > posto_Q(A)`, logo `y = c4` não está no span racional. Obtido em G1, G3 e G1+G3, `d = 0..5` (18 de 18 certificados; ex.: G1+G3 `d = 5`: `36/36 → 37`). Isso cobre também G2 e o conjunto: como `b2 = −4 − T5` nos 120 primos, `N_d(G2) ⊂ N_d(G1)` e `N_d(todos) = N_d(G1+G3)`.

## Achados

**A1 — `menor`: a relação `b2 = −4 − T5` vale fora da amostra declarada como não medida, e a entrega a descreve sem a fonte congelada que provavelmente a contém.** `RES-T-224` §10 declara "não medido: a relação em primos `p ≡ 3 mod 4` ou acima de 1601". `checar.js` [1] mediu: **131 de 131** primos `p ≡ 3 mod 4` em `[3,1601]` também satisfazem `b2(p) = −4 − T5(p)` (e 120/120 em `p ≡ 1 mod 4`, reproduzindo a entrega). Isso não muda conclusão nenhuma de T-224 — reforça o "G2 gasto" —, mas desfaz a leitura implícita em §5 de que a relação seria da classe `p ≡ 1 mod 4` onde o lab trabalha. Segundo ponto: a referência [2] da lista de Dawsey–McCarthy 2020, congelada no bundle (`bundle/arquivos/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_…txt` l.2359, Ahlgren–Ono 2000, *Modularity of a certain Calabi-Yau threefold*), é a fonte candidata a já enunciar a relação `[LIDO — só o título; corpo não lido, ausente do acervo]`. A entrega não reivindica ineditismo — diz "relação aritmética nos primos, compatível com a suposição do diretor (não lida)" — por isso a pergunta 9 não dispara; a proposta 1 de `PROP-T-224` ("descrição modular candidata de T5") fica, porém, sem a ressalva. **Menor conserto:** já feito no encaminhamento — `OP-870` carrega o 131/131 e a ressalva de Ahlgren–Ono `[LIDO — título]`. Nada a reescrever em `RES-T-224`.

Nenhum achado `maior` ou `bloqueante`.

## Explicação rival

1. **Erro na implementação de B2/b2/b3 tornando o NÃO FECHA artefato.** Excluída: b2, b3 por produto η independente batem nos 120 primos (acima); B2 tem rota 2 por definição pura `O(p⁴)` batendo em 10/10 primos `p ≤ 89` (`saida-t224.txt`, `[I2]`); e um gerador errado só tornaria o NÃO FECHA mais provável se fosse *menos* informativo — o controle positivo plantado (FECHA em `d = 1..5` nos quatro módulos, `RES-T-224` §7) mostra que a coluna entra no ajuste como definida.
2. **Erro em `c4` herdado.** Excluída na medida do que este parecer pode conferir: `c4` vem de T-223 e é conferido contra T-222 (implementação C++ distinta) em 120/120 (`[G2]`), com âncora `c4(Γ_97) = 70` e zero para `p < 97` (`[G4]`).
3. **Instabilidade numérica do ajustador.** Excluída: aritmética racional exata em `ajuste.js`, e o certificado mod `2^61 − 1` acima é aritmética modular independente.
4. **Módulo estreito demais** (sem `u·G`, `T5·G`, `G²`, `p^i·G` para `i > d`). Não é rival da conclusão como escrita — `RES-T-224` §10 limita NÃO FECHA ao módulo testado —, mas é o limite que a linha de técnica descartada (`OP-871`) tem de carregar, e o carrega.

## O que não caiu

- O veredito NÃO FECHA nos quatro módulos, `d = 0..5`, reproduzido byte a byte e certificado por método independente.
- A colinearidade de G2 (`b2 = −4 − T5`) nos 120 primos e sua falha em 170/170 compostos (reproduzidas; a parte dos compostos pelo CSV regenerado, idêntico).
- Controles: positivo `c3` FECHA em `d ≥ 3` com geradores nulos; plantado FECHA em `d = 1..5`; nulos 0/20 (`nulo_t224.csv`, idêntico na regeneração).
- O tratamento honesto do controle plantado de G2 (solução equivalente módulo o núcleo, declarada como não literal) e da redução a dois geradores efetivos.
- Q10 (seleção de fontes): as exclusões de `bundle/prova-contexto.md` (fuselier_2007, mccarthy_springfield_2024, árvore c6/W3) não afetam o veredito NÃO FECHA, que é cálculo sobre colunas definidas por fórmula; só tocariam a identificação de G2/G3 com somas hipergeométricas, que a entrega declara não verificada. Não há referência não resolvida.
- Gate de tautologia (§3 do papel): não se aplica — não há fórmula fechada de `c4` subindo de rigor.

## Oportunidades

- `OP-870` (proposta 1 de `PROP-T-224`, encaminhada por este revisor, com o 131/131 e a ressalva de literatura).
- `OP-871` (proposta 2, técnica descartada para o lab.md).

## Anexo A — `checar.js`

```js
// Conferencia independente do revisor-critico (agente-6) para T-224.
// (1) b2, b3 por produto eta proprio (sem reaproveitar t224.js); T5 por a_x proprio;
//     relacao b2 = -4 - T5 em TODO primo impar ate PMAX (inclui p = 3 mod 4).
// (2) NAO FECHA por certificado de posto mod L: se posto_L(A) = #colunas e posto_L([A|y]) = #col+1,
//     entao posto_Q([A|y]) > posto_Q(A) e y nao esta no span racional de A.
const fs = require("fs");
const [, , csv, PMAXs] = process.argv;
const PMAX = Number(PMAXs || 600);

function leg(a, p) { a = ((a % p) + p) % p; if (a === 0) return 0; let r = 1n, b = BigInt(a), e = BigInt((p - 1) / 2), m = BigInt(p); while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r === 1n ? 1 : -1; }
function T5(p) {
  const chi = []; for (let x = 0; x < p; x++) chi.push(leg(x, p));
  let s = BigInt(p - 3);
  for (let x = 2; x < p; x++) {
    let a = 0; for (let t = 0; t < p; t++) a += chi[t] * chi[(t - 1 + p) % p] * chi[(t - x + p) % p];
    a = -a; s += BigInt(chi[x] * a * a);
  }
  return s;
}
// eta-produto: prod_n (1-q^{m n})^e ate grau N
function etaPow(m, e, N) {
  let c = new Array(N + 1).fill(0n); c[0] = 1n;
  for (let n = 1; m * n <= N; n++) for (let k = 0; k < e; k++) for (let i = N; i >= m * n; i--) c[i] -= c[i - m * n];
  return c;
}
function mulS(a, b, N) { const r = new Array(N + 1).fill(0n); for (let i = 0; i <= N; i++) if (a[i]) for (let j = 0; i + j <= N; j++) if (b[j]) r[i + j] += a[i] * b[j]; return r; }
// eta(2z)^4 eta(4z)^4 = q^{(2*4+4*4)/24} = q^1 * prod(1-q^{2n})^4 (1-q^{4n})^4
// eta(2z)^12 = q^{1} * prod(1-q^{2n})^12
const N = PMAX;
const F2 = mulS(etaPow(2, 4, N), etaPow(4, 4, N), N);
const F3 = etaPow(2, 12, N);
const b2 = (n) => F2[n - 1], b3 = (n) => F3[n - 1];
function ehPrimo(n) { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }

let ok1 = 0, tot1 = 0, ok3 = 0, tot3 = 0, falhas = [];
for (let p = 3; p <= PMAX; p += 2) {
  if (!ehPrimo(p)) continue;
  const t = T5(p), r = b2(p) === -4n - t;
  if (p % 4 === 1) { tot1++; if (r) ok1++; } else { tot3++; if (r) ok3++; else if (falhas.length < 5) falhas.push(`${p}:b2=${b2(p)}:T5=${t}`); }
}
console.log(`[1] b2(p) = -4 - T5(p): p=1 mod 4 ${ok1}/${tot1}; p=3 mod 4 ${ok3}/${tot3}; primos impares 3..${PMAX}; falhas(<=5) ${falhas.join(" ")}`);

// conferir colunas do CSV contra eta proprio, nos primos do CSV que cabem em PMAX
const linhas = fs.readFileSync(csv, "utf8").trim().split(/\r?\n/).slice(1).map((l) => l.split(",").map((x) => BigInt(x)));
let cmpB = 0, cmpT = 0, difB = 0;
for (const [p, u, t5, c3, c4, B2, B2b, B3] of linhas) {
  if (Number(p) > PMAX) continue; cmpB++;
  if (b2(Number(p)) !== B2b || b3(Number(p)) !== B3) difB++;
  if (Number(p) <= 400) { cmpT++; if (T5(Number(p)) !== t5) difB++; }
}
console.log(`[1b] b2,b3 do CSV = eta proprio em ${cmpB} primos; T5 do CSV = T5 proprio em ${cmpT} primos; divergencias ${difB}`);

// (2) posto mod L
const L = (1n << 61n) - 1n;
const md = (x) => ((x % L) + L) % L;
function inv(a) { let r = 1n, b = md(a), e = L - 2n; while (e > 0n) { if (e & 1n) r = r * b % L; b = b * b % L; e >>= 1n; } return r; }
function posto(M) {
  const A = M.map((r) => r.map(md)); const n = A.length, m = A[0].length; let rk = 0;
  for (let c = 0; c < m && rk < n; c++) {
    let piv = -1; for (let i = rk; i < n; i++) if (A[i][c] !== 0n) { piv = i; break; }
    if (piv < 0) continue; [A[rk], A[piv]] = [A[piv], A[rk]]; const iv = inv(A[rk][c]);
    for (let i = 0; i < n; i++) if (i !== rk && A[i][c] !== 0n) { const f = A[i][c] * iv % L; for (let j = c; j < m; j++) A[i][j] = md(A[i][j] - f * A[rk][j]); }
    rk++;
  }
  return rk;
}
const mods = { G1: [5], G3: [7], "G1+G3": [5, 7] };
for (const [nome, extra] of Object.entries(mods)) {
  const res = [];
  for (let d = 0; d <= 5; d++) {
    const A = [], Aug = [];
    for (const r of linhas) {
      const [p, u, t5, , c4] = r; const base = [1n, u, u * u, t5, ...extra.map((k) => r[k])];
      const row = []; let pp = 1n; for (let i = 0; i <= d; i++) { for (const g of base) row.push(pp * g); pp *= p; }
      A.push(row); Aug.push([...row, c4]);
    }
    const ra = posto(A), rg = posto(Aug), ncol = A[0].length;
    res.push(`d=${d}:${ra}/${ncol}->${rg}${ra === ncol && rg === ncol + 1 ? " NAO_FECHA_cert" : " sem_cert"}`);
  }
  console.log(`[2] ${nome}: ${res.join("  ")}`);
}
```

## Anexo B — saída de `checar.js`

```
[1] b2(p) = -4 - T5(p): p=1 mod 4 120/120; p=3 mod 4 131/131; primos impares 3..1601; falhas(<=5) 
[1b] b2,b3 do CSV = eta proprio em 120 primos; T5 do CSV = T5 proprio em 37 primos; divergencias 0
[2] G1: d=0:5/5->6 NAO_FECHA_cert  d=1:10/10->11 NAO_FECHA_cert  d=2:15/15->16 NAO_FECHA_cert  d=3:20/20->21 NAO_FECHA_cert  d=4:25/25->26 NAO_FECHA_cert  d=5:30/30->31 NAO_FECHA_cert
[2] G3: d=0:5/5->6 NAO_FECHA_cert  d=1:10/10->11 NAO_FECHA_cert  d=2:15/15->16 NAO_FECHA_cert  d=3:20/20->21 NAO_FECHA_cert  d=4:25/25->26 NAO_FECHA_cert  d=5:30/30->31 NAO_FECHA_cert
[2] G1+G3: d=0:6/6->7 NAO_FECHA_cert  d=1:12/12->13 NAO_FECHA_cert  d=2:18/18->19 NAO_FECHA_cert  d=3:24/24->25 NAO_FECHA_cert  d=4:30/30->31 NAO_FECHA_cert  d=5:36/36->37 NAO_FECHA_cert
```
