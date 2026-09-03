---
id: Z-045
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Z-045 — criar o degrau que serve parecer bloqueante aberto ao revisor-critico, restrito ao que trava tarefa viva, e ensinar resolver e retirar no arquivo do papel

## O que esta errado

Não é defeito de código: é **mudança de norma ordenada pelo dono em 2026-09-02**, executando `OP-566`. Entra nesta fila porque o conserto toca `research/governanca/` e `research/ferramentas/`, que é o roteamento declarado dela.

**A medição, feita hoje sobre a fila real:**

| | |
|---|--:|
| tarefas em `bloqueada` | 18 |
| delas, presas por parecer `bloqueante` `aberta` | **14** |
| destraváveis pelo diretor (a causa é oportunidade) | 4 |
| pareceres `aberta` no acervo | 103 |
| degraus da escada que servem um parecer aberto | **0** |

**O efeito em cadeia, medido na escada:** o degrau 13 (`bloqueada` com causa viva) **não tem freio
contra fome** — serve `bloqueadas[0]` a cada rodada, para sempre. Como a escada devolve a primeira
condição atendida, os degraus de lab que vêm depois **nunca são alcançados**: hoje há **8 labs
abertos sem nenhuma tarefa viva** esperando por um diretor que nunca chega. A última vez que um
lab foi tocado foi 2026-08-31, e pelo planejador, não pelo degrau de lab.

**E o ato existe na ferramenta sem existir para quem o executaria:** `revisao-critica.js` tem
`resolver` e `retirar`, e `research/governanca/papeis/revisor-critico.md` — que se declara "tudo
que você precisa, não procure norma fora dele" — **não menciona nenhum dos dois**. Os dois degraus
de crítico que existem (`resultado_entregue` e `em_revisao`) são sobre **entrega esperando
julgamento**; nenhum é sobre **julgamento esperando fechamento**.

## O menor conserto

Degrau novo na posição 7, servindo `revisor-critico`, mais o arquivo do papel.

**1. O recorte, e ele é o ponto.** O degrau serve **só parecer que trava tarefa viva em
`bloqueada`** — 14 hoje, não os 103 abertos. Dos outros 89, **58 apontam para tarefa já terminal**
e **24 são varredura do legado de um único dia**: não travam nada, e servi-los transformaria o
degrau num mutirão que come a escada por semanas. Eles continuam no relatório da retrospectiva,
que é onde passivo sem bloqueio deve morar.

**2. A posição, contra o critério de morte (b) da `OP-566`.** Depois dos quatro degraus de
julgamento (1–4) e das duas retomadas de lease (5–6): julgamento **novo** tem precedência sobre
fechamento de julgamento velho, e a OP declara que passar à frente de `resultado_entregue` é
falha. Fica imediatamente **antes** do degrau de bloqueio caído, e a adjacência é deliberada: fechar
o parecer faz a causa cair, e a faixa seguinte reabre a tarefa na rodada seguinte. Os dois degraus
formam a cadeia.

**3. A separação, contra o critério (a).** Quem **executou** a entrega julgada não fecha o parecer
contra o próprio trabalho — barrado. O **autor** do parecer **pode** fechá-lo, e a norma passa a
autorizar isso **explicitamente**, que é o que (a) exige: retirar a própria crítica não é aprovar o
próprio trabalho, é o contrário — remove a própria alavanca —, e `resolver`/`retirar` gravam ator e
motivo no disco.

**4. O freio, para não repetir o defeito do degrau de bloqueio.** Mesmo mecanismo da faixa de
bloqueio caído (`Z-042`): servido a `ATORES_ANTES_DE_ESCALAR` atores distintos sem que o parecer
feche, ele sai do degrau e a escada segue. Sem isto, 14 itens sem dono efetivo entupiriam a fila do
mesmo jeito que o degrau 13 entope hoje.

**5. O comando na ordem, contra o critério (c).** O `porque` traz as duas saídas com a sintaxe
exata que `revisao-critica.js` aceita — `resolver` exigindo "o que mudou no mundo" e `retirar`
exigindo "por que o achado não procede" —, e o caminho do arquivo do parecer. Ordem que prescreve
comando inválido é o defeito de `Z-035`.

**6. O arquivo do papel.** `revisor-critico.md` ganha a seção que ensina a fechar parecer: as duas
portas, o que cada motivo tem de conter, e a regra de separação.

**Arquivos:** `research/ferramentas/despertar.js`, `research/governanca/FLUXO.md` (tabela e
renumeração), `research/governanca/DESPERTAR.md`, `research/governanca/papeis/revisor-critico.md`,
mais os `.log.md` de cada um e testes em `research/testes/operacao.test.js`.

**Verificação:** teste de que o degrau serve o parecer que trava tarefa bloqueada e **não** serve
o que aponta para tarefa terminal; de que o executor da entrega é barrado e o autor não; de que o
freio cede depois de dois atores; de que o degrau **não** passa à frente de `resultado_entregue`;
e que o `porque` traz comando que `revisao-critica.js` aceita. Mais a conferência da tabela de
`FLUXO.md` contra o array por script, `npm test` e `validar.js`. E, por (e), a medição de
acompanhamento: o número de pareceres `aberta` tem de cair em 7 dias, senão o degrau é decorativo.
