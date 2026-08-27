---
id: bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d
---

# Instrucoes

Proposta 2 do executor de T-116 (`research/tarefas/T-116/outbox/propostas.md`, linhas 42 a 49),
confirmada por `agente-2` em 2026-08-27 dentro de `RC-T-116`. Montagem (etapa 0 do papel
`agente-cientifico`) por `agente-1` em 2026-08-27.

ESTA TAREFA E UM REPLAY DE UM REPLAY, E ISSO E TODO O SEU CUSTO. `RES-T-116` mediu `C1` contra a
selecao de `C3` nas 25 grades pre-registradas de T-114, com o piso de `C1` FIXO em `10`, e
publicou grade a grade a `mediana_t n(W,t)`, o veredito de `C1`, `A(W)` cheia e arredondada, o
argmax, o segundo, o corte, a forma do conjunto admissivel e o `theta` de N1. O piso `10` nunca
foi variado. O que muda aqui em relacao a T-116 e **uma coisa e so uma**: o piso deixa de ser a
constante `PISO_C1 = 10` e passa a ser um **eixo**, varrido nos inteiros de `5` a `30`.

Nada mais muda. Mesmas 25 grades, mesma cadeia congelada, mesmo instrumento, mesma definicao de
`A`, mesmo desempate, mesmos casos de borda.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede.
**Nao leia a cadeia de eventos viva**: ela esta congelada em
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas, e ela e a UNICA entrada autorizada do replay. Se faltar fonte, devolva com
ponto-alvo (papel, secao 9) — a falta e falha desta montagem, nao sua.

### 2. O DEFEITO CENTRAL DESTE ENUNCIADO — leia ANTES de pre-registrar qualquer coisa

**O criterio de morte de `tarefa.md` ja e sabidamente falso, e o numero que o falsifica esta
neste bundle.**

O criterio, integral do front matter de `tarefa.md`, e:

> *"se a contagem ficar entre 13 e 15 em toda a faixa de piso de 5 a 30, entao o valor `10` nao
> e um ponto especial e a fragilidade que a secao 7.3 registra nao tem consequencia, e a tarefa
> **falha** por medir uma sensibilidade que nao existe."*

Ele foi escrito pelo executor de T-116 dentro da proposta 2, **antes** de `RC-T-116` existir. O
achado 1 de `RC-T-116` — `maior`, ABERTO, congelado neste bundle — mede, sobre a mesma cadeia
congelada e o mesmo `medirGrade`, tres pontos da curva que esta tarefa deve varrer:

| piso | grades positivas | quais |
|--:|--:|---|
| 9 | **9** | S6, S7, S8, S9, S10, S12, S13, S14, S16 |
| **10** | **14** | G3, S6..S17, S22 |
| 11 | 15 | G1, G3, S6..S17, S22 |

`9` esta **fora** da faixa `[13, 15]`, e o piso `9` esta **dentro** da faixa varrida `5..30`.
Logo o antecedente do criterio de morte e falso, e o criterio **nao pode disparar**. Isso e
sabido AGORA, na montagem, e nao e resultado desta tarefa.

**O que voce faz com isso, e nao e escolha sua:**

- **nao reescreva o criterio de morte.** Ele e o que `tarefa.md` diz, foi confirmado por
  `agente-2`, e alterar criterio depois de aceitar e proibido (papel, secao 10). Ele vai
  avaliado literal, e o veredito vai declarado: **nao dispara**;
- **declare, ANTES do primeiro numero seu, que o nao-disparo era sabido na montagem, por
  `RC-T-116` achado 1, e portanto NAO e evidencia de nada.** Uma tarefa que nao pode falhar pelo
  proprio criterio nao produz, ao nao falhar, informacao alguma. Apresentar o nao-disparo como
  resultado seria a forma mais barata de fabricar um `passou` neste bundle, e a secao de
  classificacao tem de dizer isso ao lado do carimbo;
- **os tres pontos `(9, 9)`, `(10, 14)` e `(11, 15)` sao GROUND TRUTH, nao achado.** Estao
  publicados em `RC-T-116` achado 1, com as grades nomeadas uma a uma. O seu programa tem de
  reproduzir os tres, com os mesmos conjuntos de grades, e imprimir a comparacao. Falhou
  qualquer um dos tres, **nenhum resultado do seu programa vale** (papel, secao 3);
