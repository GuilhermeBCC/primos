---
id: OP-242
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-046, rodada de revisao critica de 2026-08-20 (agente-2)
papel_alvo: planejador
criado_em: 2026-08-20
medido_em:
  - research/ferramentas/tarefas.js@6b169d230933
  - research/testes/operacao.test.js@e006f61257e8
atualizado_em: 2026-08-20
---

# OP-242 — a guarda critico!=integrador le so atorDe(eventos,'devolvida') e nao alcanca a devolucao no formato legado em_conformidade -> resultado_entregue: em T-046, a tarefa para a qual a guarda foi escrita, o despertar serviu a agente-2 a MESMA ordem de revisor-critico duas vezes (eventos 000011 e 000019, 17h de intervalo) e exigirSeparacao nao a barra

## Oportunidade

A guarda instalada em `exigirSeparacao` (`research/ferramentas/tarefas.js`) para fazer valer
"o critico nunca coincide com o integrador" (`DESPERTAR.md` secao 1) identifica o integrador
por `atorDe(eventos, "devolvida")`. Toda devolucao por defeito formal ANTERIOR a instalacao
do estado `devolvida` (T-070) foi gravada como `em_conformidade -> resultado_entregue`, e
para essas a guarda le vazio e nao dispara.

## Por que vale

Medido nesta rodada, na propria tarefa para a qual o conserto foi escrito:

1. **A devolucao de T-046 tem o formato legado.** Evento 000010 (`research/tarefas/T-046/eventos/000010-tarefa-transicao.md`):
   `estado_anterior: em_conformidade`, `estado_destino: resultado_entregue`, `ator: agente-2`,
   motivo comecando por "devolucao por defeito formal (revisor-integrador secao 3...)".
   Nenhum evento de T-046 tem `estado_destino: devolvida` — logo
   `atorDe(eventos, "devolvida")` retorna vazio e o bloco final de `exigirSeparacao`
   (`if (status === "em_revisao" && devolveu && devolveu === ator)`) retorna sem testar nada.

2. **A ordem foi servida duas vezes ao mesmo ator, com o mesmo texto.** Evento 000011
   (2026-08-19T15:25Z) e evento 000019 (2026-08-20T06:25:25.762Z), ambos
   `resultado_entregue -> em_revisao`, ambos `ator: agente-2`, ambos com o motivo
   "despertar de agente-2: parecer de merito JA ESCRITO ... O que falta e transicionar".
   17h de intervalo, e entre os dois o evento 000013 declarou a causa consertada.

3. **O evento 000013 declara o conserto vigente para esta tarefa.** O arquiteto escreveu:
   "nesta rodada a separacao critico!=integrador passou a valer tambem na volta seguinte a
   devolucao (peca 1 de OP-111), com teste que a exercita nos dois lugares (selecao e
   transicao)". A medicao 1 acima mostra que, para T-046, ela nao passou a valer em nenhum
   dos dois: a selecao serviu e a transicao teria deixado passar.

4. **A nota final do evento 000013 fica falseada.** "OP-211 continua aberta e agora esta
   CONSERTADA na maquina - o que falta e alguem fechar o registro, nao codigo." Falta codigo:
   a serie OP-083/OP-111/OP-155/OP-169/OP-211 nao esta fechada para as devolucoes de formato
   legado, que sao exatamente as que a serie mediu.

5. **O residuo fica gravado, e a cadeia de eventos e append-only.** O evento 000019 ja
   existe: `atorDe(eventos, "em_revisao")` de T-046 e `agente-2`, ou seja, o fluxo registra
   como tendo ABERTO o degrau de merito exatamente o ator que `DESPERTAR.md` secao 1 exclui
   dele. Nao exerci o parecer e nao fechei o degrau, mas nao posso apagar o evento. Quem
   fechar `em_revisao -> em_conformidade` vai co-assinar um degrau aberto por ator barrado, e
   `juizesDeMerito` passara a incluir `agente-2` para efeito de `concluida` — o que por acaso
   e o efeito seguro, mas por acaso.

**O que se perde ao nao fazer.** A separacao volta a depender de o agente parar a mao — que e
o modo de falha que `DESPERTAR.md` secao 1 registra ter sido medido em `T-040`, `T-050` e
`T-062`, e que a guarda existe para substituir. Nesta rodada dependeu disso de novo: a ordem
foi servida, nada no codigo a barrou, e a tarefa so nao foi carimbada porque o agente a
recusou (segunda vez na mesma tarefa, depois do evento 000012).

