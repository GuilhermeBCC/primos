---
id: T-077:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-077
ator: agente-2
criado_em: 2026-08-20
---

# T-077 — resultado

**Estado de execução:** `inconclusivo`.
**Rigor alcançado:** R2 (censo exato sobre dado congelado, com ground truth reproduzido e
controle de multiplicidade exaustivo; nenhuma quantidade nova de `p` foi calculada).

O critério de morte pré-registrado **não disparou**: 33 rótulos de `L` particionam exatamente
`{28, 221, 226, 550, 563}` contra as outras 24. Mas `passou` seria leitura errada, e a razão é
o próprio controle que o bundle exigiu: dos 33, **30 são circulares por construção** e **2 dos
3 restantes separam os 118.755 alvos possíveis**, isto é, separam qualquer coisa. Sobra **um**
rótulo estrutural não vazio, e ele não cruza a barra pré-registrada do modelo nulo.

Isto não é claim, não é promoção, e a leitura de mérito é do `revisor-critico`.

Fonte de todo número deste documento: `outbox/codigo/analise.js`, saída integral em
`outbox/tabelas/saida_analise.txt`. Rodado com `node v26.7.0`, comando
`node outbox/codigo/analise.js`, exit 0, **0 linhas `FALHA`** (`grep -c FALHA` sobre a saída
devolve 0). Todo dado de entrada está embutido no script **verbatim** de `bundle/instrucoes.md`;
o script não abre arquivo nenhum e não usa rede.

---

## 1. Hipótese, predição e critérios (§2 do papel, escritos antes de rodar)

- **Hipótese:** se a partição 24/5 das órbitas sobreviventes é propriedade de um **rótulo por
  órbita** e não da ação de `G = S4 × C2`, então existe rótulo produzido pela enumeração de
  T-053 cujos valores nas 5 são disjuntos dos valores nas 24, **porque** um rótulo é função
  constante na órbita e uma partição induzida por rótulo é união de fibras dele.
- **Predição:** ao varrer o conjunto `L` fixado antes de olhar, espera-se `n_real ≥ 1` com
  fração nula pequena.
- **Critério de sucesso:** apoiada se existir rótulo com `n_real ≥ 1` **e** fração de alvos
  nulos com contagem `≥ n_real` pequena, **e** o rótulo não for função de `T_O`.
- **Critério de morte (o da `tarefa.md`, verbatim, não reescrito):** "falha se, esgotados os
  rótulos que a enumeração de T-053 produz por órbita, nenhum particionar exatamente
  {28,221,226,550,563} contra as outras 24, porque então a família é propriedade da ação e não
  do rótulo, e a pergunta muda de objeto."
- **Rigor pretendido:** R2.

### 1.1 Uma decisão de método declarada antes de qualquer medição: os dois estratos

`L` foi partido em dois estratos **antes** de rodar, e a razão é de mecanismo, não de
conveniência:

- **Estrato 1 — rótulos derivados de `T_O` ou do ajuste de forma fechada** (`T_O(p)`, `W(p)`,
  `base_usada`, `rank`, coeficientes, sinais). A família B **foi definida** pela forma fechada
  de `T_O` (bundle item N, T-075 §4). Um rótulo deste estrato que separe a família B está
  reproduzindo a própria definição dela. Separar aqui é tautologia, não explicação.
- **Estrato 2 — rótulos estruturais**: função **só** da máscara e da ação de `G`. Nenhum primo,
  nenhum `T_O`, nenhum ajuste. É o único estrato onde separar poderia *explicar*.

O bundle não pediu essa separação. Ela é minha, está declarada aqui antes dos números, e o
resultado é reportado nos dois estratos em toda medição abaixo, para que quem revisar possa
descartá-la e reler os agregados.

---

## 2. Ground truth primeiro (§3 do papel)

