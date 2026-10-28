---
id: OP-958
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-274 outbox/propostas.md, confirmada por critico-T274-s1 (RC-T-274)
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# OP-958 — Variante de T-274: o critico que devolveu por em_revisao reabre o proprio conserto (relaxa separacao; norma de nivel DEC-010)

## Oportunidade

Mudar a guarda de `exigirSeparacao` (`research/ferramentas/tarefas.js`, `devolveram.includes(ator)` para `status==="em_revisao"`) para contar como devolvedores apenas os de `em_conformidade -> devolvida`, de modo que o critico que devolveu por `em_revisao -> devolvida` citando RC-T-NNN proprio possa abrir o `em_revisao` da volta seguinte, reduz uma ordem de integrador por ciclo sem exigir segundo critico em 23 dos 29 casos. Hipotese, nao medida de ganho em producao.

## Por que vale

RES-T-274 (`node research/tarefas/T-274/outbox/codigo/medir_aresta_t274.js`, reproduzido em RC-T-274): G=29 devolucoes do integrador que o critico poderia ter feito, X=23 em que o mesmo critico reabriu depois, X/G=0.793. A aresta A foi rejeitada pela regra pre-registrada porque a guarda do devolvedor exigiria segundo critico; sem esta OP a rejeicao parece fechar a rota quando fecha so a versao com a guarda atual. Esta variante e MUDANCA DE NORMA de separacao: so entra pelo quorum de DEC-010 (`research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md`); nem esta OP nem RC-T-274 autorizam editar `tarefas.js`. RC-T-274 nota que X mede restricao de identidade, nao atraso, e que as identidades de critico sao por tarefa (`critico-T270-s1`), o que reduz o custo real de um segundo critico; o ganho e -1 ordem de integrador por caso.

## Custo estimado

Pequeno em codigo (um filtro de origem em uma chamada de `atoresDe`), alto em norma: toca a separacao entre merito e rito, nivel DEC-010, e exige testes de separacao e revisao da catraca normativa (`node research/ferramentas/catraca-normativa.js`).

## Critério de morte

Morre se, com a variante pre-registrada (o devolvedor por em_revisao pode abrir em_revisao da volta seguinte so quando a devolucao dele citou RC-T-NNN proprio; o quorum de concluida e o integrador seguem como estao), o teste de separacao da suite aceitar qualquer caso que hoje e recusado fora desse recorte, ou se a contagem de G sobre as 42 elegiveis (`medir_aresta_t274.js`) ficar abaixo de 18.

## Busca de duplicata

`grep -l reabr research/oportunidades/OP-*.md` (grep sem -i/-F, motor do shell do ambiente) listou o que esta acima; nenhuma trata da guarda do devolvedor por em_revisao nem de T-274. Controle positivo nao rodado: busca de duplicata de triagem, nao afirmacao de ausencia.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
