---
id: T-240.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-240
ator: cientifico-T240-s1
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# Como regenerar T-240

Comandos na raiz do repositorio, Node `v26.7.0`.

## 1. Fontes externas (etapa 0; exige rede)

Em um diretorio vazio fora do repositorio (por exemplo `<tmpdir>/t240`), uma subpasta por fonte, baixar com
`curl -sS -L -A "Mozilla/5.0" -o <arquivo> <url>` (HTTP 200, `application/pdf` esperado):

| arquivo | URL | sha256 esperado |
|---|---|---|
| `dema/dema.pdf` | `https://web.archive.org/web/20241110235450id_/https://www.degruyter.com/document/doi/10.1515/dema-1978-0121/pdf?licenseType=open-access` | `1878afbe3470a4d7503e9dbc3b32b67b982257c3b037e702a8ea2a3c64c0a0d4` |
| `aa/aa.pdf` | `https://web.archive.org/web/20250625083209id_/http://matwbn.icm.edu.pl/ksiazki/aa/aa19/aa1911.pdf` | `06040f87def68292d403b5f9562a2e116b6d0b3334974ec291368a0799e4a23e` |
| `hs/hs.pdf` | `https://web.archive.org/web/20250907155506id_/https://www.ams.org/journals/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf` | `8f5a6321e8baf0accb42c31d01dd4472bedb97398889f7fa1ec3cfcb5aa291db` |
| `cw/cw.pdf` | `https://web.archive.org/web/20250915073233id_/https://www.ams.org/journals/mcom/2015-84-293/S0025-5718-2014-02896-2/S0025-5718-2014-02896-2.pdf` | `fff6d0fb4d66d1f7a048650f86434f9a6bd32d3ff1e97cdd60ba0c677df3e7cf` |

Conferir com `sha256sum`. Extrair o texto de `dema.pdf`, `hs.pdf` e `cw.pdf` com `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00,
`/mingw64/bin/pdftotext`) e copiar os tres `.txt` para um diretorio `txt/` com os nomes `dema.txt`, `hs.txt`, `cw.txt`:

    node research/tarefas/T-240/fontes-externas/extrato240.js <tmpdir>/t240/txt

O script confere sha256 e numero de linhas das tres entradas (se divergirem, aborta) e imprime os blocos que estao nos extratos.
`aa.pdf` (Acta Arith. 1971) e uma digitalizacao sem camada de texto (`pdftotext` devolve 0 linhas): as paginas da revista 1-3 e 28-30 foram lidas
como imagem (`pdftoppm -r 250 -f <n> -l <n> aa.pdf <prefixo>`, MiKTeX) e transcritas a mao em `IWA-1971-actaarith-19-1-extrato.md`;
a reconferencia e visual. O `dema.pdf` tem camada OCR que perde simbolos; as formulas das pp. 225, 226 e 230 sao leitura da imagem
(`pdftoppm -r 130 -png dema.pdf p`).

## 2. Onde o projeto atribui algo a Iwaniec (etapa 0)

    node research/ferramentas/busca-literal.js buscar --termo Iwaniec --em fontes-legadas --em artigos --em research/linhagens --em research/claims --em research/oportunidades --controle "Iwaniec::research/oportunidades/OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.md" --max-hits 400

(motor ripgrep 14.1.1 despachado pelo harness; 67 ocorrencias; saida e filtro em `montagem/busca-atribuicoes.md`).

## 3. Verificacao (etapa 1; so le o bundle)

    node research/tarefas/T-240/outbox/codigo/verifica-t240.js

Saida esperada: `tabelas/verifica-t240.txt` (24 trechos `ok`, 6 controles negativos `AUSENTE como esperado`, `falhas: 0`). Sai com 2 se um trecho
sumir ou um controle negativo for encontrado.

## 4. Limites

Os PDFs, os textos integrais e as imagens ficam fora do repositorio (licenca; so extratos curtos e sha256). A reconferencia de
formulas (os expoentes `log^2` de 1971 e de 1978) exige abrir a pagina da revista indicada nos extratos.
