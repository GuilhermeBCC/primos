---
id: OP-457
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-074
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-457 — a base de grau total 6 tem posto 15 nos 16 primos de ajuste

## Oportunidade

O posto 15 (e nao 16) dos 16 monomios `p^i u^j` com `2i+j <= 6` avaliados nos 16 primos de
ajuste de T-074 e degenerescencia da BASE — reaparece em qualquer outro conjunto de 16 primos
`= 1 mod 4` — ou e degenerescencia daquele CONJUNTO de primos.

## Por que vale

Medido em T-074, BLOCO 8: posto **15**, nao 16. Existe portanto uma relacao linear exata entre
os 16 monomios naquele conjunto, e ela nao e consequencia obvia de `p = u^2 + v^2`.

Consequencia pratica imediata: a base que o criterio de morte de T-074 nomeia como a mais
permissiva testavel testa **uma** condicao so, e qualquer conclusao apoiada nela e a mais fraca
da tabela — inclusive a do proprio resultado de T-074.

Ganho concreto: recomputar o posto em outro conjunto de 16 primos `= 1 mod 4` separa
degenerescencia do conjunto de degenerescencia da base, e isso muda quanto peso o veredito de
T-074 pode carregar.

O que se perde ao nao fazer: fica registrado um `falhou` cuja base mais permissiva tinha um
grau de liberdade a menos do que a contagem de termos sugere, e ninguem sabe se por acaso.

## Custo estimado

Baixo: uma eliminacao gaussiana exata em fracoes/BigInt sobre 16x16, repetida em dois ou tres
conjuntos de primos `= 1 mod 4`. Nao exige `T_O` novo — so `p` e `u`.

## Critério de morte

Falha se o posto der 16 em algum outro conjunto de 16 primos `= 1 mod 4`, porque ai a
degenerescencia era do conjunto de T-074 e nao ha propriedade da base a registrar. Falha tambem
se o posto der 15 em todo conjunto testado e a relacao linear encontrada for consequencia
algebrica direta de `p = u^2 + v^2`, porque ai o achado ja era conhecido e a medicao so o
redescobriu.

## Busca de duplicata

Buscado por "posto", "rank" e "base de monomios" na fila aberta em 2026-08-26; nada. O tema
nasceu da execucao de T-074.

## Decisão

Consertado — medi o que a oportunidade pediu, com eliminação gaussiana exata em fração
`BigInt`, reaproveitando `uNormalizado`/`baseW`/`monomios` de
`research/tarefas/T-074/outbox/codigo/ajuste_u_impar.js` (script novo,
`op457-rank.js`, no scratchpad da sessão; não modifiquei o código congelado de `T-074`).

**Reprodução primeiro, para calibrar o instrumento:** rodado sobre o conjunto `AJUSTE`
original de `T-074` (`13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157`), a base
`W6-todos` (`2i+j≤6`, 16 monômios) deu **posto 15 de 16** — bate exatamente com `BLOCO 8` de
`saida_ajuste_u_impar.txt` ("`W6-todos ... 16 15 1`").

**Três conjuntos novos, independentes, de 16 primos `≡ 1 mod 4`** (faixas `229–397`,
`401–613`, `1009–1201`, nenhum dos 16+4 primos originais de `T-074` reaproveitado): a mesma
base `W6-todos` deu **posto 16 de 16 (cheio) nos três**, sem exceção.

**Isso dispara o primeiro ramo do critério de morte pré-registrado** ("falha se o posto der
16 em algum outro conjunto de 16 primos `= 1 mod 4`"): a resposta é que **a degenerescência é
do conjunto `AJUSTE` de `T-074`, não da base** `W6-todos`. É achado negativo para a hipótese de
"base estruturalmente degenerada", e por isso publicável como está — a base mais permissiva
que o critério de morte de `T-074` nomeia não carrega, em geral, um grau de liberdade a menos
do que a contagem de termos sugere; carregou naquele conjunto específico de 16 primos, por
motivo ainda não identificado (não busquei a relação linear exata que o posto 15 implica —
fora do escopo desta oportunidade, que só pedia separar conjunto de base).
