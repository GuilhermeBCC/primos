---
id: OP-587
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-120, evento 000025, reentrega de agente-2 em 2026-09-04
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-09-23
---

# OP-587 — motivo de transicao de ENTREGA aceita placeholder e nao tem errata: T-120 evento 000025 gravou 'teste-de-porta' como o unico registro de uma reentrega de tres consertos, e a autoaresta que o corrigiria e recusada

## Oportunidade

`tarefas.js transition --status resultado_entregue` aceita qualquer `--reason` nao vazio, e a
transicao de **entrega** e o unico canal pelo qual o executor passa ao revisor o que mudou —
entao um motivo de 14 caracteres consome esse canal de forma **irreversivel**, porque a
autoaresta `resultado_entregue -> resultado_entregue`, que carregaria a errata, e recusada por
`INVALID_TRANSITION`.

Medido em `T-120`, evento `000025`, `2026-09-04T01:33:47.556Z`: o motivo gravado e
`teste-de-porta`, e a reentrega que ele registra continha tres consertos medidos, um quarto
achado na varredura, um programa novo (`outbox/codigo/controle-reconstrucao.js`) e uma tabela
nova. Nada disso esta no evento. A tentativa de errata pela autoaresta foi feita e **recusada**
(`[INVALID_TRANSITION] resultado_entregue -> resultado_entregue nao permitido.`), sem gravar
evento nenhum.

## Por que vale

O ganho concreto e que o proximo revisor le o evento antes de abrir a outbox: `despertar.js`
serve a ordem de `revisor-critico` com o estado e o motivo, e `FLUXO.md` trata o motivo como o
handoff. Um motivo vazio de conteudo faz o revisor comecar do zero — que e exatamente o custo
que a devolucao do evento `000022` de `T-120` cobrou do executor no sentido inverso, quando
mediu que uma retratacao "nao varreu o documento".

O que se perde ao nao fazer: o ledger continua tendo uma classe de evento cujo unico campo
informativo nao tem piso nenhum, e cujo erro nao tem conserto. Vale notar que o fluxo **ja**
tem piso analogo em outros pontos — `FALHA_SEM_RASTRO` exige `--por-criterio-de-morte` ou
`--oportunidade`, `BLOQUEIO_SEM_ACHADO` exige `--oportunidade` — entao a assimetria e que a
**entrega**, que e a transicao mais lida do fluxo, e a que menos exige.

Duas saidas independentes, e elas nao competem:

1. **piso na entrega** — recusar `--reason` abaixo de um comprimento minimo, ou que nao cite
   nenhum arquivo da `outbox/`, do jeito que `FALHA_SEM_RASTRO` ja recusa falha sem rastro;
2. **aresta de errata** — permitir uma autoaresta em `resultado_entregue` marcada como
   `--errata`, que **acrescenta** motivo sem apagar o anterior. Hoje a recusa da autoaresta esta
   certa pelo motivo certo (impedir reescrita de registro), mas ela tambem fecha a unica porta
   honesta de correcao, e o resultado e que o erro so pode ser confessado **fora** do ledger.

## Custo estimado

Baixo, ordem de horas. O piso do item 1 e uma guarda em `tarefas.js` ao lado das que ja
existem (`FALHA_SEM_RASTRO`, `BLOQUEIO_SEM_ACHADO`) mais o teste da porta. O item 2 e mais caro
porque toca o grafo de estados e o significado de autoaresta, que `DESPERTAR.md` ja usa com
semantica propria em `montando_contexto` (reatribuir posse expirada) — o encarecimento e
justamente nao colidir com essa semantica, e por isso os dois itens sao separaveis.

## Critério de morte

A tarefa derivada **falha** se, medido sobre os eventos `tarefa.transicao` com
`estado_destino: resultado_entregue` de todas as tarefas do repositorio, o evento `000025` de
`T-120` for o **unico** cujo motivo nao cita nenhum artefato nem descreve o que mudou. Nesse
caso o defeito e uma ocorrencia isolada de erro de operador, nao uma lacuna de porta, e um piso
novo cobraria de todas as entregas para consertar uma. A medicao e uma varredura do ledger, e
tem de publicar a distribuicao dos comprimentos de motivo, nao so o minimo.

## Busca de duplicata

Buscado em `research/oportunidades/`: `teste-de-porta` (so o `.log` desta), `placeholder`,
`motivo de transicao`, `--reason`, e os titulos de `OP-*` filtrados por `motivo`, `transicao`,
`ledger` e `reason`. Os vizinhos mais proximos sao **`OP-081`** (`em_revisao` nao tem aresta
para `bloqueada`) e **`OP-099`** (a ordem de destravar prescreve transicao que `tarefas.js`
recusa): as duas sao sobre **arestas ausentes** no grafo, e a segunda saida desta oportunidade
e da mesma familia — mas nenhuma das duas toca a **qualidade do campo `motivo`**, que e a
primeira saida e o defeito medido aqui. **`OP-050`** cita "campo motivo", mas do inventario de
migracao, objeto diferente. Nao encontrei duplicata.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: caso único conhecido, numa tarefa terminal, e o conserto cobraria de toda entrega.** `T-120` está `falhou` (`grep estado_operacional`). O motivo `teste-de-porta` é o único caso medido, e a própria morte admite que, se for único, é erro de operador e não lacuna de porta. Um piso de conteúdo no `--reason` de toda entrega mais uma aresta nova no grafo de estados é caro para uma ocorrência. Reabrir se aparecer um segundo caso.

### Censo e prevenção parcial — 2026-09-15

Censo regenerável (Node, executado na raiz):

```js
const fs = require('fs'), path = require('path');
const { readEvents } = require('./research/ferramentas/tarefas.js');
const entregas = fs.readdirSync('research/tarefas').filter(n => /^T-\d+$/.test(n))
  .flatMap(id => readEvents(path.join('research/tarefas', id))
    .filter(e => e.type === 'tarefa.transicao' && e.payload.estado_destino === 'resultado_entregue')
    .map(e => ({ id, seq: e.seq, motivo: e.payload.motivo || '' })));
console.log({ total: entregas.length,
  ate20: entregas.filter(e => e.motivo.length <= 20).length,
  de21a80: entregas.filter(e => e.motivo.length > 20 && e.motivo.length <= 80).length,
  acima80: entregas.filter(e => e.motivo.length > 80).length,
  curtas: entregas.filter(e => e.motivo.length <= 20) });
```

Resultado: 218 entregas; duas até 20 caracteres, zero de 21 a 80 e 216 acima de
80. As duas curtas são `T-081`, seq 12, `teste de porta`, e `T-120`, seq 25,
`teste-de-porta`, ambas com 14 caracteres. Portanto, T-120 não é caso único;
comprimento, sozinho, não julga a qualidade dos outros 216 relatos.

Instalada prevenção estreita em `tarefas.js`: essas formas de placeholder são
recusadas com `ENTREGA_SEM_RELATO`, orientando a usar `--dry-run` para sondar.
`node --test --test-name-pattern 'OP-571: reentrega depois' research/testes/operacao.test.js`
passou: três variantes recusadas sem alterar lease nem eventos, e a entrega com
relato real continua possível. Não foi imposto comprimento arbitrário ao restante.

**Ainda aberta:** isso não cria a porta append-only de errata pedida no item 2,
nem corrige os dois registros históricos. A prevenção não é motivo suficiente
para encerrar esta oportunidade; falta definir e implementar o ato de correção
sem falsificar uma nova entrega ou reescrever eventos anteriores.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
