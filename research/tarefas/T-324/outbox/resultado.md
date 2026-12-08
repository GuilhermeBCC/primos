---
id: research.tarefas.T-324.outbox.resultado
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-08
atualizado_em: 2026-12-08
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# T-324 — conferência da prova própria de que a Cholesky IEEE do lab certifica sem H1 (rota IEEE)

**Executor:** `sub-cient-q`, papel `agente-cientifico`. **Estado de execução:** `passou` (o critério de morte
pré-registrado da tarefa não disparou; `passou` não é prova correta nem claim confirmado, `AGENTS.md` §2.2). Quem
julga o mérito da prova é o `revisor-critico`. Nada aqui afirma originalidade (`AGENTS.md` §2.12), emenda C-114 ou
cria C-NNN.

Todos os comandos rodaram com Node v26.7.0, a partir de `outbox/` desta tarefa, sobre as cópias congeladas do bundle
(`BUN` abaixo = `../bundle/arquivos`, caminhos relativos a `outbox/`). Digests são `sha256` dos bytes do disco.

## 0. Definição, hipótese, predição, critério (escritos antes de medir)

- **Definição.** Proposição P do rascunho §2: se `choleskyOk` devolve `true` sobre a matriz simétrica Ã (triângulo
  inferior), de ordem n, então λ_min(Ã) ≥ −B, com B explícito (rascunho §2), sob o modelo §1 e a hipótese (E).
- **Hipótese.** Se a prova da §3 está certa, então em toda matriz com `choleskyOk=true` o autovalor mínimo exato
  satisfaz λ_min ≥ −B, e a folga L−(d̂+1) dos níveis a=112 e a=113 supera B.
- **Predição.** A reexecução reproduz folga/B ≥ 1 nos dois níveis; nenhum caso exato viola λ_min ≥ −B.
- **Critério de morte** (o da tarefa): (1) folga/B < 1 num nível, ou controle de (E) fora do esperado; (2) caso com
  `choleskyOk=true` e λ_min < −B; (3) passo da §3 cuja desigualdade escrita é falsa. Nenhum disparou.
- **Rigor pretendido:** R1 (verificação computacional exata de amostra mais releitura de prova; não é prova formal
  mecanizada).

## 1. Passo 1 — reexecução de `cholesky-ieee-cota.js`

**O que difere da execução original.** O TSV real `rodada-alvo115.tsv` (2 811 774 B) não cabe no bundle (teto de
1 000 000 B). O script só lê as colunas `m`, `a`, `status`. Construí um TSV **sintético** com as mesmas contagens e os
mesmos extremos de `m` por (a, status) da tabela de "Dados transcritos 1" do bundle, que eu gerei na montagem a partir
do TSV real (sha256 do real `d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29`). O que a reexecução
exercita é, portanto, a conta de B e os controles dado (n, a); **não** exercita a leitura do TSV real em si, que foi
feita na montagem, fora desta etapa.

```
node codigo/gerar-tsv-sintetico.js tabelas/tsv-sintetico.tsv     # 75314 linhas de dados (apagado depois: 1,8 MB, regenerável)
node codigo/cholesky-ieee-cota.js tabelas/tsv-sintetico.tsv > tabelas/cholesky-ieee-cota.saida.txt   # exit 0
node codigo/comparar-saida.js ../bundle/instrucoes.md tabelas/cholesky-ieee-cota.saida.txt
```

