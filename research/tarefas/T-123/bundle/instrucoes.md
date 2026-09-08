---
id: bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5
---

# Instrucoes

Proposta pelo executor de T-120, confirmada por `agente-1`. Montagem (etapa 0 do papel
`agente-cientifico`) por `agente-3` em 2026-08-29; **REMONTAGEM por `agente-1` em 2026-09-08**,
descrita na secao 0 abaixo, que voce le antes de tudo.

### 0. ESTA E UMA REMONTAGEM, E O QUE ELA MUDA

A medicao cientifica de T-123 **ja esta feita e entregue**. A outbox contem `resultado.md`,
`outbox/codigo/medir-empates-desempate.js` e `outbox/tabelas/medicao.txt`, todos com `sha256`
publicado, e o rito ja passou uma vez por `em_conformidade`. O que reabriu a tarefa nao foi
duvida sobre a medicao: foi um **portao de conformidade** (`CODIGO_SEM_INTERFACE`, `OP-482`)
que entrou no repositorio 6h54min DEPOIS da entrega original e que barra a reentrega do `.js`.
`OP-571` registrou a colisao, e o `diretor` (`agente-2`) decidiu o escopo no evento `000014`
desta tarefa, em 2026-09-03.

Portanto **esta rodada nao remede nada**. O que a etapa 1 faz esta na secao 17, e so isso.
Tudo que as secoes 1 a 16 dizem sobre COMO medir permanece no bundle como registro do que
foi medido — nao como ordem de medir de novo.

O que esta remontagem acrescentou, e por que:

| acrescimo | por que |
|---|---|
| evento `000014` de T-123 (autorizacao do `diretor`) | **e a unica autoridade da edicao da secao 17.** Sem ele no bundle, a etapa 1 nao tem como ler a autorizacao que executa, e o papel secao 10 proibe reabrir o repositorio para busca-la |
| `OP-571` | a oportunidade que mediu a colisao entre o portao e o pino ja publicado, com as tres rotas e o criterio de morte. A autorizacao cita rota (i) e rota (ii) por nome; sem a OP no bundle os nomes ficam soltos |

E o que ela **remediu** nos hashes esta na secao 0.1.

### 0.1 DERIVA DE FONTE DESDE 2026-08-29 — 12 arquivos, examinados um a um

O papel secao 0.1 manda examinar a mudanca antes de atualizar o hash que ela passa a
autenticar. Examinei os 12 por `git log`/`git diff`. Nenhum e regressao; **dois sao materiais
para o que esta tarefa mediu**, e eu os declaro antes dos outros dez.

**MATERIAL 1 — `RES-T-120` secao 4.1, o ground truth desta tarefa, MUDOU DE AFIRMACAO, e mudou
PARA CONCORDAR COM A ENTREGA DE T-123.** A versao congelada em 2026-08-29 afirmava em prosa
*"A 3 casas o empate se desfaz e o argmax vai para `W = 2d`"*. A versao viva afirma o oposto:
*"A 3 casas **o empate nao se desfaz: ele encolhe de tres membros para dois**"*, com
`A(2d) === A(3d) === 608,8795180722891`, e publica a errata de reentrega dizendo que a frase
antiga contradizia a tabela que estava logo acima dela. Isto importa porque `resultado.md` de
T-123, secao 4.1, ja publicou **exatamente esse achado** contra a versao antiga — pre-registrou
`P4` (*"o empate de `G3` sob `A` nao sobrevive a 3 casas"*), mediu, e a declarou **FALSEADA**.
A deriva, portanto, **remove uma contradicao** entre o bundle e a entrega em vez de criar uma:
a fonte-mae se corrigiu na direcao do que esta tarefa mediu. Refresquei o hash sabendo disso, e
declaro que o refresco NAO valida a entrega — quem julga merito e o `revisor-critico`.

**MATERIAL 2 — os dois pareceres BLOQUEANTES da secao 12 estao `resolvida`.** `RC-T-106` passou
a `resolvida` em 2026-09-04 e `RC-T-072` em 2026-09-03; a secao 12 foi reescrita e nao apaga o
que dizia. As tarefas alvo (`T-106`, `T-072`) continuam `bloqueada`, entao a coluna
`origem_estado` delas nao muda.

Os outros dez, em uma linha cada:

