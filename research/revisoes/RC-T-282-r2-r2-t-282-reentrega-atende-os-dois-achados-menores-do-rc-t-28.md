---
id: RC-T-282-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-282
ator: critico-T282-s1
severidade: menor
estado: aberta
origem: T-282
criado_em: 2026-10-31T21:19:24-03:00
atualizado_em: 2026-10-31T21:19:24-03:00
---

# RC-T-282-r2 — R2 T-282 reentrega atende os dois achados menores do RC-T-282

## Contrato e execução

Reentrega após RC-T-282. Conferido rodando contra `p.txt` (o `pdftotext -layout -enc UTF-8` do commit 16a5ce41, sha256 f368ff43…d9f0, 49 páginas): `sed -n 74,75p` devolve "solved in time O(2δn) for every δ > 0 (see Corollary 7 for Dominating Set; the other improvements follow from prior work [IPZ01, FG04])", na p. 2 (conferida na imagem na rodada 1); `grep -c -E "follow from prior work \[IPZ01, FG04\]"` = 1. A prova do Corolário 7 (p. 21, imagem lida na rodada 1) diz "the corollary follows from prior work" para decisão de Independent Set, Clique, Vertex Cover e k-Coloring com IPZ01 Teoremas 3 a 5 e FG04 Cor. 7.1, e "These results cover neither Dominating Set nor the counts, for which we argue as follows".

## Achados

Nenhum novo.
- Achado 1 do RC-T-282 (circuito de limiar): atendido. `grep -n -i limiar` em propostas.md e resultado.md: a nota proposta não usa mais "circuito de limiar" como enunciado do paper; diz "sem vocabulário de limiar", "0 hits para threshold circuit" (reproduzido na rodada 1) e que o circuito conta |S| = s, não o limiar de T-276. O RES §4 (linha da derivação de T-276) e §4 Nota 2 item 2 dizem o mesmo e negam que o circuito de limiar da Nota 2 tenha virado enunciado de segunda fonte.
- Achado 2 (decisão de Clique já seguia de IPZ01): atendido, na nota, no RES §4 e na Nota 2 item 2, com a separação contagem e Dominating Set (argumento do paper) contra decisão (trabalho anterior). A citação "follow[s] from prior work [IPZ01, FG04]" é a frase da p. 2 com colchete editorial no verbo; o texto não excede o lido.
- Observação menor sem ação: a linha "378 Cor. 1.3" da tabela do RES ainda diz "decide Clique" sem repetir a separação; está coberta pela linha vizinha e pela Nota 2.

## Explicação rival

Sem mudança desde o RC-T-282: a rival (Corolário 7 de decisão é IPZ01 aplicado ao Teorema 2) agora está escrita na nota.

## O que não caiu

Tudo que o RC-T-282 listou. As citações novas conferem no texto extraído; a nota não retrata nem enfraquece o Objetivo 7 e mantém "subexponencial e não polinomial". O critério de morte segue não disparado.

## Oportunidades

Nenhuma nova.
