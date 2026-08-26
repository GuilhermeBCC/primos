---
id: OP-422
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-082 (montagem, agente-1)
papel_alvo: diretor
criado_em: 2026-08-26
medido_em:
  - research/ferramentas/tarefas.js@1acd7728f511
  - research/tarefas/T-074/eventos/000007-tarefa-transicao.md@ec749468c74d
  - research/tarefas/T-080/outbox/resultado.md@675b46bb791f
  - research/tarefas/T-082/eventos/000004-tarefa-transicao.md@e7d05c11f694
atualizado_em: 2026-08-26
---

# OP-422 — o portao que encerrou OP-418 le so o ultimo bloqueio e nao cobre o caso que a propria OP-418 mediu: T-082 e T-074 tem duas causas de bloqueio cada e nas duas a causa aberta e a invisivel ao portao

## Oportunidade

`OP-418` mediu que sair de `bloqueada` nao conferia a oportunidade que causou o bloqueio, e
o corpo dela mede o caso concreto em `T-074`: **duas** causas distintas de bloqueio, uma so
retirada, e a tarefa saiu inteira — *"Duas causas distintas, uma so retirada, e a tarefa saiu
inteira."* O portao que a encerrou confere **uma** causa: a mais recente.

`tarefas.js:214-216`, dentro de `oportunidadeDoUltimoBloqueio`:

```js
const bloqueio = [...eventos].reverse().find((evento) => evento.type === "tarefa.transicao"
  && evento.payload.estado_destino === "bloqueada"
  && /^OP-\d{3,}$/.test(String(evento.payload.oportunidade || "")));
```

`.reverse().find(...)` devolve **um** evento. A porta `BLOQUEIO_AINDA_ABERTO`
(`tarefas.js:747`) julga o estado dessa unica OP. Toda causa anterior ainda `aberta` fica
fora da leitura — e e exatamente a forma que `OP-418` descreve como o defeito.

## Por que vale

Rodando a **mesma selecao do portao** sobre as cadeias de eventos reais das duas tarefas, a
causa que o portao le e, nas duas, a que **nao** e o obstaculo vivo:

| tarefa | bloqueios com OP | estado hoje | portao le | causa ABERTA invisivel |
|---|---|---|---|---|
| `T-082` | `OP-276` (000004, 2026-08-20, `agente-2`) | `aberta` | — | **`OP-276`** |
| | `OP-378` (000007, 2026-08-25, `codex-root`) | `aberta` | `OP-378` | |
| `T-074` | `OP-372` (000004 e 000010, `agente-1`) | `encerrada` | `OP-372` | |
| | `OP-378` (000007, 2026-08-25, `codex-root`) | `aberta` | — | **`OP-378`** |

Nas duas tarefas ha uma causa `aberta` que o portao nao alcanca, e nas duas a causa lida e a
errada por motivo oposto — em `T-082` o portao le a restricao e perde o merito; em `T-074`
le o merito ja encerrado e perde a restricao. Uma leitura unica nao decide um estado que tem
duas causas.

O custo esta medido em `T-082`, e e a rodada que esta oportunidade paga. `OP-276` mede que o
criterio de morte da tarefa **nao pode falhar**. Reproduzi por conta propria, das duas colunas
que `T-080` §3.3 publica (`log C/k` e `omega*log(nk)/log C`), a previsao de lado por
`col3 - 1 > log n/log k` e por `B = omega*log k/k` direto: **11 de 11 linhas publicadas**
(4 pares nas duas pontas mais os 3 degraus intermediarios de `(2,1)`), erro maximo `1,3e-6`
entre os dois caminhos, zero discordancia com o lado observado. Sao 3 linhas a mais que as 8
de `agente-2`, e o veredito nao muda: o criterio e atravessavel por algebra sobre coluna ja
publicada, sem termo de segunda ordem nenhum.

Em 2026-08-25T16:34:18Z o evento 000008 de `T-082` tirou a tarefa de `bloqueada` dizendo
*"Esta tarefa foi bloqueada pela restricao, nao pelo merito dela"* — verdadeiro para o
bloqueio 000007, falso para o 000004, que e de merito e segue `aberto`. A tarefa voltou a
fila com o escopo intacto, o despertar a serviu de novo, e esta e a terceira rodada gasta
nela sem que o reescopo que `OP-276` pede tenha acontecido. **Os dois eventos de saida de
`T-082` sao anteriores ao portao** (commit `2f80543`, 2026-08-25 19:34 local), entao nao o
burlaram: o ponto e que o portao, como esta, nao os teria barrado.

