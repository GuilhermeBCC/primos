---
id: T-066.resultado
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
tarefa_id: T-066
papel: agente-cientifico
ator: agente-2
tipo_enunciado: investigacao.medicao
rigor: R2
estado_execucao: falhou
desenho_estudo: leitura_de_corpus_congelado
---

# T-066 — as oito linhas do passivo de T-055 têm consumidor existente e não escrito?

## 0. Veredito, na primeira linha

**O critério de morte pré-registrado DISPAROU: 6 das 8 linhas têm consumidor achado
trivialmente nos artefatos congelados.** Pela medição desta tarefa, o defeito das oito é
majoritariamente **de redação** — o dado é usado a jusante e a linha não diz por quem —, e
não dado genuinamente inerte. `estado_execucao: falhou` no sentido do papel §8: a execução
satisfez a condição pré-registrada de **morte**, não a de sucesso. Isso é **resultado**, não
erro de execução.

**A contagem é sensível a uma única linha.** `C-043` é o caso mais fraco dos seis, e está
declarado como tal na §5.5. Rejeitá-la faz a contagem cair para **5** e o critério **não**
dispara. Não mudei o critério; reporto a sensibilidade para que o julgamento incida sobre um
passo nomeado e não sobre um total.

## 1. O teste operacional, e quando foi fixado

As Instruções mandam declarar, **antes de abrir o primeiro artefato**, o que significam
`consumidor` e `trivialmente`, e não mudar depois. Segue o que foi fixado, e depois o limite
honesto do que disso é auditável.

### 1.1 `consumidor` — três condições, todas necessárias

Uma passagem de artefato é **consumidor da linha `C-NNN`** quando vale K1 **e** K2 **e** K3:

- **K1 — nomeia o dado.** A passagem contém o ID `C-NNN` **ou** o termo/valor técnico exato da
  célula Claim/Evidência daquela linha (`0.894`, `-0.034`, `0.503`, `k(k-1)/((k-2)(k-3))`,
  `Poisson × S₂`, `P7`, …). Tema não conta;
- **K2 — usa o dado a jusante.** A passagem **deriva, prediz, calibra, compara-contra ou
  condiciona** algo *distinto do próprio dado*, tendo o dado como insumo; ou nomeia teorema,
  passo de prova, seção de preprint, ID de claim ou artefato que faz isso. **Não** contam,
  por exclusão declarada:
  - **(a) produzir/reportar** o dado — script que o calcula, tabela de resultado que o exibe.
    Essa é a pergunta que `AUD-REGISTRY-79` já respondeu, e as Instruções mandam não remedi-la;
  - **(b) repetir** a própria frase do claim em resumo, índice, `TIMELINE`, front matter de
    fronteira ou linha de status;
  - **(c) documentos cujo objeto é o registro em si** — errata, auditoria, `OP-NNN`, parecer,
    entrega deste fluxo, a própria `T-055`. Sem essa exclusão toda linha teria "consumidor"
    (a tarefa que a mede) e o critério de morte seria vazio por construção;
- **K3 — o consumidor é localizável.** Nomeável como `arquivo:linha`, seção, ou ID de claim.
  Vale o localizador, não a área temática — o vocabulário é o da prática (a) de `T-055` §6.1,
  usado de propósito para que esta contagem seja comparável com a dela.

### 1.2 `trivialmente` — uma consulta e uma leitura

O consumidor é **achado trivialmente** quando as duas valem:

- **T1 — uma consulta mecânica basta.** Uma única busca literal, sobre `bundle/arquivos/`, por
  um dos termos de K1 já devolve a passagem. Sem cadeia de buscas, sem seguir referência para
  descobrir o que buscar em seguida;
- **T2 — a decisão cabe na passagem.** Lendo a linha casada mais ±3 linhas de contexto, K1, K2
  e K3 se decidem ali. É permitido **um** salto para a própria linha do `REGISTRY` congelado —
  ela é insumo desta tarefa, não artefato a descobrir. Dois ou mais documentos de cadeia:
  consumidor **não-trivial**.

