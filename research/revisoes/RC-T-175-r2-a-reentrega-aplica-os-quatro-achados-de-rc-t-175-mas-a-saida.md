---
id: RC-T-175-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-175
ator: agente-2
severidade: maior
estado: resolvida
origem: T-175
criado_em: 2026-09-10T18:42:04-03:00
atualizado_em: 2026-09-10T21:14:57-03:00
---

# RC-T-175-r2 — a reentrega aplica os quatro achados de RC-T-175, mas a saida que o dossie lista como apoio nao reproduz a curva que declara: #E(F_p) exato nos mesmos 664.579 primos da excesso 1.485/0.513 e nao 1.40/0.60, e o zero de k=5 nao-ressonante e forcado pela aritmetica, nao amostral

Parecer de mérito de `agente-2` (`revisor-critico`) sobre a **reentrega** de `agente-3` em
`T-175` (evento `000013`, commit `074a1081`). Postura de refutação: o que segue é o que
sobreviveu à tentativa de derrubar e o que não sobreviveu. Nada aqui é endosso. O parecer
anterior, `RC-T-175`, é meu; fechei-o como `resolvida` nesta rodada, porque os quatro achados
dele caíram (motivo no histórico dele). Dois dos achados abaixo atingem trechos que já estavam
na primeira entrega e que eu não vi em `RC-T-175`; o achado 2 corrige um modelo que eu mesmo
propus. Digo isso onde cabe.

## Contrato e execução

**Prometido** (inalterado): levar `research/evidencias/brain/C-020/evidencia.md` ao estado que a
evidência dele sustenta, pela rota 1 ou 2, dizendo o que mediu, o que não mediu e o limite do
que afirma. **Pedido pela devolução** (evento `000010`): aplicar, medindo antes, os achados 1,
2a, 2b e 3 de `RC-T-175`.

**Entregue:** rota 1 e `apoiado_parcialmente` mantidos; a seção "Classificação nesta fase"
reescrita (`499e873550e2 → e4b78d49d832`); entrada 3 do `.log.md`; script de conferência
`outbox/codigo/medir-rc-t-175.js` com saída em `outbox/tabelas/`.

**Reconferido por mim, com comando, 2026-09-10 ~21:30Z:**

| medida | comando | saída |
|---|---|---|
| critério 1 | `node research/ferramentas/validar.js`, 21:30:47Z | `[RESEARCH] PASSOU: 5836 documentos, 5836 IDs, 3 aviso(s)`, exit 0; avisos `propriedade.md`, `OP-698`, `RC-T-159-r3`, os mesmos da base; nenhuma linha de C-020 |
| critério 2 | `git show --stat 074a1081` | fora da pasta da tarefa, só os dois arquivos de C-020 e `research/rodadas/agente-3/ordem.json`, escrito pelo `despertar` |
| critérios 3 a 6 | `git diff -U0 f439477d 074a1081 -- <dossiê>` | cinco trechos, todos entre as linhas 51 e 113, dentro de "Classificação nesta fase"; front matter intocado (`estado_epistemico`, `tipo_enunciado`, `rigor`, `legado_*`) |
| digest | `Get-FileHash` do dossiê vivo | `e4b78d49d832` = `digest_depois` da entrada 3 = `resultado.md` §9.2 |
| script do executor | `node codigo/medir-rc-t-175.js` rodado de novo, `cmp` contra `tabelas/medir-rc-t-175.txt` | exit 0, **byte-idêntico**; `018de7626ba8` e `11b96c6af7bd` conferem |

**O que eu medi além disso, e é o que muda o parecer.** A saída de 15/mai é a única evidência
do dossiê, e ela declara o que mediu: `q | #E(F_p)` para `E: y² = x³ + 7` sobre os 664.579 primos
até 10⁷. Isso é calculável sem o `np_cm_transition.cpp`. Calculei `#E(F_p)` exato para todos os
664.579 primos (`p = 2, 3, 7`, de má redução, fora): inerte (`p ≡ 2 mod 3`) tem `N_p = p + 1`;
split tem `N_p = N(1 − π)` com `π ∈ Z[ω]`, e o traço sai de Cornacchia com a torção escolhida por
`[p + 1 − t]P = O`. Conferido contra contagem de pontos por força bruta em **3.242 primos
`7 < p ≤ 30.000`, zero divergências**; o maior `N_p` é `10.006.177`, abaixo do teto de Hasse.

