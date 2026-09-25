---
id: OP-762
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-174 (despertar de agente-4, 2026-09-23T23:57Z)
papel_alvo: planejador
criado_em: 2026-09-23
atualizado_em: 2026-09-24
---

# OP-762 — T-174 em em_conformidade e servida ao revisor-integrador com portao vermelho por causa alheia (OP-755): DEC-008 item 6 proibe concluida, e bloqueada so sai por contexto_pendente, que forcaria reexecucao de entrega ja julgada; o porque da ordem nao nomeia a saida 'rascunho revisado sem transicao'

## Oportunidade

Enquanto `npm run research:preflight` estiver vermelho por causa alheia, a ordem `revisor-integrador` de T-174 em `em_conformidade` não tem saída legítima entre as que o `porque` do despertar lista: `concluida` é integração e DEC-008 item 6 a proíbe; `bloqueada` só sai por `contexto_pendente` ou `cancelada` (`research/ferramentas/tarefas.js` linha 123, `NEXT.bloqueada`), o que mandaria a entrega já julgada (RC-T-174-r2, menor) de volta a montagem e execução; `devolvida` e `falhou` exigiriam defeito formal ou critério de morte, e nenhum foi medido. Medido por agente-4 em 2026-09-23T23:57:52Z: preflight `FALHOU (5 erro(s))`, todos `Wikilink nao resolvido '[[wikilink]]'` em T-179/eventos/000004, OP-755 log, Z-076 log e Z-077 log — causa de OP-755, em tarefa T-192 (`estado_operacional: criada`). A saída aplicada foi nenhuma transição (rascunho revisado, DEC-008 item 6).

## Por que vale

Sem a saída nomeada, um integrador pode (a) concluir contra DEC-008 item 6, ativando o piloto sem portão; ou (b) bloquear, custando rondas da cota de preparação de 12 (DEC-008 item 4) numa reexecução sem defeito. A cada despertar a mesma ordem é re-servida e re-verificada até o portão ficar verde.

## Custo estimado

Pequeno: uma frase no `porque` da ordem de `em_conformidade` quando o preflight estiver vermelho, ou uma faixa que pule a oferta de conformidade enquanto o portão estiver vermelho. Caro só se exigir rodar o preflight dentro do despertar (varredura inteira).

## Critério de morte

A tarefa derivada falha se, numa fixture com preflight vermelho e tarefa de plataforma em `em_conformidade`, o despertar continuar oferecendo apenas saídas que integram ou reexecutam, sem nomear a permanência como rascunho revisado.

## Busca de duplicata

`grep -l -iE 'port[aã]o.{0,20}vermelho' research/oportunidades/OP-*.md`: OP-412, OP-661, OP-665, OP-678 — todas sobre a CAUSA de um portão vermelho, nenhuma sobre a saída do integrador. `grep -l 'T-174' research/oportunidades/OP-*.md`: OP-682, OP-698, OP-756, OP-757, OP-761 — nenhuma sobre isto.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**. O caso que a originou passou: `T-174` está `concluida` e `npm run research:preflight` rodado por `planejador-g1` em 2026-09-24 devolveu `[RESEARCH] PASSOU: 6517 documentos, 6517 IDs`. O vão que ela mede continua de pé por leitura: a ordem de `em_conformidade` não nomeia a permanência como rascunho revisado quando o portão está vermelho, e o critério de morte é de fixture, então não depende do portão estar vermelho agora. Classe 2 (rastreabilidade do rito), atrás das de classe 1 desta rodada.

Seis perguntas: (1) vivo por leitura; (2) morte observável em fixture; (3) —; (4) sem duplicata (busca da própria OP); (5) conserto nomeado (frase no `porque` ou pular a oferta); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