| arquivo | o que mudou | material? |
|---|---|---|
| `T-120/outbox/codigo/medir-resolucao-horas.js` | ganhou `module.exports`, `setResolucao`/`getResolucao` e a guarda `if (require.main === module)` na reentrega de 2026-09-01 — **a MESMA edicao que a secao 17 autoriza aqui**, pelo MESMO `OP-482`, e por isso o arquivo congelado e agora tambem o modelo verbatim da edicao | nao para a medicao; **sim como precedente** |
| `T-116/outbox/resultado.md` | ganhou a secao 14, errata de 2026-08-29 (`OP-507`): no SEGUNDO colocado ha `1 de 25` divergencias entre `A` cheia e arredondada (`S21`), onde a secao 7.4 dizia `0 de 25` para o argmax | nao muda medicao de T-123 (que conta empate no TOPO), mas e vizinho do objeto e vai declarado |
| `RC-T-114` | correcao datada de 2026-09-01 (`OP-479`): o `0,5%` de propagacao estava alto por fator exato `sqrt(3)` | nao |
| `RC-T-106`, `RC-T-072` | `estado: aberta` para `resolvida` | ver MATERIAL 2 |
| `research/taxonomia/estados.md` | nota sobre o referente do eixo de originalidade (`OP-270`) | nao |
| `research/schemas/evento.schema.md` | acrescenta `tarefa.reescopo` | nao |
| `research/governanca/protocolos/ciclo-tarefa.md` | documenta a autoaresta `montando_contexto -> montando_contexto` | nao; e a aresta que ESTA rodada usou |
| `research/governanca/PAPEIS.md` | precedencia da frente cientifica admitida sobre a zeladoria | nao |
| `research/governanca/papeis/agente-cientifico.md` | e o papel que executa; entra integral e atualizado, como o papel secao 0.3 exige | nao |
| `research/migracao/MAPEAMENTO-LEGADO.md` | secao 7, convencao da coluna `Evidencia` do `REGISTRY.md` legado (`OP-202`) | nao |

ESTA TAREFA NAO PRODUZ NUMERO NOVO SOBRE A CADEIA. Ela conta uma coisa que ja estava dentro
dos numeros publicados e que ninguem contou: **empates exatos no topo da ordenacao**, sobre as
MESMAS 25 grades, a MESMA cadeia congelada, o MESMO `C1` com piso `10`, as MESMAS duas
estatisticas (`A` e `Q`) e o MESMO desempate `C3` (`W` menor). Nada do instrumento muda de
comportamento. O que e novo e a **pergunta feita a saida**, nao a saida.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede.
**Nao leia a cadeia de eventos viva**: ela esta congelada em
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas, e ela e a UNICA entrada de dado autorizada. Se faltar fonte, devolva com
ponto-alvo (papel, secao 9) — a falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

Escreva somente em `outbox/`. Obrigatoria: `resultado.md`. Opcionais autorizadas:
`outbox/codigo/*.js` (o instrumento), `outbox/tabelas/*.txt` (a saida bruta e o pre-registro),
`outbox/propostas.md`.

**Voce nao conserta ferramenta.** `C3`, `C1`, `horas()`, `ordenarPor` e o piso `10` sao dados
de entrada fixos desta tarefa. Se voce concluir que o desempate deveria ser outro, isso e
PROPOSTA (papel, secao 9.5), nunca edicao.

### 3. EXECUCAO — as tres perguntas, e elas sao de CONTAGEM

Sobre os 50 pares `(grade, estatistica)` — 25 grades x {`A`, `Q`} —, na resolucao de **1 casa**
(`FATOR_ORDEM = FATOR_S = 10`, que e a resolucao publicada da linhagem inteira), medir:

- **Q1 — quantos pares tem empate exato no topo da ordenacao.** "Topo" e a primeira posicao da
  ordenacao decrescente. "Empate exato" e igualdade de ponto flutuante IEEE-754 (`===`) entre o
  valor do 1o colocado e o do 2o colocado. Reporte tambem o **tamanho do grupo empatado** (em
  `G3` sob `A` sao TRES janelas, nao duas — `RES-T-120` secao 4.1);