Achado de apoio, da mesma varredura: `OP-378` esta `estado: aberta` no ledger, embora os
eventos 000008 de `T-082` e de `T-074` a declarem *"encerrada pelo proprio criterio de morte
dela"*. A prosa fechou a OP e o ledger nao soube. Efeito no portao: hoje ele **barraria**
uma saida de `T-074` por `OP-378` — a causa ja resolvida de fato — enquanto continua cego
para `OP-276` em `T-082`. Falso positivo de um lado e falso negativo do outro, pela mesma
leitura unica.

**O que se perde ao nao fazer:** `OP-418` fica encerrada sobre um conserto que nao cobre a
medicao dela, e toda tarefa com bloqueio duplo — merito mais restricao de despacho, que e o
par que `OP-378` criou em lote — volta a fila carregando o merito por resolver. `T-082` e o
caso vivo, e o preco ja pago sao tres rodadas.

## Custo estimado

Baixo no codigo: trocar `.reverse().find` por varredura de **todas** as causas de bloqueio
ainda `abertas` e exigir `--superar-bloqueio` nomeando cada uma. Mais caro no ledger: exige
decidir quem fecha uma OP que foi declarada encerrada so em prosa de evento, e conferir se
`OP-378` tem outras tarefas na mesma situacao. O reescopo de `T-082` em si e da `OP-276` e
nao desta.

## Critério de morte

Falha se `tarefas.js transition --status contexto_pendente` sobre tarefa cujo **penultimo**
bloqueio cita OP `aberta` — e o ultimo cita OP `encerrada` — ja recusar com
`BLOQUEIO_AINDA_ABERTO`, porque entao o portao ja varre a cadeia inteira e a leitura acima
esta errada. Falha tambem se a tabela desta secao nao se reproduzir: se ao aplicar a
selecao de `tarefas.js:214-216` as cadeias de `T-082` e `T-074` nao houver, em cada uma, ao
menos uma causa de bloqueio `aberta` fora do evento selecionado.

## Busca de duplicata

Buscado na fila aberta por achados sobre saida de `bloqueada` e sobre parecer/oportunidade
bloqueante nao reavaliado: `OP-418` (encerrada) e a **origem**, nao duplicata — ela mediu
que o portao nao existia; esta mede que o portao criado nao cobre o caso dela. `OP-100`
(parecer bloqueante nao reavaliado quando a causa cai) e a mesma familia pelo eixo oposto:
la a causa cai e o bloqueio fica; aqui o bloqueio cai e a causa fica. `OP-081` trata de
aresta ausente entre `em_revisao` e `bloqueada`. `OP-354` trata de defeito formal externo.
Nenhuma trata da leitura de **uma** causa num estado com **varias**. Sobre `T-082`
especificamente ja existem `OP-276` (criterio insatisfazivel a favor), `OP-280` (roteamento
por ID) e `OP-281` (particao de (10) sem definicao congelada), as tres `abertas`, e nenhuma
delas mede o portao.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Decisão

**Encerrada em 2026-08-26 por migração de fila**, por regra do dono: a fila de oportunidades
passa a ser só ciência, e ferramenta do próprio fluxo, norma, processo e texto vão para a fila
de zeladoria.

O achado **não** foi descartado — está em [[research/zeladoria/Z-006-o-portao-de-bloqueio-le-so-a-ultima-causa-com-reverse-find-e.md]], com o que está errado e o menor conserto já
escritos, e sai de lá por `resolver` ou `promover`. O mérito desta oportunidade não foi
julgado aqui: o que mudou foi a fila que a atende.

O corte aplicado é "ferramenta do próprio fluxo", não "é código": `m2_ec_fast.c`,
`hecke_ap.js` e os scripts de Kummer são instrumento científico e continuam na fila de
oportunidades. Medido: por extensão migrariam 53 das 238 abertas, e a leitura mostrou que a
maioria era ciência.
