---
id: OP-926
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: RC-T-245 / T-245
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-926 — consumidores do mu 0.12652340 a 10^9 para a errata T-248 (lista medida em RC-T-245)

## Oportunidade

Anexar a errata de T-248 a lista medida por RC-T-245 de documentos e saidas que publicam mu = 0.12652340 ou mu_fast em 10^6..10^9 (comando e denominador em RC-T-245 e no corpo desta OP), separando os que citam mu dos que citam theta (que T-245 mostrou nao discriminar a diferenca original-v2).

## Por que vale

T-248 e a errata; sem lista com denominador, a nota datada de OP-913 vira contagem por regra de pasta (defeito ja apontado em RC-T-239 A3). Lista medida: busca-literal.js buscar --termo 0.1265234 --termo 0,1265234 --termo 0.12652 --termo 0,12652 --em research --em fontes-legadas --em artigos --em public (motor ripgrep 14.1.1 do harness; 22573 arquivos varridos; 103 ilegiveis, todos PDF; controle positivo: o proprio resultados_m2_ec_logdetrend_2026-05-17.md l.53 foi reencontrado). Fontes primarias: fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md l.53, research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md; discussao: OP-318, OP-913, RC-T-087, RC-T-089, RC-T-090, RC-T-096, RC-T-239; saidas e resultados: T-087, T-089, T-090, T-093, T-096, T-104 (inclui MU_R1_intacta = 0.126523399642 a 10^9), T-239 (classificacao-consumidores.csv), research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json. Copias em */bundle/* (T-033, T-045, T-087, T-089, T-090, T-093, T-096, T-097, T-104, T-239, T-245, T-247) sao congeladas e nao se editam. Tambem publicam mu_fast do original em 10^6..10^8: T-091, T-092, T-094, T-097, T-213.

## Custo estimado

Baixo: copiar a lista para a errata.

## Critério de morte

Falha se a errata de T-248 citar menos arquivos vivos que a lista (denominador 22573) sem justificar a exclusao, ou se uma re-busca com o mesmo comando devolver arquivo vivo fora da lista.

## Busca de duplicata

OP-913 (nota datada de errata) e T-239 classificacao-consumidores.csv cobrem consumidores por regra de pasta; esta OP traz a lista por ocorrencia literal do numero. Nao e duplicata de OP-913.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Relações (T-251, 2026-10-13)

Texto proposto para acrescentar ao FIM de OP-926 (lugar de relação por FONTES-E-ESCRITA §8.8; nenhum consumidor abaixo é reescrito). Cada entidade abaixo publica `mu_linear = 0.12652340` (ou `mu_fast` do original em outra escala) e **consome a_p com erro** (T-239: 290 erros em 1609 primos p ≡ 1 mod 3, 13 ≤ p < 30000). Relação `depende_de` (taxonomia/relacoes.md): consumidor → a_p de `compute_ap` com a guarda `c[i]==c[0]||c[i]==-c[0]`. Medida corretiva: T-245 (μ com v2 dentro do nulo a 10⁷ e 10⁸; efeito de v2 = guarda, `cornacchia_v2` e multiponto juntas) e nota T-248 na linhagem PSQ. O valor de 10⁹ está pendente em OP-927/T-250; sem medida a 10⁹, a leitura é de ordem de grandeza. Nenhum claim é retratado ou confirmado aqui.

| entidade | estado | o que publica | classe |
|---|---|---|---|
| OP-318, OP-913 | recusada, encerrada | menção a `mu=0.12652340` | relação |
| RC-T-087, RC-T-089, RC-T-090, RC-T-096 | abertos | menção a `mu=0.12652340` | relação |
| T-087, T-089, T-090, T-093, T-096 | concluídas | `mu` 10⁹ em resultado e saídas | relação |
| T-104 | bloqueada | `MU_R1_intacta = 0.126523399642` a 10⁹ | relação |
| T-091, T-092, T-094, T-097, T-213 | concluídas | `mu_fast` do original em 10⁶ a 10⁸ (0,12853071; 0,12569862; 0,12655748; 0,12659857; fonte: `tabelas/familia-mu-fast.csv`) | relação (família; lida por trecho) |
| research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json | rascunho | número dentro de campos `motivo` capturados | relação |
