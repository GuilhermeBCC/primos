---
id: T-240.fontes-externas.tentativas
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico (cientifico-T240-s1), etapa 0
tarefa_id: T-240
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# Tabela de tentativas de obtencao (T-240, etapa 0)

Criterio de morte (de `tarefa.md`): a tarefa falha se nenhum dos dois artigos puder ser lido no corpo por rota
legitima (fonte: esta tabela, com URL, status HTTP e data). Datas em UTC (`date -u`), todas 2026-10-12 (as
chamadas foram feitas entre 23:35 e 23:59 UTC). Comando HTTP: `curl -sS -L -A "Mozilla/5.0"` salvo onde indicado.
Downloads e texto extraido ficaram em `<tmpdir>/t240/` (fora do repositorio); nada baixado foi executado.
Nenhum desafio de bot foi contornado, nenhum site pirata foi consultado e nenhum arquivo do navegador foi
enviado a servidor local. O navegador nao foi usado nesta tarefa.

Alvos: **IWA-1971** = H. Iwaniec, *On the error term in the linear sieve*, Acta Arith. 19 (1971), 1-30
(doi 10.4064/aa-19-1-1-30); **IWA-1978** = H. Iwaniec, *On the problem of Jacobsthal*, Demonstratio Math. 11
(1978), no. 1, 225-231 (doi 10.1515/dema-1978-0121; o Crossref grafa `225-232`, o PDF termina na p. 231).