- **registre a oportunidade** sobre o defeito de formulacao — criterio de morte escrito contra
  um numero que uma revisao posterior ja mediu como falso, e confirmado sem que a confirmacao
  conferisse a propria revisao que o criou. Voce **PROPOE**, em `outbox/propostas.md` (papel,
  secao 9.5), com `papel_alvo: planejador`. A montagem nao pode criar oportunidade; quem cria e
  o revisor. Isto e defeito do enunciado, nao da sua medicao, e nao e desvio de escopo.

**O que sobra de real para medir, e e bastante:** dos 26 pisos inteiros de `5` a `30`, tres
estao publicados e **23 nao estao**. A curva inteira, a sua forma, onde ela salta, quanto ela se
move, e se `10` ocupa nela alguma posicao distinguivel — nada disso existe em lugar nenhum.
O objetivo de `tarefa.md` pede *"publicar a curva"*, e a curva e o produto desta tarefa.

### 3. A GRANDEZA VARRIDA, DECLARADA AQUI E FECHADA

Para cada piso inteiro `p` em `5, 6, ..., 30` (**26 valores**, extremos inclusos):

1. **`C1_p` admite `W`** sse `mediana_t n(W,t) >= p`, com a mediana tomada sobre **todos** os
   instantes da grade, inclusive os de `n = 0`. E a definicao de `RES-T-106` secao 1.4 com `10`
   trocado por `p`, e **nada mais** muda: nao se troca o estimador, nao se troca o denominador,
   nao se troca o sentido da desigualdade;
2. **`contagem(p)`** = numero de grades, entre as 25, em que o **argmax de `A`** e um `W` que
   `C1_p` reprova, sob a leitura **(a) `C1` puro**, que e a leitura GOVERNANTE de `RES-T-116`
   pre-registro 1.6 e a que produz o `14` da secao 3.1. `contagem(10)` tem de dar `14`;
3. **`A`, o argmax e o desempate nao mudam com `p`.** `A(W) = max_t s / min_t s` sobre as
   celulas com `s` nao nulo e estritamente positivo; ordenacao decrescente em `A` em precisao
   cheia (GOVERNANTE, `RES-T-116` pre-registro 1.5); **empate resolve pelo `W` MENOR**
   (`RES-T-106` secao 1.4); `W` com `m = 0` fica fora da ordenacao e nao pode ser argmax
   (`RES-T-116` pre-registro 1.6). Reporte tambem o argmax pela `A` arredondada a uma casa, que
   e a forma publicada — `RES-T-116` secao 7.4 mede divergencia em `0 de 25` no piso `10`, e a
   divergencia nao depende de `p`, entao ela ou continua zero ou e anomalia;
4. **`W = 0,5d` fica marcado com `*` em toda tabela em que aparecer** (`RC-T-106` achado 3);
5. **reporte tambem, em cada piso, o segundo colocado e a leitura (b)** — `C1_p` mais a guarda
   `m >= 3` de `RES-T-106` secao 1.4. No piso `10` as duas leituras coincidem grade a grade e o
   segundo e inadmissivel em `4 de 25` (`RES-T-116` secao 3.1). Se elas divergirem em algum
   piso, a divergencia vai dita e nao escolhida. A leitura **(a) GOVERNA**, porque e a que o
   criterio de morte enuncia.

### 4. AS TRES LEITURAS DA CONTAGEM, E QUAL GOVERNA — pre-registrado pela montagem

Isto e o ponto onde a varredura pode se perder, e por isso a montagem o fecha em vez de deixar
para o executor decidir depois de ver a curva.

- **degeneracao aparece quando o piso sobe.** Uma grade e **degenerada** em `p` quando `C1_p`
  nao admite **nenhum** dos sete `W`. No piso `10` isso ocorre em **0 de 25** (`RES-T-116` secao
  3, linha *"Grades degeneradas: 0"*). Em pisos altos ela pode ocorrer, e o pre-registro 1.6 de
  `RES-T-116` ja decidiu o que fazer: grade degenerada **nao conta** como evidencia de que `C1`
  exerce selecao, porque ali `C1` nao deixou nada para `C3` selecionar;