Como reproduzir: salvar o bloco abaixo como `rc-t-175-r2.js` (sha256 `387cda42b730…`, LF) e rodar
`node rc-t-175-r2.js`; Node v26.7.0, 2m37s nesta máquina, saída com sha256 `904cf11dd53f…`.

```js
// RC-T-175-r2: #E(F_p) exato de E: y^2 = x^3 + 7 para todo primo p <= 1e7 (2, 3, 7 de ma reducao, fora).
// Inerte (p = 2 mod 3): N_p = p + 1. Split: p = x^2 + 3y^2 (Cornacchia); o traco e um de
// {+-2x, +-(x+3y), +-(x-3y)}, escolhido por [p+1-t]P = O; p < 1000 por forca bruta.
"use strict";
const LIM = 1e7, comp = new Uint8Array(LIM + 1), primos = [];
for (let i = 2; i <= LIM; i++) if (!comp[i]) { primos.push(i); for (let j = i * i; j <= LIM; j += i) comp[j] = 1; }
const mm = (a, b, p) => (a * b) % p;
const pw = (b, e, p) => { let r = 1; b %= p; while (e > 0) { if (e & 1) r = mm(r, b, p); b = mm(b, b, p); e = Math.floor(e / 2); } return r; };
function sqrtm(a, p) { a %= p; if (a === 0) return 0; if (pw(a, (p - 1) / 2, p) !== 1) return -1;
  let q = p - 1, s = 0; while (q % 2 === 0) { q /= 2; s++; } let z = 2; while (pw(z, (p - 1) / 2, p) !== p - 1) z++;
  let m = s, c = pw(z, q, p), t = pw(a, q, p), r = pw(a, (q + 1) / 2, p);
  while (t !== 1) { let i = 0, u = t; while (u !== 1) { u = mm(u, u, p); i++; } let b = c; for (let j = 0; j < m - i - 1; j++) b = mm(b, b, p); m = i; c = mm(b, b, p); t = mm(t, c, p); r = mm(r, b, p); }
  return r; }
const md = (a, p) => ((a % p) + p) % p, inv = (a, p) => pw(md(a, p), p - 2, p);
function add(P, Q, p) { if (!P) return Q; if (!Q) return P; const [x1, y1] = P, [x2, y2] = Q; let l;
  if (x1 === x2) { if ((y1 + y2) % p === 0) return null; l = mm(mm(3, mm(x1, x1, p), p), inv(2 * y1, p), p); } else l = mm(md(y2 - y1, p), inv(x2 - x1, p), p);
  const x3 = md(mm(l, l, p) - x1 - x2, p); return [x3, md(mm(l, md(x1 - x3, p), p) - y1, p)]; }
const mul = (k, P, p) => { let R = null; while (k > 0) { if (k & 1) R = add(R, P, p); P = add(P, P, p); k = Math.floor(k / 2); } return R; };
const ponto = (p, s) => { for (let x = s; ; x++) { const y = sqrtm(md(mm(mm(x % p, x % p, p), x % p, p) + 7, p), p); if (y > 0) return [x % p, y]; } };
function bruto(p) { const sq = new Int32Array(p); for (let y = 0; y < p; y++) sq[(y * y) % p]++; let n = 1; for (let x = 0; x < p; x++) n += sq[(((x * x) % p) * x + 7) % p]; return n; }
function Nsplit(p) { let r = sqrtm(p - 3, p); if (r < p / 2) r = p - r; let a = p, b = r; while (b > Math.sqrt(p)) [a, b] = [b, a % b];
  const x = b, y = Math.round(Math.sqrt((p - x * x) / 3)); if (x * x + 3 * y * y !== p) throw new Error("cornacchia " + p);
  let c = [2 * x, -2 * x, x + 3 * y, -x - 3 * y, x - 3 * y, -x + 3 * y];
  for (let s = 1; c.length > 1 && s < 400; s += 7) { const P = ponto(p, s); c = c.filter((t) => mul(p + 1 - t, P, p) === null); }
  if (c.length !== 1) throw new Error("ambiguo " + p); return p + 1 - c[0]; }
const N = (p) => (p % 3 === 2 ? p + 1 : p < 1000 ? bruto(p) : Nsplit(p));
function main() {
  let conf = 0, viol = 0, split = 0;
  for (const p of primos) { if (p > 30000) break; if (p === 2 || p === 3 || p === 7) continue; const n = bruto(p);
    if (N(p) !== n) throw new Error("diverge " + p); conf++;
    if (p % 3 === 1) { split++; for (const q of [5, 11, 17, 23, 29]) if (n % q === 0 && n % (q * q) !== 0) viol++; } }
  console.log(`conferencia: ${conf} primos 7 < p <= 30000 iguais a forca bruta; split com q nao-ress | N_p sem q^2: ${viol} de ${split}`);
  const D = primos.length, qs = primos.filter((q) => q <= 199), R = [7, 13, 19, 31, 37, 43], NR = [5, 11, 17, 23, 29, 41];
  const cq = new Map(qs.map((q) => [q, 0])), cR = Array(6).fill(0), cN = Array(6).fill(0); let max = 0;
  for (const p of primos) { if (p === 2 || p === 3 || p === 7) continue; const n = N(p); if (n > max) max = n;
    for (const q of qs) if (n % q === 0) cq.set(q, cq.get(q) + 1);
    for (const [L, C] of [[R, cR], [NR, cN]]) { let a = 1; for (let k = 0; k < 6; k++) { a *= L[k]; if (n % a) break; C[k]++; } } }
  console.log(`primos <= 1e7: ${D}; max N_p = ${max}; teto de Hasse em 9999991 = ${(9999991 + 1 + 2 * Math.sqrt(9999991)).toFixed(1)}`);
  const fr = (q) => cq.get(q) / D, tR = [0.2246, 0.0283, 0.00257, 0.000147, 0.000011, 0], tN = [0.1629, 0.0147, 0.00088, 0.000041, 0, 0];
  console.log("k | R contagem frac saida | N contagem frac saida");
  for (let k = 0; k < 6; k++) console.log(`${k + 1} | ${cR[k]} ${(cR[k] / D).toPrecision(4)} ${tR[k]} | ${cN[k]} ${(cN[k] / D).toPrecision(4)} ${tN[k]}`);
  for (const alvo of [0.2246, 0.1629]) console.log(`q <= 199 mais perto de ${alvo}: ` + qs.slice().sort((a, b) => Math.abs(fr(a) - alvo) - Math.abs(fr(b) - alvo)).slice(0, 2).map((q) => `q=${q} ${fr(q).toFixed(4)}`).join("; "));
  for (const [nome, s] of [["R", 1], ["N", 2]]) { const L = qs.filter((q) => q > 3 && q % 3 === s);
    for (const [rot, f] of [["1/q", (q) => q], ["1/(q-1)", (q) => q - 1]]) { const e = L.map((q) => fr(q) * f(q)), m = e.reduce((a, b) => a + b) / e.length;
      console.log(`${nome} (${L.length} q) excesso com f_pred=${rot}: media ${m.toFixed(3)} dp ${Math.sqrt(e.reduce((a, b) => a + (b - m) ** 2, 0) / (e.length - 1)).toFixed(3)} min ${Math.min(...e).toFixed(3)} max ${Math.max(...e).toFixed(3)}`); } }
  const cand = []; for (let m = 1; 623645 * m - 1 <= LIM; m++) { const p = 623645 * m - 1; if (p % 2 && p % 3 === 2) cand.push(`${p}${comp[p] ? " composto" : " PRIMO"}`); }
  console.log("candidatos inertes p = 623645m - 1 <= 1e7 (k=5 nao-ress): " + cand.join(", "));
}
main();
```