| # | alvo | URL | resultado | rota |
|--:|---|---|---|---|
| 1 | IWA-1978, IWA-1971 | `https://api.crossref.org/works?query.bibliographic=Iwaniec+On+the+problem+of+Jacobsthal+Demonstratio&rows=3&select=DOI,title,page,volume,link` e a variante com `On+the+error+term+in+the+linear+sieve+Acta+Arith` | HTTP 200; DOIs `10.1515/dema-1978-0121` (volume 11, paginas 225-232) e `10.4064/aa-19-1-1-30` (volume 19, paginas 1-30) | API aberta (Crossref) |
| 2 | IWA-1978, IWA-1971 | `https://api.unpaywall.org/v2/<doi>?email=<email do dono>` | HTTP 200 nos dois. 1978: `oa_status` hybrid, licenca `cc-by-nc-nd`, `oa_date` 1978-01-01, `url_for_pdf` `https://www.degruyter.com/document/doi/10.1515/dema-1978-0121/pdf`. 1971: `oa_status` bronze, `url_for_pdf` `https://www.impan.pl/shop/publication/transaction/download/product/97719?download.pdf` | API aberta (Unpaywall) |
| 3 | IWA-1978, IWA-1971 | `https://api.openalex.org/works/doi:10.1515/dema-1978-0121?select=open_access,locations` e a do 1971 | HTTP 200; mesmas URLs de PDF do item 2; `any_repository_has_fulltext` false nos dois | API aberta (OpenAlex) |
| 4 | IWA-1978 | `https://www.degruyter.com/document/doi/10.1515/dema-1978-0121/pdf` | HTTP 301 para `degruyterbrill.com`, depois HTTP 202, corpo vazio (0 bytes), cabecalho `x-amzn-waf-action: challenge` (desafio de bot da AWS WAF; **nao contornado**) | editora (curl) |
| 5 | IWA-1971 | `https://www.impan.pl/shop/publication/transaction/download/product/97719?download.pdf` | HTTP 403 text/html, 7436 bytes, pagina "Making sure you are not a bot" (desafio de bot; **nao contornado**) | editora (curl) |
| 6 | IWA-1978, IWA-1971 | `https://archive.org/wayback/available?url=` com: `www.impan.pl/shop/publication/transaction/download/product/97719?download.pdf`; `www.degruyter.com/document/doi/10.1515/dema-1978-0121/pdf`; `www.degruyterbrill.com/document/doi/10.1515/dema-1978-0121/pdf`; `doi.org/10.4064/aa-19-1-1-30`; `doi.org/10.1515/dema-1978-0121` | HTTP 200, `archived_snapshots` vazio nas cinco | Internet Archive (disponibilidade) |
| 7 | IWA-1978 | `https://archive.org/wayback/available?url=www.degruyter.com/document/doi/10.1515/dema-1978-0121/html` e a variante `www.degruyterbrill.com` | HTTP 200; snapshots 20241110235450 (degruyter.com) e 20260227025948 (degruyterbrill.com) | Internet Archive (disponibilidade) |
| 8 | IWA-1978 | `https://web.archive.org/web/20260227025948id_/https://www.degruyterbrill.com/document/doi/10.1515/dema-1978-0121/html` | HTTP 200 text/html, 124257 bytes, titulo "ON THE PROBLEM OF JACOBSTHAL"; a pagina contem os links relativos `/document/doi/10.1515/dema-1978-0121/pdf?licenseType=open-access` e `...pdf?stream=true` | copia da pagina do artigo no Internet Archive |
| 9 | IWA-1978 | `https://web.archive.org/web/20260227025948id_/https://www.degruyterbrill.com/document/doi/10.1515/dema-1978-0121/pdf?licenseType=open-access` e `https://web.archive.org/web/2026id_/https://www.degruyterbrill.com/document/doi/10.1515/dema-1978-0121/pdf` | HTTP 404 text/html (sem copia nessa data/host) | Internet Archive |
| 10 | **IWA-1978 - OBTIDO** | `https://web.archive.org/web/20241110235450id_/https://www.degruyter.com/document/doi/10.1515/dema-1978-0121/pdf?licenseType=open-access` (a mesma resposta, byte a byte, saiu de `https://web.archive.org/web/2024id_/https://www.degruyter.com/document/doi/10.1515/dema-1978-0121/pdf`) | HTTP 200 application/pdf, 396957 bytes, 8 paginas (7 de texto; `pdftotext` 290 linhas, camada OCR com perdas de simbolos); cabecalho "DEMONSTRATIO MATHEMATICA Vol. XI No 1 1978", paginas 225-231 numeradas no rodape; sha256 `1878afbe3470a4d7503e9dbc3b32b67b982257c3b037e702a8ea2a3c64c0a0d4`. Artigo `oa_status` hybrid, `cc-by-nc-nd` segundo o Unpaywall (item 2) | copia do PDF da editora no Internet Archive |
| 11 | IWA-1971 | `https://archive.org/wayback/available?url=matwbn.icm.edu.pl/ksiazki/aa/aa19/aa1911.pdf` | HTTP 200, snapshot 20250625083209 (biblioteca digital do ICM/Academia Polonesa de Ciencias, acesso aberto) | Internet Archive (disponibilidade) |
| 12 | **IWA-1971 - OBTIDO** | `https://web.archive.org/web/20250625083209id_/http://matwbn.icm.edu.pl/ksiazki/aa/aa19/aa1911.pdf` | HTTP 200 application/pdf, 957400 bytes, 16 paginas (cada pagina do PDF traz duas paginas da revista); **digitalizacao sem camada de texto: `pdftotext` devolve 0 linhas**, lida como imagem; contem sumario do fasciculo, o artigo (pp. 1-30, "Received on 5. 1. 1970") e a primeira pagina do artigo seguinte (Waterman); sha256 `06040f87def68292d403b5f9562a2e116b6d0b3334974ec291368a0799e4a23e` | copia da biblioteca digital no Internet Archive |
| 13 | terceiros (cotejo) | os dois PDFs publicados da Math. Comp. ja obtidos por T-236: `https://web.archive.org/web/20250907155506id_/https://www.ams.org/journals/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf` (Hajdu-Saradha 2012) e `https://web.archive.org/web/20250915073233id_/https://www.ams.org/journals/mcom/2015-84-293/S0025-5718-2014-02896-2/S0025-5718-2014-02896-2.pdf` (Costello-Watts 2015) | HTTP 200 application/pdf, 190923 e 207923 bytes; sha256 `8f5a6321e8baf0accb42c31d01dd4472bedb97398889f7fa1ec3cfcb5aa291db` e `fff6d0fb4d66d1f7a048650f86434f9a6bd32d3ff1e97cdd60ba0c677df3e7cf`, **identicos** aos pinos de T-236 (extratos `HSA-2012-...` e `COW-2015-...`) | copias do ams.org no Internet Archive |

## Leitura

Os dois artigos foram obtidos **no corpo** (linhas 10 e 12), por copias publicadas (cabecalho da revista no
proprio PDF), pelo Internet Archive. A fonte primaria direta (degruyter.com, impan.pl) continua devolvendo
desafio de bot a `curl`: isto e um fato sobre a rota, nao sobre as fontes. O `id_` na URL do Internet Archive pede o
arquivo arquivado sem a moldura do Wayback; nao ha autenticacao nem desafio nessa rota.

Limite de profundidade, por artigo (detalhe nos extratos): IWA-1978 foi lido **inteiro** (texto OCR das 7 paginas;
as paginas 225, 226, 230 e 231 conferidas como imagem, as formulas do enunciado e do fecho da prova lidas na
imagem). IWA-1971 foi lido **por imagem apenas nas paginas 1-3 e 28-30 da revista** (sumario, introducao com os
Teoremas 1-3 enunciados, a prova do Teorema 2, a prova do Teorema 3 e as referencias); as paginas 4-27 (maquinaria
do crivo, Teoremas 4 e 5, Lemas) **nao foram lidas**.
