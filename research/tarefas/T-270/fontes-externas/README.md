---
id: research.tarefas.t-270.fontes-externas.readme
tipo_documento: evidencia.workflow
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# T-270 — fontes externas e extratos do projeto (etapa 0)

Criado na etapa 0 de `T-270` (ator `cientifico-T270-s1`, 2026-10-26). **Duas pastas**, separadas por `research/governanca/FONTES-E-ESCRITA.md` §8:

- `fontes-t270/` (raiz do repositório): só **cópia verbatim**, cada uma com sidecar `.meta.md` e histórico. Cinco arquivos de `openai/math` no commit `7ef5c0cc5ca4`.
- Esta pasta, `research/tarefas/T-270/fontes-externas/`: extratos, excertos, conferências, scripts e saídas de varredura que o projeto escreveu. Nada aqui é conhecimento do projeto nem cópia verbatim.

**Aviso de localização.** O bundle `bundle:25461751-69ff-4171-8791-c0b1c8fb6c79` congelou estes arquivos com o caminho `fontes-t270/<x>` (por exemplo `fontes-t270/varreduras/COMANDOS.md`). Depois do `build`, `guardas-superficie.js` reprovou o preflight por haver extrato e script dentro de `fontes-t270/`, e eles foram movidos para esta pasta, mantendo o subcaminho. `fontes-t270/<x>` no bundle = `research/tarefas/T-270/fontes-externas/<x>` aqui. Os arquivos sem cabeçalho próprio (`.txt`, `.json`, `.yaml`) têm os mesmos bytes do bundle (`alvo_sha256` no sidecar). `README.md`, `varreduras/COMANDOS.md` e os dois `.js` ganharam cabeçalho ao entrar em `research/`; o `sha256` que o bundle congelou para cada um está em `bundle/prova-contexto.md` (coluna `frozen_sha256`) e na primeira entrada do histórico do arquivo.

## openai-math/ (commit `7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a`, 2026-10-26)

`git ls-remote https://github.com/openai/math` devolveu esse sha para `HEAD` e `refs/heads/main` (merge do PR #3). Downloads por `curl -sSfL https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/<caminho>`, num diretório vazio do scratchpad; nada baixado foi executado.

| arquivo | origem | tratamento |
|---|---|---|
| `fontes-t270/openai-math/README-openai-math.md`, `history.md`, `LICENSE`, `lean-docs/378.md`, `lean-docs/032.md` | `README.md`, `history.md`, `LICENSE`, `lean/docs/378.md`, `lean/docs/032.md` | cópia verbatim, na raiz |
| `openai-math/CONTENTS-familias-032-079-378.txt` | `CONTENTS.md` | extrato por `fontes-t225/scripts/familias.js` |
| `openai-math/formalization-extrato-032-378.yaml` | `lean/formalization.yaml` | extrato por `scripts/extrato-lean.js` |
| `openai-math/excertos/378.excerto.txt` | `preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf` | excerto por intervalos de linhas, `scripts/excerto-trechos.js` |
| `openai-math/comparacao/seis-familias.txt` | `CONTENTS.md`, `lean/formalization.yaml` | conferência das famílias 003/007/011/012/021/026 |
| `openai-math/comparacao/arvore-fd4aeeb2-7ef5c0cc.txt` | `git diff --name-status` entre os dois commits | conferência por nome de caminho |
| `openai-math/SHA256SUMS-downloads.txt` | `sha256sum` dos downloads | inclui os não congelados |
| `varreduras/` | (não é fonte externa) | três varreduras de presença no projeto (`busca-literal.js`); comandos, denominador e leitura em `varreduras/COMANDOS.md` |

`CONTENTS.md` integral (640943 B), `lean/formalization.yaml` integral (81913 B), o PDF da família 378 (887884 B, 67 páginas) e o texto dele **não** foram congelados; os `sha256` estão em `openai-math/SHA256SUMS-downloads.txt`. Texto integral do PDF não é congelado (mesma ressalva de `OP-897` para `fontes-t225/openai-math/integral/`): só o excerto.

**Licença.** O `LICENSE` do repositório no commit `7ef5c0cc5ca4` é o texto padrão da Apache License 2.0 (`git hash-object LICENSE` = `261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64`, o mesmo `sha` que `https://api.github.com/repos/openai/math/contents/` devolve para `LICENSE`), e o bloco `project` de `lean/formalization.yaml` diz `license: "Apache-2.0"`. É declaração no nível do repositório; a licença de cada manuscrito não foi conferida. A ressalva de `OP-897` foi mantida: das fontes de terceiros só entram cópias pequenas e de metadado, extratos e excertos curtos, e a decisão sobre texto integral é do dono.

**Lido e não lido** (`AGENTS.md` 2.11). Família 378: `[LIDO — abstract; §1 a §1.1.6; Teorema 1.1; Corolários 1.2-1.4; Apêndice C.1-C.2 com a prova do Corolário 1.4]`. Seções 2-6 (técnica) e Apêndices A, B, D **não lidas**: nenhuma afirmação sobre elas. O excerto cobre só os trechos listados em `openai-math/excertos/378.excerto.txt` (marcas `[... linhas omitidas a-b ...]`, números de linha do `pdftotext -layout -enc UTF-8` 4.00). A leitura é do texto do artigo, não de verificação da prova: o `history.md` congelado diz que um grupo independente (Impagliazzo, Paturi, Williams) ainda vai examiná-la.

## Regenerar

```
git ls-remote https://github.com/openai/math
# baixar CONTENTS.md README.md history.md LICENSE lean/formalization.yaml lean/docs/378.md lean/docs/032.md
# e o PDF de preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/ do commit fixo; conferir
# os sha256 com openai-math/SHA256SUMS-downloads.txt (rótulos locais; o PDF e o README do preprint têm rótulo próprio)
node fontes-t225/scripts/familias.js <CONTENTS.md> 032 079 378
node research/tarefas/T-270/fontes-externas/scripts/extrato-lean.js <formalization.yaml> ComparatorChallenges/SubexponentialSAT.json ComparatorChallenges/HodgeConjectureCMAbelianVarieties/main.json
pdftotext -layout -enc UTF-8 paper.pdf t378.txt
node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js t378.txt 1-13 72-92 134-146 172-180 261-272 308-323 413-416 3624-3640
```