O programa reconstrói o universo inteiro (`2^14` máscaras sob `G` de ordem 48) a partir de
`FACTORS`, `transformFactor` e `orbitasDeMascaras` **verbatim** do item (I) do bundle, e se
confere contra valor congelado **antes** de produzir qualquer resultado. `analise.js` bloco 0,
saída linhas 5–17. A tabela `π(x)` do §3 do papel não se aplica (esta tarefa não tem crivo);
os valores tabelados aqui são as contagens congeladas do próprio bundle.

| verificação | esperado (fonte congelada) | obtido |
|---|---|---|
| ordem de `G` | 48 (item I) | 48 |
| número de fatores | 14 (item I) | 14 |
| tamanhos das 7 classes de `classify_pair` | `TAM_ESPERADO` (item I) | idênticos |
| órbitas totais incluindo grau 0 | 572 (item M) | 572 |
| órbitas de grau 1..14 | 571 (item M) | 571 |
| soma dos tamanhos de órbita | 16384 (item M) | 16384 |
| `(grau, tamanho, representante)` das 29 | tabela (A) | 29/29, zero divergências |
| `(grau, tamanho)` das 36 | tabela (C) | 36/36, zero divergências |
| `W(61) = T_61/|O|` assume 2 valores nas 29 | CONFLITO 3 | `{-70224, 1008}` |
| `W(61)` inteiro nas 29 | CONFLITO 3 | true |

Falhou qualquer uma, o programa aborta com `process.exit(1)` e nenhum resultado dele vale.
Nenhuma falhou.

**Verificação adicional, e ela importa:** todo rótulo do estrato 2 é avaliado em **todos os
membros** de cada uma das 29 órbitas e tem de sair constante. Um rótulo que varia dentro da
órbita não é rótulo de órbita e envenenaria a varredura inteira. 31 rótulos × todos os membros
das 29 órbitas: **zero variações** (saída linha 17).

**Confirmação independente do CONFLITO 3.** A montagem afirma que o objeto por órbita é `W(p)`
e não `T_O`, porque `T_O = |O| · W(p)` por construção. Recomputei `T_61/|O|` das 29 a partir das
colunas `T_61` e `tamanho_orbita` da tabela (A): dá exatamente dois inteiros, `1008` nas 24 e
`-70224` nas 5. A afirmação da montagem se sustenta por medição, e `OP-250` está correta.

---

## 3. O conjunto `L`, fixado antes de olhar quem separa

`|L| = 104` rótulos: **61 no estrato 1**, **43 no estrato 2**. A lista integral, com a regra de
derivação de cada um, está na saída, linhas 28–132, no formato `id|estrato|regra`. Resumo das
famílias de derivação:

**Estrato 1 (61).** Os 7 `T_O(p)` das colunas `T_61…T_113` de (A); os 7 `W(p) = T_O/|O|`; sinal
de `T_61`; vetor dos 7 sinais; `base_usada`; `rank`; `livres`; vetor de coeficientes de (B);
os 10 coeficientes individualmente; contagem de coeficientes não nulos; suporte dos não nulos;
vetor normalizado pelo primeiro não nulo; e as **31 colunas constantes nas 29** das tabelas
(A),(B),(C),(D),(E),(F),(G) — `primos_presentes`, `status_gate`, `veredito` anti-`R-13`,
`divisivel_por_p_menos_5`, `depende_de_u` e as demais. As constantes entram por completude: um
rótulo constante não induz partição nenhuma, e omiti-las faria a varredura parecer mais
seletiva do que é.

