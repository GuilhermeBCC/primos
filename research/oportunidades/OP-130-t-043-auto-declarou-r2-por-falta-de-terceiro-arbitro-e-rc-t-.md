---
id: OP-130
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
papel_alvo: revisor-integrador
estado: recusada
origem: T-043 (agente-2, revisor-critico), secao 'O que nao caiu' de RC-T-043
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-043/bundle/arquivos/research/governanca/papeis/revisor-critico.md@4f9f9dfd6a6d
atualizado_em: 2026-08-31
---

# OP-130 — T-043 auto-declarou R2 por falta de terceiro arbitro, e RC-T-043 forneceu o arbitro: a graduacao de rigor esta parada num campo que ninguem reavaliou

## Oportunidade

`T-043` gravou `rigor: R2` com justificativa explicita — *"sem terceiro árbitro para arbitrar
implementações, que é o que impede R3"* — e `RC-T-043` produziu esse terceiro arbitro, de modo que
a razao declarada para o `R2` deixou de valer sem que campo nenhum tenha sido reavaliado.

## Por que vale

A tabela do papel `revisor-critico.md` §5 poe a linha de `R3` em *"2+ escalas, ou 3+
configuracoes, ou metodo alternativo, ou 5+ pontos"*. A entrega tem **9 escalas** e **dois metodos
conferidos entre si**; o parecer acrescentou uma **execucao independente** que reproduziu a tabela
digito por digito e um **terceiro metodo** (exponenciacao modular, `legendre()` verbatim do script
congelado) que confirmou os nove primos-fronteira. A unica condicao que a entrega alegava faltar
esta cumprida.

O que se ganha: um campo de rigor que reflete a evidencia que existe hoje, e nao a que existia
antes da revisao. O que se perde ao nao fazer: uma entrega sistematicamente subgraduada, e um
precedente em que o auto-rebaixamento do executor nunca e revisitado depois que a razao dele cai —
o espelho exato de `OP-100`, onde o parecer bloqueante nao era reavaliado depois de a causa ser
consertada. O vies e oposto e o defeito e o mesmo: **campo posto por um ator, nunca reavaliado
quando o mundo mudou**.

Registro tambem que este e o segundo campo de rigor da mesma linhagem posto sem revisao: a §4(c)
de `T-043` mede que o `confirmado_no_escopo` e o `R1` de `MED-C108` foram gravados por
`preflight`, num mesmo dia e por um mesmo ator.

## Custo estimado

Trivial em execucao — e a leitura de uma tabela contra uma entrega ja escrita, sem remedir nada.
O custo e de **autoridade**: graduar rigor nao e do `revisor-critico`, que so pode medir e
encaminhar, e por isso esta oportunidade nasce roteada ao `revisor-integrador`.

## Critério de morte

Aplicar a tabela do papel §5 a `T-043` com `RC-T-043` a vista. Se a evidencia nao atender a linha
de `R3` — por exemplo, se reproducao independente do **mesmo programa** nao contar como metodo
alternativo, e o terceiro metodo cobrir so nove primos e nao as nove escalas —, o `R2` esta certo
e esta oportunidade morre. Morre igualmente se a graduacao de rigor de tarefa nao for prerrogativa
do `revisor-integrador`, caso em que o destino declarado esta errado e o achado deve ser
rerroteado, nao promovido.

## Busca de duplicata

Buscado na fila por `rigor`, `R2`, `R3` e `graduacao`. `OP-100` trata de **parecer bloqueante nao
reavaliado quando a causa cai** — mesma forma, direcao oposta, alvo distinto (parecer, nao campo
de rigor). `OP-109` trata da **ausencia do programa de `MED-C108`** e nao toca em graduacao. Nao
encontrei duplicata.

## Decisão

**Recusada pelo planejador em 2026-08-31.** Graduar o rigor de T-043 é prerrogativa do revisor-integrador, não uma execução que o planejador agende como tarefa — a própria oportunidade nasce roteada a esse papel por autoridade, não por trabalho pendente; e a fila de tarefas está no teto (22/12).
