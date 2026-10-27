---
id: T-275
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-275
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 5
criterio_de_morte: morre se, lidos os enunciados e o metodo dos tres resultados, nenhuma afirmacao do projeto sob os objetivos ficar superada, contradita ou sem precedencia — nesse caso o resultado e so o registro congelado
criado_em: 2026-10-27T21:43:20.273Z
atualizado_em: 2026-10-27T22:22:51.089Z
---

# T-275 — Mapear os repositorios openai/PrimeGaps186, openai/LongGapsBetweenPrimes e openai/ten-proofs contra os objetivos (gaps, Jacobsthal, Ramsey/Paley)

## Objetivo

congelar em fontes-t275/ (copia verbatim com sidecar, commits 61340d0b7416 / 03a1190d0bc5 / 94bc0feb6a9f resolvidos por git ls-remote) o README e o LICENSE de cada repositorio e o enunciado principal de cada resultado, ler o corpo dos dois artigos de gaps (long_gaps.pdf; e o enunciado/axiomas de PrimeGaps186) e do item 9 de ten-proofs (Ramsey multicolor de triangulos) o suficiente para o enunciado e o metodo, e dizer, por objetivo de research/objetivos/OBJETIVOS.md, se alguma afirmacao do projeto sobre gaps entre primos, funcao de Jacobsthal, constantes empiricas de C-020 Frente C, PSQ-primos-gaps-conexao-cramer-crt, Paley/clique/Ramsey (artigos/09_paley_clique_ramsey, linha inevitabilidade-primos-ramsey, PSQ-c-021) fica superada, contradita ou perde precedencia

## Instrucoes

Origem: pedido do dono em 2026-10-27 ('procure pelos novos papers que a OpenIA divulgou'). Medido pelo arquiteto antes de criar: openai/math sem commit novo depois de 7ef5c0cc (2026-10-26); repositorios da org openai criados depois de 2026-08 e ligados a matematica: ten-proofs (2026-08-05), LongGapsBetweenPrimes e PrimeGaps186 (2026-09-02), NavierStokesAndEuler (2026-09-08, ja em memoria; fora dos objetivos); grep no projeto (research, fontes-t225, fontes-t270, artigos; *.md) por PrimeGaps186, LongGapsBetweenPrimes, ten-proofs = 0 cada (controle openai/math = 100). README lidos pelo arquiteto: PrimeGaps186 e Lean CONDICIONAL a tres axiomas (estimativas tipo Deligne para Kloosterman e certificado numerico Python), alvo liminf(p_{n+1}-p_n) <= 186 via DHL[40,2]; LongGapsBetweenPrimes: G(X) >> log X (log log X)^2 log4 X / (log3 X)^2, Lean com comparator; ten-proofs item 9: cota inferior superexponencial para Ramsey multicolor de triangulos (Erdos 183). Regras: AGENTS.md 2.11 (profundidade de leitura em cada afirmacao; ausencia so com corpo lido; PDF nao extraivel = vao de literatura); baixar em diretorio vazio, nao executar nada baixado (inclui o certificado Python de PrimeGaps186); conferir a licenca de cada repo antes de congelar mais que metadados/excertos curtos; precedencia: comparar com o que o projeto ja afirma sobre gaps e Jacobsthal (C-020, CCL-*, PSQ-primos-gaps-*) e sobre Ramsey/Paley. Nao editar PSQ/artigos/objetivos; mapeamento vai no resultado.
