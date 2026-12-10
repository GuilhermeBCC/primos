---
id: OP-305
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-066
papel_alvo: revisor-critico
criado_em: 2026-08-20
atualizado_em: 2026-12-10
---

# OP-305 — os 6 arquivos textuais de complexidade_np_bacias_crt tem 0 ocorrencias de Ressonador e 0 de C-020: a linha de pesquisa que C-020 declara unificar nunca invoca a lei

## Oportunidade

Os 6 arquivos textuais de `legacy/brain/pesquisas/complexidade_np_bacias_crt/` — a pasta de
pesquisa da fronteira F-03, que `C-020` declara unificar — tem 0 ocorrencias de
`Ressonador` e 0 de `C-020`, incluindo `draft_artigo_fase1.tex`.

## Por que vale

`C-020` afirma que a Lei do Ressonador governa a transicao SAT->UNSAT, com evidencia
"3 frentes unificadas". A linha de pesquisa inteira trabalha sobre `K_crit ~ 0.43*pi(B)^2` e
Jacobsthal, e nunca invoca a lei. Isto e mais forte que ausencia de localizador: e ausencia
do conceito na pasta que ele deveria organizar, incluindo o rascunho de artigo, que e a
forma de consumidor que a pratica (a) de `T-055` aceita por nome.

## Custo estimado

Baixo para medir (2 greps). Alto para consertar se a conclusao for que a lei nao governa
coisa nenhuma: isso e reavaliacao de claim, nao de redacao.

## Critério de morte

Falha se `grep -c` por `Ressonador` ou por `C-020` devolver acerto nao-nulo em qualquer
dos 6 arquivos textuais da pasta, porque entao a linha de pesquisa invoca a lei e a ausencia
medida e artefato de recorte.

## Busca de duplicata

Medido em T-066 secao 5.2 e reconferido de forma independente pelo `revisor-critico`
(agente-1) em 2026-08-20: 0 em todos os seis, nos dois termos. `OP-007` e `OP-018` tocam
`C-020` pelo lado do registro, nenhuma mede a pasta de pesquisa.

## Decisão

**aceita.** Conferido em 2026-08-31: `grep -ric "Ressonador\|C-020"` sobre os 6 arquivos
textuais de `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/` (incluindo
`draft_artigo_fase1.tex` na cópia preservada de `artigos/_outros-do-legado/`) continua
devolvendo 0 nos dois termos. A própria oportunidade já classifica o custo do conserto real:
"alto para consertar se a conclusão for que a lei não governa coisa nenhuma: isso é
reavaliação de claim, não de redação." Decidir se `C-020` deve ser retratado, ajustado ou
mantido é promoção/retratação de claim científico e cruza a barra de `AGENTS.md` §2.5, fora
da minha autorização nesta rodada. O achado fica registrado para quem tiver essa autoridade.
Nada foi tocado.