**Estrato 2 (43).** Grau; `|O|`; `|Stab|`; `|Stab ∩ (S4 × 1)|`; máscara canônica; `nA`; `nE`;
multiconjunto de códigos de âncora por vértice canonizado sob a troca de lado; vértices com
ambos os lados / um lado / nenhum; par não ordenado das contagens por lado; sequência de graus
do grafo `E`; componentes; triângulos; grau máximo e mínimo; regularidade; `E` completo; `E`
vazio; arestas do complemento; tamanho do suporte de âncoras; arestas de `E` dentro / cruzando
/ fora do suporte; `E` completo no suporte; código de âncora constante no suporte; a conjunção
"completo dentro e vazio fora"; presença de elemento com troca de lado no estabilizador; a
troca de lado pura fixando o representante; quantos membros da órbita a troca pura fixa;
tamanhos dos blocos de vértice sob a projeção do estabilizador; transitividade nos 4 vértices;
**multiconjunto das ordens dos elementos do estabilizador**; perfil local `(âncora, grau em E)`
por vértice canonizado; paridades de `nE`, `nA` e grau; `|O|` potência de 2; `grau − nE`; e os
pares `(suporte, nE)` e `(nA, nE)`.

### 3.1 Completude de `L` — declarada, e `L` **não** é completo

O critério de morte fala em "esgotados os rótulos que a enumeração produz". Torno isso
verificável dizendo o que ficou de fora, e não afirmando exaustão:

- **(a)** rótulos que exigem avaliar `χ` ou `W` em primos fora dos 7 congelados — o bundle não
  traz `W` como função, só 7 avaliações;
- **(b)** invariantes do estabilizador como **grupo abstrato** além da ordem e do multiconjunto
  de ordens de elemento: tipo de isomorfismo, reticulado de subgrupos, série de classes de
  conjugação. Esta é a lacuna que mais dói, porque o único rótulo estrutural que separa mora
  exatamente nessa vizinhança (§5);
- **(c)** qualquer rótulo que dependa de dado fora do bundle.

Rodadas usadas: **2**, como pré-registrado. Rodada 1 = colunas dos dados congelados (estrato 1
mais grau, `|O|`, `representante`). Rodada 2 = derivação a partir da definição do universo
(bloco I): perfil de fatores, grafo induzido por `E`, estabilizador e o que a ação produziu.
Não houve rodada 3.

---

## 4. `n_real`

`n_real = 33` (estrato 1: **30**; estrato 2: **3**). Saída, bloco 2, linhas 141–179.

Critério de separação, e ele é o mesmo para o alvo verdadeiro e para todo alvo nulo: **o
conjunto de valores do rótulo nas 5 é disjunto do conjunto de valores nas 24**.

**Os 30 do estrato 1**, todos circulares pelo argumento de §1.1: os 7 `T_O(p)`; os 7 `W(p)`;
`sinalT61`; vetor de sinais; `base_usada`; `rank`; vetor de coeficientes; os coeficientes de
índice 0, 1, 3, 4, 6, 7, 8, 9; contagem e suporte dos não nulos; vetor normalizado. Valores,
para leitura: `W(61) = -70224` nas 5 contra `+1008` nas 24; `base_usada = 10` nas 5 contra `6`
nas 24; `sinal(T_61) = -1` nas 5 contra `+1` nas 24.

**Os 3 do estrato 2:** `E-rep` (a máscara canônica), `E-perfilLocalCanon` (o perfil local por
vértice) e `E-ordensStab` (o multiconjunto das ordens dos elementos do estabilizador).

**Dois deles são vazios, e isso é medido, não julgado.** `E-rep` e `E-perfilLocalCanon` têm
**29 valores distintos nas 29 órbitas** — são injetivos. Um rótulo injetivo separa **qualquer**
subconjunto, inclusive os 118.755 de tamanho 5 (§5 mede exatamente isso: taxa `1.000`). Separar
o alvo verdadeiro com eles não é informação sobre o alvo verdadeiro.

Sobra **`E-ordensStab`**, único rótulo estrutural não vazio de `L` que separa a partição 24/5.

