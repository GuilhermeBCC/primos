---
id: T-274
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-274
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: morre se, num teste automatizado, algum destes casos for aceito (devolvida a partir de em_revisao por ator que nao abriu o degrau; por integrador; por executor; sem RC-T-NNN no motivo; concluida pelo ator que devolveu), ou se, em 30 tarefas entregues depois da mudanca, a taxa de devolucoes de em_conformidade que citam parecer do critico com fechamento sem bloqueante (42 em 213 tarefas que chegaram a em_conformidade, 0,197 por tarefa, medido por medir_fluxo_t272.js, chave A.elegiveis) nao cair abaixo de 0,138 (queda de 30%), ou se a mediana do laco de devolucao (hoje 5 transicoes) subir
criado_em: 2026-10-27T00:40:47.808Z
atualizado_em: 2026-10-28T02:28:07.141Z
---

# T-274 — Aresta em_revisao para devolvida do critico, restrita ao ajuste de achado proprio, com as guardas de separacao nomeadas

## Objetivo

em tarefas.js, permitir em_revisao -> devolvida somente ao ator que abriu em_revisao, com motivo que cite o RC-T-NNN e o menor conserto escrito nele, mantendo QUORUM_INSUFICIENTE para concluida e SEPARACAO_VIOLADA para o integrador, e exigindo que o integrador continue passando por em_conformidade apos o conserto

## Instrucoes

Proposta pelo executor de T-272, confirmada por critico-T272-s1. Motivo declarado: RES-T-272 secao 4.A mediu 42 devolucoes repassando achado do critico cujo fechamento declara ausencia de bloqueante (21 depois de excluir classes de rito; intervalo 21-42 e nao um numero unico porque o classificador de classes e instavel, secao 5), cada uma com uma ordem do integrador evitavel. Ganho pequeno (0,61% a 1,22% das transicoes): por isso a morte e condicionada a queda medida da taxa e nao so a teste de guarda. Mexe em exigirSeparacao (linhas 1036 e 1065 do tarefas.js do bundle) e em revisor-critico.md (norma nivel 2); nao mexe em AGENTS.md. Se o revisor julgar que o ganho nao compensa tocar a separacao, recusar e a leitura certa CRITERIO DE MORTE: morre se, num teste automatizado, algum destes casos for aceito (devolvida a partir de em_revisao por ator que nao abriu o degrau; por integrador; por executor; sem RC-T-NNN no motivo; concluida pelo ator que devolveu), ou se, em 30 tarefas entregues depois da mudanca, a taxa de devolucoes de em_conformidade que citam parecer do critico com fechamento sem bloqueante (42 em 213 tarefas que chegaram a em_conformidade, 0,197 por tarefa, medido por medir_fluxo_t272.js, chave A.elegiveis) nao cair abaixo de 0,138 (queda de 30%), ou se a mediana do laco de devolucao (hoje 5 transicoes) subir NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