- `codigo/cholesky-ieee-cota.js` era cópia byte a byte do original (`cmp` igual, `sha256 5f3a9455aae934f8957df103379601bd06f4988391126a2af0ee91be7a6314d2`) quando rodei. Depois, o portão `CODIGO_SEM_INTERFACE` de `tarefas.js` exigiu `module.exports` e `require.main === module`, e embrulhei o corpo de cada `.js` de `codigo/` em `function main()` sem mudar linha alguma da lógica. Reexecutei tudo: as saídas de `tabelas/` (cholesky-ieee-cota, recalcular-B, rump-cota, hipotese-finito, teste-grafo-completo, controle-ieee) têm o mesmo `sha256` de antes do embrulho, e `teste-exato.js` (500 casos, semente 324001, fator 0.01) reproduz byte a byte `tabelas/teste-exato.controle-dentes.fator0.01.txt`. Agora o arquivo tem `sha256 35f2eb4f08fc796eb4c80122838c10aa057dc02647f365bb7af40dfd55ba16f5`.
- Saída: `tabelas/cholesky-ieee-cota.saida.txt`, `sha256 4a934146aa887de004a6f27a74eeff70a7f3c7f2663581587410392b32cf34cb`.
  Conferida contra a transcrição do bundle: **as linhas 2 a 7 são idênticas** (as duas linhas NIVEL, SQRT, FMA, Node,
  RESULTADO); só a linha 1 difere (nome do arquivo e ordem em que os dois níveis são listados, que depende da
  ordem das linhas do TSV).

| nível | L | d̂ = fl(−1+t̂) | folga L−(d̂+1) | B (s=u) | folga/B |
|---|---|---|---|---|---|
| a=112 (n=771) | 113 | 111.999887 | 1.130000e-4 | 7.410742e-9 | 1.5248e+4 |
| a=113 (n=809) | 114 | 112.999886 | 1.140000e-4 | 8.231095e-9 | 1.3850e+4 |

Quantidade: folga/B é razão de dois valores absolutos de λ (sem unidade). Reproduz o que o rascunho §4 registra.
Controles do próprio script: `Math.sqrt` 0 fora em 200008 valores (semente 20261208); FMA 0 fundidos em 5e6 chamadas.

**Recálculo independente** (código novo, `codigo/recalcular-B.js`, saída `tabelas/recalcular-B.saida.txt`,
`sha256 e9af8fae…bd`): d̂, folga e B saem iguais, nos 7 algarismos impressos, aos de `cholesky-ieee-cota.js`. Mais:
B(n) é estritamente crescente em n = 2..1000 com d̂ fixo (checado ponto a ponto), então o maior |S| do nível cobre o
nível; trocar μ por 0 ou por 2^-1022 não muda B nos 7 algarismos impressos (o termo de μ é desprezível no regime do lab);
com s = 2^-40 a folga/B cai a 6,87e+2 e 6,53e+2, ainda ≥ 1. Esses dois últimos são sensibilidade, não prova.

## 2. Passo 2 — a prova da §3 refeita passo a passo

Refiz cada passo com o contador de fatores. **Nenhuma desigualdade escrita é falsa**: o critério de morte (3) não
disparou. Passo a passo, com o que conferi:

- **(a)** Em ponto flutuante, d − p ≤ d porque p = fl(l̂²) ≥ 0 e o arredondamento é monótono; d > 0 então vale por
  teste e d ≤ ã_jj. Se algum l̂_ik (k < i) é ±∞ ou NaN, entra em d_i como quadrado (+∞ ou NaN), d_i vira −∞ ou NaN, e
  `!(d > 0)` devolve `false`; todo l̂_ik é usado na coluna i, que sempre é processada. Logo `true` implica tudo finito.
  **Furo achado, não falsificador:** o passo (a) usa, sem declarar, que Ã é **finita**. Com ã_jj = +∞,
  `choleskyOk` devolve `true`: `choleskyOk([+Inf])` e `[[+Inf,.],[0,1]]` dão `true`, porque √∞ = ∞ e s/∞ = 0
  (`node codigo/hipotese-finito.js …`, `tabelas/hipotese-finito.saida.txt`). A afirmação "nenhuma divisão é por ∞"
  só vale para Ã finita. Menor conserto: acrescentar "Ã finita" à Proposição. No lab, Ã tem diagonal d̂ ≈ 112–113 e
  entradas em [−1, 0], então a hipótese vale lá (leitura da §0 do rascunho; M vem de `tetoTheta`, que não pude reler
  fora do bundle além das linhas 165–205 que li na montagem).
