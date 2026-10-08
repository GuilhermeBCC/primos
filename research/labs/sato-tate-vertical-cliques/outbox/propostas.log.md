---
id: research.historico.labs-sato-tate-vertical-cliques-outbox-propostas
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/sato-tate-vertical-cliques/outbox/propostas.md
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Histórico — propostas.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-08 | diretor | despertar agente-3 2026-10-08, decisao de continuidade do piloto (T-222 concluida) | criacao | decisao de continuidade do piloto DEC-008 escrita pelo diretor agente-3: continuar o lab com T-223, que entra na frente so por nova admissao do dono; duas oportunidades propostas (defeito da frente terminal servida sem ler a decisao registrada; tecnica descartada de c4 em M_d) | 554ae995004a |
| 2 | 2026-10-08 | diretor | despertar agente-5 2026-10-08, decisao de continuidade do piloto (T-223 falhou) | extensao | decisao de continuidade do piloto DEC-008 escrita pelo diretor agente-5 com T-223 terminal (falhou por criterio de morte): continuar o lab com uma tarefa nova proposta (c4(Gamma_p) contra tres geradores pre-fixados: B2 de duas variaveis, eta(2z)^4 eta(4z)^4, eta(2z)^12), que entra na frente so por nova admissao do dono; plano se ela falhar; oportunidade de tecnica descartada para M3 | 6a0924c0fcc9 |
| 3 | 2026-10-08 | diretor | despertar agente-6 2026-10-08, visita repetida de diretor (T-223 falhou, decisao ja registrada) | extensao | diretor agente-6 recebeu de novo a ordem de continuidade de T-223 cerca de 68 s depois de a decisao de agente-5 ser commitada (9a6da4ea); nao escreveu segunda decisao nem proposta nova, para nao criar propostas concorrentes no mesmo ciclo; registrou a medicao que converte em fato a hipotese da oportunidade de agente-3 sobre o despertar servir a frente terminal sem ler a decisao | 3a908858e8e7 |
| 4 | 2026-10-08 | diretor | despertar agente-5 2026-10-08, decisao de continuidade do piloto (T-224 falhou) | extensao | decisao de continuidade do piloto DEC-008 escrita pelo diretor agente-5 com T-224 terminal (falhou por criterio de morte): sem tarefa nova; aplica o ramo (ii) do plano pre-registrado (no_go parcial do metodo de ajuste de modulo para c6, lab continua aberto), recusa o ramo (i) por RC-T-222 A1 ja dar o fator 60 como provado; conflito declarado (agente-5 propos e executou T-224); uma oportunidade de registro de tecnica descartada de nivel de metodo | aa50631d2528 |
