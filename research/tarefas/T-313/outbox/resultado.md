---
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-313
executor: sub-orq-f
criado_em: 2026-11-29
---

# T-313 — resultado: `rotuloDe` normaliza acento e o filtro de papel tira `sub-` (OP-1030)

Estado de execução: **passou**. Rigor: R2 (3 testes novos reprovam `HEAD` e passam depois; suíte inteira sem falha). Não promove claim nem integra. Nível 3: o quórum depende de três rótulos distintos (executor `sub-orq-f`; crítico e integrador a cargo do orquestrador).

## 1. O que mudou (comando: `git diff -- research/ferramentas/catraca-normativa.js research/testes/linhagem-rotulo.test.js`)

- `catraca-normativa.js`: `rotuloDe` faz trim, minúsculas, `normalize("NFD")` e remove `\p{M}` (mesma ideia de `linhagemDe`; comentário atualizado). `sub-` NÃO sai de `rotuloDe`: tirar da chave colapsaria `sub-orq-a` e `orq-a`, e `DEC-014` quer os dois distintos. Nova `ehNomeDePapel` compara o rótulo e o rótulo sem `sub-` com `LINHAGENS_QUE_SAO_PAPEL`; usada em `registrar` e nas duas linhas finais de `linhagensDaTarefa`. Comentário no código explica por que `sub-` sai só do filtro. 9 inserções, 5 remoções (`git diff --stat`).
- `linhagem-rotulo.test.js`: acréscimo de (d) `Crítico`, (e) `sub-critico` e `sub-diretor`, (f) `sub-orq-a` e `orq-a` = 2, (g) `Orq-á`/`orq-a`/`ORQ-A` = 1. Casos `DEC-014 (a)`, `(b)`, `(c)` intactos. Nenhum `.md` de histórico foi tocado por mim.

## 2. Vermelho antes do código (`node --test research/testes/linhagem-rotulo.test.js`, saída em `vermelho.txt` do scratchpad)

`tests 7, pass 4, fail 3`. Falham (d) (`linhagens` trouxe `crítico`, `nomeDePapel` vazio), (e) (`linhagens` trouxe `sub-critico`, `sub-diretor`) e (g) (`linhagens` trouxe `orq-a` e `orq-á`). **(f) passa contra HEAD**: é guarda de regressão do `sub-` (impede a solução ingênua de colapsar `sub-orq-a`/`orq-a`), não mede o defeito; o defeito é medido por (d), (e), (g).

## 3. Verde depois

- `node --test research/testes/linhagem-rotulo.test.js`: `tests 7, pass 7, fail 0`.
- `node research/ferramentas/catraca-normativa.js`: `PASSOU: 29 ancoras de nivel 3 intactas em 4 arquivos` (antes e depois). Nenhuma âncora guarda o texto de `rotuloDe` nem do filtro (`node -e` sobre `ANCORAS`: só `linhagensDaTarefa` no `require` de `tarefas.js` e o nome de teste de `linhagemDe`). `git diff HEAD` do arquivo: 0 linhas com `ANCORAS`; `ANCORAS_SHA256` impresso: `8ab945ed4c7944886022879d382bc7dea1736870cc862ceb9609e87d379f40ce`.
- `npm test`: baseline `tests 569, pass 561, fail 0, skipped 8`; depois `tests 573, pass 565, fail 0, skipped 8` (+4 testes).
- `npm run research:preflight`: exit 0, `[RESEARCH] PASSOU`, 3 avisos de OP-10xx alheios (digest de oportunidade fora do protocolo, não desta tarefa).

## 4. O que não mediu, e o limite

- Não mediu `sub-orq-a` + `orq-a` via `tarefas.js` ponta a ponta; só `linhagensDaTarefa` com raiz sintética.
- Um rótulo como `sub-sub-critico` ou `sub-Orquestrador` (diacrítico dentro de nome de papel) segue a regra: o diacrítico cai, `sub-` sai uma vez só. `sub-sub-critico` continua contando (não medido, lendo o regex `^sub-`).
- O filtro nunca foi barreira de independência (`DEC-014`); nada confere independência de contexto.

## 5. A estrutura abstrata se aplica a outra frente?

Não: é correção de normalização numa contagem de rótulos.