**31 dos 104 rótulos são constantes nas 29** e não induzem partição nenhuma. **68 dos 104 não
separam alvo nenhum** — nem o verdadeiro, nem qualquer um dos 118.755. Entre eles, e isto
confirma por medição independente as anomalias A2 e A3 de T-075: `E-tamanho` (`|O|`),
`E-grau`, `E-stabOrdem`, `E-nA`, `E-nE`, `E-suporte`, `E-edegSeq`, `E-transitivo`,
`E-completoNoSuporte`, `E-blocosVertice`.

---

## 5. Modelo nulo — os quatro passos, e depois o censo exato

### 5.1 O modelo nulo pré-registrado (obrigatório pelo bundle)

`M = 2000` alvos nulos (o piso do bundle é 200), subconjuntos de tamanho 5 sorteados
uniformemente das 29, **semente `20260820`**, PRNG `mulberry32`, sorteio Fisher-Yates. A
semente está fixa e declarada no script (`const SEMENTE = 20260820`). Nenhum dos 2000 alvos
sorteados coincidiu com o alvo verdadeiro. Saída, bloco 3.

| estrato | `n_real` | média nula | desvio | mín | máx | fração com contagem ≥ `n_real` |
|---|---|---|---|---|---|---|
| todos | 33 | 2,043 | 0,210 | 2 | 4 | 0,0000 |
| 1 — derivado de `T_O` | 30 | 0,000 | 0,000 | 0 | 0 | 0,0000 |
| 2 — estrutural | 3 | 2,043 | 0,210 | 2 | 4 | 0,0415 |

A média nula do estrato 2 é `2,043` porque os dois rótulos injetivos separam **todo** alvo:
a contagem de qualquer alvo já nasce em 2.

### 5.2 Censo exato — porque o espaço cabe e amostrar aqui é desnecessário

O sorteio acima é obrigatório e fica registrado. Mas `C(29,5) = 118.755` é pequeno, e há uma
identidade que dispensa amostragem: **um rótulo separa um alvo de tamanho 5 se e só se o alvo é
união de fibras inteiras do rótulo.** Enumerando os subconjuntos de fibras com soma de tamanhos
5 obtém-se, para cada rótulo, a lista **exata** dos alvos que ele separa; nenhum alvo fora
dessas listas é separado por rótulo algum. O censo reproduz `n_real = 33`, `30` e `3` no alvo
verdadeiro (três verificações `OK` na saída, linhas 241–243) — o que também confere o próprio
bloco 2 por caminho independente.

| estrato | `n_real` | média exata | máx exato | alvos com contagem ≥ `n_real` | fração exata |
|---|---|---|---|---|---|
| todos | 33 | 2,04146 | 33 | 1 de 118.755 | `8,421e-6` |
| 1 — derivado de `T_O` | 30 | 0,00144 | 30 | 1 de 118.755 | `8,421e-6` |
| 2 — estrutural | 3 | 2,04002 | 9 | 4.592 de 118.755 | `3,867e-2` |

Confirmação de que o censo está certo por conta à mão, e não só por concordar consigo mesmo:
`E-tamanho` (`|O|`) tem fibras de tamanhos `5,14,4,2,1,1,1,1`; os subconjuntos de fibras com
soma 5 são `{5}`, `{2}+3 dos 4 singletons` (4 modos) e `{4}+1 singleto` (4 modos), total **9** —
e o censo devolve 9. `E-ordensStab` tem fibras `5,14,4,1,1,1,1,1,1`, dando `1 + C(6,5) + 6 = 13`
— e o censo devolve 13.

### 5.3 Taxa exata por rótulo, e a conclusão que o bundle manda escrever

