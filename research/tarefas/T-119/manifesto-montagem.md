---
id: montagem:T-119:b187dab6-378a-4685-b6bf-33e2aae38698
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-27
atualizado_em: 2026-08-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-119
papel: agente-cientifico
tarefa_sha256: f8366fe48a3a9643c032cdfbbbb7c9dc88f3dbdeab4d5c74fe821af1781be6fa
tarefa_contrato_sha256: cf1bd8e023d66a5504804abc95629b920054ce5eb91e452fdeb6a69047f6990c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-119

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 4dabc19036e25dd9a1642ea0e80d9a88577c61b8850e1729c4777e4a551b8d33 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 1880b834c16dd5e5a304c9cbaae614aade0cf47beed9b0eed39a833f7873c739 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e453065be7f816f1f63116059e76e1647b14c6aa81d86a4d69e77bd94c7d5309 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | f5085811192b5bda4d2e40514c531c13740c44cb913ebb417f9e08527f4205ce | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 61e461af0d8269320e974579fa79b14c6ea0f4f4fd70541bf321f98abf5d111e | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | ca9aac3ac3e2ec06afa5bf17e96f9ca579c27dcbdc3ea029a7579d41ef6a6c52 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | 1c4640832a488206936677416ae0c1f382d6094d5a50e5d7b36576cbeb314864 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | b558037fe0f217a127ddd88168cafdfe7465f99c4d35347f34429936028d5aac | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DO REPLAY. 1.296 linhas, 57.505 B, 114 tarefas; primeira linha `T-001,2026-08-11T20:57:50.063Z,`, ultima `T-114,2026-08-26T14:05:36.457Z,montando_contexto`. Confira o `sha256` antes de medir e aborte se divergir |  |
| T-116.outbox.instrumento | research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js | 4999e06ef514183e241bd6c71834b4b9e9147d5b14a32443ffa77b3441a3d592 | O INSTRUMENTO, 27.173 B, e o objeto a parametrizar. `PISO_C1 = 10` e constante de modulo usada em `medirGrade` (`c1: medN !== null && medN >= PISO_C1`) e na secao 6.c do `main()`: troca-la por um eixo de 5 a 30 e a mudanca minima e suficiente. Carrega `horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `calcularA`, `ordenarPor`, `mulberry32`, `embaralhar`, `medirGrade`, `n1`, `verificarGroundTruth`, e as constantes `G1`, `G2`, `G3`, `GRADES`, `DEFINIDOR` que SAO as 25 grades e o conjunto definidor. `RC-T-116` re-rodou e obteve saida identica byte a byte. MUTAVEL | em_conformidade |
| T-116.outbox.medicao | research/tarefas/T-116/outbox/tabelas/medicao.txt | 94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524 | saida bruta de T-116, 50.921 B, e a TABELA DE PARTIDA DA VARREDURA: secao 0 o ground truth de 82 celulas obtido contra publicado; secao 1 a conferencia contra o conjunto definidor (21 instantes, colisoes NENHUMA); secao 2 UMA TABELA POR GRADE com instantes, gargalo por instante, `n` por instante, **`mediana n`**, veredito de `C1`, `s`, `m`, guarda, `A` cheia, `A` arredondada e descartadas; secao 3 a sintese das 25; secao 4 o N0; secao 5 o veredito e o `delta`. As medianas por `(grade, W)` que a varredura re-julga estao todas aqui. MUTAVEL | em_conformidade |
| RES-T-116 | research/tarefas/T-116/outbox/resultado.md | 6b24110ac6f29773b5c38e61f662ab35cc9e11e2480203e55a3aa99d953d8037 | a entrega-mae. Pre-registro 1.4 a definicao operacional de argmax admissivel e do segundo, com o desempate; 1.5 a decisao sobre o arredondamento de `A`; 1.6 os casos de borda, INCLUSIVE a regra de grade degenerada e de grade saturada que a secao 4 das Instrucoes reusa; 1.8 o N1 e os 200 seeds; secao 3 a tabela das 25 grades no piso 10 e a coluna `theta`; 3.1 a contagem de 14 e de 4; 3.2 `S15`, a testemunha; 3.3 janelas contra episodios e a razao `A(argmax)/A(corte)`; secao 4 o N0 e a monotonia 25 de 25; secao 5 o `delta = +0,2952`; 5.1 o `theta` zero por saturacao; 7.1 a divisao por `0,1 h` em 11 das 14; 7.2 `C1` admitindo janela vazia; **7.3 os dois vereditos que dependem de UMA unidade, que e a razao desta tarefa**; 7.4 a divergencia zero entre `A` cheia e arredondada. MUTAVEL | em_conformidade |
| RC-T-116 | research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md | c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9 | parecer `maior` ABERTO contra a entrega-mae, e A FONTE MAIS IMPORTANTE DESTE BUNDLE depois da cadeia. **Achado 1 publica tres pontos da curva que esta tarefa varre** — piso 9 com 9 grades, piso 10 com 14, piso 11 com 15 —, com as grades nomeadas uma a uma, e mede que 5 das 14 positivas tem `mediana_t n` do argmax exatamente 9 (`G3`, `S11`, `S15`, `S17`, `S22`); e por causa dele que o criterio de morte de T-119 e sabidamente incapaz de disparar. Achado 2 limita o que `delta` discrimina. Achado 3 mede que a linha "corte a esquerda" usa `<=` e conta 11 onde estritamente a esquerda sao 9. Achado 4 mede gargalo misto em 6 das 25, 5 delas positivas |  |
| PROP-T-116 | research/tarefas/T-116/outbox/propostas.md | b9c6cd7be882c34173e4b64a12d6938d5375324a784e49f7ab9285f191679037 | o texto integral da proposta 2 que virou T-119, linhas 42 a 49, escrita pelo executor de T-116 e confirmada por `agente-2` em 2026-08-27. Serve a duas conferencias: (a) que o titulo, o objetivo e o criterio de morte de `tarefa.md` sao identicos por igualdade de string ao bloco da proposta, isto e, que nada foi truncado (`OP-138`); (b) que o criterio de morte ja nascia contra um numero que `RC-T-116` achado 1 mediu como falso NO MESMO ATO da confirmacao. MUTAVEL | em_conformidade |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | a FONTE NORMATIVA de `C1`, `C2`, `C3`, do piso 10 e da guarda de 3 instantes (secao 1.4), e de onde sai a frase que declara o piso como conveniencia herdada e nao constante medida; 1.3.1 a 1.3.3 definem a grade de `W` e as duas grades do conjunto definidor; 1.6 define a leitura top-1 movel; **secao 3 publica a mediana de `n` por `W` e o veredito de `C1` na grade primaria — o ground truth de `C1`**; secao 4 a cobertura mediana e `A(W)`; 7.2 registra a instabilidade de `A` contra o proprio autor. MUTAVEL | bloqueada |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | parecer **BLOQUEANTE** e ABERTO contra a fonte normativa de `C1`. **Achado 5 e o insumo conceitual desta tarefa**: mede que em T-106 o piso de 10 servia ao mesmo tempo de admissibilidade por `W` e de criterio de morte universal, e nomeia a inercia com que a constante sobreviveu — que e exatamente o que a varredura existe para instrumentar. Achado 3 obriga a marca da guarda em `W = 0,5d` em toda tabela; a explicacao rival mede que duas das sete janelas sao mais curtas que a granularidade de lote do fluxo, que e a razao estrutural de `n` pequeno e portanto do lado esquerdo da curva |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | a entrega de onde vem o piso de 10 que `RES-T-106` secao 1.4 adota para `C1`, pela frase *"o mesmo piso do criterio de morte"*; secao 5 e a unica fonte de `n` e de `passagens` nos oito pontos; 9.1 data a troca de gargalo em `2026-08-22T16:00Z`, que atravessa G2 e G3 e e o mecanismo do achado 4 de `RC-T-116`; secao 12 item 1 declara a escolha pos-hoc de `janelaRecenteDias`. Entra tambem porque `RC-T-072` esta no bundle e parecer sem o alvo fica nao-avaliavel por construcao (`OP-133`). MUTAVEL | bloqueada |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer **BLOQUEANTE** e ABERTO contra `RES-T-072`, a entrega de onde vem o piso de 10. Entra porque omitir bloqueante aberto contra fonte usada seria a omissao que `OP-367` mediu, e porque o piso varrido nesta tarefa herda dela a autoridade |  |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | a avo. Secao 2.1 o ground truth de 68 celulas; **secao 2.2 as 25 grades por extenso e a conferencia contra o conjunto definidor, com colisoes NENHUMA**; secao 3 a tabela das 25 sob `C2` e a coluna `A`; secao 4 o N0 de `C2`; secao 7.5 a caracterizacao do regime que `RC-T-114` achado 1 corrige |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | parecer `maior` ABERTO. Achado 1 **corrige** a caracterizacao do regime da janela: lacuna de `64,04 h`, `3,03x` a segunda maior, `2026-08-23` com zero eventos, 5 chegadas em 24/ago e 5 em 25/ago contra 27 em 12/ago — backlog drenando, nao fila inundando. O mecanismo e sobre `n` e sobre a saturacao das janelas, isto e, sobre a grandeza cujo piso esta sendo varrido, e por isso e limitacao obrigatoria desta entrega |  |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer `maior` ABERTO. Achado 1 mede que grades que compartilham instantes nao sao corroboracao independente — e a regra que obriga a reportar `S1..S22` como familia e a contar EPISODIOS por piso, e nao 22 medicoes independentes |  |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | secao 4 define, com fonte e linha por valor, os oito pontos que compoem a primeira parte do conjunto DEFINIDOR, e publica a coluna `passagens` (34/34/41/41/52/64/68/71). Entra para que a conferencia de colisao das 25 grades seja verificavel dentro do bundle e nao apenas herdada da constante em codigo |  |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 86fbc6b3e3dd6faa6531f4142fca17a213c0cc95ffe46b880d6a66c8d0767797 | LEITURA, nao alvo e nao programa: e o codigo VIVO que herdaria a decisao sobre o piso. `LIMIARES` carrega um piso de amostra independente — `passagensRecentesMin: 5`, *"media sobre menos de 5 fechamentos nao e taxa"* — que coincide com o extremo inferior da faixa varrida; o comentario de `janelaRecenteDias` narra a origem do piso de 10 e a falha de T-106 por falta de dado; `medirVazao` e `mediana` definem `media_recente_horas`, `passagens` e `vazao.gargalo`. NAO carregavel: `OP-394`, os cinco `require` relativos estao fora do bundle. NAO executar (grava projecao em `research/projecoes/`) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv` (`af09e376...`), a UNICA entrada autorizada do replay. Ler a cadeia viva daria um corpus diferente do que T-114 e T-116 mediram e destruiria a comparabilidade celula a celula que o ground truth desta tarefa exige |
| research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | instrumento de `C2`. O que ele contem e que interessa aqui — `vazaoAsOf`, `GRADE_W`, `mulberry32`, `embaralhar`, `medirGrade`, `G1`, `G2`, `G3`, `GRADES`, `DEFINIDOR` — esta COPIADO VERBATIM dentro de `medir-c1-selecao.js`, que esta congelado neste bundle e cuja saida `RC-T-116` reproduziu byte a byte. Incluir os dois seria duas copias do mesmo codigo no mesmo bundle, e T-119 nao mede `C2` |
| research/tarefas/T-114/outbox/tabelas/medicao.txt | a coluna `A` das 25 grades. Ela ja foi cruzada duas vezes contra o instrumento congelado: pelo executor de T-116 e por `RC-T-116` com percurso proprio (**175 pares casados, 0 divergentes**), e a mesma coluna `A` esta em `medicao.txt` de T-116, que entra. `A` nao depende do piso, entao a varredura nao a re-mede |
| research/tarefas/T-106/outbox/codigo/replay.js | o replay original de T-106. `vazaoAsOf` foi copiado verbatim dele para o instrumento congelado, com o `sha256` de origem citado no cabecalho do proprio instrumento. Entraria so como proveniencia de um bloco que ja esta no bundle, e NAO EXECUTA (o `main()` varre `research/tarefas/` vivo) |
| research/tarefas/T-106/outbox/tabelas/varredura_w.txt | a varredura de `W` de T-106. Os valores da grade primaria que ela sustenta estao publicados em `RES-T-106` secoes 3 e 4, ambas no bundle, e reimpressos obtido-contra-publicado na secao 0 de `medicao.txt` de T-116, tambem no bundle. O ground truth de 82 celulas fica verificavel sem ela |
| research/tarefas/T-107/outbox/resultado.md e codigo/estatistica.js | definicao e instrumento de `Q = P75/P25`. T-119 varre o piso de `C1` sobre `A`, que e o que `C3` maximiza; `Q` nao entra em nenhuma quantidade varrida. A implementacao de `Q` que o ground truth de 82 celulas usa esta em `calcularQ`/`quantil7` dentro do instrumento congelado |
| research/tarefas/T-113/outbox/ e research/tarefas/T-115/outbox/ | `RES-T-113` prova a monotonia da COBERTURA em `W` e a forma prefixo do admissivel por `C2`; `RES-T-115` e a perturbacao de `0,05 h` sobre o argmax de `Q`. A analoga que T-119 precisa — monotonia de `mediana_t n` em `W` — ja foi VERIFICADA em 25 de 25 por `RES-T-116` secao 4 e tem de ser re-verificada no percurso proprio, nao herdada de prova sobre outra grandeza. Transferir a robustez de `Q` para `A` esta proibido nas Instrucoes |
| research/ferramentas/tarefas.js e os 5 `require` relativos de retrospectiva.js | `OP-394`: o congelamento nao fecha os `require` relativos, e `retrospectiva.js` entra so como LEITURA, nunca como programa. Carrega-los nao serviria a nenhuma medicao desta tarefa e engordaria o bundle sem objeto |
| research/oportunidades/OP-*.md | as oportunidades citadas nestas Instrucoes (`OP-074`, `OP-093`, `OP-118`, `OP-133`, `OP-138`, `OP-147`, `OP-179`, `OP-336`, `OP-367`, `OP-394`, `OP-446`, `OP-450`) entram por ID e pelo que este manifesto declara delas, nao pelo arquivo. O que cada uma obriga esta escrito acima em prosa, e nenhuma acrescenta medicao a varredura |
| research/tarefas/T-116/bundle/ e research/tarefas/T-114/bundle/ | os bundles das tarefas-mae contem os mesmos artefatos ja congelados aqui, mais as transcricoes que o portao antigo obrigava. Incluir os dois lados duplicaria centenas de kB e criaria duas copias da mesma fonte no mesmo bundle |
| research/tarefas/T-119/eventos/ e tentativas.jsonl | historico operacional da propria tarefa. Nao e insumo cientifico, e le-lo durante a etapa 1 nao muda nenhuma medicao |
| research/tarefas/T-117/ e research/tarefas/T-118/ | as duas tarefas vivas irmas, ambas sobre a mesma linhagem. `T-117` mede a amplitude do argmax de `S19` sobre `Q` e `C2`; `T-118` mede se as 14 positivas sobrevivem trocando `A` por `Q` com o piso FIXO. Nenhuma varre o piso, nenhuma tem entrega fechada, e ler entrega em curso de tarefa viva importaria numero sem parecer para dentro desta medicao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