O par (T1, T2) é o que o critério pré-registrado conta. Consumidor que exija cadeia entra na
tabela marcado `nao-trivial` e **fora** do numerador de 6/8.

### 1.3 O limite auditável desta pré-registração — declarado, não calado

A parte de K1 que é **verificável quanto à ordem** é a tabela `CONSULTAS` de
`outbox/codigo/varredura.js`: os termos de busca foram escritos antes de qualquer artefato
candidato ser aberto, e estão congelados no script entregue. **K2, K3, T1 e T2 estão escritos
aqui e o leitor tem de me tomar pela palavra quanto ao instante em que foram fixados** — a
outbox não tem onde carimbar uma declaração antes da entrega. Isso é limite conhecido do rito,
não zelo retórico, e vai como proposta de oportunidade na `propostas.md`.

Ordem real de leitura, para que o crítico afira: (1) `DESPERTAR.md`, papel, `bundle/tarefa.md`,
`bundle/instrucoes.md`, `bundle/manifesto.md`, `bundle/prova-contexto.md`; (2) `REGISTRY.md`
linhas 95-180 e `T-055/outbox/resultado.md` — **os dois são o insumo da tarefa**, a lista das
oito e o texto das células; (3) o script; (4) só então os artefatos candidatos.

## 2. Hipótese pré-registrada

- **Hipótese:** se as oito linhas são defeito de **redação**, então para a maioria delas existe
  no corpus congelado uma passagem que usa o dado a jusante e que a linha não nomeia,
  **porque** o gate de entrada do `REGISTRY` cobra a fonte que **gera** o número e nunca cobrou
  quem o **consome** — o produtor fica escrito e o consumidor fica implícito;
- **Predição:** ao aplicar K1∧K2∧K3 com T1∧T2 sobre `bundle/arquivos/`, o número de linhas com
  consumidor trivial cai fora do intervalo `[1, 5]` se a hipótese valer;
- **Critério de sucesso (da tarefa):** ≤5 das 8 com consumidor trivial — o passivo é de dado
  inerte e a prática (a) mira o alvo certo;
- **Critério de morte (pré-registrado na `tarefa.md`, front matter, verbatim):** *"falha se para
  6 ou mais das 8 um consumidor for achado trivialmente nos artefatos, porque entao o defeito e
  de redacao e nao de dado inerte, e a pratica (a) proposta por T-055 estaria mirando o alvo
  errado"*;
- **Rigor pretendido:** R2.

**Modelo nulo:** as Instruções, seção *"Modelo nulo e critério de morte"*, declaram que a
exigência de ≥1 modelo nulo não se aplica — T-066 mede presença/ausência em corpus congelado,
não ajusta curva nem produz estatística candidata. **Concordo, e acrescento o controle que
cabia:** o risco real aqui não é sinal espúrio, é **negativo falso por recorte de busca**
(`OP-074`, `OP-093`, `OP-253`). O controle está na §4.

## 3. Ground truth — o instrumento se confere antes de produzir

O papel §3 manda o programa conferir tabela conhecida **na saída**. Aqui não há tabela
numérica; o análogo exato é: *a varredura só vale se os bytes varridos forem os bytes provados*.

`node outbox/codigo/varredura.js`, Parte A, sobre as 93 linhas com `sha256` da tabela *Fontes
incorporadas* de `bundle/prova-contexto.md`:

```
fontes com sha256 na tabela: 93
conferem: 93   divergem: 0   ausentes: 0
arquivos varridos em bundle/arquivos/: 93
```

**93 de 93 conferem**, byte a byte, e o número de arquivos varridos é igual ao número de fontes
provadas — nenhum arquivo entrou na varredura sem hash e nenhuma fonte provada ficou de fora.
Divergência aqui invalidaria toda a Parte B; não houve.

Saída bruta completa: `outbox/tabelas/saida_varredura.txt` (Partes A-D).

## 4. Controle de negativo falso

Duas linhas saíram **sem** consumidor na varredura estreita. Negativo por recorte é o defeito
que `OP-074`, `OP-093` e `OP-253` mediram três vezes, e por isso as duas foram varridas de novo
com um conjunto de termos **deliberadamente mais largo, incluindo tema** (Parte C do script):