- **(b)** (1+δ) e (1+δ)^−1 com |δ| ≤ u ficam em [1−u, (1−u)^−1] (porque 1/(1+u) ≥ 1−u e 1+u ≤ 1/(1−u)); (1+σ)^−2 em
  [(1−s)², (1−s)^−2] (porque 1/(1+s) ≥ 1−s). Produto de ≤ n fatores do primeiro tipo e um do segundo fica em
  [X^−1, X], e |c−1| ≤ X−1 porque 1 − 1/X ≤ X − 1. Conferido.
- **(c)** Recontei: d_{k−1} = d_k/(1+β_k) + p_k. O termo p_k atravessa k−1 divisões por (1+β) e carrega um (1+α_k):
  k ≤ j ≤ n−1 fatores. O d̂ atravessa j fatores β e vira l̂_jj²(1+σ_j)^−2. Os η de p_k somam ≤ jμX ≤ nμX. Conferido.
- **(d)** Fora da diagonal, índices de 0 a n−1, i > j: cadeia de j subtrações, uma divisão final com (1+ζ) ou η'
  (nunca os dois), então ≤ j+1 ≤ n−1 fatores no termo principal e ≤ j ≤ n−1 nos q_k. O resíduo é ≤ X·μ·(n + l̂_jj).
  Conferido; o "n" da cota é folgado.
- **(e)** |E_ij| ≤ ε(|L̂||L̂|ᵀ)_ij + Xμ(n + max l̂_jj); ‖E‖₂ ≤ ‖|E|‖₂ ≤ ‖F‖₂ (F ≥ 0, |E| ≤ F) é o argumento
  de monotonia de Perron-Frobenius, que vale; ‖|L̂||L̂|ᵀ‖₂ = ‖|L̂|‖₂² ≤ ‖L̂‖_F²; Σ_k l̂_jk² ≤ X(ã_jj + nμX) sai de (c) com
  c ≥ 1/X; somando em j dá X(tr Ã + n²μX); a parte de μ tem norma ≤ n·Xμ(n + max l̂) porque ‖𝟙𝟙ᵀ‖₂ = n. Soma = B. Conferido.
- **(f)** E é simétrica (Ã e L̂L̂ᵀ são), λ_min(Ã) ≥ λ_min(L̂L̂ᵀ) − ‖E‖₂ ≥ −B. Para o corolário, x = 1_K/√k dá
  xᵀM̃x = k desde que M̃_ii = 1 e M̃_ij = 1 em toda aresta de K; o primeiro vale porque a diagonal de Ã é d̂ para todo i
  e M̃ = (d̂+1)I − Ã (aritmética exata, d̂+1 é real); o segundo depende de M_ij = 1 nas arestas, que é leitura de
  `tetoTheta` (rascunho §0), **não** conferida por mim sobre o código executado nos nós. ω inteiro e ω ≤ λ_max < a+1 dão ω ≤ a.
- **Script versus proposição.** `cholesky-ieee-cota.js` usa max l̂_jj ≤ (Y+1)/2, Y = X(d̂ + nμX). Vale: l̂_jj² ≤
  X(ã_jj + nμX) = Y e (Y+1)/2 ≥ √Y; B é crescente em l̂_max. Usa tr Ã = n·d̂ exato (diagonal uniforme). Usa
  `t = L − 1e-6·L` e `d̂ = fl(−1 + t)` na mesma ordem de `theta-escala.js` l. 199, 202 (lidas na montagem).

