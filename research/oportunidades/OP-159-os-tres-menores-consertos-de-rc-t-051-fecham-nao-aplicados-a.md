---
id: OP-159
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-051
papel_alvo: revisor-critico
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-051/bundle/arquivos/research/governanca/protocolos/melhoria-continua.md@2d7584ef7c63
  - research/tarefas/T-051/outbox/auditoria-fidelidade-stv-s2.md@b9b434f03663
atualizado_em: 2026-08-31
---

# OP-159 — os tres menores consertos de RC-T-051 fecham nao aplicados: a auditoria integrada afirma que a linha 81 foi consumida e barrada pela mesma janela, e o 62 pre-registrado vira 63 sem reconciliacao no texto

## Oportunidade

Um parecer de severidade `menor` que prescreve consertos nomeados fecha a tarefa sem que
ninguem os aplique, porque `menor` nao barra a integracao e nao existe degrau entre
`em_conformidade` e `concluida` onde o conserto caiba — logo o texto defeituoso e integrado
junto com a entrega correta.

Medido em T-051: `RC-T-051` listou tres consertos de texto na secao "Menor conserto", todos
em `research/tarefas/T-051/outbox/auditoria-fidelidade-stv-s2.md`, e a tarefa fechou com os
tres por aplicar. Os defeitos que sobrevivem no documento:

1. **contradicao interna sobre a linha 81** — a §4 afirma que a ferramenta resolveu o
   `Status:` vazio da linha 78 pelo valor da linha 81, e a §4.1(3) lista a mesma linha 81
   entre as que a janela de 80 linhas barrou. A linha nao pode ter sido consumida e barrada;
2. **numero pre-registrado substituido sem reconciliacao** — `tarefa.md` pre-registra 62
   declaracoes casadas (herdado de `RC-T-038`), a entrega grava 63, e o texto nao nomeia qual
   e a nova. `RC-T-051` fechou a conta por fora (a nova e `status_global: PASSOU`, L59, e a
   entrada de valor vazio deixou de existir), mas a conta esta no parecer, nao no documento
   integrado;
3. **quarta prova medida ausente da §4.1** — o descarte de `nivel_rigor: R3` (L58) nao consta
   entre as provas do que o vocabulario nao ve, e o item 2 (`traco_cubico` L99) segue
   classificado como caso de vocabulario quando o arquivo tem 113 linhas e a janela sozinha
   ja explica a ausencia.

## Por que vale

O achado 2 de `RC-T-038` era exatamente "enuncie o criterio 4 pelo que ele mede". `RC-T-051`
mediu que a **forma** foi consertada e o **numero** reincidiu num lugar novo. Se o ciclo
fecha sem aplicar o conserto, a terceira geracao do lote vai reencontrar a mesma familia de
defeito, que e o que `melhoria-continua.md` existe para impedir.

O que se perde ao nao fazer: um documento na cadeia de procedencia de 22 entidades
`preparada` afirma duas coisas incompativeis sobre a mesma linha. Nada de numerico depende
dele — o corpo dos 22 e verbatim e os digests conferem — mas quem for promover o lote a
`migrada` lera esta auditoria como evidencia de fidelidade, e ela se contradiz em §4 contra
§4.1(3).

**Nao e o mesmo que `OP-158`**, que trata do extrator (`preparar-linhagem.js` levar L59 e
descartar L58). Aqui o objeto e o texto ja entregue e a ausencia de degrau para consertar
texto sem reexecutar ferramenta.

## Custo estimado

Baixo para o conserto pontual: tres edicoes de texto, nenhuma exigindo reexecutar
`preparar-linhagem.js` nem tocar os 22 preparados. O que a torna cara e a pergunta de
processo atras dela — se `menor` com conserto prescrito precisa de um degrau proprio, ou se
o conserto deve ser condicao de `concluida` quando o parecer o nomeia. Essa parte e decisao
de fluxo, nao edicao.

## Criterio de morte

A tarefa derivada falha se, aberto `outbox/auditoria-fidelidade-stv-s2.md`, a §4.1(3) nao
listar mais a linha 81 **e** a §4 nao trouxer a reconciliacao 62 -> 63 nomeando
`status_global: PASSOU` (L59) — isto e, se as edicoes forem dadas por feitas sem estarem no
arquivo. Falha tambem se o conserto exigir reexecutar a ferramenta, porque entao a premissa
de que sao tres edicoes de texto estava errada e o custo acima nao vale.

## Busca de duplicata

Buscado por `RC-T-051`, `menor conserto`, `auditoria-fidelidade`, `linha 81` e
`residuo-de-conserto` na fila de oportunidades. Encontradas e descartadas como distintas:
`OP-158` (o extrator descartar L58, registrada pelo proprio `RC-T-051` e explicitamente
declarada ali como *nao* condicao do parecer); `OP-100` (parecer bloqueante nao reavaliado
quando a causa cai fora da tarefa — trata de bloqueante estagnado, nao de menor nao
aplicado); `OP-080` (a negativa falsa do transcritor, fechada e verificada em T-051).
Nenhuma cobre "menor com conserto prescrito fecha sem aplicacao".

## Decisão

**Encerrada em 2026-08-31.** Aplicadas as 3 edicoes de texto prescritas por RC-T-051 (Menor conserto) em research/tarefas/T-051/outbox/auditoria-fidelidade-stv-s2.md: (1) 4.1 item3 -- removida linha 81 da lista de linhas barradas pela janela (81 foi consumida para resolver L78, nao barrada) e nota qualificando a frase do criterio 4 na secao 4; (2) secao 4 -- frase reconciliando 62 (pre-registrado) -> 63, nomeando status_global:PASSOU (L59) como a nova declaracao; (3) 4.1 -- acrescentado nivel_rigor:R3 (L58) como quarta prova medida, e item 2 (traco_cubico L99) reclassificado como caso de janela (113 linhas, L99 fora das 80 primeiras). Nenhuma reexecucao de preparar-linhagem.js, so texto.
