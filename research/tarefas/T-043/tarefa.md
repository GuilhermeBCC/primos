---
id: T-043
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-043
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: Estender a medicao a X = 1e6 e comparar E(X) com pi(X) e com X/lnX. Se |E(X)/pi(X) - 1| NAO decrescer monotonicamente e a razao E/(X/lnX) permanecer dentro de 0.5% de 1.09 em X = 1e6, a constancia declarada esta certa e esta oportunidade morre.
criado_em: 2026-08-15T16:38:07.495Z
atualizado_em: 2026-08-16T20:08:08.428Z
---

# T-043 — C-108 sustenta-se em razao constante em 4 escalas que nao se mantem fora da decada testada (1.101 em X=2e5); enunciado l

## Objetivo

A razao E(X)/(X/lnX) que sustenta C-108 no REGISTRY nao e constante: medida em 1.084-1.091 na decada [2e3, 2e4] e em 1.107 / 1.103 / 1.101 em X = 5e4 / 1e5 / 2e5.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-031-c-108-sustenta-se-em-razao-constante-em-4-escalas-que-nao-se.md (OP-031). Por que vale: C-108 e um resultado NEGATIVO correto e citavel (o estimador mede variancia trivial, nao sinal GRH), mas a linha 110 do REGISTRY o apoia numa constancia que nao existe fora da decada testada. A aparencia de constancia e cancelamento de dois drifts opostos: E(X)/pi(X) sobe de 0.9415 para 0.9729 enquanto pi(X)/(X/lnX) cai de 1.1515 para 1.1201. O enunciado limpo e MAIS FORTE e E(X) -> pi(X): a media de a_p^2/p converge a 1, que e o segundo momento de Sato-Tate, medido em 1.0031 em X = 2e5. Nao fazer deixa um claim confirmado apoiado num artefato de faixa, no mesmo padrao que custou R-13 ao projeto. Custo estimado pela oportunidade: Baixo em execucao, alto em autoridade. A medicao ja esta feita (T-033 e o parecer REV-T-033; programa deterministico em Node, cerca de um minuto ate X = 2e5). O que custa e a autoridade: a linha vive em obsidian/brain/REGISTRY.md, intocavel pelo fluxo, e trocar o suporte de um claim confirmado e revisao cientifica do dono. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Estender a medicao a X = 1e6 e comparar E(X) com pi(X) e com X/lnX. Se |E(X)/pi(X) - 1| NAO decrescer monotonicamente e a razao E/(X/lnX) permanecer dentro de 0.5% de 1.09 em X = 1e6, a constancia declarada esta certa e esta oportunidade morre. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