**Conferência cruzada com Rump 2006, Teorema 2.3** `[LIDO — §1–§2 até o Corolário 2.4, com a prova do Teorema 2.3]`.
O texto foi extraído de PDF e perdeu os símbolos gregos e os de ≤; reconstruí o enunciado a partir do contexto, então esta
conferência herda esse risco. Reconstrução: se a Cholesky roda até o fim, λ_min(A) > −‖Δ(A)‖₂, com
Δ_ij = γ_{s(i,j)+2} d_i d_j + M·η, d_j = ((1−γ_jj)^−1 a_jj)^{1/2}, M = 3(2n + max a_jj) e γ_k = kε/(1−kε); não se supõe A
semidefinida e o underflow é tratado. No caso denso (s ≤ n−1) e usando que a parte γ·d·dᵀ tem posto 1,
`node codigo/rump-cota.js` (`tabelas/rump-cota.saida.txt`) dá **7.401155e-9** (a=112, n=771) e **8.220946e-9** (a=113,
n=809), isto é, **0,999 × B** da Proposição nos dois níveis. A Proposição tem a mesma forma que o teorema publicado e
uma constante 0,1% maior. Isso apoia o enunciado de que uma Cholesky que termina certifica sem A definida positiva
a priori; **não** aposenta o parecer do crítico sobre a prova própria (a prova de Rump foi lida, a de rascunho foi só
conferida). O texto de Rump declara trabalhar em uma só precisão e avisa do risco de precisão estendida em PC, que é
o mesmo conteúdo de (E).

## 3. Passo 3 — teste exato independente de refutação

`codigo/teste-exato.js` extrai `choleskyOk` **verbatim** de `theta-escala.js` (com `extrair-declaracao-js.js`), roda-o em
matrizes simétricas adversárias de ordem n = 2..7 e, quando devolve `true`, confere em racional exato (BigInt, todos os
menores principais pelo método de Bareiss) se Ã + B·I é semidefinida positiva, isto é, λ_min(Ã) ≥ −B. B usa o
**max l̂_jj do fator calculado** e tr Ã exato (e, em paralelo, a forma do script, com o limite (Y+1)/2; as duas
passaram). A rotina lê só o triângulo inferior: em cada caso o resultado é igual com lixo (1e300, −3,7) no triângulo
superior (`lixo_discord` = 0), e a booleana da cópia instrumentada coincide com a de `choleskyOk` (`bool_discord` = 0).

Famílias (6): Gram G Gᵀ de posto n−1 ou n−2 em escala unitária; o mesmo com escalas de linha 2^e, e de −520 a 500; posto
baixo com escalas extremas; o formato do lab (diagonal D ≈ n−1, resto −1, com D varrendo ±4 ulps); o formato do lab com
arestas aleatórias e entradas livres em [−1, 0]; Gram com perturbação relativa 2^-50. Em 70% dos casos a diagonal
é empurrada de −2 a +6 ulps para a fronteira.

| execução | semente | casos | `choleskyOk=true` | `false` | violações de λ_min ≥ −B | max f* |
|---|---|---|---|---|---|---|
| principal | 324001 | 6000 | 2669 | 3331 | **0** | 0.0555572509765625 |
| piloto (fator 1) | 324001 | 500 | 209 | 291 | 0 | 0.0225982666015625 |
| piloto | 324002 (fator 0,01) | 400 | 180 | 220 | 0 | 0.0058746337890625 |

f* = max(0, −λ_min)/B, medido por bissecção exata de 16 bits (limite superior). Nas 2669 matrizes `true` da execução
principal: f* = 0 em 2583, em (0, 1e-3] em 50, em (1e-3, 1e-2] em 20, em (1e-2, 1e-1] em 16, e acima de 0,1 em
nenhuma. Ou seja, **existem** matrizes com `choleskyOk=true` e f* > 0 (50 + 20 + 16 = 86 delas), então o teste não é vazio, e a pior
chegou a f* = 0.0555572509765625 (aprox. 5.6% de B). Cobertura de regime nessa execução: 8 casos `true` com entrada subnormal, 378 com |entrada| mínima
< 2^-511 (quadrados na faixa subnormal) e 338 com entrada acima de 2^500.

**Controle de que o teste morde.** Com o limite apertado a 1% de B (`fator_B = 0.01`), a mesma semente 324001 (500 casos) dá 3
violações, achadas pelo mesmo código (`tabelas/teste-exato.controle-dentes.fator0.01.txt`). O critério (2) não
disparou com fator 1.

