---
id: Z-083
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: despertar.js
origem: T-197, rodada de agente-1 em 2026-09-25
ator_fechamento: agente-2
op: OP-777
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Z-083 — despertar.js cunha a lease de veredito de em_revisao para o segundo ator que acorda, nao para quem abriu em_revisao: em T-197 agente-3 abriu em_revisao (evento 000008, 01:44:34Z) e criou RC-T-197 as 01:46:04Z, e agente-1 recebeu a lease de veredito as 01:46:05Z, o que impede agente-3 de fechar o degrau sem o token de agente-1

## O que esta errado

A aquisicao da lease de veredito so acontece no `--reservar` de quem RECEBE a ordem ja em `em_revisao` (`research/ferramentas/despertar.js:1721-1731`, lido); a aresta `resultado_entregue -> em_revisao`, reservada por quem vai emitir o parecer, nao cunha lease nenhuma. Medido em T-197: `grep criado_em research/tarefas/T-197/eventos/000008*` -> `2026-09-25T01:44:34.930Z` (ator agente-3); `ls -la --time-style=full-iso research/revisoes/RC-T-197-*` -> parecer de agente-3 criado `01:46:04.216Z`; `cat research/tarefas/T-197/lease/veredito/*/lease.md` -> `owner: agente-1`, `criada_em: 2026-09-25T01:46:05.208Z`. Enquanto a lease de agente-1 vive, `tarefas.js` exige o token e o mesmo `--ator` para fechar o degrau (DESPERTAR.md secao 2), entao quem abriu e ja escrevia o parecer fica impedido, e o segundo ator recebe trabalho duplicado. Nesta rodada agente-1 liberou a propria lease de veredito (`lease.js release`) em vez de julgar em paralelo.

## O menor conserto

Ao reservar a aresta `resultado_entregue -> em_revisao`, cunhar na mesma chamada a lease de veredito da visita nova (`diretorioLeaseVeredito(directory, 'em_revisao', atualizado_em_da_transicao)`) em nome de quem reservou, e devolver o token na ordem. Mexe em `despertar.js` e no contrato de ordem; se couber so a zelador decidir, e um ato; se pedir desenho, promover.
