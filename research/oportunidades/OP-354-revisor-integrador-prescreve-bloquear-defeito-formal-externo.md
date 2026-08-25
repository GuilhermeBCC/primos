---
id: OP-354
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-053, atestado de rito de saneamento-b em 2026-08-24
papel_alvo: diretor
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-354 — revisor-integrador prescreve bloquear defeito formal externo a outbox mas em_conformidade para bloqueada e recusada

## Oportunidade

`revisor-integrador.md` secao 7 prescreve que defeito formal fora da `outbox/` — na tarefa,
no bundle ou na ferramenta — leve a tarefa a `bloqueada` com `--oportunidade`. A maquina nao
oferece essa aresta a partir do estado em que o integrador trabalha. Medido em `T-053`:

    node research/ferramentas/tarefas.js transition --root research/tarefas --id T-053 \
      --status bloqueada --oportunidade OP-249 --ator saneamento-b --reason "..."
    [INVALID_TRANSITION] em_conformidade -> bloqueada nao permitido.

O defeito formal que motivou a chamada tambem foi medido: 65/65 fontes do bundle conferem,
mas a entrega tem 53 arquivos, 51 fora da allowlist; `validate-outbox` recusa
`codigo/gate_orbitas_s1_311.js` e `tabelas/gate_orbitas_s1_311.csv` com `OUTBOX_DENIED`.
Esses arquivos sao o artefato de validacao e a saida reproduzivel exigidos pelo pacote minimo.

## Por que vale

As tres saidas aparentes sao todas incorretas: concluir contorna `OP-249`; devolver para o
executor nao conserta a allowlist do bundle; falhar transforma defeito formal de montagem em
resultado cientifico negativo. A saida escrita no papel existe justamente para tirar a tarefa
da fila de rito e entrega-la a quem pode corrigir o processo. Sem a aresta, `T-053` permanece
em `em_conformidade` e volta a consumir rodadas de integrador sem que nenhum deles tenha
autoridade para resolver a causa.

## Custo estimado

Baixo no codigo: permitir `em_conformidade -> bloqueada` sob a porta ja existente que exige
`--oportunidade`. Medio na decisao, porque a mudanca deve preservar a alternativa distinta de
devolver defeito que vive na propria outbox e deve manter a separacao entre executor, critico
e integrador.

## Critério de morte

Com uma tarefa em `em_conformidade`, a transicao para `bloqueada` com uma oportunidade aberta
passa e o despertar seguinte deixa de servi-la a `revisor-integrador`; a mesma chamada sem
`--oportunidade` continua recusada por `BLOQUEIO_SEM_ACHADO`. O conserto falha se qualquer uma
dessas duas propriedades nao ocorrer.

## Busca de duplicata

Busca por `em_conformidade`, `bloqueada`, `INVALID_TRANSITION` e `defeito formal` encontrou:

- `OP-081`, encerrada, mesma forma em `em_revisao`; a decisao registra expressamente que
  **nao** acrescentou `em_conformidade` aos estados bloqueaveis;
- `OP-096`/`OP-077`, encerradas, criaram a rota de devolucao para conserto na outbox, nao a
  rota de bloqueio para defeito no bundle ou ferramenta;
- `OP-249`, aberta, e a causa formal medida em `T-053`, nao a aresta ausente.

Nenhuma cobre a saida prescrita ao integrador para defeito externo a outbox.

## Evidencia consolidada em 2026-08-25

`OP-404` mediu a segunda razao para a mesma aresta: ao corrigir a memoria singular de atores
de `OP-220`, `T-052` passa a recusar os tres atores da agenda em
`em_conformidade -> concluida`. Sem `em_conformidade -> bloqueada`, o conserto de separacao
troca uma violacao por uma tarefa sem ator elegivel. Assim, esta OP e condicionante do patch
de `OP-220`: a memoria plural nao deve entrar sem a saida lateral ja prescrita ao integrador.

A ocorrencia de `T-053` mede defeito formal externo a outbox; a de `T-052` mede esgotamento
de atores. Os gatilhos diferem, mas a lacuna e o conserto sao unicos: permitir a aresta sob
a porta existente que exige `--oportunidade`, sem transformar bloqueio em conclusao, falha
cientifica ou devolucao ao executor.

## Decisão

**Encerrada em 2026-08-25.** `tarefas.js` agora permite
`em_conformidade -> bloqueada` pela mesma porta que exige `--oportunidade`; sem a OP a
transicao continua falhando com `BLOQUEIO_SEM_ACHADO`. A regressao `OP-354` confirmou ainda
que a tarefa bloqueada deixa de voltar como `revisor-integrador` e passa a ordem de
destrave ao `diretor`. A suite completa passou com 66/66 testes.
