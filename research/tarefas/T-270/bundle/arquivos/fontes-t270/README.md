# fontes-t270 — fontes externas congeladas na etapa 0 de T-270

Criado na etapa 0 de `T-270` (ator `cientifico-T270-s1`, 2026-10-26) pelo mesmo caminho de `fontes-t225/`
(porta "nascido no repositorio" de `montar-contexto.js`). Nada aqui e conhecimento do projeto: e copia
de fonte externa ou extrato mecanico dela. Atualiza o registro de `fontes-t225/` (commit `fd4aeeb2`).

## openai-math/

Fonte: `https://github.com/openai/math`, commit `7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a`
(merge do PR #3, 2026-10-26T21:18:03Z). O sha completo veio de `git ls-remote https://github.com/openai/math`
(HEAD e `refs/heads/main` = esse sha, 2026-10-26). Os downloads foram feitos por
`curl -sSfL https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/<caminho>`
num diretorio vazio do scratchpad. Nenhum arquivo baixado foi executado.

| arquivo local | origem em openai/math @ 7ef5c0cc5ca4 | tratamento |
|---|---|---|
| `README-openai-math.md` | `README.md` | copia integral (4417 B) |
| `history.md` | `history.md` | copia integral (3888 B) |
| `LICENSE` | `LICENSE` | copia integral (11357 B); texto padrao Apache-2.0 |
| `lean-docs/378.md`, `lean-docs/032.md` | `lean/docs/378.md`, `lean/docs/032.md` | copia integral |
| `CONTENTS-familias-032-079-378.txt` | `CONTENTS.md` | extrato por `fontes-t225/scripts/familias.js` |
| `formalization-extrato-032-378.yaml` | `lean/formalization.yaml` | extrato por `scripts/extrato-lean.js` |
| `excertos/378.excerto.txt` | `preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf` | excerto por intervalos de linhas, `scripts/excerto-trechos.js` |
| `comparacao/seis-familias.txt` | `CONTENTS.md`, `lean/formalization.yaml` | conferencia das familias 003/007/011/012/021/026 |
| `comparacao/arvore-fd4aeeb2-7ef5c0cc.txt` | `git diff --name-status` entre os dois commits | conferencia por nome de caminho |
| `../varreduras/` | (nao e fonte externa) | tres varreduras de presenca sobre o projeto (`busca-literal.js`), com comandos, denominador e leitura em `varreduras/COMANDOS.md` |

`CONTENTS.md` integral (640943 B), `lean/formalization.yaml` integral (81913 B) e o PDF da familia 378
(887884 B, 67 paginas) **nao** estao aqui; seus `sha256` estao em `openai-math/SHA256SUMS-downloads.txt`.
Texto integral do PDF nao e congelado (mesma ressalva de `OP-897` para `fontes-t225/openai-math/integral/`):
so o excerto.

**Licenca.** O `LICENSE` do repositorio no commit `7ef5c0cc5ca4` e o texto padrao da Apache License 2.0
(`git hash-object LICENSE` = `261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64`, o mesmo `sha` que
`https://api.github.com/repos/openai/math/contents/` devolve para `LICENSE`), e o bloco `project` de
`lean/formalization.yaml` diz `license: "Apache-2.0"`. Isto e declaracao no nivel do repositorio; nao se
conferiu a licenca de cada manuscrito. Por isso a ressalva de `OP-897` e mantida aqui: so metadados,
extratos e excertos curtos, e a decisao de redistribuir texto integral continua sendo do dono.

**Lido e nao lido** (`AGENTS.md` 2.11). Familia 378: `[LIDO — abstract; §1 a §1.1.6; Teorema 1.1; Corolarios 1.2-1.4; Apendice C.1-C.2 com a prova do Corolario 1.4]`. Secoes 2-6 (tecnica) e Apendices A, B, D **nao lidas**: nenhuma afirmacao sobre elas. O excerto cobre so os trechos listados em `excertos/378.excerto.txt` (marcas `[... linhas omitidas a-b ...]`, numeros de linha do `pdftotext -layout -enc UTF-8` 4.00). A leitura e do texto do artigo, nao de verificacao da prova: o `history.md` congelado diz que um grupo independente (Impagliazzo, Paturi, Williams) ainda vai examina-la.

## Regenerar

```
git ls-remote https://github.com/openai/math
# baixar CONTENTS.md README.md history.md LICENSE lean/formalization.yaml lean/docs/378.md lean/docs/032.md
# e o PDF de preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/ do commit fixo; conferir com
sha256sum -c openai-math/SHA256SUMS-downloads.txt   # (nomes locais; os do PDF e README do preprint estao com rotulo)
node fontes-t225/scripts/familias.js <CONTENTS.md> 032 079 378
node fontes-t270/scripts/extrato-lean.js <formalization.yaml> ComparatorChallenges/SubexponentialSAT.json ComparatorChallenges/HodgeConjectureCMAbelianVarieties/main.json
pdftotext -layout -enc UTF-8 paper.pdf t378.txt
node fontes-t270/scripts/excerto-trechos.js t378.txt 1-13 72-92 134-146 172-180 261-272 308-323 413-416 3624-3640
```

Os dois scripts de `scripts/` sao codigo auxiliar de extracao, nao conhecimento. `sha256` dos arquivos deste
diretorio: `SHA256SUMS-repo.txt`.
