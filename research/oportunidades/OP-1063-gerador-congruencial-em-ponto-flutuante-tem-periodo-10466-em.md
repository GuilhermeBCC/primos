---
id: OP-1063
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: revisão adversarial de teto-degeneracao-2026-12-07.md; período medido com detecção de ciclo (sementes 1, 2, 7, 12345)
destino: lab
criado_em: 2026-12-07
atualizado_em: 2026-12-09
---

# OP-1063 — Gerador congruencial em ponto flutuante tem período 10466 em 71 scripts do lab de clique

## Oportunidade

O gerador `(seed*1103515245+12345) % 2147483648` calculado em Number entra num ciclo de período 10466 (sementes 1, 2, 7, 12345), e 71 dos 299 scripts de `research/labs/clique-maximo-espacos/experimentos/` contêm essa constante (`grep -l -E "1103515245" research/labs/clique-maximo-espacos/experimentos/*.js | wc -l`).

## Por que vale

Toda tabela sorteada desses scripts com mais de cerca de 10^4 sorteios repete a mesma sequência: instâncias aleatórias e colorações aleatórias ficam correlacionadas, e médias e faixas viram artefato do ciclo. Em teto-degeneracao-2026-12-07.md a troca por mulberry32 mudou d em c = 1 e a faixa de sorteios/ln n.

## Custo estimado

Médio: trocar o gerador é uma linha por script, mas cada relatório que cita número sorteado precisa ser regenerado ou anotado (§2.4). O caro é a triagem de quais relatórios dependem de mais de 10^4 sorteios.

## Critério de morte

Se, nos scripts que usam mais de 10^4 sorteios, a regeneração com gerador de 32 bits mudar nenhum número citado além da variação entre sementes, a oportunidade fecha como sem efeito.

## Busca de duplicata

`grep -l -E "1103515245|período 10466|periodo 10466" research/oportunidades/OP-*.md` (GNU grep) devolveu só a própria OP-1063 (controle positivo).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
