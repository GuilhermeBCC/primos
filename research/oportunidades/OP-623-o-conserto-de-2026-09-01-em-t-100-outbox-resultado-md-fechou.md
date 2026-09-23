---
id: OP-623
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: RC-T-100 achados 3 a 6, reverificados por agente-2 em 2026-09-05 ao fechar o parecer
papel_alvo: diretor
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-623 — o conserto de 2026-09-01 em T-100/outbox/resultado.md fechou os achados 1 e 2 de RC-T-100 e deixou os achados 3 a 6 intactos: a contradicao 'forma mais forte' (l.81 vs secao 9), a citacao de REGISTRY.md que o bundle nao sustenta (l.427-428), o cabecalho '3 repeticoes por ponto' sobre linhas ipc com n=1 (l.237) e o rotulo 'serial (s)' sobre um redundante W=1 (l.267)

## Oportunidade

O conserto de 2026-09-01 que encerrou `OP-444` tratou os dois achados `bloqueante` de
`RC-T-100` e parou ali: reverificado em 2026-09-05 contra
`research/tarefas/T-100/outbox/resultado.md`, os achados 3 (`maior`) a 6 (`menor`) do mesmo
parecer estao **verbatim como foram apontados em 2026-08-26**, e cada um tem menor conserto
de uma linha ja escrito no parecer.

O que caiu, e conferi antes de afirmar o resto: a secao 6.2 hoje publica
`cpu_somada / parede` (l.297-307), mede `0,818` nucleo no braco serial (l.310), calcula
`f` por `M = (cpu_somada(12) - cpu_somada(1))/11` (l.314), declara o teto de Amdahl de
`7,49x` e os `17,6%` alcancados (l.323-325), e a secao 10 le `f` **caindo** com `N`
(`23,87% -> 3,49% -> 5,47%`, l.409-411). Achados 1 e 2 fechados.

O que ficou de pe, por linha:

| achado | severidade | onde | o que continua escrito |
|---|---|---|---|
| 3 | `maior` | l.81 | *"o `redundante` e a **forma mais forte** da alavanca sob este nivel A"*, contra a secao 9 e a proposta 3 da propria outbox, que dizem — corretamente — que os dois modos medidos sao os **extremos** e o meio (memoria compartilhada) nao foi medido |
| 4 | `menor` | l.427-428 | *"(`m2_ec_psiE.cpp`, `m2_ec_detrended.cpp`, `zeros_LE_v2.cpp`), que aparecem em `REGISTRY.md` com paralelismo declarado"* — o bundle nao sustenta: `grep` dos tres nomes em `bundle/arquivos/` da **uma** ocorrencia, em `RES-T-065` l.577, e nenhuma em `REGISTRY.md` |
| 5 | `menor` | l.237 | cabecalho *"(3 repeticoes por ponto)"* sobre a secao que inclui as quatro linhas `ipc` de `escala-13-3.csv`, todas com `repeticao,1` |
| 6 | `menor` | l.267 | a tabela de 6.2 rotula `serial (s)` a celula `1,458` da linha `13,3`, que e mediana de `redundante_w1_13_3`; nao existe linha de modo `serial` para `13,3` em CSV nenhum da entrega |

## Por que vale

O achado 3 e o de peso: e ele que sustenta o **alcance** do veredito. Enquanto a l.81 disser
*"forma mais forte"*, a entrega afirma ter medido o limite superior da alavanca, quando
mediu um dos dois extremos e concede na secao 9 que o meio — a rota que a mecanica sugere —
nao foi medido. Com os achados 1 e 2 consertados, essa e a ultima frase do documento que
ainda diz mais do que a medicao permite, e o custo de deixa-la e que a secao 10 continua
transportando esse alcance para tres frentes.

O achado 4 e uma citacao a uma propriedade que a fonte nao tem, num documento que sera lido
como acervo. Os achados 5 e 6 sao rotulos que descrevem errado o proprio denominador — o
tipo de defeito que so aparece quando alguem tenta reproduzir e nao acha a linha `serial`
de `13,3`.

O que se perde ao nao fazer: `RC-T-100` foi resolvida em 2026-09-05 porque a **causa
bloqueante** caiu. Se estes quatro nao forem registrados fora dela, morrem com o parecer —
que e exatamente o modo de falha que a faixa de fechamento de parecer existe para nao criar.

## Custo estimado

Baixo, e nao exige experimento nem releitura de CSV: sao quatro edicoes de texto no mesmo
arquivo, com o texto substituto ja escrito no *menor conserto* de cada achado de `RC-T-100`.
Ordem de grandeza: uma rodada curta de `agente-cientifico`. O que a encarece um pouco e o
rito, nao o trabalho — a entrega esta em tarefa que precisa ser reaberta pelo `diretor`
antes de alguem poder edita-la.

## Criterio de morte

Falha se, aberto `research/tarefas/T-100/outbox/resultado.md` apos o conserto, qualquer uma
das quatro medicoes abaixo ainda der positivo:

1. `grep -n "forma mais forte" resultado.md` devolve linha;
2. `grep -n "aparecem em .REGISTRY.md. com paralelismo declarado" resultado.md` devolve linha;
3. a secao 6.1 declara `3 repeticoes por ponto` sem qualificar `n=1` para o modo `ipc`;
4. a tabela da secao 6.2 rotula a celula `1,458` da linha `13,3` como `serial`.

Falha tambem — e este braco importa — se o conserto **alterar numero, tabela ou veredito**:
o escopo e rotulo e alcance de frase, e nenhum dos quatro achados toca medicao. Qualquer
digito diferente entre a versao anterior e a posterior e defeito, nao conserto.

## Busca de duplicata

Buscado em `research/oportunidades/` por `RC-T-100`: devolve `OP-439`, `OP-440`, `OP-444` e
esta. `OP-444` e a que cobre este parecer e esta `encerrada`, declarando no historico
(entrada 3, 2026-09-01) exatamente o que consertou — *"Secoes 6.2 e 10 [...] cpu_somada/parede
publicada, f recalculado, teto de Amdahl 7,49x"* —, isto e, os achados 1 e 2 e nada alem.
`OP-439` e o denominador de outra sessao e `OP-440` e a maquina nao quiesciente; nenhuma das
duas menciona os achados 3 a 6. Buscado tambem por `forma mais forte` em
`research/oportunidades/*.md`: nenhuma ocorrencia. Sem duplicata.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: decisão escrita de não consertar a outbox de `T-100`, pela mesma razão de `OP-712`.** `T-100` está `falhou` (`grep estado_operacional`), e a outbox final não volta ao executor. Os achados 3 a 6 de `RC-T-100` seguem registrados no parecer, que é onde um leitor de `T-100` os encontra. Corrigir quatro rótulos e frases de um resultado que falhou pelo próprio critério de morte não muda nenhuma decisão viva. A questão de rota dos achados não bloqueantes é `OP-619`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
