---
id: T-236.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-236
ator: cientifico-T236-s1
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# Como regenerar T-236

Comandos na raiz do repositório, Node `v26.7.0`.

## 1. Fontes externas (etapa 0; exige rede)

Em um diretório vazio, fora do repositório, uma subpasta por fonte, baixar com
`curl -sS -L -A "Mozilla/5.0" -o <arquivo> <url>` (HTTP 200 esperado, `application/pdf`):

| subpasta/arquivo | URL |
|---|---|
| `hagedorn/wb.pdf` | `https://web.archive.org/web/20260612023851id_/https://hagedorn.pages.tcnj.edu/files/2022/08/Jacobsthal.pdf` |
| `hs/hspub.pdf` | `https://web.archive.org/web/20250907155506id_/https://www.ams.org/journals/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf` |
| `cw-pub/cwpub.pdf` | `https://web.archive.org/web/20250915073233id_/https://www.ams.org/journals/mcom/2015-84-293/S0025-5718-2014-02896-2/S0025-5718-2014-02896-2.pdf` |

1. Conferir o `sha256` de cada PDF contra `fonte_sha256_pdf` do extrato correspondente em
   `research/tarefas/T-236/fontes-externas/` (Hagedorn `b6b4b468...688c0`, Hajdu-Saradha `8f5a6321...91db`,
   Costello-Watts `fff6d0fb...7cf`; valores inteiros nos extratos).
2. Extrair com `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00, `/mingw64/bin/pdftotext`), nomes
   `wb.txt`, `hspub.txt`, `cwpub.txt` ao lado de cada PDF; conferir `extracao_sha256_texto_integral`.
3. Regerar os extratos num diretório de saída à parte e comparar com os congelados:
   `node research/tarefas/T-236/fontes-externas/extrato236.js <dir com hagedorn/, hs/, cw-pub/> <dir de saída>`.
   O `process.version` (`v26.7.0`) está impresso na seção 5 de cada extrato.

As tentativas que falharam (ams.org, hagedorn.pages.tcnj.edu direto: HTTP 403; navegador; WebFetch) estão em
`fontes-externas/tentativas.md`, com URL, status e data.

## 2. Bundle

```
node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-236 --project-root . --manifest research/tarefas/T-236/manifesto-montagem.md
```

Produziu `bundle:7ff518c6-852b-4520-952a-497007d46a4c`, `totalBytes` 683219 (`bundle/prova-contexto.md`, linha
"totalBytes comparado ao teto"). O comando só se refaz com `bundle/` vazio. O portão de precedência da montagem
está com comando e saída integral em `research/tarefas/T-236/montagem/portao-precedencia.md`.

## 3. Etapa 1 (sem rede, só o bundle)

```
node research/tarefas/T-236/outbox/codigo/verifica-trechos.js > research/tarefas/T-236/outbox/tabelas/verifica-trechos.txt
```

Saída esperada: `falhas: 0` e exit 0; seção 1 com 16 trechos OK, seção 2 com 6 negativos com 0 ocorrências, seção 3
com `pares lidos: 49`, seção 4 com `coincidem com a Tabela 1: 15` de 15, seção 5 com 24 de 24. O exit é 2 se algo
falhar.

Digests (bytes do arquivo, LF):

| arquivo | sha256 |
|---|---|
| `codigo/verifica-trechos.js` | `6e2b096f10f22f144cc1175e719ecc7f49f68812d9dfd4c249f827098d374724` |
| `tabelas/verifica-trechos.txt` | `aa93db8b0e4e6706060a2ab165f50e8e15d89fa04bcb4ea7fc9eb9cfbd067f9e` |
| `fontes-externas/extrato236.js` (etapa 0) | `ee72ceaebc3418aeb9c1e420e4b3d7f548d44db1dd960d35f34f1de9d4c795b9` |

Comando dos digests: `sha256sum <arquivo>` na raiz do repositório.

## 4. Ressalvas de reprodução

- Os PDFs vêm do Internet Archive; se o snapshot sumir, a reprodução da etapa 0 depende de outra cópia
  legítima (ams.org com navegador, página do autor). O digest do PDF diz se é a mesma.
- A primeira versão de `verifica-trechos.js` buscava no arquivo inteiro e reprovou dois controles negativos que
  reapareciam na seção 5 do extrato; a versão entregue restringe à seção 4. O `sha256` acima é da versão entregue.
