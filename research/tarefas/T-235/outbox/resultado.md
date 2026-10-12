---
id: RES-T-235
tipo_documento: evidencia.resultado_experimento
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-235
criado_em: 2026-10-11
atualizado_em: 2026-10-12
---

# RES-T-235 — sucessor corrigido de `cornacchia` (m2_ec_fast.cpp)

## 1. Pre-registro (escrito antes de compilar qualquer coisa)

Bundle `bundle:4e0bfb74-a350-4cb0-a359-98ab3932a8f8`. Objeto: `cornacchia` (l.16-66) da copia
congelada de `m2_ec_fast.cpp` (sha256 `4a367ad3ab25...`). Hipotese de partida de Guilherme Farias
Lima via `OP-893` / `RC-T-229` A1.

Tres bracos no MESMO binario, MESMA faixa (`p = 1 mod 3`, `7 <= p <= 10^6`):

- `ORIG` — `cornacchia` verbatim (contagem "antes");
- `A` — leitura LITERAL dos dois consertos de `OP-893`: l.22 passa a buscar nao-residuo CUBICO, e o
  laco de candidatos passa a testar tambem `u = 2*bb`; todo o resto identico a `ORIG`;
- `S` — o sucessor entregue: Cornacchia padrao para `p = x^2 + 3y^2` (raiz `sqrt(-3) = 2w+1` com
  `w` raiz cubica primitiva da unidade, reducao euclidiana ate `b^2 < p`, teste `(p-b^2)/3 = y^2`),
  com conversao explicita `(x,y) -> (s,t)` e saida normalizada `s <= t`.

Ground truth `eisenstein_bf` (verbatim, l.68-78), que devolve o par com `s` minimo e `t >= s`.

**Hipotese H-S:** se a raiz `sqrt(-3)` vier de um nao-residuo cubico e a reducao parar no primeiro
resto `b < sqrt(p)`, entao `p - b^2 = 3y^2` em todo primo `p = 1 mod 3`, porque `Z[sqrt(-3)]` tem
numero de classes 1 para a forma `x^2+3y^2` e o teorema de Cornacchia garante que o primeiro resto
abaixo de `sqrt(p)` e o `x` da representacao.
- Predicao: `S` devolve `false` em 0 primos e diverge (par ordenado) de `eisenstein_bf` em 0.
- Sucesso: `false(S) <= 1%` dos primos da faixa (39231 segundo OP-893 [relato: OP-893]) e divergencias = 0 (criterio da tarefa).
- Morte (da tarefa, pre-registrado no front matter): `false(S) > 1%` ou divergencia >= 1.

**Hipotese H-A (diagnostica, de OP-893):** os dois consertos literais bastam (`false(A) = 0`).
Predicao contraria derivada AGORA, antes de medir: com `u = 2b, v = 2y`, os candidatos do laco
devolvem `s = (u-v)/2 = b-y` (exige `b >= y`), `s = (u+v)/2` (nao satisfaz a forma em geral) e
`s = |u-v|/2 = |b-y|, t = 2y` (so vale se `b >= y`). Quando `b < y` a representacao correta e
`(y-b, b+y)`, cujo `u = 2s+t = 3y-b` nenhum candidato gera. Predicao: `A` ainda falha nos primos
em que o `b` da reducao satisfaz `b < y`; contar esses casos. `A` nao e o entregavel; e teste de
OP-893.

Rigor pretendido: R2 (verificacao computacional exaustiva numa faixa finita, com ground truth
independente). Nao e prova para todo `p`.

Controles: ground truth no output (`pi(10^6) = 78498`, 39231 primos na faixa [relato: OP-893], contagem `ORIG`
reproduzindo `33553 / 13042 / 20511` de OP-893); toda saida `true` de qualquer braco e conferida
por `s^2+st+t^2 = p`; tentativa de refutacao de `S` fora da faixa (ate `10^7`).

## 2. Execucao (comandos, na ordem)

Maquina: Windows 11, g++ 15.2.0 (MinGW-W64 UCRT), node v26.7.0 (`g++ --version`, `node --version`).

```
node codigo/gera-medicao.js <m2_ec_fast.cpp do bundle> codigo/cornacchia-sucessor.cpp <saida>/medicao.cpp
   -> fonte sha256 = 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e
   -> linhas verbatim = 1..79 de 312 (inclui cornacchia original e eisenstein_bf); sucessor sha256 = 82eb6a18f819...
g++ -O2 -std=c++17 -o medicao.exe medicao.cpp
g++ -O2 -std=c++17 -DCORNACCHIA_V2_SELFTEST -o self.exe cornacchia-sucessor.cpp && ./self.exe   -> selftest_falhas=0 (12 primos, tabela a mao)
./medicao.exe 1000000   -> tabelas/medicao-1e6.txt
./medicao.exe 10000000  -> tabelas/medicao-1e7.txt   (refutacao fora da faixa; 5 s de parede)
```
O gerador e a `main` (`codigo/main-medicao.inc`) estao na outbox; o `.cpp` gerado e regeneravel e nao foi guardado.

## 3. Ground truth (impresso antes das contagens, `tabelas/medicao-1e6.txt`)

