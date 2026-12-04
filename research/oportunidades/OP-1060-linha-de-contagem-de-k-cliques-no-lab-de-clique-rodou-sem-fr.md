---
id: OP-1060
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: arquiteto em chat, 2026-12-03; notas contador-aglomerados-escala-2026-12-01 e omega-contagem-vs-mis-2026-12-02
destino: lab
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# OP-1060 — Linha de contagem de k-cliques no lab de clique rodou sem fronteira propria e sem busca externa, em parte depois da regra 2.13

## Oportunidade

Se a linha de contagem de k-cliques do lab de clique (inclusão-exclusão, aglomerados de log C(G,x), peneira por fórmula) for comparada com os contadores publicados, o contador do lab não fica à frente em nenhuma família de grafo onde o publicado roda.

## Por que vale

A linha produziu sete notas e um contador conferido em 55/55 grafos (`contador-aglomerados-escala-2026-12-01.md` §3), mas não tem fronteira própria e não foi posta contra o estado da arte (`AGENTS.md` §2.13). Experimentos rodaram em 2026-12-02, mesmo dia de `DEC-015`. Sem a comparação, o lab não sabe se o contador é instrumento conhecido ou algo que move um número. O que se perde ao não fazer: a linha fica como instrumento sem posição, e qualquer reabertura repete o defeito de `OP-1051` (precedente achado depois).

## Custo estimado

Uma sessão: busca externa sobre contagem de k-cliques e de conjuntos independentes de tamanho fixo em grafos de grau limitado, leitura das seções de método e tabelas de tempo, escrita de fronteira.md. Caro só se exigir rodar os contadores publicados nos mesmos grafos.

## Critério de morte

Fecha sem tarefa se a busca externa mostrar contador publicado de k-cliques que, em grafo denso G(n,p) com p ≥ 0,95 e K ≤ 6, já tem custo linear no número de conjuntos conexos do complemento (ou melhor): aí o contador do lab é reprodução, e a linha fica como instrumento como já está na fronteira §5.

## Busca de duplicata

`grep -l -i -E 'aglomerad|k-cliques? por|contar k-cliques|contagem de k-cliques'` (GNU grep 3.0) sobre os 1058 arquivos `research/oportunidades/OP-*.md` sem `.log.md`: só esta OP. Controle positivo: a mesma varredura com `Krpan` reencontrou OP-1051, OP-1052 e OP-1056. Relacionadas, não duplicatas: OP-1051 (fronteira antes do experimento, a regra geral).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
