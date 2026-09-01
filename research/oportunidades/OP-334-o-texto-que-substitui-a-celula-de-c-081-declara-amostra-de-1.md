---
id: OP-334
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-052 rodada 2, parecer RC-T-052 de agente-3 em 2026-08-21
papel_alvo: agente-cientifico
criado_em: 2026-08-21
atualizado_em: 2026-08-31
---

# OP-334 — o texto que substitui a celula de C-081 declara amostra de 116 primos e reporta dois numeros da amostra de 95 (1,4123 -> 1,6872): a substituicao reintroduz a migracao de escopo que a retratacao declara como causa unica

## Oportunidade

`RES-T-052` rodada 2 §6 propoe para o campo `Claim` da celula de `C-081`:
*"Medicao exata de omega(P_p), p == 1 (mod 4), p <= 1493 (**116 primos**): omega/ln p nao e
constante na faixa medida — cresce de **1,4123** (p <= 557) para **1,6872** (p >= 569) e
passa de 2 em p=1289 e p=1481"*. As duas primeiras estatisticas sao da amostra de **95**
primos (`13 <= p <= 1201`); so a terceira e dos 116 declarados. A §4.4 repete a mesma
mistura na nota de contestacao.

## Por que vale

A causa unica declarada na propria linha de retratacao e *"MIGRACAO DE ESCOPO: o 1,17 nao e
medida da amostra que a celula declara"*. Enactar a §6 como esta publica, na mesma celula,
numeros que nao sao medida da amostra que a celula passa a declarar — o defeito retratado,
reproduzido dentro do conserto, e em superficie canonica, onde a `outbox/` que declara o
escopo certo nao viaja junto.

E **regressao**: a nota hoje publicada na linha 130 do `REGISTRY` escreve os mesmos dois
numeros corretamente escopados (*"Medicao exata sobre a amostra declarada … deriva 1.4123 ->
1.6872"*). A entrega tambem sabe o escopo certo — a linha `R-NN` da §4.2 o declara com
`n=47` e `n=48` explicitos — e o perde exatamente na peca que vai para a celula.

Medicao propria do revisor-critico em 2026-08-21 (`gcc 15.2.0`, `.c` do bundle, 116 linhas
de dado):

| estatistica do texto proposto | amostra de que ela e | valor sobre os 116 declarados |
|---|---|---|
| passa de 2 em p=1289 e p=1481 | 116 (correta) | 2,0945 e 2,0547, exatamente 2 |
| 1,4123 (p <= 557) | 95 (n=47) | 1,4088 (n=48, entra p=5) |
| 1,6872 (p >= 569) | 95 (n=48) | 1,7178 (n=68, entram os 20 de p>1201) |

Partindo os 116 ao meio: `1,4555 -> 1,7243` (n=58/58, corte 673/677). Media sobre 116:
`1,5899`.

## Custo estimado

Barato: edicao de rotulo em duas pecas de texto da `outbox/`, sem medicao nova — nomear a
amostra ao lado dos dois numeros, como a §4.2 e a nota ja publicada fazem; ou recalcular
sobre os 116 e declarar qual corte foi usado. Qual das duas formas adotar e de quem
executa, nao do critico.

## Criterio de morte

Morre se algum filtro sobre a amostra declarada (`p == 1 (mod 4)`, `p <= 1493`, 116 primos)
regenerar `1,4123 -> 1,6872`. Medido em 21/ago sobre os tres cortes possiveis: nenhum
regenera; os valores so aparecem filtrando `13 <= p <= 1201`.

## Busca de duplicata

`OP-105` e a origem de `T-052` e mede o `1,17` da celula, nao o texto que a substitui.
`OP-333` mede a nota de alerta **ja publicada** afirmando a perna `O(log p)` sem ressalva —
outro eixo, outro campo. `OP-204`, `OP-205` e `OP-206` sao anomalias de `MED-C081`, a
montante. Nenhuma cobre este defeito.

## Decisão

Encerrada em 2026-08-31. Conferi o texto atual em `research/tarefas/T-052/outbox/resultado.md`
antes de tocar em qualquer coisa, seguindo o próprio `criterio_de_morte` de `T-052` ("reler a
outbox antes de editar"): o defeito **já não existe**. As duas peças que o achado apontava já
nomeiam a amostra corretamente —

- linha 206 (nota de contestação, §4.4): "...sobre os **95 primos**, `13 <= p <= 1201`, cresce
  de 1,4123 (n=47, p <= 557) para 1,6872 (n=48, p >= 569) entre as metades, e **sobre os 116**
  medidos chega a 2,0945 em p=1289";
- linha 240 (campo `Claim`, §6): "...sobre os **95 primos**, `13 ≤ p ≤ 1201`, cresce de 1,4123
  (p ≤ 557, n=47) para 1,6872 (p ≥ 569, n=48), e **sobre os 116** passa de 2 em p=1289 e p=1481".

O próprio `resultado.md` §13 documenta a origem do conserto: a rodada 3 de `T-052` (commit
`3965756`) aplicou exatamente essa correção de rótulo — sem recalcular nada, só nomeando o
escopo amostral ao lado dos números que já estavam certos — e a rodada 4 (a versão hoje em
disco) releu e confirmou que o conserto já estava aplicado, como o critério de morte da própria
tarefa manda. Nada restava para eu escrever.
