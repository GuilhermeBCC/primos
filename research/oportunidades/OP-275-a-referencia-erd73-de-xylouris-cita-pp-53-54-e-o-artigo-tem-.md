---
id: OP-275
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-080
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-275 — a referencia [Erd73] de Xylouris cita pp. 53-54 e o artigo tem pp. 53-56, e o erro se propaga por copia

## Oportunidade

A referencia `[Erd73]` de Xylouris (arXiv:0709.4676, linha 1585) escreve "Arch. Math. 24, 1973, pp. 53-54", mas o artigo publicado tem quatro folhas, pp. **53-56**. Medido em `T-080` §4.2: o indice do Erdos Project e os cabecalhos impressos nas quatro folhas do scan (`sha256 2e725a8c...`) leem 53, 54, 55 e 56.

## Por que vale

`T-080` §4.2 arbitrou — e a arbitragem esta certa — que `53-54` e o **intervalo util** para o uso que Xylouris faz: o `Satz`, os enunciados `(1)` e `(2)` e as duas demonstracoes fecham inteiramente na p. 54 (`Damit ist (1) bewiesen` na p. 53, `womit auch (2) bewiesen ist` na p. 54), enquanto 55 e 56 tratam de outra coisa (comportamento de `V` para infinitos `n`, as funcoes `f1`/`f2`, e o Literaturverzeichnis). Titulo, periodico, volume, ano e pagina inicial conferem todos, entao **a identidade do artigo nao esta em duvida** — que era o unico risco real que a divergencia podia carregar.

O que se perde ao nao fazer: a **extensao publicada** esta errada na fonte de terceiro, e erro de referencia se propaga por copia. Qualquer anotacao futura que cite `[Erd73]` copiando de Xylouris herda `53-54` e passa a descrever mal o artigo. O ganho concreto e barato e permanente: registrar que a citacao correta e `Arch. Math. (Basel) 24 (1973), 53-56`, com `Satz (1)/(2)` nas pp. 53-54 como localizacao interna.

## Custo estimado

Muito baixo. E uma correcao de campo bibliografico, ja medida contra o scan congelado — nao exige nova busca nem nova leitura. O unico custo e localizar os pontos onde a referencia ja foi copiada.

## Critério de morte

A tarefa derivada falha se nao localizar todos os pontos do corpus que hoje citam `[Erd73]` com a extensao `53-54` herdada de Xylouris, ou se, ao corrigi-los para `53-56`, apagar a localizacao interna do `Satz` (pp. 53-54), que e a informacao que Xylouris de fato queria dar e que continua correta. Falha tambem se tratar a divergencia como duvida de identidade do artigo: `T-080` §4.2 ja mediu que nao e.

## Busca de duplicata

Buscado na fila de oportunidades abertas por achados sobre paginacao, referencia bibliografica e `[Erd73]`/`Arch. Math.`: nada encontrado. `OP-274`, criada no mesmo ato a partir da mesma tarefa, trata da anotacao de procedencia do item 7 de `C-093` — vizinha, mas outro achado: aquela e sobre **quem** demonstrou o que, esta e sobre **onde** o artigo esta impresso.

## Decisão

**Aceita em 2026-08-31, bloqueada pela mesma entidade certificada do `OP-274`.** Localizei
todos os pontos vivos do corpus que citam `[Erd73]` com `53-54`: fora de bundles congelados
de tarefa (imutáveis) e de `fontes-externas/` (transcrição verbatim do scan, que não se
corrige — é o que Xylouris escreveu), a única superfície viva e citável é
`research/evidencias/externas/PREC-C093-item7-xylouris-2007.md`, linhas 189 (transcrição
verbatim do resumo de Xylouris — correta como está, não deve mudar) e 277 (a tabela da
entidade, que copia `53–54` sem nota). A linha 277 é conteúdo da mesma entidade certificada
que `OP-274` já mediu como sob a barra de `AGENTS.md` §2.5 — qualquer edição de conteúdo
dela, mesmo cosmética, é *adição* à superfície canônica e exige as quatro condições
simultâneas, inclusive parecer de `revisor-critico` e conformidade de `revisor-integrador`
distintos do executor. Não corrigi a linha 189 (é transcrição fiel do erro original de
Xylouris) nem a 277 (fora da minha barra). A correção certa — `Arch. Math. (Basel) 24
(1973), 53-56`, com `Satz (1)/(2)` nas pp. 53-54 como localização interna — está redigida e
pronta para quando o rito de `OP-274` rodar; o veículo mais natural é a mesma passagem pelo
quórum, não uma edição isolada e paralela desta.
