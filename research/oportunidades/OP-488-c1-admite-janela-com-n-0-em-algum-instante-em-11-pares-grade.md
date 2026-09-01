---
id: OP-488
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-116
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-488 — C1 admite janela com n = 0 em algum instante em 11 pares (grade, W) de 7 das 25 grades: OP-450 reproduzida no filtro de sentido OPOSTO, e a causa e o estimador mediana, nao o sentido do limiar

## Oportunidade

`C1` admite `W` sse `mediana_t n(W,t) >= 10` (`RES-T-106` secao 1.4). Diferente de `C2`, que so
tem **teto** e por isso premia a janela vazia (`OP-450`), `C1` so tem **piso** — e deveria ser
imune a esse defeito por construcao.

Nao e. Medido em `RES-T-116` secao 7.2, sobre as 25 grades pre-registradas e a cadeia congelada
`af09e376...`: **em 11 pares `(grade, W)`, distribuidos por 7 das 25 grades, `C1` admite um `W`
que tem `n = 0` em pelo menos um instante.** Os extremos:

- `S20`, `W = 0,5d`: `n = 13/17/30/26/0`, `mediana_t n = 17` — admitida uma janela de 12 h que
  esta **literalmente vazia** num dos cinco instantes;
- `S18`, `W = 0,5d`, `1d` e `2d`: os tres comecam com **dois zeros** (`0/0/13/17/30` em `0,5d`,
  `0/0/13/17/43` em `1d` e `2d`, mediana 13 nos tres), e `C1` admite os tres;
- `G2`, `W = 2d`: `n = 19/25/17/4/0`, mediana 17, admitida.

**A causa nao e o sentido do limiar — e o estimador.** A mediana ignora ate dois zeros em cinco
instantes sem se mover. Um piso sobre a mediana e um piso sobre o **instante tipico**, nao sobre
a amostra. Por isso o defeito atravessa os dois criterios apesar de eles cortarem caudas
opostas.

## Por que vale

`OP-450` esta na fila como defeito de `C2`, e o conserto que ela discute e **decidir o piso** que
falta a `C2` — isto e, dar-lhe a segunda cauda. Esse conserto **nao alcanca este caso**: `C1` ja
tem piso, e admite janela vazia mesmo assim.

O ganho concreto: quem for consertar `OP-450` precisa saber que esta olhando para o lugar errado.
O defeito e do **estimador** (mediana sobre os instantes), nao do sentido do limiar, e um conserto
que so acrescente cauda a `C2` deixa `C1` admitindo janela vazia depois de `C2` deixar de admitir
— o criterio `C` fica com duas etapas de admissibilidade consertadas pela metade, cada uma
imune ao remedio da outra.

O que se perde ao nao fazer: `RC-T-106` achado 5 ja media que `C1` estava no criterio por inercia,
e `RES-T-116` mede que ele **muda a selecao em 14 de 25 grades**. Um filtro que agora se sabe
ativo e que admite janela vazia deixa de ser inofensivo.

## Custo estimado

**Baixo.** Nenhuma medicao nova: os 11 pares ja estao computados e listados na secao 6.b da saida
bruta `outbox/tabelas/medicao.txt` de T-116 (`sha256 94ecab1f...`), e o instrumento
`medir-c1-selecao.js` ja carrega o campo `vacuo` por `(grade, W)`. O que custa e **decidir o
estimador**, e essa decisao nao pode ser tomada depois de ver estes dados — e de arquitetura, nao
de replay.

Candidatos que a decisao teria de comparar, e nenhum e recomendado aqui: piso sobre o `min_t n`
em vez da mediana; piso sobre a fracao de instantes com `n >= 1`; ou manter a mediana e
acrescentar uma guarda de vacuidade separada.

## Critério de morte

Derivado da medicao, e nao autorado aqui: se, sob o estimador substituto que a tarefa derivada
escolher, o conjunto admissivel por `C1` deixar de ser sufixo em alguma das 25 grades — isto e,
se o conserto quebrar a monotonia que `RES-T-116` secao 4 mede em 25 de 25 —, entao o remedio
custa mais do que a doenca e a tarefa **falha**, porque um `C1` nao-monotono nao e mais um filtro
de prefixo e a analise de direcao de T-116 nao transfere para ele.

## Busca de duplicata

- **`OP-450`** — mesmo fenomeno (janela vazia admitida), objeto **diferente**: la e `C2`, e a
  causa e a ausencia de piso; aqui e `C1`, que **tem** piso, e a causa e a mediana. Nao e
  duplicata, e a distincao e exatamente o que esta oportunidade carrega;
- **`RC-T-106` achado 5** — mede que `C1` era inalcancavel por compartilhar o piso 10 com o
  criterio de morte. Objeto diferente (o **valor** do piso, nao o estimador), e e achado em
  parecer, nao item de fila;
- **`T-119`** (criada de `PROP-T-116`) — varre o **valor** do piso de 5 a 30. Ortogonal: varrer o
  piso nao conserta o estimador, porque um `W` com `n = 0` em um instante e mediana 17 continua
  admitido em qualquer piso ate 17;
- **`OP-489`** — defeito de enunciado de T-116, sem relacao com a definicao de `C1`.

Nao encontrei na fila oportunidade cujo objeto seja o **estimador** de `C1`.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado — o defeito e do estimador
(mediana sobre `n(W,t)`), nao do sentido do limiar, e nenhuma tarefa derivada existente cobre
isso: `T-119` varre o **valor** do piso, nao o **estimador**. O conserto exige escolher entre
tres candidatos que a propria oportunidade lista sem recomendar nenhum ("essa decisao nao pode
ser tomada depois de ver estes dados — e de arquitetura, nao de replay"), e o objeto a mudar
(a definicao de `C1` em `RES-T-106` secao 1.4) vive em entregas de tarefas terminais
(`T-106`/`T-116` concluidas), imutaveis por construcao. Nao e decisao de quem executa fila de
oportunidades: fica para uma tarefa do `agente-cientifico` (papel_alvo ja declarado) decidir o
estimador e medir se ele preserva a monotonia de prefixo, conforme o criterio de morte proprio da
oportunidade.
