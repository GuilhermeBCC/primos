---
id: OP-989
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: pequalnp.com 2026-11-23, research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md §3.1(b)
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# OP-989 — Claim L1 de claims-certas cita Karp de memoria; o pequalnp.com tem Cook-Levin, 3-SAT NP-completo e CNF para cobertura de vertices checados em Lean

## Oportunidade

O L1 de `research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md` (linha 99: clique é
NP-difícil, Karp, `[NÃO LIDO — de memória]`) pode citar `L-lib-031` (Cook-Levin), `L-lib-032`
(3-SAT NP-completo) e `L-meta-103` (CNF → cobertura de vértices, mínimo a menos de um), todos
`checked` no pequalnp.com, **como ingredientes**. `L-meta-103` declara não tratar tempo de execução;
a parte de tempo polinomial parece estar em `L-meta-478`, `L-meta-499`, `L-meta-508` (lidos só pelo
título). Nenhum lema do retrato enuncia "cobertura é NP-difícil" pronto. Junta-se α(H) = n − τ(H) e
ω(G) = α(Ḡ).

## Por que vale

Troca "de memória" por artefato externo nomeado. Não muda conclusão nenhuma do lab. Base:
[[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.1(b).

## Custo estimado

Uma nota datada no claim. Minutos.

## Critério de morte

Morre se o Lean de `L-meta-103` não enunciar o que o inglês diz (o projeto não compilou; ler o
arquivo `lean/PEqualNP/MetaComplexity/L103.lean` do repositório do site antes de citar).

## Busca de duplicata

`grep -l -i -E` (GNU grep 3.0) em 978 OPs: `pequalnp` 0, `claims-certas` 0. Controle positivo pelo
mesmo caminho: `OP-692` 6.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