- **Q2 — em quantos desses o desempate `C3` resolve para um `W` que `C1` reprova.** `C3` escolhe
  o `W` MENOR entre os empatados. Conte separadamente: (a) grupo empatado inteiramente reprovado
  por `C1` — o veredito POS **nao depende** do desempate, porque qualquer escolha dentro do grupo
  da o mesmo veredito; (b) grupo empatado inteiramente admitido por `C1` — idem, veredito
  negativo; (c) **grupo MISTO** — o veredito depende inteiramente de `C3`, e so este caso conta
  para Q3;
- **Q3 — quantos vereditos de `POS_A` e de `POS_Q` a 1 casa dependem dessa resolucao.** Um
  veredito positivo depende de `C3` quando o argmax esta num grupo empatado MISTO e o `W`
  escolhido por `C3` e reprovado por `C1`: trocar o desempate por "`W` maior" inverteria o
  veredito daquela grade. **Publique a lista por nome de grade, nao so a contagem.**

E, separando os empates que somem dos que persistem:

- **Q4 — quais desses empates sobrevivem a resolucao de 3 casas** (`FATOR_ORDEM = FATOR_S =
  1000`, a passagem que `RES-T-120` ja rodou). Um empate que some sob resolucao fina e artefato
  de quantizacao; um que persiste e igualdade real da serie.

### 3.1 As DUAS formas de cada estatistica, e as DUAS tem de ser contadas

`A` e `Q` existem no bundle em duas formas, e a diferenca **fabrica empates**:

| estatistica | forma GOVERNANTE | forma PUBLICADA | onde isso esta escrito |
|---|---|---|---|
| `A` | precisao cheia, sem arredondar | `Around = Math.round(A*10)/10` | `RES-T-116` secao 1.5 |
| `Q` | precisao cheia, sem arredondar | `Qround = Math.round(Q*100)/100` | `RES-T-120`, campo `Qround` |

`RES-T-116` secao 1.5 registra, contra o proprio autor, que *"arredondar cria empates entre `W`
vizinhos, e empate resolve pelo `W` menor, que e justamente onde `C1` reprova: o arredondamento
empurra o veredito PARA o meu sucesso"*. **Isso e uma predicao nao quantificada, e ela e desta
tarefa.** Meca Q1, Q2 e Q3 nas QUATRO combinacoes: `A` cheia, `A` arredondada, `Q` cheia, `Q`
arredondada. **A forma cheia GOVERNA o veredito do criterio de morte** (e a definicao de
`RES-T-106` secao 1.4, e e a que nao te salva). A arredondada vai reportada ao lado, com a
diferenca dita e nomeada por grade.

Se as duas formas derem contagens diferentes, **essa diferenca e um resultado**, nao um
inconveniente: ela mede quanto do desempate desta linhagem foi criado pela casa decimal do
relatorio e nao pelo dado.

### 3.2 Empate FORA do topo tambem e contado, e em separado

O objetivo pede o topo. Conte tambem, e reporte numa linha separada, **empates em qualquer
posicao** da ordenacao dos sete `W`. Isso existe por uma razao concreta e ela nao e curiosidade:
`RES-T-115` secao 2.3 e `RES-T-114` secao 7.2 ja publicaram um empate exato de ponto flutuante
em `S20`, `Q(1) = Q(2) = 1.0616740088105727`, **nas posicoes 5 e 6**, reproduzido numa terceira
implementacao independente por `RC-T-114`. **Se a sua varredura de empates nao reencontrar esse
empate, ela esta errada** — e essa e uma conferencia obrigatoria de instrumento, listada na
secao 9 abaixo. Um empate fora do topo nao move veredito nenhum; serve de ground truth da
varredura.

### 4. SAIDA

`outbox/resultado.md` seguindo o papel (secoes 2, 6, 7, 8). Grave o instrumento em
`outbox/codigo/` e a saida bruta em `outbox/tabelas/`. Todo numero cita o script que o gera e
a quantidade exata que representa (papel, secao 6).

### 5. A CONTAMINACAO DO PRE-REGISTRO E ESTRUTURAL, E EU A DECLARO AQUI

Eu, que montei, ja li `RES-T-120` secao 4.1 e `RC-T-120` achado 2. **Eu sei, antes de voce
medir, que existe pelo menos um empate exato no topo** (`G3` sob `A`) e que o `W` que `C3`
escolheu nele e reprovado por `C1`. Isso significa que:

1. **o criterio de morte desta tarefa quase certamente NAO dispara**, e ele foi escrito depois
   de `RES-T-120` secao 4.1 existir. Um criterio que exige *"nenhum veredito depender de um
   empate"* ja estava refutado por um caso publicado quando a tarefa foi criada. Isso e um
   defeito de formulacao da tarefa, nao seu, e voce o declara na entrega em vez de colher o
   `passou` como se fosse informativo. **`passou` aqui vale quase nada**, e a entrega tem de
   dizer isso com todas as letras;
2. **o resultado informativo desta tarefa nao e "existe empate": e QUANTOS, ONDE, e QUANTOS
   VEREDITOS caem se `C3` mudar.** E a contagem por forma (cheia x arredondada) da secao 3.1;
3. o que continua genuinamente aberto: se `G3` sob `A` e o UNICO empate de topo, ou se as formas
   arredondadas produzem varios; e se algum empate de topo sobrevive as 3 casas.

Nao formule hipotese "para dar certo". Se a sua medicao contradisser `RC-T-120` achado 2, **a
contradicao e o resultado** e vai reportada antes de qualquer interpretacao (papel, secao 7).

### 6. O CRITERIO DE MORTE, LITERAL, E AS AMBIGUIDADES QUE EU RESOLVO ANTES DE VOCE MEDIR

Literal de `tarefa.md`:

> se nenhum veredito de `POS_A` nem de `POS_Q` a 1 casa depender de um empate resolvido por
> `C3` — isto e, se para toda grade positiva o argmax for estritamente maior que o segundo —,
> entao [...] a tarefa **falha**.

O texto da DUAS formulacoes e elas **nao sao equivalentes**. Resolvo antes de voce medir:

- **a clausula "isto e" e MAIS FORTE que a principal.** "Para toda grade positiva o argmax e
  estritamente maior que o segundo" exige ausencia de empate em TODAS as positivas. A principal
  exige apenas que nenhum veredito **dependa** do empate — um grupo empatado inteiramente
  reprovado por `C1` e empate sem dependencia, e satisfaz a principal mas viola a "isto e";
- **GOVERNA A PRINCIPAL**, e a razao e a do objetivo, que fala em *"quantos vereditos de `POS_A`
  e `POS_Q` dependem dessa resolucao"*. **Reporte AS DUAS leituras**, com o veredito de cada uma
  em separado, e diga qual governa. Nao escolha depois de ver;
- **"grade positiva" = grade em `POS_A` (para `A`) ou em `POS_Q` (para `Q`)**, isto e, grade cujo
  argmax e reprovado por `C1`. Nao inclui grade cujo argmax `C1` admite;
- **"a 1 casa" e a resolucao de `horas()`**, nao a casa decimal do relatorio da estatistica. A
  distincao entre a forma cheia e a arredondada da estatistica e a secao 3.1, e e ortogonal;
- **a forma CHEIA governa o veredito do criterio.** A arredondada vai ao lado.

### 7. PRE-REGISTRO OBRIGATORIO, E ELE E DE VOCE

Antes do primeiro numero, grave `outbox/tabelas/pre-registro.txt` com: hipotese, predicao,
criterio de sucesso, criterio de morte (o de `tarefa.md`, literal, com a leitura da secao 6),
rigor pretendido (R0 a R4), e as convencoes de contagem que voce vai usar. **Grave o `sha256` do
pre-registro dentro do proprio `resultado.md`** e nao o altere depois de ver a medicao. Se voce
tiver de mudar uma convencao no meio, a mudanca vai declarada com o motivo, e a versao antiga
fica no arquivo.

### 8. O INSTRUMENTO — copia verbatim, e ZERO edicoes de comportamento

O instrumento congelado e `bundle/arquivos/research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js`
(`sha256` `9af0e70f215419feb1a26db501fefe394cf9c83558daace334488dc0ed637108`, 47.482 B, 831
linhas), e ele **ja tem tudo que esta tarefa precisa**, porque T-120 parametrizou a resolucao em
`FATOR_ORDEM` e `FATOR_S`:

- `FATOR_ORDEM = FATOR_S = 10` reproduz a resolucao de 1 casa e **e funcionalmente identico ao
  instrumento congelado de T-118** — `RES-T-120` secao 2.2 mede 82 de 82 celulas identicas nessa
  configuracao;
- `FATOR_ORDEM = FATOR_S = 1000` e a passagem de 3 casas, ja rodada por T-120.