| linha | termos largos | acertos largos | arquivos | sobreviveu ao controle? |
|---|---|---:|---:|---|
| `C-020` | `Ressonador`, `SAT`, `UNSAT`, `Jacobsthal`, `K_crit`, `NP×CM`, `frentes`, `Transição de Fase` (+ sem acento) | **197** | 30 | **sim** — nenhum dos 197 satisfaz K2 |
| `C-045` | `equival`, `RH validad`, `sem violaç`, `Framework Condicional`, `Compilação de testes` (+ sem acento) | **59** | 26 | **sim** — nenhum dos 59 satisfaz K2 |

Os dois negativos são **medidos**, não "não encontrados". As passagens largas são todas de
classe (a) produzir, (b) repetir o rótulo ou (c) documento sobre o registro.

## 5. Resultado — as oito linhas, uma a uma

Legenda: **C** = consumidor identificado; **T** = trivial por T1∧T2; a coluna *localizador* é o
consumidor, não o produtor.

| # | linha | C | T | localizador do consumidor | o que ele faz com o dado |
|---|---|:-:|:-:|---|---|
| 1 | `C-013` | ✅ | ✅ | `resultados_m2_ec_2026-05-16.md:61` | insumo de predição: `θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto ≈ 0.5-0.6` |
| 2 | `C-020` | ❌ | — | — | nada consome; ver §5.2 |
| 3 | `C-021` | ✅ | ✅ | `LOG_DE_PESQUISA.md:291` (lab) | `prime_theorems_translated.cpp` traduz 7 teoremas *"via dicionário C-021 + Ihara Zeta"* |
| 4 | `C-040` | ✅ | ✅ | `m2_ec_logdetrend.cpp:294` | imprime `theta_Riemann 0.503` rotulado **`(referencia)`**: é a régua contra a qual θ_EC é lido |
| 5 | `C-043` | ⚠️ | ⚠️ | `analise_claims_fronteiras.md:93` | arrola `R_crivo GUE` como uma das *"6 equivalências validadas"* = `C-045`. **Caso fraco, §5.5** |
| 6 | `C-045` | ❌ | — | — | nada consome; ver §5.6 |
| 7 | `C-050` | ✅ | ✅ | `ROADMAP.md:28` (`OP-028`) | *"Integra pair correlation S₂(d) (C-033) com as bacias compostas (C-050/C-051)"*, com critério de sucesso e §35 |
| 8 | `C-078` | ✅ | ✅ | `REGISTRY.md:130` (`C-081`) | *"O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078)"* |

**Agregado: 6 de 8 com consumidor achado trivialmente. O critério de morte dispara.**

### 5.1 `C-013` — o 0.894 é insumo de uma predição que virou o experimento seguinte

`resultados_m2_ec_2026-05-16.md:61` escreve `θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto
≈ 0.5-0.6`. O `0.894` não é reportado ali: é **operando** de uma predição sobre um método que
ainda não tinha rodado. As linhas 50-53 do mesmo arquivo transformam isso em plano
(*"Para fechar θ → 0.5, é necessário: 1. Detrending de 2ª ordem…"*), e o experimento predito
existe: `resultados_m2_ec_logdetrend_2026-05-17.md`, que mede `LOG = 0.547`. K1 por `0.894`
exato, K2 por predição derivada, K3 por `arquivo:linha`. T1: um grep por `0.894`. T2: a linha
61 decide sozinha.

### 5.2 `C-020` — negativo medido, e o mais forte dos dois

A linha diz *"Lei Ressonador **governa** SAT→UNSAT"*, evidência *"3 frentes unificadas"*. Tudo
que a varredura alcança é **produtor** (`np_cm_transition.cpp`, e o resultado datado de 15/mai),
**repetição** (`F-03:19`, `F-03:23-24`, `resultados_np_cm_transition_2026-05-15.md:11` e `:106`)
ou **documento sobre o registro** (`T-009`, `OP-007`, `OP-018`, `AUD-REGISTRY-79`).