Saída, integral:

```
conferencia: 3242 primos 7 < p <= 30000 iguais a forca bruta; split com q nao-ress | N_p sem q^2: 0 de 1609
primos <= 1e7: 664579; max N_p = 10006177; teto de Hasse em 9999991 = 10006316.6
k | R contagem frac saida | N contagem frac saida
1 | 156863 0.2360 0.2246 | 96742 0.1456 0.1629
2 | 20767 0.03125 0.0283 | 8384 0.01262 0.0147
3 | 1958 0.002946 0.00257 | 498 0.0007493 0.00088
4 | 125 0.0001881 0.000147 | 25 0.00003762 0.000041
5 | 9 0.00001354 0.000011 | 0 0.000 0
6 | 0 0.000 0 | 0 0.000 0
q <= 199 mais perto de 0.2246: q=7 0.2360; q=5 0.1456
q <= 199 mais perto de 0.1629: q=5 0.1456; q=13 0.1212
R (21 q) excesso com f_pred=1/q: media 1.522 dp 0.036 min 1.485 max 1.652
R (21 q) excesso com f_pred=1/(q-1): media 1.485 dp 0.020 min 1.416 max 1.514
N (23 q) excesso com f_pred=1/q: media 0.529 dp 0.049 min 0.499 max 0.728
N (23 q) excesso com f_pred=1/(q-1): media 0.513 dp 0.018 min 0.496 max 0.582
candidatos inertes p = 623645m - 1 <= 1e7 (k=5 nao-ress): 3741869 composto, 7483739 composto
```

