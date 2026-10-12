---
id: T-236.fontes-externas.tentativas
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico (cientifico-T236-s1), etapa 0
tarefa_id: T-236
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# Tabela de tentativas de obtenção (T-236, etapa 0)

Critério de morte (de `tarefa.md`): a tarefa falha se nenhuma das três fontes puder ser lida no corpo por
rota legítima (fonte: esta tabela, com URL, status HTTP e data). Datas em UTC (`date -u`); a sessão local
estava em 2026-10-11 e o relógio UTC virou 2026-10-12 durante a busca. Comando HTTP: `curl -sS -L -A "Mozilla/5.0"`
salvo onde indicado. Nenhum desafio de bot foi contornado e nenhum site pirata foi consultado.

| # | fonte alvo | URL | resultado | data (UTC) | rota |
|--:|---|---|---|---|---|
| 1 | Hagedorn 2009 | https://www.ams.org/journals/mcom/2009-78-266/S0025-5718-08-02166-2/S0025-5718-08-02166-2.pdf | HTTP 403 text/html | 2026-10-12 | editora (curl) |
| 2 | Hagedorn 2009 | https://www.ams.org/mcom/2009-78-266/S0025-5718-08-02166-2/S0025-5718-08-02166-2.pdf | HTTP 403 | 2026-10-12 | editora (curl) |
| 3 | Hagedorn 2009 | https://www.ams.org/journals/mcom/2009-78-266/S0025-5718-08-02166-2/ e https://www.ams.org/mcom/2009-78-266/S0025-5718-08-02166-2/ | HTTP 403 (página de resumo) | 2026-10-12 | editora (curl) |
| 4 | Hagedorn 2009 | https://doi.org/10.1090/S0025-5718-08-02166-2 | HTTP 403 após redirecionar para ams.org | 2026-10-12 | DOI (curl) |
| 5 | Hagedorn 2009 | https://pubs.ams.org/journals/mcom/2009-78-266/S0025-5718-08-02166-2/S0025-5718-08-02166-2.pdf e variante `/MCOM/` | HTTP 403 | 2026-10-12 | editora (curl) |
| 6 | Hagedorn 2009 | página de resumo no painel de navegador | carregou; resumo e a nota "Full article PDFs in all volumes older than five years are available electronically free of charge" (acesso aberto legítimo) | 2026-10-12 | navegador |
| 7 | Hagedorn 2009 | PDF do ams.org no painel de navegador | o ams.org respondeu com download de arquivo; o painel não navegou e nenhum byte chegou à sessão | 2026-10-12 | navegador |
| 8 | Hagedorn 2009 | `fetch` do PDF dentro da página | `TypeError: Failed to fetch` (CORS entre pubs.ams.org e www.ams.org); a tentativa seguinte de retransmitir bytes do navegador a um servidor local foi barrada pela verificação de segurança do ambiente e NÃO foi executada | 2026-10-12 | navegador |
| 9 | Hagedorn 2009 | https://hagedorn.pages.tcnj.edu/files/2022/08/Jacobsthal.pdf (página do autor, indicada por busca web) | HTTP 403, `Cf-Mitigated: challenge` (desafio Cloudflare; não contornado) | 2026-10-12 | página do autor (curl) |
| 10 | Hagedorn 2009 | a mesma URL pelo WebFetch | HTTP 403 | 2026-10-12 | WebFetch |
| 11 | Hagedorn 2009 | https://archive.org/wayback/available?url=hagedorn.pages.tcnj.edu/files/2022/08/Jacobsthal.pdf | HTTP 200, snapshot 20260612023851 disponível | 2026-10-12 | Internet Archive |
| 12 | **Hagedorn 2009 — OBTIDO** | https://web.archive.org/web/20260612023851id_/https://hagedorn.pages.tcnj.edu/files/2022/08/Jacobsthal.pdf | HTTP 200 application/pdf, 265025 bytes, cabeçalho "Math. Comp. Volume 78, Number 266, April 2009, Pages 1073-1087", 1044 linhas de texto | 2026-10-12T01:48:41Z | cópia da página do autor no Internet Archive |
| 13 | Hajdu-Saradha publicado | https://www.ams.org/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf (URL de acesso aberto dada pelo Unpaywall) | não tentado diretamente por curl além das variantes do Hagedorn: o mesmo domínio devolve 403 (linhas 1-5); ver 14 | 2026-10-12 | Unpaywall (`api.unpaywall.org`, `oa_status` hybrid, licença public-domain) |
| 14 | **Hajdu-Saradha publicado — OBTIDO** | https://web.archive.org/web/20250907155506id_/https://www.ams.org/journals/mcom/2012-81-280/S0025-5718-2012-02581-6/S0025-5718-2012-02581-6.pdf | HTTP 200 application/pdf, 190923 bytes, cabeçalho "Math. Comp. Volume 81, Number 280, October 2012, Pages 2461-2471", 712 linhas | 2026-10-12T01:50:45Z | Internet Archive |
| 15 | Costello-Watts publicado | https://archive.org/wayback/available?url=ams.org/journals/mcom/2015-84-293/S0025-5718-2014-02896-2/S0025-5718-2014-02896-2.pdf | HTTP 200, snapshot 20250915073233 | 2026-10-12 | Internet Archive |
| 16 | **Costello-Watts publicado — OBTIDO** | https://web.archive.org/web/20250915073233id_/https://www.ams.org/journals/mcom/2015-84-293/S0025-5718-2014-02896-2/S0025-5718-2014-02896-2.pdf | HTTP 200 application/pdf, 207923 bytes, cabeçalho "Math. Comp. Volume 84, Number 293, May 2015, Pages 1389-1399", 716 linhas | 2026-10-12T01:49:50Z | Internet Archive |
| 17 | Costello-Watts (manuscrito) | https://researchrepository.ucd.ie/rest/bitstreams/17125/retrieve (University College Dublin, apontado pelo Unpaywall como repositório) | HTTP 200 application/pdf, 204755 bytes, cabeçalho "Volume 00, Number 0" (manuscrito, não a versão paginada), 764 linhas; sha256 do PDF `ead67aaca622811eba549d23e0f479dc9ac1ba94828a907178f1d069259eedd5`; varredura de 258/257/h(25) fora do extrato (não entra no bundle: a versão publicada, linha 16, é a lida) | 2026-10-12 | repositório institucional |
| 18 | metadados | https://api.crossref.org/works?query.bibliographic=... ; https://api.unpaywall.org/v2/<doi> ; https://api.semanticscholar.org/graph/v1/paper/DOI:10.1090/S0025-5718-08-02166-2 | HTTP 200; DOI de Hagedorn = 10.1090/S0025-5718-08-02166-2 (o DOI "...-02188-7" tentado antes por engano devolveu 404 e foi descartado) | 2026-10-12 | APIs abertas |

## Leitura

As três fontes foram obtidas **no corpo** (linhas 12, 14, 16), em cópias publicadas (cabeçalho da Math. Comp.
nos três PDFs), por rotas de acesso aberto (a Math. Comp. libera PDFs com mais de cinco anos; os snapshots são
do Internet Archive, uma das cópias vem da página do próprio autor). O ams.org direto e a página do autor direto
continuam devolvendo 403 a `curl`: isso é um fato sobre a rota, não sobre as fontes.