**Copie o bloco herdado byte a byte, da linha 1 ate o fim de `verificarGroundTruth`, e escreva
`main()` novo.** Nao reescreva funcao nenhuma. `RES-T-118` secao 2.1 registra que a primeira
versao daquele programa falhou o ground truth (21 de 82) porque o executor **reescreveu**
`vazaoAsOf` em vez de copia-lo; a licao custou uma rodada e esta escrita.

O programa **nao roda de dentro de `bundle/arquivos/`**: a constante `BUNDLE` resolve
`__dirname/../../bundle`. Copie para `outbox/codigo/` de T-123 e rode de la. Ele confere o
`sha256` da cadeia antes de qualquer conta e aborta se divergir — **nao remova essa conferencia**.

O que voce ACRESCENTA e so leitura sobre a saida ja existente: uma funcao que, dado `porW` e um
campo (`A`, `Around`, `Q`, `Qround`), devolve o grupo de `W` empatados no topo por `===`, o
tamanho do grupo, o `W` escolhido por `C3`, e o veredito de `C1` de cada membro. Nenhuma linha
do bloco herdado muda.

### 9. GROUND TRUTH, OBRIGATORIO E NO OUTPUT (papel, secao 3)

**Nenhum numero desta tarefa vale antes destas conferencias, e elas vao impressas no `stdout`,
nao num teste a parte.** Nesta ordem:

1. **`sha256` da cadeia congelada** — `af09e376...`, conferido dentro do programa;
2. **as 82 celulas do ground truth da grade primaria a 1 casa** — `verificarGroundTruth` ja
   imprime a tabela e o placar. Esperado: `82 conferidas, 82 iguais, 0 divergentes`. **Falhou
   qualquer celula, nenhum resultado deste programa vale** (papel, secao 3);
3. **as 25 grades contra o conjunto `DEFINIDOR`** — colisoes esperadas: NENHUMA
   (`RES-T-114` secao 2.2);
4. **`POS_A`, `POS_Q` e a intersecao a 1 casa** recomputados do zero e conferidos por NOME DE
   GRADE contra `POS_A = 14`, `POS_Q = 14`, `INTERSECAO = 12` (`RES-T-118` secao 3; as 14 de
   `POS_A` estao na constante `POS_A_PUBLICADO` do instrumento). Divergiu, **pare e reporte** —
   e a mesma cadeia e a mesma resolucao, entao divergencia e bug seu;
5. **o empate de `S20` sob `Q`** — `Q(1) = Q(2) = 1.0616740088105727` exatamente, nas posicoes 5
   e 6 (`RES-T-115` secao 2.3, `RES-T-114` secao 7.2). Este e o ground truth da SUA varredura de
   empates: se ela nao acha esse par, a varredura esta errada, nao o dado;
6. **`G3` sob `A` a 1 casa** — `A(1d) = A(2d) = A(3d) = 505,0000`, grupo de TRES, `C3` escolhe
   `W = 1` (`RES-T-120` secao 4.1). Idem: e conferencia de instrumento, nao achado.

### 10. OS CONTROLES, PRE-REGISTRADOS

Esta tarefa **nao mede dependencia** (nao ha informacao mutua, correlacao, R2 nem qui-quadrado),
entao a tabela de tres controles do papel secao 4 nao se aplica e **dizer isso e obrigatorio na
entrega**, com a razao. O que se aplica e o modelo nulo, e ele e este:

**N — a frequencia de empate exato no topo sob o nulo de rotulo.** Use o mesmo embaralhamento
que `n1Q` e `posQNuloDeUmSeed` ja implementam (`mulberry32`, permutacao dos sete `W` dentro de
cada instante, `C1` vindo do `n` REAL e NAO permutado). Para cada grade e cada estatistica, meca
a fracao de seeds em que ha empate exato no topo, com **200 seeds no minimo** (o `SEEDS = 200`
do instrumento) e reporte media, desvio, min e max por blocos, conforme o papel secao 4 exige de
dado sorteado. A pergunta que o nulo responde: **empate exato no topo e raro, ou e o que
acontece quando se ordena sete numeros quantizados em passos de `0,1 h`?**

