---
id: research.projecao.fila-zeladoria
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Fila de zeladoria

> Projecao regeneravel por `node research/ferramentas/zeladoria.js fila`. Nao edite.

**Abertas: 2.** Esta fila termina toda rodada em zero — ver
[[research/governanca/papeis/zelador.md]].

| item | alvo do conserto | titulo |
|---|---|---|
| Z-082 | `revisao-critica.js` | preflight avisa que RC-T-195 mudou fora do protocolo: arquivo vivo tem sha256 4eb84d5ea50a (bruto e LF iguais) e o log tem uma unica entrada de criacao com digest_depois 5d3a4c8a6415; mesmo mecanismo de OP-744 (corpo preenchido apos revisao-critica.js criar sem entrada) |
| Z-083 | `despertar.js` | despertar.js cunha a lease de veredito de em_revisao para o segundo ator que acorda, nao para quem abriu em_revisao: em T-197 agente-3 abriu em_revisao (evento 000008, 01:44:34Z) e criou RC-T-197 as 01:46:04Z, e agente-1 recebeu a lease de veredito as 01:46:05Z, o que impede agente-3 de fechar o degrau sem o token de agente-1 |

## Fechadas: 81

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
