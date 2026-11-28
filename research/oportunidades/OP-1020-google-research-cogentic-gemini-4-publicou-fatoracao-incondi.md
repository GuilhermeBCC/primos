---
id: OP-1020
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: dono (chat 2026-11-27) + busca do arquiteto
papel_alvo: planejador
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1020 — Google Research (Cogentic, Gemini 4) publicou fatoracao incondicional Las Vegas em L_N[1/3,105] e deterministica em L_N[3/4,o(1)] (google-research/cogentic_research_papers); ler frente ao Objetivo 3

## Oportunidade

Uma tarefa le os dois papers de fatoracao do Cogentic (https://github.com/google-research/google-research/tree/master/cogentic_research_papers, pastas integer_factorization e deterministic_factoring_l34) e diz se algo muda na leitura do Objetivo 3 (fatoracao hibrida de semiprimos). [LIDO - README de integer_factorization, por curl em 2026-11-27]: algoritmo Las Vegas de erro zero, tempo esperado L_N[1/3,105] e espaco L_N[1/3,40], primos certificados por AKS, sem hipotese; Lean 4 declarado completo mas a ser publicado em submissao separada; texto e Lean inteiramente gerados pelo Cogentic (Gemini 4). [LIDO - README de deterministic_factoring_l34]: fatoracao deterministica em O(exp(3 (ln N)^{3/4})) = L_N[3/4,o(1)], e nao-residuo quadratico deterministico em exp(O((ln p)^{1/2} ln ln p)). Nenhum paper lido no corpo.

## Por que vale

O Objetivo 3 trata da fatoracao; um resultado incondicional em L[1/3] (antes, rigoroso so L[1/2] por fonte secundaria, Lenstra-Pomerance 1992, nao lido) e o marco teorico mais proximo. Fonte secundaria (daily.dev, resumo de comunidade): a constante 105 e muito maior que a do crivo de corpo de numeros heuristico, sem impacto criptografico. Nao revisado por pares; Lean nao publicado.

## Custo estimado

Uma tarefa de leitura: copiar verbatim README e paper.pdf das duas pastas para fontes-tNNN/ (licenca: daily.dev diz CC-BY-4.0 para o paper de fatoracao e Apache-2.0 para os demais; conferir no README), ler corpo nas secoes do teorema principal e comparar com o texto do Objetivo 3. Outras 8 pastas (Nash, log-rank, reconstrucao de arestas, log discreto em caracteristica fixa etc.) ficam fora, salvo se a leitura achar ligacao a um objetivo.

## Critério de morte

Morre se, lido o corpo, nenhum enunciado dos dois papers tocar afirmacao do Objetivo 3 ou de claim ligado a ele (o Objetivo 3 e sobre semiprimos fracos via Fermat/Cayley, nao sobre cota assintotica geral).

## Busca de duplicata

A fazer na triagem: `busca-literal.js buscar` por "cogentic" e "L_N[1/3" em research/oportunidades.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
