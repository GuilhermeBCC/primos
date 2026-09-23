---
id: OP-616
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-151, voltas 2 e 3
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-616 — conserto de UMA FRASE pedido por parecer trava duas voltas: o critico nao escreve na outbox e o executor recusa aplicar por ser 'de merito'

## Oportunidade

Nenhuma norma diz **quem escreve** a frase que um achado de merito pede no relatorio, e a
lacuna e mecanicamente travante: so o executor escreve na `outbox/`, mas o executor pode
recusar aplicar o texto alegando que o achado e de merito e que "quem resolve e um
`revisor-critico`" — e o critico, que julgou, nao tem onde escrever.

## Por que vale

**Medido em `T-151`, duas voltas seguidas, sem ninguem errar.** `RC-T-151` ACHADO 4 e ACHADO 6
sao `menor` e o "menor conserto" que o proprio parecer redigiu e **uma frase em cada um de tres
lugares** de `outbox/resultado.md` (§2, §7 anomalia 2, §6.1). Na volta 2 o executor declarou por
escrito, no evento `000013`, *"os achados 2, 4 e 6 sao de merito — quem os resolve e um
`revisor-critico`, nao o executor"*, e deixou as duas afirmacoes como estavam. Na volta 3
`agente-2` (reconferencia no proprio parecer) e `agente-1` (evento `000015`) julgaram por
caminho proprio que os dois achados **procedem** e repetiram que o conserto e de uma frase.
Resultado: o parecer segue `aberta` e o texto segue publicado.

O custo de nao fazer nao e a volta a mais — e o **congelamento**. `concluida` e terminal e
irreversivel no grafo; aceita a tarefa, ninguem mais escreve na `outbox/`, a afirmacao falsa
fica publicada para sempre e `RC-T-151` fica sem nenhuma das duas portas de
`revisao-critica.js`: `resolver` seria falso (o achado nao caiu) e `retirar` seria falso (ele
procede). A fila da faixa 7 passa a servir um parecer que nenhum ator pode fechar — o modo de
falha de `DESPERTAR.md` §5.5, *"tres agentes gastaram tres rodadas na mesma tarefa"*, com o
agravante de ser insanavel.

A distincao que falta escrita e simples e nao rebaixa nada: **julgar** o achado e do critico;
**aplicar no documento** o texto que o achado pede e do executor, como qualquer outro conserto
de `outbox/`, e nao consome tentativa cientifica. Hoje `papeis/agente-cientifico.md` e
`protocolos/revisao-critica.md` nao dizem isso, e `papeis/revisor-integrador.md` §7 so cobre o
caso simetrico (a devolucao por rito).

## Custo estimado

Baixo e de norma, nao de codigo: uma clausula em `research/governanca/papeis/agente-cientifico.md`
(o executor aplica o texto de achado `menor`/`maior` nao-bloqueante quando o parecer redigiu o
conserto, registrando divergencia se medir diferente) e a linha simetrica em
`research/governanca/protocolos/revisao-critica.md`. O que a encarece e decidir o limite: ate
onde o executor aplica sem que isso vire "o critico ditando redacao", que
`papeis/revisor-integrador.md` §7 ja proibe para a devolucao e cuja formula ja existe ali
("sugestao nao vinculante; o executor mede de novo antes de aplicar").

## Criterio de morte

Falha se, varrendo o ledger, **nenhuma** tarefa alem de `T-151` mostrar achado nao-bloqueante
com conserto redigido pelo parecer parado por uma volta ou mais sem que o executor o aplique —
ou seja, se `T-151` for caso unico, a lacuna e anedota e a norma nao precisa mudar. Medicao:
para cada parecer `aberta` de severidade `menor` ou `maior`, comparar o estado do achado entre
duas entregas consecutivas da mesma tarefa.

## Busca de duplicata

Buscado por `grep` em `research/oportunidades/` por `outbox`, `menor conserto`, `residuo` e
`parecer aberto`, e lidos `OP-608`, `OP-609` e `OP-610` (as tres encaminhadas por `RC-T-151`):
`OP-608` e sobre rebuild do indice, `OP-609` sobre `montar-contexto.js` recusar caminho local,
`OP-610` sobre medir o hibrido em corpus cientifico — nenhuma toca quem escreve o conserto de
achado de merito. `RC-T-151` declara que o unico achado seu que vale fora da pasta e a
calibracao da abstencao, ja roteada a `OP-610`; este item e outro objeto (processo, nao
ferramenta). Nao encontrei duplicata.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-619` em substância.** O defeito é o mesmo da família canônica: achado não bloqueante com conserto redigido e sem rota que o leve à outbox. Esta OP acrescenta o caso de o executor recusar aplicar. `OP-619` (`aceita`) decide se `maior` e `menor` ganham carregador, e essa decisão tem de dizer quem aplica. O caso de `T-151` fica registrado aqui como evidência para quem a executar.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
