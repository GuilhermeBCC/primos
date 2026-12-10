---
title: Acervo de artigos e preprints — preservado fora do legado
author: Guilherme Farias Lima
updated: 2026-08-26
---

# `artigos/` — o acervo, fora de `legacy/`

Cópias **byte a byte** de todo o texto autoral de publicação que vivia dentro de `legacy/`.
Criadas em 2026-08-26 por decisão do dono, na auditoria que conferiu se o README dos 6
objetivos sobrevive à exclusão da pasta legada. O registro da lacuna que motivou isto é
[`OP-467`](../research/oportunidades/OP-467-legacy-artigos-e-o-unico-bloco-do-legado-sem-copia-fora-dele.md).

## Por que existe

`fontes-legadas/` guarda as **origens** que `research/migracao/propriedade.md` declara — e
preprint não é origem de conhecimento, é consumidor dele. A regra é coerente, mas o efeito
colateral era que os artigos ficavam sendo o único bloco citado pelo README sem cópia alguma
fora do legado: rastreados no git, sim, mas fora da árvore de trabalho assim que `legacy/`
saísse. Quem estivesse escrevendo precisaria do arquivo aberto, não de um blob.

Isto **não é migração**: nenhuma entidade mudou de fase, nenhum claim foi promovido ou
retratado, nenhum campo epistemológico foi atribuído. É preservação de arquivo.

## O que está aqui

**1. `legacy/artigos/` inteiro** — 53 arquivos rastreados, nas mesmas 14 pastas mais
`INDEX.md` e `referencias_base.bib`. Os 19 arquivos restantes daquela pasta eram artefato de
build (`.aux`, `.log`, `.out`) e ficaram de fora de propósito.

**2. `_outros-do-legado/`** — 19 arquivos de texto autoral que **não** moravam em
`legacy/artigos/` e por isso escapariam de uma cópia ingênua. O caminho dentro dessa pasta
espelha o original sem o prefixo `legacy/`:

| o que é | caminho original |
|---|---|
| `paper_primorial_dilation.md` — o preprint do Objetivo 6, citado nominalmente pelo README | `brain/objetivos/obj_6_riemann_hypothesis/analises/` |
| `preprint_cm_resonance` (4 cópias: `.tex` × 3, `.pdf` × 1) | `brain/pesquisas/primos_curva_eliptica/` e `labs/curvas_elipticas_schoof/` |
| `PREPRINT_SCHOOF_M2.md` | `labs/curvas_elipticas_schoof/` |
| `draft_artigo_fase1.tex` (Frente C) | `brain/pesquisas/complexidade_np_bacias_crt/` |
| `HypergeometricFunctionConnections.tex` + `svmult.cls` | `labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/paper_source/` |
| `survey_3_faces_crt.tex` | `labs/survey_3_faces_crt/` |
| `preprint.tex` / `PREPRINT.md` (Ramsey 5v) | `labs_archive/ramsey_isomorfismo_5v/` |
| `PREPRINT_DRAFT.md` (Paley-clique) | `labs_archive/ramsey_paley_clique/docs/` |
| `paper_kummercarries` e `paper_spectralsquarefree` (`.tex` + `.pdf`) e `24_Rota_Fatoracao_Central_Kummer_Preprint.md` | `labs_archive/relacao_primo_quadrado_avancado/` |

**Por que o item 2 existe:** o próprio `INDEX.md`, na linha 22, lista *CM Resonance* como
**pronto para submissão** e aponta para `../brain/pesquisas/...` — fora de `artigos/`. Um
"copie a pasta de artigos" teria deixado para trás um preprint marcado como pronto.

## Como conferir a fidelidade

Enquanto `legacy/` existir:

```bash
while IFS= read -r -d '' f; do cmp -s "$f" "artigos/${f#legacy/artigos/}" || echo "DIVERGE $f"; done < <(git ls-files -z -- legacy/artigos)
```

Saída vazia significa 53 de 53 idênticos — foi o resultado em 2026-08-26. Os 19 de
`_outros-do-legado/` foram conferidos com `cmp` um a um no mesmo ato, 19 de 19 idênticos.

## O que NÃO está aqui

**A biblioteca de referências do lab `sato_tate_vertical_cliques`** — 110 arquivos, 26 MB —
não está aqui porque não é texto autoral de publicação. Ela **foi preservada**, no mesmo dia e
pela mesma decisão, em `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/`; o porquê
está em [`fontes-legadas/README.md`](../fontes-legadas/README.md) §5.

Fora isso, nada. Depois destas duas cópias não sobra bloco de conhecimento do legado sem cópia
fora dele — só código validado e dado regenerável, que a §4.2 e a §2 daquele README já tratam
como arqueologia recuperável por `git show`, não como perda.

## Status de cada preprint

Está em [`INDEX.md`](INDEX.md), na coluna *Status* — inclusive os dois já retratados
(07 Selberg Duplication, descartado por `R-11`; 08 Piso Dispersão, retratado por `R-08`) e o
10, marcado **NÃO SUBMETER**. A tabela foi copiada como estava; esta preservação não altera
julgamento de nenhum deles.

<!-- --- nota datada T-328 (2026-12-10); acrescimo, nada acima foi alterado --- -->
> **Nota datada (2026-12-10; T-328; não é texto do autor).** As linhas 16, 66 e 67 acima citam `fontes-legadas/` pelo
> caminho que valia em 2026-08-26. Em 2026-12-10, por pedido do dono, `T-328` moveu a pasta `fontes-legadas/`, que ficava na raiz do repositório, para
> **`fontes/fontes-legadas/`** (renome puro, nome interno preservado). O link relativo da linha 67,
> `../fontes-legadas/README.md`, deixou de resolver; o destino atual é
> [`../fontes/fontes-legadas/README.md`](../fontes/fontes-legadas/README.md) (§5 do mesmo documento), e a biblioteca de referências citada
> na linha 66 está em `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/`. O texto acima não foi alterado.
<!-- --- fim da nota datada T-328 --- -->
