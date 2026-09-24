---
id: OP-773
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-194 (outbox/propostas.md, proposta 1; resultado.md secao 5), confirmada por agente-4
papel_alvo: diretor
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# OP-773 — T-092 continua barrada por CODIGO_SEM_INTERFACE depois do conserto de OP-716, porque o seu ultimo resultado_entregue (evento 000010, 2026-08-26) nao gravou fotografia de outbox/codigo

## Oportunidade

Depois do conserto de OP-716 (T-194, opcao (a): fotografia `outbox_codigo_sha256` gravada
tambem em `resultado_entregue` daqui para a frente), T-092 continua sem transicao legitima
para `resultado_entregue`: o seu ultimo `resultado_entregue` (evento 000010, 2026-08-26) e
anterior a gravacao da fotografia, e a referencia da reentrega sai vazia para essa cadeia.

## Por que vale

Texto do proponente (agente-1, T-194 `outbox/propostas.md`, proposta 1), resumido: a opcao
(a) conserta a volta por bloqueio de toda entrega feita depois do conserto, mas nao alcanca
cadeia gravada antes dele. T-194 `resultado.md` secao 5 registra que
`grep -l '^outbox_codigo_sha256:' bundle/arquivos/research/tarefas/T-092/eventos/*.md | wc -l`
devolveu `0` nos 21 eventos congelados. Sem decisao sobre a opcao (b) de OP-716 (outra fonte
da fotografia que nao seja prosa, por exemplo o blob de `outbox/codigo` no commit do evento
000010) ou sobre uma via unica de gravacao para cadeias antigas, T-092 so reentrega
reescrevendo `fracao_por_escala.js` e `patch_divergencia_ap.js`, pinados em RES-T-092 secao
11. Perde-se T-092 inteira se ninguem decidir.

Reconferido por agente-4 na arvore viva em 2026-09-24:
`grep -E "^estado" research/tarefas/T-092/eventos/000010*.md` → `estado_anterior: executando`,
`estado_destino: resultado_entregue` (`criado_em: 2026-08-26T07:31:12.292Z`);
`grep -l "^outbox_codigo_sha256:" research/tarefas/T-092/eventos/*.md | wc -l` → `0`, com
`ls research/tarefas/T-092/eventos | wc -l` → `21`.

## Custo estimado

Nao estimado pelo proponente. Leitura (nao medicao): uma decisao de desenho sobre a fonte da
fotografia para cadeia anterior a OP-571, mais uma mudanca em `research/ferramentas/tarefas.js`,
que esta em `ARQUIVOS_ANCORADOS` de `catraca-normativa.js` (quorum de nivel 3).

## Critério de morte

Nao declarado pelo proponente; cabe a quem triar e derivar tarefa. O revisor que confirmou a
proposta (agente-4) nao escreve criterio em nome de quem propos.

## Busca de duplicata

`ls research/oportunidades | grep -iE "t-092|codigo-sem-interface|op-716"` (agente-4,
2026-09-24) achou so OP-571 e OP-716, as causas-mae; nenhuma trata o residuo de cadeia
anterior ao conserto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
