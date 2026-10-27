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

**[não-verificado: script fora do repositório]** Números de rodadas e de horas desta OP (2161/1728 rodadas; B 15/7/6 de 195; A 42 de 2161 e 6 de 81; 953/2161 e 246; horas 30 812, 47,66% e 26,89%; 38,8% sem as cinco tarefas) vêm de `rounds.js` (sha256 `64b51730151a5fbb66766f571cd28ea358be44655a18a0c97d07452fe8212ef1`), `hrs.js` (`772f30653b9ab27d78bbc5d440c9492b2c1819097e90df71e376e637cd300020`) e `elig.js` (`7643216306ce37ae89411a83b4fb6bb94cea17f14d0f836eb0c17f8f7da96cf4`), em `C:UsersguilhAppDataLocalTempc272`, não versionados: nem `FONTES-E-ESCRITA.md` nem o schema de revisões admitem anexo de código a parecer. Por AGENTS.md §2.4 não sustentam nada até alguém versionar o script; o que sustenta os vereditos sem eles é o que o cientista publicou (A 42 teto; B 195 transições, 169 em ≤300 s) e a leitura de `tarefas.js`. Divergência 44 × 42: `rounds.js` conta as devoluções com `crit_fechou_sem_bloq=true` (44) e não filtra `repasse=true`; `elig.js` filtra os dois e dá 42 (o valor usado aqui e igual a `A.elegiveis` de `medicao_t272.json`; as 2 a mais têm fechamento do crítico sem bloqueante mas sem sinal de repasse).


RES-T-272 (candidata G) ficou em 38,83% contra o limiar pre-registrado de 40%, mas o classificador por regex varia de 28,16% a 80,58% conforme a variante (outbox/tabelas/medicao_poshoc_t272.json, chave P1), entao o veredito de G depende do instrumento, nao do dado. A fracao de tarefas com devolucao por tarefa entregue sobe por tercil (12/70, 23/79, 34/88) e, nas tarefas T-258..T-271, 6 das 14 passaram por devolucao do integrador por texto que excede o medido (script do critico, rounds.js, scratchpad; eventos de T-264, T-265, T-266, T-267, T-268, T-270). Sem o re-teste, G nao e decidida e a taxa continua subindo.

## Custo estimado

Uma tarefa de pesquisa curta: codificar 20 motivos de devolucao (cada um com 1 a 4 itens citados), pre-registro da tabela de codigos, um script de contagem. Cara so pela espera: 20 devolucoes novas levam semanas no ritmo atual (7 em T-258..T-271).

## Critério de morte

Morre se, com 20 devolucoes novas codificadas por item citado pelo integrador antes de ver o resultado, a parcela mapeavel ao checklist ficar abaixo de 40%; ou se os itens ja estiverem em AGENTS.md 2.10/2.11 de modo que a codificacao nao separe 'regra desconhecida' de 'regra descumprida' (nesse caso o checklist nao muda comportamento e G morre por construto).

## Busca de duplicata

Origem: RES-T-272 e propostas.md de T-272 (proposta 4). Busca por G/checklist de entrega em research/oportunidades: ver resultado da busca na triagem; nenhuma OP duplicata foi verificada por mim com controle positivo, o planejador confere na triagem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
