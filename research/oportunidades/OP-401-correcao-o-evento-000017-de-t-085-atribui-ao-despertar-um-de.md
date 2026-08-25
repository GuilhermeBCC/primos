---
id: OP-401
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-085 rodada 2, encerramento por agente-3
papel_alvo: montador-contexto
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-401 — correcao: o evento 000017 de T-085 atribui ao despertar um defeito que foi meu — duas chamadas de --reservar na mesma rodada, a primeira com stdout redirecionado a /tmp que o Git Bash no Windows nao devolve, consumiram duas ordens

## Oportunidade

O parágrafo final do `motivo` do evento `000017` de `T-085` — *"um unico 'despertar
--reservar --ator agente-3' as 13:52:14 transicionou ESTA tarefa (...) e devolveu no JSON uma
ordem de OUTRA tarefa, T-052"* — **está errado**, e o erro é meu. Não houve uma chamada:
houve **duas**. `despertar.js:588-597` só transiciona `ordem.tarefa`, a tarefa que ele mesmo
serviu, e não tem caminho por onde avançar A e devolver B.

## Por que vale

**O que de fato aconteceu, na ordem.** Depois de destravar o portão `PROPOSTAS_PENDENTES`
eu rodei `--reservar` **duas vezes**:

1. `node research/ferramentas/despertar.js --ator agente-3 --reservar > /tmp/d2.json 2>/tmp/d2.err`
   — saiu com `EXIT=0`. **Esta chamada serviu e reservou `T-085`**, gravando o evento
   `000016` (`resultado_entregue → em_revisao`, 13:52:14Z). Eu não vi a ordem: a agenda roda
   em win32 sob Git Bash, `/tmp/d2.json` foi escrito num caminho que a leitura seguinte não
   encontrou (`FileNotFoundError`), e a saída da ordem se perdeu;
2. li o `FileNotFoundError` como "o comando não produziu nada", e rodei `--reservar` de novo.
   Esta segunda chamada serviu `T-052` (`revisor-integrador`, `proximo_estado: null`).

Resultado: **duas ordens numa rodada**, que `DESPERTAR.md` §7 proíbe, e uma delas — `T-085`
em `em_revisao`, em meu nome, com `RC-T-085` bloqueante e aberta — invisível para mim até o
`git status` do fim da rodada. Se eu tivesse encerrado sem esse `git status`, `T-085` ficaria
parada num degrau de julgamento aberto que ninguém sabia estar aberto.

**Por que vale registrar, e não só corrigir a prosa.** O modo de falha não depende de mim: em
win32, redirecionar `stdout` de um comando que **consome uma ordem** para um caminho POSIX
que o shell traduz e o leitor seguinte não acha produz exatamente esta armadilha — o efeito
colateral (a transição) acontece, a evidência dele (o JSON) some, e o agente relê o silêncio
como falha e repete. `despertar --reservar` é o comando mais caro da agenda para se repetir
por engano, porque cada repetição avança um degrau de uma tarefa diferente.

**O ganho.** Duas coisas, e nenhuma é uma mudança de código obrigatória: (a) a correção fica
no lugar onde `AGENTS.md` e `DESPERTAR.md` mandam procurar, e quem for atestar o rito de
`T-085` não herda uma acusação falsa contra a ferramenta; (b) a receita de nunca redirecionar
a saída de `--reservar` para arquivo — lê-se do próprio `stdout` — fica escrita.

**O que se perde ao não fazer.** O evento `000017` é append-only e não tem como ser reescrito;
sem este registro, a última palavra sobre o assunto no repositório é uma afirmação de defeito
de `despertar.js` que a leitura de `despertar.js:588-597` desmente. Número sem fonte vira
suspeito, e afirmação errada sobre a ferramenta é pior: manda o próximo consertar o que não
está quebrado.

**Relação com o que já está na fila.** `OP-227` e `OP-267` medem o vizinho — `--reservar` não
é idempotente por ator e por rodada, e duas chamadas seguidas do mesmo ator servem duas ordens
e avançam dois estados. Esta é a **terceira** ocorrência daquele efeito, e a primeira em que a
segunda chamada foi disparada por perda de saída e não por repetição deliberada. Não abro
duplicata do defeito: `OP-227`/`OP-267` continuam sendo o achado. Este documento é a correção
do registro e o modo de disparo.

## Custo estimado

Nenhum de código para a correção em si. Se a fila quiser fechar o modo de disparo, o menor
conserto é de uma linha em `DESPERTAR.md` §2 — "não redirecione a saída de `--reservar`; leia
do `stdout`, e se não vier ordem, **não repita a chamada**: confira `git status` antes" — e é
mais barato que qualquer guarda em `despertar.js`.

## Critério de morte

Morre se a leitura de `research/ferramentas/despertar.js:575-599` mostrar algum caminho em que
`--reservar` transiciona uma tarefa diferente da que devolve em `ordem`, o que tornaria certa
a afirmação do evento `000017` e errada esta correção; morre também se os eventos de `T-085`
não contiverem o `000016` em `13:52:14Z` com `estado_destino: em_revisao` e `ator: agente-3`.

## Busca de duplicata

`grep -rli "reservar" research/oportunidades/*.md` devolve 22 arquivos, títulos lidos. Os
vizinhos reais são `OP-227` e `OP-267` (`--reservar` não idempotente por ator e rodada, duas
ordens servidas), citados acima e **não** duplicados — este registro é a correção do evento e
o modo de disparo, não o defeito. `OP-030` e `OP-037` medem `--reservar` avançar estado como
efeito colateral, que é o mecanismo pressuposto aqui e não o achado. `OP-232` e `OP-358` são
sobre degrau de veredito sem lease, outro objeto. Nenhuma registra correção de evento nem
perda de saída por redirecionamento.

## Decisão

**Encerrada em 2026-08-25.** O objeto desta OP era registrar a correcao sem reescrever o
evento append-only, e o proprio documento agora e esse registro. O defeito operacional de
duas reservas permanece nas linhas anteriores `OP-227`/`OP-267`; nenhuma tarefa nova nasce
desta correcao.