**Parte em escala do lab, com λ_min conhecido em forma fechada.** Grafo completo: Ã = (D+1)I − J, diagonal D, fora −1, onde
λ_min = D + 1 − n exatamente (autovetor 𝟙/√n). `node codigo/teste-grafo-completo.js …`
(`tabelas/teste-grafo-completo.saida.txt`): para n = 50, 200, 771 e 809 busca por bissecção a menor D = (n−1) + k ulp
com `choleskyOk=true` e confere λ_min ≥ −B com o fator real. Em todos, 0 violações, e um ulp abaixo `choleskyOk=false`.
Em n=200, k=−3, a Cholesky **termina** com λ_min = −8.5265e-14 < 0 (−λ_min/B = 9.553e-5): o rounding real faz a
Cholesky passar numa matriz indefinida, e B (8.9257e-10) a cobre com folga de ~10^4. Em n = 771 e 809, na fronteira,
−λ_min/B < 0 (λ_min > 0). Estes testes são um teste do formato do lab, não dos nós theta: os 47819 + 619 nós reais
têm grafos incompletos e λ_min desconhecido.

**O que o passo 3 não cobre:** n > 7 fora do grafo completo; entradas subnormais (poucos casos) e matrizes que
estouram o overflow (nenhuma gerada de propósito, e (a) as trata por argumento, não por teste); só uma máquina, uma versão de Node.

## 4. Passo 4 — controles de (E)

(E): o Node executa cada operação do código como uma operação binary64 separada, arredondada ao mais próximo.

1. Os controles do script original (passo 1): `Math.sqrt` 0 fora em 200008 valores (expoentes −70 a 19, mais 8 bordas);
   FMA 0 em 5e6 chamadas de `a*b − c`. Limite: o teste de FMA exercita a expressão `a*b - c` numa função isolada, **não** o
   padrão `s -= A[i]*A[j]` dentro de `choleskyOk`.
2. **Controle novo sobre o código real** (`codigo/controle-ieee.js`, `tabelas/controle-ieee.seed324.txt`, `sha256
   76efec61…4b`, semente 324, 30000 matrizes 3..6, após 200000 chamadas de aquecimento para o otimizador). `choleskyOk` é
   extraído verbatim com só `return true;` trocado por `return A;`. Cada operação é emulada em BigInt, com
   arredondamento ao mais próximo e empate ao par, em duas variantes: separada (norma) e fundida (FMA). Resultado:
   29765 fatorações completas, 235 com pivô ≤ 0; **L do Node = emulação separada, bit a bit, em 29765 de 29765**
   (`diferente_separada` 0, `pivo_discorda` 0), e a emulação fundida daria outro L em 25759 desses casos, então o teste
   distingue FMA de não-FMA. Cobre o `d -= …` e o `s -= …` do código real e a divisão e a raiz (raiz inteira por
   `isqrt` em BigInt, não por `Math.sqrt`).
3. **O que (E) continua sem cobrir.** Faixa subnormal (o emulador só trata faixa normal, entradas em [2^-20, 2^20]);
   outros processadores, outras versões de Node/V8, outros modos de FTZ/DAZ (a sensibilidade μ=2^-1022 do passo 1 mostra que o
   regime do lab é insensível a μ, mas isso não substitui o controle); compilação em níveis diferentes do JIT além do que o
   aquecimento atinge; `Float64Array` com NaN canonicalizado. O 0 do controle de FMA é sobre esta máquina e este Node, e uma
   amostra finita não prova a norma. (E) permanece **hipótese**.

## 5. Passo 5 — fontes

