---
id: OP-1096
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-120
papel_alvo: diretor
criado_em: 2026-12-20
atualizado_em: 2026-12-21
---

# OP-1096 — escada de despertar.js: bloqueada de causa viva e servida ao diretor sem freio por visitas sem efeito (T-220 recebeu 11 ordens por OP-849; T-215 ficou sem ser servida)

## Oportunidade

A faixa de bloqueada de causa viva da escada de `research/ferramentas/despertar.js` (linha 1502, `bloqueadasElegiveis(...).filter((b) => !b.causa.caiu)` seguida de `servirBloqueada(... bloqueadas[0])`) nao tem freio por visita sem efeito: a mesma tarefa volta a todo diretor inedito enquanto a causa seguir viva. **Enunciado falseavel:** com atores sempre ineditos, a mesma `bloqueada` com causa viva e servida a mais de `ATORES_ANTES_DE_ESCALAR` (=2, linha 342) diretores sem transicao e sem mudanca da OP de bloqueio.

Promovida de `Z-120` (e duplicada em `Z-121` por engano de roteamento do `criar`): o conserto proposto escolhe N, a condicao de retorno (mudanca de estado da OP exige gravar o estado da OP na visita, hoje `tentativas.jsonl` guarda so `ator` e `estado`) e o destino da tarefa retirada da faixa, o que e decisao de desenho da escada, nao conserto de um ato.

## Por que vale

Evidencia do item de origem: no workflow wf_f7b1c4a5-0fe as ordens 20 a 30 (sub-wf1210-20..30) serviram "diretor em T-220, bloqueada por OP-849", cada uma mantendo bloqueada e escrevendo entrada de historico de OP-849 com o mesmo resultado, enquanto T-215 (em contexto_pronto) nao era servida. Conferido nesta rodada: `grep -c sub-wf1210 research/tarefas/T-220/tentativas.jsonl` devolve 9 linhas (nao 11; as 9 estao todas em `"estado":"bloqueada"`). Sem o freio, uma OP bloqueante de longa vida sequestra a faixa de diretor e esfomeia as tarefas abaixo.

Mesmo desenho ja medido e nunca resolvido: `OP-581` (degrau 13 sem freio, 35 rodadas sobre T-080; estado `sem_desfecho`, o conserto derivou para T-189, hoje `bloqueada`) e `OP-632` (ausencia de freio e desenho de varias faixas; `aceita`, sem tarefa).

## Custo estimado

Pequeno no codigo (filtro sobre `atoresQueBateram(dir,"bloqueada")` ja usado em `pareceresQueTravam` e `freioDoParecer`, mais teste), mas a retirada da faixa pode deixar a tarefa sem servidor ate a causa mudar, e a condicao de retorno por mudanca da OP exige campo novo na telemetria. Pode tocar `FLUXO.md` (descricao da escada), logo nivel 2.

## Critério de morte

Morre se, reproduzida a corrida em raiz sintetica com 3 atores ineditos sobre uma bloqueada de causa viva, a segunda faixa em diante ja deixar de servir a mesma tarefa (freio existente que a leitura nao viu), ou se `OP-632`/T-189 entregarem freio que cubra a faixa.

## Busca de duplicata

Lido (sem comando de ausencia): `OP-581` e `OP-632` tratam o mesmo desenho; `OP-632` e `aceita` e a propria morte dela declara quando vira duplicata de `OP-626`. Busca por abertas com "degrau 13|bloqueada...freio" achou `OP-632` entre outras; nao ha OP aberta especifica da faixa de bloqueada de causa viva por visita sem efeito. Diretor decide se funde em `OP-632`.

## Decisão

**Aceita pelo planejador em 2026-12-20 por `sub-wf1220op-1`.** Encaminhada para `T-331`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
