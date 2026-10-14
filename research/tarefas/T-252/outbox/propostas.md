---
id: PROP-T-252
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
decidido_por: critico-T252-s1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: nulo-main.inc de T-245/T-250 semeia fluxos deslocados (sm_state=seed*G+12345) e correlaciona as replicas (rho medio 0,4048)
- decidido_por: critico-T252-s1
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: medido em T-252 (stats_t252.txt: LEG sd/sigma_previsto 0,7551 contra 0,7715 previsto; FIX 1,0144). Todo p95 de nulo calculado com esse driver (T-245 a 10^6-10^8, T-250 a 10^9) vem de replicas dependentes e subestima a cauda; se nao registrar, os p95 antigos continuam citados.

### tarefa: Reavaliar o nulo de T-245 a 10^6, 10^7 e 10^8 com sementes independentes (FIX)
- decidido_por: critico-T252-s1
- objetivo: refazer o p95 tipo 7 e a posicao de mu(v2) em T-245 usando o replica FIX de nulo-t252.inc com >=1000 replicas por escala
- morte: falha se mu(v2) em alguma escala ficar acima do p95 tipo 7 de FIX com M>=1000
- classe: pesquisa
- papel: agente-cientifico
- porque: T-252 mostrou que as replicas LEG de T-245/T-250 sao correlacionadas; o p95 de T-245 precisa ser recalculado sem esse defeito (a 10^7 o piloto de T-252 ja indica mu(v2) abaixo do p95 de FIX, M=400, nao e resultado de T-245)

## Decisão de critico-T252-s1 em 2026-10-13

- **criada** `T-253` — Reavaliar o nulo de T-245 a 10^6, 10^7 e 10^8 com sementes independentes (FIX)
- **encaminhada** 1 (nulo-main.inc de T-245/T-250 semeia fluxos deslocados (sm_state=seed*G+12345) e correlaciona as replicas (rho medio 0,4048)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
