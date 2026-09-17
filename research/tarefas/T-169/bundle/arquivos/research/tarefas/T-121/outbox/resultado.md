---
id: RES-T-121
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-121
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RES-T-121 — onde esta o minimo da curva de inadmissibilidade entre 40 e 160 h, e o mergulho e da serie ou de `ordenar` com `Q` negativo

## 0. Aceite do bundle (papel, secao 1)

Conferi as seis condicoes de recusa **antes** de tocar em dado, e nenhuma disparou:

| condicao de recusa | conferido |
|---|---|
| digest do bundle nao confere | `bundle:c5baf2de-22ab-4beb-a28c-4de449464175`, 15 fontes, `378.067 B` congelados (`479.728 B` com `tarefa.md`, o papel, o manifesto de montagem e a secao de instrucoes), limite `1.000.000 B`. Os 15 `sha256` de `prova-contexto.md` conferem casa a casa em disco; o programa desta entrega reconfere **seis** deles em memoria (secao 2) |
| mais de um objetivo | **um**, com duas metades da mesma medicao: localizar o minimo de `f19` numa escada de razao raiz de 2 entre `40` e `160 h`, e remedir a MESMA escada com a variante de `ordenar` que descarta `Q <= 0`. As duas metades usam o mesmo instrumento, as mesmas seeds e a mesma escada; a segunda so troca a ordenacao |
| falta criterio de morte | presente em `tarefa.md`, e a **regra de leitura** dele esta fixada no item 7 das Instrucoes do bundle, antes de qualquer numero. Reproduzida na secao 1.5 |
| input inacessivel | a entrada unica do replay, `CADEIA-T-114`, esta em `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, e o `sha256` dela e conferido dentro do programa antes de qualquer conta. Os outros quatro arquivos que o instrumento le em disco estao nos mesmos caminhos relativos, conferidos na secao 2 |
| `outbox` nao declara o que pode ser escrito | `bundle/outbox/MANIFESTO.md` declara `resultado.md` obrigatoria e `codigo/*.js`, `propostas.md`, `tabelas/*.csv`, `*.json`, `*.txt` opcionais |
| conflito bloqueante aberto | nenhum contra `T-121`. Ha tres pareceres `maior` e `aberta` contra a linhagem (`RC-T-117`, `RC-T-115`, `RC-T-114`); os tres estao declarados no item 11 das Instrucoes e nenhum deles bloqueia esta tarefa. `RC-T-117` **aceitou** explicitamente a criacao de `T-121` |

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

### 1.1 Hipotese (papel, secao 2)

**Hipotese.** Se o mergulho de `f19` abaixo do valor de C-sat em `1.000 h` for produzido pela
convencao de `ordenar` que manda os candidatos com `Q <= 0` para o fim da lista, entao remover
esses candidatos em vez de os rebaixar deve fazer o mergulho encolher ou desaparecer, porque o
mecanismo (b) que `RES-T-117` secao 5 identifica — `ordenar` expulsando por aritmetica os `W` de
menor `P25`, que sao justamente `7d` e `10d`, os dois que `C2` reprova — deixaria de operar.

**Hipotese rival, e ela e a que eu espero.** Se `Q <= 0` ja e o ultimo lugar da lista, remover
esses candidatos nao muda o argmax em nenhuma seed em que sobre pelo menos um candidato com
`Q > 0`; entao a variante nao tem poder para distinguir as duas atribuicoes, e o contraste
`V0` contra `V2` mede a propria convencao e nao a serie.

### 1.2 Predicao — informada, e nao cega. Declaro isso antes de escreve-la

**A contaminacao e grande e esta medida, nao suposta.** O bundle congela `RC-T-117`, que na secao
da explicacao rival publica a escada de razao 2 sob a ordenacao congelada (`V0`) e sob uma
variante mais agressiva (`V1`, que descarta todo `W` com `P25 <= 0`):

| `A` (h) | 20 | 40 | 80 | 160 | 320 | 640 | 1.280 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `V0` | 0,6935 | 0,4005 | 0,2025 | 0,2090 | 0,2318 | 0,2420 | 0,2552 |
| `V1` | 0,6935 | 0,4005 | 0,2022 | 0,2024 | 0,2227 | 0,2343 | 0,2505 |

`V1` **nao** e a minha variante. A minha e `V2` — descarte de `Q <= 0`, que pelos rotulos de
`RES-T-117` secao 1.4 e o regime `P25 < 0 <= P75` —, e a linha de `V2` **nao esta publicada** em
lugar nenhum: nem na tabela do parecer, nem no `.log.md` dele. O parecer afirma apenas que
`A* = 40 h` vale nas tres ordenacoes.

Predigo, com os numeros e sabendo de tudo isso:

- **P1 — ground truth.** Sob `V0`, os tres degraus compartilhados com a escada de razao 2
  (`k = 0, 2, 4`, isto e `40`, `80` e `160 h`) devolvem **exatamente** `0,4005`, `0,2025` e
  `0,2090`. Nao "aproximadamente": as seeds, o modelo e o instrumento sao os mesmos, e a escada
  esta escrita como `40 * 2 ** (k / 2)` justamente para que `k = 0, 2, 4` sejam os inteiros
  exatos. Qualquer divergencia e defeito da minha copia e invalida a execucao inteira;
- **P2 — os dois degraus novos, sob `V0`.** `f19(56,569 h)` no intervalo `0,24` a `0,31`, e
  `f19(113,137 h)` no intervalo `0,195` a `0,220`. Razao: entre `40` e `80 h` a curva cai
  `0,1980` numa dobra e a inclinacao local e alta; entre `80` e `160 h` ela sobe apenas `0,0065`
  numa dobra e o trecho e quase plano;
- **P3 — onde esta o minimo.** O minimo dos cinco degraus fica em `k = 2`, isto e em `80 h`, o
  mesmo ponto que a escada de razao 2 ja apontava. Predigo que **nenhum dos dois degraus novos
  fica abaixo de `0,2025`** por mais que o erro binomial de `0,0079`. Esta predicao **pode** cair:
  `113,137 h` esta dentro do trecho plano e a incerteza de conjunto de seeds ali e de `0,01` a
  `0,02` (`OP-499`), maior que a diferenca que separa `0,2025` de `0,2090`;
- **P4 — o poder da variante.** A contagem de seeds em que `V0` e `V2` **podem** divergir e o
  numero de seeds em que os sete `W` caem todos em `Q <= 0` ou `Q === null`, e ela aparece como a
  chave `null` de `argmaxHist` sob `V2`. Predigo **zero em `k = 0` (`40 h`)** — porque
  `RES-T-117` secao 5 mede `0` seeds no regime `Q <= 0` para os tres `W` menores naquele degrau,
  o que torna o evento impossivel ali — e predigo contagem **crescente com `A`**, ficando abaixo
  de `400` de `4.000` em `k = 4` (`160 h`);
- **P5 — a variante nao muda a curva.** `|f19_V2(A) - f19_V0(A)| < 0,0079` (um erro binomial) em
  todos os cinco degraus, e exatamente `0` nos degraus em que a contagem de P4 for `0`. Razao,
  e ela e aritmetica e nao estatistica: `ordenar` ordena por `Q` decrescente, todo candidato com
  `Q <= 0` fica atras de todo candidato com `Q > 0`, logo remove-los so pode mudar `ordem[0]`
  quando **nao sobra nenhum** candidato com `Q > 0`;
- **P6 — o veredito.** Predigo que **as duas condicoes do criterio de morte valem** e que a
  tarefa portanto **falha**, no sentido pre-registrado: a condicao A porque `V2` reproduz `V0`, e
  a condicao B porque nenhum degrau desce abaixo de `0,1847`. Predigo, portanto, que este
  instrumento **nao resolve** a atribuicao, e que o valor desta entrega e o registro medido dessa
  impossibilidade mais a localizacao do minimo com resolucao de raiz de 2;
- **P7 — a cota de aritmetica de intervalo.** Inerte nos cinco degraus, como `RES-T-117` secao
  2.3 mediu nos sete de razao 2. Nenhum degrau sai `forcado`. Se algum sair, a fracao daquele
  degrau nao carrega evidencia amostral e eu tenho de dizer isso.

**Contaminacao residual que nao consigo remover, e vai dita:** eu escrevi P3 e P6 depois de ler
o parecer que publica `V1` e depois de deduzir a aritmetica de P5. P5 nao e predicao arriscada —
e uma deducao, e eu a declaro como deducao. A predicao arriscada desta entrega e **P2 e P3**, que
o bundle nao contem, e e por elas que este pre-registro deve ser julgado.

### 1.3 Definicao operacional, herdada e nao inventada

1. **`f19`** = fracao das 4.000 seeds em que o argmax de `S19` e um `W` que `C2` reprova. `C2`,
   o conjunto admissivel `{0,5; 1; 2; 3; 5}` e o conjunto reprovado `{7d; 10d}` sao FIXOS em toda
   seed e em todo degrau, porque a perturbacao toca `s` e nao toca `n`, `passagens` nem a
   cobertura, que sao contagens inteiras sem quantum;
2. **denominador**: **todas as 4.000 seeds**, incluindo aquelas em que `ordem` sai vazia e o
   argmax e `null` (que contam como **nao** inadmissiveis). Esta e a definicao com que `0,2025` e
   `0,0178` foram medidos, e por isso e a que governa. A forma alternativa — so as seeds com
   argmax definido — e reportada ao lado e nomeada como secundaria;
3. **modelo de ruido**: M1, um sorteio uniforme independente em `(-A, +A)` por celula com
   `s != null`. M2 fica fora por escopo;
4. **seeds**: 20 blocos de 200, bloco `b` usando `(b-1)*200+1 .. b*200`, conjunto IDENTICO em
   todos os degraus e nas duas ordenacoes (numeros aleatorios comuns). C-seed usa `4.001..8.000`;
5. **a escada**: `A_k = 40 * 2 ** (k / 2)`, `k = 0..4`. **FECHADA.** Escrita nesta forma e nao
   como `40 * Math.SQRT2 ** k` porque a segunda devolve `80.00000000000001` e
   `160.00000000000003`, e a primeira devolve `80` e `160` exatos — o que torna P1 um teste
   exato;
6. **`V0`** = `ordenar` congelado, verbatim de `COD-T-114`. **`V2`** = o mesmo, mais o filtro
   `Q > 0`. `Q === Infinity` (o caso `P25 === 0`) **passa** o filtro; `Q === null` (o caso
   `m = 0`) continua descartado nas duas;
7. **regime de `Q`**, pelos rotulos de `RES-T-117` secao 1.4: `pos` = `P25 > 0` (`Q >= 1`);
   `meio` = `P25 < P75 < 0` (`Q` em `(0; 1]`); `neg` = `P25 < 0 <= P75` (`Q <= 0`, o alvo do
   descarte); `zero` = `P25 === 0` (`Q = Infinity`); `nulo` = serie vazia.

### 1.4 Casos de borda, declarados antes de olhar

- **`ordem` vazia sob `V2`.** Possivel, e e exatamente a medida de poder de P4. `fracao` ja
  atribui `arg = null` nesse caso e o instrumento nao muda;
- **`P25 === 0`** (`Q = Infinity`). T-117 mediu **zero** ocorrencias nos sete degraus, como o
  ruido continuo faz esperar. Se aparecer aqui, e anomalia e a secao 7 do papel manda reportar
  antes de interpretar;
- **empate de `Q`** entre dois `W`: desempate pelo `W` menor, herdado e nao alterado;
- **`Q` negativo no topo.** Sob `V0`, uma seed em que todos os sete tenham `Q <= 0` ainda produz
  um argmax (o menos negativo). Sob `V2` a mesma seed produz `null`. **Este e o unico ponto em
  que as duas ordenacoes podem divergir**, e e por isso que ele e contado.

### 1.5 Criterio de sucesso, criterio de morte e rigor

**Criterio de sucesso.** A execucao e bem sucedida se os cinco niveis de ground truth passarem
e se as duas escadas (`V0` e `V2`) sairem medidas nos cinco degraus com C-seed nos dois degraus
novos. Sucesso da execucao **nao** e a hipotese apoiada.

**Criterio de morte**, reproduzido de `tarefa.md` e com a regra de leitura fixada no bundle antes
de qualquer numero. Duas condicoes **conjuntivas**; a tarefa falha se as duas valerem:

- **A** — `|minV2 - 0,2025| <= 0,0178`, onde `minV2` e o menor `f19` entre os cinco degraus sob
  `V2` com o denominador de 4.000 seeds, e `0,2025` e o minimo publicado da escada original de
  razao 2. Reporto tambem a comparacao contra o minimo da minha propria escada sob `V0`, nomeada
  como secundaria;
- **B** — nenhum degrau da escada de razao raiz de 2 com `f19 < 0,2025 - 0,0178 = 0,1847`,
  julgada sobre **`V0`**, a ordenacao congelada, porque `V0` e o instrumento e `V2` e o
  tratamento. `V2` e reportada ao lado e nomeada como secundaria.

**Rigor pretendido: R2.** Medicao com controles pre-registrados sobre um instrumento congelado e
uma unica serie, sem replicacao independente do fenomeno.

### 1.6 O que esta execucao NAO podera concluir, escrito antes de medir

- que o mergulho e propriedade da serie, se `V2` reproduzir `V0` — isso e o que P5 deduz por
  aritmetica, e um contraste sem poder nao atribui nada. `R-13` do ledger de retratacoes mede
  exatamente esta armadilha: cinco predicoes cegas com erro zero nao pegam erro semantico;
- que o minimo esta **em** `80 h`. A escada tem resolucao de raiz de 2 e o minimo e o menor dos
  cinco pontos medidos, nao o minimo da curva. **Nao interpolarei** entre degraus;
- que o mergulho nao e artefato de discretizacao. O fenomeno vive dentro de `horas()`, com
  quantum de `0,1 h`, e este bundle nao contem a serie antes do arredondamento (`R-05`);
- nada sobre `RC-T-114` achado 1 — que o episodio de `S19`/`S20` e a recuperacao de uma parada de
  `64,04 h` da propria agenda. Localizar o minimo nao responde a isso e nao o enfraquece.

### 1.7 Congelamento

Tudo acima desta linha foi escrito antes de a primeira conta rodar. A regiao selada vai do
inicio do arquivo ate a linha sentinela abaixo, exclusive, e o seu `sha256` esta registrado
**abaixo** da sentinela — nunca dentro da regiao que ele autentica, que e o defeito que
`RC-T-117` achado 2 mediu contra `RES-T-117` e que `RC-T-107` achado 3 ja tinha medido antes.

Receita, refazivel por qualquer um: tomar os bytes deste arquivo do primeiro byte ate o byte
imediatamente anterior a linha sentinela, e hashear com `sha256`.

<!-- SENTINELA DE CONGELAMENTO DO PRE-REGISTRO — nada acima desta linha mudou depois da primeira conta -->

### 1.8 Valor do congelamento

**Regiao selada: `12.655 B`. `sha256 93aa0faebfb58d4822b774c264f83b1a8721c26959c0a291f833ef05b2e63c98`.**

Registrado ABAIXO da sentinela, de proposito. Qualquer nota acrescentada a esta entrega depois
da execucao entra tambem abaixo da sentinela, para que a receita da secao 1.7 continue
devolvendo este valor — foi por violar isso, inserindo uma nota de proveniencia acima da
sentinela, que `RES-T-117` deixou de reproduzir o proprio hash publicado.

## 2. Instrumento e ground truth (papel, secao 3)

O programa e `outbox/codigo/localizar-minimo.js` (`61.714 B`,
`sha256 30828ce3b6755febb164cc2dd27a6d6aed8a631c9daec9f4b177a2cb17b9a1e1`), copia de
`COD-T-117` com onze trocas cirurgicas. A saida bruta e `outbox/tabelas/medicao.txt`
(`16.308 B`, `sha256 8a412f36ef1f7cb20e371ea76d9709a6cbd93ba59edbc5e65c573033c0fd2e65`).
**Rodei o programa duas vezes e as duas saidas sao identicas byte a byte, inclusive a linha de
relogio de parede (`1,5 s`)** — nao ha nada de nao determinista aqui.

### 2.1 Verbatimidade medida contra TRES fontes, e nao afirmada

| conferencia | fonte | resultado |
|---|---|---|
| secao 1 | `COD-T-114` | 19 declaracoes, **19 identicas byte a byte**, 0 diferentes |
| secao 1b | `COD-T-115` | 6 declaracoes, 4 identicas, **2 diferentes** — `fracao` e `medirBlocos` |
| secao 1c | `COD-T-117` | 9 declaracoes, **9 identicas**, 0 diferentes |
| secao 1d | conciliacao | o conjunto acusado pela 1b e **exatamente** o conjunto declarado como modificado |

**A secao 1b devolve `false` e isso nao e defeito — e a funcao herdada fazendo o trabalho dela.**
`conferirVerbatim115` e copiada verbatim de `COD-T-115` e nao sabe que esta tarefa modifica
declaracoes de proposito; ela acusa toda diferenca. Em vez de a adulterar para calar o alarme,
acrescentei a secao 1d, que **recomputa** a comparacao e exige que o conjunto acusado seja
exatamente `{fracao, medirBlocos}` — nem mais, nem menos. Uma divergencia nao declarada
reprovaria.

**As tres declaracoes modificadas, com o diff medido linha a linha** (secao 1c da saida): cada
uma difere em **exatamente 2 linhas**, a assinatura e a chamada, e o programa recusa qualquer
numero diferente de 2:

- `fracao`: `..., seeds)` vira `..., seeds, ord = ordenar)`, e `const ordem = ordenar(q)` vira
  `const ordem = ord(q)`;
- `medirBlocos` e `medirBlocosDesloc`: a mesma coisa, mais o repasse de `ord` a `fracao`.

`ordenar` **nao foi tocada** e a secao 1 a confere byte a byte contra `COD-T-114`. `ordenarV2` e
declaracao nova e nao tem contraparte para conferir.

### 2.2 Um defeito do extrator herdado, achado e contornado sem o esconder

`extrairDeclaracao` (herdada de `COD-T-115`) fecha uma declaracao quando chaves, parenteses **e**
colchetes voltam a zero. Isso a impede de fechar qualquer declaracao com parentese ou colchete
solto dentro de comentario — e `diagnosticoPorW` tem exatamente isso, no comentario
`// p25 < p75 < 0  =>  Q em (0; 1]`, que abre um parentese e fecha um colchete. Quando isso
acontece o extrator corre ate o fim do arquivo: na primeira versao desta execucao ele devolveu
`21.850 B` para a fonte e `25.409 B` para a copia, e a diferenca era o `main()`, nao o codigo.

Nao adulterei o extrator herdado. Acrescentei `extrairPorChaves`, que conta so chaves, e o
programa **diz** em quais declaracoes teve de recorrer a ele: `diagnosticoPorW` e
`saidaNaoPerturbada`. Com o extrator de recurso as duas fecham e saem identicas.

Isto e limite conhecido do instrumento e ja estava declarado em `COD-T-117` para outras
declaracoes; o que e novo e que ele alcanca duas declaracoes que estavam na lista de
"devem ser identicas" em vez de na lista de "nao auditaveis". Registro como oportunidade em
`outbox/propostas.md`.

### 2.3 Os cinco niveis de ground truth passaram

| nivel | o que confere | resultado |
|---|---|---|
| 1 | `sha256` das seis fontes lidas em disco | as seis CONFEREM |
| 4a | `MED-T-114` linha a linha | 554 linhas comparadas, **0 divergentes** |
| 4b | `S19` e `S20` contra `RES-T-114` secao 3.2 | BATE nas duas |
| 5a | os nove degraus, C-zero e C-sat de `MED-T-115` | os nove BATEM |
| 5b | **os tres degraus herdados de `MED-T-117`** | `0,4005` / `0,2025` / `0,2090`, **os tres BATEM** |

**O nivel 5b e o teste que sustenta tudo o mais nesta entrega**, e ele so e exato porque a escada
foi escrita como `40 * 2 ** (k / 2)`: `k = 0, 2, 4` saem `40`, `80` e `160` **inteiros exatos**, e
a saida confirma a coluna `igual ao inteiro? SIM` nos tres. Com `40 * Math.SQRT2 ** k` os mesmos
degraus sairiam `80.00000000000001` e `160.00000000000003` e a comparacao seria aproximada. Como
os tres reproduzem ao ultimo algarismo com as mesmas seeds, o mesmo M1 e o mesmo instrumento,
**qualquer diferenca nos dois degraus novos vem da amplitude e nao da minha copia** — que e
exatamente o que o parametro `ord = ordenar` precisava provar e provou empiricamente.

## 3. O resultado — a escada de cinco degraus, nas duas ordenacoes

`S19`, M1, 4.000 seeds por degrau (20 blocos de 200; bloco `b` usa `(b-1)*200+1 .. b*200`),
conjunto de seeds **identico** em todos os degraus e nas duas ordenacoes.

| `k` | `A` (h) | x quantum | `f19` `V0` | `sigma` bloco | min | max | `f19` `V2` | delta `V2-V0` | `argmax==10d` | `P25<0` /28.000 |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 400,0 | 0,4005 | 0,0325 | 0,320 | 0,450 | 0,4005 | +0,0000 | 0,1890 | 3.816 |
| 1 | 56,569 | 565,7 | 0,2517 | 0,0270 | 0,205 | 0,320 | 0,2517 | +0,0000 | 0,1185 | 7.213 |
| 2 | 80 | 800,0 | 0,2025 | 0,0374 | 0,155 | 0,285 | 0,2023 | −0,0003 | 0,0988 | 11.677 |
| **3** | **113,137** | **1.131,4** | **0,1950** | 0,0280 | 0,145 | 0,260 | **0,1925** | −0,0025 | 0,0970 | 15.137 |
| 4 | 160 | 1.600,0 | 0,2090 | 0,0278 | 0,155 | 0,255 | 0,2037 | −0,0053 | 0,1035 | 17.484 |

`P25 = 0` deu **zero em todos os cinco degraus**, como o ruido continuo antecipava; a borda
`Q = Infinity` nunca foi exercida.

`refinar()` esta no programa (herdada verbatim, conferida na secao 1c) e **nao foi chamada**: a
escada esta fechada em cinco degraus, e refinar seria acrescentar ponto depois de ver numero —
exatamente o que T-117 recusou fazer e que criou esta tarefa.

### 3.1 A resposta, pela regra de leitura pre-registrada

- **o menor dos cinco degraus fica em `k = 3`, `A = 113,137 h` (`1.131,4x` o quantum), com
  `f19 = 0,1950`** — e **nao** em `80 h`, que era onde a escada de razao 2 o punha;
- a profundidade nova abaixo do valor de `80 h` e `0,2025 - 0,1950 = 0,0075`, que e **`0,95`
  erros binomiais** de `0,0079`;
- sob `V2` o menor fica no **mesmo** degrau `k = 3`, com `0,1925`;
- **mas a secao 7.1 mede que esta localizacao NAO se sustenta entre conjuntos de seeds**, e essa
  medicao vale mais que a resposta pontual. Leia a secao 7.1 antes de usar qualquer numero deste
  paragrafo.

### 3.2 O criterio de morte DISPARA

As duas condicoes, com a regra de leitura fixada no bundle antes da primeira conta:

- **condicao A** — `|minV2 - 0,2025| = |0,1925 - 0,2025| = 0,0100 <= 0,0178`. **VALE**: o
  mergulho sobrevive na variante, com profundidade igual a da escada original dentro da
  incerteza de conjunto de seeds. A leitura secundaria, contra o minimo da propria escada sob
  `V0`, da `|0,1925 - 0,1950| = 0,0025`, e tambem vale;
- **condicao B** — nenhum degrau com `f19 < 0,2025 - 0,0178 = 0,1847`. O menor e `0,1950`, que
  esta **`0,0103` acima** do piso. **VALE**, sobre `V0` e tambem sobre `V2`.

**As duas valem, logo o criterio DISPARA e a tarefa FALHA no sentido pre-registrado.** Nao e erro
de execucao: os dez niveis de verificacao passaram e a saida e reproduzivel byte a byte. E o
resultado que a tarefa se comprometeu a aceitar — *"o minimo nao e resolvivel por este
instrumento e a atribuicao nao e decidivel por esta rota"* — e o registro dele e, pelo texto da
propria tarefa, o argumento a favor de medir o mergulho direto na distribuicao de `P25` por `W`.

**E o criterio podia nao disparar.** Bastava um dos dois degraus novos cair abaixo de `0,1847`, e
`k = 3` chegou a `0,1950` — a `0,0103` disso. A condicao B nao era infalseavel, e o degrau novo
mediu na direcao dela.

## 4. Os controles

### 4.1 C-zero e C-sat — identidade e saturacao

Amplitude `0`, nas quatro combinacoes `(grade, modelo)`: `1,000000` de inadmissivel e
`1,000000` de `argmax == 10d` sobre 4.000 seeds cada, identico aos quatro valores publicados em
`MED-T-115`. Amplitude `1.000 h`: `S19` da `0,2507` / `0,1283` / `21.696` / `0`, e `S20` da
`0,2632` / `0,1295` / `21.847` / `0` — os dez valores batem numero a numero. OK nos dois.

**Nao chamo `0,2507` de piso de sorteio**, e a razao esta em `RC-T-117` achado 1, encaminhado
como `OP-500`: `0,2507` nao e piso nem saturacao. E o valor de C-sat em `1.000 h`, e a assintota
medida pelo revisor e `0,2625` perto de `1e8 h` — **medicao dele, nao minha; nao a reproduzi e
nao a uso como numero desta entrega.**

### 4.2 O limite de aritmetica de intervalo e inerte nos cinco degraus

`Qmin(10d)` contra `Qmax` do melhor rival, remedido em cada degrau (secao 8 da saida):

| `A` (h) | 40 | 56,569 | 80 | 113,137 | 160 |
|---|--:|--:|--:|--:|--:|
| `Qmin(10d)` | −0,2793 | −0,4493 | −0,5870 | −0,6949 | −0,7772 |
| `Qmax` melhor rival | +Inf | +Inf | +Inf | +Inf | +Inf |
| forcado? | nao | nao | nao | nao | nao |

**Nenhum degrau esta forcado por aritmetica**, logo a fracao de cada um carrega evidencia
amostral genuina. Isto e demonstrado e nao assumido, e e o que separa esta escada do degrau de
`0,05 h` que `RC-T-115` achado 1 mediu como deterministico.

### 4.3 C-seed — e ele derruba a resposta da secao 3.1

O criterio de morte compara degraus contra `0,0178`, que e a maior divergencia entre conjuntos de
seeds que `RES-T-117` secao 4.3 mediu **sobre a escada de razao 2**. Usar aquele desvio nos
degraus novos sem o medir seria tomar a incerteza de outro ponto como se fosse deste. Remedi os
cinco.

Conferencia de identidade primeiro: `medirBlocosDesloc` com deslocamento `0` devolve `0,400500`
em `40 h`, **identico** a `medirBlocos`.

| `k` | `A` (h) | `f19` seeds 1..4.000 | `f19` seeds 4.001..8.000 | delta | `f19` `V2` no disjunto |
|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0,4005 | 0,3927 | −0,0078 | 0,3927 |
| 1 | 56,569 | 0,2517 | 0,2435 | −0,0082 | 0,2435 |
| 2 | **80** | 0,2025 | **0,2102** | +0,0077 | 0,2100 |
| 3 | **113,137** | **0,1950** | **0,2180** | **+0,0230** | 0,2162 |
| 4 | 160 | 0,2090 | 0,2268 | +0,0178 | 0,2213 |

O degrau de `160 h` reproduz `+0,0178` — exatamente o valor que `RES-T-117` secao 4.3 publica
para o mesmo degrau, o que era de esperar porque e literalmente a mesma conta, e serve de solda
entre as duas medicoes.

**Mas o degrau `k = 3` da `+0,0230`, o maior desvio entre conjuntos ja medido nesta linhagem**, e
ele cai justamente no degrau que a secao 3.1 apontou como minimo. **No conjunto disjunto o minimo
volta para `k = 2` (`80 h`, `0,2102`).** Os dois conjuntos de seeds discordam sobre qual degrau e
o minimo. Isto e a anomalia 7.1 e vale mais que a resposta da secao 3.1.

### 4.4 Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir.

O piso de 20 seeds do papel para dado simulado esta cumprido com folga: 20 blocos de 200 = 4.000
por celula, com `<theta> +/- sigma`, min e max sobre os blocos, na tabela da secao 3. Registro a
ressalva do proprio papel: com `M` realizacoes o percentil extremo resolvivel e `1 - 1/M`. E
registro, como `RES-T-117` registrou, que **os 4.000 sorteios nao sao 4.000 realizacoes do
fenomeno** — sao 4.000 sorteios sobre uma unica serie `s`, que e uma unica realizacao da fila. E
por isso que a incerteza que importa aqui e a de conjunto de seeds da secao 4.3, e nao o erro
binomial.

## 5. O poder da variante — medido antes de interpretar (`OP-118`)

O bundle proibiu, com nome e numero, reportar *"o mergulho sobreviveu a variante"* sem medir em
quantas seeds a variante **podia** mudar alguma coisa. A deducao que exige isso e de duas linhas:
`ordenar` ordena por `Q` decrescente, todo candidato com `Q <= 0` fica atras de todo candidato
com `Q > 0`, logo remove-los so muda `ordem[0]` nas seeds em que **nenhum** dos sete `W` tem
`Q > 0`. Essa contagem e a chave `null` de `argmaxHist` sob `V2`.

| `k` | `A` (h) | seeds em que `V0` e `V2` podem divergir | de | `f19` `V2` (den. 4.000) | `f19` `V2` (so argmax definido) |
|--:|--:|--:|--:|--:|--:|
| 0 | 40 | **0** | 4.000 | 0,4005 | 0,4005 |
| 1 | 56,569 | **0** | 4.000 | 0,2517 | 0,2517 |
| 2 | 80 | 5 | 4.000 | 0,2023 | 0,2025 |
| 3 | 113,137 | 30 | 4.000 | 0,1925 | 0,1940 |
| 4 | 160 | 60 | 4.000 | 0,2037 | 0,2069 |

**Poder total: 95 celulas-seed de 20.000.** Sob `V0` a contagem de argmax nulo e `0` nos cinco
degraus, como esperado — sob `V0` a lista so fica vazia se todos os sete `Q` forem `null`.

**A leitura, e ela e dura:**

- **em `k = 0` e `k = 1` o poder e exatamente zero.** `V0` e `V2` sao identicas ali **por
  construcao**, e as duas linhas coincidem ate a quarta casa porque **tem** de coincidir. Dizer
  que "o mergulho sobreviveu" nesses dois degraus nao carrega informacao nenhuma, e digo isso
  com essas letras;
- em `k = 0` ha uma razao a mais, e ela e visivel na tabela de regimes da saida (secao 7): os `W`
  `0,5`, `1` e `2` tem **zero** seeds no regime `Q <= 0` naquele degrau, o que torna o evento
  "todos os sete em `Q <= 0`" impossivel. Em `k = 1` nenhum `W` tem contagem zero, e ainda assim
  o evento conjunto nao ocorreu em 4.000 sorteios;
- nos tres degraus com poder, a diferenca maxima e `|−0,0053|` em `k = 4`, **abaixo de um erro
  binomial** de `0,0079`;
- **portanto o contraste `V0` contra `V2` nao atribui o mergulho a nada.** Ele mede que a
  convencao de `ordenar` e quase inerte para esta estatistica nesta faixa — que e um resultado
  sobre o **instrumento**, nao sobre a serie.

Este e o ponto em que `R-13` do ledger de retratacoes morde: *"5 predicoes cegas out-of-sample com
erro zero nao pegam erro semantico"*. `V2` reproduz `V0` com erro quase zero, e isso **nao** e
evidencia de que o mergulho seja propriedade da serie. E evidencia de que a pergunta foi feita a
um instrumento que nao podia responde-la.

## 6. O que este resultado NAO autoriza a concluir

- **nao atribui o mergulho a serie `s`.** A hipotese 1.1 previa que, se o mergulho fosse de
  `ordenar`, `V2` o faria encolher. `V2` nao o fez encolher — mas a secao 5 mede que `V2` nao
  tinha poder para o fazer em 19.905 das 20.000 celulas-seed. Um contraste sem poder nao
  atribui, e o resultado correto e **indecidido**, nao "e da serie";
- **nao localiza o minimo.** A secao 4.3 mede que os dois conjuntos de seeds discordam sobre qual
  degrau e o minimo. `113,137 h` e o minimo de **um** conjunto;
- **nao exclui artefato de discretizacao.** O fenomeno vive dentro de `horas()`, com quantum de
  `0,1 h`, e este bundle nao contem a serie antes do arredondamento. `R-05` do ledger registra um
  caso em que `99,8 %` do efeito era exatamente isso;
- **nao responde a `RC-T-114` achado 1** — que o episodio positivo de `S19`/`S20` e a recuperacao
  de uma parada de `64,04 h` da propria agenda, e nao a inundacao de fila que `RES-T-114` declara.
  Localizar (ou nao localizar) o minimo nao alcanca aquele achado e **nao o enfraquece**;
- **nao decide se `RES-T-115` secao 7.2 precisa de conserto.** A tarefa esperava que a atribuicao
  decidisse isso; a atribuicao nao foi decidida. O que esta entrega acrescenta e menor e vai dito
  sem promover: a leitura *"a curva desce ate o piso"* continua sem descrever a curva, mas a
  correcao do referencial ja e de `OP-500` e nao minha;
- **nao promove claim, nao integra entrega, e nao resolve nem retira `RC-T-117`, `RC-T-115` ou
  `RC-T-114`.**

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 Os dois conjuntos de seeds discordam sobre qual degrau e o minimo, e o desvio no degrau em disputa e o maior ja medido nesta linhagem

**O que era esperado:** que a escada de razao raiz de 2 tivesse resolucao para dizer onde esta o
minimo entre `40` e `160 h`, e que C-seed apenas confirmasse a localizacao, como confirmou
`A* = 40 h` em T-117.

**O que foi observado:**

- no conjunto principal (seeds `1..4.000`) o minimo esta em `k = 3` (`113,137 h`, `0,1950`);
- no conjunto disjunto (seeds `4.001..8.000`) o minimo esta em `k = 2` (`80 h`, `0,2102`);
- o desvio entre os dois conjuntos **no degrau em disputa** e `+0,0230`, contra `+0,0077` em
  `80 h`.

**Por que e estranho, e a aritmetica esta aqui:** a profundidade que sustenta a resposta da
secao 3.1 e `0,2025 - 0,1950 = 0,0075`. O desacordo entre conjuntos de seeds no mesmo ponto e
`0,0230` — **`3,07` vezes maior que o efeito que ele deveria estabelecer**, e `2,91` vezes o erro
binomial de `0,0079`. Um efeito de `0,0075` medido com um instrumento cuja dispersao de conjunto
de seeds naquele ponto e `0,0230` nao e um efeito medido: e ruido com um rotulo.

**Isto tambem estoura a constante do proprio criterio de morte.** O criterio usa `0,0178`, que
`RES-T-117` secao 4.3 mediu como o maior `|delta|` sobre a escada de razao 2, e `OP-499` publica
como incerteza de `0,01` a `0,02`. Nos degraus novos o maior `|delta|` e `0,0230`, **fora dessa
faixa**. A constante que a tarefa herdou era pequena demais para os pontos que a tarefa
acrescentou, e isso e medicao, nao opiniao. Encaminho em `outbox/propostas.md`; nao altero
`OP-499`, que nao e da minha outbox.

**O teste que distingue bug de fenomeno, e ele FOI feito:** a conferencia de identidade de
`medirBlocosDesloc` com deslocamento `0` devolve `0,400500`, identico a `medirBlocos`, entao a
funcao que produz o conjunto disjunto nao difere da principal senao pelo deslocamento. E os tres
degraus herdados reproduzem `MED-T-117` ao ultimo algarismo nos dois. **Nao e bug: e dispersao
real de conjunto de seeds, e ela e maior nos degraus novos do que era nos velhos.**

**Consequencia para a resposta: ela cai.** A secao 3.1 nao pode ser lida como "o minimo esta em
`113,137 h`". O que se pode dizer e: **o minimo esta em algum lugar do trecho de `80` a `160 h`,
e esta escada nao o separa** — que e, palavra por palavra, o que o criterio de morte antecipou e
por isso disparou.

### 7.2 O poder da variante e zero em dois dos cinco degraus, e a coincidencia ali e obrigatoria

Reportado na secao 5 e repetido aqui porque e anomalia e nao so um controle: em `40` e
`56,569 h`, `V0` e `V2` produzem o **mesmo argmax em todas as 4.000 seeds**, e nao por acaso —
por aritmetica da ordenacao. Uma leitura desatenta veria "duas medicoes independentes que
concordam ate a quarta casa" onde ha **uma** medicao contada duas vezes.

### 7.3 P3 falseada em parte, e a parte importa

Predisse que o minimo dos cinco degraus ficaria em `k = 2` (`80 h`). **Medido: `k = 3`.** A
predicao caiu. Mas predisse tambem que nenhum degrau novo ficaria abaixo de `0,2025` por mais
que o erro binomial de `0,0079`, e essa parte **nao** caiu: `0,0075 < 0,0079`, por `0,0004`.

O interessante e que as duas metades, juntas, dizem a coisa certa: o minimo **mudou de degrau**
sem que a **profundidade** mudasse de forma resolvivel. Foi exatamente isso que a secao 7.1
depois mediu de outra via.

### 7.4 P2 confirmada, uma delas na borda exata do intervalo

Predisse `f19(56,569 h)` em `0,24` a `0,31`: medido `0,2517`, dentro. Predisse
`f19(113,137 h)` em `0,195` a `0,220`: medido `0,1950`, **exatamente no extremo inferior**.
Registro que a segunda passou pela borda e nao pelo meio; um intervalo que acerta pelo extremo
nao merece o mesmo credito que um que acerta pelo centro.

### 7.5 A monotonia do trecho `80` a `160 h` inverteu de sinal ao ganhar resolucao

Na escada de razao 2, `80 → 160 h` era uma subida (`0,2025 → 0,2090`) e foi a primeira das quatro
subidas consecutivas que `RES-T-117` secao 7.1 reportou. Com o degrau intermediario, o trecho vira
**desce e sobe** (`0,2025 → 0,1950 → 0,2090`). Reporto antes de interpretar: a amplitude da
oscilacao (`0,0075` e `0,0140`) esta dentro da dispersao de conjunto de seeds medida na secao 4.3
(`0,0230` naquele trecho), entao **nao afirmo que o trecho seja nao monotono**. Afirmo que a
escada de razao 2 nao tinha resolucao para ver isso e que a de raiz de 2 tambem nao tem.

## 8. Classificacao (papel, secao 8)

**Estado de execucao: `falhou`. Rigor alcancado: R2.**

`falhou` aqui significa **exatamente** o que o criterio de morte pre-registrado define, e nada
alem disso: as duas condicoes valem, logo *"o minimo nao e resolvivel por este instrumento e a
atribuicao nao e decidivel por esta rota"*. **Nao e `erro`:** os dez niveis de verificacao
passaram, a saida e reproduzivel byte a byte em duas execucoes, e os tres degraus herdados
reproduzem `MED-T-117` ao ultimo algarismo. A execucao foi valida e o resultado dela e negativo.

Faco a distincao porque o papel a exige: `erro` seria execucao invalida e **nao** contaria como
evidencia; `falhou` conta, e o que ela pesa e o que a secao 7.1 mede — que a dispersao de
conjunto de seeds no trecho de `80` a `160 h` e `3,07` vezes maior que a profundidade que se
queria resolver.

**As predicoes, uma a uma:**

| predicao | resultado |
|---|---|
| **P1** — os tres degraus herdados reproduzem exatamente | **confirmada**: `0,4005` / `0,2025` / `0,2090` |
| **P2** — `f19(56,569)` em `0,24`-`0,31`; `f19(113,137)` em `0,195`-`0,220` | **confirmada**: `0,2517` e `0,1950` (a segunda na borda — secao 7.4) |
| **P3** — o minimo fica em `k = 2` | **falseada** quanto ao degrau (foi `k = 3`); a clausula da profundidade sobreviveu por `0,0004` (secao 7.3) |
| **P4** — poder zero em `k = 0`, crescente, abaixo de `400` em `k = 4` | **confirmada**: `0 / 0 / 5 / 30 / 60` |
| **P5** — `\|delta V2-V0\| < 0,0079` nos cinco, e `0` onde o poder e `0` | **confirmada**: max `0,0053`; exatamente `0` em `k = 0` e `k = 1`. Declarada como deducao e nao como predicao arriscada |
| **P6** — as duas condicoes valem e a tarefa falha | **confirmada** |
| **P7** — cota de intervalo inerte nos cinco | **confirmada**: nenhum degrau forcado |

A predicao arriscada desta entrega era **P2 e P3**, como o pre-registro declarou, e o placar
delas e uma confirmada e uma falseada pela metade.

## 9. Limitacoes e o que ficou fora do escopo

1. **uma unica serie, um unico episodio.** `RES-T-114` secao 3.3 e limitacao 1 declaram que o
   dado congelado tem exatamente um episodio de `S19`/`S20`, e a cadeia termina em
   `2026-08-26T14:05:36.457Z`. Nada aqui replica o fenomeno noutro periodo;
2. **duas realizacoes de conjunto de seeds, nao vinte.** A secao 4.3 usa dois conjuntos de 4.000.
   Com `M = 2` conjuntos nao ha distribuicao para estimar: ha uma diferenca. O `0,0230` e uma
   observacao, nao um desvio padrao, e nao deve ser tratado como tal;
3. **so `S19`, so M1.** `S20` entra apenas em C-zero e C-sat, e M2 fica fora por escopo, como em
   T-117;
4. **a variante e uma de tres.** Medi `V2` (descarte de `Q <= 0`). `V1` (descarte de `P25 <= 0`)
   e do revisor e esta publicada; a comparacao entre as minhas linhas e as dele so e possivel para
   `V0`, porque `V2` nunca foi publicada por degrau — declarado no bundle como referencia nao
   resolvida item 1, e continua nao resolvido;
5. **nao ha forma fechada.** A resposta e empirica e tem a resolucao da escada, um fator raiz de
   2. **Nao interpolei** entre degraus e nao chamei `113,137 h` de posicao do minimo da curva;
6. **`refinar` nao foi chamada.** Refinar dentro de `80`-`160 h` teria sido acrescentar ponto
   depois de ver numero. Alem disso, a secao 7.1 mostra que refinar nao ajudaria: a dispersao de
   conjunto de seeds ali e maior que a estrutura que se quer separar.

## 10. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? `sim`.**

**A estrutura abstrata**, em uma frase: *quando um contraste entre duas convencoes so pode
divergir num subconjunto de casos, a fracao desse subconjunto e o poder do contraste, e um
resultado nulo so significa alguma coisa se o poder for medido antes.* A forma dual e: *quando a
dispersao do instrumento entre realizacoes no ponto de interesse excede o efeito que se quer
resolver, mais resolucao na grade nao compra nada.*

**Frentes candidatas:**

- **qualquer comparacao de duas regras de desempate ou de filtro** dentro desta linhagem — `C2`
  contra `C3`, o desempate por `W` menor contra outro, o corte `5d`. Todas tem a mesma forma: a
  regra nova so difere da velha numa regiao, e essa regiao tem tamanho medivel. **Custo real:
  baixo** — e a mesma contagem de `argmaxHist` que a secao 5 usa, e o instrumento ja a devolve;
- **os gates de decisao do proprio fluxo de pesquisa**, que sao regras de ordenacao sobre filas
  (a fila de despertar, o teto de 12 oportunidades, o criterio do `curador`). Um gate alternativo
  que so muda o resultado quando a fila esta num estado raro tem poder proporcional a frequencia
  daquele estado. **Custo real: medio**, porque exigiria um replay da cadeia com o gate variado;
- **os controles nulos do corpus legado**, que e onde `OP-118` nasceu, em `T-050`. La o nulo tinha
  probabilidade `1` de fechar cada um dos 13 fechamentos, o que e poder zero pela mesma logica.

**Risco de falsa analogia, declarado:** o argumento de poder desta entrega e **aritmetico** — a
ordenacao por `Q` decrescente garante que `Q <= 0` nunca e argmax enquanto houver `Q > 0`. Em
frentes onde a relacao entre as duas regras nao for de inclusao dessa forma, a contagem analoga
nao e o poder, e sim um limite superior dele. Transferir a **conta** sem transferir a **prova de
que a regiao de divergencia e aquela** seria o erro. Transferencia gera hipotese, nao prova.

## 11. Preflight

`npm run research:preflight` rodado ao final da rodada; o resultado esta na linha de encerramento
da rodada e nenhuma falha atribuivel a esta outbox ficou sem conserto.

## 12. O que este resultado NAO afirma

- nao afirma que o mergulho e propriedade da serie `s`;
- nao afirma que o mergulho e propriedade de `ordenar`;
- nao afirma que o minimo esta em `113,137 h`, nem em `80 h`;
- nao afirma que o trecho de `80` a `160 h` seja nao monotono;
- nao afirma nada sobre a assintota de `f19`, que e medicao de `RC-T-117` e nao minha;
- nao afirma que `0,2507` seja piso ou saturacao — `OP-500` mede que nao e;
- nao afirma que `RES-T-115` secao 7.2 precise ou nao de conserto: a atribuicao que decidiria
  isso nao foi decidida;
- nao promove claim, nao integra entrega e nao confirma as proprias propostas.

Procurei no proprio texto a linguagem que esconde ausencia de prova (`trivial`, `obvio`,
`claramente`, `consequencia direta`, `basta ver`, `evidentemente`): **zero ocorrencias em uso**.
A busca literal devolve seis linhas, uma por termo, e as seis sao **esta lista** — digo isso
porque "zero ocorrencias" sem a ressalva seria uma afirmacao que a propria busca contradiz.

## 13. Errata pos-revisao — alcance do guarda de intervalo

Esta errata, acrescentada em 2026-08-29 depois do parecer `RC-T-121`, substitui somente a
leitura causal da secao 4.2 e a contagem da secao 8; nao altera numeros nem o veredito.

O rival com menor `P25` nao perturbado e `W = 7`, com `P25 = 18,7 h`. Para toda amplitude
`A >= 18,7 h`, o denominador `P25 - A` desse rival nao e positivo, seu `qMax` vale `+Inf` e
`guardiaForcado` nao pode devolver `forcado: true`. Como os cinco degraus estao entre `40` e
`160 h`, a tabela da secao 4.2 confirma que a escada esta fora do regime em que esse guarda
tem poder de discriminacao; ela nao demonstra evidencia amostral.

A evidencia amostral usada nesta entrega vem da dispersao entre blocos e do controle C-seed.
Portanto, leia-se **nove niveis com modo de falha mais uma confirmacao de regime**, e nao dez
niveis de verificacao independentes. A frase original com o conectivo `logo` e as duas
ocorrencias de "dez niveis" ficam historicamente preservadas acima e sao substituidas por
esta errata.
