---
id: research.historico.labs-clique-maximo-espacos-fronteira
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/fronteira.md
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# Histórico — fronteira.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-02 | arquiteto | pedido do Guilherme em chat, 2026-12-02 | criacao | Primeira fronteira do lab pela AGENTS.md §2.13 (DEC-015), pedida pelo Guilherme: três instâncias DIMACS abertas (revisão arXiv:2403.09742, Tabela 1) com tetos de Krpan-Povh 2026; delta alvo ω(C1000.9) ≤ 114, porque ali o teto publicado não usou o nível da aresta, que é a linha do lab; prazos 2026-12-16 e 2027-01-31 | 73e7f23f7d5a |
| 2 | 2026-12-02 | arquiteto | research/labs/clique-maximo-espacos/dados/C1000.9.clq.meta.md | extensao | Marco 1: o arquivo C1000.9 está agora em dados/, conferido contra a fonte | 85df76fd686c |
| 3 | 2026-12-03 | arquiteto | research/labs/clique-maximo-espacos/theta-escala-2026-12-03.md | extensao | Marco 1 cumprido em 2026-12-03 (theta-escala-2026-12-03): a aresta mediana certifica clique ≤ 113, abaixo do alvo; a maior vizinhança comum não cruza numa passada; o custo por aresta é o obstáculo do marco 2 | 76744c1f81b9 |
| 4 | 2026-12-03 | arquiteto | ordem do dono em chat, 2026-12-03 | extensao | pedido do Guilherme (Sim, registre): a linha de contagem de k-cliques por inclusao-exclusao (sete notas, 2026-11-30 a 2026-12-02) entra na lista de instrumento da 5; nao move o delta da 3; OP-1060 aberta para a fronteira propria e a comparacao com contadores publicados se a linha voltar | d8faaad6f93a |
| 5 | 2026-12-05 | arquiteto | research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md | extensao | Registra que o marco 2 tem resultado computacional em teste (ω(C1000.9) ≤ 114 certificado por árvore de 75314 nós, conferido de duas formas), e que ainda não é avanço até passar pela barra da §2.5 | 400e17dccd08 |
| 6 | 2026-12-07 | arquiteto | research/evidencias/brain/C-114/evidencia.md | extensao | O marco 2 passou pela barra da secao 2.5 como claim nativo C-114, R3 condicional a H1-H3 (T-320, T-321, T-322, tres pareceres menor); registra que o delta 115 para 114 esta na superficie canonica nessa forma e o que falta para a forma incondicional (OP-1066) | dc61a9fbe5c9 |
| 7 | 2026-12-09 | arquiteto | T-325 | extensao | Registra o desfecho de 'Sim, fechar H1': T-324 (prova conferida) e T-325 (44/44 nos reais true, emenda aceita apos devolucao) levaram o integrador sub-integ-x a emendar C-114, trocando H1 (Higham nao lido) pela Proposicao propria mais (E); OP-1076 encerrada, OP-1066 sem_desfecho. | fa976d9426c8 |
| 8 | 2026-12-10 | arquiteto | pedido do Guilherme em chat, 2026-12-10 | extensao | Abre a linha chute + avaliação pedida pelo Guilherme: a busca externa (literatura-chute-inicial-2026-12-10) mostra que o melhor chute polinomial em G(n,1/2) é o guloso (log2 n, metade do ótimo, problema de Karp aberto), e o primeiro momento indica dezenas de cliques acima do chão em C500.9 e C1000.9; delta alvo 58 ou 69, prazo 2027-01-31 | 780f9b447e7d |
| 9 | 2026-12-10 | arquiteto | research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-10.md | extensao | Registra que a precedência foi conferida (nenhum chão acima de 57/68 achado) e que a primeira medição da linha §7 parou no chão publicado 68 em C1000.9 | 2c50c8a652a8 |
| 10 | 2026-12-10 | arquiteto | research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-10.md | extensao | Registra que a linha §7 mediu C500.9 e parou no chão 57; nenhum número moveu | 1c597e1de8d4 |
| 11 | 2026-12-20 | arquiteto | research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-20.md | extensao | Registra a avaliação de raio j da linha §7: cliques do chão ótimos até raio 4; nenhum número moveu | bece94f80bb3 |
| 12 | 2026-12-21 | arquiteto | research/labs/clique-maximo-espacos/chute-avaliacao-2026-12-20.md | extensao | Registra que a poda por sobreposição foi descartada por medição e que a hipótese do alvo §7.3 ficou mais fraca | f1846610564f |
| 13 | 2026-12-21 | arquiteto | research/labs/clique-maximo-espacos/literatura-marino-kirkpatrick-2026-12-21.md | extensao | Corrige o coautor (Kirkpatrick, não Parisi) e registra que a hipótese do alvo §7.3 ficou sem apoio pela cota de segundo momento | c3b6546884b4 |
| 14 | 2026-12-21 | arquiteto | research/labs/clique-maximo-espacos/sm-iter-2026-12-21.md | extensao | Registra que SM2 e iter[SM4] também param no chão 57/68; nenhum número moveu | 89684aaa5cc1 |
| 15 | 2026-12-21 | arquiteto | research/labs/clique-maximo-espacos/dls-mc-2026-12-21.md | extensao | Registra que o DLS-MC também para em 57/68; nenhum número moveu | 93add435f7ec |
| 16 | 2026-12-22 | arquiteto | decisão do Guilherme em chat, 2026-12-22 (Sim, voltar ao teto) | extensao | Fecha o lado do chão da linha chute + avaliação sem delta, depois de quatro métodos parados em 57/68, e volta o esforço para o teto C500.9 <= 72 | ece97a9a0c01 |
| 17 | 2026-12-22 | arquiteto | research/labs/clique-maximo-espacos/arvore-c500-plano-2026-12-22.md | extensao | Registra a escala medida de C500.9 <= 72 e o piloto como próximo passo | dcffd544d5bc |
| 18 | 2026-12-23 | arquiteto | research/labs/clique-maximo-espacos/arvore-c500-piloto-2026-12-23.md | extensao | Registra o piloto da árvore de C500.9 <= 72 e o disparo da rodada inteira | c7b8cbdc10f5 |
