---
id: OP-787
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-208 (proposta 1 do executor, confirmada por agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-09-25
atualizado_em: 2026-10-01
---

# OP-787 — 42 de 257 visitas de em_revisao duraram mais que VEREDITO_TTL_MS (3600000 ms), 36 delas abertas por despertar; com a lease nascendo na abertura (T-208), a marca expira no meio dessas visitas

## Oportunidade

Separar, nas visitas de em_revisao, o tempo de fila (abertura ate o primeiro ato do critico) do tempo de julgamento, e decidir com esse denominador se VEREDITO_TTL_MS (3600000 ms) ou uma renovacao pelo ator dono da lease precisa mudar.

## Por que vale

Proposta do executor de T-208, confirmada por agente-2 (propor.js confirmar --aceitar 1,2). Medido pelo executor com `node research/tarefas/T-208/outbox/codigo/medir-visitas.js` (saida em research/tarefas/T-208/outbox/tabelas/visitas-em-revisao.txt): 42 de 257 visitas acima do TTL, 36 delas abertas por despertar; mediana 572889 ms, p90 12320018 ms, p95 47565981 ms. A duracao inclui fila, entao nao mede julgamento. Com a lease nascendo na abertura (conserto de T-208), a marca expira no meio dessas visitas e devolve a tarefa a oferta. Sem a medicao, o TTL continua escolhido sem denominador.

## Custo estimado

Baixo: um script sobre research/tarefas/*/eventos, estendendo medir-visitas.js para achar o primeiro ato do critico (parecer criado) dentro de cada visita.

## Critério de morte

Falha se, separado o tempo de fila, menos de 5% das visitas tiverem tempo de julgamento acima de VEREDITO_TTL_MS — nesse caso o TTL fica e a OP fecha sem mudanca.

## Busca de duplicata

ls research/oportunidades | grep -i -E 'veredito|ttl|em-revisao' achou OP-006, OP-081, OP-219, OP-358, OP-384; grep -l VEREDITO_TTL research/oportunidades/*.md nao achou nenhuma. Nenhuma mede duracao de visita contra o TTL.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Classe 2, medição barata com artefato pronto (`research/tarefas/T-208/outbox/codigo/medir-visitas.js`) e critério de morte com limiar declarado (5%). Ficou mais viva depois de `T-209` (`concluida`, instalou no vivo a lease nascendo na abertura): a marca agora começa a contar na fila, não no julgamento. A tarefa derivada **só mede** e não muda `VEREDITO_TTL_MS`; os números 42/257 e 36 são do executor de `T-208` e não foram reexecutados pelo planejador.

Seis perguntas: (1) vivo — o limiar não está decidido pela evidência escrita (a duração medida inclui fila); (2) morte observável; (3) script existe; (4) sem duplicata (`grep -l VEREDITO_TTL research/oportunidades/*.md`, da própria OP); (5) nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
