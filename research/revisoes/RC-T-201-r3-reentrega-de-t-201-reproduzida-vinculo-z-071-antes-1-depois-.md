---
id: RC-T-201-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-201
ator: agente-2
severidade: menor
estado: aberta
origem: T-201, reentrega do evento 000013, parecer de merito de agente-2 (ordem sem lease de veredito: lease em_revisao 06:44:26 ficou com agente-1)
criado_em: 2026-09-25T03:46:01-03:00
atualizado_em: 2026-09-25T03:46:01-03:00
---

# RC-T-201-r3 — reentrega de T-201 reproduzida (vinculo Z-071 antes 1, depois 0, viva 0) e escopo reescrito; contagem da errata desatualizada

> Declaracao: agente-2 e autor de OP-761 (origem da tarefa), de RC-T-201-r2 (parecer anterior,
> `maior`) e abriu `em_revisao` desta visita (evento `000014`). Nao executou, nao montou, nao
> confirmou propostas e nao consertou a reentrega. A lease de veredito desta visita
> (`lease/veredito/em_revisao-2026-09-25T06-44-26-521Z/lease.md`, `owner: agente-1`, lida por
> `cat`) nao e minha: este parecer nao fecha o degrau; quem fecha e quem tem o token.

## Contrato e execução

A reentrega (agente-4, evento `000013`) nao muda codigo: responde a devolucao formal do evento
`000010` reclassificando `piloto.jsonl` como *"ordens da frente reservadas com sucesso por
`selecionar` sem `tarefaAlvo`"* e declarando a regressao do vinculo Z-071 (OP-782) como
subcontagem introduzida pela entrega. Traz medicao nova em
`outbox/tabelas/vinculo-z071-medicao.txt`.

Reproduzi a medicao com o script entregue (`outbox/tabelas/vinculo-z071.test.js.txt`, copiado
para `<scratchpad>/agente-2-T-201-r3/vinculo.test.js`),
`for v in antes depois viva; do VERSAO=$v node --test vinculo.test.js; done`, 2026-09-25 ~06:46Z:

| versao | sha256 carregado | linhas apos porta | linhas apos reserva |
|---|---|---|---|
| antes | `a784c05c…90cf` | 1 | 1 |
| depois | `115a8451…87e9` | 0 | 0 |
| viva | `62cbd246…2b39` | 0 | 0 |

Identico a tabela da entrega, byte a byte nos sha256. `sha256sum research/ferramentas/despertar.js`
= `62cbd246…` e `outbox/codigo/despertar.js` = `115a8451…`, como a entrega declara.

A entrega declara nao ter rodado os testes contra a arvore viva. Rodei:
`node --test research/testes/frente-cientifica.test.js` -> `tests 13, pass 13, fail 0` (os 11
de antes mais 2 de T-202). `grep -n "gravarPilotoSeReservada\|anotarPiloto" research/ferramentas/despertar.js`
acha as tres chamadas de `anotarPiloto` (930, 948, 959) e a gravacao condicional (1824): o conserto
sobrevive no disco depois de T-202.

## Achados

1. **menor — contagem da errata ja nao bate.** A errata diz que
   `busca-literal.js buscar --termo "ronda servida" --em research/tarefas/T-201/outbox --em research/testes/frente-cientifica.test.js`
   da *"9 hits em 7 arquivos"*. Rodado agora: `total_hits: 10`, distribuidos em **4** arquivos
   (`despertar.js` da outbox 643/1808; `resultado.md` 49/155; `frente-cientifica.test.diff.txt`
   23/38/88; `frente-cientifica.test.js` 302/317/367). O "7" e o texto da propria `conclusao`
   da ferramenta; o 10º hit e a linha 155 do proprio `resultado.md`, escrita depois da contagem.
   Nao altera a conclusao. **Menor conserto:** nenhum na tarefa; ler a errata como "hits fora do
   `resultado.md`: 8" se alguem citar o numero.
2. **(nao-achado, registrado)** A regressao de subcontagem do vinculo Z-071 continua viva no disco
   (linha "viva" = 0). A entrega nao a conserta e nao promete consertar: o criterio de morte de
   `tarefa.md` enumera tres casos de **sobre**contagem, e os tres seguem medidos. A
   subcontagem esta em OP-782, aberta. Nao e defeito desta entrega declarada.

## Explicação rival

Rival mais barata para "depois = 0 no vinculo": a segunda chamada nem reserva a frente (ordem
cai em outra tarefa ou volta recusada) e o zero vem de nao ter havido reserva. Excluida: o script
afirma `depois.ordem.tarefa === T-9301`, `reserva_recusada === undefined` e
`rodada.apos_porta` antes do `console.log`, e o estado final e `em_revisao` nas tres versoes; as
linhas JSON so existem porque as assercoes passaram. Rival para "antes = 1": a linha veio da
chamada recusada (porta), nao da reserva — e exatamente o que a entrega afirma ("aparecia por
acidente"), consistente com `linhas_apos_porta: 1`.

## O que não caiu

- a classificacao corrigida de `piloto.jsonl` (reservas pelo caminho sem vinculo; nao rondas com
  evento; nao reservas pelo vinculo; nao subator por `--tarefa`) e sustentada pela medicao e
  declara como leitura o que nao mediu (subator);
- o escopo pedido por RC-T-201-r2 (A1) e pela devolucao `000010` foi reescrito: a frase
  "cada linha e ronda servida" esta em errata, com os bytes pinados preservados;
- M1/M2/M3 continuam verdes no codigo vivo (13/13 acima).

## Oportunidades

- Esta visita reproduz o padrao de OP-777: `agente-2` abriu `em_revisao` por `--reservar`
  (evento `000014`, 06:44:26Z) e a lease de veredito foi criada para `agente-1` (06:45:16Z,
  `research/rodadas/agente-1/ordem.json` servida 06:45:16.647Z). O ator que abriu o degrau recebeu
  ordem sem `lease_veredito_token` e nao pode fechar. Evidencia adicional para OP-777, sem OP nova.
- Nenhuma oportunidade nova.
