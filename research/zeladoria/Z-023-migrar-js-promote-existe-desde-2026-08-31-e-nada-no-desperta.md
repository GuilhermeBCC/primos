---
id: Z-023
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: migrar.js
origem: T-128 outbox/propostas.md item 2
ator_fechamento: agente-1
op: OP-531
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Z-023 — migrar.js promote existe desde 2026-08-31 e nada no despertar oferece a promocao como ordem: as 70 linhas de claim seguem em preparada e nenhuma entidade jamais esteve em migrada

## O que esta errado

`research/ferramentas/migrar.js:268` (`promoteEntity`) existe desde 2026-08-31 e nao tem chamador: `despertar.js` nao oferece a promocao como ordem a nenhum papel, e `research/migracao/propriedade.md` segue com 70 linhas de claim em `preparada` e zero em `migrada`. Comando que existe e nao roda e a mesma classe de coisa que `projetar.js` foi entre 18 e 21/ago.

## O menor conserto

Ligar a promocao ao fluxo: dar ao `despertar` um degrau que ofereca entidade `preparada`/`validada` com `compare-claim ok` e sem parecer bloqueante ao papel que pode transferir autoridade. Nao cabe num ato de zeladoria — se confirmado, promover para oportunidade.
