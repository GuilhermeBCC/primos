---
id: T-205
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-205
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se a outbox nao trouxer, com comando e saida, a rodada de preparar-linhagem.js e de recertificar.js sobre fixture contra o gate corrigido de T-186; ou se a redacao proposta para `## Regras da tabela` ainda admitir linha sem `Origem legada` ou sem `Hash legado`; ou se, no instante da entrega, `grep -n "quando .Origem legada. for informada" research/migracao/propriedade.md` nao achar a linha (ja reescrita por outro caminho, e a tarefa perdeu objeto).
criado_em: 2026-09-25T01:45:49.474Z
atualizado_em: 2026-09-25T12:23:39.299Z
---

# T-205 — antes de instalar T-199: conferir os escritores de propriedade.md contra o gate de T-186 e redigir a regra da tabela que muda junto (OP-772, OP-774)

## Objetivo

Numa copia isolada, preparar-linhagem.js e recertificar.js nunca gravam linha de propriedade.md que o gate corrigido de T-186 recuse, e a outbox traz a nova redacao de `## Regras da tabela` (hoje: 'Hash legado ... quando Origem legada for informada') pronta para entrar no mesmo ato da instalacao de T-199.

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-772-*.md e research/oportunidades/OP-774-*.md. As duas sao precondicao da instalacao que T-199 (criada) faz; T-199 nao as cobre (lido o objetivo dela em 2026-09-24). Entradas: research/tarefas/T-186/outbox/codigo/propriedade-corrigido.js (o gate), research/ferramentas/preparar-linhagem.js (writeFileSync em 353, registrarPropriedade), research/ferramentas/recertificar.js (writeFileSync em 132), research/migracao/propriedade.md linha 712 (`grep -n "Hash legado"`, 2026-09-24). Saidas na outbox: (1) fixture por escritor, rodada contra o gate corrigido, com comando e saida; (2) texto novo da linha 712 e a entrada de propriedade.log.md correspondente, como proposta — a escrita no ledger e de quem instala T-199, no mesmo ato. NAO fazer: nao instalar o gate de T-186 (e T-199); nao escrever em research/migracao/propriedade.md nem nos escritores; nao mudar a obrigatoriedade das colunas. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
