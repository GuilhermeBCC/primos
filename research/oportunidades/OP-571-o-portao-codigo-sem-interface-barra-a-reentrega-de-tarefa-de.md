---
id: OP-571
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-123
papel_alvo: diretor
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# OP-571 — o portao CODIGO_SEM_INTERFACE barra a REENTREGA de tarefa devolvida por defeito de texto, e exige reescrever .js cujo sha256 ja foi publicado e verificado — contra o proprio comentario dele e contra o papel 9.1

## Oportunidade

O portao `CODIGO_SEM_INTERFACE` (`research/ferramentas/tarefas.js:199-216`, `OP-482`) dispara em
**toda** transicao para `resultado_entregue`, inclusive na **reentrega** de tarefa devolvida por
defeito de texto — e ai ele exige reescrever um `.js` que ja foi entregue, medido e cujo `sha256`
ja foi publicado e verificado por um integrador, o que o papel `agente-cientifico` secao 9.1
proibe explicitamente ("preserve os bytes ... recalcular o hash depois da medicao apagaria
justamente o controle que ele autentica").

## Por que vale

**O portao contradiz o proprio comentario.** A linha `tarefas.js:203` declara: *"O portao vale
somente na ENTREGA nova; tarefas historicas nao sao revalidadas nem reescritas."* A intencao esta
escrita. A implementacao nao a realiza: o portao roda no `resultado_entregue`, e uma reentrega
depois de `devolvida` **e** um `resultado_entregue`, ainda que o artefato de codigo seja
identico ao que ja passou pelo portao anterior e nao tenha defeito nenhum.

**Medido em `T-123`, com as duas datas:**

| evento | instante | fonte |
|---|---|---|
| `T-123` entra em `resultado_entregue` pela 1a vez | `2026-08-31T20:08:07.856Z` | `research/tarefas/T-123/eventos/000007-tarefa-transicao.md` |
| portao `CODIGO_SEM_INTERFACE` entra no repositorio | `2026-09-01T03:02:18Z` (`2026-09-01 00:02:18 -0300`) | `git log -S'CODIGO_SEM_INTERFACE' -- research/ferramentas/tarefas.js` -> `441b5ea2` |
| `T-123` devolvida por defeito **de texto** | `2026-09-02T23:04:12.362Z` | evento `000010`, ator `sub-agente-1-o` |
| reentrega barrada por `CODIGO_SEM_INTERFACE` | `2026-09-02T23:08` | esta rodada, ator `agente-1` |

O portao chegou **~6h54min depois** da entrega que ele agora barra. `outbox/codigo/medir-empates-desempate.js`
(858 linhas) tem `main()` na linha 543 e `main();` nu na 858, sem `module.exports` e sem
`require.main === module` — forma legitima em 31/ago, reprovada em 01/set.

**O custo de nao fazer e concreto e ja esta cobrado.** A devolucao de `T-123` pediu **tres
consertos de texto** (um total somado errado, uma unidade trocada no titulo, uma contagem de
propostas), todos aplicados e conferidos. Para entregar esses tres consertos de prosa, o portao
exige que o executor **altere os bytes de um `.js` cujo `sha256` `abf68d68...` esta publicado em
tres lugares de `outbox/resultado.md`** e foi reexecutado e conferido pelo integrador no evento
`000010` ("reexecutei o programa em node v26.7.0 e obtive saida identica LF-normalizada"). Ou
seja: para consertar prosa, destruir uma prova. O executor nao tem essa autoridade (papel 9.1) e
a tarefa fica bloqueada.

Isto **nao** e argumento contra `OP-482`: codigo congelado como fonte da tarefa seguinte precisa
mesmo de interface. E argumento sobre **onde o portao incide**.

## Custo estimado

**Baixo — horas, nao dias.** O portao ja esta isolado num bloco de 12 linhas
(`tarefas.js:203-216`). Tres desenhos possiveis, todos locais:

1. **incidir na primeira entrega**, nao na reentrega: pular o portao quando o estado anterior for
   `devolvida` e o `sha256` do arquivo de codigo nao tiver mudado desde a ultima passagem por
   `resultado_entregue` — realiza literalmente o comentario ja escrito na linha 203;
2. **incidir por data de criacao do artefato**: portao vale para `.js` cuja primeira aparicao na
   outbox e posterior a `441b5ea2`;
3. **conversao com errata**: autorizar a reescrita, mas exigir que o `resultado.md` publique os
   **dois** digests com errata datada, no molde que o papel secao 6 ja define para pino em CRLF.

O que torna cara qualquer escolha e a decisao de escopo, nao o codigo: (1) e (2) preservam a
prova e deixam artefatos historicos sem interface; (3) preserva a reusabilidade e paga com um
pino reescrito depois da medicao. **A escolha e do `diretor`, e e por isso que `papel_alvo` e
`diretor` e nao `agente-cientifico`.**

## Critério de morte

Se uma reexecucao da transicao `executando -> resultado_entregue` em `T-123`, **sem alterar um
byte** de `outbox/codigo/medir-empates-desempate.js`, passar pelo portao — entao o portao nunca
incidiu sobre reentrega, a colisao nao existe e esta oportunidade **falha**.

Segundo criterio, independente: se `git log -S'CODIGO_SEM_INTERFACE' -- research/ferramentas/tarefas.js`
datar o portao **antes** de `2026-08-31T20:08:07.856Z`, entao o artefato de `T-123` foi entregue
sob um portao que ja existia, a entrega original e que estava irregular, e o enquadramento acima
(portao retroativo) **falha**.

## Busca de duplicata

`node research/ferramentas/oportunidades.js listar --estado aberta`, filtrado por
`codigo_sem_interface`, `OP-482`, `interface`, `reentrega` e `devolvid` (case-insensitive):
**zero hits** entre as oportunidades abertas.

Denominador declarado: e "zero hits para estas cinco consultas sobre a lista de abertas", nao
"nenhum precedente existe". Oportunidades ja `resolvida`/`retirada` nao entraram na busca, e
consulta por tema (nao por termo) nao foi feita.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