- `pi(10^6) = 78498` reproduzido; `primos_na_faixa = 39231`; `eisenstein_bf_false_ou_invalido = 0` (o
  oraculo representa todos os 39231 e cada par satisfaz `s^2+st+t^2 = p`);
- `ORIG false = 33553 (g_cubo 13042, g_nao_cubo 20511)` — reproduz exatamente os numeros de OP-893.

## 4. Resultado, faixa p = 1 mod 3, 7 <= p <= 10^6 (39231 primos; fonte: `tabelas/medicao-1e6.txt`)

| braco | cai no fallback (`false`) | `true` com representacao invalida | diverge de `eisenstein_bf` |
|---|---|---|---|
| ORIG (antes) | 33553 (85,53%) | 0 | 0 normalizado; 5677 como par ordenado (so ordem de s,t) |
| A (2 consertos literais de OP-893) | 13082 (33,35%) | 0 | 0 normalizado; 13017 ordenado |
| **S (sucessor entregue)** | **0 (0%)** | 0 | **0, mesmo como par ordenado (s,t) contra a ordem de `eisenstein_bf` (s <= t); o `cornacchia` original difere dessa ordem em 5677 de 39231 pares** |

Normalizacao: `eisenstein_bf` devolve `s` minimo com `t >= s`; "normalizado" compara `(min,max)`; S
ja sai com `s <= t`, entao a comparacao de S e a do par ordenado, a mais estrita. A ordem de referencia
da tabela e a de `eisenstein_bf` (s <= t); a saida do ORIG nao a respeita em 5677 pares (`div_par_ordenado`).
Unicidade pressuposta: o oraculo e `rep_ok` tratam `(s,t)` com `0 <= s <= t` e `s^2+st+t^2 = p` como a
representacao unica de p; isso e premissa (fato classico sobre primos p = 1 mod 3, nao reprovado aqui),
e a medicao nao a testa: `rep_ok` confere a identidade, nao a unicidade.

Refutacao fora da faixa (`tabelas/medicao-1e7.txt`, 332194 primos ate 10^7): S `false = 0`, divergencia 0,
representacao invalida 0; ORIG `false = 285128`, A `false = 110814`.

## 5. Leitura

- Criterio de morte da tarefa (`false(S) > 1%` ou divergencia >= 1): **NAO disparou** nesta medicao
  (0 e 0). Rigor R2: exaustivo em 39231 primos (e 332194 ate 10^7) contra um oraculo independente
  (forca bruta); nao e prova para todo p.
- H-A (diagnostica de OP-893) **refutada na parte "os dois consertos bastam"**: A ainda cai no fallback
  em 13082 primos. Nos 13082, o `bf` tem `t` impar, que equivale ao caso `x < y` previsto no pre-registro
  (`t` par <=> `x >= y`, derivado das formulas de conversao; a checagem direta e `a_false_xlty == a_false`).
  Os dois consertos de OP-893 sao necessarios mas nao suficientes: falta a conversao `(x,y) -> (s,t)` do caso x<y.
- O ganho de S nao vem so de acertar a raiz: S tambem troca o criterio de parada do laco. Esta medicao
  nao isola a contribuicao de cada mudanca de S alem do que ORIG vs A mostra.
- Tempo: nao medido (informativo e fora do criterio; OP-893 sobre tempo ate 10^8 NAO foi tentado).

## 6. Onde o integrador coloca o sucessor

Copiar `outbox/codigo/cornacchia-sucessor.cpp` para `research/evidencias/cornacchia-v2.cpp` sem editar o
corpo (cabecalho `research-meta` e comentario "Sucessor de ..." ja estao no arquivo; ajustar `id` se o
validador exigir), com `.log.md` e sidecar conforme `AGENTS.md` 2.6/2.8. `gera-medicao.js` e
`main-medicao.inc` acompanham como evidencia regeneravel. Em `m2_ec_fast.cpp` (legado, intocado) a
troca `cornacchia(p,s,t)` por `cornacchia_v2(p,s,t)` em `compute_ap_fast` **NAO e drop-in**: a guarda
`c[i]==-c[0]` do chamador depende da ordem (s,t), que o sucessor muda (s <= t) em relacao ao original; o
parecer RC-T-235 mediu 33 regressoes de a_p em 1609 primos (ex. p=3547) [relato: RC-T-235, nao reproduzido
nesta tarefa]. A troca exige revisar essa guarda; o defeito de `compute_ap_fast` esta em OP-899. Esta tarefa
nao edita o chamador.

## 7. Transferencia

A estrutura abstrata (conserto de caso-limite por construcao: verificar a identidade em vez de
confiar em candidatos heuristicos, e medir contra um oraculo por forca bruta) se aplica a outras
funcoes `*_fast` do mesmo arquivo? Resposta: **sim, como hipotese**. Candidatas: demais rotinas de `m2_ec_fast.cpp`
que tem fallback (`eisenstein_bf`-like). Custo de testar: baixo (minutos, mesmo modelo). Risco de falsa
analogia: alto; cada rotina tem outro defeito possivel. Transferencia gera hipotese, nao prova.

## 8. Impedimentos

Nenhum. Preflight rodado ao fim (resultado no relato de entrega).
