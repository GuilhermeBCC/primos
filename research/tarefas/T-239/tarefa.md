---
id: T-239
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-239
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: a tarefa falha se o sucessor errar a_p em mais de 0 primos da faixa contra a forca bruta, ou se a auditoria nao conseguir determinar para nenhum artefato consumidor se usou compute_ap_fast (fonte: saidas dos scripts da outbox)
criado_em: 2026-10-12T19:33:30.082Z
atualizado_em: 2026-10-13T15:38:28.629Z
---

# T-239 — OP-899: compute_ap_fast erra a_p (guarda -c[0]); conserto em sucessor e auditoria dos resultados que usaram o a_p

## Objetivo

produzir sucessor de compute_ap_fast (fontes-legadas/.../m2_ec_fast.cpp) com a guarda -c[0] corrigida, medir a_p contra contagem de pontos por forca bruta em todos os primos p = 1 mod 3 com 13 <= p < 30000 (antes/depois, com cornacchia original e cornacchia_v2 de research/evidencias/cornacchia-v2.cpp), e listar os artefatos do projeto (claims, dossies, tabelas, scripts) que consumiram a_p desse programa, classificando cada um como afetado | nao-afetado | indeterminado

## Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Origem: OP-899 (ler inteira); diagnostico em RC-T-235 achado 1 e em research/tarefas/T-235/. fontes-legadas nao se edita: sucessor na outbox, integrador coloca em research/evidencias/. Ground truth antes de medir; g++ disponivel; python nao. NAO retratar claim: o que for afetado vira proposta. Scratchpad so na pasta temporaria do sistema, nunca dentro do repositorio.
