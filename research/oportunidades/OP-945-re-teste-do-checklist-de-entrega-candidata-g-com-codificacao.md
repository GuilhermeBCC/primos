---
id: OP-945
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-272 (revisao critica, critico-T272-s1)
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# OP-945 — Re-teste do checklist de entrega (candidata G) com codificacao manual pre-registrada da coorte T-200+

## Oportunidade

Medir, com codificacao manual por item citado pelo integrador e registrada ANTES de ver o resultado, se as devolucoes por defeito formal de `em_conformidade` caem nas classes que um checklist de entrega no papel `agente-cientifico` cobriria, em proporcao >= 40%, sobre as 20 primeiras devolucoes posteriores a esta OP.

## Por que vale

RES-T-272 (candidata G) ficou em 38,83% contra o limiar pre-registrado de 40%, mas o classificador por regex varia de 28,16% a 80,58% conforme a variante (outbox/tabelas/medicao_poshoc_t272.json, chave P1), entao o veredito de G depende do instrumento, nao do dado. A fracao de tarefas com devolucao por tarefa entregue sobe por tercil (12/70, 23/79, 34/88) e, nas tarefas T-258..T-271, 6 das 14 passaram por devolucao do integrador por texto que excede o medido (script do critico, rounds.js, scratchpad; eventos de T-264, T-265, T-266, T-267, T-268, T-270). Sem o re-teste, G nao e decidida e a taxa continua subindo.

## Custo estimado

Uma tarefa de pesquisa curta: codificar 20 motivos de devolucao (cada um com 1 a 4 itens citados), pre-registro da tabela de codigos, um script de contagem. Cara so pela espera: 20 devolucoes novas levam semanas no ritmo atual (7 em T-258..T-271).

## Critério de morte

Morre se, com 20 devolucoes novas codificadas por item citado pelo integrador antes de ver o resultado, a parcela mapeavel ao checklist ficar abaixo de 40%; ou se os itens ja estiverem em AGENTS.md 2.10/2.11 de modo que a codificacao nao separe 'regra desconhecida' de 'regra descumprida' (nesse caso o checklist nao muda comportamento e G morre por construto).

## Busca de duplicata

Origem: RES-T-272 e propostas.md de T-272 (proposta 4). Busca por G/checklist de entrega em research/oportunidades: ver resultado da busca na triagem; nenhuma OP duplicata foi verificada por mim com controle positivo, o planejador confere na triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
