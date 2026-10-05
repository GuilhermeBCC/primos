---
id: bundle:95aad235-ba77-4cbe-b5ef-87bf91458471:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:95aad235-ba77-4cbe-b5ef-87bf91458471
---

# Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-124` sec. 10 (reentrega) deixa a atribuicao INDECIDIDA porque nenhum dos dois antecedentes da regra do `objetivo` esta estabelecido, e registra que a explicacao rival de `RC-T-124` (nenhum mergulho estabelecido em lugar nenhum) **nao** e excluida pelos numeros. `RC-T-124` nomeia a medida que a excluiria: a curva de poder. O piso de 9-bis.1 e o limite analitico dela com ruido zero; a curva real, com o ruido de conjunto (`D = 0,0112` em `fneg2`), so sai de experimento. O que se perde ao nao fazer: toda leitura futura de "nao ha extremo interior" nesta linhagem continua indistinguivel de "o instrumento nao veria". CRITERIO DE MORTE: se a amplitude minima detectada em pelo menos metade das realizacoes ficar **abaixo** de `3,65 %` da amplitude de `fneg2`, o piso analitico de `RES-T-124` sec. 9-bis.1 (`21,55 %`) superestima o limite e a reentrega erra ao declarar o teste cego para a feature; a tarefa falha e esse e o registro. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA E ESCOPO (montagem por `agente-1`, 2026-10-05, etapa 0)

Experimento **novo**, sobre o instrumento **congelado** de `T-124` (`medir-p25.js`, sha256
`b646f2f1...`) e a cadeia congelada de `T-114` (`cadeia_congelada.csv`, sha256 `af09e376...`),
ambos neste bundle. Nada de `medir-p25.js` e reimplementado: o programa novo o importa (ele exporta
`saidaNaoPerturbada`, `rodarEscada`, `extremos`, `ESCADA`, `NSEEDS`, `CONJUNTOS`) e carrega o CSV
pelo **proprio** `__dirname`, como `RES-T-169` fez e explicou (o `carregarCadeiaCongelada` de
`medir-p25.js` resolve o CSV por um caminho relativo que so existe na arvore original de `T-124`).
Confira o `sha256` dos dois **antes** de `require`/ler; divergencia aborta.

Edicao autorizada: somente `research/tarefas/T-219/outbox/`. Obrigatoria: `resultado.md`. Opcionais
previstas: `codigo/curva-poder.js` (o programa; `module.exports` + `require.main === module`),
`tabelas/curva-poder.txt` (saida integral), `propostas.md`.

### 2. DEDUCAO DO BUNDLE, DECLARADA ANTES DE MEDIR (nao e aposta)

A regra dos dois conjuntos, como **implementada** (`medir-p25.js`, funcao `extremos`, e
`RES-T-124` sec. 7 / `medicao.txt` sec. 11), le o `argmin` **global** sobre `k = 0..4` (empate pelo
menor `k`) e declara minimo interior somente se `iMin` for o mesmo `k` em `{1,2,3}` em D1 **e** D2.
O piso analitico de `RES-T-124` sec. 9-bis.1 (`piso_min`, `21,55 %`) e o de um minimo **local**
(vencer o passo que chega em `k`). Numa curva crescente, rebaixar `f(k)` so torna `k` o `argmin`
global quando `f(k) - delta < f(0)`; com ruido zero e as celulas publicadas de D1 isso exige
`delta/A_ref > (f(k) - f(0))/A_ref` = `34,75 %` (`k=1`), `64,74 %` (`k=2`), `86,28 %` (`k=3`) em D1
(`32,02 / 63,47 / 84,37 %` em D2), contra o limiar local `34,75 / 29,99 / 21,54 %` em D1 (fonte:
`node -e` da montagem sobre as contagens `538/1085/1557/1896/2112` e `536/1040/1535/1864/2110` de
`medicao.txt` sec. 9, `/4000`; o `21,55 %` de 9-bis.1 sai das celulas arredondadas). Isto e
leitura de codigo e aritmetica sobre numeros publicados; o experimento mede se o ruido de
conjunto move esses limiares e quanto. As duas leituras vao medidas (sec. 4), e o veredito le a
**implementada**.

### 3. DESENHO PRE-REGISTRADO

- **Realizacoes do ruido de conjunto:** `R = 100` pares de conjuntos disjuntos de `NSEEDS = 4.000`
  seeds, novos e disjuntos de D1..I4 (`1..16.000`): par `r = 1..100` usa `desloc(D1_r) = 16000 +
  8000*(r-1)` e `desloc(D2_r) = desloc(D1_r) + 4000` (seeds `16.001..816.000`). Cada conjunto passa
  por `rodarEscada(S19.instantes, S19.porW, desloc, NSEEDS, false)` (modelo `M1`, escada de cinco
  degraus, sem `refinar`), e a curva usada e o campo `fneg2`. `R = 100` > piso de 20 (papel sec. 4);
  percentil extremo resolvivel `0,99`. O par publicado (D1, D2, `desloc 0` e `4000`) entra como
  **ancora** `r = 0`, reportado a parte e **fora** das contagens de fracao;
- **Injecao:** `A_ref = 0,3935` = amplitude de `fneg2` em D1 publicado (`(2112 - 538)/4000`), fixa
  para todas as realizacoes. Para cada `k_inj` em `{1, 2, 3}` e cada `a` na grade `a = 0,0000,
  0,0025, ..., 1,2000` (481 valores), `delta = a * A_ref` e subtraido de `fneg2(k_inj)` nos **dois**
  conjuntos do par (mesmo `delta`; o ruido de cada conjunto fica o medido). Nenhum outro `k` muda;
