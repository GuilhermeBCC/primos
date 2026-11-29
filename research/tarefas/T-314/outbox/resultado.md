---
id: T-314-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-314
---

# Resultado T-314 (executor sub-orq-j)

Estado de execucao: `passou`. Rigor: R1 (conserto de codigo mais teste de regressao). Nao e claim nem promocao.

## Mudanca (nao mexe em rotuloDe, linhagemDe, ANCORAS, ANCORAS_SHA256)

Comando `git diff -U0 -- research/ferramentas/catraca-normativa.js`: uma linha trocada em `ehNomeDePapel` (mais um comentario). `/^sub-/` virou `/^(?:sub-)+/`, e o resto vazio conta como nome de papel:

    const ehNomeDePapel = (ator) => { const r = rotuloDe(ator), semSub = r.replace(/^(?:sub-)+/, ""); return LINHAGENS_QUE_SAO_PAPEL.has(r) || semSub === "" || LINHAGENS_QUE_SAO_PAPEL.has(semSub); };

`git diff -U0 research/ferramentas/catraca-normativa.js | grep -a -c "^[-+].*ANCORAS"` -> `0`.
`git diff --numstat` (teste): 12 linhas acrescentadas, 0 removidas; `git diff -U0 research/testes/linhagem-rotulo.test.js | grep -a -c "^-[^-]"` -> `0` (casos a a g intactos).

## Caso (h), escrito antes do conserto

Teste em `research/testes/linhagem-rotulo.test.js`: `TRES("sub-orq-a","sub-sub-critico","sub-")` deve dar linhagens `["sub-orq-a"]` e nomeDePapel `["sub-","sub-sub-critico"]`; `TRES("sub-orq-a","sub-sub-orq-a","orq-a")` deve dar tres linhagens, nomeDePapel vazio.

VERMELHO, `node --test research/testes/linhagem-rotulo.test.js` (codigo antigo):

    ✔ (a) a (g) ... 7 testes
    ✖ T-314 (h): sub-sub-critico e sub- vao para nomeDePapel e nao contam; sub-sub-orq-a conta como linhagem propria
    ℹ tests 8 / ℹ pass 7 / ℹ fail 1

VERDE, mesmo comando depois do conserto: `ℹ tests 8 / ℹ pass 8 / ℹ fail 0`.

## Sensibilidade contra a versao antiga (sem stash nem checkout)

`git show HEAD:research/ferramentas/catraca-normativa.js` (HEAD 87587e67) salvo no scratchpad; `sha256sum` igual ao do arquivo antes do conserto (`f12e5d38...b984`). Arvore copiada no scratchpad com a catraca antiga e o teste novo: `node --test research/testes/linhagem-rotulo.test.js` -> `tests 8 / pass 7 / fail 1` (falha em (h)). Contra a versao consertada: `pass 8 / fail 0`.

## Portoes

- `node research/ferramentas/catraca-normativa.js` -> `[CATRACA] PASSOU: 29 ancoras de nivel 3 intactas em 4 arquivos`
- `npm test` -> `tests 574 / pass 566 / fail 0 / skipped 8`
- `npm run research:preflight` -> `[RESEARCH] PASSOU: 9582 documentos ... 3 aviso(s)` e `[SUPERFICIES] PASSOU`. Os 3 avisos sao de arquivos que nao toquei (razao-chances-squarefree-2026-11-27.md, OP-1014, OP-1015), digest fora do protocolo; nao medi a origem deles.

## Limites

Medi: o comportamento de `linhagensDaTarefa` em raiz sintetica de eventos para os rotulos `sub-`, `sub-sub-critico`, `sub-sub-orq-a`. Nao medi: tarefa real com `sub-sub-*`; nem a independencia de contexto, que nenhum codigo confere (DEC-014). O filtro nunca foi barreira de independencia.

Efeito colateral declarado: a string vazia como rotulo (`ator: ` apos trim) tambem passa a ser nome de papel (nao conta); antes contava como linhagem. Nao testei esse caso isoladamente.

## Estrutura abstrata aplicavel a outra frente?

nao. E ajuste de filtro de texto sem objeto matematico transferivel.
