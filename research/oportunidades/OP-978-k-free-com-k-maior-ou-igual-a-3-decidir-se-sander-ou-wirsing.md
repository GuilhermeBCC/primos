---
id: OP-978
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md
papel_alvo: agente-cientifico
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# OP-978 — K-free com K maior ou igual a 3: decidir se Sander ou Wirsing dao beta = D-1 no lab de Kummer

## Oportunidade

**Hipótese falseável:** para K fixo ≥ 3 e todo eps > 0, se n é grande e C(n,k) é K-free então min(k,n-k) < n^eps; com isso beta(D,K) = D-1.

Contexto e redução em [[research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md]]. Fontes a ler, hoje vão de literatura: Sander, Prime power divisors of binomial coefficients, J. reine angew. Math. 430 (1992); Wirsing, Multiple prime divisors of binomial coefficients.

## Por que vale

É o que falta para a forma fechada do lab nos dois índices. A contagem exata nas escalas acessíveis não decide.

## Custo estimado

Médio: obter e ler as duas fontes; se não cobrirem, adaptar o argumento de somas exponenciais.

## Critério de morte

Morre se houver família infinita de C(n,k) K-free, com K fixo, e min(k,n-k) ≥ n^eps para algum eps fixo. Se as fontes já provarem o enunciado, vira citação.

## Busca de duplicata

`git grep -l -I -E "C-073|C-094|K-free|squarefree binom|Granville.{0,4}Ramar" -- research/oportunidades` em 2026-11-22. A vizinha direta, `OP-051` (encerrada), decidiu qual número o script dá, não se ele é o expoente assintótico.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
