---
id: montagem:T-123:9985661e-5b13-4bf4-b405-c29f2130edda
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-29
atualizado_em: 2026-09-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-123
papel: agente-cientifico
tarefa_sha256: de54523a924eca6c94b457f4cb3fc796cb94390613f2c284e0db94b5effa9f88
tarefa_contrato_sha256: 633f8fd1c6b1e91463bda18d2e5d3f4155b0860b158ba406ee89d721d035998a
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---


# Plano de contexto — T-123

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| 64b11e66-b1b3-4b27-bf25-e8f25a5bd680 | research/tarefas/T-123/eventos/000014-tarefa-transicao.md | 79b731d3a3b75300e4e36fa596b4a4dee8bd873e6b8aecbd344f96e4c9d6c450 | **A AUTORIDADE DA SECAO 17, e a unica.** Decisao de escopo do `diretor` (`agente-2`, 2026-09-03) que encerrou o bloqueio de `OP-571` e autorizou a rota (i). Traz as tres exigencias por extenso, o que NAO foi autorizado (rota (ii)) e o que NAO foi cancelado, mais a medicao que mostra por que o conserto prospectivo do portao nao alcanca T-123 (o evento `000010` nao tem `outbox_codigo_sha256`, e o `.js` tem `module.exports` e `require.main` em contagem zero). Acrescentado na remontagem de 2026-09-08. Evento append-only: IMUTAVEL |  |
| OP-571 | research/oportunidades/OP-571-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-de.md | d3b5c540d5c7cfbf37c0aaa8c4719343dcb3068854b45dce70188b099264528a | a oportunidade que mediu a colisao entre o portao `CODIGO_SEM_INTERFACE` (`OP-482`) e o pino `sha256` ja publicado, com as duas datas (entrega 2026-08-31T20:08:07Z, portao 2026-09-01T03:02:18Z, 6h54min de diferenca), as tres rotas de conserto e o criterio de morte. `estado: encerrada`, `papel_alvo: diretor`. Entra porque o evento `000014` cita as rotas (i) e (ii) por nome e sem a OP os nomes ficam soltos. Acrescentada na remontagem de 2026-09-08 |  |
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DE DADO. 1.296 linhas, 57.505 B, 114 tarefas; primeira linha `T-001,2026-08-11T20:57:50.063Z,`, ultima `T-114,2026-08-26T14:05:36.457Z,montando_contexto`. Timestamps em MILISSEGUNDOS. Confira o `sha256` antes de medir e aborte se divergir. T-114 esta `concluida`: imutavel |  |
| T-120.outbox.instrumento | research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js | 9d54ea673228ae0addae0d1589ee736db8164bee5e9ebf1b9f07e008b0d88769 | O INSTRUMENTO, 831 linhas, e ele ja tem tudo (Instrucoes secao 8): `horas`/`horasS` parametrizados por `FATOR_ORDEM` e `FATOR_S`, `vazaoAsOf`, `mediana`, `GRADE_W`, `quantil7`, `calcularQ`, `calcularA` (com `A` cheia e `Around`), **`ordenarPor`, que E o desempate `C3` sob teste** (`(porW[b][campo] - porW[a][campo]) \|\| (a - b)`), `mulberry32`, `embaralhar`, `medirGrade` (computa `A`, `Q`, `Qround`, `minS`, `maxS`, `c1`, `guarda`), `n1Q`, `posQNuloDeUmSeed`, `verificarGroundTruth` (82 celulas), e as constantes `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`, `POS_A_PUBLICADO`, `COM_PISO_RESOLUCAO`, `SATURADAS_PUBLICADO`. `PISO_C1 = 10`, `SEEDS = 200`. Escreve so em `stdout`. NAO roda de dentro de `bundle/arquivos/`: `BUNDLE` resolve `__dirname/../../bundle` — copie para `outbox/codigo/` de T-123. MUTAVEL | falhou |
| RES-T-120 | research/tarefas/T-120/outbox/resultado.md | c537557329be6e890037a7d773674424468446b52c423807761437fcaff76390 | a entrega-mae e a RAZAO DE ESTA TAREFA EXISTIR. **Secao 4.1 e o caso unico conhecido**: `G3` sob `A` com `A(1d) = A(2d) = A(3d) = 505,0000`, grupo de TRES, `C3` escolhendo `W = 1` que `C1` reprova, e o empate se desfazendo a 3 casas — leia antes de tudo, e trate como ground truth (Instrucoes secao 9.6), nao como achado. Secao 4.2 `S5` sob `Q`, sem piso, margem `1,36%`; 4.3 a contagem de trocas (2 em 50); 2.2 as 82 celulas identicas em P1, que autorizam usar `FATOR = 10` como a resolucao publicada; 5.2 mede que o piso DEFLACIONAVA as razoes; 5.4 as 26 celulas do piso, **corrigida por `RC-T-120` achado 1**; 3 os vereditos `POS_A = 13`, `POS_Q = 13`, intersecao `11` a 3 casas. MUTAVEL | falhou |
| RC-T-120 | research/revisoes/RC-T-120-o-veredito-de-t-120-reproduz-byte-a-byte-e-a-exclusao-mais-c.md | c42e8168aa8ed7298c82af0e82d090e5f5cf435203ce42d8474e9afd5ad435e5 | parecer `maior` ABERTO contra a entrega-mae, e **o precedente mais forte desta tarefa** (Instrucoes secao 11). **Achado 2 ja publica a tabela de margens 1o-x-2o por grade e por estatistica em P1 e reporta 1 de 50 pares com margem `0,000%` — `G3` sob `A`, empate exato.** Sua Q1 na forma cheia e REPLICACAO disso. O mesmo achado declara o proprio limite (margem pequena e necessaria, nao suficiente) e diz que a consequencia pertence a entrega — esta. Achado 1 corrige a leitura do piso (medias de `n=3` e `n=4`, nao dois eventos); achado 3 mede que os tres graus de liberdade do criterio de T-120 eram dois |  |
| PROP-T-120 | research/tarefas/T-120/outbox/propostas.md | 361643488d9e58b104197d03a0db9b5bd71576645ab97a7e0bdd28d56d69aa25 | o texto integral da proposta que virou T-123, escrita pelo executor de T-120 e confirmada por `agente-1`. Serve a conferir por igualdade de string que `objetivo` e `criterio_de_morte` de `tarefa.md` vieram dela sem deriva, e a expor o que a proposta prometia contra o que a tarefa pede. MUTAVEL | falhou |
| RES-T-118 | research/tarefas/T-118/outbox/resultado.md | f807fdf14629888e7495fd921d24bfb8c8c741805bc14f36361710addceaf55f | a fonte dos TRES NUMEROS DE REFERENCIA a 1 casa, que e a resolucao desta tarefa. **Secao 3 publica `POS_A = 14`, `POS_Q = 14` e a INTERSECAO = 12 POR NOME DE GRADE** — cross-check obrigatorio (Instrucoes secao 9.4). Secao 1.4 a decisao de arredondamento de `Q`; 1.5 as bordas; **2.1 A ANOMALIA DE PROCESSO** em que a primeira versao do programa falhou o ground truth (21 de 82) por reescrever em vez de copiar — leia antes de tocar no instrumento; 2.2 o ground truth de 82 celulas; 7.1 as tres grades com `p25 = 0,1000` e a regra `h = (m-1)/4`; 7.2 as bordas; 7.3 as 5 saturadas. MUTAVEL (`falhou` por criterio de morte, NAO por erro) | falhou |
| RC-T-118 | research/revisoes/RC-T-118-o-veredito-12-de-14-reproduz-byte-a-byte-e-sobrevive-a-guard.md | 3bf21b25f5b1fa8f78a71ea133223684ea4b5135a2d128a4104dad086300430d | parecer `maior` ABERTO contra a fonte dos tres numeros de referencia. Entra porque parecer sem alvo, ou alvo sem parecer, fica nao-avaliavel por construcao (`OP-133`). Leia antes de tratar `14 / 14 / 12` como firme |  |
| RES-T-116 | research/tarefas/T-116/outbox/resultado.md | a27b67f506733f5888a3dd175c0009489c210fe00e72ff1dc3080d06924957e5 | a fonte de `POS_A` e **a origem da predicao que esta tarefa quantifica**: secao 1.5 declara que `A` e gravada com `Math.round(A*10)/10`, que *"arredondar cria empates entre `W` vizinhos"* e que o arredondamento *"empurra o veredito PARA o meu sucesso"* — Instrucoes secao 3.1. Secao 2.1 o ground truth de 82 celulas; secao 3 a tabela das 25 grades com a coluna `admissiveis` de `C1`; 3.1 nomeia as 14 de `POS_A`; 4 a forma do admissivel (contiguo e sufixo, 25 de 25); 7.1 as 11 com `min_t s = 0,1`; 7.4 o argmax cheio contra o arredondado; 7.6 `S19` e `S20` saturadas |  |
| RC-T-116 | research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md | c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9 | parecer `maior` ABERTO. **Achado 1** mede a curva do piso de `C1` — 9 grades no piso 9, 14 no 10, 15 no 11 — e nomeia as 5 de margem `9` (`G3`, `S11`, `S15`, `S17`, `S22`), o que torna o denominador `14` instavel (Instrucoes secao 11); achado 2 e vinculante contra a leitura de qualquer `delta`; achado 4 mede que o gargalo troca dentro de 5 das 14 |  |
| RES-T-115 | research/tarefas/T-115/outbox/resultado.md | 37acb404721ca6b1e54e5cccf9a3c20a8aca5525d9cf4ff3622748151131bd87 | **entra por causa do empate, e e ground truth da varredura** (Instrucoes secao 9.5): secao 2.3 publica `Q(1) = Q(2) = 1.0616740088105727` em `S20`, empate exato de ponto flutuante nas posicoes 5 e 6, separado so pelo desempate, reproduzido numa terceira implementacao independente. Secao 1.3 registra a convencao de que empate resolve pelo `W` menor **por igualdade exata de ponto flutuante**, que e a definicao de `===` que a secao 3 das Instrucoes usa; a secao 1.4 declara o caso de borda *"empate exato em `Q` entre dois `W`"* ANTES de olhar; a secao 3 mede a perturbacao por `0,05 h` — ruido aleatorio, especie diferente da quantizacao que esta tarefa conta, e a diferenca vai dita |  |
| RC-T-115 | research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | f8c502eb2cd823f8b176416fad2f02f5866aac347fcc75360ca26d2294c6a325 | parecer `maior` ABERTO contra `RES-T-115`. Julga o resultado governante de `0,05 h` deterministico por aritmetica, o que limita quanto da robustez de `Q` sob perturbacao pode ser invocado aqui. Entra junto com o alvo (`OP-133`) |  |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | a fonte das 25 GRADES e da regra de ordenacao. **Secao 1.3 fixa a ordenacao e o desempate e declara que a igualdade de empate e por IGUALDADE EXATA DE PONTO FLUTUANTE, escrita antes de ver empate nenhum** — e a definicao normativa que a Instrucoes secao 3 aplica. Secao 2.2 as 25 grades por extenso e a conferencia contra o `DEFINIDOR` (colisoes: NENHUMA); 2.1 o ground truth de 68 celulas; secao 3 o argmax de `Q` e o segundo nas 25; **7.2 publica os sete `Q` de `S19` e `S20` e nomeia o empate de `S20` entre `W = 1` e `W = 2`**; 7.3 que `A` explode onde `Q` nao se move |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | fd56207dbf29cda20d685182a07d7f084dc3025d4dcd4e3dae4e61275c84599e | parecer `maior` ABERTO contra a fonte das 25 grades, e **a terceira implementacao independente que reproduziu o empate de `S20`**. Achado 1 corrige a caracterizacao do regime; achado 2 obriga a publicar a probabilidade do criterio de sucesso sob o nulo quando ele tem a forma *"existe pelo menos uma grade"* — que e exatamente a forma do criterio desta tarefa, entao o achado 2 e VINCULANTE aqui (Instrucoes secao 10); achado 3 mede a rival do arredondamento caindo 1000 de 1000 sobre `Q` |  |
| RES-T-113 | research/tarefas/T-113/outbox/resultado.md | 9fbb2388621c3207d8dfb1938646b814982702140b300ce40fcd73bc8539961a | **a fonte normativa de `C3` aplicado a `Q`**: `RES-T-114` secao 1.3 declara que o desempate por `W` menor foi herdado de `RES-T-113` secao 4, que por sua vez o herda de `C3` em `RES-T-106` secao 1.4. Entra porque esta tarefa mede `C3`, e medir uma regra sem a cadeia de proveniencia dela e medir sem saber o que se mede. MUTAVEL | falhou |
| RC-T-113 | research/revisoes/RC-T-113-a-unica-conclusao-positiva-contra-o-objetivo-secao-8-1-e-ofe.md | 750e787d4081c78466cbb36a0e1014b8fc4fcf6cd323f6a55e3c2510a5f3a2fb | parecer `maior` ABERTO contra `RES-T-113`. Achado 1: filtrar-e-maximizar e maximizar-no-restrito sao a mesma operacao para regra binaria — relevante porque a decomposicao (a)/(b)/(c) da Instrucoes secao 3 depende de `C1` ser binario e independente do desempate. Entra com o alvo (`OP-133`) |  |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 18d20c673d84d3e65ccf0f4b448152ab630007c00ef13f95b8b03b668c5d6c19 | **a FONTE NORMATIVA de `Q`, e ela nasceu POR CAUSA DE UM EMPATE.** Secao 1.3 define `Q = P75/P25` e o quantil tipo 7; secao 3.2 publica `Q(W)` e `m` da grade primaria, celulas do ground truth; **secao 5 mede o empate triplo `A = 495` em `1d`, `2d` e `3d` da grade secundaria se desfazendo sob `Q`, e a secao 7.3 registra o empate de `A` nos oito pontos (`3d` e `5d`, ambos `2,85`) sendo exato porque as duas janelas tinham o MESMO minimo (`9,6 h`) e o MESMO maximo (`27,4 h`)** — que e o mecanismo que `RES-T-120` 4.1 reencontrou em `G3`. Tratar como precedente, nao como achado |  |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer `maior` ABERTO contra a fonte normativa de `Q`. **Achado 1 e vinculante**: grades que compartilham instantes nao sao corroboracao independente, o que obriga a reportar `S1` a `S22` como familia e a contar EPISODIOS ao lado de grades (Instrucoes secao 11) |  |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | **a FONTE NORMATIVA de `C1`, `C2` e `C3`.** Secao 1.4 e a linha literal que define o objeto desta tarefa: *"amplitude e quanto ela pode [cair]. Empate: `W` menor"* — e o piso `10` de `C1` e a guarda de 3 instantes; 1.3.1 a 1.3.3 a grade de `W` e as duas definidoras; 1.6 a leitura top-1 movel, que E a definicao de `s`; secao 3 a mediana de `n` por `W` e o veredito de `C1` na grade primaria; 7.2 registra a instabilidade de `A` contra o proprio autor. MUTAVEL, e com parecer BLOQUEANTE aberto | bloqueada |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | parecer **BLOQUEANTE** e ABERTO contra a fonte normativa de `C1`/`C3`, e **o achado central dele e o objeto desta tarefa**: *"tres janelas diferentes com amplitude identica ao decimo nao e medida de janela"*, registrado na decisao sobre a proposta 2 a respeito da grade secundaria. Achado 5 mede que em T-106 `C1` era inalcancavel por construcao; achado 3 obriga a marca da guarda em `W = 0,5d` em toda tabela. Instrucoes secao 12: declarar, nao resolver |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | a entrega de onde vem o piso `10` que `RES-T-106` secao 1.4 adota para `C1` e que fica FIXO nesta tarefa. Secao 5 e a unica fonte de `n` e de `passagens` nos oito pontos; 9.1 data a troca de gargalo em `2026-08-22T16:00Z`. Entra tambem porque `RC-T-072` esta no bundle e parecer sem alvo fica nao-avaliavel (`OP-133`). MUTAVEL | bloqueada |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | e856368c350869857027a8fe4a9444a7efc3a503627b3134ff50173a172d71ec | parecer **BLOQUEANTE** e ABERTO contra `RES-T-072`, a entrega de onde vem o piso `10` que esta tarefa aplica sem varrer. Entra porque omitir bloqueante aberto contra fonte usada seria a omissao que `OP-367` mediu |  |
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | caac39ecd178682d7cfeee2c5dc341c0dc42dfe3e6516769dba731fa88f7f39e | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-120/outbox/tabelas/medicao.txt e research/tarefas/T-120/outbox/tabelas/pre-registro.txt | a saida bruta de T-120 (728 linhas, conferida linha a linha por `RC-T-120`) e o pre-registro dela. **Esta e a exclusao mais cara deste bundle e eu a declaro por inteiro.** Ela sai porque a passagem a 1 casa que o executor roda **recomputa** o conteudo dela a partir da cadeia congelada e o confere contra as 82 celulas e contra `POS_A`/`POS_Q`/intersecao por NOME (Instrucoes secao 9), isto e: a referencia de 1 casa e GERADA e CONFERIDA, nao lida de tabela. **O que se perde e real:** o executor nao tem uma tabela congelada independente contra a qual conferir valor a valor as 25 grades, e por isso a conferencia dele e por 82 celulas mais os conjuntos por nome. Se o `revisor-critico` julgar que a contagem de empates precisa de referencia congelada externa, **a montagem economizou no lugar errado** e a resposta certa e essa, nao "deu no mesmo". Excluida por orcamento |
| research/tarefas/T-118/outbox/tabelas/medicao.txt, research/tarefas/T-116/outbox/tabelas/medicao.txt, research/tarefas/T-114/outbox/tabelas/medicao.txt, research/tarefas/T-115/outbox/tabelas/medicao.txt | 200 kB somados de saida bruta das quatro ancestrais: `s` por instante por `W` a 1 casa. Mesma razao e mesmo custo declarado da linha acima. `RES-T-114` secao 7.2 republica os SETE `Q` de `S19` e `S20` por extenso, que e a unica serie ordenada de que a conferencia do empate de `S20` precisa (Instrucoes secao 9.5), e `RES-T-118` secao 7.1 republica a serie do argmax das 12 da intersecao. **Nao muda nenhuma conclusao para o empate de `S20`; muda para qualquer conferencia valor a valor das outras 23 grades**, e isso fica dito |
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv` (`af09e376...`), a UNICA entrada autorizada. Ler a cadeia viva daria um corpus diferente do que T-114, T-116, T-118 e T-120 mediram e destruiria a comparabilidade celula a celula — que aqui e o objeto inteiro, porque a tarefa conta empates DENTRO dos mesmos numeros publicados |
| research/tarefas/T-118/outbox/codigo/medir-c1-q-selecao.js, research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js, research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js, research/tarefas/T-106/outbox/codigo/replay.js, research/tarefas/T-115/outbox/codigo/perturbar-argmax.js, research/tarefas/T-107/outbox/codigo/estatistica.js | os SEIS ancestrais do instrumento congelado. O cabecalho de `medir-resolucao-horas.js`, que ESTA no bundle, declara a cadeia inteira de proveniencia por `sha256`: copia verbatim de `medir-c1-q-selecao.js` (`4218c32d...`), que declara copia de `medir-c1-selecao.js` (`4999e06e...`), que declara copia de `medir-c2-selecao.js` (`1a4f5859...`), e `vazaoAsOf` de `replay.js` (`dd7b0433...`). Manter os seis seria seis copias da mesma funcao no mesmo bundle, e `replay.js` e `retrospectiva.js` nem poderiam ser executados de dentro dele. **Nao muda nenhuma conclusao:** o descendente e o superconjunto e a proveniencia esta declarada no proprio codigo congelado |
| research/ferramentas/retrospectiva.js | 51.523 B, o codigo VIVO onde `horas()` e `media_recente_horas` nascem. A semantica de `s` esta congelada em `vazaoAsOf` dentro do instrumento e definida em `RES-T-106` secao 1.6, ambos no bundle. `OP-394` mede que o congelamento nao fecha os cinco `require` relativos dele. **Nao muda nenhuma conclusao**, e trocar qualquer coisa NELE seria implementacao, de outra tarefa e de outro papel |
| research/tarefas/T-047/outbox/resultado.md | 17.016 B, a fonte por extenso dos oito pontos da primeira metade do `DEFINIDOR`. O conjunto esta em codigo na constante `DEFINIDOR` do instrumento congelado, a conferencia contra as 25 grades e impressa pelo proprio programa, e `RES-T-114` secao 2.2 registra o resultado (colisoes: NENHUMA). **O que se perde:** a rastreabilidade dos oito pontos ate a prosa da origem, que nenhuma medicao desta tarefa usa |
| research/tarefas/T-117/, research/tarefas/T-119/, research/tarefas/T-121/, research/tarefas/T-122/ (bundles, outbox e tarefa) | tarefas vivas ou de variavel ortogonal. `T-117` estende a perturbacao por ruido sob `C2`; `T-119` varre o piso de `C1` com resolucao FIXA; `T-121` e `T-122` estao em julgamento. Resultado parcial de tarefa viva nao e fonte, e nenhuma das quatro mede empate. **Nao muda nenhuma conclusao** |
| research/governanca/papeis/planejador.md, curador.md, diretor.md, revisor-critico.md, revisor-integrador.md, zelador.md, aposentados/montador-contexto.md | 199 kB somados dos papeis que NAO executam esta tarefa. O papel que executa (`agente-cientifico`) esta congelado integral, como o papel secao 0.3 exige. Incluir os outros seis custaria um quinto do teto e o executor nao age em nenhum deles. **Nao muda nenhuma conclusao** |
| research/governanca/PROTOCOLO-DE-CONVIVENCIA.md, research/governanca/protocolos/melhoria-continua.md, pulso-da-pesquisa.md, historico-de-arquivo.md, oportunidades.md, research/schemas/oportunidade.schema.md, research/migracao/equivalencias.md | 63 kB de norma de fluxo e de curadoria. O que o executor precisa para propor esta escrito no papel dele, secao 9.5, que esta no bundle. **Nao muda nenhuma conclusao cientifica**; se ele precisar da forma exata de uma oportunidade, o comando esta no papel |
| research/migracao/propriedade.md | o manifesto de propriedade e lido pela propria ferramenta de montagem (`ownershipPath`) e o resultado da resolucao esta registrado em `prova-contexto.md`. Incluir o ledger inteiro no bundle nao acrescenta medicao |
| research/oportunidades/OP-*.md | as oportunidades citadas nestas Instrucoes (`OP-093`, `OP-133`, `OP-147`, `OP-367`, `OP-394`) entram por ID e pelo que este manifesto declara delas, nao pelo arquivo. Nenhuma acrescenta medicao; o que cada uma obriga esta escrito acima em prosa |
| research/tarefas/T-123/eventos/ (TODOS menos o `000014`) e research/tarefas/T-123/lease/ | historico operacional da propria tarefa. Nao e insumo cientifico, e le-lo durante a etapa 1 nao muda nenhuma medicao. **A remontagem de 2026-09-08 abriu UMA excecao nomeada**: o evento `000014` entra no bundle porque deixou de ser historico e virou a AUTORIDADE da secao 17 — sem ele a etapa 1 executaria uma autorizacao que nao pode ler. Os outros 14 continuam fora, e o que a devolucao do evento `000010` exigiu ja esta aplicado na outbox e resumido na secao 17 |
| research/ferramentas/tarefas.js | o codigo VIVO do portao `CODIGO_SEM_INTERFACE` que motivou esta remontagem. Fica fora porque a etapa 1 **satisfaz** o portao, nao o le nem o conserta: o que ele exige esta escrito por extenso no evento `000014` (linha `if (require.main === module) { main(); }` mais `module.exports`) e demonstrado em forma verbatim pelo instrumento de T-120 congelado neste mesmo bundle, que ja recebeu a edicao. Alem disso, editar ferramenta e implementacao, de outra tarefa e de outro papel. **Nao muda nenhuma conclusao** |
| research/oportunidades/OP-482*, research/tarefas/T-120/eventos/ | `OP-482` e a origem do portao e `OP-571` ja republica o que dela importa aqui (a exigencia, a data e a colisao); os eventos de T-120 sao historico operacional de outra tarefa. **Nao muda nenhuma conclusao** |
| research/tarefas/T-120/bundle/, T-118/bundle/, T-116/bundle/, T-114/bundle/ | os bundles das ancestrais contem copias dos mesmos artefatos ja congelados aqui. Incluir os dois lados duplicaria centenas de kB e criaria duas copias da mesma fonte no mesmo bundle |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