- **por isso a contagem tem de sair em TRES numeros por piso, e nao em um:**
  **(i)** `contagem_literal(p)` sobre as 25 grades; **(ii)** `degeneradas(p)`;
  **(iii)** `contagem_nao_degenerada(p)` = grades positivas entre as `25 - degeneradas(p)`
  nao-degeneradas. **A nao-degenerada GOVERNA**, pela mesma regra de `RES-T-116` pre-registro
  1.6, e pela regra conservadora do papel secao 0.2;
- **publique o DENOMINADOR em toda linha da curva.** `14 de 25` e `14 de 19` sao afirmacoes
  diferentes, e uma curva que so mostra o numerador esconde exatamente a mudanca que o piso
  provoca. Nunca escreva a contagem como valor absoluto com o simbolo `%` (papel, secao 6);
- **saturacao e a borda oposta e tambem se move.** Grade **saturada** = `C1_p` admite os sete
  `W`. No piso `10` sao **5** (`G1`, `S18`, `S19`, `S20`, `S21`). Reporte `saturadas(p)` na
  mesma tabela: e a metade da curva que diz quando o filtro para de filtrar.

### 5. N0 — O CONTROLE ESTRUTURAL, E ELE E DEDUTIVO: verifique, nunca apresente como achado

`A`, o argmax, o segundo e `mediana_t n(W,t)` **nao dependem de `p`**. So a admissibilidade
depende. Disso seguem propriedades que a montagem declara AGORA para que nenhuma delas seja
publicada como descoberta:

- **a curva literal e nao-decrescente em `p`.** O argmax da grade e fixo; ele e reprovado em `p`
  sse `mediana_t n(argmax) < p`; e `p` so cresce. Logo `contagem_literal` e a **funcao de
  distribuicao empirica acumulada** dos 25 valores `mediana_t n(argmax_da_grade)`, e a curva
  inteira e determinada por esses **25 numeros**;
- **portanto publique os 25 numeros.** A tabela `grade -> argmax -> mediana_t n(argmax)`, as 25
  linhas, E a curva em forma fechada, e e o artefato mais reutilizavel desta tarefa. `RC-T-116`
  achado 1 mede que cinco delas valem exatamente `9` (`G3`, `S11`, `S15`, `S17`, `S22`) e
  `RES-T-116` secao 7.3 mede duas celulas `(grade, W)` exatamente em `10` — mas as 25 nunca
  foram publicadas;
- **degeneracao tambem e determinada por 25 numeros**, os `mediana_t n(10d)` de cada grade, pela
  monotonia de `mediana_t n` em `W` que `RES-T-116` secao 4 verificou em `25 de 25`. Essa
  monotonia e propriedade de `mediana_t n` e nao do piso, entao ela continua valendo — **mas
  verifique-a de novo no seu percurso e nao a suponha**, porque e ela que sustenta a forma do
  conjunto admissivel e portanto a leitura de `corte`;
- **a contagem NAO-DEGENERADA nao e monotona**, e essa e a razao de ela existir: quando uma
  grade positiva vira degenerada, ela sai do numerador **e** do denominador. Se a sua curva
  nao-degenerada subir e depois cair, isso e **consequencia da definicao**, nao fenomeno. Diga
  isso onde a curva for lida;
- **se qualquer uma destas propriedades falhar na sua medicao, isso e anomalia do papel secao 7
  e vale mais que o resto da tarefa** — e o teste que distingue bug de fenomeno e refazer a
  contagem por percurso independente sobre a mesma tabela de 25 medianas.

### 6. N1 — O MODELO NULO, E O PODER TEM DE SER MEDIDO POR PISO (papel secao 4; `OP-118`)

`OP-118` mede o defeito de nulo que entra como controle sem que ninguem meca o poder dele contra
os candidatos que deveria testar. Aqui o nulo ja existe e o custo de varre-lo e quase zero:

- **permutacao, identica a `RES-T-116` pre-registro 1.8:** dentro de cada instante `t`, os sete
  valores `s(W,t)` sao embaralhados ENTRE os `W`. **`n` — e portanto `C1` — permanece REAL, nao
  permutado**: e a estrutura de `C1` que esta sob teste. Recompute `A` e o argmax permutados;