O nulo **NAO decide o criterio de morte** — o criterio e sobre a cadeia real. O nulo decide se a
contagem observada e surpreendente. Se o nulo produzir empates com frequencia comparavel a
observada, **a leitura correta e que empate de topo e propriedade da quantizacao, nao achado
sobre a cadeia**, e isso vai dito.

Com 200 seeds o percentil extremo resolvivel e `1 - 1/200`; nao reporte percentil mais fino que
isso (papel, secao 4).

### 11. O QUE JA E SABIDO, E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO

Esta secao existe porque o portao de precedencia (papel, secao 0.2) achou precedente DENTRO da
linhagem, e omiti-lo faria a entrega parecer descoberta:

- **`RC-T-120` achado 2 (`maior`, ABERTA) ja publicou uma contagem de empate de topo.** A tabela
  dele mede a margem relativa entre 1o e 2o colocado por grade e por estatistica em P1 e reporta:
  *"margem abaixo de `0,21%`: 1 de 50 — `G3` sob `A` (`0,000%`, empate exato)"*. **Isto e a
  resposta de Q1 na forma cheia, ja publicada por outro ator.** A sua Q1 na forma cheia e
  REPLICACAO, e tem de ser apresentada como tal. O que aquele achado **nao** mediu, e que e seu:
  o tamanho do grupo empatado, as formas ARREDONDADAS, a decomposicao de Q2 em (a)/(b)/(c), a
  lista de Q3 por nome, a persistencia sob 3 casas (Q4), os empates fora do topo (secao 3.2) e o
  modelo nulo (secao 10). O mesmo achado registra o proprio limite: *"margem pequena e condicao
  NECESSARIA para a troca, nao suficiente"*, e diz que a consequencia *"pertence a entrega, onde
  o instrumento pode computar as duas coisas"* — a entrega e esta;
- **o empate de `S20` sob `Q`** (`1.0616740088105727`, posicoes 5 e 6) esta publicado em
  `RES-T-114` secao 7.2 e `RES-T-115` secao 2.3 e reproduzido por `RC-T-114` numa terceira
  implementacao. E ground truth, nao achado;
- **`G3` sob `A` a 1 casa** e `RES-T-120` secao 4.1, por extenso, com as tres janelas e o `C3`
  escolhendo `W = 1`. E ground truth, nao achado;
- **a predicao de que arredondar cria empates** e `RES-T-116` secao 1.5, escrita pelo autor
  contra si mesmo. **Ela nunca foi quantificada** — quantifica-la e desta tarefa, e o credito da
  predicao e de `RES-T-116`;
- **`RC-T-106` (BLOQUEANTE, ABERTA)** nomeia o defeito de origem: *"tres janelas diferentes com
  amplitude identica ao decimo nao e medida de janela"*. Toda esta tarefa e a quantificacao desse
  parecer, e ele continua aberto. Voce **nao** o resolve: quem resolve parecer nao e o executor;
- **`RC-T-107` achado 1 (`maior`, ABERTA)** obriga a tratar `S1` a `S22` como FAMILIA, porque
  grades que compartilham instantes nao sao corroboracao independente. Se a sua contagem de
  empates cair em varias `Sk` vizinhas, **conte EPISODIOS ao lado da contagem de grades** e nao
  apresente `k` grades vizinhas como `k` evidencias;
- **`RC-T-116` achado 1 (`maior`, ABERTA)** mede que o `14` de `POS_A` e instavel: 9 grades no
  piso 9, 14 no 10, 15 no 11, com 5 grades de margem `9` (`G3`, `S11`, `S15`, `S17`, `S22`). O
  piso `10` fica FIXO nesta tarefa; a instabilidade do denominador vai dita nas limitacoes;
- **`RC-T-120` achado 1 (`maior`, ABERTA)** corrige a leitura de que as 26 celulas do piso sao
  "dois eventos": sao medias sobre `n = 3` e `n = 4` duracoes. Se voce escrever sobre o piso,
  use esta leitura, nao a de `RES-T-120` secao 5.4.

### 12. PARECERES BLOQUEANTES CONTRA FONTES QUE VOCE USA — OS DOIS FECHARAM

Eram dois, bloqueantes e ABERTOS quando este bundle foi montado em 2026-08-29, e os dois estao
no bundle com os alvos deles para que nao fique parecer sem alvo nem alvo sem parecer
(`OP-133`). **Na remontagem de 2026-09-08 os dois estao `resolvida`**, e eu nao apago o que esta
secao dizia — registro a mudanca ao lado:

- **`RC-T-106`**, contra `RES-T-106`, fonte normativa de `C1`, `C2`, `C3` e do desempate por `W`
  menor. Era bloqueante e aberta; passou a `resolvida` em 2026-09-04. **A entrega ja publicada
  de T-123 foi escrita sob a versao ABERTA**, e a frase que ela traz sobre isso e fotografia
  daquele instante, nao erro;
- **`RC-T-072`**, contra `RES-T-072`, de onde vem o piso `10` que `C1` aplica. Era bloqueante e
  aberta; passou a `resolvida` em 2026-09-03, fechada por roteamento, com o achado 1 vivo e
  transportado por `OP-371`. O piso continua fixo aqui e nao e varrido.

`T-106` e `T-072` continuam `bloqueada` como tarefas: parecer resolvido nao transiciona a tarefa
alvo, e a coluna `origem_estado` das duas nao muda.

Declarar nao e resolver. Voce nao levanta bloqueio de parecer (papel, secao 10) — e nesta rodada
nao ha nenhum a levantar.

### 13. FONTES MUTAVEIS, DECLARADAS

Estas entram congeladas de tarefas em estado VIVO, e a coluna `origem_estado` de `## Arquivos`
registra o estado no instante do congelamento:

| fonte | estado da produtora | o que isso significa |
|---|---|---|
| `RES-T-120`, `PROP-T-120`, instrumento de T-120 | `falhou` desde 2026-09-08 (era `em_revisao` na montagem de 08-29) | **T-120 falhou por CRITERIO DE MORTE PRE-REGISTRADO, nao por erro** (evento `000040`, sexta visita a `em_conformidade`, atestada por `sub-agente-3-h`): a conjuncao das tres faixas disparou. Papel secao 8: `falhou` e RESULTADO, e os numeros valem. O achado cientifico que sobrevive e que o piso de `0,1 h` DEFLACIONAVA as razoes em vez de infla-las |
| `RES-T-118` | `falhou` (por criterio de morte, NAO por erro) | `falhou` e resultado, e os numeros valem; papel secao 8 |
| `RES-T-113` | `falhou` | idem |
| `RES-T-106`, `RES-T-072` | `bloqueada` | as fontes normativas estao bloqueadas por parecer; secao 12 |

`RES-T-116`, `RES-T-115`, `RES-T-114`, `RES-T-107` vem de tarefas `concluida` e sao imutaveis.

### 14. PORTAO DE PRECEDENCIA (papel, secao 0.2) — o que a montagem olhou e o que achou

Busca por **constante e termo tecnico exato**, nao por tema:

| onde | termo buscado | resultado |
|---|---|---|
| `fontes-legadas/brain/.research/RETRACTIONS.md` | `empate`, `desempate`, `tiebreak`, `C3`, `C_3` | **zero ocorrencias**. Nenhum claim retratado toca esta linha |
| `fontes-legadas/brain/REGISTRY.md` | idem, mais `amplitude`, `argmax`, `quartil`, `janela` | **zero ocorrencias** em 93 linhas de claim |
| `fontes-legadas/brain/.research/STATE.md` | idem | **zero ocorrencias** |
| `research/tarefas/*/outbox/resultado.md` e `research/revisoes/*.md` | `empate` | **25 ocorrencias**, e as materiais estao na secao 11 acima |

**Leitura:** o acervo legado e sobre primos (Sato-Tate, crivos, C2); esta tarefa e `classe:
plataforma` e mede a telemetria do proprio fluxo. **Tema nao aparece no legado — e ausencia de
precedente NAO prova originalidade** (papel, secao 0.2). Dentro de `research/`, o tema APARECE e
o precedente e parcial: veja a secao 11, que e vinculante.

Limite conhecido desta varredura, declarado: ela busca a palavra `empate` e as grafias
`desempate`/`tiebreak`/`C3`/`C_3`. **Nao busca grafias LaTeX nem o simbolo** — `OP-093` mede que
uma varredura por lista de grafias perdeu ocorrencias exatamente assim, e `OP-147` mede o mesmo
defeito noutro alvo. Se voce encontrar precedente que esta varredura perdeu, **isso e um achado
sobre a montagem** e vale oportunidade.

### 15. NUNCA

