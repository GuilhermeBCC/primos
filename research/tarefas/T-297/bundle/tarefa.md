---
id: T-297
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-297
estado_operacional: montando_contexto
papel: agente-cientifico
lab: LAB-P007-LEI-PARABOLICA-R3
classe: pesquisa
prioridade: 3
criterio_de_morte: abandona se, em `N ≥ 1e13`, `S_sq/√N` ficar a mais de 3 % de `−ζ(1/2)(Σ√θ_j − 1)` em algum caso com o erro não decrescente em log-log, ou se `S_sf/√N` não convergir.
criado_em: 2026-11-24T13:18:05.476Z
atualizado_em: 2026-12-10T20:36:35.397Z
---

# T-297 — decomposição S_sq e S_sf em C(n,k) e multinomial com k fixo

## Objetivo

medir `S_sq/√N` e `S_sf/√N` para `C(N,k)` com `k = θN` (θ ≠ 1/2) e multinomiais, e testar se `S_sf/√N → (k−1)/2`-análogo e `S_sq/√N → −ζ(1/2)(Σ√θ_j − 1)`, em ≥ 5 escalas e ≥ 20 amostras por escala.

## Instrucoes

Proposta pelo executor de T-291, confirmada por critico-t291. Motivo declarado: `RES-T-291` §5 só mediu θ = 1/2; a decomposição é barata e separa a parcela de ζ(1/2) da parte de paridade (H1). CRITERIO DE MORTE: abandona se, em `N ≥ 1e13`, `S_sq/√N` ficar a mais de 3 % de `−ζ(1/2)(Σ√θ_j − 1)` em algum caso com o erro não decrescente em log-log, ou se `S_sf/√N` não convergir. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