| rótulo | estrato | separa o alvo verdadeiro | alvos que separa | taxa exata |
|---|---|---|---|---|
| `E-rep` | 2 | **sim** | 118.755 | `1,000` |
| `E-perfilLocalCanon` | 2 | **sim** | 118.755 | `1,000` |
| `E-nAvsNE` | 2 | não | 4.157 | `3,500e-2` |
| `E-aCanon` | 2 | não | 265 | `2,231e-3` |
| `E-suporteVsNE` | 2 | não | 237 | `1,996e-3` |
| `E-parLados` | 2 | não | 27 | `2,274e-4` |
| 7× `A-T(p)`, `A-coefVetor`, `A-coef1/3/4` | 1 | **sim** | 13 | `1,095e-4` |
| **`E-ordensStab`** | **2** | **sim** | **13** | **`1,095e-4`** |
| `E-tamanho`, `E-stabOrdem` | 2 | não | 9 | `7,579e-5` |
| 7× `A-W(p)`, `A-base`, `A-rank`, `A-sinalT61`, e outros 8 | 1 | **sim** | 1 | `8,421e-6` |

**O número que a condição 4 do bundle manda comparar.** Removendo os dois rótulos vazios, o
estrato 2 fica com 41 rótulos, dos quais **1** separa o alvo verdadeiro (`E-ordensStab`). A
união dos alvos separados por **ao menos um** rótulo estrutural não vazio é de **4.592 dos
118.755**, isto é **3,87 %**. Essa é a fração de alvos sorteados que também receberiam a
sentença "algum rótulo estrutural o separa".

**3,87 % não é pequeno.** Pela regra pré-registrada nas `instrucoes.md`, passo 4, escrevo com a
palavra que ela exige: **o rótulo estrutural achado NÃO é estrutura.** Um em cada 26
subconjuntos de tamanho 5 sorteados das 29 receberia a mesma sentença, e a varredura testou 41
rótulos estruturais contra um alvo fixo.

Para o estrato 1 a mesma união dá **13 de 118.755** (`1,095e-4`), que **é** pequeno — e não
sustenta nada, porque é circular: a família B foi definida pela forma fechada de `T_O`, e medir
que `T_O` separa o conjunto definido por `T_O` é tautologia. O `p` pequeno aqui mede a rigidez
da tabela `T_O` (só 4 ou 5 valores distintos entre as 29), não descoberta.

---

## 6. Anomalias — reportadas antes de interpretar (§7 do papel)

### A1 — o critério de morte desta tarefa é insatisfazível por construção

- **Esperado:** que o ramo "nenhum rótulo particiona exatamente" fosse alcançável, já que é ele
  que faria a tarefa `falhar` com resultado.
- **Observado:** `representante` é coluna congelada da tabela (A) e é **injetivo** nas 29 —
  medido: `E-rep` separa **118.755 de 118.755** alvos, taxa `1,000`. Enquanto `representante`
  estiver entre "os rótulos que a enumeração de T-053 produz por órbita", o antecedente do
  critério de morte é falso para **todo** subconjunto de tamanho 5, e não só para este.
- **Por que é estranho:** as próprias `instrucoes.md` apontam `representante` como "o rótulo que
  NENHUMA medição anterior usou" e o congelam no bundle. O bundle entrega, no mesmo parágrafo,
  o rótulo indicado para a busca e o rótulo que torna o critério de parada inalcançável.
- **Teste que distingue defeito de fenômeno:** contar valores distintos de `representante` nas
  29. São 29. Um rótulo com uma fibra por órbita separa qualquer partição; nada de aritmético
  está envolvido. É defeito de formulação do critério, não fenômeno.