- **a permutacao tambem nao depende de `p`.** Um unico passe de `25 grades x SEEDS` permutacoes
  da, por seed, um argmax permutado; a admissibilidade dele em cada um dos 26 pisos e so uma
  comparacao. Nao rode a permutacao 26 vezes;
- **`theta(grade, p)`** = fracao de seeds em que o argmax permutado cai num `W` que `C1_p`
  reprova. **`SEEDS = 200`**, que e o valor de `RES-T-116` pre-registro 1.8, e nao menos:
  `theta(grade, 10)` tem de reproduzir a coluna `theta` da secao 3 de `RES-T-116` grade a grade
  (`G1 0,000`, `G2 0,270`, `G3 0,500`, ..., `S22 0,140`), e essa reproducao e parte do ground
  truth. O piso de 20 seeds do papel resolve no maximo `p95`; 200 e o que ja foi usado e o que
  torna a comparacao possivel;
- **publique `f_obs(p)`, a media de `theta(p)` e `delta(p) = f_obs(p) - media de theta(p)` nos
  26 pisos**, com `sigma`, min e max sobre as 25 grades. No piso `10`, `f_obs = 0,5600` e
  `delta = +0,2952` (`RES-T-116` secao 5) — reproduza os dois;
- **`theta = 0,000` em pisos baixos pode ser por construcao e nao por medicao.** `RES-T-116`
  secao 5.1 registra isso para as cinco grades saturadas no piso `10`: onde `C1_p` admite os
  sete `W`, nenhum argmax permutado pode ser reprovado, e `theta` e zero por vacuidade. Conte,
  em cada piso, quantas grades tem `theta` zero por saturacao, e separe-as das que tem zero por
  medicao;
- **carregue o recuo de `RC-T-116` achado 2, que e vinculante e ja esta medido:** `delta`
  discrimina contra o nulo de rotulo permutado, **nao** contra a explicacao rival da secao 7.1
  de `RES-T-116` — em 11 das 14 grades positivas o `A` do argmax e uma divisao pelo minimo
  `0,1 h`, que e o piso de resolucao de `horas()`, e a ocupacao baixa da janela produz **os dois
  lados** da coincidencia (`mediana_t n` baixa, logo `C1` reprova; e `s` no piso de resolucao,
  logo `A` explode). Um `delta > 0` e **predito** por essa explicacao e nao a exclui. Se a sua
  curva de `delta(p)` for sempre positiva, isso NAO decide entre as duas leituras, e a entrega
  tem de dizer isso onde a curva for lida. `T-118` e a tarefa que decide entre elas, e nao e
  esta;
- **os controles de dependencia do papel secao 4** (shuffle, jitter `sigma = 0,1`, sensibilidade
  a binning) **nao se aplicam**: nao ha medicao de dependencia aqui — nem correlacao, nem
  informacao mutua, nem `R2`, nem qui-quadrado. Diga isso na entrega em vez de omitir.

### 7. GROUND TRUTH OBRIGATORIO E NO OUTPUT (papel, secao 3)

O seu programa **comeca** verificando, e a verificacao aparece no **output**, nao num teste
separado. Sao quatro blocos, e todos saem da cadeia congelada e de mais nada:

1. **as 82 celulas da grade primaria** (`12:00Z` de 20 a 24/ago), exatamente como a secao 0 de
   `bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt` as imprime: 68 celulas de
   T-114 (estados, `n` por instante, cobertura mediana, `A`, `Q`, `m`) mais as 14 de `C1`
   (`mediana_t n` = `0 / 6 / 18 / 28 / 44 / 56 / 77` e o veredito
   `ABAIXO / ABAIXO / ok / ok / ok / ok / ok`). Publicado tambem em `RES-T-106` secoes 3 e 4;
2. **a conferencia das 25 grades contra o conjunto DEFINIDOR**: 21 instantes definidores
   testados, **colisoes: NENHUMA** (`medicao.txt` secao 1; `RES-T-114` secao 2.2). O conjunto
   definidor e a uniao dos oito pontos de `RES-T-047` secao 4 com as grades primaria e
   secundaria de `RES-T-106` secoes 1.3.2 e 1.3.3, e esta em codigo na constante `DEFINIDOR`;