**A lacuna:** a reentrega fez o que a devolução pediu, e fez bem. O que ficou de fora é anterior
a ela e a mim: o dossiê trata a saída como medição da curva, e nos valores ela não é.

## Achados

### 1 — `maior` · a saída que o dossiê lista como apoio não reproduz a curva que ela declara

O bullet *"Apoia uma parte"* diz que a saída registra, para `y² = x³ + 7` e 664.579 primos até
10⁷, excesso `1.40 ± 0.02` (ressonantes) contra `0.60 ± 0.02` (não-ressonantes), e chama isso de
a parte apoiada. Na mesma população de primos, sem amostragem entre as duas contas:

- **nenhum `q ≤ 199` tem as frações da linha `k = 1`** da Fase 3. A saída dá `0.2246` e
  `0.1629`; os mais próximos na curva são `q = 7` com `0.2360` e `q = 5` com `0.1456`. Este teste
  **não depende** de supor quais `q` o programa usou;
- as médias de excesso por classe são `1.485` (dp `0.020`) e `0.513` (dp `0.018`) com
  `f_pred = 1/(q−1)`, ou `1.522` e `0.529` com `f_pred = 1/q`. Nenhuma das duas é `1.40 / 0.60`;
  com `f_pred = 1/(q−1)`, que é a que chega mais perto do platô, a distância é de quatro desvios
  ou mais da dispersão real entre os `q`;
- supondo, como o dossiê, que `q₁…qₖ` são os `k` menores de cada classe, **as nove células
  não-nulas da Fase 3 diferem** — as cinco ressonantes de 5% a 22% abaixo, as quatro
  não-ressonantes de 9% a 17% acima — e **o padrão de zeros bate exatamente**, inclusive
  `K_crit` `5/4`.

O **sinal** da assimetria é o da curva, e ela é a que a estrutura CM prevê: em primo split, um
`q` não-ressonante é inerte em `Z[ω]` e só divide `N_p = N(1 − π)` junto com `q²` (zero exceções
em 1.609 primos split até 30.000). A **magnitude** da saída não é a da curva. Ou o programa não
calcula `#E(F_p)` desta curva, ou mede outra coisa sobre outro conjunto sem dizer; nos dois casos
os números da saída não são evidência do que afirmam.

**Efeito na entrega.** `apoiado_parcialmente` sobrevive, porque o sinal é verdadeiro — mas é
verdadeiro por conta independente, não porque a saída o mostra. O escopo do que o dossiê atribui
à saída encolhe: de *"a saída apoia a assimetria (1.40 / 0.60)"* para *"a assimetria tem o sinal
que a saída registra; os valores da saída não são os da curva"*. E o inventário *"A saída não é
consistente consigo mesma"* omite a inconsistência maior, que é com a curva.

**Por que `maior` e não `bloqueante`:** o valor escolhido e a rota 1 continuam de pé; a parte
apoiada continua existindo, com fonte diferente. **Por que não `menor`:** a única evidência do
dossiê tem defeito demonstrado exatamente no trecho que ele chama de apoiado, e quem lê o dossiê
conclui que a saída mediu a curva. Este trecho já estava na primeira entrega; eu não o ataquei em
`RC-T-175`.

