---
id: OP-032
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-032 — R-06 tem duas causas materialmente distintas: ledger declara Fabricado, aritmetica mede troca de logaritmo (10^8/ln(10^8)=5.429M a 0.90 pp de 5.38M)

## Oportunidade

O ledger declara a causa de R-06 como Fabricado, enquanto a aritmetica mede troca de logaritmo: 10^8/ln(10^8) = 5.429M esta a 0.90 pontos percentuais de 5.38M, e a razao observada 5.38/3.62 = 1.4862 contra ln(10^12)/ln(10^8) = 1.5000.

## Por que vale

Fabricacao e erro de logaritmo sao causas materialmente distintas para o mesmo fato, e uma retratacao declara uma. Enquanto as duas coexistirem, a retratacao nao vale: quem ler o ledger sai com uma acusacao de ma-fe que a medicao disponivel nao sustenta, e quem ler P-018 sai com um erro honesto. O custo de nao fazer e uma acusacao registrada contra o proprio trabalho do projeto sem evidencia que a separe da alternativa mais barata.

## Custo estimado

Baixo em execucao, alto em autoridade. A aritmetica ja esta recomputada em T-033 e reconferida no parecer REV-T-033. A correcao e uma linha em RETRACTIONS.md e outra no REGISTRY, ambos append-only e em obsidian/, logo do dono; e P-018, que derruba a acusacao de fabricacao, esta aguardando aprovacao explicita do dono desde 02/ago.

## Critério de morte

Localizar o script ou log que produziu 5.38M. Se ele existir e usar ln(10^12), a causa Fabricado fica sustentada e esta oportunidade morre; se usar ln(10^8), a causa declarada esta errada. Se nao existir nenhum dos dois, nenhuma das causas e sustentavel e a coluna Motivo deve dizer isso.

## Busca de duplicata

Buscado por R-06, por 5.38, por Fabricado e por P-018 nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. OP-011 trata da ausencia de claim que se declare retratado, nao da causa declarada. P-018 mede o mesmo fato mas e proposta em obsidian/, nao oportunidade da fila.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
