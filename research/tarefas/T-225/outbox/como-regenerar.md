---
id: T-225.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-225
ator: cientifico-T225-s1
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Como regenerar T-225

Os comandos rodam na raiz do repositório, com Node (medido com `v26.7.0`), sem rede.

## 1. Fontes externas (etapa 0; exige rede)

Proveniência e regra de excerto: `fontes-t225/README.md`.

1. Baixar de `https://raw.githubusercontent.com/openai/math/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/<caminho>`
   os PDFs da tabela do README, o `CONTENTS.md`, o `README.md`, o `lean/formalization.yaml`, os
   `lean/docs/NNN.md` e os `lean/ComparatorChallenges/*.lean`. Use um diretório vazio e não
   execute nada do que for baixado.
2. Conferir os downloads contra `fontes-t225/openai-math/SHA256SUMS-downloads.txt` com
   `sha256sum -c`.
3. Extrair o texto com `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00).
4. Gerar os extratos:
   - excertos: `SECFIM=3 node fontes-t225/scripts/excerto.js <txt>`;
   - famílias: `node fontes-t225/scripts/familias.js`;
   - Lean: `node fontes-t225/scripts/formaliz.js`.

   Os argumentos estão no README. Conferir o resultado com `fontes-t225/SHA256SUMS-repo.txt`.

## 2. Bundle

O bundle `bundle:efdcf614-e4a6-4a33-96ba-8ae0425bf73e` foi montado assim:

```
node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-225 --project-root . --manifest research/tarefas/T-225/manifesto-montagem.md
```

O build congelou 84 fontes, com `totalBytes` 948195 (`prova-contexto.md`). O comando só se refaz
com o diretório `bundle/` vazio.

## 3. Etapa 1 (sem rede, só o bundle)

```
node research/tarefas/T-225/outbox/codigo/verifica-trechos.js > research/tarefas/T-225/outbox/tabelas/verifica-trechos.txt
node research/tarefas/T-225/outbox/codigo/tabela.js > research/tarefas/T-225/outbox/tabelas/tabela-contagem.txt
```

- **`verifica-trechos.js`** confere os 46 trechos citados, verbatim. Também roda os dois
  controles. Saída esperada: `trechos: 46; ausentes: 0`. Sai com código 2 se um controle falhar.
- **`tabela.js`** regera `tabelas/familia-x-afirmacao.csv`, com 138 células, e a contagem por
  classe. Saída esperada: `{"superada":5,"intocada":123,"complementada":7,"contradita":3}`.

A classificação de cada célula é juízo do executor. Ela está escrita em `tabela.js`; o script
não a calcula.

## 4. Varreduras de presença sobre as 28 fontes do projeto no bundle

Defina `B=research/tarefas/T-225/bundle/arquivos` e use as mesmas cinco raízes nos dois comandos:

```
--em $B/fontes-legadas --em $B/artigos --em $B/research/evidencias --em $B/research/labs --em $B/fontes-t225/git
```

**`tabelas/portao-bundle-1.json`**

```
node research/ferramentas/portao-precedencia.js buscar \
  --termo "λ(n)" --termo Liouville --termo Chowla --termo Möbius --termo "μ(n)" --termo "M(x)" \
  --termo Elliott --termo Poisson-Dirichlet --termo Dickman --termo "maior fator" \
  --termo "largest prime factor" --termo p-1 --termo Ford --termo Maynard --termo "C log p" \
  --termo "positive proportion" --termo "proporção positiva" --termo Vinogradov \
  --termo não-resíduo --termo nonresidue \
  <cinco raízes> \
  --controle "Ford::$B/fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md" \
  --controle "Möbius::$B/fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md" \
  --controle "Vinogradov::$B/fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md" \
  --max-hits 400
```

**`tabelas/portao-bundle-2.json`**

```
node research/ferramentas/portao-precedencia.js buscar \
  --termo Poisson-Dirichlet --termo Dickman --termo "maior fator primo" \
  --termo "largest prime factor" --termo Erdős-Pomerance --termo Konyagin --termo totiente \
  --termo "PD(1)" --termo smooth --termo suave --termo Chowla --termo Liouville \
  --termo zero-free --termo "livre de zeros" --termo 7/8 --termo Siegel \
  <cinco raízes> \
  --controle "Poisson::$B/fontes-legadas/brain/REGISTRY.md" \
  --controle "entropia::$B/fontes-t225/git/brain-README.md" \
  --controle "Mertens::$B/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md" \
  --controle "Jacobsthal::$B/fontes-legadas/brain/REGISTRY.md" \
  --max-hits 400
```

As consultas da montagem (405 arquivos) estão em `fontes-t225/portao/COMANDOS.md`.
