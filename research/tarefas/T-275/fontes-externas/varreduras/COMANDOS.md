---
id: research.tarefas.t-275.fontes-externas.varreduras-comandos
tipo_documento: evidencia.resultado_processado
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# varreduras de presença (T-275, cientifico-T275-s1, 2026-10-27)

Motor: `rg-harness` (ripgrep 14.1.1, embutido no executável do Claude Code; `node research/ferramentas/busca-literal.js motor`), reconferência JavaScript das linhas devolvidas (`linhas_divergentes` = 0 em todas). Nunca `grep -i -F`. Cada arquivo desta pasta é a saída integral do comando, como `busca-literal.js` a devolve.

**Denominador das varreduras do projeto (A, B, C):** 2156 arquivos legíveis nas 7 raízes `artigos`, `fontes-legadas`, `fontes-t225/git`, `research/evidencias`, `research/labs`, `research/linhagens`, `research/objetivos`; 82 ilegíveis, não varridos (36 `.pdf` e 46 `.png`, pelo campo `arquivos_ilegiveis` de `varredura-1-repos-novos.json`). **Não varrido:** `research/tarefas/`, `research/oportunidades/`, `research/governanca/`, `research/revisoes/`, `research/entregas/`, `research/contexto/`, `research/avaliacoes/`, `research/projecoes/`, `research/migracao/`, `lib/`, `public/`, `test/`, código C/CUDA e os PDF/PNG. O resultado vale para essas raízes e para as grafias listadas. Zero hit é "zero hits para estas consultas", não prova de que o projeto nunca tratou o tema.

**Controle positivo.** `busca-literal.js` só preenche `controle_positivo` quando o total é zero; nas varreduras com hit o campo é `null`, e o instrumento é conferido pela reaparição de termos conhecidos: `Jacobsthal` (183 hits em 50 arquivos, o mesmo valor em A e B) e `Cram[eé]r` (200 hits).

## A. varredura-1-repos-novos.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --permitir-ilegiveis --termo 'PrimeGaps186' --termo 'LongGapsBetweenPrimes' --termo 'ten-proofs' --termo 'ten advances' --termo 'Erd[oő]s problem' --termo 'Erd[oő]s 183' --termo 'GPT 6 Astra' --termo 'Jacobsthal' --em artigos --em fontes-legadas --em fontes-t225/git --em research/evidencias --em research/labs --em research/linhagens --em research/objetivos
```

2156 legíveis, 82 ilegíveis, 183 hits no total: **zero** para `PrimeGaps186`, `LongGapsBetweenPrimes`, `ten-proofs`, `ten advances`, `Erd[oő]s problem`, `Erd[oő]s 183`, `GPT 6 Astra`; 183 para o controle `Jacobsthal`. (Uma primeira execução sem `--permitir-ilegiveis` saiu com `CORPUS_ILEGIVEL` e foi refeita; a falha era do corpus, não do termo.)

## B. varredura-2-gaps-jacobsthal.json

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --max-hits 5000 --termo 'Jacobsthal' --termo 'Westzynthius' --termo 'Rankin' --termo 'Erd[oő]s.Rankin' --termo 'Konyagin' --termo 'FGKMT' --termo 'Polymath' --termo 'bounded gaps' --termo 'Cram[eé]r' --termo 'Kloosterman' --termo 'Deligne' --termo 'Elliott.Halberstam' --termo 'prime gaps' --termo 'gaps? maxima' <as mesmas 7 raízes>
```

2156 legíveis, 82 ilegíveis, 579 hits. Hits e arquivos distintos por termo: `Jacobsthal` 183/50; `Westzynthius` 2/1 (`artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex` l.393-394, só a entrada bibliográfica); `Rankin` 79/43 (não conferido hit a hit; inclui outros Rankin); `Erd[oő]s.Rankin` 0/0; `Konyagin` 6/4; `FGKMT` 2/1 (`draft_artigo_fase1.tex` l.218 e l.278); `Polymath` 4/4 (os quatro hits estão em `IPR-compilado-literatura.md` l.209, `IPR-primos-ramsey-inevitabilidade-estrutural.md` l.449 e nas origens legadas, e são o Polymath de Hales–Jewett, não o de lacunas limitadas); `bounded gaps` 4/4 (`artigos/06_tensorial_uniformity/en/main.tex` l.318, `paper_primorial_dilation.md` l.247, `referencias.md` l.12, `SHD-referencias.md` l.43); `Cram[eé]r` 200/72; `Kloosterman` 13/7; `Deligne` 0/0; `Elliott.Halberstam` 42/23; `prime gaps` 20/11; `gaps? maxima` 24/6.