A medição que fecha o ponto — `grep -c` sobre os **6 arquivos textuais** da pasta de pesquisa da
própria fronteira F-03, `legacy/brain/pesquisas/complexidade_np_bacias_crt/`:

| arquivo | `Ressonador` | `C-020` |
|---|---:|---:|
| `C-021_isomorfismo_crivo_clique.md` | 0 | 0 |
| `LOG_PESQUISA.md` | 0 | 0 |
| `README.md` | 0 | 0 |
| `RESUMO.md` | 0 | 0 |
| `ROADMAP_PROXIMOS_PASSOS.md` | 0 | 0 |
| `draft_artigo_fase1.tex` | 0 | 0 |

**Zero de 6, nos dois termos** — incluindo o rascunho de artigo, que é a forma de consumidor
que a prática (a) aceita por nome. A linha de pesquisa que C-020 declara unificar trabalha
inteira sobre `K_crit ≈ 0.43·π(B)²` e Jacobsthal, e **nunca invoca a Lei do Ressonador**.
Comandos, de `bundle/arquivos/`:
`grep -c Ressonador legacy/brain/pesquisas/complexidade_np_bacias_crt/*` e o mesmo com `C-020`.

### 5.3 `C-021` — o consumidor é um artefato executável a jusante

`legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:291`: *"Criação de
`prime_theorems_translated.cpp` e `prime_theorems_refined.cpp` — tradução e teste computacional
de teoremas famosos via dicionário C-021 + Ihara Zeta, validados em 6 Grafos de Paley"*. O
isomorfismo é usado **como dicionário de tradução**, que é uso a jusante em sentido estrito.
Reforços independentes, mesma varredura: `:285` (*"como previsto pelo C-021 (curvatura > 1)"*
explicando a taxa de troca 2:1 medida), `:288`, e `ISOMORFISMO_PRIMO_CLIQUE.md:396`
(*"Este desvio é exatamente a **curvatura** do C-021"*, aplicado ao desvio de 30% de triplas
coprimas). K1 pelo ID, K2 por uso, K3 por `arquivo:linha` **e** por artefato nomeado.

### 5.4 `C-040` — o 0.503 é consumido como régua por outra fronteira

`m2_ec_logdetrend.cpp:294` imprime o par `theta_Riemann  0.503` seguido do rótulo literal
`(referencia)`. O rótulo está no código, não na minha leitura. O mesmo valor reaparece como
linha de referência em `m2_ec_fast.cpp:299` e na tabela de comparação de
`resultados_m2_ec_logdetrend_2026-05-17.md:14` (`| θ_Riemann (ref) | 0.503 | — | Referência ζ(s) |`).
O θ de F-05 é o alvo contra o qual F-02 lê o seu próprio θ_EC — dado de uma fronteira
consumido por outra, e nenhuma das duas linhas do `REGISTRY` diz isso.

### 5.5 `C-043` — o caso fraco, e o passo exato que o sustenta

Único consumidor: `analise_claims_fronteiras.md:93` — *"6 equivalências validadas: θ_Riemann ≈
0.503, Nicolas 50.8M primos, 100K zeros Odlyzko, **R_crivo GUE**, 4 Leis Termodinâmicas
Primorial."*

O passo que faz disso consumidor, escrito para ser contestado: *"6 equivalências validadas"* é
o enunciado de `C-045`; logo `C-045` — **ID de claim**, forma de consumidor que a prática (a)
aceita por nome — depende do dado de `C-043` como uma de suas seis parcelas. É um salto, e ele
é o salto que T2 permite (para a linha congelada do `REGISTRY`, insumo da tarefa).

**Três razões para um crítico rejeitar este caso, todas reais:**

1. a passagem nomeia `R_crivo GUE`, **não** o valor `-0.034`. K1 passa pelo termo, não pelo número;
2. `C-045` é ela própria uma das duas linhas **sem** consumidor (§5.6): consumo por um agregado
   que ninguém consome é consumo raso;
