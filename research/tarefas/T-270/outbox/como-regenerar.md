---
id: T-270.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-270
ator: cientifico-T270-s1
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# Como regenerar T-270

Os comandos rodam na raiz do repositório, com Node (medido com `v26.7.0`). A etapa 0 exige rede; a etapa 1, não.

## 1. Fontes externas (etapa 0; exige rede)

Proveniência, licença e profundidade de leitura: `research/tarefas/T-270/fontes-externas/README.md`.

**Onde estão os arquivos.** O bundle congelou tudo sob `fontes-t270/<x>`. Só cinco cópias verbatim ficaram em `fontes-t270/` (README, `history.md`, `LICENSE`, `lean-docs/378.md`, `lean-docs/032.md`, em `fontes-t270/openai-math/`). Os extratos, excertos, conferências, scripts e saídas de varredura foram movidos, depois do build, para `research/tarefas/T-270/fontes-externas/<x>` (mesmo subcaminho), porque `FONTES-E-ESCRITA.md` §8 item 3 reserva `fontes-tNNN` a cópia verbatim e `guardas-superficie.js` reprovou o preflight. Os arquivos `.txt`/`.json`/`.yaml` têm os mesmos bytes do bundle; `README.md`, `varreduras/COMANDOS.md` e os dois `.js` ganharam cabeçalho (o `sha256` do bundle está no histórico de cada um).

1. `git ls-remote https://github.com/openai/math` devolve `7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a` para `HEAD` e `refs/heads/main` (2026-10-26).
2. Baixar de `https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/<caminho>` os arquivos `CONTENTS.md`, `README.md`, `history.md`, `LICENSE`, `lean/formalization.yaml`, `lean/docs/378.md`, `lean/docs/032.md`, `preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf` e o `README.md` dessa pasta, num diretório vazio; não executar nada. Conferir com `research/tarefas/T-270/fontes-externas/openai-math/SHA256SUMS-downloads.txt` (rótulos locais).
3. `pdftotext -layout -enc UTF-8 paper.pdf t378.txt` (pdftotext 4.00; `sha256` do texto no sidecar do excerto).
4. Extratos:
   - `node fontes-t225/scripts/familias.js <CONTENTS.md> 032 079 378`
   - `node research/tarefas/T-270/fontes-externas/scripts/extrato-lean.js <formalization.yaml> ComparatorChallenges/SubexponentialSAT.json ComparatorChallenges/HodgeConjectureCMAbelianVarieties/main.json`
   - `node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js t378.txt 1-13 72-92 134-146 172-180 261-272 308-323 413-416 3624-3640`
   Conferir com o `alvo_sha256` de cada sidecar `.meta.md` (não há `SHA256SUMS-repo.txt`).
5. Seis famílias: `node fontes-t225/scripts/familias.js <CONTENTS.md> 003 007 011 012 021 026 | sha256sum` deve dar `62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd`, igual a `sha256sum fontes-t225/openai-math/CONTENTS-familias.txt`. Comandos e saídas em `fontes-externas/openai-math/comparacao/`.
6. Diff de árvore: `git clone --filter=blob:none --no-checkout https://github.com/openai/math` e `git diff --name-status fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb 7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a`. A API de comparação (`https://api.github.com/repos/openai/math/compare/<a>...<b>`) lista 4 commits (2710f995, 1581d4cb, 42907c9e, 7ef5c0cc) mas trunca os arquivos em 300; esse relato **não** foi congelado.
7. Varreduras de presença: os três comandos de `fontes-externas/varreduras/COMANDOS.md`.
8. Fora do bundle, só na etapa 0: `sha256sum fontes-t225/openai-math/README-openai-math.md` (4190 B) difere do README novo (4417 B); relato do executor, não congelado.

## 2. Bundle

**Atenção:** `build` e `refresh` pelo `manifesto-montagem.md` não funcionam mais: ele cita 15 caminhos `fontes-t270/…` que foram movidos para `research/tarefas/T-270/fontes-externas/`. A integridade se confere por `cmp` de cada arquivo de `bundle/arquivos/fontes-t270/` contra `fontes-t270/` ou `fontes-externas/` (14 idênticos; 2 diferentes, os que ganharam cabeçalho: `README.md` e `varreduras/COMANDOS.md`).

O bundle `bundle:25461751-69ff-4171-8791-c0b1c8fb6c79` foi montado assim:

```
node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-270 --project-root . --manifest research/tarefas/T-270/manifesto-montagem.md
```

`totalBytes` 607393 (`prova-contexto.md`), teto 1000000. O comando só se refaz com `bundle/` vazio.

## 3. Etapa 1 (sem rede, só o bundle)

`B=research/tarefas/T-270/bundle/arquivos`

```
node research/ferramentas/busca-literal.js buscar --termo 'Theorem 1.1 refutes ETH, SETH, Gap-ETH, and NSETH' --termo 'so our result does not imply that general NP problems' --termo 'Theorem 1.1 gives a running-time guarantee' --termo 'removes one basis for the hardness claims above' --termo 'For each fixed k' --termo 'Corollary 1.4. Let CL(n)' --termo 'admit subexponential time algorithms' --arquivo $B/fontes-t270/openai-math/excertos/378.excerto.txt --max-hits 50
```
Saída esperada: 7 hits, uma por termo (`tabelas/controle-citacoes-378.json`).

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo 'solver' --termo 'CP-SAT' --termo 'threshold' --termo 'timeout' --termo 'Jacobsthal' --termo 'primorial' --termo 'Hodge' --termo 'phase transition' --termo 'Random 3-SAT' --arquivo $B/fontes-t270/openai-math/excertos/378.excerto.txt --controle "Theorem::$B/fontes-t270/openai-math/excertos/378.excerto.txt" --max-hits 50
```
Saída esperada: zero hits e controle positivo `Theorem` reencontrado (`tabelas/ausencia-no-excerto-378.json`). O mesmo, com `factor|RSA|discrete|elliptic|primality|Riemann`, está em `tabelas/ausencia-fatoracao-no-excerto-378.json`.

```
node research/ferramentas/busca-literal.js buscar --regex --ignorar-caso --termo '\bETH\b' --termo 'SETH' --termo 'Exponential Time Hypothesis' --termo '#SAT' --termo 'muralha' --termo 'NP-hard' --termo 'NP-dif' --em $B/fontes-legadas --em $B/artigos --em $B/research/evidencias --em $B/research/objetivos --controle "muralha::$B/fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md" --max-hits 500
```
Saída esperada: 14 arquivos, 4 hits (`muralha` 1, `NP-dif` 3), zero para `\bETH\b`, `SETH`, `#SAT`, `Exponential Time Hypothesis` (`tabelas/presenca-no-bundle.json`).

As treze citações do projeto: `tabelas/controle-citacoes-projeto.json` (comando `busca-literal.js buscar --termo … --em $B/fontes-legadas --em $B/artigos --em $B/research/evidencias --em $B/research/objetivos`, termos listados no campo `consultas` do JSON). Saída esperada: 13 hits, um por termo.

A classificação de cada linha da tabela do `resultado.md` §4 é juízo do executor; nenhum script a calcula.