## C. varredura-3-ramsey-multicolor.json (e a versão completa com Paley)

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --permitir-ilegiveis --max-hits 200 --termo 'multicolo' --termo 'R_[kn]\(3\)' --termo 'Schur' --termo 'Shannon capacity' --termo 'R\(3, ?10\)' --termo 'R\(22, ?22\)' --termo 'Erd[oő]s.{0,6}183' <as mesmas 7 raízes>
```

2156 legíveis, 82 ilegíveis, 55 hits. `multicolo` 10/3; `R_[kn]\(3\)` 4/4 (todos de uma relação S(n) ≤ R_n(3) − 2: `primos_ramsey_inevitabilidade_estrutural.md` l.110, `compilado_literatura.md` l.42 e as cópias `research/linhagens/ipr/`); `Schur` 28/6; `Shannon capacity` 0/0; `R\(3, ?10\)` 4/4; `R\(22, ?22\)` 9/2; `Erd[oő]s.{0,6}183` 0/0. `varredura-3-completa-com-paley.json` é a mesma varredura com o termo `Paley` acrescentado (1226 hits em 174 arquivos; 1281 hits no total): 456 KB, fora do bundle, guardada só para regenerar a contagem.

## D. objetivos-termos.txt

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo 'gap' --termo 'lacuna' --termo 'Jacobsthal' --termo 'Ramsey' --termo 'Paley' --termo 'cobertura' --termo 'bacia' --termo 'Erd[oő]s' --termo 'Cram[eé]r' --em research/objetivos/OBJETIVOS.md --controle 'primorial::research/objetivos/OBJETIVOS.md'
```

1 arquivo, **zero hits** para os nove termos; controle positivo `primorial` reencontrado (3 hits, `passou: true`, `atesta_ausencia: false`). O texto de `research/objetivos/OBJETIVOS.md` não nomeia gaps, Jacobsthal, Ramsey, Paley, cobertura, bacia, Erdős nem Cramér.

## E. long_gaps-ausencia.txt (texto baixado, não projeto)

```
node research/ferramentas/busca-literal.js buscar --termo Jacobsthal --termo "covering system" --termo primorial --termo Maier --termo Pomerance --termo Iwaniec --termo Konyagin --termo "Erdős–Rankin" --em <long_gaps.u8.txt> --controle "Rankin::<long_gaps.u8.txt>" --controle "Konyagin::<long_gaps.u8.txt>" --ignorar-caso
```

`<long_gaps.u8.txt>` = `pdftotext -layout -enc UTF-8` de `long_gaps.pdf`, 29317 B (sha256 em `SHA256SUMS-downloads.txt`), copiado transitoriamente para dentro do projeto porque a ferramenta recusa caminho fora dele, e apagado depois. 1 arquivo, 0 ilegíveis. **Zero hits** para `Jacobsthal`, `covering system`, `primorial`, `Maier`, `Pomerance`, `Iwaniec`; 6 hits para os controles (`Konyagin` 4, `Erdős–Rankin` 2). Limite do instrumento: o `pdftotext` mantém ligaduras tipográficas (`ﬁ`, `ﬀ`); nenhum dos termos zerados as contém.

## F. ten-proofs-termos.txt (texto baixado, não projeto)

```
node research/ferramentas/busca-literal.js buscar --termo Paley --termo Schur --termo Jacobsthal --termo "quadratic residue" --termo circulant --termo clique --termo "R(k, k)" --termo "R(3, 10)" --termo Shannon --em <ten.u8.txt> --controle "Shannon::<ten.u8.txt>" --ignorar-caso --max-hits 400
```

`<ten.u8.txt>` = texto de `ten-proofs-oai.pdf`, 253 páginas, 915105 B. 1 arquivo, 0 ilegíveis, 15 hits: `Schur` 9 e `Shannon` 6, e **zero** para `Paley`, `Jacobsthal`, `quadratic residue`, `circulant`, `clique`, `R(k, k)`, `R(3, 10)` no livro inteiro, portanto também no capítulo 9. Dos 9 hits de `Schur`, 5 caem entre as linhas 17016 e 18000 e são todos entradas de referências do capítulo 9 (l.17424, 17468, 17472, 17494, 17500); os outros 4 ficam fora dessa faixa e não foram inspecionados.
