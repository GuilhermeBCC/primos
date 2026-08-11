---
id: research.migracao.equivalencias-caminho.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Equivalências de caminho — referências legadas que não resolvem

Registro append-only de referências que artefatos legados declaram e que **não resolvem no
layout atual**, com o caminho vivo correspondente quando ele existe.

Resolve `OP-002` e `OP-006` **sem tocar no legado**: registro datado se clarifica com nota,
não se reescreve. Os documentos legados continuam como estão; quem os lê a partir da camada
nova encontra aqui a rota.

## Por que este arquivo existe

Seis dos dez defeitos achados na migração são de rastreabilidade — o elo entre a afirmação e
o artefato que a sustenta. Dois deles são puramente de **rota**: o artefato existe, o
caminho declarado não.

Consertar editando o legado seria reescrever registro datado. Consertar aqui preserva o
original e restaura a navegabilidade.

## Tabela

| referência declarada | onde aparece | estado | caminho vivo |
|---|---|---|---|
| `labs_archive/c7_paley_modular/` | `brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md`; `labs/sato_tate_vertical_cliques/LOG.md`; `.../exploratorio_c6/LOG.md`; `labs/inevitabilidade_estrutural_primos_ramsey/LOG.md`; `labs/langlands_geometric_bridge/LOG_PESQUISA.md` | **diretório inexistente** | material absorvido por `obsidian/labs/sato_tate_vertical_cliques/`; o artefato que sustenta `R-13` é `obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py` (24 KB, verificado presente) |
| `C:\projects\javascript\primos\pesquisa\propostas\P-004-erro-de-contagem-aninhado.md` | `MER-veredito-p-004-…` (veredito declarado inapelável) | **caminho absoluto de layout extinto** | `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-004-erro-de-contagem-aninhado.md` |
| `C:\projects\javascript\primos\pesquisa\dados\confirmacao-P004-2026-07-26T01-10-37-041Z.json` | idem | **caminho absoluto de layout extinto** | `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/dados/confirmacao-P004-2026-07-26T01-10-37-041Z.json` (mesmo nome, verificado presente) |

## O que mudou no layout, e quando

O projeto esteve em `C:\projects\javascript\primos` e está em
`C:\Users\guilh\projects\javascript\primos`. A estrutura `pesquisa/` na raiz passou a
`obsidian/labs/<lab>/pesquisa/`. Referências absolutas anteriores à mudança não resolvem.

## Limite desta tabela

Ela **restaura a rota, não valida o conteúdo**. Em particular:

- não reavalia o veredito de `MER-P-004`, que é inapelável por norma;
- não altera o estado de `R-13` nem de claim algum;
- não afirma que o artefato apontado sustenta o que o documento diz que ele sustenta — isso
  é questão separada, e no caso de `C-041` e `C-043` a resposta é **não** (ver `OP-008` e
  `OP-010`).

Rota viva e evidência válida são coisas distintas. Este arquivo trata só da primeira.

## Como acrescentar

Uma linha por referência quebrada, com onde aparece e o caminho vivo. Se não houver caminho
vivo, escrever **"sem equivalente conhecido"** — ausência registrada vale mais que linha
omitida.