3. o corpus carrega **errata contra o valor**: `17_fatos.md:377` (*"R_crivo = -0.034: ERRATA"*)
   e `revisao_completa.md:203` (*"Fit com 10 pts dá L=+0.034 (positivo!)"*). Pela exclusão (c)
   a errata não conta como consumidor — e também não conta a favor da linha.

Nada em `17_fatos.md` ou `revisao_completa.md` deriva algo do `-0.034`: o item 7 do longo prazo,
`17_fatos.md:329`, é **pergunta em aberto** (*"A constante -0.034 tem interpretação
analítica?"*), não consumo.

**Se este caso cair, o agregado é 5/8 e o critério de morte não dispara.** Está aqui isolado,
com o passo nomeado, exatamente para que essa decisão seja do `revisor-critico` e não minha.

### 5.6 `C-045` — negativo medido

59 acertos largos em 26 arquivos, e todos de classe (a)/(b)/(c). Os dois mais próximos de
consumo, e por que não são:

- `analise_claims_fronteiras.md:255` — *"**Ponte para F-05**: Os 6 equivalências RH validadas
  ganham um novo pilar — zeros de L(E,s) via Hecke"*. O dado é o objeto que **recebe** um sétimo
  pilar; nada é derivado dele. Acrescentar a um conjunto não é usá-lo;
- `analise_claims_fronteiras.md:93` — **decompõe** o agregado (diz *quais* são as seis). É a
  passagem que dá consumidor a `C-043` e a `C-040`, e é produção do lado de `C-045`.

O restante é repetição do rótulo em `F-05:15`, `F-05:24`, `REGISTRY:48`, `INDEX:37`,
`TIMELINE:19`, `17_fatos.md:342` e `:433`, `revisao_completa.md:11` e `:256`.

### 5.7 `C-050` — o consumidor está na fila de trabalho, e é o mais explícito dos oito

`ROADMAP.md:28`, item `OP-028`: *"Σ²(L) ajustado ao modelo **Poisson × S₂** sem parâmetro
livre … Consolidação, não frente nova. **Integra pair correlation S₂(d) (C-033) com as bacias
compostas (C-050/C-051)**. Sucesso: resíduo sem tendência (§35) → modelo fechado, publicável
como 'estatística de gaps não é GUE'"*. K1 por `C-050` e por `Poisson × S₂`; K2 por insumo de um
passo com critério de sucesso declarado; K3 por `ROADMAP.md:28` e pelo ID `OP-028`. É o caso
mais limpo dos seis: o consumidor **existe, está datado, e a linha não o nomeia**.

Isto valida por medição a aposta declarada na montagem — congelar o `ROADMAP.md` de 119.992 B
foi o que evitou um negativo falso aqui.

### 5.8 `C-078` — o consumidor está escrito dentro do próprio `REGISTRY`, na linha de outro claim

`REGISTRY.md:130`, linha de `C-081`, verbatim: *"O 1.17 vem da tabela P7 de `pattern_search.js`
(**evidência de C-078**)"*. `C-081` é ID de claim que consome o dado de `C-078`; um único grep
por `C-078` devolve a linha, e ela se decide sozinha. É o único dos oito cujo consumidor está no
mesmo arquivo que a linha e ainda assim não aparece na célula de `C-078`.

## 6. A contagem partida, que o Conflito 1 obriga

`RC-T-055` mede que as oito não são conjunto homogêneo. O agregado 6/8 esconde qual metade o
produziu, e a partição é o achado mais informativo desta entrega:

| classe de `RC-T-055` | linhas | com consumidor trivial | taxa |
|---|---|:-:|:-:|
| rótulo **textual**, gate satisfeito por grep direto | `C-020`, `C-043`, `C-050` | `C-043`(⚠), `C-050` | **2/3** |
| rótulo textual **limítrofe** | `C-045` | — | **0/1** |
| entram só por **inferência** sobre o que o número significa | `C-013`, `C-021`, `C-040`, `C-078` | as quatro | **4/4** |

**As quatro linhas que `T-055` só admitiu por inferência são exatamente as quatro cujo dado é
usado a jusante — 4/4, sem caso fraco.** As três de rótulo textual, que entraram por grep sem
julgamento, dão 2/3 e contêm o único caso fraco. Se `C-043` cair, a partição vira 1/3, 0/1 e
4/4, e o contraste **aumenta** em vez de diminuir.

Leitura restrita ao escopo: o eixo *"tem rótulo de suporte textual"* de `T-055` e o eixo *"o
dado é consumido"* desta tarefa **não são o mesmo eixo, e apontam em sentidos opostos** nesta
amostra de 8. Não afirmo mecanismo — n=8, sem controle, e a atribuição de classe é de
`RC-T-055`, não minha.

## 7. Anomalias — reportadas antes de interpretadas

**A7.1 — o documento que se declara base de `C-013` não contém o número de `C-013`.**
`resultados_m2_ec_logdetrend_2026-05-17.md:2` escreve *"Documento base para o claim C-013"*.
A varredura por `0.894` devolve **0 acertos nesse arquivo** (3 acertos, todos por `C-013`/`θ_EC`).
A tabela dele registra `LINEAR (μ·π(X)) = 0.893` e `LOG (C·ln X) = **0.547**`. **Esperado:** o
documento base carrega o número registrado. **Observado:** carrega `0.893` para o método linear
e elege `0.547` como melhor resultado. **Por que é estranho:** o `REGISTRY` congela `0.894`, de
um programa (`m2_ec_fast.cpp`, 14-16/mai) diferente do que o documento base descreve
(`m2_ec_logdetrend.cpp`, 17/mai). **Teste que distingue redação de dado:** rodar os dois
programas na mesma entrada e comparar `θ_EC` do método linear. **Não interpretei, não rodei, e
não é escopo desta tarefa.**

**A7.2 — o localizador indireto de `C-050` erra por um.** Conflito 3 pediu contagem nos bytes
congelados com método declarado. Parte D1 do script, sobre
`legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md` (35.980 B,
`sha256 23e2fc7e…`):

```
terminadores LF: 798
ultimo byte e LF: true
linhas visiveis: 798
REGISTRY:174 declara "Artigo 799 linhas"  ->  diferenca: 1
```

**Método:** contei terminadores `LF` e conferi o último byte. Como o arquivo **termina** em
`LF`, não há linha visível sem terminador, e `wc -l` não subconta: 798 terminadores = 798 linhas
visíveis. `awk END{print NR}` confere, também 798. **O localizador de `C-050` não resolve
exatamente** — erra por 1 contra os bytes congelados. `RESUMO.md:3`, `:54`, `:72` e
`analise_claims_fronteiras.md:31` repetem os mesmos 799.

**A7.3 — o único preprint que lista o artigo de `C-050` na bibliografia nunca o cita no corpo.**
Parte D2: `draft_artigo_fase1.tex:207` traz a entrada `bibitem{BaciasCompostasCRT}`; ocorrências
de `cite{…BaciasCompostasCRT…}` no corpo: **0**. As 8 chaves efetivamente citadas são
`CKT91, Erdos50, FGKMT18, HajduSaradha12, Iwaniec78, MSL92, MZKST99, OEIS_A048670`. **Isto não
mudou o veredito de `C-050`**, que se sustenta em `ROADMAP.md:28` sozinho — mas seria consumidor
se a citação existisse, e é a diferença entre "seção de preprint que usa" e "entrada de
bibliografia órfã".

**A7.4 — `C-045` mora em F-05 e é produzida em F-04.** As duas passagens que **afirmam** as seis
equivalências sem violação são `ponte_mat_cs/17_fatos.md:359` e `revisao_completa.md:256` —
pasta de F-04. Nenhum documento de `teoria_rh/`, a pasta de F-05, afirma as seis. Isto é sobre
**produção**, não consumo, e portanto fora do eixo desta tarefa; registro por §7 do papel.

## 8. Retratação de `C-013` — o que esta entrega NÃO diz

As Instruções obrigam: nada aqui fala do mérito de `C-013` nem da correção de `R-09`/`R-10`.
O veredito da §5.1 é sobre **existir passagem que usa o `0.894` a jusante**, medido em bytes
congelados. Não afirma que o `0.894` esteja certo, que a retratação esteja errada, nem o
contrário. A7.1 é anomalia de **registro** (documento base sem o número) e está redigida para
não decidir a retratação.

## 9. O que foi medido, o que não foi, e o limite do que afirmo

**Medido:** (i) 93 hashes contra `prova-contexto.md`, 93/93; (ii) 8 consultas pré-registradas
sobre 93 arquivos, 372 acertos totais, cada um exibido com `arquivo:linha` e ±3 linhas em
`outbox/tabelas/saida_varredura.txt`; (iii) 2 varreduras largas de controle, 197 e 59 acertos;
(iv) `Ressonador` e `C-020` nos 6 arquivos textuais de F-03, 0 e 0; (v) contagem de linhas do
artigo de `C-050`, 798; (vi) citações no corpo do `.tex`, 8 chaves, nenhuma delas o artigo.

**Não medido, e a lista é curta de propósito:**

- **se algum dos oito dados é factualmente correto.** Nenhum programa foi compilado ou
  executado nesta rodada. `0.894`, `-0.034`, `0.503` são lidos, não recomputados — exceto
  o `798`, que é medição minha sobre os bytes;
- **os artefatos de maio de 2026.** `OP-153`: o baseline é de 14/jul, posterior às corridas.
  Nenhuma afirmação desta entrega é sobre a versão vigente quando a linha foi escrita;
- **os 237 arquivos de `ramsey_paley_clique/` fora do bundle** (378.702.916 B) e os 17 de
  `teoria_rh/` e 31 de `ponte_mat_cs/` excluídos por medição de conteúdo. Um consumidor de
  `C-021`, `C-045` ou `C-078` pode viver ali. **Os dois negativos (§5.2, §5.6) são negativos
  DENTRO do corpus congelado**, e `C-020` é o único cujo negativo cobre a pasta de pesquisa
  inteira da sua fronteira;
- **a intenção de quem escreveu as células.** Fora de alcance por construção
  (`prova-contexto.md`, Referências não resolvidas).

**Limitação de método, a mais séria:** K2 e T2 dependem de leitura, e leitura é do ator. Dois
executores podem partir 6/8 e 5/8 sobre o mesmo corpus — a §5.5 é a prova viva disso. O que
**não** depende de leitura: os 93 hashes, as contagens 0/0 da §5.2, o 798 da A7.2 e o zero de
citações da A7.3. Esses quatro se recomputam do script.

## 10. Conclusão, restrita ao escopo

Pela medição desta tarefa, **6 das 8 linhas do passivo de `T-055` têm consumidor identificável
e trivialmente localizável no corpus congelado, e nenhuma das 8 o nomeia**. O critério de morte
pré-registrado dispara: o defeito predominante é **de redação**, não dado inerte.

Isto **não** invalida a prática (a) de `T-055` — mede que o alvo dela está deslocado. A leitura
que o dono precisa, e que esta entrega sustenta: das oito, **duas** (`C-020`, `C-045`) receberiam
o rótulo `inerte` com justiça; **seis** receberiam o rótulo por ausência de um localizador que
**existe no repositório** e que ninguém transcreveu. O custo de consertar é de transcrição, não
de pesquisa nova, para pelo menos cinco delas — e as §5.1 a §5.8 dão o `arquivo:linha` de cada.

Não promovo claim, não decido sobre `C-013`, e não julgo mérito de `T-055`: quem julga é o
`revisor-critico`.

## 11. Reprodução

```
cd research/tarefas/T-066
node outbox/codigo/varredura.js
cd bundle/arquivos
grep -c Ressonador legacy/brain/pesquisas/complexidade_np_bacias_crt/*
grep -c C-020      legacy/brain/pesquisas/complexidade_np_bacias_crt/*
```

O script é determinístico, não usa rede, não escreve fora de `outbox/tabelas/`, e falha alto se
qualquer `sha256` divergir.
