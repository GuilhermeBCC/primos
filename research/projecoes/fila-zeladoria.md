---
id: research.projecao.fila-zeladoria
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# Fila de zeladoria

> Projecao regeneravel por `node research/ferramentas/zeladoria.js fila`. Nao edite.

**Abertas: 14.** Esta fila termina toda rodada em zero — ver
[[research/governanca/papeis/zelador.md]].

| item | alvo do conserto | titulo |
|---|---|---|
| Z-099 | `validar.js` | Guardas de superficie T-242: ligar a validar.js ou transicao; norma FONTES-E-ESCRITA e AGENTS.md secao 3 ainda dizem sem guarda |
| Z-100 | `tarefas.js` | Tarefa criada por tarefas.js create a partir de OP aberta, sem decisao do planejador nem vinculo em_tarefa (caso OP-941/T-268) |
| Z-101 | `tarefas.js` | Frequencia do descompasso entre OP aceita e tarefa criada por tarefas.js create (completa Z-100) |
| Z-102 | `tarefas.js` | tarefas.js grava titulo com ' #' no evento de criacao e a leitura o trunca como comentario: a cadeia de eventos reprova com Hash invalido no evento 1 (T-282, 1a tentativa) |
| Z-103 | `tarefas.js` | Quanto da latencia de tarefas.js transition e pareceresEm, e se vale restringir a varredura a research/revisoes |
| Z-104 | `validar.js` | validar.js nao confere se o alvo (wikilink) do front matter de um dossie resolve |
| Z-108 | `MANIFESTO.md` | saidasDoContrato compara MANIFESTO.md com caixa e pode liberar nome que o contrato manda nao entregar ou nome reservado do Windows |
| Z-110 | `validar.js` | copia por git archive converte EOL das copias de fonte externa e faz validar.js falhar na copia (fontes-t225) |
| Z-111 | `AGENTS.md` | DEC-009 secao 4 nao chegou aos textos que mudou: DEC-006, protocolo de oportunidades e OP-670 dizem que norma e do dono e citam DEC-009 zero vezes; AGENTS.md nao diz de forma direta que toda regra muda pelo fluxo |
| Z-112 | `AGENTS.md` | DEC-009 secao 4 nao chegou aos textos que mudou: DEC-006, protocolo de oportunidades e OP-670 dizem que norma e do dono e citam DEC-009 zero vezes; AGENTS.md nao diz de forma direta que toda regra muda pelo fluxo |
| Z-113 | `AGENTS.md` | AGENTS.md 2.13: brechas de definicao (area sem literatura x ideia do dono, prazo sem teto, instrumento sem ligacao com 2.5) |
| Z-115 | `brain.js` | O app da raiz (brain.js, server.js, lib/, public/, test/) fica na raiz porque cinco ferramentas do fluxo e dois testes o requerem por caminho relativo; mover para app/ exige tarefa de ferramenta, com parecer |
| Z-116 | `validar.js` | validar.js nao cobra o rastro do ato para arquivada: documento posto em arquivada a mao, com a secao ## Decisao preenchida, passa |
| Z-117 | `validar.js` | o guarda de recusada em validar.js mede a secao ## Decisao com o comentario do template e passa com a secao intocada |

## Fechadas: 103

Ficam listadas para que `promovida` sem oportunidade seja visivel — ver `F6`.

| item | estado | oportunidade |
|---|---|---|
| Z-001 | promovida | `OP-414` |
| Z-002 | resolvida | — |
| Z-003 | resolvida | — |
| Z-004 | resolvida | — |
| Z-005 | resolvida | — |
| Z-006 | resolvida | — |
| Z-007 | resolvida | — |
| Z-008 | resolvida | — |
| Z-009 | resolvida | — |
| Z-010 | resolvida | — |
| Z-011 | promovida | `OP-475` |
| Z-012 | promovida | `OP-477` |
| Z-013 | promovida | `OP-484` |
| Z-014 | promovida | `OP-485` |
| Z-015 | promovida | `OP-487` |
| Z-016 | resolvida | — |
| Z-017 | resolvida | — |
| Z-018 | resolvida | — |
| Z-019 | resolvida | — |
| Z-020 | promovida | `OP-475` |
| Z-021 | resolvida | — |
| Z-022 | promovida | `OP-514` |
| Z-023 | promovida | `OP-531` |
| Z-024 | resolvida | — |
| Z-025 | promovida | `OP-548` |
| Z-026 | resolvida | — |
| Z-027 | resolvida | — |
| Z-028 | promovida | `OP-557` |
| Z-029 | promovida | `OP-563` |
| Z-030 | resolvida | — |
| Z-031 | resolvida | — |
| Z-032 | resolvida | — |
| Z-033 | resolvida | — |
| Z-034 | resolvida | — |
| Z-035 | resolvida | — |
| Z-036 | resolvida | — |
| Z-037 | resolvida | — |
| Z-038 | resolvida | — |
| Z-039 | resolvida | — |
| Z-040 | resolvida | — |
| Z-041 | resolvida | — |
| Z-042 | resolvida | — |
| Z-043 | resolvida | — |
| Z-044 | resolvida | — |
| Z-045 | resolvida | — |
| Z-046 | resolvida | — |
| Z-047 | promovida | `OP-581` |
| Z-048 | resolvida | — |
| Z-049 | resolvida | — |
| Z-050 | promovida | `OP-601` |
| Z-051 | resolvida | — |
| Z-052 | promovida | `OP-619` |
| Z-053 | promovida | `OP-632` |
| Z-054 | resolvida | — |
| Z-055 | promovida | `OP-639` |
| Z-056 | resolvida | — |
| Z-057 | promovida | `OP-643` |
| Z-058 | resolvida | — |
| Z-059 | promovida | `OP-649` |
| Z-060 | resolvida | — |
| Z-061 | promovida | `OP-667` |
| Z-062 | promovida | `OP-666` |
| Z-063 | resolvida | — |
| Z-064 | resolvida | — |
| Z-065 | resolvida | — |
| Z-066 | resolvida | — |
| Z-067 | promovida | `OP-682` |
| Z-068 | promovida | `OP-690` |
| Z-069 | resolvida | — |
| Z-070 | promovida | `OP-705` |
| Z-071 | resolvida | — |
| Z-072 | resolvida | — |
| Z-073 | resolvida | — |
| Z-074 | promovida | `OP-743` |
| Z-075 | promovida | `OP-743` |
| Z-076 | promovida | `OP-755` |
| Z-077 | promovida | `OP-755` |
| Z-078 | promovida | `OP-756` |
| Z-079 | resolvida | — |
| Z-080 | resolvida | — |
| Z-081 | promovida | `OP-775` |
| Z-082 | resolvida | — |
| Z-083 | promovida | `OP-777` |
| Z-084 | promovida | `OP-783` |
| Z-085 | promovida | `OP-790` |
| Z-086 | resolvida | — |
| Z-087 | resolvida | — |
| Z-088 | promovida | `OP-795` |
| Z-089 | promovida | `OP-809` |
| Z-090 | resolvida | — |
| Z-091 | promovida | `OP-818` |
| Z-092 | promovida | `OP-828` |
| Z-093 | promovida | `OP-829` |
| Z-094 | promovida | `OP-830` |
| Z-095 | resolvida | — |
| Z-096 | resolvida | — |
| Z-097 | resolvida | — |
| Z-098 | promovida | `OP-908` |
| Z-105 | resolvida | `OP-1005` |
| Z-106 | resolvida | — |
| Z-107 | resolvida | — |
| Z-109 | resolvida | — |
| Z-118 | resolvida | — |
