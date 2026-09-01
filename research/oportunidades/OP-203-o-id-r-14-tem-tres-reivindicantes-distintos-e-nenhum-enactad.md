---
id: OP-203
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: montagem de T-052 (agente-1, montador-contexto): portao de precedencia do papel montador-contexto secao 2
papel_alvo: revisor-integrador
criado_em: 2026-08-19
medido_em:
  - legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md@5a5551649561
  - legacy/labs/informacao_crivo_gaps/pesquisa/estado.md@06e619a301d9
  - research/evidencias/externas/MED-C081-omega-exato-ate-1493.md@d180c4cf9838
  - research/linhagens/prp/PRP-propostas-p-017-retratacao-preprint-coordenadas-primoriais-proposta.md@57155665e6bc
  - research/migracao/inventario-bruto/brain-objetivos-2.jsonl@f20d15b66114
  - research/tarefas/T-052/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md@662e222bdca8
atualizado_em: 2026-08-31
---

# OP-203 — o ID R-14 tem tres reivindicantes distintos e nenhum enactado: P-017 (preprint coordenadas primoriais, 02/ago, aguardando o dono), OP-053 (retratacao propria de C-013) e OP-105/T-052 (C-081); RETRACTIONS.md termina em R-13 e o proximo que escrever ganha o ID por corrida

## Oportunidade

O identificador `R-14` esta reivindicado por tres retratacoes distintas e nenhuma delas
foi enactada: quem escrever primeiro em `RETRACTIONS.md` leva o ID, e as outras duas passam a
citar em prosa um numero que aponta para outro objeto.

## Por que vale

Medido em 2026-08-19 na montagem de `T-052`, pelo portao de precedencia da secao 2 do papel
`montador-contexto` (busca por termo exato `R-14`, e nao por tema).

```
grep -rIn -- '\bR-14\b' research legacy
```

Comando de estado do ledger:

```
tail -1 legacy/brain/.research/RETRACTIONS.md
```

O ledger termina em `R-13 | 06/jun/2026 (registro 20/jul)`. Nenhum `R-14` existe nele. Os
tres reivindicantes:

| reivindicante | objeto a retratar | onde declara `R-14` | estado |
|---|---|---|---|
| `P-017` | duas secoes do preprint *Primorial Hyperplane Geometry* (equivalencia RH x entropia tensorial; "isomorfismo de Mellin") | `legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md` linhas 4, 163, 167, 170, 206 — inclusive o **texto pronto** da linha `R-14` | aguardando aprovacao explicita do dono no chat (2026-08-02) |
| `OP-053` | `C-013`, que o RESUMO declara retratado por `R-10` sem que `R-10` o cubra | `research/oportunidades/OP-053-...md` linha 59: *"conserto: registrar `R-14`"* | oportunidade aberta |
| `OP-105` / `T-052` | `C-081` (o 1,17 que nao regenera) | `research/oportunidades/OP-105-...md` e o escopo de `T-052` | `OP-105` aceita; `T-052` viva, em montagem |

E os tres se ignoram: `grep -rIln '\bR-14\b' research/oportunidades/*.md` devolve so
`OP-053` e `OP-105` (e o `.log.md` deste), e nenhuma das duas cita a outra nem cita `P-017`.

