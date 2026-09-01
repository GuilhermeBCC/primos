---
id: OP-264
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-059 secao 6.3 (parecer RC-T-059, proposta 2 do executor)
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-264 — T-054 secao 6.2 declara derivacao independente para o 2ln2 do Super-Chebyshev, e a linha 161 do paper_kummercarries.tex usa a mesma familia de intervalos da linha 408

## Oportunidade

`T-054` secao 6.2 registra que o `2ln2` do estimador Super-Chebyshev viria de derivacao
independente, e o `.tex` mostra que os dois lugares usam a mesma familia de intervalos — logo
nao sao duas derivacoes que calham na mesma constante.

## Por que vale

**Medido em T-059 secao 6.3 e reconferido pelo revisor** em
`arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex`:

- linha 408 (Teorema da Soma de Valoracoes Centrais): o teorema exige
  `p` no intervalo `( n/(k+1), 2n/(2k+1) ]`, com `k >= 1`;
- linha 161 (Estimador Super-Chebyshev, bloco `B_n`): a soma e sobre
  `theta(2n/(2k+1)) - theta(n/(k+1))`.

Os extremos `n/(k+1)` e `2n/(2k+1)` sao identicos, e `MED-C093` secao 5 chega aos mesmos
intervalos numa terceira grafia (`p in (n/(m+1), n/(m+1/2)]`, e `n/(m+1/2) = 2n/(2m+1)`). E
**uma** decomposicao de `C(2n,n)` por faixas de `floor(n/p)`, usada uma vez para contar primos
com carry e outra para somar `theta`. A linha 412 do mesmo `.tex` confere:
`sum_{k>=1}[2/(2k+1) - 1/(k+1)] = 2ln2 - 1 ~ 0,386294`, reproduzido numericamente em 8 casas.

`T-054` secao 6.2 marcou aquela leitura como **nao conferida**, porque o `.py` nao estava
naquele bundle. O `.tex` esta no bundle de T-059, e o desmente.

O ganho: isto **reforca** a leitura (a) de T-059 — a decomposicao e classica (Chebyshev, e a
prova de Erdos do Postulado de Bertrand), o que e coerente com a assintotica ser teorema
conhecido. O que se perde ao nao fazer: fica em pe, na entrega de `T-054`, uma leitura
explicitamente marcada como nao conferida sobre arquivo que agora esta disponivel.

## Custo estimado

Baixo. O arquivo esta disponivel e as duas linhas ja estao localizadas. O que a encarece e
decidir onde a correcao mora: `T-054` esta fechada, e corrigir entrega fechada nao e ato de
executor.

## Critério de morte

A tarefa derivada falha se terminar sem ler `08_super_chebyshev_bounds.py` — o artefato que
`T-054` secao 6.2 dizia nao ter — e portanto sem poder decidir se a derivacao do `.py`
coincide com a do `.tex` ou diverge dela; comparar so as duas linhas do `.tex` mede o
documento errado e repete o negativo que originou a leitura nao conferida.

## Busca de duplicata

Buscado em 2026-08-20 pelo executor sobre a lista de 28 oportunidades servida na ordem, e
pelo revisor sobre `research/oportunidades/*.md` inteira por `super.chebyshev`, `T-054`,
`kummercarries`. Nenhuma oportunidade aberta trata do estimador Super-Chebyshev. `OP-148`
toca o mesmo `.tex` mas pela via do PDF compilado nao conferido. Nao encontrei duplicata.

## Decisão

**Aceita em 2026-08-31, bloqueada por entrega fechada.** Conferi:
`T-054/tarefa.md` está `estado_operacional: concluida`. A própria oportunidade já nomeia o
bloqueio real, e ele continua de pé: "`T-054` está fechada, e corrigir entrega fechada não é
ato de executor." A leitura marcada como não conferida na secção 6.2 do `resultado.md` de
`T-054` é conteúdo de uma entrega já concluída — mexer nela fora do rito de conserto de
entrega (devolução por defeito formal, que só o `revisor-integrador` decide, ou reabertura
via nova tarefa) reescreveria histórico que o sistema trata como imutável por construção
(`outbox/` de tarefa). Este lote não autoriza abrir tarefa nova nem agir como
revisor-integrador; o achado (mesma decomposição clássica de Chebyshev usada nas duas
derivações, `2ln2−1` reproduzido em 8 casas) está correto e documentado aqui, mas o lugar
certo para ele — uma nota em `T-054` ou uma tarefa nova que a cite — não é editável por mim
neste lote.