| fonte | marcador | o que sustenta |
|---|---|---|
| Rump 2006, BIT 46:433-452, `tuhh.de/ti3/paper/rump/Ru06c.pdf`, sha256 do PDF `68cc0e5f…8e` | `[LIDO — §1–§2 até o Corolário 2.4, incluindo o Teorema 2.3 e sua prova]`; texto extraído com símbolos perdidos; §3 em diante **não lido** | mesmo enunciado que a Proposição (Cholesky roda até o fim ⇒ λ_min > −‖Δ‖), sem A definida positiva, com underflow; veja §2 acima |
| Demmel, LAWN 14 (1989), `…/scalapack/lawns/lawn14.pdf`, sha256 `0bfccb05…3f` | `[LIDO — resumo, §2 Algoritmo 2.1, Lema 2.1 e Teorema 2.1]`, fórmulas ilegíveis na extração; §3 **não lido** | o Lema 2.1 e o Teorema 2.1 do trecho lido supõem H simétrica definida positiva no algoritmo. Não afirmo que o LAWN 14 não trate o caso sem definição positiva em outro lugar: o corpo todo não foi lido |
| Rump-Jeannerod 2014, SIMAX 35(2):684-698, doi 10.1137/130927231 | `[NÃO ABERTO]` (SIAM com paywall; `RuJe14.pdf` e `RuJe13.pdf` devolveram HTML; `tore.tuhh.de` só metadados) | **vão de literatura.** Nada que dependa dele foi concluído. Citação de segunda mão: Rump, NOLTA 6(1):1-4 (2015), `Ru14c.pdf`, sha256 `54086dc9…ad`, `[LIDO — resumo e §1]`, atribui ao resultado a forma |A − GGᵀ| ≤ (n+1)u|G||Gᵀ| para a Cholesky calculada, **sob a hipótese declarada de ausência de overflow e de underflow** |
| Higham 10.3/10.7 | `[NÃO ABERTO]` | fora do pedido desta tarefa; é o critério de OP-1066, não deste. Vão declarado |

A conclusão de OP-1066 sobre Higham **não** sai daqui. Rump 2006 trata a extensão a matriz não definida positiva e com
underflow e é a fonte primária aberta mais próxima da Proposição que consegui ler; Rump-Jeannerod continua vão.

## 6. O que a entrega afirma, e o limite

**Afirma, como resultado computacional (R1):**
1. a reexecução reproduz folga/B ≥ 1 nos níveis a=112 (1,5248e+4) e a=113 (1,3850e+4), sobre dados reconstruídos de
   uma tabela de montagem (§1);
2. nenhum passo da §3 do rascunho falhou ao ser refeito; um **hipótese não escrita** (Ã finita) foi achado e tem conserto
   de uma linha (§2);
3. em 2669 matrizes adversárias com `choleskyOk=true` (n ≤ 7), mais 12 cálculos do grafo completo até n = 809,
   λ_min ≥ −B vale em todas, conferido em aritmética exata, e a pior razão f* = max(0, −λ_min)/B foi 0.0555572509765625;
4. o código real de `choleskyOk` concorda bit a bit com a emulação IEEE separada em 29765 fatorações, e o teste distingue
   FMA;
5. uma leitura do Teorema 2.3 de Rump 2006 dá a mesma cota a 0,1%.

**Fica condicional:** (E) o Node (e a máquina) cumpre a ECMA-262/IEEE 754; Ã finita; M_ij = 1 em toda aresta e M_ii = 1 nos
nós reais (leitura de código, não conferida por teste nos nós); a validade de **toda** a cadeia para n ≈ 771–809
vem da prova, não de teste exato (o teste exato chega a n ≤ 7 e ao grafo completo); a leitura de Rump 2006 é
reconstrução de texto degradado.

**Não afirma:** que a prova está correta (do `revisor-critico`); que H1 saiu de C-114 (rito da `FLUXO.md` §12, do
integrador); que ω(C1000.9) ≤ 114 (os 11 nós `falhou` e os 77 `grande` do nível a=113 da tabela de montagem não são
cobertos por esta rota e fogem desta tarefa); originalidade (`AGENTS.md` §2.12).

**Refutação encontrada:** nenhuma que dispare o critério de morte. Um furo de enunciado (Ã finita) e o limite
de (E) acima.

## 7. Transferência

