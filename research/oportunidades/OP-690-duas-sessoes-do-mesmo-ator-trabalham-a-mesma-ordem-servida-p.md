---
id: OP-690
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: Z-068 (T-176)
papel_alvo: planejador
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-690 — duas sessoes do mesmo ator trabalham a MESMA ordem servida pela guarda Z-063 e a segunda sobrescreve a entrega da primeira: despertar.js devolve ordem identica por desenho, e o caminho de escrita (revisao-critica.js criar e appendHistory) nao e idempotente nem atomico

## Oportunidade

A guarda de rodada de `Z-063` (`despertar.js`, `RODADA_TTL_MS`, linhas 364-396 e 1459-1503)
impede que a segunda chamada do mesmo ator receba uma ordem DIFERENTE, mas por desenho declarado
devolve a MESMA ordem (`rodada.repetida: true`) — e nada impede que as duas sessoes trabalhem essa
ordem ao mesmo tempo, porque nenhum caminho de escrita a jusante (`revisao-critica.js criar`,
`appendHistory`) e idempotente ou atomico; logo a segunda sessao sobrescreve a entrega da primeira,
sem copia recuperavel.

## Por que vale

Medido em `T-176`, 2026-09-09: duas sessoes de `agente-3` correram a mesma ordem de
`revisor-critico`. O `.log.md` do parecer registra o dano na propria entrada 4
(`research/revisoes/RC-T-176-a-catraca-reprova-delecao-literal-e-nao-reprova-afrouxamento.log.md`):
*"registrei que duas sessoes de agente-3 correram a mesma ordem e que a entrada 2 deste log foi
sobrescrita por mim, sem copia recuperavel"*. A guarda estava viva desde `e00ba210`
(2026-09-07 20:07), portanto isto NAO e ausencia da guarda — e o vao que ela deixa aberto por
escolha declarada.

Nao fazer perde trabalho de julgamento ja executado, e o perde em silencio: existe UM arquivo
`RC-T-176` no disco e nenhum `-r2`, entao a projecao nao consegue distinguir "um parecer" de
"dois pareceres com um destruido". O fluxo roda em agenda automatica, sem humano no laco para notar.

Existe um agravante de rota: `revisao-critica.js criar` so desvia para `-rN` quando o ID ja
existe (linhas 163-177), e o `existsSync(destino)` seguido de `writeFileSync` e TOCTOU. Mas essa
correcao sozinha NAO teria evitado o caso medido, porque a segunda sessao nao chamou `criar` — ela
editou o arquivo e o log diretamente. O conserto real e a montante.

## Custo estimado

Pequeno em codigo, medio em decisao. As duas rotas plausiveis se excluem:

1. **recusar a segunda sessao concorrente** — contradiz a escolha declarada de `Z-063`
   (*"A guarda NAO recusa a segunda chamada — devolve a MESMA ordem... Recusar travaria um agente
   que reiniciou no meio da rodada"*). Exigiria distinguir *reinicio* de *concorrencia real*, o que
   a lease sozinha nao ve;
2. **tornar o caminho de escrita seguro a colisao** — `criar` com `flag: "wx"` e retry no proximo
   `-rN`, e `appendHistory` sob lock. Nao contradiz `Z-063`, mas nao cobre edicao manual do arquivo.

Escolher entre elas altera o contrato que `DESPERTAR.md` secao 7 documenta, e por isso nao cabe numa
rodada de zeladoria, que e de ator unico.

## Critério de morte

Duas invocacoes concorrentes de `--reservar` pelo mesmo ator na mesma ordem de
`revisor-critico`, seguidas de duas escritas de parecer, produzem dois artefatos distintos
(`RC-<alvo>` e `RC-<alvo>-r2`) ou uma recusa explicita da segunda — em nenhum caso um unico arquivo
com conteudo de uma sessao so. Se apos a entrega o cenario ainda deixar UM arquivo e perder o
trabalho da primeira sessao, a tarefa derivada falhou.

## Busca de duplicata

Buscado `Z-063` no ledger e em `research/ferramentas/despertar.js`: a guarda de
"uma rodada, uma ordem" ja foi entregue (`e00ba210`, 2026-09-07) e esta oportunidade e o RESIDUO
dela, nao uma repeticao — dai `classe: residuo-de-conserto`. Buscado `-r2` / `rodada` em
`research/ferramentas/revisao-critica.js`: a numeracao existe e e por ID, nao por arquivo. Nenhuma
oportunidade aberta encontrada sobre sobrescrita de parecer ou concorrencia de sessoes do mesmo ator.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É a canônica de "duas sessões do mesmo ator na mesma ordem". `OP-704` foi recusada como duplicata e propõe outro conserto (exigir a lease de rodada em `revisao-critica.js criar`). A tarefa derivada escolhe entre escrita idempotente e atômica (esta OP) e lease exigida na ferramenta (`OP-704`), e o critério de morte de `OP-704` (o dono chamando a ferramenta à mão sem lease continua funcionando) entra junto. Memória operacional do projeto registra o mesmo incidente em `T-170`.

Seis perguntas: (1) vivo pela leitura; (2) morte observável com duas invocações concorrentes; (3) código existe; (4) canônica; (5) dois consertos nomeados; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