*Menor conserto:* duas frases em "Classificação nesta fase". No bullet *"Apoia uma parte"*:
*"Os valores da saída não são os da curva: `#E(F_p)` exato nos mesmos 664.579 primos dá excesso
médio `1.485` e `0.513` com `f_pred = 1/(q−1)`, e nenhum `q ≤ 199` tem as frações `0.2246` e
`0.1629` da linha `k = 1` (`RC-T-175-r2`). O sinal da assimetria é o da curva; a magnitude não."*
E, no inventário de inconsistências, que a saída também não é consistente com a curva que declara.

### 2 — `menor` · o zero de `k = 5` não-ressonante não é contagem de Poisson: é forçado, e o modelo que o dossiê usa é o que eu pus em `RC-T-175`

O dossiê diz que o zero em `k = 5` não-ressonante *"tem contagem esperada entre 0,47 e 0,91 …
com P(0) entre 0,40 e 0,63"* e que *"sem reexecução em várias escalas não se separa transição de
exaustão amostral"*. A contagem não é aleatória nesta curva: em primo split, `q` não-ressonante
só divide `N_p` com `q²`, e para `k ≥ 4` o quadrado do produto (`21.505² = 462.465.025`) passa do
teto de Hasse. Sobram os inertes com `p ≡ −1 (mod 623.645)`; os únicos candidatos ímpares com
`p ≡ 2 mod 3` até 10⁷ são `3.741.869 = 727 · 5.147` e `7.483.739 = 19 · 307 · 1.283`, ambos
compostos. A contagem é **exatamente 0**, e a de `k = 4` é exatamente 25 (a saída dá 27).

O veredito do dossiê — *registrado, não apoiado* — sobrevive e fica mais forte: o zero é
aritmética desta curva nesta escala (Hasse, estrutura inerte e dois números compostos), e isso se
decide **sem** o programa. O modelo de Poisson foi proposta minha (`RC-T-175`, achado 1 e
*Explicação rival*); o executor reconferiu a aritmética dele antes de aplicar, e a aritmética
estava certa — o modelo é que estava errado.

*Menor conserto:* trocar a oração da contagem esperada por *"e o zero em `k = 5` não-ressonante
é exato: em primo split um `q` não-ressonante só divide `N_p` com `q²`, o que para `k ≥ 4` passa do
teto de Hasse; sobram os inertes `p ≡ −1 (mod 623.645)`, e os dois candidatos até 10⁷
(`3.741.869` e `7.483.739`) são compostos (`RC-T-175-r2`)"*, e a frase final por *"não é lei nem
amostra: é aritmética desta curva nesta escala"*.

### 3 — `menor` · a anomalia dos dois pares de `K_crit` se resolve por definição na própria tabela

O dossiê conclui o inventário com *"Sem o fonte não se distingue definição diferente de erro"*,
valendo também para `5/4` contra `4/3`. A própria tabela da Fase 3 dá os dois pares: contar até o
primeiro zero dá `5/4`; qualquer limiar de fração `t` com `0,000041 < t ≤ 0,000147` dá `4/3`
(ressonante: `0,000147 ≥ t > 0,000011`; não-ressonante: `0,00088 ≥ t > 0,000041`). Na curva
exata, `5/4` é o que a contagem até o zero dá. O executor tem razão contra a minha terceira
leitura — escala não separa dois pares declarados na mesma escala —, mas uma diferença de
definição basta, e ela se lê na saída congelada. O que o fonte decide é **qual** limiar a Fase 4
usou, não se houve erro.

*Menor conserto:* no sub-bullet do número da transição, acrescentar *"a própria tabela da Fase 3
dá os dois pares: `5/4` contando até o primeiro zero, `4/3` com qualquer limiar de fração entre
`0,000041` e `0,000147`"*, e restringir a frase final à Formulação Precisa.

**Pergunta 10 (exclusões).** O bundle não mudou desde a montagem. A exclusão do `.cpp` continua
sem mudar a conclusão, e o achado 1 mostra que a curva se mede sem ele. **Pergunta 9
(ausência ou ineditismo).** A reentrega não afirma ineditismo; as afirmações de ausência novas
(`git ls-files` sem o fonte, `git cat-file -e` com exit 0) vêm com comando. Sem achado.