**A estrutura abstrata se aplica a outra frente? Sim.** Estrutura: "uma Cholesky em ponto flutuante que termina, mais
uma cota explícita a priori em tr Ã e n, certifica λ_min ≥ −B sem pressupor positividade". Frentes candidatas: qualquer
lab que certifique λ_max ou semidefinição de uma matriz por fatoração em `double` (os outros usos de `theta-escala.js`,
certificados de SDP). Custo de testar: baixo (rodar `teste-exato.js` e `recalcular-B.js` com o n e o d̂ do caso).
Risco de falsa analogia: a folga de 10^4 vem de d̂ ≈ 112–113 contra 1e-4 de folga e de n < 10^3; em matriz com n ~
10^5 ou condicionamento pior, B cresce com n² e pode engolir a folga.

## 8. Arquivos e digests

`sha256` dos bytes do disco, depois do embrulho em `main()` (comando: `sha256sum codigo/*.js tabelas/*.txt`, a partir de `outbox/`):

| arquivo | sha256 |
|---|---|
| `codigo/cholesky-ieee-cota.js` | `35f2eb4f08fc796eb4c80122838c10aa057dc02647f365bb7af40dfd55ba16f5` |
| `codigo/comparar-saida.js` | `0649b083e8365ad56cb531620d15102f28b34db7ff54aa168682c57827be91e4` |
| `codigo/controle-ieee.js` | `1bbdde4edff7036bed936ab948b8f57abede41353ab3550db682b090e3e9bf2b` |
| `codigo/gerar-tsv-sintetico.js` | `00ad80d9d638f0770cdeca326ff6e1b08964e06c83044dbd988b96379b712b94` |
| `codigo/hipotese-finito.js` | `aa98da0f5e6bb1b96a54b639e63e93395df4e738d68a9e1d1ee01d44b5c938fe` |
| `codigo/recalcular-B.js` | `23aefb1baf35dcd11ce51d330de3259443c433052030cecb6df33cfeef256535` |
| `codigo/rump-cota.js` | `13f9d29f40cd91141dd42f93ef72048e968f20b5fdec82126a52a2e246b4b7e0` |
| `codigo/teste-exato.js` | `2e4a0686031922fb98c177bc65810e0ff35ab410993f935996490ccbf297ca8e` |
| `codigo/teste-grafo-completo.js` | `730aff733c6a8ba3de26efb038b832c748977636f043f8321140de8c8fdbb753` |
| `tabelas/cholesky-ieee-cota.saida.txt` | `4a934146aa887de004a6f27a74eeff70a7f3c7f2663581587410392b32cf34cb` |
| `tabelas/teste-exato.seed324001.txt` | `6ba326c9c64e8193ac28700423ae643945eeac2f6724a19a57a7105558294c59` |
| `tabelas/teste-exato.controle-dentes.fator0.01.txt` | `6d1d93d39308e8cfc3ca356959469cdbcb4ece1f46929c0e04de9a9c6ada8bd1` |
| `tabelas/controle-ieee.seed324.txt` | `76efec6177e5d5061baba537f8e1c3efd5c8a4cd3d33f7315c938e6d3fdf593c` |
| `tabelas/teste-grafo-completo.saida.txt` | `f1d90f0d619ed74224bfade76d9c2ffe5bb11ce83f52521f355b6ef05e4ea3dd` |
| `tabelas/recalcular-B.saida.txt` | `e9af8fae5c8e3dafed8e1378a5218252cea99da88af158a6b24902dc1b1f3dc7` |
| `tabelas/rump-cota.saida.txt` | `3b84ca7549063182f68a5a002d0c6b7b47a8e8e642fae7d14b09cf67acf840ab` |
| `tabelas/hipotese-finito.saida.txt` | `7984b9564b8ab8a47bd18181bbdca94090052f3a10f3ba5482955fe45efa0ed2` |

Comandos para regenerar (a partir de `outbox/`; `BUN=../bundle/arquivos`):
`node codigo/teste-exato.js $BUN/research/labs/clique-maximo-espacos/experimentos/theta-escala.js $BUN/research/ferramentas/extrair-declaracao-js.js 324001 6000 1`
(cerca de 4 minutos); `… controle-ieee.js <os mesmos dois> 324 30000`; `… teste-grafo-completo.js <os mesmos dois>`;
`node codigo/recalcular-B.js`; `node codigo/rump-cota.js`.