- **nao promova claim** e nao escreva em `fontes-legadas/` (a raiz legada; `legacy/` e
  `obsidian/` nao existem mais no disco);
- nao leia fora do bundle depois do congelamento (papel, secao 10). Faltou algo, devolva com
  ponto-alvo (papel, secao 9);
- nao altere `C1`, `C3`, o piso `10`, as 25 grades nem a cadeia. Sao entrada fixa;
- nao resolva parecer, nao integre a propria entrega, nao confirme a propria proposta;
- nao escolha entre a forma cheia e a arredondada depois de ver o resultado. As duas vao.

### 16. LEASE

O token esta em `pasta/lease/lease.md`. A claim lease renova por 4 horas na transicao para
`executando`; se a execucao passar disso, renove antes de expirar sem trocar o dono.

### 17. O QUE A ETAPA 1 FAZ NESTA RODADA — e e SO isto

A autoridade e o evento `000014` desta tarefa, congelado no bundle. Leia-o inteiro antes de
tocar em qualquer arquivo; o que segue e o resumo executavel dele, e **em qualquer divergencia
entre este resumo e o evento congelado, vale o evento**.

O `diretor` autorizou a **rota (i)** de `OP-571`: pagar a interface UMA vez em
`outbox/codigo/medir-empates-desempate.js`. A autorizacao e estreita e vem com tres exigencias,
porque ela troca um pino ja publicado por conformidade de portao:

1. **a edicao e SOMENTE estrutural** — envolver a chamada nua `main();` da ultima linha em
   `if (require.main === module) { main(); }` e acrescentar `module.exports` das funcoes JA
   definidas. **Nenhuma linha de calculo, entrada, saida ou formatacao pode mudar.** O modelo
   verbatim desta edicao esta no proprio bundle: `medir-resolucao-horas.js` de T-120 recebeu a
   mesma edicao pelo mesmo `OP-482` em 2026-09-01, com a secao de interface inteiramente abaixo
   do marcador de fim do bloco herdado — copie a FORMA, nao os nomes;
2. **reexecutar o programa depois da edicao e conferir que a saida e identica**, LF-normalizada,
   a `outbox/tabelas/medicao.txt`, cujo `sha256` esta publicado e **NAO pode ser tocado**. Se a
   saida divergir em um byte, a edicao nao foi estrutural: desfaca e devolva;
3. **publicar em `resultado.md` uma ERRATA DATADA com os DOIS digests** — o de medicao
   (`abf68d68...`) e o novo —, nomeando o evento `000014` e `OP-571` como autoridade, no molde
   que o papel secao 6 ja define para pino em CRLF. As 4 linhas de `resultado.md` que hoje citam
   `abf68d68` (`:76`, `:337`, `:492`, `:507`) passam a dizer a QUAL dos dois digests cada uma se
   refere. **Sem a errata a rota nao esta cumprida**: o ponto do papel secao 9.1 e nunca perder o
   rastro do que foi medido, nao a imutabilidade do arquivo por si.

A rota (ii) de `OP-571` (`--superar-bloqueio`) **NAO** esta autorizada: ela so tiraria a tarefa
de `bloqueada` e nao atravessa o portao, que dispara um degrau adiante, em `resultado_entregue`.

**O que esta rodada NAO faz, e a lista e vinculante:** nao remede nada; nao toca
`outbox/tabelas/medicao.txt` nem `outbox/tabelas/pre-registro.txt`; nao mexe em nenhum numero,
tabela, veredito ou conclusao de `resultado.md`; nao responde ao Achado 1 de `RC-T-123` (a
leitura causal do `68%` do nulo), que e **merito**, segue `aberta` com severidade `maior`, e
pertence ao `revisor-critico`, nao a voce; nao resolve parecer; nao promove claim.

Feito isso, a saida e `resultado_entregue`.

### SE O CRITERIO DE MORTE DISPARAR

Classifique a execucao como `falhou` **por criterio de morte pre-registrado** (papel, secao 8) e
transicione com `--por-criterio-de-morte`. Isso e RESULTADO, nao erro: a tarefa mediu o que
prometia e o efeito nao estava la. E, dada a secao 5, se ele disparar isso contradiz
`RES-T-120` secao 4.1 e `RC-T-120` achado 2, e a contradicao e o achado mais valioso da entrega.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