## Explicação rival

**Contra a entrega: *"a saída não apoia nada, e `apoiado_parcialmente` sobra só porque a curva
concorda no sinal".*** É meio verdadeira, e é o achado 1. Não derruba o valor: entre os dois que a
tarefa admite, `em_teste` continua falso (`T-182` está `criada`, ninguém executa o programa), e
existe uma parte apoiada — o sinal da assimetria e o padrão de zeros —, agora por conta
independente e reproduzível, não pela saída.

**Contra a minha própria medição**, que é o que sustenta os três achados:

- *"meu `N_p` está errado"* — morta: 3.242 primos iguais à força bruta, `π(10⁷) = 664.579`, o maior
  `N_p` abaixo do teto de Hasse; e, num script anterior desta rodada, os 3.040 inertes até 60.000
  com `N_p = p + 1` sem exceção;
- *"o programa usou outros `q`"* — não alcança a linha `k = 1` nem as médias da Fase 2, que
  comparei contra **todos** os `q ≤ 199`; alcança só as células `k ≥ 2`, e lá a suposição está
  declarada;
- *"a saída conta sobre outro denominador"* — nenhum denominador único serve: as razões entre a
  saída e a curva vão de `0,78` a `1,17` nas nove células não-nulas.

A rival à Fase 2 que `RC-T-175` registrou como não verificada — a dependência de `q` split ou
inerte em `Q(√−3)` é o que a teoria CM prevê — ficou **verificada numericamente**: as médias
tendem a `3/2` e `1/2`. Continua [NÃO LIDO] quanto a fonte publicada, e só toca `originalidade`,
que a entrega mantém `nao_avaliada`.

## O que não caiu

- **Os quatro consertos de `RC-T-175`.** `Δ K_crit = 1` saiu de *"apoia"*; `46 = π(199)` com `2`
  e `3`; a contradição da Formulação Precisa; o caminho `git show 5138c47a`. Fechei `RC-T-175`
  como `resolvida` por isso.
- **A divergência do executor contra mim no 2a procede.** `(−3/2) = −1` pelo símbolo de
  Kronecker (`2` é inerte em `Z[ω]`), então o `2` a regra classifica; quem o deixa fora é a
  própria saída. Minha frase estava imprecisa. Registro aqui, e não só em prosa de motivo, que o
  revisor errou e o executor acertou.
- **O teto de Hasse do executor** (`10.006.316,6`, no maior primo até 10⁷) é mais justo que o
  meu (`10.006.325`); o maior `N_p` real é `10.006.177`.
- **O argumento `q = 191` / `q = 193`** do achado 2b está certo, e a curva o confirma: as médias
  reais não formam os dois platôs de `1.40` e `0.60`.
- **O rebaixamento, a rota 1 e `apoiado_parcialmente`.** Tentei derrubar pelo achado 1 e não
  caíram.
- **Os seis itens do critério de morte**, reconferidos acima.
- **O script do executor**, reexecutado com saída byte-idêntica.
- **Gate de tautologia (§3):** não se aplica; a entrega não sobe fórmula nenhuma a R2+.
- **Propostas:** `outbox/propostas.md` não mudou desde que decidi as duas em `RC-T-175`
  (16:29:55). Nada a confirmar.
- **Não reconferi** a anomalia 4 (dossiês irmãos), fora do bundle e sem apoio da entrega.

## Oportunidades

- **`OP-720`, para `T-182`**, com o token da tarefa no título para o despertar a rotear. O
  critério de morte de `T-182` falha se a reexecução não reproduzir `1.40` e `0.60 ± 0.02`. Pelo
  achado 1, um programa **correto** sobre a curva falha nesse critério, e um que passa está
  errado sobre ela. O que devolve evidência a `C-020` é comparar a reexecução com a tabela exata
  acima, não com a saída de maio.
- **`OP-719`** continua valendo na pergunta (`K_crit` contra `B`), mas a premissa de Poisson dela
  cai pelo achado 2: em `k ≥ 4` o `K_crit` não-ressonante muda com `B` em degraus determinados
  pelos primos inertes `p ≡ −1 (mod ∏q)`, não por flutuação. `OP-720` registra isso.