3. **a tabela das 25 grades no piso `10`**, casa a casa contra a secao 3 de `RES-T-116`: argmax,
   segundo, corte, admissiveis, forma, veredito (a), veredito (b) e `theta`. E o cross-check de
   que o seu instrumento e o mesmo instrumento;
4. **os tres pontos de `RC-T-116` achado 1** — `contagem(9) = 9`, `contagem(10) = 14`,
   `contagem(11) = 15` —, com os conjuntos de grades nomeados e comparados um a um contra a
   tabela do achado.

**Falhou qualquer verificacao, nenhum resultado daquele programa vale.** Corrija antes de
interpretar.

### 8. O INSTRUMENTO — ele ja existe, e a mudanca e de uma linha

`bundle/arquivos/research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js`, `sha256`
`4999e06ef514183e241bd6c71834b4b9e9147d5b14a32443ffa77b3441a3d592`, 27.173 B. `RC-T-116`
re-rodou esse programa e obteve `medicao.txt` **identico byte a byte** (`diff` vazio, `sha256`
`94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524`), e refez o cross-check de
`A` contra T-114 com percurso proprio: **175 pares `(grade, W)` casados, 0 divergentes**.

- ele carrega tudo: `horas`, `mediana`, `GRADE_W`, `vazaoAsOf` (bloco verbatim de `replay.js` de
  T-106), `quantil7`, `calcularQ`, `calcularA`, `ordenarPor`, `mulberry32`, `embaralhar`,
  `medirGrade`, `n1`, `verificarGroundTruth`, e as constantes `G1`, `G2`, `G3`, `GRADES` e
  `DEFINIDOR` que **SAO** as 25 grades pre-registradas e o conjunto definidor;
- `PISO_C1 = 10` e constante de modulo, usada em `medirGrade` na linha
  `c1: medN !== null && medN >= PISO_C1` e na secao 6.c do `main()`. **Parametrizar essa
  constante e a mudanca minima e suficiente**;
- `CADEIA` resolve `path.resolve(__dirname, "..", "..", "bundle")` mais o caminho da cadeia. Se
  o seu programa viver em `research/tarefas/T-119/outbox/codigo/`, isso aponta para
  `research/tarefas/T-119/bundle/`, que e onde a cadeia esta congelada — o caminho funciona sem
  edicao. **Confira o `sha256` da cadeia antes de qualquer conta e aborte se divergir**; o
  proprio `carregarCadeiaCongelada()` ja faz isso;
- **eficiencia nao e licenca para mudar o objeto.** `medirGrade` recomputa `vazaoAsOf` por
  grade; como nada dentro dele depende de `p`, o percurso correto e medir as 25 grades **uma
  vez** e varrer os 26 pisos sobre o resultado. Se voce em vez disso rodar `medirGrade` 26
  vezes, os numeros tem de ser **identicos**; se nao forem, ha estado compartilhado e isso e
  anomalia. Reporte qual dos dois percursos usou;
- se voce reimplementar, reimplemente — o ground truth da secao 7 e que decide se a sua
  implementacao vale.

### 9. EDICAO AUTORIZADA

NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao troca o piso de `C1` em lugar nenhum,
nao edita `research/ferramentas/retrospectiva.js` (nem comentario), nao toca
`research/governanca/`, nao altera oportunidade nem parecer preexistente. Escolher um piso
novo, remover `C1`, fundir `C1` com `C2` ou mexer em `janelaRecenteDias` e **implementacao**, de
outra tarefa e de outro papel. O enunciado desta tarefa diz que a curva e o que **AUTORIZA
DISCUTIR** se `10` deve mudar — nao o que decide.

### 10. EXECUCAO — o que nao rodar

