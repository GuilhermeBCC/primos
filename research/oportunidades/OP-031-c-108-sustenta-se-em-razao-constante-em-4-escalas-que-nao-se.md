---
id: OP-031
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-031 — C-108 sustenta-se em razao constante em 4 escalas que nao se mantem fora da decada testada (1.101 em X=2e5); enunciado limpo e E(X) -> pi(X)

## Oportunidade

A razao E(X)/(X/lnX) que sustenta C-108 no REGISTRY nao e constante: medida em 1.084-1.091 na decada [2e3, 2e4] e em 1.107 / 1.103 / 1.101 em X = 5e4 / 1e5 / 2e5.

## Por que vale

C-108 e um resultado NEGATIVO correto e citavel (o estimador mede variancia trivial, nao sinal GRH), mas a linha 110 do REGISTRY o apoia numa constancia que nao existe fora da decada testada. A aparencia de constancia e cancelamento de dois drifts opostos: E(X)/pi(X) sobe de 0.9415 para 0.9729 enquanto pi(X)/(X/lnX) cai de 1.1515 para 1.1201. O enunciado limpo e MAIS FORTE e E(X) -> pi(X): a media de a_p^2/p converge a 1, que e o segundo momento de Sato-Tate, medido em 1.0031 em X = 2e5. Nao fazer deixa um claim confirmado apoiado num artefato de faixa, no mesmo padrao que custou R-13 ao projeto.

## Custo estimado

Baixo em execucao, alto em autoridade. A medicao ja esta feita (T-033 e o parecer REV-T-033; programa deterministico em Node, cerca de um minuto ate X = 2e5). O que custa e a autoridade: a linha vive em obsidian/brain/REGISTRY.md, intocavel pelo fluxo, e trocar o suporte de um claim confirmado e revisao cientifica do dono.

## Critério de morte

Estender a medicao a X = 1e6 e comparar E(X) com pi(X) e com X/lnX. Se |E(X)/pi(X) - 1| NAO decrescer monotonicamente e a razao E/(X/lnX) permanecer dentro de 0.5% de 1.09 em X = 1e6, a constancia declarada esta certa e esta oportunidade morre.

## Busca de duplicata

Buscado por C-108, por constante em 4 escalas e por 1.09 nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. Nenhuma oportunidade aberta trata do suporte numerico de C-108; OP-020 trata do residuo das retratacoes, nao disto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