- Mesma classe de `OP-235`, `OP-250`, `OP-254` e `OP-255` ("ramo de critério de morte
  insatisfazível"), que a montagem me mandou conferir contra o critério desta tarefa antes de
  começar. Conferi. É a mesma. Proposta como oportunidade em `outbox/propostas.md`.

### A2 — `|Stab|` erra a partição em exatamente uma órbita, e é a 566

- **Esperado:** que a ordem do estabilizador, sendo a mais grosseira medida de simetria
  disponível, ou separasse ou errasse difusamente.
- **Observado:** `|Stab| ∈ {6, 8, 12, 24, 48}` para as **5** da família B, e `|Stab| ∈ {1, 2, 4}`
  para **23** das 24 da família A. A única exceção é a **órbita 566**, com `|Stab| = 8`. A regra
  "`|Stab| ≥ 6`" acerta 28 das 29 e erra uma.
- **Por que é estranho:** 566 é exatamente a órbita que T-075 já tinha isolado na anomalia A2 —
  `|O| = 6` na família A contra `|O| = 6` da órbita 28 na família B. A mesma órbita reaparece
  como obstrução única em um eixo independente (simetria, não tamanho).
- **O que distingue as duas:** 28 e 566 têm a mesma ordem de estabilizador (8) e multiconjuntos
  de ordens de elemento diferentes — `1,2,2,2,2,2,2,2` para a 28 (todo elemento não trivial é
  involução) contra `1,2,2,2,2,2,4,4` para a 566 (há elementos de ordem 4). É **só** por isso
  que `E-ordensStab` separa e `E-stabOrdem` não.
- **Teste que distingue bug de fenômeno:** recomputar o estabilizador de 566 por força bruta
  sobre os 48 elementos de `G` e conferir contra `48/|O| = 48/6 = 8`. Feito, no próprio
  `analise.js`: bate. Não é bug de contagem.
- **Consequência para a leitura de `E-ordensStab`:** ele separa porque **5 das 6 órbitas cujo
  tipo de estabilizador é único entre as 29 são exatamente a família B** — e a sexta é a 566.
  A separação repousa inteiramente nessa coincidência de cardinalidade, e é isso que o censo
  quantifica em `13/118.755`.

### A3 — nenhum rótulo do estrato 2 separa 5 de 31, e nenhum foi testado nas 36 pelo estrato 1

Bloco 4 da saída: os três rótulos do estrato 2 que separam nas 29 (`E-rep`, `E-ordensStab`,
`E-perfilLocalCanon`) **também separam nas 36**, incluindo as 7 órbitas de comparação
(`102, 103, 224, 479, 491, 517, 547`). Isso responde a pergunta que a montagem mandou fazer: os
três separam 5 de 31, não apenas 5 de 24. Mas o estrato 1 **não é testável** nas 36, porque as
tabelas (A) e (B) não trazem `T_O` nem coeficiente para as 7 — limitação do bundle, registrada,
não contornada.

Registro adicional, medido no bloco 5: entre as 7 de comparação, `|Stab| ≥ 6` valeria também
para a **479** (`|Stab| = 8`) e a **491** (`|Stab| = 16`), o que degrada ainda mais a
quase-regra de A2 no universo de 36.

### A4 — 31 dos 104 rótulos são colunas constantes

`primos_presentes`, `status_gate`, `veredito` anti-`R-13`, `divisivel_por_p_menos_5`,
`predicoes_exatas`, `depende_de_massa_all_positive` e outras 25 têm um único valor nas 29.
Elas ocupam espaço de tabela sem discriminar nada. Não é anomalia aritmética; é observação
sobre o que as tabelas de T-053 conseguem e não conseguem distinguir dentro deste subconjunto.

---

## 7. `R-13` — a linha lida antes de concluir

`legacy/brain/.research/RETRACTIONS.md` linha 21 e `legacy/brain/REGISTRY.md` linha 232, ambos
congelados no bundle: `R-13` foi retratada por **erro semântico** — uma relação que era
identidade formal em `Z[p]`, sem conteúdo aritmético, e que sobreviveu a **cinco** predições
cegas out-of-sample com erro zero.

Isto é diretamente o eixo desta tarefa, e a leitura muda a conclusão do estrato 1. Os 30 rótulos
derivados de `T_O` separam com fração nula `1,095e-4` — um número que, lido sozinho, pareceria
forte. Ele é exatamente o tipo de número que `R-13` produziu: acerto perfeito de uma relação
que é identidade formal, não fato aritmético. A família B é definida por `T_O = 2|O|(p-4)(p-5)u_C`;
que `T_O`, `W(p)`, `base_usada` e os coeficientes a separem é consequência algébrica dessa
definição, não medição sobre as órbitas. **Não trato a fração pequena do estrato 1 como
evidência.**

---

## 8. Estado de execução, e por que não é `passou` nem `falhou`

**Não é `falhou`.** O critério de morte pede que **nenhum** rótulo particione exatamente.
Trinta e três particionam. O antecedente é falso e o critério não disparou — e, por A1, ele não
podia disparar.

**Não é `passou`.** `passou` significaria que a execução satisfez o critério pré-registrado de
sucesso, que exigia as três coisas juntas: `n_real ≥ 1`, fração nula pequena, e o rótulo não
ser função de `T_O`. A terceira elimina os 30 do estrato 1. A primeira elimina `E-rep` e
`E-perfilLocalCanon`, que separam tudo. Resta `E-ordensStab`, e a segunda condição o barra:
**3,87 %** dos alvos sorteados também receberiam um separador estrutural, e a regra
pré-registrada do bundle manda escrever, com essa palavra, que **não é estrutura**.

**É `inconclusivo`**, e a pergunta da `tarefa.md` fica onde estava: *o que separa a família A da
família B não está medido*. O que esta rodada acrescenta é que agora se sabe **por que** não
está, e o que exatamente teria de ser feito diferente:

1. `|O|` e grau não separam — confirmado por medição independente da de T-075 (§4);
2. mais 39 rótulos estruturais não separam (§4, lista dos 68 mudos);
3. o único candidato estrutural não vazio é o **tipo de estabilizador**, e a única órbita que o
   força a ser tão fino quanto o multiconjunto de ordens de elemento é a **566** (A2);
4. o critério de morte, como escrito, não pode disparar (A1).

---

## 9. Limitações e o que ficou fora

- **A base do objeto está `em_revisao` e tem parecer aberto contra si.** Todo `T_O`, todo
  coeficiente e a própria partição 24/5 vêm da `outbox/` de T-053, que não está concluída:
  veredito próprio `inconclusivo` e `RC-T-053` **aberta**, severidade `maior`. Se a enumeração
  de T-053 cair, esta tarefa cai junto. Declarado conforme o CONFLITO 1 da montagem.
- **`L` não é completo**, e a classe que ficou de fora é nomeada em §3.1. A lacuna (b) —
  invariantes do estabilizador como grupo abstrato — é a que mais importa, porque o único
  candidato estrutural mora nela.
- **O estrato 1 não é testável nas 36** (A3): o bundle não traz `T_O` para as 7 de comparação.
- **Não reenumerei nada de T-053 nem recalculei `T_O`.** Reconstruí o universo de órbitas a
  partir do código congelado (item I) — o que é conferência, não recálculo — e tomei os `T_O`
  como dados, conforme as `instrucoes.md`.
- **Não cruzei os dois universos de órbita** (CONFLITO 2): `rep 221` do universo de 512 máscaras
  do lab legado é objeto diferente de `orbita 221` daqui. As duas provas congeladas
  (`STV-PROVA-ORBITAS-4-2-POLINOMIAIS`, `STV-PROVA-ORBITAS-4-2-U`) classificam órbita por
  presença de `u` na forma fechada, que é precedente de **método** e não de resultado; não
  promovem nada e não foram usadas como fonte de rótulo.
- **O portão de precedência foi corrido pela montagem, não por mim**, e mede símbolo e não forma
  (`OP-247`, aberta). Ausência de precedente não é originalidade, e não a trato assim.
- **Nada aqui é claim.** Não promovi, não integrei, não escrevi em `obsidian/`.

---

## 10. Propostas

Em `outbox/propostas.md`, para o revisor confirmar ou recusar. Não julgo o que propus.