- **nao rode `research/ferramentas/retrospectiva.js`**, com ou sem `--json`: ele grava
  `research/projecoes/retrospectiva-<data>.md` no fim de `main()`, e uma projecao nova seria
  efeito colateral fora da outbox. Alem disso `OP-394` mede que o congelamento nao fecha os
  `require` relativos dele, e os cinco nao estao neste bundle. Ele entra como **LEITURA**, e por
  uma razao propria desta tarefa: e o codigo vivo que herdaria a decisao sobre o piso, e o
  `LIMIARES` dele ja carrega um piso de amostra proprio — `passagensRecentesMin: 5`, com o
  comentario *"Piso de amostra: media sobre menos de 5 fechamentos nao e taxa, e ruido de uma
  tarefa so"* — que e um valor **independente** e coincide com o extremo inferior da faixa
  varrida. O comentario de `janelaRecenteDias` no mesmo bloco narra a origem do piso de `10` e a
  falha de T-106 por falta de dado. Cite secao e linha se usar;
- **nao execute o `medir-c1-selecao.js` congelado apontando para fora do bundle**, e nao altere
  o arquivo congelado: ele e copia congelada. Escreva o SEU programa em `outbox/codigo/`.

### 11. SAIDA

`outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js` e
`outbox/tabelas/*.txt`, `*.csv`, `*.json` (opcionais e autorizadas). O caminho valido da
entrega e `research/tarefas/T-119/outbox/`, e **NAO** `bundle/outbox/`, que contem apenas o
`MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam caminhos
diferentes, e o executor de T-072 caiu nisso.

**A curva pede uma tabela e um arquivo tabular.** Grave os 26 pisos em
`outbox/tabelas/*.csv` ou `*.tsv` alem da tabela em prosa: a curva e o produto, e o proximo que
a usar nao deve ter de re-extrair numeros de markdown.

### 12. FONTES MUTAVEIS, DECLARADAS (`OP-336`)

Cada uma esta congelada por `sha256` neste bundle, com `origem_estado` declarado na linha de
`## Arquivos`. **CITE SECAO E VALOR em todo numero que vier delas.**

| fonte | tarefa produtora | estado na montagem | parecer aberto contra ela |
|---|---|---|---|
| `RES-T-116`, `medir-c1-selecao.js`, `medicao.txt`, `PROP-T-116` | T-116 | `em_conformidade` (MUTAVEL) | `RC-T-116`, `maior`, aberta |
| `RES-T-106` | T-106 | `bloqueada` (MUTAVEL) | `RC-T-106`, **bloqueante**, aberta |
| `RES-T-072` | T-072 | `bloqueada` (MUTAVEL) | `RC-T-072`, **bloqueante**, aberta |
| `RES-T-114`, `cadeia_congelada.csv` | T-114 | `concluida` (imutavel) | `RC-T-114`, `maior`, aberta |
| `RES-T-047` | T-047 | `concluida` (imutavel) | — |

**Nao ha parecer bloqueante aberto contra T-119.** Os dois bloqueantes (`RC-T-106`, `RC-T-072`)
sao contra ancestrais. O que isso custa, e a secao 1 da entrega tem de dizer ANTES de qualquer
numero:

- **`C1` e o piso `10` sao definidos em `RES-T-106` secao 1.4, entrega sob parecer BLOQUEANTE
  aberto.** Se `RC-T-106` derrubar `RES-T-106`, o objeto que T-119 varre muda de definicao e
  esta curva cai junto;
- **`RES-T-072` e de onde o `10` veio**, e esta sob parecer BLOQUEANTE aberto. `RES-T-106`
  secao 1.4 diz por que adotou o valor: *"Adoto de proposito o mesmo piso do criterio de morte,
  para que admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo piso
  conveniente"*. Isto e conveniencia declarada de outra tarefa, nao constante medida — e
  `RC-T-106` achado 5 ja mede que esse duplo uso e defeito. **Essa e a razao de a varredura
  existir**, e e limitacao herdada, nao achado seu;
- **`RC-T-116` esta ABERTA contra a entrega-mae**, e o achado 1 dela **corrige** um numero de
  `RES-T-116` secao 7.3. Onde o parecer e a entrega divergirem, **use o parecer** — e a mesma
  regra que a montagem de T-116 aplicou a `RC-T-114` achado 1.

### 13. O QUE JA E SABIDO, E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO

- **o nao-disparo do criterio de morte** (secao 2 acima);
- **os tres pontos `(9,9)`, `(10,14)`, `(11,15)`** e as cinco grades com `mediana_t n` do argmax
  igual a `9` — `G3`, `S11`, `S15`, `S17`, `S22` — e as duas celulas `(grade, W)` exatamente em
  `10` — `G1` em `W = 0,5d` e `S6` em `W = 1d`. Tudo em `RC-T-116` achado 1 e `RES-T-116`
  secao 7.3;
- **`S15` e a testemunha do `passou` de T-116 e esta entre as cinco que somem no piso `9`**
  (`RC-T-116` achado 1, item 1). Se a sua curva mostrar isso, e reproducao;
- **`A` esta declaradamente quebrada como regua, e voce a usa assim mesmo.** `RES-T-106` secao
  7.2 registra a instabilidade contra o proprio autor; `RC-T-106` achado 3 mede `A(0,5d)`
  publicado sem a marca da guarda; `RES-T-116` secao 7.1 mede que em 11 das 14 positivas o `A`
  do argmax e uma divisao por `0,1 h`. Voce varre o piso de `C1` **sobre** `A` porque e `A` que
  `C3` maximiza no criterio publicado, nao porque `A` seja boa. Limitacao declarada desde a
  montagem, a carregar e nao a descobrir;
- **as 25 grades nao sao 25 medicoes independentes.** `S1..S22` sao janelas deslizantes de `G3`
  com 4 dos 5 instantes em comum com as vizinhas, e `G3` as contem todas (`RC-T-107` achado 1).
  Reporte, **em cada piso**, janelas DISTINTAS e **EPISODIOS** distintos. No piso `10` sao
  14 janelas e **2** episodios (`RES-T-116` secao 3.3). A contagem de episodios pode mudar com
  `p` — se um bloco contiguo se partir, isso e informacao, e e barato de reportar;
- **o regime da janela e um transiente de retomada de parada, nao uma inundacao da fila.**
  `RES-T-114` secao 7.5 chamou de *"uma inundacao da fila"* e `RC-T-114` achado 1 corrigiu sobre
  a mesma cadeia: maior lacuna de `64,04 h`, `3,03x` a segunda maior (`21,15 h`), `2026-08-23`
  com ZERO eventos, chegadas de tarefa nova **5** em 24/ago e **5** em 25/ago contra 27 em
  12/ago — backlog **drenando**, nao trabalho **chegando**. **Use a caracterizacao do parecer.**
  O mecanismo dele e sobre `n` e sobre a saturacao das janelas, isto e, sobre exatamente a
  grandeza cujo piso voce varre: quanto mais alto o piso, mais a contagem depende de janelas
  cheias, e a plenitude aqui e artefato do transiente. Isso e limitacao, e vem antes da curva;
- **o gargalo troca dentro de 6 das 25 grades**, 5 delas entre as 14 positivas do piso `10` —
  `G3`, `S8`, `S9`, `S10`, `S11`, todas `criada` para `contexto_pendente` (`RC-T-116` achado 4).
  Ali `A` do argmax e distancia entre dois estados, nao faixa dinamica de uma janela. Isso nao
  muda com `p`, mas o conjunto positivo muda, entao **reporte quantas das positivas de cada piso
  tem gargalo misto**;
- **na grade primaria `C1` nao muda a selecao**, no piso `10`: admissivel `{2,3,5,7,10}`, argmax
  `3d`, segundo `2d`, os dois admissiveis (`RES-T-106` secoes 3 e 4). Essa grade e do conjunto
  DEFINIDOR, **nao conta entre as 25**, e e ponto de partida, nao resultado.

### 14. NUNCA

Escrever em `fontes-legadas/`, `legacy/` ou `obsidian/` (a raiz legada; neste repositorio ela
existe como `fontes-legadas/`); promover claim; integrar a propria entrega; confirmar as
proprias propostas; criar tarefa ou oportunidade direto — voce **PROPOE**, em
`outbox/propostas.md` (papel, secao 9.5), e quem cria e o revisor.

### 15. PORTAO DE PRECEDENCIA (papel, secao 0.2) — o que a montagem olhou e o que achou

Busca por **constante e termo tecnico exato**, nao por tema, sobre
`fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/STATE.md` e
`fontes-legadas/brain/.research/RETRACTIONS.md`, os tres congelados neste bundle.

- com `grep -rniF`, zero ocorrencias em todos: `piso de C1`, `PISO_C1`, `medianaN`, `mediana_t`,
  `n(W,t)`, `A(W)`, `media_recente_horas`, `vazao.gargalo`, `varredura de piso`,
  `threshold sweep`;
- com `grep -rniE`, zero em: `piso`, `sweep`, `janela`, `filtro`, `fila`, `gargalo`, `P75`,
  `quantil`, `retrospectiv`, `C_1`;
- com `grep -rniE`, ocorrencias que **existem e foram lidas uma a uma, e nenhuma e deste
  objeto**: `floor` (4) e `criterio` (1) caem em `R-01` e `R-02` (a funcao de arredondamento
  `floor()`, no vies de selecao de `delta`) e em `C-112`; `limiar` (1) e o limiar `n*3 = 11` de
  `C-099`, hierarquia algebrica de grafos; `varredur` (3) e varredura empirica de primos
  (`C-085`, `C-109`, `C-112`); `selecao` (2) e vies de selecao em `R-01`; `C1` (1) casa dentro
  da formula de `C-091`, fatoracao bipartida do binomial central.

**Tema nao aparece: registrado que a montagem olhou.** O registro legado e de teoria dos
numeros; `C1`, `C2`, `C3`, `A`, `Q` e `W` sao objetos da plataforma de pesquisa, criados em
`research/` a partir de T-072. Ausencia de precedente **nao** prova originalidade (papel, secao
0.2) — e esta tarefa nao afirma originalidade nenhuma: varre um parametro de um criterio
publicado com um instrumento publicado.

**Limite declarado desta varredura:** ela cobre as grafias ASCII e em crase dos termos.
`OP-074`, `OP-093` e `OP-147` medem que varredura por lista de grafias ja produziu negativo
artefatual quando a lista nao incluia uma forma — LaTeX num caso, e 2 de 5 ocorrencias dentro do
proprio arquivo alvo no outro. Aqui os simbolos do objeto (`C1`, `A(W)`, `W`, `mediana_t n`) nao
aparecem em ambiente matematico no corpus de origem, mas registro o limite em vez de declarar a
varredura exaustiva.

**No lado `research/`, T-119 nao e duplicata.** `T-116` mediu `C1` contra a selecao com o piso
FIXO em `10`; `T-117` mede a amplitude em que a inadmissibilidade do argmax de `S19` atravessa
`0,50`, sobre `Q` e `C2`; `T-118` mede se as 14 positivas sobrevivem quando a estatistica
maximizada e `Q` em vez de `A`, com o piso fixo. **Nenhuma varre o piso.** Os tres pontos que
`RC-T-116` achado 1 publica sao precedente parcial e estao declarados como ground truth na secao
2 acima — que e a leitura conservadora exigida pelo papel secao 0.2 em divergencia: nao promover
a achado novo o que ja existe.

### 16. SE O CRITERIO DE MORTE DISPARAR

Ele nao pode disparar (secao 2). Se ainda assim a sua medicao o fizer disparar — isto e, se
`contagem(p)` ficar em `[13, 15]` para todos os 26 pisos —, entao voce **nao** reproduziu
`contagem(9) = 9` do ground truth, e isso e **falha de verificacao**, nao criterio de morte:
nenhum resultado do programa vale, e o caminho e a secao 7, nao a transicao terminal. Registre
como anomalia (papel, secao 7) e devolva com ponto-alvo (papel, secao 9) se nao conseguir
fechar. A transicao terminal com `--por-criterio-de-morte` e do `revisor-critico`, nunca sua.

### 17. LEASE

A claim lease nasce com 5 min e a transicao para `executando` a renova por 4 h no mesmo token.
`OP-446` mede que ela expirava no meio de tarefa longa e que a expiracao so aparecia na
transicao. Renove antes de escrever a entrega se a execucao passar da janela; a expiracao nao
invalida a medicao (que e determinista sobre a cadeia congelada), mas invalida a transicao.

SENTINELA-T-119-INSTRUCOES-COMPLETAS

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
