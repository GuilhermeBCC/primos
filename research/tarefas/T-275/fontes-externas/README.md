---
id: research.tarefas.t-275.fontes-externas.readme
tipo_documento: evidencia.workflow
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# T-275 — fontes externas e extratos do projeto (etapa 0)

Criado na etapa 0 de `T-275` (ator `cientifico-T275-s1`, 2026-10-27). **Duas pastas**, separadas por `research/governanca/FONTES-E-ESCRITA.md` §8:

- `fontes-t275/` (raiz do repositório): só **cópia verbatim**, cada uma com sidecar `.meta.md` e histórico. Dezesseis arquivos de três repositórios `openai/*` (Apache-2.0), cada um no commit resolvido por `git ls-remote`.
- Esta pasta, `research/tarefas/T-275/fontes-externas/`: excertos, somas, varreduras e conferências que o projeto escreveu. Nada aqui é conhecimento do projeto nem cópia verbatim.

## Repositórios (HEAD em 2026-10-27, `git ls-remote https://github.com/openai/<repo>.git HEAD`)

| repositório | commit | lido |
|---|---|---|
| `openai/PrimeGaps186` | `61340d0b74163003b32756bb16e91d9209a5e330` | `[LIDO — README integral; Challenge.lean l.1-140 (enunciado dos dois axiomas de Kloosterman e das definições); formalization.yaml integral; short_gaps_numerics.pdf: resumo, §1.1 até Tabela 1.1 e referências (l.1-200 e 1633-fim do pdftotext)]`. **Não lidos:** `PrimeGaps186.lean` (10312565 B), `prime_gap_186_certificate.py` (112171 B; não baixado, não executado), o resto do PDF (tabelas 1.2 a §2), e o **artigo principal "Improved short gaps between primes"** (ref. [8] do PDF), que não está no repositório. |
| `openai/LongGapsBetweenPrimes` | `03a1190d0bc5502d9f54eeb60ad3e45e22b0df0b` | `[LIDO — texto completo de long_gaps.pdf (8 páginas): resumo, §1-§4, referências]`; README, Challenge.lean, formalization.yaml integrais. **Não lidos:** `LongGapsBetweenPrimes.lean` (231710 B) e o PDF `long_gaps_abridged_cot.pdf` (não baixado). A prova do §4 foi lida por inteiro, **não verificada**: nenhum passo foi reproduzido. |
| `openai/ten-proofs` | `94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6` | `[LIDO — capítulo 9 de ten-proofs-oai.pdf (l.17016 a ~17510 do pdftotext: resumo, §1-§3, referências)]`; README, formalization.yaml, `ComparatorChallenges/I_MulticolorTriangleRamsey.{lean,json}` integrais. **Não lidos:** `MulticolorTriangleRamsey.lean` (125769 B), capítulos 1-8 e 10, `reasoning-walkthroughs.pdf`. Prova do capítulo 9 lida, não verificada. |
| (terceiros) Fouvry–Kowalski–Michel, *The Friedlander–Iwaniec character sum* (2013) | PDF `people.math.ethz.ch/~kowalski/friedlander-iwaniec-sum.pdf` | `[LIDO — enunciados do Teorema 1 e da Proposição 2 (p. 1)]`; resto não lido |
| (terceiros) Polymath, *Variants of the Selberg sieve, and bounded intervals containing many primes*, arXiv:1407.4897 | página arxiv.org/abs/1407.4897 | `[LIDO — abstract, via resumo parafraseado do WebFetch, não verbatim]`: H_1 ≤ 246 incondicional, H_1 ≤ 12 sob Elliott–Halberstam (Maynard), 6 sob Elliott–Halberstam generalizada. Corpo não lido. |
| (terceiros) Ford–Green–Konyagin–Maynard–Tao, *Long gaps between primes*, JAMS 31 (2018), arXiv:1412.5029 | página arxiv.org/abs/1412.5029 | `[LIDO — título, autores, referência; abstract só parcial via WebFetch]`. A cota de FGKMT usada neste mapeamento é a que **long_gaps.pdf atribui a eles** (§1, 2ª fórmula após (1.1)), não leitura do artigo deles. |

**Não confundir:** a página arXiv 1409.8361 é a retrospectiva do Polymath ("a retrospective") e não o artigo 8b; 1410.8204 não é matemática (WebFetch devolveu astrofísica). Os dois ids saíram da memória do executor e foram descartados depois de abertos; o id correto do 8b é 1407.4897.

## Licença

Os três `LICENSE` são Apache-2.0: `PrimeGaps186/LICENSE` e `ten-proofs/LICENSE` têm sha256 `c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4` (`git hash-object` = `261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64`, o texto padrão); `LongGapsBetweenPrimes/LICENSE` tem 11358 B, sha256 `cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30`, `git hash-object` = `d645695673349e3947e8e5ae42332d0ac3164cd7`, e `diff` contra o de PrimeGaps186 devolve só uma linha em branco a mais no início. Os três `formalization.yaml` dizem `license: "Apache-2.0"` (o de ten-proofs não foi conferido por `grep` neste ato; o de PrimeGaps186 e o de LongGaps trazem o bloco `project`). **Congelado:** só os arquivos dos repositórios (README, LICENSE, formalization.yaml, Challenge.lean, comparator, `short_gaps_numerics.pdf`, que está versionado no repositório). **Não congelado:** `long_gaps.pdf` e `ten-proofs-oai.pdf` (hospedados em `cdn.openai.com`, sem licença declarada no que foi lido) e o PDF do FKM (terceiro): só excerto curto em `excertos/`, mesma ressalva de `OP-897`. Nenhum arquivo baixado foi executado; os PDFs foram abertos por `pdftotext` (Xpdf/Poppler 4.00).

## Conteúdo desta pasta

| arquivo | o que é |
|---|---|
| `excertos/long_gaps.excerto.txt` | `pdftotext -layout -enc UTF-8` de `long_gaps.pdf`, linhas 1-66, 75-82, 175-232 (via `research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js`, que só lê) |
| `excertos/ten-proofs-cap9.excerto.txt` | idem, `ten-proofs-oai.pdf`, linhas 43-44, 17016-17034, 17060-17140 |
| `excertos/fkm-prop2.excerto.txt` | idem, FKM, linhas 40-62 |
| `SHA256SUMS-downloads.txt` | sha256 e tamanho de cada download, inclusive texto derivado e os arquivos **não** baixados |
| `varreduras/COMANDOS.md` | comandos, motor, denominador, controles e contagens das varreduras (projeto e textos baixados) |
| `varreduras/*.json`, `*.txt` | saída integral de cada comando |

## Regenerar

```
git ls-remote https://github.com/openai/PrimeGaps186.git HEAD   # 61340d0b74163003b32756bb16e91d9209a5e330
git ls-remote https://github.com/openai/LongGapsBetweenPrimes.git HEAD   # 03a1190d0bc5502d9f54eeb60ad3e45e22b0df0b
git ls-remote https://github.com/openai/ten-proofs.git HEAD   # 94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6
# arquivos de fontes-t275/: curl -sL https://raw.githubusercontent.com/openai/<repo>/<commit>/<caminho>; conferir com o alvo_sha256 de cada sidecar
curl -sL -o long_gaps.pdf https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/long_gaps.pdf     # sha256 em SHA256SUMS-downloads.txt
curl -sL -o ten.pdf https://cdn.openai.com/pdf/ten-proofs-oai.pdf
pdftotext -layout -enc UTF-8 long_gaps.pdf long_gaps.u8.txt
node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js long_gaps.u8.txt 1-66 75-82 175-232
```