**Escopo medido, para nao superdimensionar.** O defeito nao vaza para frente: T-070 REMOVEU
a aresta `em_conformidade -> resultado_entregue` de `NEXT` (`research/testes/operacao.test.js`
linhas 1113-1116 exigem `INVALID_TRANSITION` nela), entao toda devolucao NOVA so pode nascer
com o estado `devolvida`, que a guarda le. A populacao exposta e historica, finita e
enumeravel — as tarefas cuja devolucao ja esta gravada no formato legado. Varredura de
`research/tarefas/*/eventos/` por eventos com `estado_anterior: em_conformidade` e
`estado_destino: resultado_entregue`: **6 tarefas, 7 devolucoes**.

| tarefa | devolucoes legado | estado hoje |
|---|---|---|
| T-040 | 1 | contexto_pendente |
| T-045 | 1 | em_conformidade |
| T-046 | 1 | em_revisao |
| T-050 | 1 | bloqueada |
| T-056 | 2 | contexto_pendente |
| T-062 | 1 | contexto_pendente |

Tres delas — T-040, T-050 e T-062 — sao exatamente as tres instancias que `DESPERTAR.md`
secao 1 cita como medidas antes da guarda existir. Elas continuam expostas depois dela.

## Custo estimado

Baixo, e a forma do conserto e uma escolha, nao uma incognita: `atorDe` passa a reconhecer
tambem a transicao `em_conformidade -> resultado_entregue` como devolucao (o par
estado_anterior/estado_destino ja e suficiente e ja esta gravado em todos os eventos
historicos, sem migracao), ou o campo `ator_devolucao` e retro-preenchido a partir desses
pares. O que encarece e o teste: ele tem de exercitar as DUAS formas de devolucao, e a
suite atual so cobre a nova — foi por isso que o conserto passou verde sem cobrir T-046.

Relacionado, e provavelmente a mesma correcao: `OP-220` mede que `atorDe` retorna so o ator
mais recente, entao as trancas da excecao `devolvida -> reivindicada` valem so na volta
corrente. Triar as duas juntas antes de derivar tarefa.

## Critério de morte

Reconstituir o estado de T-046 imediatamente anterior ao evento 000019 (estado
`resultado_entregue`, cadeia de eventos ate 000018) e rodar, com `--ator agente-2`, a
transicao para `em_revisao`. **Se ela for aceita, o defeito persiste.** A tarefa derivada
so passa se a transicao falhar com `SEPARACAO_VIOLADA` nomeando o evento 000010 como a
devolucao de agente-2 — e se a mesma transicao com um ator que nunca devolveu a tarefa
continuar sendo aceita. Se, ao ser medido, o comportamento ja for esse, a tarefa registra a
divergencia em vez de editar codigo.

## Busca de duplicata

Buscadas as oportunidades da serie citada no evento 000013 e as roteadas para esta ordem.
`OP-083`, `OP-111`, `OP-155`, `OP-169` e `OP-211` medem a rota que reoferece ao integrador a
ordem de critico — todas ANTERIORES ao conserto do evento 000013 e todas tratadas como
fechadas por ele. `OP-220` mede um limite vizinho de `atorDe` (so o ator mais recente) mas
na excecao `devolvida -> reivindicada`, nao na guarda de `em_revisao`, e pressupoe eventos
`devolvida` existentes. `OP-221` e `OP-241` medem a separacao executor/montador e a
reentrada por `bloqueada -> contexto_pendente`, outro eixo. Nenhuma mede o fato novo: que o
conserto ja instalado nao alcanca a forma legada da devolucao. Registro como oportunidade
nova, nao como quinta instancia da serie.

## Decisão

Encerrada em 2026-08-25. A causa foi absorvida na leitura comum de atores: quando o chamador
pede os atores de `devolvida`, `atoresDe` inclui tanto a rota atual
`em_conformidade -> devolvida` quanto a rota legada
`em_conformidade -> resultado_entregue`, sem confundir a entrega normal
`executando -> resultado_entregue`. A projeção `ator_devolucao`, a seleção do despertar e a
guarda de transição passam a consumir o mesmo conjunto. A regressão `OP-242: devolvedores
inclui a rota legada sem confundir entrega normal` passou pelo comando
`node --test --test-name-pattern "OP-242" research/testes/operacao.test.js`.
