---
id: T-044
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-044
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: Localizar o script ou log que produziu 5.38M. Se ele existir e usar ln(10^12), a causa Fabricado fica sustentada e esta oportunidade morre; se usar ln(10^8), a causa declarada esta errada. Se nao existir nenhum dos dois, nenhuma das causas e sustentavel e a coluna Motivo deve dizer isso.
criado_em: 2026-08-15T16:38:07.540Z
atualizado_em: 2026-08-16T22:00:37.433Z
---

# T-044 — R-06 tem duas causas materialmente distintas: ledger declara Fabricado, aritmetica mede troca de logaritmo (10^8/ln(10^8

## Objetivo

O ledger declara a causa de R-06 como Fabricado, enquanto a aritmetica mede troca de logaritmo: 10^8/ln(10^8) = 5.429M esta a 0.90 pontos percentuais de 5.38M, e a razao observada 5.38/3.62 = 1.4862 contra ln(10^12)/ln(10^8) = 1.5000.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-032-r-06-tem-duas-causas-materialmente-distintas-ledger-declara-.md (OP-032). Por que vale: Fabricacao e erro de logaritmo sao causas materialmente distintas para o mesmo fato, e uma retratacao declara uma. Enquanto as duas coexistirem, a retratacao nao vale: quem ler o ledger sai com uma acusacao de ma-fe que a medicao disponivel nao sustenta, e quem ler P-018 sai com um erro honesto. O custo de nao fazer e uma acusacao registrada contra o proprio trabalho do projeto sem evidencia que a separe da alternativa mais barata. Custo estimado pela oportunidade: Baixo em execucao, alto em autoridade. A aritmetica ja esta recomputada em T-033 e reconferida no parecer REV-T-033. A correcao e uma linha em RETRACTIONS.md e outra no REGISTRY, ambos append-only e em obsidian/, logo do dono; e P-018, que derruba a acusacao de fabricacao, esta aguardando aprovacao explicita do dono desde 02/ago. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Localizar o script ou log que produziu 5.38M. Se ele existir e usar ln(10^12), a causa Fabricado fica sustentada e esta oportunidade morre; se usar ln(10^8), a causa declarada esta errada. Se nao existir nenhum dos dois, nenhuma das causas e sustentavel e a coluna Motivo deve dizer isso. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
