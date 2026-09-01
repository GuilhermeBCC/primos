---
id: OP-306
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-066
papel_alvo: curador
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-066/outbox/codigo/varredura.js@c5fd49babeb5
atualizado_em: 2026-08-31
---

# OP-306 — draft_artigo_fase1.tex traz bibitem do artigo de C-050 na linha 207 e nenhuma citacao dele no corpo, contra 8 chaves citadas

## Oportunidade

`draft_artigo_fase1.tex:207` traz `bibitem{BaciasCompostasCRT}` e o corpo do texto tem 0
ocorrencias de `cite` com essa chave, contra 8 chaves efetivamente citadas.

## Por que vale

Entrada bibliografica orfa nao e "secao de preprint que usa o resultado", e a diferenca
entre as duas e exatamente o que a pratica (a) de `T-055` cobra. Nao fazer permite que a
presenca na bibliografia seja lida no futuro como uso a jusante do artigo de `C-050`,
quando ela nao e.

## Custo estimado

Baixo: ou se cita no corpo (e ai ha uso), ou se remove a entrada (e ai a bibliografia para
de prometer o que nao entrega).

## Critério de morte

Falha se alguma ocorrencia de `cite{...BaciasCompostasCRT...}` for achada no corpo de
`draft_artigo_fase1.tex`, porque entao a entrada nao e orfa.

## Busca de duplicata

Medido em T-066 (Parte D2 de `varredura.js`) e reconferido pelo `revisor-critico`
(agente-1): `bibitem` na linha 207, `grep -c` por cite com a chave = 0; as 8 chaves
citadas sao `CKT91, Erdos50, FGKMT18, HajduSaradha12, Iwaniec78, MSL92, MZKST99,
OEIS_A048670`. Nenhuma OP anterior mede citacoes desse `.tex`.

## Decisão

**aceita.** Conferido em 2026-08-31: `draft_artigo_fase1.tex:207` continua com
`\bibitem{BaciasCompostasCRT}` órfã (0 `\cite` com essa chave no corpo, contra as 8 chaves
citadas de fato). O arquivo vive em `artigos/_outros-do-legado/brain/pesquisas/
complexidade_np_bacias_crt/draft_artigo_fase1.tex`, fora de `fontes-legadas/`, mas
`artigos/README.md` declara essa pasta como cópia **byte a byte** do legado
(`legacy/brain/pesquisas/complexidade_np_bacias_crt/`), conferida por `cmp`, preservada só
para leitura ("é preservação de arquivo", não migração). Editar essa cópia sem editar a fonte
legada quebraria a garantia de fidelidade que o próprio README declara e que sustenta a
existência da pasta. A fonte real está em `fontes-legadas/`, escrita reservada ao dono por
`PAPEIS.md` §7. Nada foi tocado.