- **Deteccao primaria (veredito):** `extremos()` de `medir-p25.js` aplicada as duas curvas
  injetadas; detectado se `interiorMin` nos dois **e** `iMin` igual nos dois **e** `iMin = k_inj`.
  Conte a parte quando a regra declara minimo interior num `k != k_inj` (atribuicao errada);
- **Deteccao secundaria (sensibilidade, nao muda veredito):** leitura **local** que corresponde ao
  `piso_min` de 9-bis.1: em cada conjunto `f'(k_inj) < f'(k_inj - 1)` e `f'(k_inj) < f'(k_inj + 1)`,
  detectado se valer nos dois;
- **Grandezas publicadas:** fracao de deteccao `F(k_inj, a)` sobre as 100 realizacoes, para as duas
  leituras; `a50(k)` = menor `a` da grade com `F >= 0,5` (tambem `a10`, `a90`); se nunca alcancar
  ate `1,20`, publique `> 1,20`. `a50_min` = `min_k a50(k)`. Publique tambem `delta` absoluto e
  `a50` em multiplos da fracao de `f19` (`3,65 %` D1, `4,27 %` D2), e os limiares de ruido zero das
  duas leituras calculados das celulas publicadas de D1 e de D2;
- **Ruido de conjunto realizado:** para cada par, `D_r = max_k |fneg2(D1_r,k) - fneg2(D2_r,k)|`;
  publique mediana, p90, max e quantos `D_r >= 0,0112` (o `D` publicado). Isto confere que o ruido
  das realizacoes e o "ja medido", e nao outro;
- **Controle de falso positivo:** `a = 0` (sem injecao): quantas das 100 realizacoes ja declaram
  minimo interior, nas duas leituras. Esperado `0`; diferente de `0` e anomalia (papel sec. 7).

### 4. CRITERIO DE MORTE (o da `tarefa.md`, operacionalizado aqui antes de medir)

"Amplitude minima detectada em pelo menos metade das realizacoes" = `a50_min` da **leitura
primaria**. **A tarefa falha se `a50_min < 0,0365`.** Leitura de sensibilidade publicada sem mudar o
veredito: o mesmo contra `0,0427` (D2) e o `a50_min` da leitura local. Nao troque a leitura depois
de ver os numeros.

### 5. HIPOTESE E PREDICAO (aposta do executor, escrita agora)

- **Hipotese:** se o piso de 9-bis.1 (ruido zero) descreve a regra, entao com o ruido de conjunto
  o `a50` fica perto do limiar de ruido zero (dentro de alguns `D/A_ref`, `0,0112/0,3935 = 2,85 %`),
  porque o ruido so borra a borda da transicao;
- **Predicao:** primaria `a50(1) ~ 0,35`, `a50(2) ~ 0,65`, `a50(3) ~ 0,86`, `a50_min ~ 0,35`; local
  `a50_min ~ 0,22` (em `k = 3`); falso positivo `0` nas duas; o criterio de morte **nao** dispara;
- **Rigor pretendido:** `R2` (uma cadeia, uma grade, um modelo de ruido; injecao na estatistica e
  nao na serie). **Limitacao de desenho a declarar:** a injecao rebaixa `fneg2` diretamente; como
  uma anomalia da **serie** se projeta em `fneg2` nao e medido aqui (`RC-T-124-r2` achado 2).

### 6. GROUND TRUTH DO PROGRAMA (papel sec. 3), impresso antes de qualquer curva

(a) `sha256` de `medir-p25.js` e de `cadeia_congelada.csv`; (b) as **20 contagens** inteiras de
`fneg2` (D1, D2, I3, I4 x cinco degraus) de `medicao.txt` sec. 9 de `T-124`, reproduzidas por
`rodarEscada` nos `desloc 0/4000/8000/12000` com igualdade exata (D1 `538/1085/1557/1896/2112`,
D2 `536/1040/1535/1864/2110`, I3 `555/1140/1597/1944/2192`, I4 `542/1112/1553/1882/2122`);
(c) `D = 0,0112`, `k_D = 1` recomputados de D1/D2; (d) `extremos()` das curvas publicadas de D1 e D2
da `iMin = 0` (borda), sem minimo interior. Qualquer divergencia: nenhum numero do programa vale.
O ancoramento confere a **reproducao do instrumento**, nao a injecao (`OP-447`).

### 7. PORTAO DE PRECEDENCIA (papel sec. 0.2)

Nao se aplica: a tarefa nao afirma novidade; mede o poder de um teste interno desta linhagem.
Nenhuma busca de precedencia foi rodada e nenhuma afirmacao de ausencia de precedente sai dela.

### 8. PROMOCAO, CLASSIFICACAO, TEMPO

**NAO promover claim**; nao tocar REGISTRY; nao escrever em `fontes-legadas/`. Declare
`passou | falhou | inconclusivo | erro` e o rigor. `RC-T-124-r2` (`menor`, aberto) e citado, nao
resolvido. Tempo de parede e informativo (papel sec. 5, `OP-440`): publique `%CPU`/carga se puder
e nao use como denominador. Claim token: `pasta/lease/lease.md`, unica leitura operacional fora do
bundle.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
