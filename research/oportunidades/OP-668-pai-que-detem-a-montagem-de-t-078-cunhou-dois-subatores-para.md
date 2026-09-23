---
id: OP-668
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-078
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-668 — pai que detem a montagem de T-078 cunhou dois subatores para a mesma tarefa e o despertar recusou os dois por concorrencia: 2 rodadas consumidas sem transicao

## Oportunidade

Cunhar subator (DESPERTAR §5.6) contra uma tarefa cuja posse de `montando_contexto` e do
proprio pai produz recusa certa, e o despertar nao avisa o pai disso no momento em que ele
aloca o nome em `subator`.

## Por que vale

Medido em T-078 no proprio disco, sem inferencia:

- `eventos/000010-tarefa-transicao.md` — `contexto_pendente → montando_contexto`, ator
  `agente-1`, em `2026-09-07T22:04:50.685Z`, motivo "despertar de agente-1: contexto pendente
  de montagem: monte o proprio bundle antes de executar";
- `tentativas.jsonl`, duas ultimas linhas — `{"ator":"sub-agente-1-ab","estado":"montando_contexto","recusa":true}`
  e `{"ator":"sub-agente-1-ac","estado":"montando_contexto","recusa":true}`;
- a recusa servida a `sub-agente-1-ac` em `npm run research:despertar -- --ator sub-agente-1-ac --tarefa T-078 --reservar`:
  `"montagem em curso por agente-1 desde 2026-09-07T22:04:50.685Z; sub-agente-1-ac nao pode
  montar concorrentemente a mesma tarefa"`, com `ordem: null`.

Ou seja: duas rodadas de subator gastas contra a mesma parede, nenhuma transicao, nenhum
byte de bundle. §5.6 existe para o caso em que **falta ator** (separacao barra o pai); aqui
nao falta ator nenhum — o pai e elegivel e ja e o dono da faixa. O subator so pode recusar,
e o custo e uma rodada inteira de contexto por tentativa. Sem correcao, cada pai que confunde
"minha rodada travou" com "a separacao me barrou" repete o par.

Nao se perde nada de ciencia ao nao fazer: perde-se rodada de agente, que e o recurso escasso
do fluxo, e polui-se `tentativas.jsonl` com recusas que nao medem separacao.

## Custo estimado

Pequena. A informacao ja existe no momento da alocacao: o despertar que devolve o campo
`subator` sabe o estado e o dono corrente da tarefa. Duas rotas plausiveis, ambas locais ao
`despertar.js`: (a) nao alocar `subator` — ou aloca-lo com aviso explicito — quando o pedinte
e o dono vivo da faixa de trabalho da tarefa, ja que §5.6 nao se aplica ali; (b) nomear a
recusa esperada no `porque` da ordem do pai. O que a encarece e decidir se existe caso
legitimo de pai-dono delegar a montagem a subator (hoje o codigo diz que nao: a autoaresta so
serve posse expirada, e concorrencia e recusada dentro da janela de 4h).

## Criterio de morte

Falha se, com o conserto no lugar, um pai que detem `montando_contexto` de `T-NNN` ainda
receber um nome em `subator` sem aviso e o subator ainda gravar `recusa: true` em
`tentativas.jsonl` da mesma tarefa por concorrencia de montagem.

## Busca de duplicata

Buscado em `oportunidades.js listar --estado aberta` por `subator`, `montagem`, `concorrent`
e `T-078`. Unico vizinho: `OP-576` (montagem parada de T-089, etapa 0 de agente-cientifico),
que mede montagem **abandonada**, nao cunhagem de subator contra montagem **viva** do proprio
pai. Nada sobre alocacao de `subator` pelo dono da faixa.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga.

Seis perguntas: (1) vivo pela leitura: 2 rodadas consumidas em `T-078`; (2) morte observável; (3) —; (4) sem duplicata; (5) conserto nomeado (avisar o pai no momento de alocar o nome); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
