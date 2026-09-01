---
id: OP-152
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: RC-T-056
papel_alvo: agente-cientifico
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-152 — compute_ap_fast de m2_ec_psiE.cpp usa 0 como sentinela de 3 caminhos de falha num codominio onde a_p=0 e o valor legitimo dos primos inertes, e nenhum contador de falha aparece na saida

## Oportunidade

`compute_ap_fast` sinaliza falha devolvendo `0`, e `0` e tambem o `a_p` correto dos primos
inertes — entao uma falha de calculo entra nas somas `psiE`, `S1` e `S_sqrt` como se fosse
medicao, e nenhuma saida do programa permite distinguir as duas coisas.

## Por que vale

Medido em `RC-T-056` por leitura de `research/tarefas/T-056/bundle/arquivos/obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp`.
O cabecalho do arquivo (linha 11) declara o codominio: «Primos inertes (p≡2 mod 3): a_p = 0.»
Rodando `grep -n "return 0"` no corpo de `compute_ap_fast` (linhas 102-131) aparecem quatro
saidas com o mesmo valor:

| linha | natureza |
|---|---|
| 103 — guarda de `p<5`, `p%3==2`, discriminante nulo | legitima: inerte, `a_p = 0` de verdade |
| 105 — `!cornacchia(...) && !eisenstein_bf(...)` | falha: nenhuma representacao `4p = L²+27M²` encontrada |
| 124 — `if (P.inf)` | falha: nenhum ponto da curva achado com `x < 200` |
| 130 — fim do laco dos seis candidatos | falha: nenhum `c[i]` anulou `N·P` |

As tres falhas caem em `psiE += ap*logp; S1 += ap; S_sqrt += ap/sqrt(p); total++`
(linhas 176-180 e 201-206) pelo mesmo caminho do zero legitimo. Para um primo split
(`p ≡ 1 mod 3`), onde `a_p ≠ 0` pela CM de `y²=x³+7`, isso e um valor errado somado em
silencio.

O que se perde ao nao consertar: `grep -n` por `fail`, `erro`, `warn` e `miss` no arquivo nao
retorna nada, e a saida imprime `%lld primos (%lld split)` sem nunca comparar a contagem de
`a_p` nao-nulos contra `split`. Logo **uma corrida degradada e indistinguivel de uma corrida
limpa a partir do artefato publicado**, e qualquer `θ` derivado de `psiE` herda o vies para
baixo sem sinal. Nao ha aqui afirmacao de que isso ocorreu: a `RC-T-056` mediu que a `10^8` os
argumentos de `sqrt` sao `≤ 4·10^8`, exatos em `double`, entao as tres falhas provavelmente
nao disparam nesta escala. O passivo e que **ninguem consegue verificar isso pelo output**, e
a escala seguinte pretendida pelo proprio documento base e `10^10`.

## Custo estimado

Baixo. Duas linhas: um contador incrementado em cada um dos tres `return 0` de falha, e uma
linha de saida com esse contador ao lado de `%lld primos (%lld split)`. Alternativa igualmente
barata: comparar, ao final, a contagem de `a_p` nao-nulos contra `split` e imprimir a
diferenca, que deve ser zero.

## Custo de nao fazer

Toda soma publicada a partir deste programa carrega um modo de falha silencioso nao medido.

## Critério de morte

Instrumentar o contador e rodar a `10^6` e a `10^7`. Morre se o contador der **zero** nas duas
escalas **e** um argumento de faixa mostrar que ele permanece zero ate `10^8` — nesse caso o
sentinela e ambiguo no tipo mas nunca exercitado, e o defeito e de forma, nao de numero.
Morre tambem se a contagem de `a_p` nao-nulos ja igualar `split` exatamente nas duas escalas,
o que fecha a mesma pergunta sem tocar no codigo.

## Busca de duplicata

Buscado por `sentinela`, `a_p`, `psiE`, `silenc` e `falha` nos titulos das 151 oportunidades
existentes; nenhuma trata do codominio de retorno de `compute_ap_fast`. `OP-118` e o vizinho
conceitual — nulo que entra na contagem de controles sem poder medido — mas mede modelo nulo
estatistico, e este achado e sobre sentinela de erro em codigo, superficie distinta.

## Decisão

**Encerrada em 2026-08-31.** Restaurado fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp (arquivo so existia congelado em bundles antigos; copia verificada por sha256 identico a T-045/T-056/T-061/T-084/etc) e aplicado o conserto: contador g_ap_fail_count incrementado nos 3 return-0 de falha (nao no do primo inerte), impresso como linha SENTINELA na saida. Compilado e rodado: em 1e6/1e7/1e8 a falha NAO e zero -- 8,4% dos primos em todas as tres escalas (6589/78496, 56108/664577, 486644/5761453), contradizendo a suposicao do texto original de que provavelmente nao disparava a 1e8. Resultado negativo medido, registrado no proprio codigo e aqui.