**O que se perde ao nao fazer.** `RETRACTIONS.md` e append-only por regra escrita no proprio
arquivo (*"Para adicionar, APENAS adicionar nova linha no final. NUNCA editar linhas
existentes"*). Num ledger append-only a colisao nao e corrigivel depois: o segundo a escrever
ou usa `R-15` — e ai toda a prosa que ja diz `R-14` aponta para o objeto errado — ou repete
`R-14` e o ledger passa a ter duas linhas com o mesmo ID. `P-017` ja tem o texto da linha
redigido e so espera a palavra do dono; `T-052` tem prioridade 0 e esta em montagem agora.
Os dois podem chegar ao ledger na mesma semana.

Nao e defeito de nenhum dos tres documentos: cada um reservou o proximo numero livre quando
foi escrito, e nada no fluxo compara reservas de ID entre uma proposta legada, uma
oportunidade e uma tarefa.

## Custo estimado

Baixo para decidir, e a decisao e de quem enacta. Nao ha o que medir de novo: a atribuicao
de `R-14`, `R-15` e `R-16` aos tres objetos e ato de registro, nao de merito. O custo real
e o de propagar a escolha para a prosa ja escrita — `P-017` cita `R-14` em cinco linhas,
incluindo o texto pronto da entrada.

## Critério de morte

A tarefa derivada falha se qualquer uma valer:

- `tail -1 legacy/brain/.research/RETRACTIONS.md` ja devolver uma linha `R-14` — o ID foi
  consumido e o problema deixou de ser reserva para ser correcao de linha ja escrita;
- os tres reivindicantes se revelarem o mesmo objeto (nao sao: preprint de coordenadas
  primoriais, `C-013` e `C-081`);
- existir, em `research/` ou `legacy/`, regra escrita que ja ordene os reivindicantes de um
  ID de retratacao — nesse caso o conflito e so falta de leitura, e nao falta de regra.

## Busca de duplicata

Buscado por termo exato, nao por tema (lição de `OP-074` e `OP-093`):

```
grep -rIln '\bR-14\b' research/oportunidades/*.md
grep -rIl  -- 'R-14' research legacy
```

A primeira devolve `OP-053` e `OP-105` (mais o `.log.md` de `OP-105`) — as duas
**reivindicantes**, nenhuma delas sobre a colisao. A segunda devolve 23 arquivos, dos quais 15
sao copias congeladas em `research/tarefas/*/bundle/`. Os 8 fora de bundle:
`research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`,
`research/linhagens/prp/PRP-propostas-p-017-retratacao-preprint-coordenadas-primoriais-proposta.md`,
`research/migracao/inventario-bruto/brain-objetivos-2.jsonl`, `OP-053`, `OP-105` e o
`.log.md` dele, `legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md`
e `legacy/labs/informacao_crivo_gaps/pesquisa/estado.md` (que registra
*"Nenhum agente enacta R-14 no REGISTRY"*).

Nenhuma oportunidade registra a colisao. Nao ha duplicata.

## Decisão

Conferido em 2026-08-31: a colisão ainda não aconteceu, mas segue armada. `tail -10
fontes-legadas/brain/.research/RETRACTIONS.md` (caminho mudou de `legacy/` para
`fontes-legadas/` desde que a OP foi escrita, conteúdo igual) ainda termina em `R-13`; nenhuma
linha `R-14` foi enactada. Dos três reivindicantes: `P-017` continua "aguardando aprovação
explícita do dono no chat" (`fontes-legadas/brain/propostas/P-017_.../PROPOSTA.md` linha 206,
inalterada); `OP-053` segue `estado: em_tarefa`; `OP-105`/`T-052` — `T-052` concluiu sem
escolher o ID: `outbox/resultado.md` linha 376 diz literalmente "não escolhi o ID. R-14 segue
em disputa entre três reivindicantes (OP-203)".

Não é conserto meu por duas razões reais, não uma: (1) enactar qualquer retratação escreve em
`RETRACTIONS.md`, que vive em `fontes-legadas/`, escrita reservada ao dono por `PAPEIS.md` §7;
(2) decidir a ORDEM entre os três (quem leva `R-14` vs `R-15` vs `R-16`) depende do mérito de
cada retratação estar fechado — `P-017` explicitamente espera aprovação do dono no chat, e
`OP-053`/`OP-105` ainda estão em tarefa aberta, não concluídas. Atribuir IDs antes disso seria
eu tomar uma decisão de mérito que ainda não é minha (cruza `AGENTS.md` §2.5). Estado: aceita
— bloqueio real duplo, não falta de tempo.
