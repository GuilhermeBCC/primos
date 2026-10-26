---
id: research.tarefas.t-270.fontes-externas.varreduras-comandos
tipo_documento: evidencia.resultado_processado
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# varreduras de presenca no projeto (T-270, cientifico-T270-s1, 2026-10-26)

Motor: `rg-harness` (ripgrep 14.1.1, embutido no executavel do Claude Code; `busca-literal.js motor`), com reconferencia JavaScript das linhas devolvidas (`linhas_divergentes` = 0 nas tres). Nunca `grep -i -F`.
Cada `.json` abaixo e a saida integral do comando, como `busca-literal.js` a devolve. Os `hits` carregam arquivo, linha e trecho.

**Denominador (igual nas tres):** 2156 arquivos legiveis varridos nas 7 raizes; 82 ilegiveis nao varridos (36 `.pdf` e 46 `.png`, contados por extensao sobre `arquivos_ilegiveis`). **Nao varrido:** `research/tarefas/`, `research/oportunidades/`, `research/governanca/`, `research/revisoes/`, `research/contexto/`, `research/avaliacoes/`, `research/entregas/`, `research/projecoes/`, `research/rodadas/`, `research/zeladoria/`, `research/migracao/`, `research/testes/`, `lib/`, `public/`, `test/`, codigo C/CUDA do projeto e os PDF/PNG ilegiveis. O resultado vale so para as 7 raizes e para as grafias listadas.

**Controle positivo.** `busca-literal.js` so emite o campo `controle_positivo` quando o total de hits e zero; nas tres houve hits e o campo e `null`. O instrumento estava lendo: na varredura 1, os termos de controle `muralha` e `NP-hard` foram reencontrados nos arquivos varridos, e `muralha` aparece em `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` (l.35 e l.143), arquivo do controle declarado; as varreduras 2 e 3 reencontraram outros termos do mesmo comando (`abelian`, `lower bound`) nas mesmas raizes. Um termo com zero hit convive, na mesma execucao, com termos que acharam hits.

## varredura-1-eth-sat.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo '\bETH\b' --termo 'SETH' --termo 'Exponential Time Hypothesis' --termo 'tempo exponencial' --termo '#SAT' --termo '\bk-SAT\b' --termo '\b3-SAT\b' --termo '\bSAT\b' --termo 'NP-hard' --termo 'NP-dif' --termo 'NP-complet' --termo 'muralha' --termo 'subexponencial' --termo 'sub-exponencial' --em research/linhagens --em research/evidencias --em research/labs --em research/objetivos --em artigos --em fontes-legadas --em fontes-t225/git --max-hits 5000 --controle "muralha::research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md" --controle "NP-hard::research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md"
```

arquivos varridos: 2156; ilegiveis: 82; total de hits: 147. Hits e arquivos distintos por termo (zero = termo sem hit nesta varredura):

| termo (regex) | hits | arquivos |
|---|--:|--:|
| `\bETH\b` | 0 | 0 |
| `SETH` | 1 | 1 |
| `Exponential Time Hypothesis` | 0 | 0 |
| `tempo exponencial` | 3 | 3 |
| `#SAT` | 0 | 0 |
| `\bk-SAT\b` | 4 | 3 |
| `\b3-SAT\b` | 1 | 1 |
| `\bSAT\b` | 100 | 28 |
| `NP-hard` | 6 | 3 |
| `NP-dif` | 6 | 4 |
| `NP-complet` | 2 | 2 |
| `muralha` | 4 | 3 |
| `subexponencial` | 0 | 0 |
| `sub-exponencial` | 20 | 13 |

## varredura-2-hodge-kakeya.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo 'Hodge' --termo 'abelian' --termo 'abeliana' --termo 'Kakeya' --termo 'Bochner' --termo 'local smoothing' --termo 'Tate conjecture' --em research/linhagens --em research/evidencias --em research/labs --em research/objetivos --em artigos --em fontes-legadas --em fontes-t225/git --max-hits 5000
```

arquivos varridos: 2156; ilegiveis: 82; total de hits: 82. Hits e arquivos distintos por termo (zero = termo sem hit nesta varredura):

| termo (regex) | hits | arquivos |
|---|--:|--:|
| `Hodge` | 0 | 0 |
| `abelian` | 50 | 27 |
| `abeliana` | 24 | 15 |
| `Kakeya` | 0 | 0 |
| `Bochner` | 0 | 0 |
| `local smoothing` | 0 | 0 |
| `Tate conjecture` | 8 | 5 |

## varredura-3-pnp-circuit.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo 'P *(=|≠|!=|vs\.?|versus) *NP' --termo 'NP *(≠|!=) *P' --termo 'time hypothesis' --termo 'lower bound' --termo 'cota inferior' --termo 'circuit' --termo 'circuito' --em research/linhagens --em research/evidencias --em research/labs --em research/objetivos --em artigos --em fontes-legadas --em fontes-t225/git --max-hits 5000
```

arquivos varridos: 2156; ilegiveis: 82; total de hits: 106. Hits e arquivos distintos por termo (zero = termo sem hit nesta varredura):

| termo (regex) | hits | arquivos |
|---|--:|--:|
| `P *(=|≠|!=|vs\.?|versus) *NP` | 2 | 2 |
| `NP *(≠|!=) *P` | 0 | 0 |
| `time hypothesis` | 0 | 0 |
| `lower bound` | 40 | 14 |
| `cota inferior` | 5 | 4 |
| `circuit` | 35 | 12 |
| `circuito` | 24 | 8 |

## Leitura (juizo do executor, nao saida de comando)

- `ETH` (palavra inteira, sem caixa) e `Exponential Time Hypothesis`: zero hits nas 7 raizes. O unico hit de `SETH` e em `svmult.cls` (classe LaTeX de terceiros dentro de `artigos/_outros-do-legado/labs/sato_tate_vertical_cliques/`), nao e a hipotese.
- `Hodge`, `Kakeya`, `Bochner` e `local smoothing`: zero hits. Os hits de `Tate conjecture` sao de `Sato-Tate conjecture` (a regex e sem caixa e casa o sufixo); os de `abelian` sao grupos abelianos ou superficies abelianas na ponte Langlands, nao a conjectura de Hodge.
- Zero nestas raizes nao e ausencia no projeto inteiro: ver o nao varrido acima.
