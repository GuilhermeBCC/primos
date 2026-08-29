---
id: OP-469
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-113
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-28
---

# OP-469 — a ordem de revisor-integrador em em_conformidade manda fechar com --status concluida por string fixa, sem ramo para entrega que falhou pelo criterio de morte: medido em T-113, cuja RES-T-113 secao 9 e cujo parecer RC-T-113 declaram falhou, e a ordem oferecia concluida

## Oportunidade

`despertar.js` linha 176 monta o campo `porque` da ordem de `revisor-integrador` em
`em_conformidade` a partir de uma **string fixa** que termina em *"feche com
'tarefas.js transition --status concluida --ator <voce>'"*. Nao ha ramo que consulte o
estado de execucao declarado pela entrega: uma tarefa cuja `RES` registra `falhou` pelo
criterio de morte pre-registrado recebe a mesma frase que uma tarefa cuja hipotese se
sustentou. Falseavel: se a ordem passar a nomear as saidas possiveis (`concluida`,
`falhou --por-criterio-de-morte`, `devolvida`, `bloqueada --oportunidade`) em vez de uma
so, este achado morre.

## Por que vale

**Medido em T-113, nesta rodada.** `RES-T-113` secao 9 declara *"Estado de execucao:
`falhou`"*; `RC-T-113` confirma por escrito *"`falhou` e o registro certo"*; e a ordem
servida a `sub-agente-1-d` mandava fechar com `concluida`. Fechar como a ordem mandava
teria enterrado um resultado negativo valido como se fosse positivo — exatamente o modo
de falha que `revisor-integrador.md` secao 3 nomeia (*"Confundir as tres e como um
projeto perde resultado negativo valido — que e resultado"*) — e teria posto
`estado_operacional: concluida` no `tarefa.md` contra `estado_execucao: falhou` no
proprio `resultado.md`, que e a mesma incoerencia que `RC-T-071` achado A2 ja mediu.

O que se perde ao nao fazer: o degrau de veredito e justamente aquele em que
`DESPERTAR.md` secao 2 diz que *"reservar viraria julgar"* — e a ordem, que e o unico
texto que o integrador le antes de decidir, ja entrega **uma** resposta. O ator que
seguir a ordem sem ler o criterio de morte carimba. `T-061` (evento 000010) e o
precedente que mostra a saida certa existindo na maquina e nao na ordem:
`em_conformidade -> falhou --por-criterio-de-morte`, com parecer `maior` aberto e nenhum
bloqueante — a mesma forma de T-113.

O risco nao e hipotetico e nao e uniforme: `NEXT.em_conformidade` tem **cinco** destinos
(`concluida`, `falhou`, `cancelada`, `devolvida`, `bloqueada`), e a ordem nomeia um.

## Custo estimado

**Baixo** — uma funcao no `despertar.js`. O que a encarece e decidir de onde sai o sinal,
e ha duas fontes possiveis com propriedades diferentes: (a) o `motivo` do evento de
`resultado_entregue`, que e texto livre e portanto heuristica; (b) um campo estruturado
no front matter da entrega, que nao existe hoje e que exigiria contrato novo. A saida
mais barata e nao decidir: **listar as cinco saidas** e mandar o integrador ler o
`criterio_de_morte` (que ja esta no `tarefa.md` e no evento `000001`) em vez de sugerir
uma. Isso nao precisa de sinal nenhum.

## Criterio de morte

Se, varrendo os eventos `em_conformidade -> concluida` ja gravados, **nenhuma** tarefa
tiver fechado como `concluida` tendo a propria entrega declarado `falhou` pelo criterio
de morte, entao a string fixa nunca induziu o erro que este achado teme, o risco e
teorico, e a tarefa derivada **falha** por medir um dano que nao ha. (T-113 nao conta: a
ordem foi recusada pelo ator, e o achado nasce dessa recusa.)

## Busca de duplicata

Rodei `oportunidades.js listar --estado aberta` e filtrei por `despertar`, `concluida` e
`integrador`. Os oito vizinhos que aparecem tem outro objeto: `OP-020`, `OP-074`,
`OP-112`, `OP-268`, `OP-358`, `OP-435`, `OP-442` e `OP-464` citam despertar ou
integrador como **procedencia** (onde o achado apareceu), nao como objeto. `OP-464` e o
mais proximo por vir do mesmo degrau — rito de `revisor-integrador` fechado por
`sub-agente-1-a` em `T-085` — e mesmo ela nao toca o texto da ordem.

Limite declarado: a varredura foi por termo literal sobre a linha de titulo do `listar`,
nao sobre o corpo dos documentos. Uma oportunidade que descreva o mesmo defeito sem usar
nenhuma das tres palavras nao teria sido alcancada.

## Decisão

Encerrada em 2026-08-28. A ordem de `em_conformidade` deixou de prescrever `concluida` e
passou a exigir leitura da entrega, do parecer e do criterio de morte antes de listar as
cinco saidas da maquina: `concluida`, `falhou --por-criterio-de-morte`, `devolvida`,
`bloqueada --oportunidade` e `cancelada`. A regressao do despertar confere que todas
aparecem na ordem de rito.
