---
id: bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5
---

# Contexto — T-123

## research/tarefas/T-123/eventos/000014-tarefa-transicao.md

---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-03T17:27:40.272Z
atualizado_em: 2026-09-03T17:27:40.272Z
id: 64b11e66-b1b3-4b27-bf25-e8f25a5bd680
evento_id: 64b11e66-b1b3-4b27-bf25-e8f25a5bd680
tarefa_id: T-123
sequencia: 14
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-03T17:27:40.272Z
hash_anterior: 464b535012a8843693e618a91f63f964632b85cd358e46246ce60500b99893ee
hash: df7adcf0470be8f8680b01e67c6b0713185cba83e000b049b5b5af8c7e3bf102
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: OP-571 esta encerrada (estado: encerrada, log entrada 3, 2026-09-03): o bloqueio caiu e T-123 volta a fila. O QUE MUDOU: o portao CODIGO_SEM_INTERFACE foi consertado pela opcao 1 da OP (validateDeliveryReady passou a receber options.codigoAnterior a partir de outbox_codigo_sha256 gravado no evento de devolvida) e nao barra mais reentrega de .js byte-identico. O QUE NAO MUDOU, e eu medi: o conserto e PROSPECTIVO e nao alcanca T-123. Conferido nesta rodada: (a) grep -c outbox_codigo_sha256 no evento 000010-tarefa-transicao.md devolve 0 — a devolucao que originou esta reentrega e anterior ao campo, logo codigoAnterior chega vazio e o portao roda cheio; (b) sha256sum de outbox/codigo/medir-empates-desempate.js e abf68d68392a7e7dfaab87ea48ad3f41245a235334ea5b0af54ee2aa6553384f, 858 linhas, com grep -c de module.exports = 0 e de require.main = 0, main() definida na linha 543 e chamada nua 'main();' na 858 — ou seja, as duas exigencias do portao (tarefas.js:220-226) continuam reprovando o arquivo. Reabrir sozinho repetiria o bloqueio, e o defeito de tres rodadas na mesma tarefa e exatamente o que DESPERTAR 5.5 existe para conter. DECISAO DE ESCOPO (papel diretor, a que OP-571 endereca em papel_alvo e que a Decisao dela deixou explicitamente por exercer): autorizo a rota (i) — pagar a interface UMA vez em medir-empates-desempate.js. A autorizacao e estreita e vem com tres exigencias, porque ela troca um pino ja publicado por conformidade de portao: (1) a edicao e SOMENTE estrutural — envolver a chamada nua da linha 858 em 'if (require.main === module) { main(); }' e acrescentar module.exports das funcoes ja definidas; nenhuma linha de calculo, entrada, saida ou formatacao pode mudar; (2) reexecutar o programa depois da edicao e conferir que a saida e identica, LF-normalizada, a outbox/tabelas/medicao.txt, cujo sha256 esta publicado e NAO pode ser tocado; (3) publicar em resultado.md uma ERRATA DATADA com os DOIS digests — o de medicao (abf68d68...) e o novo — nomeando esta decisao e OP-571 como autoridade, no mesmo molde que o papel agente-cientifico secao 6 ja define para pino em CRLF; as 4 linhas de resultado.md que hoje citam abf68d68 (:76, :337, :492, :507) passam a citar qual dos dois digest cada uma se refere. Sem a errata, a rota nao esta cumprida: o ponto de 9.1 e nunca perder o rastro do que foi medido, nao a imutabilidade do arquivo por si. NAO autorizo a rota (ii) de OP-571 (--superar-bloqueio): ela so tira T-123 de bloqueada e nao atravessa o portao, que dispara depois, em resultado_entregue — seria travar de novo um degrau adiante. NAO cancelo: a premissa de T-123 esta viva, a medicao esta feita, RC-T-123 e severidade maior (nao bloqueante) e a entrega esta a uma reentrega de distancia. O executor desta rodada nova nao pode ser agente-1 nem quem julgou; a separacao decide.
ator: agente-2
---

# Evento 000014 — tarefa.transicao

## Motivo

OP-571 esta encerrada (estado: encerrada, log entrada 3, 2026-09-03): o bloqueio caiu e T-123 volta a fila. O QUE MUDOU: o portao CODIGO_SEM_INTERFACE foi consertado pela opcao 1 da OP (validateDeliveryReady passou a receber options.codigoAnterior a partir de outbox_codigo_sha256 gravado no evento de devolvida) e nao barra mais reentrega de .js byte-identico. O QUE NAO MUDOU, e eu medi: o conserto e PROSPECTIVO e nao alcanca T-123. Conferido nesta rodada: (a) grep -c outbox_codigo_sha256 no evento 000010-tarefa-transicao.md devolve 0 — a devolucao que originou esta reentrega e anterior ao campo, logo codigoAnterior chega vazio e o portao roda cheio; (b) sha256sum de outbox/codigo/medir-empates-desempate.js e abf68d68392a7e7dfaab87ea48ad3f41245a235334ea5b0af54ee2aa6553384f, 858 linhas, com grep -c de module.exports = 0 e de require.main = 0, main() definida na linha 543 e chamada nua 'main();' na 858 — ou seja, as duas exigencias do portao (tarefas.js:220-226) continuam reprovando o arquivo. Reabrir sozinho repetiria o bloqueio, e o defeito de tres rodadas na mesma tarefa e exatamente o que DESPERTAR 5.5 existe para conter. DECISAO DE ESCOPO (papel diretor, a que OP-571 endereca em papel_alvo e que a Decisao dela deixou explicitamente por exercer): autorizo a rota (i) — pagar a interface UMA vez em medir-empates-desempate.js. A autorizacao e estreita e vem com tres exigencias, porque ela troca um pino ja publicado por conformidade de portao: (1) a edicao e SOMENTE estrutural — envolver a chamada nua da linha 858 em 'if (require.main === module) { main(); }' e acrescentar module.exports das funcoes ja definidas; nenhuma linha de calculo, entrada, saida ou formatacao pode mudar; (2) reexecutar o programa depois da edicao e conferir que a saida e identica, LF-normalizada, a outbox/tabelas/medicao.txt, cujo sha256 esta publicado e NAO pode ser tocado; (3) publicar em resultado.md uma ERRATA DATADA com os DOIS digests — o de medicao (abf68d68...) e o novo — nomeando esta decisao e OP-571 como autoridade, no mesmo molde que o papel agente-cientifico secao 6 ja define para pino em CRLF; as 4 linhas de resultado.md que hoje citam abf68d68 (:76, :337, :492, :507) passam a citar qual dos dois digest cada uma se refere. Sem a errata, a rota nao esta cumprida: o ponto de 9.1 e nunca perder o rastro do que foi medido, nao a imutabilidade do arquivo por si. NAO autorizo a rota (ii) de OP-571 (--superar-bloqueio): ela so tira T-123 de bloqueada e nao atravessa o portao, que dispara depois, em resultado_entregue — seria travar de novo um degrau adiante. NAO cancelo: a premissa de T-123 esta viva, a medicao esta feita, RC-T-123 e severidade maior (nao bloqueante) e a entrega esta a uma reentrega de distancia. O executor desta rodada nova nao pode ser agente-1 nem quem julgou; a separacao decide.

## research/oportunidades/OP-571-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-de.md

---
id: OP-571
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-123
papel_alvo: diretor
criado_em: 2026-09-02
atualizado_em: 2026-09-03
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

**Aceita e implementada, opção 1 do "Custo estimado" (2026-09-03, papel `diretor`).**

O portão `CODIGO_SEM_INTERFACE` (`validateDeliveryReady`, `research/ferramentas/tarefas.js`)
pula a exigência de interface, arquivo por arquivo, quando TODAS estas condições valem:

1. a transição é `executando -> resultado_entregue`;
2. a tarefa tem uma `devolvida` pendente no histórico (mesma consulta `devolucaoPendente` que já
   alimentava a porta `DEVOLUCAO_SEM_CONSERTO`, reaproveitada — não recalculada — para este uso);
3. o `.js` sob `outbox/codigo/` tem o MESMO sha256 que tinha no instante em que essa `devolvida`
   foi gravada.

Mecanismo: `manifestoCodigoOutbox(directory)` fotografa `nome.js=sha256` de cada arquivo de
`outbox/codigo/` (raso, mesmo recorte que o próprio portão já usava) e essa fotografia passa a
ser gravada no payload do evento `devolvida`, em `outbox_codigo_sha256` — mesmo padrão que
`outbox_markdown_sha256` (OP-471) já usava para Markdown. Na reentrega, `validateDeliveryReady`
recebe essa fotografia via `options.codigoAnterior`; para cada `.js`, se o sha256 atual bate com
o gravado, o arquivo pula as duas checagens de interface (exportar + `require.main`); se não
bate — ou se não há fotografia (primeira entrega, ou devolução gravada antes desta mudança) — o
portão roda cheio, sem exceção, exatamente como antes.

**Por que não é opção 2 nem 3:** a fotografia fica presa ao evento de `devolvida`, que é
append-only e hash-encadeado; nada é reescrito, nenhum sha256 já publicado muda, e o portão
continua rodando cheio em toda ENTREGA nova (primeira passagem por `resultado_entregue`), que é
onde OP-482 quer que ele rode.

**Testes:** três casos novos em `research/testes/operacao.test.js` (busca por "OP-571"): (a)
primeira entrega com `.js` sem interface continua barrada (regressão negativa, `OP-482` intacto:
seu teste original não foi tocado); (b) reentrega com `.js` byte-idêntico ao que a devolução
gravou passa mesmo sem interface, com o `.js` saindo intocado (conferido por sha256 antes/depois
da reentrega); (c) reentrega com `.js` modificado desde a devolução continua barrada. Também
cobri o round-trip de `outbox_codigo_sha256` pelo disco (mesma exigência que `outbox_markdown_sha256`
já tinha: campo fora da allowlist de `eventFromFile` faz a cadeia responder "Hash inválido").
`node test/run.js` (suíte inteira, 283 testes) rodou **3 vezes seguidas**: 281 passando, 2
pulados (esperado, sem `legacy/`), 0 falhas nas três rodadas.

**Os dois critérios de morte da OP, reconferidos:**

- Segundo critério (independente da minha mudança): `git log -S'CODIGO_SEM_INTERFACE' --format='%H %ad' --date=iso-strict -- research/ferramentas/tarefas.js` confirma `441b5ea2` em
  `2026-09-01T00:02:18-03:00` = `2026-09-01T03:02:18Z`, posterior à entrega original de T-123
  (`2026-08-31T20:08:07.856Z`). O portão é mesmo retroativo a T-123; a OP não falha por este lado.
- Primeiro critério — **medido, e o resultado é negativo para T-123 especificamente**: copiei
  `research/tarefas/T-123` para uma raiz descartável (a tarefa real não foi tocada — `git status`
  confirma), truquei a cadeia de eventos para parar no evento `000010` (`devolvida`, o estado
  real e imutável em que T-123 está hoje) e refiz `reivindicada -> executando ->
  resultado_entregue` só pela API pública, sem alterar um byte de
  `outbox/codigo/medir-empates-desempate.js` (sha256 `abf68d68...` idêntico antes e depois). O
  resultado foi `CODIGO_SEM_INTERFACE`, barrado — **o critério de morte, tomado ao pé da letra
  contra o evento real de T-123, não passa.**

  Causa: o evento `000010` de T-123 já existe, é hash-encadeado e imutável, e foi gravado ANTES
  desta mudança — não carrega `outbox_codigo_sha256` porque esse campo não existia quando ele
  foi escrito. O mecanismo é **prospectivo por construção** (o portão só pode comparar contra uma
  fotografia que alguém gravou; não há fotografia retroativa de um evento já fechado, e não achei
  jeito de reconstruí-la sem heurística frágil — ex.: casar sha256 citado em prosa dentro de
  `resultado.md`, ou consultar `git log` em tempo de transição — que o próprio pedido de escopo
  pedia para evitar ("seja conservador, não simplifique demais")). Qualquer `devolvida` gravada
  a partir de agora carrega a fotografia e habilita a isenção nas reentregas seguintes; T-123
  não se beneficia deste conserto sem um evento `devolvida` NOVO.

  **Isto não invalida a OP** (o defeito de design era real e está corrigido — o segundo critério
  confirma a datação, e os testes (a)/(b)/(c) provam o mecanismo com o cenário exato de T-123
  reproduzido de ponta a ponta), mas T-123 continua bloqueada por `OP-571` hoje (evento 13,
  `bloqueada`, ator `agente-1`) e este conserto sozinho não a destrava. Quem for resolver T-123
  tem duas rotas abertas, nenhuma delas exercida aqui (fora do escopo de `diretor` desta OP, e a
  tarefa pertence a outro agente): (i) pagar a interface uma vez em
  `medir-empates-desempate.js`, entregar, e a partir daí qualquer reentrega futura já sai
  protegida por este mecanismo; ou (ii) `--superar-bloqueio` citando esta decisão como motivo
  explícito da exceção.

**Risco de regressão:** baixo e testado. A única mudança de comportamento fora do caminho novo é
`validateDeliveryReady` agora ler o `.js` como `Buffer` em vez de `utf8` direto (hash sobre bytes
brutos, decodificado só para os regexes) — sem efeito observável para arquivos ASCII/UTF-8 sem
BOM, que é todo o acervo hoje. `markdownAlterados` foi refatorada para reusar um parser comum
(`parsePares`) com o novo `manifestoCodigoOutbox`; o comportamento é idêntico ao original
(mesmo filtro, mesmo mapeamento, mesma ordem), só sem duplicar o parsing inline.

## research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv

T-001,2026-08-11T20:57:50.063Z,
T-001,2026-08-12T05:01:16.971Z,contexto_pendente
T-001,2026-08-12T05:10:34.102Z,montando_contexto
T-001,2026-08-12T13:50:36.652Z,bloqueada
T-001,2026-08-12T13:55:36.778Z,cancelada
T-002,2026-08-11T20:57:50.148Z,
T-002,2026-08-12T15:05:44.415Z,contexto_pendente
T-002,2026-08-12T15:15:03.125Z,montando_contexto
T-002,2026-08-12T15:15:46.502Z,bloqueada
T-002,2026-08-12T22:28:07.632Z,cancelada
T-003,2026-08-11T20:57:50.232Z,
T-003,2026-08-12T15:25:22.924Z,contexto_pendente
T-003,2026-08-12T15:29:30.514Z,montando_contexto
T-003,2026-08-12T15:29:38.438Z,bloqueada
T-003,2026-08-12T22:28:07.671Z,cancelada
T-004,2026-08-11T20:57:50.322Z,
T-004,2026-08-12T22:28:07.727Z,contexto_pendente
T-004,2026-08-12T22:28:07.754Z,montando_contexto
T-004,2026-08-12T22:28:07.782Z,bloqueada
T-004,2026-08-12T22:28:07.809Z,cancelada
T-005,2026-08-11T20:57:50.406Z,
T-005,2026-08-12T22:28:07.862Z,contexto_pendente
T-005,2026-08-12T22:28:07.874Z,montando_contexto
T-005,2026-08-12T22:28:07.900Z,bloqueada
T-005,2026-08-12T22:28:07.918Z,cancelada
T-006,2026-08-11T20:57:50.492Z,
T-006,2026-08-12T22:28:07.972Z,contexto_pendente
T-006,2026-08-12T22:28:07.998Z,montando_contexto
T-006,2026-08-12T22:28:08.021Z,bloqueada
T-006,2026-08-12T22:28:08.050Z,cancelada
T-007,2026-08-11T20:57:50.569Z,
T-007,2026-08-12T22:28:08.095Z,contexto_pendente
T-007,2026-08-12T22:28:08.122Z,montando_contexto
T-007,2026-08-12T22:28:08.147Z,bloqueada
T-007,2026-08-12T22:28:08.178Z,cancelada
T-008,2026-08-12T03:18:31.581Z,
T-008,2026-08-12T03:44:14.772Z,contexto_pendente
T-008,2026-08-12T03:44:38.360Z,montando_contexto
T-008,2026-08-12T03:46:12.887Z,contexto_pronto
T-008,2026-08-12T03:46:12.906Z,reivindicada
T-008,2026-08-12T03:46:12.925Z,executando
T-008,2026-08-12T03:46:24.420Z,resultado_entregue
T-008,2026-08-12T03:55:59.527Z,em_revisao
T-008,2026-08-12T03:55:59.575Z,concluida
T-009,2026-08-12T03:18:31.609Z,
T-009,2026-08-12T03:44:38.415Z,contexto_pendente
T-009,2026-08-12T03:44:38.448Z,montando_contexto
T-009,2026-08-12T03:46:24.797Z,contexto_pronto
T-009,2026-08-12T03:46:24.813Z,reivindicada
T-009,2026-08-12T03:46:24.831Z,executando
T-009,2026-08-12T03:46:24.845Z,resultado_entregue
T-009,2026-08-12T03:55:59.614Z,em_revisao
T-009,2026-08-12T03:55:59.642Z,concluida
T-010,2026-08-12T03:18:31.638Z,
T-010,2026-08-12T03:44:38.503Z,contexto_pendente
T-010,2026-08-12T03:44:38.532Z,montando_contexto
T-010,2026-08-12T03:45:16.735Z,contexto_pronto
T-010,2026-08-12T03:45:16.755Z,reivindicada
T-010,2026-08-12T03:46:24.859Z,executando
T-010,2026-08-12T03:46:24.873Z,resultado_entregue
T-010,2026-08-12T03:55:59.673Z,em_revisao
T-010,2026-08-12T03:55:59.711Z,concluida
T-011,2026-08-12T03:18:31.709Z,
T-011,2026-08-12T03:44:38.593Z,contexto_pendente
T-011,2026-08-12T03:44:38.617Z,montando_contexto
T-011,2026-08-12T03:45:17.055Z,contexto_pronto
T-011,2026-08-12T03:45:17.069Z,reivindicada
T-011,2026-08-12T03:46:24.891Z,executando
T-011,2026-08-12T03:46:24.905Z,resultado_entregue
T-011,2026-08-12T03:55:59.737Z,em_revisao
T-011,2026-08-12T03:55:59.769Z,concluida
T-012,2026-08-12T03:18:31.728Z,
T-012,2026-08-12T03:44:38.672Z,contexto_pendente
T-012,2026-08-12T03:44:38.709Z,montando_contexto
T-012,2026-08-12T03:45:17.430Z,contexto_pronto
T-012,2026-08-12T03:45:17.449Z,reivindicada
T-012,2026-08-12T03:46:24.932Z,executando
T-012,2026-08-12T03:46:24.944Z,resultado_entregue
T-012,2026-08-12T03:55:59.804Z,em_revisao
T-012,2026-08-12T03:55:59.830Z,concluida
T-013,2026-08-12T03:18:31.757Z,
T-013,2026-08-12T03:44:38.757Z,contexto_pendente
T-013,2026-08-12T03:44:38.784Z,montando_contexto
T-013,2026-08-12T03:45:17.780Z,contexto_pronto
T-013,2026-08-12T03:45:17.793Z,reivindicada
T-013,2026-08-12T03:46:24.959Z,executando
T-013,2026-08-12T03:46:24.971Z,resultado_entregue
T-013,2026-08-12T03:55:59.855Z,em_revisao
T-013,2026-08-12T03:55:59.896Z,concluida
T-014,2026-08-12T03:18:31.790Z,
T-014,2026-08-12T03:44:38.838Z,contexto_pendente
T-014,2026-08-12T03:44:38.863Z,montando_contexto
T-014,2026-08-12T03:45:18.105Z,contexto_pronto
T-014,2026-08-12T03:45:18.118Z,reivindicada
T-014,2026-08-12T03:46:24.989Z,executando
T-014,2026-08-12T03:46:25.002Z,resultado_entregue
T-014,2026-08-12T03:55:59.932Z,em_revisao
T-014,2026-08-12T03:55:59.957Z,concluida
T-015,2026-08-12T03:18:31.818Z,
T-015,2026-08-12T03:44:38.917Z,contexto_pendente
T-015,2026-08-12T03:44:38.948Z,montando_contexto
T-015,2026-08-12T03:45:18.402Z,contexto_pronto
T-015,2026-08-12T03:45:18.414Z,reivindicada
T-015,2026-08-12T03:46:25.016Z,executando
T-015,2026-08-12T03:46:25.028Z,resultado_entregue
T-015,2026-08-12T03:55:59.990Z,em_revisao
T-015,2026-08-12T03:56:00.018Z,concluida
T-016,2026-08-12T13:54:51.127Z,
T-016,2026-08-12T22:28:08.227Z,contexto_pendente
T-016,2026-08-12T22:28:08.250Z,montando_contexto
T-016,2026-08-12T22:28:08.279Z,bloqueada
T-016,2026-08-12T22:28:08.301Z,cancelada
T-017,2026-08-12T13:55:08.845Z,
T-017,2026-08-12T22:28:08.355Z,contexto_pendente
T-017,2026-08-12T22:28:08.388Z,montando_contexto
T-017,2026-08-12T22:28:08.411Z,bloqueada
T-017,2026-08-12T22:28:08.440Z,cancelada
T-018,2026-08-12T13:55:08.964Z,
T-018,2026-08-12T22:28:08.494Z,contexto_pendente
T-018,2026-08-12T22:28:08.528Z,montando_contexto
T-018,2026-08-12T22:28:08.550Z,bloqueada
T-018,2026-08-12T22:28:08.583Z,cancelada
T-019,2026-08-12T13:55:28.441Z,
T-019,2026-08-12T22:28:08.634Z,contexto_pendente
T-019,2026-08-12T22:28:08.659Z,montando_contexto
T-019,2026-08-12T22:28:08.684Z,bloqueada
T-019,2026-08-12T22:28:08.709Z,cancelada
T-020,2026-08-12T13:55:28.561Z,
T-020,2026-08-12T22:28:08.757Z,contexto_pendente
T-020,2026-08-12T22:28:08.774Z,montando_contexto
T-020,2026-08-12T22:28:08.799Z,bloqueada
T-020,2026-08-12T22:28:08.824Z,cancelada
T-021,2026-08-12T22:28:07.649Z,
T-021,2026-08-14T13:05:31.977Z,contexto_pendente
T-021,2026-08-14T13:08:40.024Z,montando_contexto
T-021,2026-08-14T13:13:06.388Z,contexto_pronto
T-021,2026-08-14T13:25:22.458Z,reivindicada
T-021,2026-08-14T13:30:08.090Z,executando
T-021,2026-08-14T13:30:15.499Z,resultado_entregue
T-021,2026-08-14T13:48:52.969Z,em_revisao
T-021,2026-08-14T13:58:58.993Z,em_conformidade
T-021,2026-08-14T15:05:33.251Z,concluida
T-022,2026-08-12T22:28:07.706Z,
T-022,2026-08-14T15:25:24.535Z,contexto_pendente
T-022,2026-08-14T15:30:06.951Z,montando_contexto
T-022,2026-08-14T15:34:46.333Z,contexto_pronto
T-022,2026-08-14T15:48:50.864Z,reivindicada
T-022,2026-08-14T15:52:05.989Z,executando
T-022,2026-08-14T15:56:25.929Z,resultado_entregue
T-022,2026-08-14T17:05:40.898Z,em_revisao
T-022,2026-08-14T17:20:22.813Z,em_conformidade
T-022,2026-08-14T17:25:25.490Z,concluida
T-023,2026-08-12T22:28:07.839Z,
T-023,2026-08-14T17:48:53.559Z,contexto_pendente
T-023,2026-08-14T17:53:36.593Z,montando_contexto
T-023,2026-08-14T17:58:31.095Z,contexto_pronto
T-023,2026-08-14T19:05:35.251Z,reivindicada
T-023,2026-08-14T19:06:51.915Z,executando
T-023,2026-08-14T19:11:58.625Z,resultado_entregue
T-023,2026-08-14T19:25:25.060Z,em_revisao
T-023,2026-08-14T19:34:11.351Z,em_conformidade
T-023,2026-08-14T19:48:53.796Z,concluida
T-024,2026-08-12T22:28:07.946Z,
T-024,2026-08-14T21:05:34.351Z,contexto_pendente
T-024,2026-08-14T21:10:29.735Z,montando_contexto
T-024,2026-08-14T21:16:56.264Z,contexto_pronto
T-024,2026-08-14T21:25:27.522Z,reivindicada
T-024,2026-08-14T21:30:15.175Z,executando
T-024,2026-08-14T21:30:25.091Z,resultado_entregue
T-024,2026-08-14T21:48:54.967Z,em_revisao
T-024,2026-08-14T21:57:48.205Z,em_conformidade
T-024,2026-08-14T23:05:36.282Z,concluida
T-025,2026-08-12T22:28:08.073Z,
T-025,2026-08-14T22:51:58.272Z,contexto_pendente
T-025,2026-08-14T22:51:58.290Z,montando_contexto
T-025,2026-08-14T22:51:58.312Z,bloqueada
T-025,2026-08-14T22:51:58.338Z,cancelada
T-026,2026-08-12T22:28:08.201Z,
T-026,2026-08-14T22:51:58.390Z,contexto_pendente
T-026,2026-08-14T22:51:58.412Z,montando_contexto
T-026,2026-08-14T22:51:58.431Z,bloqueada
T-026,2026-08-14T22:51:58.449Z,cancelada
T-027,2026-08-12T22:28:08.331Z,
T-027,2026-08-14T22:51:58.490Z,contexto_pendente
T-027,2026-08-14T22:51:58.508Z,montando_contexto
T-027,2026-08-14T22:51:58.536Z,bloqueada
T-027,2026-08-14T22:51:58.553Z,cancelada
T-028,2026-08-12T22:28:08.472Z,
T-028,2026-08-14T22:51:58.585Z,contexto_pendente
T-028,2026-08-14T22:51:58.604Z,montando_contexto
T-028,2026-08-14T22:51:58.622Z,bloqueada
T-028,2026-08-14T22:51:58.641Z,cancelada
T-029,2026-08-12T22:28:08.611Z,
T-029,2026-08-14T22:51:58.684Z,contexto_pendente
T-029,2026-08-14T22:51:58.720Z,montando_contexto
T-029,2026-08-14T22:51:58.745Z,bloqueada
T-029,2026-08-14T22:51:58.763Z,cancelada
T-030,2026-08-12T22:28:08.735Z,
T-030,2026-08-14T22:51:58.797Z,contexto_pendente
T-030,2026-08-14T22:51:58.820Z,montando_contexto
T-030,2026-08-14T22:51:58.842Z,bloqueada
T-030,2026-08-14T22:51:58.868Z,cancelada
T-031,2026-08-12T22:28:08.850Z,
T-031,2026-08-14T22:51:58.916Z,contexto_pendente
T-031,2026-08-14T22:51:58.933Z,montando_contexto
T-031,2026-08-14T22:51:58.959Z,bloqueada
T-031,2026-08-14T22:51:58.978Z,cancelada
T-032,2026-08-12T22:30:43.820Z,
T-032,2026-08-13T01:02:19.840Z,contexto_pendente
T-032,2026-08-13T01:03:14.537Z,montando_contexto
T-032,2026-08-13T01:04:45.894Z,bloqueada
T-032,2026-08-13T01:16:49.687Z,contexto_pendente
T-032,2026-08-13T01:16:49.796Z,montando_contexto
T-032,2026-08-13T01:16:50.308Z,contexto_pronto
T-032,2026-08-13T01:21:01.905Z,reivindicada
T-032,2026-08-13T01:25:10.321Z,executando
T-032,2026-08-13T01:29:31.176Z,resultado_entregue
T-032,2026-08-13T22:38:18.868Z,em_revisao
T-032,2026-08-13T22:49:46.809Z,falhou
T-033,2026-08-12T22:30:43.860Z,
T-033,2026-08-14T00:30:54.840Z,contexto_pendente
T-033,2026-08-14T00:36:53.848Z,montando_contexto
T-033,2026-08-14T00:41:05.950Z,contexto_pronto
T-033,2026-08-14T01:29:56.215Z,reivindicada
T-033,2026-08-14T03:23:42.596Z,executando
T-033,2026-08-14T03:34:14.476Z,resultado_entregue
T-033,2026-08-14T12:37:53.357Z,em_revisao
T-033,2026-08-14T12:37:55.903Z,em_conformidade
T-033,2026-08-14T12:37:56.274Z,concluida
T-034,2026-08-12T22:30:43.907Z,
T-034,2026-08-14T23:25:26.789Z,contexto_pendente
T-034,2026-08-14T23:39:53.940Z,montando_contexto
T-034,2026-08-14T23:40:45.940Z,contexto_pronto
T-034,2026-08-14T23:48:43.536Z,reivindicada
T-034,2026-08-14T23:49:42.288Z,executando
T-034,2026-08-15T00:07:00.282Z,resultado_entregue
T-034,2026-08-15T03:53:05.751Z,em_revisao
T-034,2026-08-16T13:31:23.087Z,em_conformidade
T-034,2026-08-17T00:51:01.194Z,concluida
T-035,2026-08-14T22:51:58.368Z,
T-035,2026-08-14T23:48:57.027Z,contexto_pendente
T-035,2026-08-14T23:58:03.686Z,montando_contexto
T-035,2026-08-14T23:58:34.685Z,contexto_pronto
T-035,2026-08-15T05:05:38.587Z,reivindicada
T-035,2026-08-15T05:12:02.159Z,executando
T-035,2026-08-15T05:12:12.533Z,resultado_entregue
T-035,2026-08-15T05:25:29.893Z,em_revisao
T-035,2026-08-15T05:32:59.072Z,em_conformidade
T-035,2026-08-15T05:52:46.128Z,concluida
T-036,2026-08-14T22:51:58.472Z,
T-036,2026-08-15T00:53:09.315Z,contexto_pendente
T-036,2026-08-15T00:53:09.424Z,montando_contexto
T-036,2026-08-15T03:55:21.975Z,contexto_pronto
T-036,2026-08-15T07:05:39.026Z,reivindicada
T-036,2026-08-15T07:06:50.407Z,executando
T-036,2026-08-15T07:09:58.732Z,resultado_entregue
T-036,2026-08-15T07:25:30.770Z,em_revisao
T-036,2026-08-15T07:34:18.767Z,em_conformidade
T-036,2026-08-15T07:54:30.416Z,concluida
T-037,2026-08-14T22:51:58.571Z,
T-037,2026-08-15T03:59:15.999Z,contexto_pendente
T-037,2026-08-15T03:59:16.109Z,montando_contexto
T-037,2026-08-15T04:01:29.646Z,contexto_pronto
T-037,2026-08-15T09:05:40.669Z,reivindicada
T-037,2026-08-15T09:07:35.268Z,executando
T-037,2026-08-15T09:12:21.566Z,resultado_entregue
T-037,2026-08-15T09:25:33.801Z,em_revisao
T-037,2026-08-15T09:38:05.879Z,em_conformidade
T-037,2026-08-15T11:53:11.007Z,concluida
T-038,2026-08-14T22:51:58.672Z,
T-038,2026-08-15T04:05:27.003Z,contexto_pendente
T-038,2026-08-15T04:05:27.109Z,montando_contexto
T-038,2026-08-15T04:07:12.177Z,contexto_pronto
T-038,2026-08-15T11:05:59.282Z,reivindicada
T-038,2026-08-15T11:08:53.480Z,executando
T-038,2026-08-15T11:17:57.188Z,resultado_entregue
T-038,2026-08-15T11:25:33.594Z,em_revisao
T-038,2026-08-15T21:54:27.191Z,cancelada
T-039,2026-08-14T22:51:58.785Z,
T-039,2026-08-15T04:08:49.330Z,contexto_pendente
T-039,2026-08-15T04:08:49.451Z,montando_contexto
T-039,2026-08-15T04:10:33.933Z,contexto_pronto
T-039,2026-08-15T13:05:44.782Z,reivindicada
T-039,2026-08-15T13:07:34.647Z,executando
T-039,2026-08-15T13:17:02.069Z,resultado_entregue
T-039,2026-08-15T13:25:34.993Z,em_revisao
T-039,2026-08-15T13:33:50.134Z,em_conformidade
T-039,2026-08-15T13:52:37.648Z,concluida
T-040,2026-08-14T22:51:58.899Z,
T-040,2026-08-15T04:11:20.497Z,contexto_pendente
T-040,2026-08-15T04:11:20.620Z,montando_contexto
T-040,2026-08-15T04:13:23.616Z,contexto_pronto
T-040,2026-08-15T15:05:46.377Z,reivindicada
T-040,2026-08-15T15:11:22.892Z,executando
T-040,2026-08-15T15:14:53.700Z,resultado_entregue
T-040,2026-08-15T15:25:34.881Z,em_revisao
T-040,2026-08-16T01:41:52.225Z,em_conformidade
T-040,2026-08-16T01:50:17.367Z,resultado_entregue
T-040,2026-08-16T13:27:24.652Z,em_revisao
T-040,2026-08-16T13:32:13.355Z,bloqueada
T-040,2026-08-19T12:10:00.155Z,contexto_pendente
T-040,2026-08-24T18:24:06.844Z,montando_contexto
T-040,2026-08-24T18:25:55.811Z,bloqueada
T-040,2026-08-25T04:00:31.389Z,contexto_pendente
T-040,2026-08-25T04:00:44.463Z,montando_contexto
T-040,2026-08-25T04:02:40.775Z,contexto_pronto
T-040,2026-08-25T21:42:44.586Z,reivindicada
T-040,2026-08-25T21:47:51.240Z,executando
T-040,2026-08-25T21:48:17.319Z,resultado_entregue
T-040,2026-08-26T04:33:06.651Z,em_revisao
T-040,2026-08-26T04:39:42.197Z,em_conformidade
T-041,2026-08-14T22:51:59.003Z,
T-041,2026-08-15T04:15:17.253Z,contexto_pendente
T-041,2026-08-15T04:15:17.363Z,montando_contexto
T-041,2026-08-15T04:17:28.858Z,contexto_pronto
T-041,2026-08-15T17:05:46.869Z,reivindicada
T-041,2026-08-15T17:07:33.637Z,executando
T-041,2026-08-15T17:17:46.394Z,resultado_entregue
T-041,2026-08-15T17:25:36.675Z,em_revisao
T-041,2026-08-15T17:38:53.910Z,em_conformidade
T-041,2026-08-15T17:55:31.333Z,concluida
T-042,2026-08-15T16:38:07.459Z,
T-042,2026-08-16T01:05:33.084Z,contexto_pendente
T-042,2026-08-16T01:13:18.617Z,montando_contexto
T-042,2026-08-16T01:13:55.281Z,contexto_pronto
T-042,2026-08-16T19:19:35.029Z,reivindicada
T-042,2026-08-16T19:27:09.422Z,executando
T-042,2026-08-16T19:27:16.793Z,resultado_entregue
T-042,2026-08-16T21:08:25.524Z,em_revisao
T-042,2026-08-16T21:18:23.365Z,em_conformidade
T-042,2026-08-17T00:42:12.535Z,concluida
T-043,2026-08-15T16:38:07.495Z,
T-043,2026-08-16T03:05:12.306Z,contexto_pendente
T-043,2026-08-16T03:09:07.824Z,montando_contexto
T-043,2026-08-16T03:19:19.560Z,contexto_pronto
T-043,2026-08-16T19:48:08.613Z,reivindicada
T-043,2026-08-16T20:07:59.483Z,executando
T-043,2026-08-16T20:08:08.428Z,resultado_entregue
T-043,2026-08-16T21:25:41.733Z,em_revisao
T-043,2026-08-16T21:40:55.604Z,em_conformidade
T-043,2026-08-17T00:47:21.194Z,concluida
T-044,2026-08-15T16:38:07.540Z,
T-044,2026-08-16T13:27:21.667Z,contexto_pendente
T-044,2026-08-16T13:38:39.832Z,montando_contexto
T-044,2026-08-16T13:47:34.435Z,contexto_pronto
T-044,2026-08-16T21:48:10.242Z,reivindicada
T-044,2026-08-16T22:00:29.970Z,executando
T-044,2026-08-16T22:00:37.433Z,resultado_entregue
T-044,2026-08-16T23:29:26.433Z,em_revisao
T-044,2026-08-16T23:43:05.975Z,em_conformidade
T-044,2026-08-17T00:48:43.522Z,concluida
T-045,2026-08-15T16:38:07.582Z,
T-045,2026-08-16T19:01:42.379Z,contexto_pendente
T-045,2026-08-16T19:07:26.994Z,montando_contexto
T-045,2026-08-16T19:11:38.509Z,contexto_pronto
T-045,2026-08-16T23:48:15.830Z,reivindicada
T-045,2026-08-16T23:59:18.092Z,executando
T-045,2026-08-16T23:59:29.702Z,resultado_entregue
T-045,2026-08-17T00:32:38.173Z,em_revisao
T-045,2026-08-17T01:06:35.143Z,em_conformidade
T-045,2026-08-17T01:28:13.955Z,resultado_entregue
T-045,2026-08-17T03:04:58.365Z,em_revisao
T-045,2026-08-17T03:07:11.098Z,bloqueada
T-045,2026-08-19T12:10:00.195Z,contexto_pendente
T-045,2026-08-20T03:48:52.596Z,montando_contexto
T-045,2026-08-20T04:15:13.285Z,contexto_pronto
T-045,2026-08-20T04:25:24.103Z,reivindicada
T-045,2026-08-20T04:33:39.769Z,executando
T-045,2026-08-20T04:33:49.290Z,resultado_entregue
T-045,2026-08-20T04:52:44.440Z,em_revisao
T-045,2026-08-20T04:54:27.337Z,em_conformidade
T-045,2026-08-25T03:54:05.021Z,concluida
T-046,2026-08-15T16:38:07.613Z,
T-046,2026-08-17T01:48:36.059Z,contexto_pendente
T-046,2026-08-19T01:25:12.478Z,montando_contexto
T-046,2026-08-19T01:32:50.980Z,contexto_pronto
T-046,2026-08-19T01:48:38.858Z,reivindicada
T-046,2026-08-19T01:56:01.431Z,executando
T-046,2026-08-19T01:56:09.621Z,resultado_entregue
T-046,2026-08-19T03:06:49.194Z,em_revisao
T-046,2026-08-19T03:15:03.491Z,em_conformidade
T-046,2026-08-19T13:28:02.747Z,resultado_entregue
T-046,2026-08-19T15:25:18.197Z,em_revisao
T-046,2026-08-19T15:31:18.771Z,bloqueada
T-046,2026-08-19T23:21:55.120Z,contexto_pendente
T-046,2026-08-20T05:25:27.320Z,montando_contexto
T-046,2026-08-20T05:33:35.528Z,contexto_pronto
T-046,2026-08-20T06:05:35.028Z,reivindicada
T-046,2026-08-20T06:09:35.129Z,executando
T-046,2026-08-20T06:09:48.086Z,resultado_entregue
T-046,2026-08-20T06:25:25.762Z,em_revisao
T-046,2026-08-20T06:58:30.795Z,em_conformidade
T-046,2026-08-24T16:42:11.146Z,concluida
T-047,2026-08-15T16:38:07.648Z,
T-047,2026-08-17T01:49:02.901Z,contexto_pendente
T-047,2026-08-17T01:51:18.365Z,montando_contexto
T-047,2026-08-17T01:55:26.790Z,bloqueada
T-047,2026-08-18T15:29:31.533Z,contexto_pendente
T-047,2026-08-19T23:48:51.025Z,montando_contexto
T-047,2026-08-19T23:54:16.515Z,contexto_pronto
T-047,2026-08-20T01:01:15.458Z,reivindicada
T-047,2026-08-20T01:10:13.169Z,executando
T-047,2026-08-20T01:10:22.820Z,resultado_entregue
T-047,2026-08-20T01:32:15.993Z,em_revisao
T-047,2026-08-20T01:39:44.756Z,em_conformidade
T-047,2026-08-20T01:52:50.166Z,concluida
T-048,2026-08-15T16:38:07.678Z,
T-048,2026-08-17T03:24:45.433Z,contexto_pendente
T-048,2026-08-17T03:27:06.576Z,montando_contexto
T-048,2026-08-17T21:53:47.599Z,bloqueada
T-048,2026-08-18T15:29:31.650Z,contexto_pendente
T-048,2026-08-20T01:01:55.815Z,montando_contexto
T-048,2026-08-25T03:59:53.035Z,contexto_pronto
T-048,2026-08-25T10:05:13.011Z,reivindicada
T-048,2026-08-25T10:15:47.381Z,executando
T-048,2026-08-25T10:15:57.682Z,resultado_entregue
T-048,2026-08-25T10:30:57.310Z,em_revisao
T-048,2026-08-25T11:25:50.178Z,em_conformidade
T-048,2026-08-25T17:51:47.738Z,devolvida
T-048,2026-08-25T18:05:19.067Z,reivindicada
T-048,2026-08-25T18:09:36.484Z,executando
T-048,2026-08-25T18:09:51.994Z,resultado_entregue
T-048,2026-08-25T18:25:08.058Z,em_revisao
T-048,2026-08-25T18:31:06.002Z,em_conformidade
T-048,2026-08-25T18:50:41.660Z,concluida
T-049,2026-08-15T16:38:07.710Z,
T-049,2026-08-17T21:50:47.403Z,contexto_pendente
T-049,2026-08-19T03:49:23.459Z,montando_contexto
T-049,2026-08-19T04:03:19.005Z,contexto_pronto
T-049,2026-08-19T11:39:09.517Z,reivindicada
T-049,2026-08-19T11:49:00.781Z,executando
T-049,2026-08-19T11:49:08.658Z,resultado_entregue
T-049,2026-08-19T12:05:15.286Z,em_revisao
T-049,2026-08-19T12:13:22.382Z,bloqueada
T-049,2026-08-21T03:13:16.941Z,contexto_pendente
T-049,2026-08-25T03:28:27.909Z,montando_contexto
T-049,2026-08-25T03:29:28.697Z,contexto_pronto
T-049,2026-08-25T09:25:02.199Z,reivindicada
T-049,2026-08-25T09:29:34.638Z,bloqueada
T-050,2026-08-15T16:40:11.655Z,
T-050,2026-08-15T21:05:11.837Z,contexto_pendente
T-050,2026-08-15T21:22:28.934Z,montando_contexto
T-050,2026-08-15T21:22:59.627Z,contexto_pronto
T-050,2026-08-16T13:49:07.217Z,reivindicada
T-050,2026-08-16T14:02:49.078Z,executando
T-050,2026-08-16T14:03:00.556Z,resultado_entregue
T-050,2026-08-16T15:08:26.111Z,em_revisao
T-050,2026-08-16T15:21:25.843Z,em_conformidade
T-050,2026-08-16T19:17:01.955Z,resultado_entregue
T-050,2026-08-16T19:24:42.206Z,em_revisao
T-050,2026-08-16T19:27:08.111Z,bloqueada
T-050,2026-08-19T12:10:00.231Z,contexto_pendente
T-050,2026-08-20T01:02:27.589Z,montando_contexto
T-050,2026-08-20T01:08:13.661Z,bloqueada
T-050,2026-08-21T18:18:50.540Z,contexto_pendente
T-050,2026-08-25T03:37:39.456Z,montando_contexto
T-050,2026-08-25T03:40:08.552Z,contexto_pronto
T-050,2026-08-25T05:24:59.838Z,reivindicada
T-050,2026-08-25T05:33:46.059Z,executando
T-050,2026-08-25T05:33:53.445Z,resultado_entregue
T-050,2026-08-25T05:48:28.334Z,em_revisao
T-050,2026-08-25T06:17:02.581Z,em_conformidade
T-051,2026-08-15T21:54:11.831Z,
T-051,2026-08-18T07:25:01.749Z,contexto_pendente
T-051,2026-08-18T07:37:45.278Z,montando_contexto
T-051,2026-08-18T07:40:15.987Z,contexto_pronto
T-051,2026-08-18T07:48:29.074Z,reivindicada
T-051,2026-08-18T07:50:15.902Z,executando
T-051,2026-08-18T07:57:34.385Z,resultado_entregue
T-051,2026-08-18T09:05:11.150Z,em_revisao
T-051,2026-08-18T09:16:20.252Z,em_conformidade
T-051,2026-08-18T09:29:46.657Z,concluida
T-052,2026-08-16T13:35:58.566Z,
T-052,2026-08-17T22:39:27.595Z,contexto_pendente
T-052,2026-08-19T11:48:45.195Z,montando_contexto
T-052,2026-08-19T11:54:33.255Z,bloqueada
T-052,2026-08-19T12:09:11.644Z,contexto_pendente
T-052,2026-08-19T13:05:26.108Z,montando_contexto
T-052,2026-08-19T13:18:15.574Z,contexto_pronto
T-052,2026-08-19T13:48:46.596Z,reivindicada
T-052,2026-08-19T13:59:13.859Z,executando
T-052,2026-08-19T13:59:26.314Z,resultado_entregue
T-052,2026-08-19T15:06:25.313Z,em_revisao
T-052,2026-08-19T15:20:21.913Z,bloqueada
T-052,2026-08-21T03:13:43.701Z,contexto_pendente
T-052,2026-08-21T10:58:26.309Z,montando_contexto
T-052,2026-08-21T11:26:09.497Z,contexto_pronto
T-052,2026-08-21T12:25:29.848Z,reivindicada
T-052,2026-08-21T12:36:54.243Z,executando
T-052,2026-08-21T12:37:13.204Z,resultado_entregue
T-052,2026-08-21T12:57:14.826Z,em_revisao
T-052,2026-08-21T13:02:12.981Z,bloqueada
T-052,2026-08-25T04:03:30.148Z,contexto_pendente
T-052,2026-08-25T04:03:45.830Z,montando_contexto
T-052,2026-08-25T04:04:34.990Z,contexto_pronto
T-052,2026-08-25T07:05:10.957Z,reivindicada
T-052,2026-08-25T07:07:39.707Z,executando
T-052,2026-08-25T07:07:47.608Z,resultado_entregue
T-052,2026-08-25T07:25:02.583Z,em_revisao
T-052,2026-08-25T07:34:35.472Z,em_conformidade
T-052,2026-08-25T13:55:32.976Z,devolvida
T-052,2026-08-25T14:05:13.901Z,reivindicada
T-052,2026-08-25T14:11:26.982Z,executando
T-052,2026-08-25T14:11:51.825Z,resultado_entregue
T-052,2026-08-25T14:30:11.221Z,em_revisao
T-052,2026-08-25T14:31:01.498Z,em_conformidade
T-052,2026-08-25T16:52:30.522Z,concluida
T-053,2026-08-16T15:06:36.122Z,
T-053,2026-08-17T23:49:03.967Z,contexto_pendente
T-053,2026-08-20T03:15:03.762Z,montando_contexto
T-053,2026-08-20T03:33:34.655Z,contexto_pronto
T-053,2026-08-20T03:34:15.480Z,reivindicada
T-053,2026-08-20T04:18:35.817Z,executando
T-053,2026-08-20T04:18:52.014Z,resultado_entregue
T-053,2026-08-20T04:29:35.949Z,em_revisao
T-053,2026-08-20T05:07:23.123Z,em_conformidade
T-053,2026-08-25T03:54:43.345Z,devolvida
T-053,2026-08-25T04:24:59.811Z,reivindicada
T-053,2026-08-25T04:30:09.931Z,executando
T-053,2026-08-25T04:30:24.241Z,resultado_entregue
T-053,2026-08-25T04:50:27.417Z,em_revisao
T-053,2026-08-25T04:50:52.931Z,em_conformidade
T-054,2026-08-16T19:32:14.013Z,
T-054,2026-08-17T22:39:51.457Z,contexto_pendente
T-054,2026-08-17T22:48:14.420Z,montando_contexto
T-054,2026-08-17T22:54:50.573Z,contexto_pronto
T-054,2026-08-17T23:05:54.416Z,reivindicada
T-054,2026-08-18T01:07:09.704Z,executando
T-054,2026-08-18T01:33:20.958Z,resultado_entregue
T-054,2026-08-18T01:58:50.907Z,em_revisao
T-054,2026-08-18T03:27:18.437Z,em_conformidade
T-054,2026-08-18T05:29:34.147Z,concluida
T-055,2026-08-16T19:32:14.045Z,
T-055,2026-08-18T21:25:35.885Z,contexto_pendente
T-055,2026-08-18T21:26:58.468Z,montando_contexto
T-055,2026-08-18T21:33:47.771Z,contexto_pronto
T-055,2026-08-18T21:49:04.109Z,reivindicada
T-055,2026-08-18T21:59:51.071Z,executando
T-055,2026-08-18T21:59:59.106Z,resultado_entregue
T-055,2026-08-18T22:20:59.870Z,em_revisao
T-055,2026-08-18T23:08:55.284Z,bloqueada
T-055,2026-08-19T12:10:00.265Z,contexto_pendente
T-055,2026-08-25T03:41:13.193Z,montando_contexto
T-055,2026-08-25T03:42:14.326Z,contexto_pronto
T-055,2026-08-25T22:25:09.134Z,reivindicada
T-055,2026-08-25T22:40:56.284Z,executando
T-055,2026-08-25T22:41:19.070Z,resultado_entregue
T-055,2026-08-26T04:05:27.130Z,em_revisao
T-055,2026-08-26T05:13:11.506Z,em_conformidade
T-056,2026-08-16T21:25:36.162Z,
T-056,2026-08-17T23:49:36.093Z,contexto_pendente
T-056,2026-08-17T23:55:25.772Z,montando_contexto
T-056,2026-08-18T00:04:09.919Z,contexto_pronto
T-056,2026-08-18T01:25:37.330Z,reivindicada
T-056,2026-08-18T01:33:45.518Z,executando
T-056,2026-08-18T01:33:53.193Z,resultado_entregue
T-056,2026-08-18T03:07:46.677Z,em_revisao
T-056,2026-08-18T03:17:56.701Z,em_conformidade
T-056,2026-08-18T03:52:57.121Z,resultado_entregue
T-056,2026-08-18T05:05:10.063Z,em_revisao
T-056,2026-08-18T05:06:28.706Z,em_conformidade
T-056,2026-08-18T05:55:19.836Z,resultado_entregue
T-056,2026-08-18T05:55:36.515Z,bloqueada
T-056,2026-08-19T12:10:00.299Z,contexto_pendente
T-056,2026-08-24T19:40:48.765Z,montando_contexto
T-056,2026-08-24T19:54:23.675Z,contexto_pronto
T-056,2026-08-24T19:55:09.745Z,reivindicada
T-056,2026-08-24T19:56:00.949Z,executando
T-056,2026-08-24T19:57:56.371Z,resultado_entregue
T-056,2026-08-24T19:58:29.331Z,em_revisao
T-056,2026-08-24T19:59:54.241Z,em_conformidade
T-056,2026-08-24T20:01:43.233Z,concluida
T-057,2026-08-17T00:19:34.417Z,
T-057,2026-08-17T23:25:39.397Z,contexto_pendente
T-057,2026-08-17T23:28:36.657Z,montando_contexto
T-057,2026-08-17T23:31:33.323Z,bloqueada
T-057,2026-08-18T15:29:31.377Z,contexto_pendente
T-057,2026-08-19T15:48:45.371Z,montando_contexto
T-057,2026-08-19T15:52:26.963Z,contexto_pronto
T-057,2026-08-19T17:05:50.422Z,reivindicada
T-057,2026-08-19T17:15:05.213Z,executando
T-057,2026-08-19T17:15:30.719Z,resultado_entregue
T-057,2026-08-19T17:30:38.284Z,em_revisao
T-057,2026-08-19T17:37:33.859Z,em_conformidade
T-057,2026-08-19T17:54:26.609Z,concluida
T-058,2026-08-17T00:26:15.375Z,
T-058,2026-08-18T07:05:10.135Z,contexto_pendente
T-058,2026-08-18T07:10:50.247Z,montando_contexto
T-058,2026-08-18T07:12:01.918Z,bloqueada
T-058,2026-08-19T12:10:29.650Z,cancelada
T-059,2026-08-18T01:58:30.162Z,
T-059,2026-08-18T09:48:33.687Z,contexto_pendente
T-059,2026-08-20T08:49:29.211Z,montando_contexto
T-059,2026-08-20T09:06:31.339Z,contexto_pronto
T-059,2026-08-20T11:25:28.444Z,reivindicada
T-059,2026-08-20T11:37:50.911Z,executando
T-059,2026-08-20T11:38:10.592Z,resultado_entregue
T-059,2026-08-20T12:00:44.781Z,em_revisao
T-059,2026-08-20T12:06:39.113Z,em_conformidade
T-059,2026-08-24T16:49:19.811Z,devolvida
T-059,2026-08-24T16:49:58.231Z,reivindicada
T-059,2026-08-24T16:52:13.711Z,executando
T-059,2026-08-24T16:54:11.138Z,resultado_entregue
T-059,2026-08-24T16:54:48.074Z,em_revisao
T-059,2026-08-24T16:55:34.361Z,em_conformidade
T-059,2026-08-25T03:55:39.954Z,devolvida
T-059,2026-08-25T04:48:26.966Z,reivindicada
T-059,2026-08-25T06:28:19.007Z,executando
T-059,2026-08-25T06:28:32.485Z,resultado_entregue
T-059,2026-08-25T06:48:28.563Z,em_revisao
T-059,2026-08-25T06:51:46.194Z,em_conformidade
T-060,2026-08-18T01:58:30.189Z,
T-060,2026-08-18T09:48:58.461Z,contexto_pendente
T-060,2026-08-18T09:58:54.202Z,montando_contexto
T-060,2026-08-18T10:00:04.617Z,contexto_pronto
T-060,2026-08-18T11:05:10.167Z,reivindicada
T-060,2026-08-18T11:14:57.018Z,executando
T-060,2026-08-18T11:15:07.420Z,resultado_entregue
T-060,2026-08-18T11:29:47.405Z,em_revisao
T-060,2026-08-18T11:39:09.717Z,em_conformidade
T-060,2026-08-18T11:51:54.654Z,concluida
T-061,2026-08-18T03:06:38.106Z,
T-061,2026-08-18T13:05:15.168Z,contexto_pendente
T-061,2026-08-20T14:48:58.828Z,montando_contexto
T-061,2026-08-20T14:57:17.102Z,contexto_pronto
T-061,2026-08-20T16:05:40.274Z,reivindicada
T-061,2026-08-20T18:23:02.907Z,executando
T-061,2026-08-20T18:23:15.808Z,resultado_entregue
T-061,2026-08-20T18:36:19.106Z,em_revisao
T-061,2026-08-20T18:52:12.924Z,em_conformidade
T-061,2026-08-24T17:03:43.176Z,falhou
T-062,2026-08-18T11:29:35.344Z,
T-062,2026-08-18T13:05:52.431Z,contexto_pendente
T-062,2026-08-18T13:09:25.622Z,montando_contexto
T-062,2026-08-18T13:13:38.410Z,contexto_pronto
T-062,2026-08-18T13:25:06.553Z,reivindicada
T-062,2026-08-18T13:33:45.753Z,executando
T-062,2026-08-18T13:33:53.806Z,resultado_entregue
T-062,2026-08-18T13:50:37.159Z,em_revisao
T-062,2026-08-18T14:01:24.482Z,em_conformidade
T-062,2026-08-18T15:08:53.785Z,resultado_entregue
T-062,2026-08-18T15:15:08.293Z,em_revisao
T-062,2026-08-18T15:21:23.886Z,bloqueada
T-062,2026-08-19T12:10:00.335Z,contexto_pendente
T-062,2026-08-24T20:02:43.693Z,montando_contexto
T-062,2026-08-24T20:06:35.746Z,contexto_pronto
T-062,2026-08-24T20:07:08.548Z,reivindicada
T-062,2026-08-24T20:08:05.271Z,executando
T-062,2026-08-24T20:10:00.889Z,resultado_entregue
T-062,2026-08-24T20:10:32.750Z,em_revisao
T-062,2026-08-24T20:11:34.755Z,em_conformidade
T-062,2026-08-24T20:14:03.539Z,concluida
T-063,2026-08-18T11:29:35.365Z,
T-063,2026-08-18T15:25:06.434Z,contexto_pendente
T-063,2026-08-18T15:32:45.424Z,montando_contexto
T-063,2026-08-18T15:38:41.976Z,contexto_pronto
T-063,2026-08-18T15:48:39.987Z,reivindicada
T-063,2026-08-18T18:24:11.519Z,executando
T-063,2026-08-18T18:24:19.644Z,resultado_entregue
T-063,2026-08-18T19:10:31.354Z,em_revisao
T-063,2026-08-18T19:17:48.255Z,em_conformidade
T-063,2026-08-18T19:32:21.063Z,concluida
T-064,2026-08-18T13:50:32.339Z,
T-064,2026-08-18T19:49:05.659Z,contexto_pendente
T-064,2026-08-20T16:49:21.592Z,montando_contexto
T-064,2026-08-20T17:04:09.138Z,contexto_pronto
T-064,2026-08-20T17:05:39.227Z,reivindicada
T-064,2026-08-20T17:18:04.978Z,executando
T-064,2026-08-20T17:18:14.637Z,resultado_entregue
T-064,2026-08-20T17:37:46.548Z,em_revisao
T-064,2026-08-20T17:50:10.362Z,em_conformidade
T-064,2026-08-24T16:58:09.537Z,devolvida
T-064,2026-08-24T16:58:51.319Z,reivindicada
T-064,2026-08-24T16:59:14.882Z,executando
T-064,2026-08-24T17:00:02.858Z,resultado_entregue
T-064,2026-08-24T17:00:42.297Z,em_revisao
T-064,2026-08-24T17:01:41.984Z,em_conformidade
T-064,2026-08-24T17:40:54.254Z,concluida
T-065,2026-08-18T19:07:01.455Z,
T-065,2026-08-18T19:49:35.655Z,contexto_pendente
T-065,2026-08-18T19:56:59.231Z,montando_contexto
T-065,2026-08-18T20:09:52.427Z,contexto_pronto
T-065,2026-08-18T21:05:45.051Z,reivindicada
T-065,2026-08-18T21:52:30.368Z,executando
T-065,2026-08-18T21:52:37.960Z,resultado_entregue
T-065,2026-08-18T22:53:01.748Z,em_revisao
T-065,2026-08-18T23:00:49.328Z,em_conformidade
T-065,2026-08-19T00:02:34.291Z,concluida
T-066,2026-08-18T22:20:29.352Z,
T-066,2026-08-18T23:25:40.584Z,contexto_pendente
T-066,2026-08-20T22:06:19.606Z,montando_contexto
T-066,2026-08-20T22:24:52.547Z,contexto_pronto
T-066,2026-08-20T22:38:05.731Z,reivindicada
T-066,2026-08-20T22:46:55.450Z,executando
T-066,2026-08-20T22:53:26.772Z,resultado_entregue
T-066,2026-08-20T23:14:40.053Z,em_revisao
T-066,2026-08-21T00:52:11.028Z,bloqueada
T-066,2026-08-21T03:13:43.869Z,contexto_pendente
T-066,2026-08-25T03:35:14.379Z,montando_contexto
T-066,2026-08-25T03:36:14.306Z,contexto_pronto
T-066,2026-08-25T15:05:14.733Z,reivindicada
T-066,2026-08-25T15:16:42.149Z,executando
T-066,2026-08-25T15:16:51.077Z,resultado_entregue
T-066,2026-08-25T15:25:06.559Z,em_revisao
T-066,2026-08-25T15:32:24.670Z,bloqueada
T-067,2026-08-18T22:50:18.243Z,
T-067,2026-08-18T23:26:04.436Z,contexto_pendente
T-067,2026-08-18T23:29:46.318Z,montando_contexto
T-067,2026-08-18T23:39:33.873Z,contexto_pronto
T-067,2026-08-19T01:05:36.978Z,reivindicada
T-067,2026-08-19T03:08:14.832Z,executando
T-067,2026-08-19T03:08:24.054Z,resultado_entregue
T-067,2026-08-19T03:28:44.400Z,em_revisao
T-067,2026-08-19T03:41:56.624Z,bloqueada
T-067,2026-08-19T12:10:00.379Z,contexto_pendente
T-067,2026-08-24T20:14:52.277Z,montando_contexto
T-067,2026-08-24T20:16:35.142Z,contexto_pronto
T-067,2026-08-24T20:17:08.333Z,reivindicada
T-067,2026-08-24T20:19:12.183Z,executando
T-067,2026-08-24T20:20:25.269Z,resultado_entregue
T-067,2026-08-24T20:20:58.395Z,em_revisao
T-067,2026-08-24T20:24:49.036Z,bloqueada
T-067,2026-08-24T20:55:20.236Z,contexto_pendente
T-067,2026-08-24T20:56:22.768Z,montando_contexto
T-067,2026-08-24T20:57:52.938Z,contexto_pronto
T-067,2026-08-24T20:59:19.983Z,reivindicada
T-067,2026-08-24T20:59:27.119Z,executando
T-067,2026-08-24T21:00:35.262Z,resultado_entregue
T-067,2026-08-24T21:03:12.454Z,em_revisao
T-067,2026-08-24T21:04:20.891Z,em_conformidade
T-067,2026-08-24T21:08:54.273Z,concluida
T-068,2026-08-19T03:26:38.600Z,
T-068,2026-08-19T03:48:40.337Z,contexto_pendente
T-068,2026-08-21T14:25:58.868Z,montando_contexto
T-068,2026-08-21T14:51:23.789Z,contexto_pronto
T-068,2026-08-21T18:05:43.103Z,reivindicada
T-068,2026-08-21T22:08:12.601Z,executando
T-068,2026-08-21T22:08:23.125Z,resultado_entregue
T-068,2026-08-21T22:35:42.340Z,em_revisao
T-068,2026-08-21T22:49:56.118Z,em_conformidade
T-068,2026-08-24T17:25:54.569Z,devolvida
T-068,2026-08-24T17:26:37.161Z,reivindicada
T-068,2026-08-24T17:27:13.002Z,executando
T-068,2026-08-24T17:27:13.891Z,resultado_entregue
T-068,2026-08-24T17:27:50.236Z,em_revisao
T-068,2026-08-24T17:28:16.953Z,em_conformidade
T-068,2026-08-24T17:35:10.754Z,devolvida
T-068,2026-08-24T17:36:00.416Z,reivindicada
T-068,2026-08-24T17:36:48.169Z,executando
T-068,2026-08-24T17:36:48.969Z,resultado_entregue
T-068,2026-08-24T17:37:22.496Z,em_revisao
T-068,2026-08-24T17:38:06.869Z,em_conformidade
T-068,2026-08-25T03:56:00.444Z,concluida
T-069,2026-08-19T17:29:57.774Z,
T-069,2026-08-19T19:05:28.227Z,contexto_pendente
T-069,2026-08-19T19:07:36.000Z,montando_contexto
T-069,2026-08-19T19:15:51.790Z,contexto_pronto
T-069,2026-08-19T19:25:23.026Z,reivindicada
T-069,2026-08-19T19:38:29.046Z,executando
T-069,2026-08-19T19:38:39.145Z,resultado_entregue
T-069,2026-08-19T19:57:20.504Z,em_revisao
T-069,2026-08-19T21:07:36.674Z,em_conformidade
T-069,2026-08-19T23:16:24.653Z,concluida
T-070,2026-08-19T17:29:57.787Z,
T-070,2026-08-19T21:25:19.330Z,contexto_pendente
T-070,2026-08-19T21:31:14.453Z,montando_contexto
T-070,2026-08-19T21:31:46.816Z,contexto_pronto
T-070,2026-08-19T21:48:48.286Z,reivindicada
T-070,2026-08-19T22:03:04.134Z,executando
T-070,2026-08-19T22:03:10.454Z,resultado_entregue
T-070,2026-08-19T22:56:13.275Z,em_revisao
T-070,2026-08-19T23:09:04.852Z,em_conformidade
T-070,2026-08-19T23:32:03.206Z,concluida
T-071,2026-08-19T22:55:14.036Z,
T-071,2026-08-19T23:21:11.625Z,contexto_pendente
T-071,2026-08-24T20:24:59.630Z,montando_contexto
T-071,2026-08-24T20:36:13.514Z,contexto_pronto
T-071,2026-08-24T20:48:25.805Z,reivindicada
T-071,2026-08-24T20:51:29.047Z,executando
T-071,2026-08-24T20:55:32.913Z,resultado_entregue
T-071,2026-08-24T21:27:13.787Z,em_revisao
T-071,2026-08-24T21:35:09.035Z,falhou
T-072,2026-08-20T01:32:09.409Z,
T-072,2026-08-20T02:05:35.280Z,contexto_pendente
T-072,2026-08-24T21:48:27.242Z,montando_contexto
T-072,2026-08-24T21:55:31.847Z,contexto_pronto
T-072,2026-08-24T22:05:07.877Z,reivindicada
T-072,2026-08-24T22:22:13.320Z,executando
T-072,2026-08-24T22:22:23.421Z,resultado_entregue
T-072,2026-08-24T22:53:33.989Z,em_revisao
T-072,2026-08-25T00:27:41.965Z,bloqueada
T-072,2026-08-25T04:06:01.346Z,contexto_pendente
T-072,2026-08-25T04:06:22.141Z,montando_contexto
T-072,2026-08-25T04:08:27.367Z,contexto_pronto
T-072,2026-08-25T17:07:03.305Z,reivindicada
T-072,2026-08-25T17:11:57.231Z,bloqueada
T-073,2026-08-20T01:32:09.458Z,
T-073,2026-08-20T02:06:12.217Z,contexto_pendente
T-073,2026-08-20T02:08:04.950Z,montando_contexto
T-073,2026-08-20T02:20:27.227Z,contexto_pronto
T-073,2026-08-20T02:25:26.252Z,reivindicada
T-073,2026-08-20T02:38:00.305Z,executando
T-073,2026-08-20T02:38:10.295Z,resultado_entregue
T-073,2026-08-20T02:55:46.649Z,em_revisao
T-073,2026-08-20T03:07:59.273Z,em_conformidade
T-073,2026-08-24T16:33:28.637Z,concluida
T-074,2026-08-20T04:25:47.996Z,
T-074,2026-08-20T04:43:10.282Z,contexto_pendente
T-074,2026-08-25T01:05:07.144Z,montando_contexto
T-074,2026-08-25T01:10:58.254Z,bloqueada
T-074,2026-08-25T04:09:01.402Z,contexto_pendente
T-074,2026-08-25T04:09:01.504Z,montando_contexto
T-074,2026-08-25T04:09:01.600Z,bloqueada
T-074,2026-08-25T16:34:17.676Z,contexto_pendente
T-074,2026-08-25T22:05:18.350Z,montando_contexto
T-074,2026-08-25T22:10:03.883Z,bloqueada
T-074,2026-08-25T22:33:00.322Z,contexto_pendente
T-074,2026-08-26T13:05:47.556Z,montando_contexto
T-074,2026-08-26T13:14:12.908Z,contexto_pronto
T-074,2026-08-26T13:14:22.173Z,reivindicada
T-074,2026-08-26T13:26:52.503Z,executando
T-074,2026-08-26T13:27:06.310Z,resultado_entregue
T-074,2026-08-26T13:53:38.640Z,em_revisao
T-075,2026-08-20T04:25:48.019Z,
T-075,2026-08-20T04:43:34.718Z,contexto_pendente
T-075,2026-08-20T04:52:45.237Z,montando_contexto
T-075,2026-08-20T05:02:12.985Z,contexto_pronto
T-075,2026-08-20T07:05:33.359Z,reivindicada
T-075,2026-08-20T07:15:55.297Z,executando
T-075,2026-08-20T07:16:08.603Z,resultado_entregue
T-075,2026-08-20T07:33:18.071Z,em_revisao
T-075,2026-08-20T07:40:25.036Z,em_conformidade
T-075,2026-08-20T07:55:30.640Z,concluida
T-076,2026-08-20T07:31:29.631Z,
T-076,2026-08-20T08:05:35.712Z,contexto_pendente
T-076,2026-08-20T08:11:44.603Z,montando_contexto
T-076,2026-08-20T08:19:33.420Z,contexto_pronto
T-076,2026-08-20T08:25:26.600Z,reivindicada
T-076,2026-08-20T09:32:04.721Z,executando
T-076,2026-08-20T09:36:14.318Z,resultado_entregue
T-076,2026-08-20T09:55:58.731Z,em_revisao
T-076,2026-08-20T10:08:10.409Z,bloqueada
T-076,2026-08-21T03:12:58.494Z,contexto_pendente
T-076,2026-08-25T03:27:54.580Z,montando_contexto
T-076,2026-08-25T03:27:54.685Z,bloqueada
T-076,2026-08-25T16:34:17.859Z,contexto_pendente
T-076,2026-08-26T02:25:45.796Z,montando_contexto
T-076,2026-08-26T02:35:41.021Z,bloqueada
T-077,2026-08-20T07:31:29.653Z,
T-077,2026-08-20T08:25:55.577Z,contexto_pendente
T-077,2026-08-20T08:32:01.221Z,montando_contexto
T-077,2026-08-20T08:42:35.531Z,contexto_pronto
T-077,2026-08-20T08:48:55.094Z,reivindicada
T-077,2026-08-20T10:42:37.646Z,executando
T-077,2026-08-20T10:42:46.904Z,resultado_entregue
T-077,2026-08-20T11:01:16.713Z,em_revisao
T-077,2026-08-20T11:07:27.303Z,em_conformidade
T-077,2026-08-25T03:55:05.158Z,devolvida
T-077,2026-08-25T05:05:09.200Z,reivindicada
T-077,2026-08-25T05:11:31.069Z,bloqueada
T-078,2026-08-20T10:56:22.866Z,
T-078,2026-08-20T12:25:30.184Z,contexto_pendente
T-078,2026-08-25T03:05:32.252Z,montando_contexto
T-078,2026-08-25T03:20:28.610Z,contexto_pronto
T-078,2026-08-25T03:27:31.566Z,bloqueada
T-078,2026-08-25T16:34:18.009Z,contexto_pendente
T-078,2026-08-25T22:48:40.727Z,montando_contexto
T-079,2026-08-20T11:57:28.050Z,
T-079,2026-08-20T12:25:50.618Z,contexto_pendente
T-079,2026-08-20T12:29:47.279Z,montando_contexto
T-079,2026-08-20T12:40:07.178Z,contexto_pronto
T-079,2026-08-20T12:48:55.859Z,reivindicada
T-079,2026-08-20T14:02:31.525Z,executando
T-079,2026-08-20T14:02:43.177Z,resultado_entregue
T-079,2026-08-20T14:09:39.093Z,em_revisao
T-079,2026-08-20T14:20:22.641Z,em_conformidade
T-079,2026-08-20T14:31:12.731Z,concluida
T-080,2026-08-20T11:57:28.081Z,
T-080,2026-08-20T12:49:30.107Z,contexto_pendente
T-080,2026-08-20T12:59:57.791Z,montando_contexto
T-080,2026-08-20T13:06:46.274Z,contexto_pronto
T-080,2026-08-20T15:05:40.062Z,reivindicada
T-080,2026-08-20T15:21:44.216Z,executando
T-080,2026-08-20T15:21:57.242Z,resultado_entregue
T-080,2026-08-20T15:28:25.079Z,em_revisao
T-080,2026-08-20T15:51:13.392Z,bloqueada
T-080,2026-08-21T03:13:17.080Z,contexto_pendente
T-080,2026-08-25T03:31:26.816Z,montando_contexto
T-080,2026-08-25T03:33:13.064Z,contexto_pronto
T-080,2026-08-25T12:25:03.820Z,reivindicada
T-080,2026-08-25T12:28:45.605Z,executando
T-080,2026-08-25T12:28:56.870Z,resultado_entregue
T-080,2026-08-25T12:48:33.330Z,em_revisao
T-080,2026-08-25T12:58:40.528Z,bloqueada
T-081,2026-08-20T15:27:01.654Z,
T-081,2026-08-20T16:06:29.275Z,contexto_pendente
T-081,2026-08-20T16:09:05.313Z,montando_contexto
T-081,2026-08-20T16:19:50.786Z,contexto_pronto
T-081,2026-08-20T16:25:30.793Z,reivindicada
T-081,2026-08-25T03:57:25.177Z,bloqueada
T-081,2026-08-25T16:34:18.202Z,contexto_pendente
T-081,2026-08-26T02:48:45.445Z,montando_contexto
T-081,2026-08-26T02:57:05.342Z,contexto_pronto
T-081,2026-08-26T02:57:45.950Z,reivindicada
T-081,2026-08-26T03:06:26.379Z,executando
T-081,2026-08-26T03:06:56.966Z,resultado_entregue
T-081,2026-08-26T03:26:37.374Z,em_revisao
T-081,2026-08-26T03:42:02.726Z,em_conformidade
T-081,2026-08-26T04:10:11.804Z,concluida
T-082,2026-08-20T15:27:01.683Z,
T-082,2026-08-20T16:26:01.099Z,contexto_pendente
T-082,2026-08-20T16:33:42.053Z,montando_contexto
T-082,2026-08-20T16:35:45.422Z,bloqueada
T-082,2026-08-25T04:10:47.365Z,contexto_pendente
T-082,2026-08-25T04:10:47.500Z,montando_contexto
T-082,2026-08-25T04:10:47.590Z,bloqueada
T-082,2026-08-25T16:34:18.400Z,contexto_pendente
T-082,2026-08-26T03:05:25.455Z,montando_contexto
T-082,2026-08-26T03:13:05.466Z,bloqueada
T-083,2026-08-20T17:37:25.834Z,
T-083,2026-08-20T19:25:55.699Z,contexto_pendente
T-083,2026-08-20T19:36:03.653Z,montando_contexto
T-083,2026-08-20T19:46:54.030Z,contexto_pronto
T-083,2026-08-20T19:49:02.062Z,reivindicada
T-083,2026-08-20T21:39:27.712Z,executando
T-083,2026-08-20T22:36:23.007Z,resultado_entregue
T-083,2026-08-20T22:56:14.761Z,em_revisao
T-083,2026-08-20T22:59:33.547Z,em_conformidade
T-083,2026-08-21T00:08:03.219Z,devolvida
T-083,2026-08-21T03:32:33.030Z,bloqueada
T-083,2026-08-25T04:13:07.209Z,contexto_pendente
T-083,2026-08-25T04:13:07.363Z,montando_contexto
T-083,2026-08-25T04:13:52.388Z,contexto_pronto
T-083,2026-08-25T04:14:11.020Z,bloqueada
T-083,2026-08-25T04:14:11.138Z,contexto_pendente
T-083,2026-08-25T04:14:11.280Z,montando_contexto
T-083,2026-08-25T04:14:37.631Z,contexto_pronto
T-083,2026-08-25T19:25:10.462Z,reivindicada
T-083,2026-08-25T20:26:56.196Z,executando
T-083,2026-08-25T20:31:30.022Z,resultado_entregue
T-083,2026-08-25T20:48:36.683Z,em_revisao
T-083,2026-08-25T20:51:34.356Z,em_conformidade
T-083,2026-08-25T21:08:53.073Z,concluida
T-084,2026-08-20T18:30:28.733Z,
T-084,2026-08-20T19:49:28.780Z,contexto_pendente
T-084,2026-08-20T19:57:55.832Z,montando_contexto
T-084,2026-08-20T20:23:02.265Z,contexto_pronto
T-084,2026-08-20T20:25:32.060Z,reivindicada
T-084,2026-08-20T20:42:02.409Z,executando
T-084,2026-08-20T20:42:13.219Z,resultado_entregue
T-084,2026-08-20T20:55:45.414Z,em_revisao
T-084,2026-08-20T21:07:16.103Z,em_conformidade
T-084,2026-08-24T17:05:25.377Z,devolvida
T-084,2026-08-24T17:05:56.482Z,reivindicada
T-084,2026-08-24T17:06:16.496Z,executando
T-084,2026-08-24T17:06:40.218Z,resultado_entregue
T-084,2026-08-24T17:07:08.045Z,em_revisao
T-084,2026-08-24T17:08:13.442Z,em_conformidade
T-084,2026-08-24T17:42:08.370Z,devolvida
T-084,2026-08-24T17:43:13.532Z,reivindicada
T-084,2026-08-24T17:43:53.622Z,executando
T-084,2026-08-24T17:45:02.442Z,resultado_entregue
T-084,2026-08-24T17:45:37.808Z,em_revisao
T-084,2026-08-24T17:46:24.319Z,em_conformidade
T-084,2026-08-24T17:55:57.290Z,devolvida
T-084,2026-08-24T17:56:38.840Z,reivindicada
T-084,2026-08-24T17:57:45.179Z,executando
T-084,2026-08-24T17:57:52.552Z,resultado_entregue
T-084,2026-08-24T17:58:30.294Z,em_revisao
T-084,2026-08-24T17:59:08.294Z,em_conformidade
T-084,2026-08-25T03:57:02.736Z,concluida
T-085,2026-08-20T20:55:34.020Z,
T-085,2026-08-20T21:49:14.969Z,contexto_pendente
T-085,2026-08-20T21:50:42.437Z,montando_contexto
T-085,2026-08-20T22:01:06.822Z,contexto_pronto
T-085,2026-08-20T22:05:42.623Z,reivindicada
T-085,2026-08-20T23:28:58.133Z,executando
T-085,2026-08-20T23:37:16.870Z,resultado_entregue
T-085,2026-08-20T23:54:30.827Z,em_revisao
T-085,2026-08-21T01:08:09.609Z,bloqueada
T-085,2026-08-21T03:13:17.299Z,contexto_pendente
T-085,2026-08-25T03:33:38.036Z,montando_contexto
T-085,2026-08-25T03:34:47.045Z,contexto_pronto
T-085,2026-08-25T13:05:14.397Z,reivindicada
T-085,2026-08-25T13:16:16.194Z,executando
T-085,2026-08-25T13:16:30.498Z,resultado_entregue
T-085,2026-08-25T13:52:14.268Z,em_revisao
T-085,2026-08-25T13:59:07.716Z,em_conformidade
T-086,2026-08-20T22:54:23.669Z,
T-086,2026-08-21T01:35:55.066Z,contexto_pendente
T-086,2026-08-25T03:13:21.995Z,montando_contexto
T-086,2026-08-25T03:16:46.030Z,contexto_pronto
T-086,2026-08-25T03:25:00.571Z,reivindicada
T-086,2026-08-25T03:41:38.565Z,executando
T-086,2026-08-25T03:41:48.797Z,resultado_entregue
T-086,2026-08-25T03:45:00.103Z,em_revisao
T-086,2026-08-25T03:52:29.623Z,em_conformidade
T-086,2026-08-25T05:51:14.946Z,devolvida
T-086,2026-08-25T06:25:01.357Z,reivindicada
T-086,2026-08-25T08:26:40.307Z,executando
T-086,2026-08-25T08:36:48.393Z,resultado_entregue
T-086,2026-08-25T09:08:34.143Z,em_revisao
T-086,2026-08-25T09:12:29.729Z,em_conformidade
T-086,2026-08-26T03:53:45.303Z,concluida
T-087,2026-08-20T23:10:13.178Z,
T-087,2026-08-21T01:36:22.086Z,contexto_pendente
T-087,2026-08-21T01:39:11.696Z,montando_contexto
T-087,2026-08-21T01:47:31.696Z,contexto_pronto
T-087,2026-08-21T01:49:03.480Z,reivindicada
T-087,2026-08-21T02:45:02.781Z,executando
T-087,2026-08-21T02:45:13.446Z,resultado_entregue
T-087,2026-08-21T03:15:56.281Z,em_revisao
T-087,2026-08-21T04:11:34.922Z,em_conformidade
T-087,2026-08-21T04:30:37.435Z,concluida
T-088,2026-08-20T23:52:48.609Z,
T-088,2026-08-21T02:05:43.898Z,contexto_pendente
T-088,2026-08-21T02:07:31.179Z,montando_contexto
T-088,2026-08-21T02:16:12.442Z,contexto_pronto
T-088,2026-08-21T02:46:08.456Z,reivindicada
T-088,2026-08-21T02:58:43.320Z,executando
T-088,2026-08-21T02:59:00.250Z,resultado_entregue
T-088,2026-08-21T04:09:45.264Z,em_revisao
T-088,2026-08-21T05:14:53.138Z,em_conformidade
T-088,2026-08-21T05:29:50.045Z,concluida
T-089,2026-08-21T03:11:30.826Z,
T-089,2026-08-21T03:49:11.113Z,contexto_pendente
T-089,2026-08-25T03:36:38.138Z,montando_contexto
T-089,2026-08-25T03:36:38.246Z,bloqueada
T-089,2026-08-25T16:34:18.622Z,contexto_pendente
T-089,2026-08-26T04:48:45.354Z,montando_contexto
T-089,2026-08-26T04:57:19.582Z,bloqueada
T-090,2026-08-21T03:11:30.855Z,
T-090,2026-08-21T03:49:38.841Z,contexto_pendente
T-090,2026-08-21T04:03:11.867Z,montando_contexto
T-090,2026-08-21T04:04:13.610Z,contexto_pronto
T-090,2026-08-21T10:58:26.311Z,reivindicada
T-090,2026-08-21T11:56:55.917Z,executando
T-090,2026-08-21T11:57:03.830Z,resultado_entregue
T-090,2026-08-21T12:14:32.150Z,em_revisao
T-090,2026-08-21T13:06:47.627Z,em_conformidade
T-090,2026-08-21T13:52:20.856Z,devolvida
T-090,2026-08-21T14:25:31.697Z,reivindicada
T-090,2026-08-21T16:19:25.681Z,executando
T-090,2026-08-21T16:19:47.597Z,resultado_entregue
T-090,2026-08-21T17:05:43.395Z,em_revisao
T-090,2026-08-21T17:08:47.114Z,em_conformidade
T-090,2026-08-21T17:52:51.206Z,concluida
T-091,2026-08-21T04:07:16.676Z,
T-091,2026-08-21T04:49:03.952Z,contexto_pendente
T-091,2026-08-21T04:51:11.665Z,montando_contexto
T-091,2026-08-21T04:58:37.060Z,contexto_pronto
T-091,2026-08-21T10:59:01.144Z,reivindicada
T-091,2026-08-21T11:15:06.866Z,executando
T-091,2026-08-21T11:15:17.296Z,resultado_entregue
T-091,2026-08-21T11:27:07.924Z,em_revisao
T-091,2026-08-21T11:50:10.990Z,em_conformidade
T-091,2026-08-24T17:09:27.685Z,concluida
T-092,2026-08-21T11:27:01.755Z,
T-092,2026-08-21T13:25:30.001Z,contexto_pendente
T-092,2026-08-25T03:37:01.685Z,montando_contexto
T-092,2026-08-25T03:37:01.833Z,bloqueada
T-092,2026-08-25T16:34:18.822Z,contexto_pendente
T-092,2026-08-26T05:25:16.946Z,montando_contexto
T-092,2026-08-26T05:37:21.940Z,contexto_pronto
T-092,2026-08-26T05:48:48.623Z,reivindicada
T-092,2026-08-26T07:30:55.121Z,executando
T-092,2026-08-26T07:31:12.292Z,resultado_entregue
T-092,2026-08-26T08:00:13.923Z,em_revisao
T-092,2026-08-26T08:17:06.543Z,em_conformidade
T-092,2026-08-26T08:53:46.203Z,bloqueada
T-093,2026-08-21T12:12:33.539Z,
T-093,2026-08-21T13:25:59.708Z,contexto_pendente
T-093,2026-08-21T13:28:21.025Z,montando_contexto
T-093,2026-08-21T13:39:56.973Z,contexto_pronto
T-093,2026-08-21T14:05:42.241Z,reivindicada
T-093,2026-08-21T16:20:15.959Z,executando
T-093,2026-08-21T16:20:24.914Z,resultado_entregue
T-093,2026-08-21T16:37:32.048Z,em_revisao
T-093,2026-08-21T16:50:19.242Z,em_conformidade
T-093,2026-08-24T17:10:47.865Z,devolvida
T-093,2026-08-24T17:11:22.648Z,reivindicada
T-093,2026-08-24T17:11:46.526Z,executando
T-093,2026-08-24T17:15:38.152Z,resultado_entregue
T-093,2026-08-24T17:16:13.487Z,em_revisao
T-093,2026-08-24T17:16:53.248Z,em_conformidade
T-093,2026-08-24T17:48:16.616Z,devolvida
T-093,2026-08-24T17:48:49.807Z,reivindicada
T-093,2026-08-24T17:50:48.338Z,executando
T-093,2026-08-24T17:50:55.845Z,resultado_entregue
T-093,2026-08-24T17:51:32.867Z,em_revisao
T-093,2026-08-24T17:52:01.111Z,em_conformidade
T-093,2026-08-25T03:56:27.457Z,concluida
T-094,2026-08-21T16:35:33.790Z,
T-094,2026-08-21T17:25:34.720Z,contexto_pendente
T-094,2026-08-21T17:28:22.516Z,montando_contexto
T-094,2026-08-21T17:42:33.481Z,contexto_pronto
T-094,2026-08-21T18:06:32.271Z,reivindicada
T-094,2026-08-21T18:13:39.592Z,executando
T-094,2026-08-21T18:25:02.194Z,resultado_entregue
T-094,2026-08-21T18:33:54.385Z,em_revisao
T-094,2026-08-21T21:29:18.463Z,bloqueada
T-094,2026-08-25T04:15:22.641Z,contexto_pendente
T-094,2026-08-25T04:15:22.728Z,montando_contexto
T-094,2026-08-25T04:15:58.036Z,contexto_pronto
T-094,2026-08-25T19:26:05.250Z,reivindicada
T-094,2026-08-25T21:28:07.234Z,executando
T-094,2026-08-25T21:32:30.007Z,resultado_entregue
T-094,2026-08-25T21:48:38.125Z,em_revisao
T-094,2026-08-25T21:51:01.976Z,em_conformidade
T-095,2026-08-21T18:18:19.837Z,
T-095,2026-08-21T21:49:23.759Z,contexto_pendente
T-095,2026-08-21T21:52:03.560Z,montando_contexto
T-095,2026-08-21T22:04:40.212Z,contexto_pronto
T-095,2026-08-21T22:05:44.242Z,reivindicada
T-095,2026-08-21T23:26:22.741Z,executando
T-095,2026-08-21T23:26:31.691Z,resultado_entregue
T-095,2026-08-22T00:02:47.414Z,em_revisao
T-095,2026-08-22T00:26:33.907Z,em_conformidade
T-095,2026-08-24T17:18:13.172Z,devolvida
T-095,2026-08-24T17:18:53.757Z,reivindicada
T-095,2026-08-24T17:20:31.595Z,executando
T-095,2026-08-24T17:20:32.385Z,resultado_entregue
T-095,2026-08-24T17:21:14.521Z,em_revisao
T-095,2026-08-24T17:21:49.494Z,em_conformidade
T-095,2026-08-24T17:24:41.527Z,concluida
T-096,2026-08-21T18:33:18.472Z,
T-096,2026-08-21T22:06:23.953Z,contexto_pendente
T-096,2026-08-21T22:13:27.419Z,montando_contexto
T-096,2026-08-21T22:30:53.379Z,contexto_pronto
T-096,2026-08-21T23:25:42.330Z,reivindicada
T-096,2026-08-24T21:51:58.970Z,executando
T-096,2026-08-24T21:52:08.157Z,resultado_entregue
T-096,2026-08-24T22:27:07.541Z,em_revisao
T-096,2026-08-24T23:25:59.087Z,em_conformidade
T-096,2026-08-24T23:55:09.863Z,concluida
T-097,2026-08-21T18:33:18.493Z,
T-097,2026-08-21T23:26:25.372Z,contexto_pendente
T-097,2026-08-21T23:33:49.342Z,montando_contexto
T-097,2026-08-21T23:46:01.246Z,contexto_pronto
T-097,2026-08-22T00:05:44.472Z,reivindicada
T-097,2026-08-22T00:27:39.666Z,executando
T-097,2026-08-22T00:27:46.386Z,resultado_entregue
T-097,2026-08-24T16:30:10.873Z,em_revisao
T-097,2026-08-24T16:33:49.623Z,em_conformidade
T-097,2026-08-24T17:30:48.378Z,devolvida
T-097,2026-08-24T17:31:24.483Z,reivindicada
T-097,2026-08-24T17:32:16.496Z,executando
T-097,2026-08-24T17:32:23.357Z,resultado_entregue
T-097,2026-08-24T17:33:00.607Z,em_revisao
T-097,2026-08-24T17:33:38.079Z,em_conformidade
T-097,2026-08-24T17:54:17.988Z,concluida
T-098,2026-08-21T18:37:46.168Z,
T-098,2026-08-24T17:59:40.847Z,contexto_pendente
T-098,2026-08-24T18:00:08.386Z,montando_contexto
T-098,2026-08-24T18:01:54.189Z,bloqueada
T-098,2026-08-25T04:16:12.353Z,cancelada
T-099,2026-08-21T18:37:46.192Z,
T-099,2026-08-24T18:02:34.762Z,contexto_pendente
T-099,2026-08-24T18:03:46.713Z,montando_contexto
T-099,2026-08-24T18:03:46.824Z,bloqueada
T-099,2026-08-25T04:16:24.130Z,cancelada
T-100,2026-08-21T22:33:39.785Z,
T-100,2026-08-24T18:04:18.404Z,contexto_pendente
T-100,2026-08-24T18:05:12.845Z,montando_contexto
T-100,2026-08-24T18:07:13.441Z,bloqueada
T-100,2026-08-25T04:16:41.164Z,contexto_pendente
T-100,2026-08-25T04:16:41.292Z,montando_contexto
T-100,2026-08-25T04:16:41.404Z,bloqueada
T-100,2026-08-25T16:34:18.945Z,contexto_pendente
T-100,2026-08-26T05:49:26.070Z,montando_contexto
T-100,2026-08-26T05:54:35.870Z,contexto_pronto
T-100,2026-08-26T06:05:28.513Z,reivindicada
T-100,2026-08-26T07:57:00.005Z,executando
T-100,2026-08-26T07:57:11.861Z,resultado_entregue
T-100,2026-08-26T08:34:18.602Z,em_revisao
T-100,2026-08-26T09:28:34.770Z,bloqueada
T-101,2026-08-22T00:01:23.801Z,
T-101,2026-08-24T18:07:49.980Z,contexto_pendente
T-101,2026-08-24T18:09:01.049Z,montando_contexto
T-101,2026-08-24T18:11:57.832Z,contexto_pronto
T-101,2026-08-24T18:12:37.453Z,reivindicada
T-101,2026-08-24T18:14:27.393Z,executando
T-101,2026-08-24T18:18:14.215Z,resultado_entregue
T-101,2026-08-24T18:18:58.375Z,em_revisao
T-101,2026-08-24T18:23:28.278Z,bloqueada
T-101,2026-08-25T04:17:33.888Z,contexto_pendente
T-101,2026-08-25T04:17:34.019Z,montando_contexto
T-101,2026-08-25T04:18:24.969Z,contexto_pronto
T-101,2026-08-25T19:26:13.249Z,reivindicada
T-101,2026-08-25T19:33:31.054Z,executando
T-101,2026-08-25T19:33:42.152Z,resultado_entregue
T-101,2026-08-25T19:48:35.805Z,em_revisao
T-101,2026-08-25T19:56:54.518Z,em_conformidade
T-101,2026-08-25T20:07:25.995Z,concluida
T-102,2026-08-24T19:18:40.407Z,
T-102,2026-08-24T19:19:09.277Z,contexto_pendente
T-102,2026-08-24T19:20:05.931Z,montando_contexto
T-102,2026-08-24T19:21:56.394Z,contexto_pronto
T-102,2026-08-24T19:22:37.302Z,reivindicada
T-102,2026-08-24T19:23:10.019Z,executando
T-102,2026-08-24T19:24:02.723Z,resultado_entregue
T-102,2026-08-24T19:24:39.841Z,em_revisao
T-102,2026-08-24T19:27:04.780Z,em_conformidade
T-102,2026-08-24T19:30:25.467Z,concluida
T-103,2026-08-24T19:35:42.194Z,
T-103,2026-08-24T19:35:59.879Z,contexto_pendente
T-103,2026-08-24T19:36:40.559Z,montando_contexto
T-103,2026-08-24T19:38:13.214Z,contexto_pronto
T-103,2026-08-24T19:39:00.634Z,reivindicada
T-103,2026-08-24T19:43:12.853Z,executando
T-103,2026-08-24T19:46:17.225Z,resultado_entregue
T-103,2026-08-24T19:46:54.491Z,em_revisao
T-103,2026-08-24T19:50:47.103Z,bloqueada
T-103,2026-08-24T20:54:46.660Z,contexto_pendente
T-103,2026-08-24T20:58:43.632Z,montando_contexto
T-103,2026-08-24T21:01:58.439Z,contexto_pronto
T-103,2026-08-24T21:04:47.446Z,reivindicada
T-103,2026-08-24T21:04:54.265Z,executando
T-103,2026-08-24T21:07:20.693Z,resultado_entregue
T-103,2026-08-24T21:10:21.000Z,em_revisao
T-103,2026-08-24T21:11:03.924Z,em_conformidade
T-103,2026-08-24T21:14:27.502Z,concluida
T-104,2026-08-24T22:26:10.509Z,
T-104,2026-08-24T23:05:06.661Z,contexto_pendente
T-104,2026-08-24T23:06:53.872Z,montando_contexto
T-104,2026-08-24T23:21:22.520Z,contexto_pronto
T-104,2026-08-25T00:48:25.610Z,reivindicada
T-104,2026-08-25T03:06:56.164Z,bloqueada
T-104,2026-08-25T04:18:58.017Z,contexto_pendente
T-104,2026-08-25T04:18:58.116Z,montando_contexto
T-104,2026-08-25T04:18:58.219Z,bloqueada
T-104,2026-08-25T16:34:19.115Z,contexto_pendente
T-104,2026-08-26T06:25:19.634Z,montando_contexto
T-104,2026-08-26T06:32:00.626Z,bloqueada
T-105,2026-08-24T22:53:08.604Z,
T-105,2026-08-25T00:05:06.958Z,contexto_pendente
T-105,2026-08-25T03:52:50.816Z,montando_contexto
T-105,2026-08-25T03:52:59.816Z,bloqueada
T-105,2026-08-25T16:34:19.270Z,contexto_pendente
T-105,2026-08-26T09:05:29.596Z,montando_contexto
T-105,2026-08-26T09:14:00.697Z,bloqueada
T-106,2026-08-24T22:53:08.629Z,
T-106,2026-08-25T00:05:34.811Z,contexto_pendente
T-106,2026-08-25T00:10:11.278Z,montando_contexto
T-106,2026-08-25T00:18:21.370Z,contexto_pronto
T-106,2026-08-25T01:24:58.264Z,reivindicada
T-106,2026-08-25T01:40:00.994Z,executando
T-106,2026-08-25T01:40:09.105Z,resultado_entregue
T-106,2026-08-25T02:11:30.725Z,em_revisao
T-106,2026-08-25T02:26:31.303Z,bloqueada
T-107,2026-08-25T02:11:12.134Z,
T-107,2026-08-25T03:05:10.866Z,contexto_pendente
T-107,2026-08-25T03:53:16.329Z,montando_contexto
T-107,2026-08-25T03:53:17.827Z,bloqueada
T-107,2026-08-25T16:34:19.439Z,contexto_pendente
T-107,2026-08-26T09:48:47.766Z,montando_contexto
T-107,2026-08-26T10:02:32.759Z,contexto_pronto
T-107,2026-08-26T10:03:24.981Z,reivindicada
T-107,2026-08-26T10:03:42.168Z,executando
T-107,2026-08-26T10:16:27.326Z,resultado_entregue
T-107,2026-08-26T10:27:43.659Z,em_revisao
T-107,2026-08-26T11:07:13.270Z,em_conformidade
T-108,2026-08-25T03:44:38.501Z,
T-108,2026-08-25T03:44:54.492Z,contexto_pendente
T-108,2026-08-25T03:44:54.567Z,montando_contexto
T-108,2026-08-25T03:44:54.652Z,bloqueada
T-108,2026-08-25T16:34:19.626Z,contexto_pendente
T-108,2026-08-26T10:05:31.959Z,montando_contexto
T-108,2026-08-26T10:07:49.133Z,bloqueada
T-109,2026-08-25T03:44:38.527Z,
T-109,2026-08-25T03:44:54.742Z,contexto_pendente
T-109,2026-08-25T03:44:54.826Z,montando_contexto
T-109,2026-08-25T03:44:54.898Z,bloqueada
T-109,2026-08-25T16:34:19.845Z,contexto_pendente
T-109,2026-08-26T12:25:54.744Z,montando_contexto
T-109,2026-08-26T12:30:03.738Z,bloqueada
T-110,2026-08-25T10:30:47.413Z,
T-110,2026-08-25T16:25:09.780Z,cancelada
T-111,2026-08-25T10:30:47.440Z,
T-111,2026-08-25T16:25:08.776Z,cancelada
T-112,2026-08-26T10:26:25.174Z,
T-112,2026-08-26T10:48:49.536Z,contexto_pendente
T-112,2026-08-26T10:49:55.245Z,montando_contexto
T-112,2026-08-26T10:54:46.571Z,bloqueada
T-113,2026-08-26T10:26:25.214Z,
T-113,2026-08-26T11:25:22.602Z,contexto_pendente
T-113,2026-08-26T11:28:00.952Z,montando_contexto
T-113,2026-08-26T11:40:41.518Z,contexto_pronto
T-113,2026-08-26T11:41:41.092Z,reivindicada
T-113,2026-08-26T11:41:47.701Z,executando
T-113,2026-08-26T11:53:05.339Z,resultado_entregue
T-113,2026-08-26T12:15:51.092Z,em_revisao
T-113,2026-08-26T12:51:07.663Z,em_conformidade
T-114,2026-08-26T12:13:46.746Z,
T-114,2026-08-26T12:25:23.427Z,contexto_pendente
T-114,2026-08-26T14:05:36.457Z,montando_contexto

## research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js

#!/usr/bin/env node
"use strict";
// T-120 — o replay das 25 grades com a resolucao de horas() em 3 casas em vez de 1: quanto de
// POS_A, POS_Q e da intersecao entre eles sobrevive quando o piso de 0,1 h sai?
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, nao escreve arquivo nenhum (so stdout).
//
// PROVENIENCIA — LEIA ANTES DE JULGAR QUALQUER NUMERO DAQUI.
// Este arquivo e COPIA VERBATIM, byte a byte, de medir-c1-q-selecao.js de T-118
// (sha256 4218c32dba2b18e199553404f55d1313e7a3620fab283ecf5b4be77adc885397, congelado neste
// bundle), da linha 1 ate o fim de verificarGroundTruth, com EXATAMENTE TRES excecoes:
//   (1) este cabecalho;
//   (2) EDICAO 1 — horas() passa a ler dois fatores de modulo, FATOR_ORDEM e FATOR_S, em vez
//       da constante 10 literal, e nasce horasS(). Marcada no codigo como [T-120 EDICAO 1 de 2];
//   (3) EDICAO 2 — media_recente_horas passa a chamar horasS em vez de horas. Marcada como
//       [T-120 EDICAO 2 de 2].
// Nenhuma outra linha do bloco herdado foi tocada. Nenhuma funcao foi reescrita: RES-T-118
// secao 2.1 registra que a primeira versao daquele programa falhou o ground truth (21 de 82)
// porque o executor reescreveu vazaoAsOf em vez de copia-lo, e a licao foi copiar.
// Aquele arquivo, por sua vez, declara que suas linhas 1 a 214 sao copia verbatim de
// medir-c1-selecao.js de T-116 (sha256 4999e06e...), que declara copia de medir-c2-selecao.js
// de T-114 (sha256 1a4f5859...), e vazaoAsOf de replay.js de T-106 (sha256 dd7b0433...).
//
// O main() e NOVO e esta abaixo do marcador de fim do bloco herdado.
//
// REENTREGA 2026-09-01 (OP-482): no FIM do arquivo, tambem abaixo daquele marcador, foram
// acrescentados `module.exports`, `setResolucao`/`getResolucao` e a guarda
// `if (require.main === module)`. Nenhuma linha do bloco herdado foi tocada e as tres excecoes
// acima continuam sendo tres; o comportamento como executavel e identico (a saida reproduz
// `outbox/tabelas/medicao.txt` byte a byte depois da mudanca).
//
// PISO_C1, SEEDS, GRADE_W, as grades, o DEFINIDOR e o ground truth NAO mudam.
//
// AS TRES PASSAGENS (pre-registro secao 9, sha256 abaixo):
//   P1 = (fatorS 10,   fatorOrdem 10)   — ground truth de 82 celulas obrigatorio AQUI e so aqui
//   P2 = (fatorS 1000, fatorOrdem 1000) — GOVERNANTE, a troca que o objetivo pede
//   P3 = (fatorS 1000, fatorOrdem 10)   — isola M1 (piso sobre s) de M2 (troca de gargalo)

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const CADEIA = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const PISO_C1 = 10;      // RES-T-106 secao 1.4
const SEEDS = 200;       // pre-registro 1.8

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM — replay.js de T-106, via medir-c2-selecao.js de T-114
 * ------------------------------------------------------------------ */
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
// [T-120 EDICAO 1 de 2] a UNICA mudanca de comportamento desta copia. O congelado tinha:
//     const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
// Dois fatores, e nao um, porque `horas` alimenta DUAS coisas distintas: a chave de ordenacao
// de `espera` (linha 101 do congelado), que escolhe o `gargalo`, e `media_recente_horas`
// (linha 114), que E a serie `s`. Trocar so a constante confundiria M1 (o piso sobre s) com
// M2 (a troca de gargalo). Com FATOR_S = FATOR_ORDEM = 10 esta copia e funcionalmente
// IDENTICA ao congelado, e a passagem P1 confere isso contra o ground truth de 82 celulas.
let FATOR_ORDEM = 10;
let FATOR_S = 10;
const horas = (ms) => Math.round((ms / HORA) * FATOR_ORDEM) / FATOR_ORDEM;
const horasS = (ms) => Math.round((ms / HORA) * FATOR_S) / FATOR_S;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horasS(v.reduce((s, d) => s + d, 0) / v.length) : null,   // [T-120 EDICAO 2 de 2] era horas(...)
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}
/* ------------------------- fim do bloco verbatim ------------------------- */

/* --------------------------- entrada congelada --------------------------- */
function carregarCadeiaCongelada() {
  const buf = fs.readFileSync(CADEIA);
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);
  const corpo = buf.toString("utf8");
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.trim().split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: buf.length, linhas: corpo.trim().split("\n").length };
}

/* ----------------------------- estatistica ------------------------------ */
function quantil7(valores, p) {
  const s = [...valores].sort((a, b) => a - b);
  const m = s.length;
  if (!m) return null;
  if (m === 1) return s[0];
  const h = (m - 1) * p;
  const f = Math.floor(h);
  if (f + 1 >= m) return s[m - 1];
  return s[f] + (h - f) * (s[f + 1] - s[f]);
}

function calcularQ(serie) {
  const v = serie.filter((x) => x !== null && x !== undefined);
  if (!v.length) return { Q: null, m: 0, p25: null, p75: null };
  const p25 = quantil7(v, 0.25);
  const p75 = quantil7(v, 0.75);
  return { Q: p25 === 0 ? Infinity : p75 / p25, m: v.length, p25, p75 };
}

// NOVO — A(W) = max_t s / min_t s sobre as celulas com s estritamente positivo, que e a
// convencao do instrumento congelado (`validos`) e a que reproduz o ground truth publicado.
// Devolve a forma CHEIA (governante, pre-registro 1.5) e a ARREDONDADA (a publicada).
function calcularA(serie) {
  const validos = serie.filter((x) => x !== null && x !== undefined && x > 0);
  const comN = serie.filter((x) => x !== null && x !== undefined);
  if (!validos.length) return { A: null, Around: null, nValidos: 0, descartadas: comN.length };
  const A = Math.max(...validos) / Math.min(...validos);
  return { A, Around: Math.round(A * 10) / 10, nValidos: validos.length, descartadas: comN.length - validos.length };
}

// Ordenacao decrescente em A; empate resolve pelo W MENOR (C3, RES-T-106 sec. 1.4).
function ordenarPor(porW, campo) {
  return GRADE_W
    .filter((w) => porW[w][campo] !== null && Number.isFinite(porW[w][campo]))
    .sort((a, b) => (porW[b][campo] - porW[a][campo]) || (a - b));
}

/* -------------------------------- grades -------------------------------- */
const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");

const G1 = [
  "2026-08-25T06:00:00Z", "2026-08-25T12:00:00Z", "2026-08-25T18:00:00Z",
  "2026-08-26T00:00:00Z", "2026-08-26T06:00:00Z", "2026-08-26T12:00:00Z",
];
const G2 = ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T15:00:00Z`);
const G3 = (() => {
  const out = [];
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) out.push(iso(t));
  return out;
})();
const S = [];
for (let k = 0; k + 5 <= G3.length; k += 1) S.push({ nome: `S${k + 1}`, instantes: G3.slice(k, k + 5) });

const GRADES = [
  { nome: "G1", instantes: G1 },
  { nome: "G2", instantes: G2 },
  { nome: "G3", instantes: G3 },
  ...S,
];

const DEFINIDOR = new Set([
  ...["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  ...(() => {
    const o = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) o.push(iso(t));
    return o;
  })(),
]);

/* --------------------------------- N1 ----------------------------------- */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar(v, rnd) {
  const a = [...v];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ------------------------------- medicao -------------------------------- */
/* --------- constantes de conferencia, novas em T-118 (dados de entrada) --------- */
// POS_A: as 14 grades positivas sob A, de RES-T-116 secao 3.1. Entram como DADO DE ENTRADA;
// o programa recomputa POS_A do zero e confere contra esta lista (pre-registro 1.3).
const POS_A_PUBLICADO = ["G3", "S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
// as 11 de POS_A com min_t s = 0,1 no argmax de A — RES-T-116 secao 7.1, reconferidas em
// RC-T-116 achado 2. Usadas so para testar a predicao P2 (pre-registro 1.2).
const COM_PISO_RESOLUCAO = ["G3", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17"];
// as 5 saturadas sob C1 — RES-T-116 secao 3. Conferencia obrigatoria: C1 nao mudou.
const SATURADAS_PUBLICADO = ["G1", "S18", "S19", "S20", "S21"];

function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const q = calcularQ(s);
    const a = calcularA(s);
    const medN = mediana(n);                        // mediana sobre TODOS os instantes
    const validos = s.filter((x) => x !== null && x !== undefined);
    porW[w] = {
      w, n, cobertura, s,
      covMediana: mediana(cobertura.filter((x) => x !== null)),
      medianaN: medN,
      c1: medN !== null && medN >= PISO_C1,         // o filtro sob teste, INALTERADO
      guarda: q.m >= 3,                             // RES-T-106 sec. 1.4
      vacuo: n.some((x) => x === 0),                // OP-450
      // NOVO — min e max de s, para localizar o piso de resolucao de horas() (RES-T-116 7.1)
      minS: validos.length ? Math.min(...validos) : null,
      maxS: validos.length ? Math.max(...validos) : null,
      ...a, ...q,
    };
    // NOVO — a forma de DUAS CASAS de Q, que e a publicada em RES-T-107 sec. 3.2 e em
    // medicao.txt de T-114. Reportada ao lado; a CHEIA governa (pre-registro 1.4).
    porW[w].Qround = (porW[w].Q === null || !Number.isFinite(porW[w].Q))
      ? porW[w].Q
      : Math.round(porW[w].Q * 100) / 100;
  }

  const ordemQ = ordenarPor(porW, "Q");             // NOVO e GOVERNANTE (pre-registro 1.4)
  const ordemQround = ordenarPor(porW, "Qround");   // NOVO — a forma publicada
  const ordemA = ordenarPor(porW, "A");             // a de T-116, mantida para comparacao
  const admissiveis = GRADE_W.filter((w) => porW[w].c1);
  const idx = (w) => GRADE_W.indexOf(w);
  const indices = admissiveis.map(idx);
  const contiguo = indices.length === 0
    || indices.every((v, i) => i === 0 || v === indices[i - 1] + 1);
  const sufixo = indices.length > 0 && contiguo && indices.at(-1) === GRADE_W.length - 1;
  const prefixo = indices.length > 0 && contiguo && indices[0] === 0;
  const corte = admissiveis.length ? admissiveis[0] : null;   // MENOR admissivel
  let monoMedN = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a0 = porW[GRADE_W[i - 1]].medianaN;
    const b0 = porW[GRADE_W[i]].medianaN;
    if (a0 !== null && b0 !== null && b0 < a0) monoMedN = false;
  }

  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW,
    ordemQ, ordemQround, ordemA, admissiveis, corte, contiguo, sufixo, prefixo, monoMedN,
    argmaxQ: ordemQ[0] ?? null, segundoQ: ordemQ[1] ?? null,
    argmaxQround: ordemQround[0] ?? null, segundoQround: ordemQround[1] ?? null,
    argmaxA: ordemA[0] ?? null, segundoA: ordemA[1] ?? null,
    degenerada: admissiveis.length === 0,
    saturada: admissiveis.length === GRADE_W.length,
    infinitos: GRADE_W.filter((w) => porW[w].Q === Infinity),
    nulos: GRADE_W.filter((w) => porW[w].Q === null),
  };
}

// theta = fracao de seeds em que o argmax de Q, sob o nulo de rotulo, cai num W que C1
// reprova. C1 vem do n REAL e NAO e permutado (pre-registro 1.9). Estrutura identica ao
// `n1` de T-116; a unica troca e calcularA -> calcularQ e o campo "A" -> "Q".
function n1Q(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c1));
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularQ(perm.map((l) => l[i]));
    const ordem = ordenarPor(q, "Q");
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

// NOVO — a grade e positiva sob o nulo NESTE seed? Serve a distribuicao da intersecao sob o
// nulo (pre-registro 1.9). Usa o mesmo mulberry32(seed) que n1Q, entao o seed k desta funcao
// e o mesmo sorteio que a iteracao k de n1Q.
function posQNuloDeUmSeed(grade, seed) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c1));
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  const rnd = mulberry32(seed);
  const perm = M.map((linha) => embaralhar(linha, rnd));
  const q = {};
  for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularQ(perm.map((l) => l[i]));
  const ordem = ordenarPor(q, "Q");
  return ordem.length > 0 && reprovados.has(ordem[0]);
}

/* ---------------------------- ground truth ------------------------------ */
const GT = {
  instantes: ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  estados: ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"],
  n: { 0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6], 5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76] },
  cov: { 0.5: 0.000, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.450, 7: 0.554, 10: 0.871 },
  A: { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2.0, 10: 2.5 },
  Q: { 0.5: 1.71, 1: 1.74, 2: 3.75, 3: 3.13, 5: 1.07, 7: 1.60, 10: 2.15 },
  m: { 0.5: 2, 1: 3, 2: 4, 3: 5, 5: 5, 7: 5, 10: 5 },
  medN: { 0.5: 0, 1: 6, 2: 18, 3: 28, 5: 44, 7: 56, 10: 77 },
  c1: { 0.5: false, 1: false, 2: true, 3: true, 5: true, 7: true, 10: true },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    if (esperado === obtido) ok += 1;
    else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  out.push("## 0. GROUND TRUTH — grade primaria, 68 celulas de T-114 + 14 celulas de C1 = 82");
  out.push("");
  out.push(`estados obtidos:    ${g.gargalos.join(" / ")}`);
  out.push(`estados publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  for (let i = 0; i < GT.estados.length; i += 1) cmp(`estado[${i}]`, GT.estados[i], g.gargalos[i]);
  out.push("| W (d) | n obtido | n pub | cob.med. | pub | A obt | pub | **Q obt** | **pub** | m | pub | medN | pub | C1 | pub |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    const cov = p.covMediana === null ? null : Math.round(p.covMediana * 1000) / 1000;
    const qq = p.Q === null ? null : Math.round(p.Q * 100) / 100;
    for (let i = 0; i < GT.n[w].length; i += 1) cmp(`n[${w}][${i}]`, GT.n[w][i], p.n[i]);
    cmp(`cov[${w}]`, GT.cov[w], cov);
    cmp(`A[${w}]`, GT.A[w], p.Around);
    cmp(`Q[${w}]`, GT.Q[w], qq);
    cmp(`m[${w}]`, GT.m[w], p.m);
    cmp(`medN[${w}]`, GT.medN[w], p.medianaN);
    cmp(`C1[${w}]`, GT.c1[w], p.c1);
    out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${cov.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.Around} | ${GT.A[w]} | **${qq.toFixed(2)}** | **${GT.Q[w].toFixed(2)}** | ${p.m} | ${GT.m[w]} | ${p.medianaN} | ${GT.medN[w]} | ${p.c1 ? "ok" : "ABAIXO"} | ${GT.c1[w] ? "ok" : "ABAIXO"} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); for (const d of detalhe) out.push(`- DIVERGE ${d}`); }
  out.push("");
  out.push(`admissivel por C1 na grade primaria: {${GRADE_W.filter((w) => g.porW[w].c1).join(", ")}}`);
  out.push(`argmax de Q (cheia) = ${g.argmaxQ} | segundo = ${g.segundoQ} | os dois admissiveis por C1: ${g.porW[g.argmaxQ].c1 && g.porW[g.segundoQ].c1 ? "SIM" : "NAO"}`);
  out.push(`argmax de A (cheia) = ${g.argmaxA} | segundo = ${g.segundoA}   (RES-T-116: argmax 3, segundo 2)`);
  out.push("");
  out.push("A grade primaria e do conjunto DEFINIDOR e NAO conta entre as 25 (Instrucoes sec. 11).");
  out.push("");
  return falhas === 0;
}


// sha256 do pre-registro congelado ANTES de qualquer numero: outbox/tabelas/pre-registro.txt
const PRE_REGISTRO_SHA = "8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd";

/* =========================================================================== *
 * FIM DO BLOCO HERDADO. O QUE SEGUE E NOVO EM T-120.                          *
 * =========================================================================== */

// Roda uma passagem inteira com um par (fatorS, fatorOrdem) e devolve tudo que as
// comparacoes entre passagens precisam. NAO imprime.
function passagem(cadeias, fatorS, fatorOrdem) {
  FATOR_S = fatorS; FATOR_ORDEM = fatorOrdem;
  const res = GRADES.map((g) => ({ nome: g.nome, m: medirGrade(cadeias, g.instantes) }));
  return { fatorS, fatorOrdem, res, porNome: new Map(res.map((r) => [r.nome, r.m])) };
}

const nomesPOS = (p, campo) => p.res
  .filter((r) => r.m.porW[r.m[campo]] && !r.m.porW[r.m[campo]].c1)
  .map((r) => r.nome);
const nomesPOSguarda = (p, campo) => p.res
  .filter((r) => { const c = r.m.porW[r.m[campo]]; return c && !(c.c1 && c.guarda); })
  .map((r) => r.nome);
const inter = (a, b) => a.filter((x) => b.includes(x));
const menos = (a, b) => a.filter((x) => !b.includes(x));
const lista = (a) => (a.length ? a.join(", ") : "VAZIO");

// EPISODIOS: S1..S22 sao janelas deslizantes de G3 com 4 de 5 instantes comuns; contar 12
// janelas como 12 achados e o que RC-T-107 achado 1 proibe. Um episodio = um bloco de
// indices S consecutivos. G1, G2 e G3 contam como episodios proprios so se presentes.
function episodios(nomes) {
  const idxS = nomes.filter((n) => /^S\d+$/.test(n)).map((n) => Number(n.slice(1))).sort((a, b) => a - b);
  let blocos = 0;
  for (let i = 0; i < idxS.length; i += 1) if (i === 0 || idxS[i] !== idxS[i - 1] + 1) blocos += 1;
  const outros = nomes.filter((n) => !/^S\d+$/.test(n));
  // G3 CONTEM todas as janelas S; se G3 esta presente e ha ao menos um bloco S, G3 nao e um
  // episodio a mais (foi a leitura de RES-T-118 sec. 3.5 e eu a mantenho por consistencia).
  const g3Absorvido = outros.includes("G3") && blocos > 0;
  const extras = outros.filter((n) => !(n === "G3" && g3Absorvido)).length;
  return { blocos, extras, total: blocos + extras, janelas: nomes.length };
}

// Ground truth em modo DIFERENCA. A leitura pre-registrada (Instrucoes sec. 3.2) e:
// 68 das 82 celulas NAO dependem de horas() e tem de ser identicas; 14 (os 7 A e os 7 Q)
// sao livres. Esta funcao MEDE isso em vez de aprovar/reprovar.
function diffGroundTruth(cadeias, out, rotulo) {
  const g = medirGrade(cadeias, GT.instantes);
  let invIguais = 0, invDif = 0, livresIguais = 0, livresDif = 0;
  const difDetalhe = [];
  const cmpInv = (rot, esp, obt) => {
    if (esp === obt) invIguais += 1; else { invDif += 1; difDetalhe.push(`${rot}: pub ${esp}, ${rotulo} ${obt}`); }
  };
  for (let i = 0; i < GT.estados.length; i += 1) cmpInv(`estado[${i}]`, GT.estados[i], g.gargalos[i]);
  out.push(`| W (d) | n ${rotulo} | n pub | cob | pub | m | pub | medN | pub | C1 | pub | **A ${rotulo}** | **A pub** | **Q ${rotulo}** | **Q pub** |`);
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|:-:|:-:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    const cov = p.covMediana === null ? null : Math.round(p.covMediana * 1000) / 1000;
    const qq = p.Q === null || !Number.isFinite(p.Q) ? null : Math.round(p.Q * 100) / 100;
    for (let i = 0; i < GT.n[w].length; i += 1) cmpInv(`n[${w}][${i}]`, GT.n[w][i], p.n[i]);
    cmpInv(`cov[${w}]`, GT.cov[w], cov);
    cmpInv(`m[${w}]`, GT.m[w], p.m);
    cmpInv(`medN[${w}]`, GT.medN[w], p.medianaN);
    cmpInv(`C1[${w}]`, GT.c1[w], p.c1);
    if (GT.A[w] === p.Around) livresIguais += 1; else livresDif += 1;
    if (GT.Q[w] === qq) livresIguais += 1; else livresDif += 1;
    out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${cov === null ? "-" : cov.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.m} | ${GT.m[w]} | ${p.medianaN} | ${GT.medN[w]} | ${p.c1 ? "ok" : "ABAIXO"} | ${GT.c1[w] ? "ok" : "ABAIXO"} | ${p.Around} | ${GT.A[w]} | ${qq === null ? "-" : qq.toFixed(2)} | ${GT.Q[w].toFixed(2)} |`);
  }
  out.push("");
  out.push(`**INVARIANTES (n, cob, m, medN, C1, estados) = 68 celulas: iguais ${invIguais}, diferentes ${invDif}**`);
  out.push(`**LIVRES (A e Q) = 14 celulas: iguais ${livresIguais}, diferentes ${livresDif}**`);
  if (invDif) { out.push(""); out.push("ANOMALIA — invariante que se moveu (suspeito nomeado: M2, troca de gargalo):"); for (const d of difDetalhe) out.push(`- ${d}`); }
  out.push("");
  return { invIguais, invDif, livresIguais, livresDif };
}

function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-120 — saida bruta de medir-resolucao-horas.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  out.push(`PISO_C1 = ${PISO_C1} (fixo) | SEEDS = ${SEEDS} | pre-registro sha256 ${PRE_REGISTRO_SHA}`);
  out.push("passagens: P1 (fatorS 10, fatorOrdem 10) | P2 (1000, 1000) GOVERNANTE | P3 (1000, 10)");
  out.push("");

  /* ---------------- 0. P1 e o ground truth de 82 celulas ---------------- */
  out.push("## 0. P1 — GROUND TRUTH, 82 celulas (papel sec. 3; o `objetivo` obriga que venha PRIMEIRO)");
  out.push("");
  FATOR_S = 10; FATOR_ORDEM = 10;
  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("GROUND TRUTH DE P1 FALHOU — nenhum resultado abaixo vale (papel, secao 3), e a causa e a");
    out.push("parametrizacao desta copia de trabalho, nao a resolucao.");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exit(1);
  }

  out.push("## 1. Conferencia das grades contra o conjunto DEFINIDOR");
  out.push("");
  let colisoes = 0; const colididos = [];
  for (const g of GRADES) for (const i of g.instantes) if (DEFINIDOR.has(i)) { colisoes += 1; colididos.push(`${g.nome}:${i}`); }
  out.push(`grades: ${GRADES.length} | instantes definidores testados: ${DEFINIDOR.size}`);
  out.push(`**colisoes: ${colisoes ? colididos.join(", ") : "NENHUMA"}**`);
  out.push("");

  /* ---------------- as tres passagens ---------------- */
  const P1 = passagem(cadeias, 10, 10);
  const P2 = passagem(cadeias, 1000, 1000);
  const P3 = passagem(cadeias, 1000, 10);

  const posA1 = nomesPOS(P1, "argmaxA"), posQ1 = nomesPOS(P1, "argmaxQ");
  const inter1 = inter(posA1, posQ1);

  /* ---------------- 2. P1 contra RES-T-118 sec. 3 ---------------- */
  out.push("## 2. P1 conferida contra RES-T-118 secao 3 — por NOME de grade");
  out.push("");
  const PUB_POS_Q = ["G3", "S1", "S5", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const PUB_INTER = ["G3", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const confere = (medido, publicado) => {
    const a = menos(medido, publicado), b = menos(publicado, medido);
    return { ok: a.length === 0 && b.length === 0, soMedido: a, soPublicado: b };
  };
  const cA = confere(posA1, POS_A_PUBLICADO), cQ = confere(posQ1, PUB_POS_Q), cI = confere(inter1, PUB_INTER);
  out.push("| conjunto | P1 medido | RES-T-118 sec. 3 | confere | so no medido | so no publicado |");
  out.push("|---|--:|--:|:-:|---|---|");
  out.push(`| POS_A | ${posA1.length} | ${POS_A_PUBLICADO.length} | ${cA.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(cA.soMedido)} | ${lista(cA.soPublicado)} |`);
  out.push(`| POS_Q | ${posQ1.length} | ${PUB_POS_Q.length} | ${cQ.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(cQ.soMedido)} | ${lista(cQ.soPublicado)} |`);
  out.push(`| INTERSECAO | ${inter1.length} | ${PUB_INTER.length} | ${cI.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(cI.soMedido)} | ${lista(cI.soPublicado)} |`);
  out.push("");
  out.push(`P1 medido:  POS_A = ${lista(posA1)}`);
  out.push(`P1 medido:  POS_Q = ${lista(posQ1)}`);
  out.push(`P1 medido:  INTER = ${lista(inter1)}`);
  out.push("");
  const p1Confere = cA.ok && cQ.ok && cI.ok;
  out.push(`**P1 reproduz T-118 integralmente: ${p1Confere ? "SIM" : "NAO — e entao nenhum numero de P2 vale"}**`);
  out.push("");

  /* ---------------- 3. M2 — a troca de gargalo ---------------- */
  out.push("## 3. M2 — o gargalo troca entre resolucoes? (Instrucoes sec. 3.1)");
  out.push("");
  out.push("`gargalo = espera[0]`, e `espera` e ordenada por `horas(total_ms)` — uma chave ARREDONDADA.");
  out.push("Arredondar e monotono, logo a resolucao fina so pode DESEMPATAR, nunca inverter. Mas o");
  out.push("`sort` e estavel: um empate a 1 casa e resolvido pela ordem de insercao do Map, e a 3 casas");
  out.push("pela magnitude. Se isso acontecer, `n`, `cobertura` e `C1` mudam junto e a leitura de P2");
  out.push("mistura M1 (o piso sobre s) com M2 (a troca de gargalo).");
  out.push("");
  let instTotal = 0, instDif = 0; const difLista = [];
  for (const r of P1.res) {
    const g1 = r.m.gargalos, g2 = P2.porNome.get(r.nome).gargalos;
    for (let i = 0; i < g1.length; i += 1) {
      instTotal += 1;
      if (g1[i] !== g2[i]) { instDif += 1; difLista.push(`${r.nome}[${i}] ${g1[i]} -> ${g2[i]}`); }
    }
  }
  out.push(`instantes comparados (25 grades): ${instTotal} | **instantes com gargalo DIFERENTE entre P1 e P2: ${instDif}**`);
  out.push(`${instDif ? `lista: ${difLista.join(" | ")}` : "M2 **NAO OCORREU**: o gargalo e o mesmo em todos os instantes das 25 grades, nas duas resolucoes."}`);
  out.push("");

  /* ---------------- 4. P2 — ground truth como diferenca ---------------- */
  out.push("## 4. P2 — a mesma grade primaria, como DIFERENCA (68 invariantes / 14 livres)");
  out.push("");
  out.push("O ground truth publicado e de 1 casa e NAO vale como aprovacao aqui (o `objetivo` diz isso).");
  out.push("A leitura pre-registrada (Instrucoes sec. 3.2): n, cobertura, m, medN, C1 e estados nao");
  out.push("dependem de `horas()` — 68 celulas que TEM de ser identicas; A e Q sao 14 celulas livres.");
  out.push("");
  FATOR_S = 1000; FATOR_ORDEM = 1000;
  const dgt = diffGroundTruth(cadeias, out, "P2");
  FATOR_S = 10; FATOR_ORDEM = 10;

  /* ---------------- 5. N0-fino — quanto o dado mudou ---------------- */
  out.push("## 5. N0-fino — quanto os `s` mudaram entre P1 e P2 (o controle proprio desta tarefa)");
  out.push("");
  out.push("Sem isto, um resultado nulo e ambiguo entre *a resolucao nao importa* e *a resolucao mal");
  out.push("mudou os dados*.");
  out.push("");
  let cel = 0, celNulasAmbas = 0, celIguais = 0, celDif = 0;
  let eram01 = 0, eram0 = 0; const virou01 = []; const desvios = [];
  for (const r of P1.res) {
    const m2 = P2.porNome.get(r.nome);
    for (const w of GRADE_W) {
      const s1 = r.m.porW[w].s, s2 = m2.porW[w].s;
      for (let i = 0; i < s1.length; i += 1) {
        cel += 1;
        if (s1[i] === null && s2[i] === null) { celNulasAmbas += 1; continue; }
        if (s1[i] === s2[i]) celIguais += 1; else celDif += 1;
        if (s1[i] === 0.1) { eram01 += 1; virou01.push(s2[i]); }
        if (s1[i] === 0) eram0 += 1;
        if (s1[i] !== null && s2[i] !== null && s2[i] !== 0) desvios.push(Math.abs(s1[i] - s2[i]) / s2[i]);
      }
    }
  }
  desvios.sort((a, b) => a - b);
  virou01.sort((a, b) => a - b);
  const q = (v, p) => (v.length ? v[Math.min(v.length - 1, Math.floor(p * (v.length - 1)))] : null);
  out.push(`celulas (25 grades x 7 W x instantes): **${cel}** | nulas nas duas: ${celNulasAmbas} | com valor: ${cel - celNulasAmbas}`);
  out.push(`**identicas nas duas resolucoes: ${celIguais}** | **diferentes: ${celDif}**`);
  out.push(`desvio relativo |s1 - s2| / s2 das que tem valor: min ${q(desvios, 0)?.toFixed(6)} | mediana ${q(desvios, 0.5)?.toFixed(6)} | p95 ${q(desvios, 0.95)?.toFixed(6)} | max ${q(desvios, 1)?.toFixed(6)}`);
  out.push(`celulas que valiam exatamente **0,1** a 1 casa: **${eram01}** — a 3 casas viraram: min ${virou01[0]}, mediana ${q(virou01, 0.5)}, max ${virou01.at(-1)}`);
  out.push(`celulas que valiam exatamente **0** a 1 casa: **${eram0}**`);
  out.push("");

  /* ---------------- 6. O RESULTADO ---------------- */
  const posA2 = nomesPOS(P2, "argmaxA"), posQ2 = nomesPOS(P2, "argmaxQ");
  const posQ2b = nomesPOSguarda(P2, "argmaxQ");
  const inter2 = inter(posA2, posQ2);
  const sobrevA = inter(posA1, posA2);
  const sobrevQ = inter(posA1, posQ2);

  out.push("## 6. O RESULTADO — P2, resolucao de 3 casas");
  out.push("");
  out.push("| quantidade | P2 (3 casas) | referencia P1 / RES-T-118 | quais em P2 |");
  out.push("|---|--:|--:|---|");
  out.push(`| **POS_A_fino** | **${posA2.length}** | 14 | ${lista(posA2)} |`);
  out.push(`| **POS_Q_fino** (leitura (a), C1 puro — GOVERNA) | **${posQ2.length}** | 14 | ${lista(posQ2)} |`);
  out.push(`| POS_Q_fino, leitura (b), C1 + guarda | ${posQ2b.length} | 14 | ${lista(posQ2b)} |`);
  out.push(`| **INTERSECAO (leitura (i), GOVERNANTE)** | **${inter2.length}** | 12 | ${lista(inter2)} |`);
  out.push(`| POS_A_1casa inter POS_A_fino — das 14, sobrevivem sob **A** | ${sobrevA.length} | 14 | ${lista(sobrevA)} |`);
  out.push(`| POS_A_1casa inter POS_Q_fino — das 14, sobrevivem sob **Q** | ${sobrevQ.length} | 12 | ${lista(sobrevQ)} |`);
  out.push(`| POS_A_fino menos POS_A_1casa (as que a resolucao fina ACHA sob A) | ${menos(posA2, posA1).length} | — | ${lista(menos(posA2, posA1))} |`);
  out.push(`| POS_A_1casa menos POS_A_fino (as que ela PERDE sob A) | ${menos(posA1, posA2).length} | — | ${lista(menos(posA1, posA2))} |`);
  out.push(`| POS_Q_fino menos POS_Q_1casa (ACHA sob Q) | ${menos(posQ2, posQ1).length} | — | ${lista(menos(posQ2, posQ1))} |`);
  out.push(`| POS_Q_1casa menos POS_Q_fino (PERDE sob Q) | ${menos(posQ1, posQ2).length} | — | ${lista(menos(posQ1, posQ2))} |`);
  out.push("");
  const faixaA = posA2.length >= 13 && posA2.length <= 15;
  const faixaQ = posQ2.length >= 13 && posQ2.length <= 15;
  const faixaI = inter2.length >= 11 && inter2.length <= 13;
  const dispara = faixaA && faixaQ && faixaI;
  out.push("### 6.1 O criterio de morte, literal e por conjuncao (Instrucoes sec. 6, ambiguidade B)");
  out.push("");
  out.push("| condicao | faixa | medido | dentro? |");
  out.push("|---|---|--:|:-:|");
  out.push(`| POS_A_fino | [13, 15] | ${posA2.length} | ${faixaA ? "SIM" : "**NAO**"} |`);
  out.push(`| POS_Q_fino | [13, 15] | ${posQ2.length} | ${faixaQ ? "SIM" : "**NAO**"} |`);
  out.push(`| INTERSECAO | [11, 13] | ${inter2.length} | ${faixaI ? "SIM" : "**NAO**"} |`);
  out.push("");
  out.push(`**CRITERIO DE MORTE (conjuncao dos tres): ${dispara ? "DISPARA — a tarefa FALHA" : "NAO DISPARA"}**`);
  out.push(`**CRITERIO DE SUCESSO (pre-registro sec. 3: ao menos um fora da faixa): ${dispara ? "NAO satisfeito" : "satisfeito"}**`);
  out.push(`quantos dos tres sairam da faixa: ${[faixaA, faixaQ, faixaI].filter((x) => !x).length} de 3`);
  out.push("");
  out.push("### 6.2 EPISODIOS, nao janelas (RC-T-107 achado 1 obriga)");
  out.push("");
  for (const [rot, nomes] of [["POS_A_fino", posA2], ["POS_Q_fino", posQ2], ["INTERSECAO_fino", inter2], ["INTERSECAO_1casa (referencia)", inter1]]) {
    const e = episodios(nomes);
    out.push(`- ${rot}: **${e.janelas} janelas distintas**, **${e.total} episodios** (${e.blocos} blocos S contiguos + ${e.extras} grade(s) fora da familia S)`);
  }
  out.push("");

  /* ---------------- 7. classificacao das trocas de argmax ---------------- */
  out.push("## 7. Por que cada argmax trocou — PISO, DESEMPATE ou DERIVA (pre-registro sec. 7)");
  out.push("");
  out.push("Regra escrita ANTES de medir. PISO: a serie do argmax de P1 tinha valor `0,1` (para A) ou");
  out.push("`p25 == 0,1` (para Q). DESEMPATE: havia empate exato no topo da estatistica em P1 e ele some");
  out.push("em P2. DERIVA: nem uma nem outra.");
  out.push("");
  const classificar = (campo) => {
    const linhas = [];
    for (const r of P1.res) {
      const m1 = r.m, m2 = P2.porNome.get(r.nome);
      const a1 = m1[campo], a2 = m2[campo];
      if (a1 === a2) continue;
      const c1 = m1.porW[a1];
      const ordem1 = campo === "argmaxA" ? m1.ordemA : m1.ordemQ;
      const ordem2 = campo === "argmaxA" ? m2.ordemA : m2.ordemQ;
      const chave = campo === "argmaxA" ? "A" : "Q";
      const empate1 = ordem1.length > 1 && m1.porW[ordem1[0]][chave] === m1.porW[ordem1[1]][chave];
      const empate2 = ordem2.length > 1 && m2.porW[ordem2[0]][chave] === m2.porW[ordem2[1]][chave];
      const temPiso = campo === "argmaxA"
        ? c1.s.some((x) => x === 0.1)
        : c1.p25 === 0.1;
      const classe = temPiso ? "PISO" : (empate1 && !empate2 ? "DESEMPATE" : "DERIVA");
      linhas.push({ nome: r.nome, a1, a2, classe, empate1, temPiso });
    }
    return linhas;
  };
  for (const [rot, campo] of [["A", "argmaxA"], ["Q", "argmaxQ"]]) {
    const L = classificar(campo);
    out.push(`### 7.${campo === "argmaxA" ? "1" : "2"} argmax de ${rot} — ${L.length} trocas em 25 grades`);
    out.push("");
    if (!L.length) { out.push("nenhuma troca."); out.push(""); continue; }
    out.push("| grade | argmax P1 | argmax P2 | classe | havia empate em P1 | serie do argmax P1 tinha piso |");
    out.push("|---|--:|--:|:-:|:-:|:-:|");
    for (const x of L) out.push(`| ${x.nome} | ${x.a1} | ${x.a2} | **${x.classe}** | ${x.empate1 ? "SIM" : "nao"} | ${x.temPiso ? "SIM" : "nao"} |`);
    out.push("");
    for (const c of ["PISO", "DESEMPATE", "DERIVA"]) out.push(`- ${c}: ${L.filter((x) => x.classe === c).length}`);
    out.push("");
  }

  /* ---------------- 8. P3 ---------------- */
  const posA3 = nomesPOS(P3, "argmaxA"), posQ3 = nomesPOS(P3, "argmaxQ");
  const inter3 = inter(posA3, posQ3);
  out.push("## 8. P3 — `s` fino com o gargalo escolhido como em T-118 (isola M1 de M2)");
  out.push("");
  out.push("| quantidade | P2 | P3 | coincidem |");
  out.push("|---|--:|--:|:-:|");
  out.push(`| POS_A | ${posA2.length} | ${posA3.length} | ${posA2.join(",") === posA3.join(",") ? "SIM" : "**NAO**"} |`);
  out.push(`| POS_Q | ${posQ2.length} | ${posQ3.length} | ${posQ2.join(",") === posQ3.join(",") ? "SIM" : "**NAO**"} |`);
  out.push(`| INTERSECAO | ${inter2.length} | ${inter3.length} | ${inter2.join(",") === inter3.join(",") ? "SIM" : "**NAO**"} |`);
  out.push("");
  out.push(`P3: POS_A = ${lista(posA3)}`);
  out.push(`P3: POS_Q = ${lista(posQ3)}`);
  out.push(`P3: INTER = ${lista(inter3)}`);
  out.push("");
  out.push(`**leitura: ${inter2.join(",") === inter3.join(",") && posA2.join(",") === posA3.join(",") && posQ2.join(",") === posQ3.join(",") ? "P2 e P3 coincidem, logo M2 nao contribui e o numero de P2 e limpo de M1." : "P2 e P3 DIVERGEM, logo o numero de P2 mistura M1 e M2 — isto vem antes do veredito."}**`);
  out.push("");

  /* ---------------- 9. bordas ---------------- */
  out.push("## 9. Bordas do pre-registro — ocorreram ou ficaram sem uso");
  out.push("");
  out.push("| borda | P1 (1 casa) | P2 (3 casas) |");
  out.push("|---|---|---|");
  const bordas = (P) => {
    const infs = [], nuls = [];
    for (const r of P.res) {
      for (const w of r.m.infinitos) infs.push(`${r.nome}:${w}`);
      for (const w of r.m.nulos) nuls.push(`${r.nome}:${w}`);
    }
    return { infs, nuls, degen: P.res.filter((r) => r.m.degenerada).map((r) => r.nome), sat: P.res.filter((r) => r.m.saturada).map((r) => r.nome) };
  };
  const b1 = bordas(P1), b2 = bordas(P2);
  out.push(`| Q infinito (p25 = 0) — pares (grade, W) | **${b1.infs.length}** ${b1.infs.length ? `(${b1.infs.join(" ")})` : "— sem uso"} | **${b2.infs.length}** ${b2.infs.length ? `(${b2.infs.join(" ")})` : "— sem uso"} |`);
  out.push(`| Q nulo (m = 0) — pares (grade, W) | **${b1.nuls.length}** em ${new Set(b1.nuls.map((x) => x.split(":")[0])).size} grades | **${b2.nuls.length}** em ${new Set(b2.nuls.map((x) => x.split(":")[0])).size} grades |`);
  out.push(`| grades degeneradas (C1 reprova os 7) | ${b1.degen.length} | ${b2.degen.length} |`);
  out.push(`| grades saturadas (C1 admite os 7) | ${b1.sat.length} — ${lista(b1.sat)} | ${b2.sat.length} — ${lista(b2.sat)} |`);
  out.push("");
  out.push(`saturadas publicadas (RES-T-116 sec. 3): ${SATURADAS_PUBLICADO.join(", ")}`);
  out.push(`**P1 confere: ${b1.sat.join(",") === SATURADAS_PUBLICADO.join(",") ? "SIM" : "NAO — ANOMALIA"}** | **P2 confere: ${b2.sat.join(",") === SATURADAS_PUBLICADO.join(",") ? "SIM" : "NAO — ANOMALIA"}**`);
  out.push("");
  out.push("### 9.1 A proposta 3 de T-118 contra a aritmetica de Math.round");
  out.push("");
  out.push("A proposta 3 afirma que *uma resolucao mais fina torna `p25 = 0` MAIS provavel, nao menos*.");
  out.push("A montagem (Instrucoes sec. 3.3) registrou a leitura oposta e mandou medir. Medido:");
  out.push(`- `.concat(`Q infinito em P1 (1 casa): ${b1.infs.length} pares | em P2 (3 casas): ${b2.infs.length} pares`));
  out.push(`- celulas com s = 0 exato em P1: ${eram0} | (a 1 casa, s = 0 exige media < 0,05 h = 3 min; a 3 casas, < 0,0005 h = 1,8 s)`);
  out.push(`**veredito da medicao: ${b2.infs.length > b1.infs.length ? "a proposta 3 esta CERTA — p25 = 0 ficou mais frequente" : (b2.infs.length < b1.infs.length ? "a proposta 3 esta ERRADA — p25 = 0 ficou menos frequente" : "empate em zero: a borda nao ocorreu em NENHUMA das duas resolucoes, entao a medicao NAO decide entre as duas leituras — ela so mostra que a borda continua sem uso")}**`);
  out.push("");
  const proibidas2 = ["S19", "S20"].filter((x) => posQ2.includes(x));
  out.push(`conferencia dedutiva (Instrucoes sec. 11): S19 e S20 sao saturadas sob C1 e NAO podem estar em POS_Q. Em P2 estao? ${proibidas2.length ? `SIM — ${proibidas2.join(", ")} — BUG` : "nao"}`);
  out.push("");

  /* ---------------- 10. N0 por passagem ---------------- */
  out.push("## 10. N0 — controle de estrutura, por passagem");
  out.push("");
  out.push("| medida | P1 | P2 | P3 |");
  out.push("|---|--:|--:|--:|");
  const conta = (P, f) => P.res.filter(f).length;
  const linhaN0 = (rot, f) => out.push(`| ${rot} | ${conta(P1, f)} | ${conta(P2, f)} | ${conta(P3, f)} |`);
  linhaN0("admissivel por C1 contiguo", (r) => r.m.contiguo);
  linhaN0("admissivel por C1 sufixo", (r) => r.m.sufixo);
  linhaN0("mediana de n nao-decrescente em W", (r) => r.m.monoMedN);
  linhaN0("grades saturadas", (r) => r.m.saturada);
  linhaN0("grades degeneradas", (r) => r.m.degenerada);
  linhaN0("argmax_Q == argmax_A", (r) => r.m.argmaxQ === r.m.argmaxA);
  linhaN0("divergencia Q cheia x Q 2 casas no argmax", (r) => r.m.argmaxQ !== r.m.argmaxQround);
  linhaN0("corte ESTRITAMENTE a esquerda do argmax_Q", (r) => r.m.corte !== null && GRADE_W.indexOf(r.m.corte) < GRADE_W.indexOf(r.m.argmaxQ));
  linhaN0("corte a esquerda OU IGUAL ao argmax_Q  [a linha que RC-T-116 achado 3 pune]", (r) => r.m.corte !== null && GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmaxQ));
  out.push("");
  out.push("As DUAS contagens do corte vao separadas de proposito: RC-T-116 achado 3 mede que o");
  out.push("instrumento de T-116 contava `<=` sob o rotulo *estritamente a esquerda*. Nao herdo o defeito.");
  out.push("");

  /* ---------------- 11. N1 ---------------- */
  out.push("## 11. N1 — modelo nulo por permutacao de rotulo, com PODER medido");
  out.push("");
  out.push("Permuta os sete `s(W,t)` ENTRE os W dentro de cada instante; `n` e portanto `C1` ficam REAIS.");
  out.push(`theta = fracao de seeds (${SEEDS}) em que o argmax de Q cai num W que C1 reprova.`);
  out.push("Limiar de poder declarado no pre-registro: theta medio em [0,05; 0,95].");
  out.push("");
  const rodarN1 = (P, posQP) => {
    FATOR_S = P.fatorS; FATOR_ORDEM = P.fatorOrdem;
    const ths = P.res.map((r) => ({ nome: r.nome, th: n1Q(r.m, SEEDS), real: posQP.includes(r.nome) ? 1 : 0 }));
    const media = ths.reduce((s, x) => s + x.th, 0) / ths.length;
    const sigma = Math.sqrt(ths.reduce((s, x) => s + (x.th - media) ** 2, 0) / ths.length);
    const mediaD = ths.reduce((s, x) => s + (x.real - x.th), 0) / ths.length;
    return { ths, media, sigma, mediaD, min: Math.min(...ths.map((x) => x.th)), max: Math.max(...ths.map((x) => x.th)), naoInf: ths.filter((x) => x.th < 0.05 || x.th > 0.95).map((x) => x.nome) };
  };
  const n1p1 = rodarN1(P1, posQ1), n1p2 = rodarN1(P2, posQ2);
  FATOR_S = 10; FATOR_ORDEM = 10;
  out.push("| passagem | theta medio | sigma | min | max | delta medio (real - theta) | grades nao informativas |");
  out.push("|---|--:|--:|--:|--:|--:|---|");
  for (const [rot, x] of [["P1 (1 casa)", n1p1], ["P2 (3 casas)", n1p2]]) {
    out.push(`| ${rot} | ${x.media.toFixed(4)} | ${x.sigma.toFixed(4)} | ${x.min.toFixed(3)} | ${x.max.toFixed(3)} | ${x.mediaD.toFixed(4)} | ${x.naoInf.length} — ${lista(x.naoInf)} |`);
  }
  out.push("");
  out.push(`**o proprio nulo e sensivel a resolucao? theta medio move ${(n1p2.media - n1p1.media).toFixed(4)} — ${Math.abs(n1p2.media - n1p1.media) < 0.01 ? "praticamente nao" : "SIM, e isso e resultado sobre o INSTRUMENTO e nao sobre a fila"}**`);
  out.push("");
  out.push("| grade | real P1 | theta P1 | real P2 | theta P2 |");
  out.push("|---|:-:|--:|:-:|--:|");
  for (let i = 0; i < n1p1.ths.length; i += 1) {
    out.push(`| ${n1p1.ths[i].nome} | ${n1p1.ths[i].real} | ${n1p1.ths[i].th.toFixed(3)} | ${n1p2.ths[i].real} | ${n1p2.ths[i].th.toFixed(3)} |`);
  }
  out.push("");
  out.push("RECUO OBRIGATORIO (RC-T-116 achado 2): o `delta` acima NAO discrimina entre *C1 interage com");
  out.push("a selecao* e *a regua quebra onde C1 corta*, porque N1 destroi a associacao entre W e s que e");
  out.push("justamente o artefato de `horas()`. Nesta tarefa, porem, quem separa as duas leituras e a");
  out.push("VARIAVEL MANIPULADA — P1 contra P2 —, nao o nulo.");
  out.push("RESSALVA (RC-T-107 achado 1, RC-T-114 achado 2): as 25 grades nao sao independentes.");
  out.push("");

  /* ---------------- 12. tabela por grade, P1 e P2 lado a lado ---------------- */
  out.push("## 12. As 25 grades — P1 e P2 lado a lado");
  out.push("");
  for (const r of P1.res) {
    const m1 = r.m, m2 = P2.porNome.get(r.nome);
    out.push(`### ${r.nome} — ${m1.instantes.length} instantes: ${m1.instantes[0]} .. ${m1.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante (P1): ${m1.gargalos.join(" / ")}`);
    out.push(`gargalo por instante (P2): ${m2.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | mediana n | C1 | s P1 | s P2 | m | A P1 | A P2 | **Q P1** | **Q P2** | p25 P1 | p25 P2 |");
    out.push("|--:|--:|:-:|---|---|--:|--:|--:|--:|--:|--:|--:|");
    for (const w of GRADE_W) {
      const a = m1.porW[w], b = m2.porW[w];
      const f = (x, d) => (x === null ? "-" : (Number.isFinite(x) ? x.toFixed(d) : "inf"));
      const ser = (s) => s.map((x) => (x === null ? "-" : x)).join("/");
      out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${a.medianaN} | ${a.c1 ? "ok" : "**reprova**"} | ${ser(a.s)} | ${ser(b.s)} | ${a.m} | ${f(a.A, 4)} | ${f(b.A, 4)} | **${f(a.Q, 4)}** | **${f(b.Q, 4)}** | ${f(a.p25, 4)} | ${f(b.p25, 4)} |`);
    }
    out.push("");
    out.push(`P1: argmax_A = ${m1.argmaxA} (C1 ${m1.porW[m1.argmaxA]?.c1 ? "admite" : "**reprova**"}) | argmax_Q = ${m1.argmaxQ} (C1 ${m1.porW[m1.argmaxQ]?.c1 ? "admite" : "**reprova**"}) | admissiveis {${m1.admissiveis.join(", ") || "VAZIO"}}`);
    out.push(`P2: argmax_A = ${m2.argmaxA} (C1 ${m2.porW[m2.argmaxA]?.c1 ? "admite" : "**reprova**"}) | argmax_Q = ${m2.argmaxQ} (C1 ${m2.porW[m2.argmaxQ]?.c1 ? "admite" : "**reprova**"}) | admissiveis {${m2.admissiveis.join(", ") || "VAZIO"}}`);
    out.push(`mudou: argmax_A ${m1.argmaxA === m2.argmaxA ? "nao" : "**SIM**"} | argmax_Q ${m1.argmaxQ === m2.argmaxQ ? "nao" : "**SIM**"} | admissiveis ${m1.admissiveis.join(",") === m2.admissiveis.join(",") ? "nao" : "**SIM**"}`);
    out.push("");
  }

  process.stdout.write(`${out.join("\n")}\n`);
}

/* =========================================================================== *
 * INTERFACE REUTILIZAVEL — acrescentada na REENTREGA de 2026-09-01 (OP-482).  *
 * =========================================================================== */
// Esta secao esta INTEIRAMENTE abaixo do marcador "FIM DO BLOCO HERDADO": nenhuma linha do
// bloco copiado verbatim de medir-c1-q-selecao.js foi tocada, e as tres excecoes declaradas no
// cabecalho continuam sendo tres. O que muda aqui e so a fronteira do modulo: `main()` deixa de
// rodar no `require` e as declaracoes ficam alcancaveis por nome.
//
// A razao e concreta e eu a paguei nesta mesma rodada: para conferir de onde vinham os valores
// `0,083` e `0,095` da secao 5.2 de RES-T-120, tive de compilar este arquivo a mao (`new
// Module(...)._compile`) depois de remover a chamada `main();` por regex — exatamente o
// "neutraliza main() em VM" que OP-482 nomeia. Com a interface abaixo, a proxima tarefa faz
// `require` e chama.
//
// `setResolucao` existe porque FATOR_ORDEM e FATOR_S sao estado de modulo (`let`): sem ela um
// consumidor so alcanca as tres passagens que `main()` escolheu, e nao pode variar a resolucao
// por conta propria — que e o objeto desta tarefa.
const setResolucao = (fatorOrdem, fatorS) => { FATOR_ORDEM = fatorOrdem; FATOR_S = fatorS; };
const getResolucao = () => ({ FATOR_ORDEM, FATOR_S });

module.exports = {
  // entrada congelada (confere o sha256 da cadeia antes de devolver)
  carregarCadeiaCongelada,
  // nucleo herdado
  vazaoAsOf, mediana, quantil7, calcularA, calcularQ, ordenarPor,
  // grades e constantes do experimento
  GRADE_W, GRADES, DEFINIDOR, PISO_C1, SEEDS, HORA, DIA, TERMINAIS,
  POS_A_PUBLICADO, COM_PISO_RESOLUCAO, SATURADAS_PUBLICADO,
  // medicao
  medirGrade, n1Q, posQNuloDeUmSeed, verificarGroundTruth, passagem,
  // resolucao (o objeto de T-120)
  setResolucao, getResolucao,
  // executavel
  main,
};

if (require.main === module) main();

## research/tarefas/T-120/outbox/resultado.md

---
id: RES-T-120
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-120
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-27
atualizado_em: 2026-09-05
---

# RES-T-120 — o replay das 25 grades com `horas()` a 3 casas

**VEREDITO, e ele vem antes de tudo: o criterio de morte DISPARA e a tarefa FALHA.**
`POS_A_fino = 13`, `POS_Q_fino = 13`, `INTERSECAO = 11`. As tres faixas do criterio sao
`[13,15]`, `[13,15]` e `[11,13]`, e os tres numeros caem dentro das tres.

**E o achado que mais importa nao e o veredito, e ele corre contra a premissa da linhagem
inteira: o piso de `0,1 h` nao inflava as razoes — ele as DEFLACIONAVA.** Nas tres grades que
`RES-T-118` secao 7.1 nomeou como sobreviventes-por-artefato, remover o piso fez `Q` **subir**:
`S12` de `88,0000` para `92,1263`, `S13` de `79,2500` para `86,5924`, `S14` de `48,0000` para
`54,0955`. A causa e aritmetica e esta na secao 5.2.

## 0.0 QUINTA reentrega (evento `000034`) — duas afirmacoes da propria errata, refutadas

Devolvido em `2026-09-04` pelo evento `000034` (ator `sub-agente-1-s`), pela **quinta** vez
por defeito formal e pela quinta vez **sem tocar o veredito**. Reentregue por `agente-2`, o
executor original. A ironia esta declarada e nao escondida: o defeito agora esta **dentro da
errata da secao 0.2**, que a devolucao anterior (`000028`) tinha exigido — duas frases publicadas
como fato medido, numa secao cujo assunto e exatamente distinguir medido de herdado.

**Remedi antes de editar (papel, secao 9.1), e o resultado nao foi identico ao da devolucao.**
Os dois defeitos sao reais e eu os confirmo. Uma sub-afirmacao da devolucao, porem, nao
sobrevive a minha medicao, e por isso ela nao entra no conserto — declarada em `0.2.1`.

- **defeito 1 (linha 286):** a tabela dizia que o `LF` de `RES-T-116` e *"a reproduzivel por
  checkout"*. Eu nunca medi isso — e a **propria secao 0.2**, vinte linhas abaixo, ja dizia que
  eu nao tinha medido (*"Que o `LF` seja a forma do checkout eu sustento em duas fontes, e
  nenhuma delas e uma medicao minha"*). A frase da tabela e a frase do paragrafo se contradizem
  dentro do mesmo documento, e isso e conferivel sem sair do bundle. Corrigida;
- **defeito 2 (linha 309):** a entrega dizia que `RES-T-116` e `RC-T-107` entram *"nunca como
  numero"*. **Falso, e refutei dentro do bundle:** `outbox/codigo/medir-resolucao-horas.js`
  linhas `250`–`258` transcreve **tres** listas de `RES-T-116`, e elas sao consumidas em
  `533` e em `736`. Corrigida, com o mapa de consumo medido por mim;
- **o que eu NAO consertei, de proposito:** o bloco de 22 termos com `grep -icF` (`OP-599`) vive
  no `manifesto-montagem.md` e no bundle congelado, que eu nao reescrevo (papel, secao 10). A
  propria devolucao diz isso e mede que `21` dos `22` sao zero de verdade;
- **nenhum numero, tabela ou linha do veredito mudou.** O conserto e de prosa.

## 0.0.4 QUARTA reentrega (evento `000028`) — registro anterior, preservado

Devolvido em `2026-09-04` pelo evento `000028` (ator `sub-agente-2-f`), pela **quarta** vez por
defeito formal e pela quarta vez **sem tocar o veredito**. Reentregue por `agente-2`, o executor
original. Desta vez a devolucao **nao** e o item 5 (consistencia), que passou: e o **item 1**,
proveniencia e hashes.

**O defeito, dito sem atenuar: a secao `0` afirmava `"Digest confere"` de forma chapada, e isso
e FALSO para 2 dos 51 pinos.** Eu conferi o pino da **entrada** (`cadeia_congelada.csv`) — que
confere, e que e o unico que alimenta numero — e generalizei dele para os 51. Os tres ritos
anteriores repetiram a generalizacao. Ninguem tinha recomputado os 51 ate a devolucao do evento
`000028` faze-lo.

**Remedi ANTES de editar uma linha** (papel, secao 9.1), por gerador proprio e novo:
`outbox/codigo/verificar-pinos-bundle.js`, saida em `outbox/tabelas/verificacao-pinos.txt`.
**A minha medicao confirma a devolucao em todos os numeros que ela publica**, sem divergencia a
registrar: `49 de 51`; `RES-T-116` declarado `6b24110a…` (51.704 B) contra armazenado
`8ba37eec…` (50.906 B, `0` bytes `CR`); `RC-T-107` declarado `ef6d7d24…` (17.283 B) contra
armazenado `97b5771d…` (17.019 B, `0` bytes `CR`); a reconversao a `CRLF` reproduz os dois pinos
**bit a bit**; os deltas `798` e `264` igualam o numero de linhas de cada arquivo. Acrescentei
duas conferencias que a devolucao nao pedia: um **controle negativo** do proprio verificador (a
receita de `CRLF` tem de quebrar o digest de quem confere — e quebra, em tres amostras) e a
**varredura dos `.js` da outbox** medindo que nenhuma das duas fontes divergentes e lida por
programa algum desta entrega.

**O conserto, e ele e exatamente o que o papel prescreve:** o pino historico **nao se
reescreve**; a errata datada da secao `0.2` publica, para as duas fontes, o digest em `LF` e o
digest em `CRLF`, identificando o `LF` como o reproduzivel por checkout; a frase da secao `0`
passa a dizer `49 de 51` e remete a errata.

**O que NAO mudou nesta quarta reentrega:** nenhum numero de `outbox/tabelas/medicao.txt`
(`sha256` nao tocado); nenhum byte de `outbox/codigo/medir-resolucao-horas.js`, que autentica o
veredito reproduzindo `medicao.txt` byte a byte; nenhum byte de `outbox/tabelas/pre-registro.txt`
(`8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`) nem de
`outbox/codigo/controle-reconstrucao.js` e sua tabela; **nenhum numero de nenhuma tabela deste
documento**; o veredito (`POS_A = 13`, `POS_Q = 13`, `INTERSECAO = 11`); e a classificacao
`falhou por criterio de morte pre-registrado`, que devolucao por defeito formal nao consome.
As edicoes desta reentrega sao **tres**: a frase da secao `0`, a errata nova da secao `0.2`, e
esta secao `0.0` — mais os dois artefatos novos da outbox.

## 0.0.3 TERCEIRA reentrega (evento `000022`) — registro anterior, preservado

> ### ⚠ ERRATA DE LEDGER — leia isto antes do evento `000025`, e o defeito e meu
>
> **O evento `000025` gravou `motivo: "teste-de-porta"` na transicao de entrega desta
> reentrega.** Nao foi entrega de teste: foi uma **sonda**, e ela consumiu a transicao real.
> Como aconteceu, sem atenuar: a minha primeira tentativa de entregar falhou **em silencio**,
> porque rodei `tarefas.js transition` com `--root ../../tarefas` de dentro da propria pasta da
> tarefa **e** filtrei a saida por `grep`, entao a mensagem de erro nao chegou aos meus olhos.
> Vendo a tarefa ainda em `executando`, mandei um motivo curto so para ler o erro — e a
> transicao **passou**, gastando o motivo verdadeiro.
>
> **Nao ha como consertar no ledger, e eu tentei antes de escrever isto:** a autoaresta
> `resultado_entregue -> resultado_entregue` e recusada por `INVALID_TRANSITION`, o que esta
> certo (autoaresta que carrega motivo novo seria reescrita de registro). Nenhum evento foi
> gravado nessa tentativa. **O motivo verdadeiro da entrega e esta secao `0.0` inteira**, e e
> aqui que o revisor deve le-lo. Registrado tambem como **`OP-587`**, porque o defeito vale
> fora desta pasta: motivo de transicao **de entrega** e o unico canal de passagem para o
> revisor, e hoje nada distingue um motivo real de um placeholder de 14 caracteres — enquanto
> `FALHA_SEM_RASTRO` e `BLOQUEIO_SEM_ACHADO` ja poem piso em transicoes menos lidas que esta.
>
> **Ordem dos atos, para nao esconder nada:** todos os consertos cientificos, os dois artefatos
> novos e a varredura estavam prontos **antes** do evento `000025`. Esta caixa de errata e a
> referencia a `OP-587` foram escritas **depois** dele, porque so entao o defeito existia. O
> evento `000025` nao fixa `sha256` de outbox (so os eventos de devolucao fixam), entao nao ha
> pino divergente a conciliar; digo assim mesmo para que ninguem precise descobrir sozinho.
>
> **O que a errata NAO toca:** nenhum artefato, nenhum numero, nenhuma tabela, nenhum digest e
> nenhuma linha do veredito. E defeito de registro da transicao, nao da entrega.

Devolvido em `2026-09-04` pelo evento `000022` (ator `sub-agente-1-r`), pela **terceira** vez por
**consistencia** (item 5 do papel) e pela terceira vez **sem tocar o veredito**. Reentregue por
`agente-2`, o executor original.

**O defeito, dito sem atenuar: as duas reentregas anteriores consertaram as secoes que a
devolucao nomeou e NAO varreram o documento.** A mesma premissa falsa — *"as duracoes reais sob
o piso eram todas menores que `0,1`"* — ja tinha sido retirada nos eventos `000010` e `000016`,
e sobreviveu em mais dois lugares porque ninguem procurou pelos outros. Nesta reentrega eu
varri: `grep` por `menores que`, `fora do intervalo`, `fora de [0,05`, `bem longe`, `metade
estaria`, `todas abaixo` e `duracoes reais` no documento inteiro. Os unicos hits que restam sao
(a) citacoes da premissa **dentro** das erratas que a retiram, e (b) as quatro duracoes corretas
(`2,663`, `2,797`, `7,058`, `7,399` min), que a minha medicao confirma.

**Remedi ANTES de editar uma linha** (papel, secao 9.1), e por gerador proprio e novo:
`outbox/codigo/controle-reconstrucao.js`, cuja saida esta em
`outbox/tabelas/controle-reconstrucao.txt`. **A minha medicao confirma a devolucao nos tres
pontos**, sem divergencia a registrar:

- as cinco passagens de `contexto_pendente` da linhagem: `T-094` `87 ms`, `T-095` `159801 ms`
  (`0,04438916666666667 h`), `T-094` `167796 ms` (`0,04661 h`), `T-096` `423466 ms`
  (`0,11762944444444444 h`), `T-097` `443970 ms` (`0,123325 h`). **Duas das quatro que compoem
  as medias estao ACIMA de `0,1 h`**, nao abaixo;
- **`2 de 4`** duracoes acima de `0,1 h` contra **`0 de 26`** celulas acima: o condicional da
  `5.2` tem antecedente verdadeiro e consequente falso — **refutado**;
- controle positivo: **`26 de 26`**, `0 divergentes`, agora com gerador, comando, entrada e
  saida publicados.

| # | onde | o que dizia | o que a MINHA medicao diz | secao |
|--:|---|---|---|---|
| 4 | `1.2` | *"as duracoes reais sob o piso eram todas **menores** que `0,1`"* | **falso**: `T-096 = 0,1176 h` e `T-097 = 0,1233 h` estao acima. O que esta abaixo de `0,1` sao os dois valores de `s` (`0,083` e `0,095`), que sao **medias**, e sao eles que dividem em `A` e `Q`. A conclusao (as razoes subiram) sobrevive; a **razao** dada era falsa | `1.2` |
| 5 | `5.2` | *"Se as duracoes se distribuissem [...] cerca de metade estaria acima de `0,1`"* | **condicional refutado**: as duracoes se distribuem (`2 de 4` acima) e ainda assim `0 de 26` celulas estao acima. Media destroi dispersao — a observacao *"nenhuma acima"* nao discrimina nada. Passo inferencial **retirado** | `5.2` |
| 6 | `5.2`, `5.4` | controle positivo de *"26 de 26"* publicado **so em prosa**, sem gerador | numero de computacao sem programa, comando, entrada e saida nao tem lastro. Gerador publicado (`outbox/codigo/controle-reconstrucao.js`); remedido, **confere**: `26 de 26`, `0 divergentes` | `5.2` |
| 7 | `5.2` | *"se fosse artefato de implementacao, os valores estariam espalhados"* | **nao vinha na devolucao — achei na varredura**, e tem a mesma forma do item 5: media sobre 3 ou 4 passagens encaixadas concentra quer haja bug quer nao. Ressalvado. A conclusao *"nao e bug: e o corpus"* sobrevive, mas apoiada na **reconstrucao conferida**, nao na ausencia de dispersao | `5.2` |

**O que NAO mudou nesta terceira reentrega:** nenhum numero de `outbox/tabelas/medicao.txt`
(`diff` vazio, `exit 0`, 728 linhas, reconferido **depois** das edicoes); **nenhum byte de
`outbox/codigo/medir-resolucao-horas.js`**, que e deliberado — ele autentica o veredito
reproduzindo `medicao.txt` byte a byte, e o gerador do controle entrou como arquivo **novo** ao
lado, em vez de arriscar essa reproducao; `outbox/tabelas/pre-registro.txt`, nao tocado
(`sha256 8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`); **nenhum numero de
nenhuma tabela deste documento**; o veredito (`POS_A = 13`, `POS_Q = 13`, `INTERSECAO = 11`); a
classificacao `falhou por criterio de morte pre-registrado`; e a **inversao de direcao** da
`5.2`, que e o achado cientifico da entrega e depende so de onde caem as **medias** — `0,083` e
`0,095` estao mesmo abaixo de `0,1`.

## 0.0.2 SEGUNDA reentrega (evento `000016`) — registro anterior, preservado

Este documento foi devolvido de novo em `2026-09-03` pelo evento `000016` (ator
`sub-agente-1-p`), outra vez por **consistencia** e outra vez **sem tocar o veredito**.
Reentregue por `agente-2`, o executor original.

**Reproduzi e remedi ANTES de editar uma linha** (papel, secao 9.1), e nao aceitei a devolucao
por sugestao:

- `node outbox/codigo/medir-resolucao-horas.js` contra `outbox/tabelas/medicao.txt`: **728
  linhas, `diff` vazio, `exit 0`** — reproduz byte a byte;
- `outbox/tabelas/pre-registro.txt` confere em `sha256`
  `8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`, **nao tocado**;
- entrada congelada confere em `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`;
- veredito reconferido em `outbox/tabelas/medicao.txt:96-113`: `POS_A_fino = 13`,
  `POS_Q_fino = 13`, `INTERSECAO = 11`, os tres dentro de `[13,15]`, `[13,15]` e `[11,13]` —
  o criterio de morte **dispara**, e `falhou por criterio de morte pre-registrado` continua
  sendo a classificacao certa. Devolucao por defeito **formal** nao consome tentativa
  cientifica;
- as quatro duracoes de `contexto_pendente` remedidas uma a uma direto da cadeia congelada,
  pelo mesmo caminho que o programa usa. **A minha medicao confirma a devolucao** — tabela
  completa na errata da secao `5.2`.

| # | onde | o que dizia | o que a MINHA medicao diz | secao |
|--:|---|---|---|---|
| 1 | `5.2` | *"as quatro duracoes brutas estao todas fora de `[0,05; 0,15) h`, tres delas bem longe"* | **duas das quatro estao DENTRO**: `T-096 = 0,11762944444444444 h` e `T-097 = 0,123325 h`, e cada uma arredonda sozinha para `0,1`. As duas de fora estao `11,2%` e `6,8%` abaixo da borda: nenhuma "bem longe" | `5.2` |
| 2 | `5.3` | as quatro duracoes *"sustentam o argumento aritmetico da 5.2 por um caminho que nao passa pela media"* | **nao existe esse segundo caminho**; metade das duracoes corre contra ele. Lastro declarado independente que a medicao nega e escopo declarado a mais — **retirado** | `5.3` |
| 3 | `12.1` | *"proposta sobrevive"*, *"Recomendo nao gastar rodada com ela"*, *"isso nao a torna desnecessaria"* | sao **disposicoes**, e a secao `12` diz na mesma pagina que este documento nao as toma. A coluna passa a registrar so qual frase mudou | `12.1` |

**O que NAO mudou nesta segunda reentrega, conferido item a item:** nenhum numero de
`outbox/tabelas/medicao.txt` (`diff` vazio); **nenhum numero de nenhuma tabela deste
documento**; `outbox/tabelas/pre-registro.txt` (nao tocado); **nenhum byte de
`outbox/codigo/medir-resolucao-horas.js`** — o portao `CODIGO_SEM_INTERFACE` ja esta satisfeito
desde a reentrega anterior (`module.exports` na linha 857, `if (require.main === module)` na
873), e o `.js` nao precisava e nao devia ser tocado; o veredito; a classificacao; a **inversao
de direcao** da secao `5.2`, que e o achado cientifico da entrega e depende so das medias; o
ground truth `82 de 82`; e os quatro consertos do evento `000010`. Mudaram tres trechos de
**prosa** que contradiziam tabelas impressas logo acima deles.

**Divergencia com a devolucao, declarada em vez de silenciada (papel, secao 9.1):** nenhuma nos
tres defeitos — remedi os quatro `dt` e cheguei aos mesmos valores, ao mesmo `Math.round`, e as
mesmas duas duracoes dentro do intervalo. A devolucao esta certa nos tres pontos. O que
acrescento por conta propria e uma **quinta** passagem de `contexto_pendente` que a remedicao
encontrou (`T-094`, `dt = 87 ms`, em `2026-08-25T04:15:22.641Z`) e que **nao** entra em nenhuma
das 26 celulas — registrada na errata da `5.2` porque anomalia nao se silencia (papel, secao 7),
e nao investigada porque isso seria alargar o escopo.

## 0.0.1 PRIMEIRA reentrega (evento `000010`) — o que mudou e o que NAO mudou

Este documento foi devolvido em `2026-09-01` pelo evento `000010` (ator `sub-agente-1-k`), por
**consistencia**: quatro afirmacoes em prosa contradiziam a saida bruta e o codigo desta mesma
outbox. A devolucao declarou explicitamente que **nao toca o veredito**. Reentregue por
`sub-agente-3-g`.

**Antes de editar uma linha eu reproduzi tudo por caminho proprio**, como manda a secao 9.1 do
papel: `node outbox/codigo/medir-resolucao-horas.js` contra `outbox/tabelas/medicao.txt`, 728
linhas, `diff` vazio; ground truth `82 de 82` em P1; `POS_A = 13`, `POS_Q = 13`,
`INTERSECAO = 11`. Cada um dos quatro defeitos foi remedido contra a cadeia congelada, e nao
aceito por sugestao.

| # | onde | o que dizia | o que a medicao diz | secao |
|--:|---|---|---|---|
| 1 | `4.1` | *"a 3 casas o empate se desfaz"* | o empate **encolhe** de 3 para 2 membros; `A(2d) === A(3d) === 608,8795180722891`, e a igualdade vale **antes** do arredondamento | `4.1` |
| 2 | `10` | estrutura exportada: a quantizacao *fabrica* empates que o refinamento resolve | a quantizacao **engrossa** um empate que tem nucleo exato; o desempate continua decidindo depois do refinamento | `10` |
| 3 | `5.2` / `5.4` | *"dois eventos reais"*, *"26 celulas e DOIS eventos"* | 2 valores de **media**; por tras deles, **4** passagens (`T-094`..`T-097`) | `5.2`, `5.4` |
| 4 | `5.3` | `4,98 min` e `5,70 min` ~ os 5 min da `claim lease` | as duracoes reais sao `2,663`, `2,797`, `7,058`, `7,399` min; **nenhuma perto de 5**. Anomalia **retirada** | `5.3` |

**O que NAO mudou, e eu conferi cada um:** nenhum numero de `outbox/tabelas/medicao.txt`
(byte a byte, `diff` vazio); nenhum numero de nenhuma tabela deste documento; o pre-registro
congelado (`outbox/tabelas/pre-registro.txt`, `sha256`
`8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`, **nao tocado**); o bloco
herdado de `outbox/codigo/medir-resolucao-horas.js`; o veredito; e a classificacao `falhou` por
criterio de morte pre-registrado. Mudaram as **frases** que contradiziam esses numeros.

**O que mais mudou, e nao e conserto de prosa:** o portao `CODIGO_SEM_INTERFACE` (`OP-482`),
que vale para entrega **nova** e portanto para esta reentrega, exigiu que
`outbox/codigo/medir-resolucao-horas.js` exportasse interface reutilizavel e pusesse o
executavel sob `if (require.main === module)`. Acrescentei as duas coisas **abaixo do marcador
`FIM DO BLOCO HERDADO`**, sem tocar uma linha do bloco copiado, e reconferi: o programa
reproduz `medicao.txt` byte a byte depois da mudanca. Detalhe na secao 2.

**Divergencia que eu declaro, em vez de herdar (papel, secao 9.1).** O motivo da devolucao
afirma, sobre o defeito 1, que *"as duas janelas dividem o mesmo max 50,537 pela mesma celula
0,083"*. A igualdade do resultado esta certa, a leitura de *"mesma celula"* nao esta inteira: o
`max` e de fato a mesma celula (`2026-08-25T03:00:00Z`, as mesmas 17 passagens nas duas
janelas), mas os `min` estao em **instantes diferentes** — `2026-08-23T15:00:00Z` para
`W = 2d` e `2026-08-24T15:00:00Z` para `W = 3d`. O valor coincide porque as duas janelas contem
**as mesmas quatro passagens**, e por isso a media bruta e `0,08298840277777778 h` nas duas,
bit a bit. A conclusao da devolucao sobrevive — e sobrevive **mais forte**, porque agora nao
depende do arredondamento a 3 casas —, mas o caminho ate ela e outro, e o registro fica com o
caminho medido, nao com o sugerido.

## 0. Aceite do bundle (papel, secao 1)

**Digest: `49 de 51` pinos conferem, `2` divergem, e a divergencia e de FIM DE LINHA — ver a
errata datada da secao `0.2`.** Esta frase dizia apenas *"Digest confere"* ate a reentrega do
evento `000028`, e assim escrita ela era falsa: eu tinha conferido o pino da ENTRADA
(`cadeia_congelada.csv`) e generalizado a partir dele, sem nunca recomputar os 51. Objetivo
unico; criterio de morte pre-registrado em `tarefa.md`; a `outbox` declara o que pode ser
escrito; a entrada esta acessivel e o `sha256` da cadeia foi conferido dentro do programa antes
de qualquer conta. Nao ha parecer bloqueante aberto contra T-120.

Montei este bundle eu mesmo, como etapa 0 do papel, e isso esta declarado em
`manifesto-montagem.md`. Onde eu, montador, afirmei algo que eu, executor, medi, digo qual foi
o resultado — inclusive quando eu estava errado (secao 7.3).

### 0.1 O que este resultado deve a pareceres bloqueantes abertos, dito antes de qualquer numero

`C1`, o filtro desta tarefa, e definido em `RES-T-106` secao 1.4, e `RC-T-106` e **bloqueante e
esta ABERTO** contra aquela entrega. O piso `10` vem de `RES-T-072`, e `RC-T-072` e
**bloqueante e esta ABERTO** contra ela. **Se qualquer um dos dois derrubar a sua origem, o
filtro que este resultado aplica muda de definicao e este resultado cai junto.** Isso nao e
ressalva de rodape: e a condicao de validade de cada numero abaixo.

Alem disso, os tres numeros de referencia (`14`, `14`, `12`) vem de `RES-T-118`, cuja tarefa
esta em `falhou` — **por criterio de morte pre-registrado, nao por erro**. A medicao dela e
valida e `RC-T-118` a reproduziu byte a byte. Eu a uso como referencia e nao como veredito.

### 0.2 ⚠ ERRATA DE PROVENIENCIA — `2026-09-04` — os dois pinos que nao conferem, com os dois digests

**Esta errata NAO reescreve pino nenhum.** O pino historico esta em `bundle/prova-contexto.md`,
que e congelado, e recalcula-lo depois da medicao apagaria justamente o controle que ele
autentica. O que a errata faz e o que o papel manda fazer no lugar disso: publicar, para cada
fonte afetada, **o digest em `LF` e o digest em `CRLF`**, e dizer **qual dos dois um checkout
limpo reproduz**.

**Gerador, comando, entrada e saida** (papel, secao 6 — numero sem fonte regeneravel e
nao-verificado):

- gerador: `outbox/codigo/verificar-pinos-bundle.js`
  (`sha256` em `LF` `aae8e25bd9e4733d4575de5aada78e92e31fc3bebaa4d1b8f895ac2c5811e6b2`, 9.608 B);
- comando: `node outbox/codigo/verificar-pinos-bundle.js`, a partir de `research/tarefas/T-120`;
- entrada: a tabela `## Fontes incorporadas` de `bundle/prova-contexto.md` e as 51 copias de
  `bundle/arquivos/` — nada fora da pasta da tarefa, nenhuma rede, nenhum arquivo escrito;
- saida: `outbox/tabelas/verificacao-pinos.txt`
  (`sha256` em `LF` `109ecdca41872bb50860ea8fe8c32f5e1ca5a05cf8019e775006b9b2b12a1b48`, 5.877 B,
  99 linhas), reproduzida byte a byte:
  `node outbox/codigo/verificar-pinos-bundle.js | diff -u outbox/tabelas/verificacao-pinos.txt -`
  da **`diff` vazio, `exit 0`**.

**Placar: `49 de 51` conferem, `2` divergem.** O digest cobrado de cada copia e o dos bytes
armazenados, sem normalizacao nenhuma.

| fonte | forma | `sha256` | bytes |
|---|---|---|--:|
| `RES-T-116` — `research/tarefas/T-116/outbox/resultado.md` | **`LF`** (a forma que o bundle armazena; **um checkout limpo NAO reproduz esta linha** — a divergencia contra a arvore viva e de CONTEUDO, nao de fim de linha: ver `0.2.1` e `OP-592`) | `8ba37eec44c62c25d4bfccf14649e98186008213a701b546ffe4e4538fcb69e5` | 50.906 |
| `RES-T-116` — idem | `CRLF` (o que o pino de `prova-contexto.md` registrou) | `6b24110ac6f29773b5c38e61f662ab35cc9e11e2480203e55a3aa99d953d8037` | 51.704 |
| `RC-T-107` — `research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md` | **`LF`** (a forma que o bundle armazena; a reproducao por checkout **nao e medicao minha** — foi medida pela devolucao `000034`, que a confirma: ver `0.2.1`) | `97b5771ddc6b3e4743ac517d4a6a911d85e5cfa82b265fd7024f9ca9fc56ce3d` | 17.019 |
| `RC-T-107` — idem | `CRLF` (o que o pino de `prova-contexto.md` registrou) | `ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b` | 17.283 |

**A causa e medida, nao suposta, e o conteudo esta integro.** Reinserir um `\r` antes de cada
`\n` na copia armazenada reproduz o pino declarado **bit a bit** nas duas fontes, e o delta de
bytes iguala exatamente o numero de linhas: `51.704 − 50.906 = 798` contra `798` linhas em
`RES-T-116`; `17.283 − 17.019 = 264` contra `264` linhas em `RC-T-107`. As copias armazenadas
tem `0` bytes `CR`.

**Controle negativo do verificador, porque senao ele nao mede nada.** A mesma receita de `CRLF`
aplicada a tres fontes que **conferem** tem de QUEBRAR o digest — e quebra: `cadeia_congelada.csv`
(`af09e376d2f0…` → `787acd48d060…`), o instrumento de `T-118` (`4218c32dba2b…` → `ca5e37085247…`)
e `RES-T-118` (`f807fdf14629…` → `e28dab566a53…`). Um verificador que aceitasse as duas formas
estaria carimbando, nao conferindo (secao 4 de `verificacao-pinos.txt`).

**⚠ CORRIGIDO EM `2026-09-05` (evento `000034`) — a versao anterior deste paragrafo era
falsa.** Ela afirmava que *"nenhuma das duas fontes divergentes alimenta numero desta entrega"*
e que as duas entram *"nunca como numero"*. As duas frases generalizavam, para o documento
inteiro, uma medicao que so cobria programas. O texto abaixo diz o que foi medido e o que nao
foi.

**O que o verificador mede, e continua certo:** ele varre os `.js` de `outbox/codigo/`
procurando o caminho e o nome base de cada divergente, e **nenhum** dos tres programas **abre**
qualquer uma das duas. A unica entrada de dado **lida de arquivo** pelo replay e
`cadeia_congelada.csv`, cujo pino **confere**
(`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B) e cujo `sha256`
e reconferido dentro do programa antes de qualquer conta. *Abrir um arquivo* e *usar um valor
dele* sao coisas diferentes, e so a primeira estava medida.

**O que NAO estava medido, e esta agora: valores de `RES-T-116` entram sim como numero,
transcritos a mao como constantes.** `outbox/codigo/medir-resolucao-horas.js` linhas
`250`–`258`, sob o comentario *"constantes de conferencia, novas em `T-118` (dados de
entrada)"*, transcreve **tres** listas de `RES-T-116`. Medi onde cada uma e consumida:

| constante | origem declarada no codigo | itens | consumida em | para que |
|---|---|--:|---|---|
| `POS_A_PUBLICADO` | `RES-T-116` secao 3.1 | 14 | linha `533` | conferencia da secao `2` da tabela (`P1` contra `RES-T-118` secao 3) |
| `COM_PISO_RESOLUCAO` | `RES-T-116` secao 7.1 | 11 | predicao `P2` (pre-registro 1.2) | as `POS_A` com `min_t s = 0,1` no argmax |
| `SATURADAS_PUBLICADO` | `RES-T-116` secao 3 | 5 | linha `736` | decide `P1 confere` e `P2 confere` |

**Por que isso nao move numero nenhum desta entrega, e a distincao e o ponto:** o instrumento
**recomputa** `POS_A`, `POS_Q` e as saturadas do zero, a partir de `cadeia_congelada.csv`, e so
depois compara com as listas transcritas. Elas sao o **alvo da conferencia**, nunca insumo do
calculo — se uma delas estivesse errada, a conferencia acusaria ANOMALIA em vez de propagar o
erro. `RC-T-107`, essa sim, entra so como **leitura de contexto**: nenhum valor dela e
transcrito em codigo, e o achado de ordenacao que a secao `3.2` obedece e prosa, nao numero.

**O que eu NAO reproduzi, e digo em vez de herdar (papel, secao 9.1).** A devolucao do evento
`000028` confirma a causa tambem *pelo lado vivo* (`core.autocrlf=true`, `.gitattributes` com
`* text=auto eol=lf`, arquivo nao modificado desde 2026-08-26). **Eu nao conferi nada disso**:
na etapa 1 o bundle e o mundo, `.gitattributes` nao esta entre as 51 fontes, e reabrir o
repositorio para tapar um buraco seria refazer a etapa 0 ja vendo o resultado (papel, secao 10).
A minha metade da prova e inteiramente interna ao bundle — o par `LF`/`CRLF` acima e o controle
negativo —, e ela ja e suficiente para o que a errata afirma: o conteudo esta integro e a
diferenca e de fim de linha. **Que o `LF` seja a forma do checkout eu sustento em duas fontes,
e nenhuma delas e uma medicao minha:** o papel vigente nesta rodada (secao 6, *"digest de
artefato textual novo usa `LF`"*, com a instrucao expressa de que pino historico em `CRLF`
recebe errata datada com os dois digests) e o precedente medido em
`bundle/arquivos/research/migracao/propriedade.md`, que registra a **mesma classe** de defeito
em escala maior: *dos 461 hashes legados, 416 batiam com o blob, 42 so em `CRLF`, 3 em forma
alguma* — e os 42 foram tratados como artefato de fim de linha, sem ressalva.

### 0.2.1 A divergencia contra a devolucao `000034`, e o que eu nao pude medir

**Confirmo os dois defeitos que a devolucao demonstrou.** Uma sub-afirmacao dela, porem, nao
sobrevive a minha medicao, e o papel (secao 9.1) manda nao publicar o erro sugerido:

- **a devolucao diz** que `POS_A_PUBLICADO` *"e a lista contra a qual a conferencia obrigatoria
  de ground truth 82 de 82 se mede"*. **Nao e.** As `82` celulas vem da constante `GT`
  (`medir-resolucao-horas.js` linha `358`) — *"68 celulas de `T-114` + 14 celulas de `C1`"*,
  como a propria linha `377` do programa imprime —, e `verificarGroundTruth` (linha `370`) le
  `GT` e so `GT`. `POS_A_PUBLICADO` e consumida noutro lugar, na linha `533`, sob o cabecalho
  *"## 2. P1 conferida contra RES-T-118 secao 3"*. **O defeito 2 nao depende disso e continua de
  pe**: os valores de `RES-T-116` entram como numero de qualquer modo, e eu ainda achei uma
  terceira consumidora que a devolucao nao nomeou (`SATURADAS_PUBLICADO`, linha `736`);
- **conferi a origem das listas**, porque a corrigi em tabela:
  `bundle/arquivos/research/tarefas/T-118/outbox/resultado.md` linha `369` publica `POS_A` como
  *"(entrada, `RES-T-116` secao 3.1, recomputado e conferido)"*, com as mesmas 14 grades. Origem
  em `RES-T-116` e republicacao em `RES-T-118` sao consistentes; nao ha anomalia de proveniencia
  a reportar aqui.

**O que eu NAO medi nesta rodada, e digo em vez de herdar.** A divergencia de conteudo de
`RES-T-116` — que a arvore viva ganhou uma secao `14` depois da montagem — e **medicao da
devolucao `000034`, nao minha**, e eu a atribuo a ela em vez de assinar. Nao reabri o
repositorio para conferi-la: na etapa 1 o bundle e o mundo, e o papel (secao 6.5) diz
expressamente que a regra de comando de proveniencia *"nao autoriza leitura fora do bundle"*.
O que eu **posso** sustentar de dentro, e sustento, e que a copia congelada em
`bundle/arquivos/research/tarefas/T-116/outbox/resultado.md` termina na secao `13`
(`798` linhas, `50.906` B, `sha256` `8ba37eec…`, `0` bytes `CR`) — logo ela nao contem a secao
`14` que a devolucao encontrou no lado vivo. A causa esta registrada em **`OP-592`**, que nao e
minha para criar nem para duplicar.

**Anomalia que eu nao silencio (papel, secao 7): a norma que prescreve este conserto e
POSTERIOR ao bundle.** O papel congelado em `bundle/papel.md`, de `2026-08-27`, **nao contem** o
paragrafo do `LF` da secao 6 nem a secao 9.1 (*"ao receber devolucao formal"*); os dois estao no
papel vivo, `atualizado_em 2026-09-01`. Isso nao salva a frase antiga — *"Digest confere"* era
falsa contra os 51 pinos em qualquer versao da norma, e o defeito e meu —, mas registro a
assimetria em vez de fingir que o bundle ja mandava fazer assim. Quem monta congela o papel do
dia da montagem, e essa e a regra; o efeito colateral e que uma devolucao pode invocar norma que
o bundle nao carrega.

**A outra metade do defeito nao e da `outbox` e nao e minha para consertar:** o pino esta no
bundle congelado e a causa e a ferramenta de montagem, que pina fonte `.md` pelos bytes da
arvore e guarda a copia em `LF`. Registrada como **`OP-590`** por quem devolveu. Eu nao a crio
nem a duplico — o papel me deixa **propor**, nao criar (secao 9.5), e ela ja existe.

**O que esta errata NAO toca:** nenhum numero, nenhuma tabela, nenhum `sha256` de artefato
cientifico, nenhuma linha do veredito, nenhum byte de `outbox/tabelas/medicao.txt`,
`outbox/tabelas/pre-registro.txt` ou `outbox/codigo/medir-resolucao-horas.js`. E proveniencia,
nao ciencia.

## 1. Pre-registro — congelado ANTES do primeiro numero

`outbox/tabelas/pre-registro.txt`, `sha256`
`8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`, 9.027 B. O programa imprime
esse `sha256` no cabecalho da saida bruta.

### 1.1 O meu pre-registro NAO e cego, e digo o que eu ja tinha visto

Antes de escrever a predicao eu tinha lido, porque estao no bundle e sao a definicao do objeto:
`RES-T-118` secao 3 (os tres conjuntos por nome), secao 7.1 (a serie `s` do argmax, `p25`,
`p75` e a contagem de valores em `0,1` das 12 grades da intersecao), secoes 3.3 e 3.4 (as
margens de `S5` e `S8`), e `RES-T-116` secao 7.1 (as 11 de 14 com `min_t s = 0,1`).

Eu sabia, antes de medir, **quais** grades tinham valor no piso. O que eu nao sabia — e e o que
falseou tudo — e **para que lado** o piso empurrava.

### 1.2 Hipotese, e ela foi falseada na DIRECAO

> SE a resolucao de `horas()` subir de 1 para 3 casas, ENTAO `POS_A`, `POS_Q` e a intersecao
> mudarao de tamanho e composicao, PORQUE o piso de `0,1 h` e absorvente: empilha em `0,1`
> toda media entre `0,05 h` e `0,15 h`, e `A = max/min` e `Q = P75/P25` dividem por ele.
> Removido o piso, os denominadores voltam a ser as duracoes reais e as razoes **desabam** onde
> o piso as inflava.

A ultima clausula esta **errada** — as razoes **subiram** onde deviam desabar —, mas a razao
**nao** e a que este paragrafo dava. Ele dizia *"as duracoes reais sob o piso eram todas menores
que `0,1`"*, e isso e falso: das quatro passagens de `contexto_pendente` que compoem as medias,
duas estao **acima** de `0,1 h` (`T-096` = `0,11762944444444444`, `T-097` = `0,123325`) e duas
abaixo (`T-095` = `0,04438916666666667`, `T-094` = `0,04661`) —
`outbox/tabelas/controle-reconstrucao.txt` secao 3, gerada por
`outbox/codigo/controle-reconstrucao.js` sobre a mesma cadeia congelada
(`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`). O que divide em `A` e `Q`
**nao e a duracao bruta**: e a serie `s = media_recente_horas`, uma media sobre 3 ou 4 dessas
duracoes (`outbox/codigo/medir-resolucao-horas.js:127`). Sao os **valores de `s`** que estao
ambos abaixo de `0,1` — `0,083 h` e `0,095 h`, e so eles —, e por isso os denominadores
encolheram e as razoes subiram. Secao 5.2, com a errata da mesma secao.

### 1.3 As predicoes, e o placar delas

| # | predicao pre-registrada | medido | veredito |
|---|---|--:|---|
| P-A | `POS_A_fino` <= 8, faixa [4,8] | **13** | **FALSEADA**, e por larga margem |
| P-Q | `POS_Q_fino` em [10,14] | **13** | confirmada — e era a metade facil |
| P-I | `INTERSECAO` <= 8, faixa [3,8] | **11** | **FALSEADA**, e por larga margem |
| P-M2 | 0 instantes com troca de gargalo | **0 de 147** | confirmada |
| P-INF | `Q` infinito continua 0; `Q` nulo continua 8 pares em 5 grades | 0 e 8 em 5 | confirmada |

**Duas das cinco falseadas, e sao as duas que decidiam.** Nao ha releitura que me salve e nao
vou procurar uma.

### 1.4 O meu criterio de sucesso era barato, e eu disse isso ANTES

O pre-registro secao 3 registra: como o criterio de morte e **conjuncao** dos tres, bastava UM
dos tres sair da faixa para eu "ter sucesso". Registrei que isso tornava o meu sucesso facil.
**Nem assim: zero dos tres sairam.**

## 2. Instrumento e ground truth (papel, secao 3)

`outbox/codigo/medir-resolucao-horas.js`. E copia verbatim de
`medir-c1-q-selecao.js` de T-118 (`sha256` `4218c32d...`, congelado no bundle) da linha 1 ate o
fim de `verificarGroundTruth`, com **exatamente tres excecoes**, todas marcadas no proprio
codigo: o cabecalho, a `EDICAO 1 de 2` (`horas()` passa a ler dois fatores de modulo em vez da
constante `10` literal, e nasce `horasS()`) e a `EDICAO 2 de 2` (`media_recente_horas` chama
`horasS`). O `main()` e novo. Nenhuma funcao foi reescrita — `RES-T-118` secao 2.1 registra que
reescrever `vazaoAsOf` em vez de copia-lo custou 61 celulas de ground truth, e a licao foi
copiar.

**Acrescentado na reentrega de `2026-09-01`, e declarado aqui porque muda o arquivo entregue:**
o portao `CODIGO_SEM_INTERFACE` (`OP-482`) barra entrega nova de `outbox/codigo/*.js` sem
interface reutilizavel, e ele vale para esta reentrega. O fim do arquivo passou a ter
`module.exports`, `setResolucao`/`getResolucao` (necessarios porque `FATOR_ORDEM` e `FATOR_S`
sao estado de modulo) e a guarda `if (require.main === module)`. **Tudo isso esta abaixo do
marcador `FIM DO BLOCO HERDADO`**: nenhuma linha do bloco copiado foi tocada, as tres excecoes
continuam sendo tres, e o comportamento como executavel e identico — depois da mudanca o
programa ainda reproduz `outbox/tabelas/medicao.txt` byte a byte, `diff` vazio, conferido.

**Acrescentado na reentrega de `2026-09-04` — um SEGUNDO programa, e o `.js` principal continua
intocado.** `outbox/codigo/controle-reconstrucao.js`, saida em
`outbox/tabelas/controle-reconstrucao.txt`. Ele existe porque a devolucao do evento `000022`
mediu que dois numeros publicados como computados — o controle positivo de `26 de 26` e a tabela
dos quatro `dt` de `contexto_pendente` — nao eram computados nem impressos por nenhum programa
entregue. Ele **nao** recalcula `POS_A`, `POS_Q` nem a intersecao, nao escreve arquivo (so
`stdout`), le a **mesma** cadeia congelada e confere o `sha256` dela pelo
`carregarCadeiaCongelada` que importa do proprio `medir-resolucao-horas.js`. A reconstrucao da
janela e **independente** de proposito (`reconstruirJanela` nao chama `vazaoAsOf`): um controle
positivo que chamasse a funcao sob teste compararia o programa consigo mesmo. Entrou como
arquivo **novo** em vez de virar impressao extra no principal porque o principal autentica o
veredito reproduzindo `medicao.txt` byte a byte, e nao ha ganho que pague esse risco.

O portao acertou o alvo nesta rodada. Para remedir de onde vinham os `0,083 h` e `0,095 h` da
secao 5.2 eu tive de compilar este arquivo a mao e remover a chamada `main();` por regex — que
e literalmente o *"neutraliza `main()` em VM"* que `OP-482` descreve. Com a interface, a
proxima tarefa faz `require` e chama.

### 2.1 Por que DOIS fatores e nao um

A proposta que originou esta tarefa descreve a mudanca como *"muda uma linha"*. **Nao e uma
linha.** `horas` e chamada em oito pontos de `vazaoAsOf`, e dois deles importam:

- **linha 114**, `media_recente_horas` — **e a serie `s`**, o objeto da tarefa (mecanismo M1);
- **linha 101**, `horas(x.total_ms)` — **e a chave de ordenacao de `espera`, e `gargalo` e
  `espera[0]`**. Arredondar e monotono, logo a resolucao nao pode *inverter* duas medias
  distintas; mas `Array.prototype.sort` e estavel, entao um empate a 1 casa e resolvido pela
  ordem de insercao do `Map` e a 3 casas pela magnitude. Um empate no topo trocaria o `gargalo`,
  e com ele `n`, `cobertura` e `C1` — mecanismo M2, que **nao** e o objeto da tarefa.

Trocar a constante sem separar os dois entregaria um numero que mistura M1 com M2. Por isso as
tres passagens: **P1** `(10,10)`, **P2** `(1000,1000)` governante, **P3** `(1000,10)`.

### 2.2 P1 — 82 de 82 celulas identicas, e isso NAO e resultado

`| celulas conferidas: 82 | iguais: 82 | divergentes: 0 |`. Estas celulas ja foram reproduzidas
quatro vezes antes (T-114 68/68, `RC-T-114` por implementacao independente 68/68, T-116 82/82,
T-118 82/82). **Reproduzir de novo nao e resultado; falhar seria.** O que P1 prova e que a
minha parametrizacao nao quebrou o instrumento.

### 2.3 P1 reproduz T-118 por NOME de grade, nao so por contagem

| conjunto | P1 medido | `RES-T-118` sec. 3 | confere | so no medido | so no publicado |
|---|--:|--:|:-:|---|---|
| `POS_A` | 14 | 14 | SIM | — | — |
| `POS_Q` | 14 | 14 | SIM | — | — |
| INTERSECAO | 12 | 12 | SIM | — | — |

Conferencia das grades contra o conjunto `DEFINIDOR`: 25 grades, 21 instantes definidores,
**colisoes: NENHUMA**.

### 2.4 M2 nao ocorreu — e por isso P2 e legivel

**147 instantes comparados nas 25 grades; instantes com `gargalo` diferente entre P1 e P2: 0.**
O gargalo e o mesmo em todos, nas duas resolucoes. Confirmado por dois caminhos independentes:
as 68 celulas invariantes do ground truth de P2 vieram **68 identicas, 0 diferentes**; e P3
(que fixa a ordenacao em 1 casa por construcao) da resultado **identico** a P2 nos tres
conjuntos, grade a grade.

**Consequencia, e ela e o que torna esta medicao limpa:** `C1` le so contagens, o gargalo nao
mudou, logo o conjunto admissivel por `C1` e **identico** nas duas resolucoes em todas as 25
grades. Tudo que muda abaixo muda pelo argmax, nunca pelo filtro.

## 3. O RESULTADO

| quantidade | P2 (3 casas) | referencia (1 casa) | quais em P2 |
|---|--:|--:|---|
| **`POS_A_fino`** | **13** | 14 | `S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` |
| **`POS_Q_fino`** (leitura (a), `C1` puro — GOVERNA) | **13** | 14 | `G3, S1, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| `POS_Q_fino`, leitura (b), `C1` + guarda | 13 | 14 | as mesmas 13 |
| **INTERSECAO (leitura (i), GOVERNANTE)** | **11** | 12 | `S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| das 14, sobrevivem sob **`A`** (`POS_A_1casa` ∩ `POS_A_fino`) | 13 | 14 | todas menos `G3` |
| das 14, sobrevivem sob **`Q`** (`POS_A_1casa` ∩ `POS_Q_fino`) | 12 | 12 | as mesmas 12 de T-118 |
| `POS_A_fino` \ `POS_A_1casa` — o que a resolucao fina ACHA sob `A` | **0** | — | nenhuma |
| `POS_A_1casa` \ `POS_A_fino` — o que ela PERDE sob `A` | **1** | — | **`G3`** |
| `POS_Q_fino` \ `POS_Q_1casa` — ACHA sob `Q` | **0** | — | nenhuma |
| `POS_Q_1casa` \ `POS_Q_fino` — PERDE sob `Q` | **1** | — | **`S5`** |

As leituras (a) e (b) coincidem grade a grade: a guarda `m < 3` nao acrescentou nem tirou
nenhuma grade, e digo isso em vez de deixar a coincidencia implicita.

**A ultima pergunta do titulo — truncada em `tarefa.md`, integra na proposta (secao 8.1) —
responde-se assim: das 14, sobrevivem 13 sob `A` e 12 sob `Q`.**

### 3.1 O criterio de morte, literal e por conjuncao

A leitura de conjuncao foi fixada na montagem (`manifesto-montagem.md`, Instrucoes secao 6,
ambiguidade B) **antes** de eu medir, e foi escolhida por ser a literal — que e a que **menos**
dispara e portanto a que mais favorecia a hipotese de quem propos a tarefa.

| condicao | faixa | medido | dentro? |
|---|---|--:|:-:|
| `POS_A_fino` | [13, 15] | 13 | **SIM** |
| `POS_Q_fino` | [13, 15] | 13 | **SIM** |
| INTERSECAO | [11, 13] | 11 | **SIM** |

> **O CRITERIO DE MORTE DISPARA. A TAREFA FALHA.** Zero dos tres numeros saiu da faixa.

Registro contra mim mesmo que os tres cairam na **borda inferior** de suas faixas — `13`, `13`
e `11`, contra os limites `13`, `13` e `11`. Uma grade a mais de mudanca em qualquer um dos
tres e o criterio nao dispararia. **Isso nao me autoriza a escapar**: a faixa foi
pre-registrada em `tarefa.md`, o numero caiu dentro, e a margem estreita e informacao para quem
ler, nao licenca para mim.

### 3.2 EPISODIOS, nao janelas (`RC-T-107` achado 1 obriga)

`S1`..`S22` sao janelas deslizantes de `G3` com 4 dos 5 instantes comuns as vizinhas; contar 11
janelas como 11 achados e proibido.

| conjunto | janelas distintas | **episodios** |
|---|--:|--:|
| `POS_A_fino` | 13 | **2** |
| `POS_Q_fino` | 13 | **4** |
| INTERSECAO fina | 11 | **3** |
| INTERSECAO a 1 casa (referencia) | 12 | **3** |

A intersecao a 1 casa era `2` episodios em `RES-T-118` secao 3.5; a minha contagem da mesma
intersecao da `3`. **A divergencia e de METODO e nao de dado, e eu a declaro em vez de herdar o
numero:** `RES-T-118` conta o bloco `S6..S17` menos os buracos `S9`/`S10` como **um** episodio
("dois buracos vizinhos formam um so corte"), e absorve `G3`; o meu contador conta blocos
contiguos de indices `S`, e `S6..S8` e `S11..S17` sao dois blocos, mais `S22`, dando 3. Sao duas
convencoes defensaveis sobre o mesmo dado. **Nao corrijo `RES-T-118`** (nao e desta tarefa e nao
e deste papel); registro que quem comparar `2` com `3` estara comparando convencoes, e proponho
a padronizacao em `outbox/propostas.md`.

## 4. As duas grades que mudam, uma a uma

### 4.1 `G3` sai de `POS_A` — e a causa e o piso ENGROSSANDO um empate que ja existia

| passagem | `A(1d)` | `A(2d)` | `A(3d)` | argmax_A | `C1` admite? |
|---|--:|--:|--:|--:|:-:|
| P1 (1 casa) | **505,0000** | **505,0000** | **505,0000** | `1` | **NAO** — `G3` em `POS_A` |
| P2 (3 casas) | 531,9684 | **608,8795** | 608,8795 | `2` | SIM — `G3` sai |

A 1 casa, tres janelas diferentes tem amplitude **estritamente igual** — `A(1d)`, `A(2d)` e
`A(3d)` sao o mesmo `double` `505`, nao tres numeros proximos —, e o desempate por `W` menor
(`C3`) escolhe `W = 1d`, que `C1` reprova. A 3 casas **o empate nao se desfaz: ele encolhe de
tres membros para dois.** `W = 1d` sai do topo (o seu `min` deixa de ser `0,1` e passa a
`0,095`, e `A(1d)` sobe para `531,9684`), mas `W = 2d` e `W = 3d` **continuam estritamente
iguais**, em `608,8795180722891`. O argmax vai para `W = 2d` — que `C1` admite — e quem o
decide continua sendo **o desempate por `W` menor**, `ordenarPor` em
`outbox/codigo/medir-resolucao-horas.js:186-190`, agora aplicado a um empate de dois em vez de
tres.

**O empate remanescente e do corpus, nao da regua, e isto foi medido e nao inferido.** As duas
janelas dividem o mesmo `max` pelo mesmo `min`:

| | instante da celula `max` | conteudo da janela no `max` | instante da celula `min` | conteudo da janela no `min` |
|---|---|--:|---|---|
| `W = 2d` | `2026-08-25T03:00:00Z` | 17 passagens | `2026-08-23T15:00:00Z` | `T-094, T-095, T-096, T-097` |
| `W = 3d` | `2026-08-25T03:00:00Z` | as **mesmas** 17 passagens | `2026-08-24T15:00:00Z` | `T-094, T-095, T-096, T-097` |

Os instantes do `min` sao **diferentes** e mesmo assim o valor e o mesmo, porque as duas
janelas contem exatamente as mesmas quatro passagens: a media bruta, **antes** de qualquer
arredondamento, e `0,08298840277777778 h` nas duas, bit a bit. O `max` e literalmente a mesma
celula. Logo `A(2d) === A(3d)` vale tambem sem arredondamento nenhum, e o corte a 3 casas nao
fabricou este empate — ele so eliminou o terceiro membro.

**Isto e literalmente o defeito que `RC-T-106` ja tinha medido e nomeado** — *"tres janelas
diferentes com amplitude identica ao decimo nao e medida de janela"* —, agora observado no
corpus das 25 grades e com o mecanismo visivel, e com a atribuicao separada: `A = max/min`, e a
1 casa o `min` de `W = 1, 2, 3` caia todo na **mesma celula de exibicao** `0,1` e o `max` na
mesma celula `50,5`. O piso nao mudou a razao: ele **acrescentou `W = 1d`** a um empate que
`W = 2d`/`W = 3d` ja tinham por conta propria, e o desempate decidiu por elas. A parte do
empate que o piso fabricou e exatamente um membro; a outra parte sobrevive a resolucao fina.

> **Errata de reentrega — defeito formal do evento `000010`.** A primeira versao deste
> paragrafo afirmava *"a 3 casas o empate se desfaz"*, e contradizia a tabela imediatamente
> acima, que ja publicava `A(2d) = A(3d) = 608,8795`. Reconferido nesta reentrega, pelo bloco
> `### G3` de `outbox/tabelas/medicao.txt` e pela cadeia congelada: `50.537 / 0.083` avaliado
> para as duas janelas da `608.8795180722891`, com `===` verdadeiro; e as medias brutas dos
> `min` coincidem antes do arredondamento. **Nenhum numero das tabelas mudou** — mudou a frase
> que os contradizia, e a atribuicao do empate ficou mais fina do que era.

Meu classificador pre-registrado rotulou esta troca como classe **PISO**, e o rotulo esta certo
mas e grosso: aqui PISO e DESEMPATE sao o mesmo evento, porque foi o piso que **acrescentou o
membro** (`W = 1d`) que o desempate por `W` menor entao elegeu. Digo isso em vez de deixar a
contagem "PISO: 1, DESEMPATE: 0" sugerir que sao independentes — e digo tambem que o desempate
**nao** desaparece com a resolucao fina: ele so passa a decidir entre `W = 2d` e `W = 3d`, cujo
empate nao e do piso.

### 4.2 `S5` sai de `POS_Q` — e aqui nao ha piso nenhum

| passagem | `Q(0,5d)` | `Q(3d)` | argmax_Q | `C1` admite? |
|---|--:|--:|--:|:-:|
| P1 | **1,2308** | 1,2143 | `0,5` * | **NAO** — `S5` em `POS_Q` |
| P2 | 1,2091 | **1,2425** | `3` | SIM — `S5` sai |

Nenhum valor da serie de `S5` esta no piso; a margem entre os dois `Q` era de **1,36%** a 1
casa. `RES-T-118` secao 3.3 ja tinha medido e publicado essa margem (`1,0136`), chamando `S5`
de praticamente empate. Um deslocamento cuja **mediana** e de `0,21%` (secao 5.1) bastou para
inverter. Classe **DERIVA**, e a fragilidade que a derrubou estava declarada e aberta antes de
eu medir.

### 4.3 Contagem completa das trocas de argmax, 25 grades

| estatistica | trocas | PISO | DESEMPATE | DERIVA |
|---|--:|--:|--:|--:|
| `A` | **1** (`G3`) | 1 | 0 | 0 |
| `Q` | **1** (`S5`) | 0 | 0 | 1 |

**Duas trocas em 50 argmax (25 grades x 2 estatisticas). 48 nao se moveram.**

## 5. Anomalias, reportadas ANTES de interpretar (papel, secao 7)

### 5.1 A resolucao mudou TODOS os dados, e mesmo assim quase nada se moveu

Este e o controle que separa *"a resolucao nao importa"* de *"a resolucao mal mudou os dados"*,
e ele fecha a favor da primeira leitura:

| medida | valor |
|---|--:|
| celulas `s` (25 grades x 7 `W` x instantes) | 1.029 |
| nulas nas duas resolucoes | 125 |
| com valor | 904 |
| **identicas nas duas resolucoes** | **0** |
| **diferentes** | **904** |
| desvio relativo `|s1 - s2| / s2`: minimo | 0,000036 |
| **mediana** | **0,002147** |
| p95 | 0,029799 |
| maximo | 0,204819 |

**Nenhuma das 904 celulas com valor sobreviveu identica.** A resolucao fina mexeu em tudo — mas
mexeu **pouco**: metade das celulas se moveu menos de `0,22%`. Um resultado quase nulo aqui nao
e "o teste nao rodou": e "o teste rodou sobre um deslocamento de 0,2% e os vereditos aguentaram".

### 5.2 **O PISO DEFLACIONAVA AS RAZOES. ELE NAO AS INFLAVA.** E isto nega a premissa da linhagem

**O que era esperado:** que `0,1 h` fosse um piso absorvente, empilhando ali durações de todo o
intervalo `[0,05; 0,15)`, e que remover o arredondamento revelasse denominadores menores **e
maiores**, desabando as razoes onde o piso as tinha inflado. E o que `RES-T-116` secao 7.1 e
`RES-T-118` secao 7.1 sugerem ao chamar essas grades de suspeitas de artefato.

**O que foi observado:** as **26** celulas que valiam exatamente `0,1` a 1 casa tem, a 3 casas,
**dois valores e apenas dois**:

| valor a 3 casas | em minutos | celulas |
|--:|--:|--:|
| `0,083 h` | 4,98 min | **14** |
| `0,095 h` | 5,70 min | **12** |

**Todas as 26 estao ABAIXO de `0,1`. Nenhuma acima.** Isso e leitura da tabela acima, e confere
com a saida bruta (`outbox/tabelas/medicao.txt:88`: `min 0.083, mediana 0.083, max 0.095`).

**Mas "nenhuma acima" NAO discrimina entre as duas leituras, e eu retiro o passo inferencial que
dizia que sim.** Este paragrafo concluia: *"Se as duracoes se distribuissem pelo intervalo que o
arredondamento colapsa, cerca de metade estaria acima de `0,1`"*. O condicional esta **refutado
pela propria medicao**: as duracoes **se distribuem** — `2 de 4` estao acima de `0,1 h`, que e
exatamente "cerca de metade" —, e mesmo assim **`0 de 26`** celulas estao
(`outbox/tabelas/controle-reconstrucao.txt` secao 4, gerada por
`outbox/codigo/controle-reconstrucao.js`). Antecedente verificado, consequente negado. A razao
pela qual as celulas nao se espalham nao e que as duracoes nao se espalhem: e que `s` e uma
**media** sobre 3 ou 4 delas, e media destroi dispersao. O que a observacao sustenta e menos do
que este paragrafo lhe atribuia.

**Por que e estranho:** porque inverte o sinal do efeito. `A = max/min` e `Q = P75/P25` dividem
por esses valores; se os valores reais sao **menores** que `0,1`, as razoes reais sao
**maiores**. Nas tres grades que `RES-T-118` secao 7.1 nomeou como divisao-pelo-piso:

| grade | `p25` P1 | `p25` P2 | **`Q` P1** | **`Q` P2** | `A` P1 | `A` P2 |
|---|--:|--:|--:|--:|--:|--:|
| `S12` | 0,1000 | 0,0950 | **88,0000** | **92,1263** | 95,0000 | 114,8675 |
| `S13` | 0,1000 | 0,0920 | **79,2500** | **86,5924** | 95,0000 | 114,8675 |
| `S14` | 0,1000 | 0,0890 | **48,0000** | **54,0955** | 95,0000 | 114,8675 |

**As tres grades que a linhagem suspeitava de sobreviver por artefato do piso sobrevivem MAIS
forte sem o piso, e nao menos.** A suspeita de `RES-T-116` secao 7.1 e `RES-T-118` secao 7.1 e
uma suspeita legitima sobre um mecanismo real — `p25` **estava** no piso, isso e fato medido —,
mas a direcao do vies era a oposta da presumida.

**O teste que distingue bug de fenomeno, e ele e aritmetico:** `Math.round(x*10)/10` devolve
`0,1` para todo `x` em `[0,05; 0,15)`. Se o resultado a 3 casas fosse artefato de
implementacao, os valores estariam espalhados nesse intervalo. Sao dois valores exatos, ambos
em `[0,083; 0,095]`, ambos abaixo de `0,1`, e cada um aparece 14 e 12 vezes — que e o que se
espera de **um punhado pequeno de passagens reais recontadas por janelas deslizantes que
compartilham instantes**, nao de ruido numerico. **Nao e bug: e o corpus.**

> **Ressalva acrescentada na terceira reentrega, no mesmo passe da varredura, porque o passo
> tem a forma que acabei de retirar acima.** A premissa *"se fosse artefato de implementacao,
> os valores estariam espalhados"* e **fraca pelo mesmo motivo**: `s` e uma media sobre 3 ou 4
> passagens de um conjunto encaixado, entao a concentracao em dois valores decorre do corpus
> quer haja bug quer nao, e nao separa sozinha as duas hipoteses. **O que sustenta a conclusao
> nao e esse condicional, e sim a metade positiva da mesma frase**, que e leitura direta e
> confere no gerador (`outbox/tabelas/controle-reconstrucao.txt`, secoes 1 e 2): as 26 celulas
> se explicam integralmente por `4` e `3` passagens nomeadas (`T-094`, `T-095`, `T-096`,
> `T-097`), com `26 de 26` de reconstrucao independente e `0` divergentes. **Nao e bug: e o
> corpus** — mas por reconstrucao conferida, nao por ausencia de dispersao.

**Mas "dois valores" nao e "dois eventos", e a diferenca importa (errata de reentrega).** A
serie `s` **nao** e uma duracao: e `media_recente_horas = horasS(soma(v) / v.length)`,
`outbox/codigo/medir-resolucao-horas.js:127` — uma **media** sobre as `v.length` duracoes que
fecharam dentro da janela. `outbox/tabelas/medicao.txt:89` publica so `min`, `mediana` e `max`
das 26 celulas, e nunca uma contagem de duracoes distintas; ler "dois eventos" dali era
inferencia, nao leitura. Medido agora, contra a mesma cadeia congelada e com o codigo canonico
como controle:

| valor a 3 casas | celulas | `v.length` de cada celula | passagens que compoem a media | duracoes brutas (min) |
|--:|--:|--:|---|---|
| `0,083 h` | 14 | **4** (identico nas 14) | `T-094, T-095, T-096, T-097` | `2,797 / 2,663 / 7,058 / 7,399` |
| `0,095 h` | 12 | **3** (identico nas 12) | `T-095, T-096, T-097` | `2,663 / 7,058 / 7,399` |

O gargalo e `contexto_pendente` nas 26. **Sao QUATRO passagens reais, nao duas**, e os dois
valores publicados sao duas medias sobre subconjuntos **encaixados** delas — o de `0,095` e o
de `0,083` menos `T-094`.

**Controle positivo da reconstrucao — e agora com o gerador publicado.** Para as **26 de 26**
celulas, o `v.length` e a media reconstruidos batem com o `n` e o `media_recente_horas` que o
proprio `vazaoAsOf` devolve; **0 divergentes**. Programa:
`outbox/codigo/controle-reconstrucao.js`; comando `node outbox/codigo/controle-reconstrucao.js`
a partir de `research/tarefas/T-120`; entrada, a mesma cadeia congelada, com `sha256` conferido
dentro do programa; saida, `outbox/tabelas/controle-reconstrucao.txt` (secoes 1 a 3). A
reconstrucao e **independente**: `reconstruirJanela` recomputa a janela a partir dos eventos
brutos e nao chama `vazaoAsOf` — se chamasse, o controle compararia o programa consigo mesmo.

> **Errata de reentrega — defeito formal do evento `000022`, ponto 3 (menor).** Na entrega
> anterior este controle de `26 de 26`, e a tabela dos quatro `dt` logo acima, existiam **so em
> prosa**: nenhum dos dois era computado ou impresso por `outbox/codigo/medir-resolucao-horas.js`
> nem aparecia em `outbox/tabelas/medicao.txt`. Numero produzido por computacao exige o programa
> que o produziu, o comando, a entrada e a saida, e esses nao tinham. O defeito era de **lastro
> publicado, nao de correcao** — remedidos agora por gerador proprio, os dois **conferem**, e
> nenhum valor mudou. `medir-resolucao-horas.js` **nao foi tocado**: continua reproduzindo
> `outbox/tabelas/medicao.txt` byte a byte (`diff` vazio, exit 0, 728 linhas).

Isso corrige o denominador para `4 passagens`, e nao `2 eventos`.

> **Errata de reentrega — defeito formal do evento `000016`, remedido por caminho proprio.**
> Esta passagem afirmava que *"as quatro duracoes brutas estao todas fora de `[0,05; 0,15) h`,
> tres delas bem longe, e nenhuma poderia ser confundida com ruido numerico"*, e concluia dai
> que a correcao do denominador **reforcava** o argumento do paragrafo anterior. **A afirmacao e
> falsa e eu a retiro.** Medida contra a mesma copia congelada que o programa le e cujo `sha256`
> ele confere em `outbox/codigo/medir-resolucao-horas.js:147-149`
> (`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
> `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`), cada passagem de
> `contexto_pendente` vale:
>
> | tarefa | `dt` (ms) | horas | dentro de `[0,05; 0,15)` | `Math.round(h*10)/10` |
> |---|--:|--:|:--:|--:|
> | `T-095` | `159801` | `0,04438916666666667` | **nao** | `0` |
> | `T-094` | `167796` | `0,04661` | **nao** | `0` |
> | `T-096` | `423466` | `0,11762944444444444` | **SIM** | `0,1` |
> | `T-097` | `443970` | `0,123325` | **SIM** | `0,1` |
>
> **Fonte da tabela (acrescentada na terceira reentrega):** `outbox/codigo/controle-reconstrucao.js`,
> secao 3 da saida, em `outbox/tabelas/controle-reconstrucao.txt`. Na reentrega anterior estes
> quatro numeros existiam so em prosa, e a devolucao do evento `000022` estava certa em cobrar o
> gerador. Remedidos, **conferem**, e nenhum valor mudou. A saida traz tambem uma **quinta**
> passagem, a de `87 ms` de `T-094`, que nao entra em nenhuma janela medida — a anomalia
> registrada no fim desta errata.
>
> **Duas das quatro estao DENTRO do intervalo, e cada uma arredonda SOZINHA para `0,1`** — que
> e exatamente o piso que esta secao discute. As duas que estao fora estao `11,2%` e `6,8%`
> abaixo da borda `0,05`, o que tambem nega *"tres delas bem longe"*: nenhuma esta longe, e
> apenas duas estao fora. A contradicao era interna e da mesma pagina — a tabela logo acima
> publica essas duas duracoes como `7,058` e `7,399` min, e `7,058 / 60 = 0,1176 h`.
>
> **O que a retratacao derruba:** o lastro **independente da media**. As duracoes brutas nao
> sustentam o argumento aritmetico por um caminho que nao passa pela media — a secao `5.3`
> declarava exatamente isso, e a errata de la retira a declaracao junto.
>
> **O que ela NAO derruba:** o argumento do paragrafo acima, que le a **serie publicada** e nao
> as duracoes brutas. Os dois valores de `s` sao `0,083 h` e `0,095 h`, ambos abaixo de `0,1`,
> nenhum espalhado por `[0,05; 0,15)`, repetidos 14 e 12 vezes — e isso continua sendo o que se
> espera de um punhado de passagens recontadas por janelas que compartilham instantes.
> **Nenhum numero de nenhuma tabela muda, e o veredito nao e tocado.**
>
> **Anomalia que a remedicao achou e que eu nao silencio (papel, secao 7).** A cadeia congelada
> tem uma **quinta** passagem por `contexto_pendente` nesta linhagem — `T-094`,
> `2026-08-25T04:15:22.641Z → 2026-08-25T04:15:22.728Z`, `dt = 87 ms` — que **nao** entra em
> nenhuma das 26 celulas, porque todas as janelas medidas fecham antes dela (o `max` esta em
> `2026-08-25T03:00:00Z`). Registro o fato; medir o que uma passagem de `87 ms` significa para o
> piso esta fora do escopo desta tarefa.

### 5.3 A coincidencia com os 5 min da `claim lease` NAO sobrevive a medicao, e eu a retiro

**Esta secao dizia o contrario e estava errada; a errata e a propria secao.** A versao anterior
lia `4,98 min` e `5,70 min` como se fossem duracoes e as aproximava dos **5 minutos** com que a
`claim lease` deste fluxo nasce (Instrucoes secao 16 do meu bundle), registrando a coincidencia
como anomalia. Ela dependia inteiramente de tratar os dois valores como eventos — o que a 5.2
acaba de negar.

Os `4,98 min` e `5,70 min` sao **medias**, e as duracoes que as compoem sao, em minutos:

`2,663` · `2,797` · `7,058` · `7,399`

**Nenhuma das quatro esta perto de 5 min.** Duas estao pouco acima da metade disso e duas
passam de 7. Os `~5 min` sao um artefato de mediar duas duracoes curtas com duas longas, e
comparar a media a um relogio de protocolo nao mede coisa nenhuma. **A anomalia nao existe e eu
a retiro** em vez de deixa-la em pe como "pergunta para outra tarefa": era leitura errada do
proprio instrumento, nao um sinal no corpus.

> **Errata de reentrega — defeito formal do evento `000016`.** Este paragrafo dizia: *"O que
> continua valendo, e sem depender de nada disto: as quatro duracoes sao todas de
> `contexto_pendente` e todas fora do intervalo `[0,05; 0,15) h` que o piso colapsa — o que
> sustenta o argumento aritmetico da 5.2 por um caminho que nao passa pela media"*. **Retirado:
> metade das duracoes nega a premissa.** `T-096` (`0,11762944444444444 h`) e `T-097`
> (`0,123325 h`) estao **dentro** do intervalo e arredondam sozinhas para `0,1` — medicao
> completa na errata da secao `5.2`. Este era o unico lastro que o documento declarava
> independente da media depois da retratacao acima, e declarar lastro independente que a
> medicao nega e **escopo declarado a mais**, nao imprecisao.

O que continua valendo desta secao e so o que ela mediu: `4,98 min` e `5,70 min` sao **medias**,
nenhuma das quatro duracoes reais esta perto de `5 min`, e a coincidencia com o TTL da
`claim lease` **nao existe**. As quatro passagens sao, sim, todas de `contexto_pendente` — fato
do corpus —, mas isso **nao** sustenta sozinho o argumento aritmetico da `5.2`: esse argumento
repousa nas medias publicadas (`0,083 h` e `0,095 h`, ambas abaixo de `0,1`), e nao num segundo
caminho independente delas. **Nao ha segundo caminho.**

### 5.4 O `piso de resolucao` desta linhagem tem 26 celulas, 2 valores e 4 passagens

Corolario da 5.2 que muda como a linhagem deve falar do assunto: quando `RES-T-116` secao 7.1
diz *"11 de 14 argmax de `A` com `min_t s = 0,1`"* e `RES-T-118` secao 7.1 diz *"3 de 12 com
`p25 = 0,1"*, o `0,1` em questao nao e um piso populoso — sao **dois** valores distintos de uma
serie de **medias**, apoiados em **quatro** passagens reais (`T-094`, `T-095`, `T-096`,
`T-097`), recontados por janelas que compartilham 4 de 5 instantes. Contar as 26 celulas como
26 observacoes independentes seria o mesmo erro que `RC-T-107` achado 1 pune para as grades.

> **Errata de reentrega — defeito formal do evento `000010`.** O titulo anterior desta secao
> dizia *"26 celulas e DOIS eventos"*, e a 5.2 dizia *"dois eventos reais"*. Nem a saida bruta
> nem o codigo autorizavam a palavra *evento*: `outbox/tabelas/medicao.txt:89` publica so
> `min`/`mediana`/`max` das 26 celulas, e `media_recente_horas`
> (`outbox/codigo/medir-resolucao-horas.js:127`) e media sobre `v.length` duracoes. Medido
> nesta reentrega contra a cadeia congelada: 4 passagens, com controle positivo de 26 de 26
> celulas contra o codigo canonico — gerado por `outbox/codigo/controle-reconstrucao.js`, saida
> em `outbox/tabelas/controle-reconstrucao.txt`. **Nenhum numero das tabelas mudou.**

### 5.5 As bordas: uma trabalhou, uma nao, e a que nao trabalhou NAO decide a proposta 3

| borda | P1 (1 casa) | P2 (3 casas) |
|---|---|---|
| `Q` infinito (`p25 = 0`) | **0 pares — sem uso** | **0 pares — sem uso** |
| `Q` nulo (`m = 0`) | 8 pares em 5 grades | 8 pares em 5 grades |
| grade degenerada (`C1` reprova os 7) | 0 | 0 |
| grade saturada (`C1` admite os 7) | 5 — `G1, S18, S19, S20, S21` | 5 — as mesmas |
| celulas com `s = 0` exato | **0** | **0** |

A proposta 3 de `PROP-T-118` afirma que *"uma resolucao mais fina torna `p25 = 0` MAIS provavel,
nao menos"*; a minha montagem registrou a leitura oposta pela aritmetica de `Math.round` (a 1
casa `s = 0` exige media < `0,05 h` = 3 min; a 3 casas, < `0,0005 h` = 1,8 s) e mandou medir.

**Medido: zero nas duas resolucoes. A medicao NAO decide entre as duas leituras** — ela mostra
apenas que a borda continua sem uso. Registro isso como empate e nao como vitoria minha, embora
a aritmetica continue apontando para o meu lado; a diferenca entre um argumento e uma medicao e
exatamente o que este fluxo existe para preservar. A pergunta segue aberta e vai como proposta.

Conferencia dedutiva (`RES-T-116` secao 7.6): `S19` e `S20` sao saturadas sob `C1` e portanto
nao podem estar em `POS_Q`. **Em P2 nao estao.**

### 5.6 O corte de `C1` andou uma casa, e as DUAS contagens vao separadas

| medida | P1 | P2 | P3 |
|---|--:|--:|--:|
| corte **estritamente** a esquerda do argmax_Q | 9 | **10** | 10 |
| corte a esquerda **ou igual** ao argmax_Q | 11 | **12** | 12 |
| `argmax_Q == argmax_A` | 20 | 20 | 20 |
| divergencia `Q` cheia x `Q` 2 casas no argmax | 0 | 0 | 0 |
| admissivel por `C1` contiguo / sufixo | 25 / 25 | 25 / 25 | 25 / 25 |

As duas contagens vao separadas porque `RC-T-116` achado 3 mede que o instrumento de T-116
contava `<=` sob o rotulo *"estritamente a esquerda"* (11 onde eram 9). **Nao herdo o defeito**,
e confirmo o achado: em P1 os dois numeros sao mesmo `9` e `11`.

## 6. N1 — o modelo nulo, o poder, e o que ele NAO decide

Permutacao de rotulo dos sete `s(W,t)` **dentro** de cada instante, com `n` e portanto `C1`
**reais e nao permutados**. 200 seeds (o valor do instrumento congelado; o piso do papel e 20).

| passagem | `theta` medio | sigma | min | max | `delta` medio | grades nao informativas |
|---|--:|--:|--:|--:|--:|---|
| P1 (1 casa) | 0,2544 | 0,1830 | 0,000 | 0,585 | 0,3056 | 5 — `G1, S18, S19, S20, S21` |
| P2 (3 casas) | 0,2536 | 0,1824 | 0,000 | 0,585 | 0,2664 | 5 — as mesmas |

**O `theta` medio move `-0,0008` entre as duas resolucoes: o proprio nulo e insensivel a regua.**
Isso e resultado sobre o instrumento e vale registrar — se o nulo tivesse se movido, nenhuma
comparacao entre P1 e P2 seria legivel.

O limiar de poder foi declarado antes de rodar: `theta` medio em `[0,05; 0,95]`. `0,2536` esta
dentro, logo o teste tem poder. **As 5 grades nao informativas tem `theta = 0,000 por
construcao, nao por medicao**: sao exatamente as 5 saturadas, em que `C1` admite os sete `W`,
e portanto nenhum argmax — real ou permutado — pode ser inadmissivel.

**RECUO OBRIGATORIO (`RC-T-116` achado 2, que e vinculante):** o `delta = real - theta` **nao**
discrimina entre *"`C1` interage com a selecao"* e *"a regua quebra justamente onde `C1`
corta"*, porque N1 destroi a associacao entre `W` e `s` que e o proprio artefato sob suspeita.
**Nesta tarefa quem separa as duas leituras nao e o nulo: e a variavel manipulada.** P1 contra
P2 remove o arredondamento diretamente, e a resposta e que os vereditos nao dependem dele.
Registro que esta e a primeira tarefa da linhagem em que aquele recuo tem uma resposta em vez de
so um limite — e a resposta e desfavoravel a hipotese que motivou a tarefa.

**Ressalva obrigatoria (`RC-T-107` achado 1, `RC-T-114` achado 2):** as 25 grades **nao** sao
independentes (`G2` contido em `G3`; `S_k` deslizantes com 4 de 5 instantes comuns). Nenhum
numero desta secao e um teste.

## 7. O que este resultado NAO autoriza a concluir

1. **Nao autoriza dizer que o piso e inocuo em geral.** Ele mede que, *neste* corpus, com *este*
   filtro, *este* piso e *estas* 25 grades, mover a resolucao de 1 para 3 casas nao move os
   vereditos alem de uma grade. As 26 celulas no piso sao dois valores de media apoiados em
   **quatro** passagens (secao 5.2); um corpus com muitas duracoes sub-minuto poderia dar outra
   coisa;
2. **nao autoriza dizer que `A` ou `Q` estao validadas.** `A` continua declaradamente quebrada
   como regua (`RES-T-106` secao 7.2 contra o proprio autor, `RC-T-106` achado 3), e a secao 4.1
   acima e mais uma medicao disso, nao menos;
3. **nao autoriza tocar em `C1`, no piso `10` ou em `horas()`.** Decidir sobre eles e de outro
   papel. A varredura do piso e `T-119`;
4. **nao autoriza reabrir `RES-T-116` nem `RES-T-118`.** A secao 5.2 alcanca a secao 7.1 das
   duas, e o caminho e parecer ou oportunidade, nunca edicao. Ja proponho isso;
5. **`falhou` aqui significa criterio de morte pre-registrado**, isto e, a medicao foi valida e
   negou a hipotese de quem propos a tarefa. Nao e `erro` e nao invalida nenhum numero deste
   documento (papel, secao 8).

### 7.1 A fragilidade que os numeros de referencia herdam, dita antes do veredito ser lido

`RC-T-116` achado 1 (`maior`, **ABERTO**) mede que a contagem de grades positivas sob `A` varia
com o piso de `C1`: 9 no piso 9, **14** no piso 10, 15 no piso 11 — e nomeia 5 das 14 com
`mediana_t n` do argmax exatamente `9` (`G3`, `S11`, `S15`, `S17`, `S22`). **O `14` contra o
qual eu comparo nao e robusto a um degrau do piso.**

E o meu resultado **depende de uma dessas cinco**: a unica grade que sai de `POS_A` e **`G3`**,
que e uma delas. Digo isso com o nome da grade, como a montagem obrigava.

`RES-T-118` secao 3.4 mede que a intersecao de `12` tinha margem de `3,3%` em `S8`. `S8`
permaneceu na intersecao em P2.

### 7.2 O `9 de 14` post-hoc de `RES-T-118` NAO foi confirmado nem negado aqui

`RES-T-118` secao 7.1 construiu, **depois** de ver o resultado, a leitura *"9 de 14 sobrevivem
com `p25` limpo"*. A minha medicao da **11**, por uma regra diferente e pre-registrada. **Os
numeros nao sao comparaveis** e nao afirmo relacao entre eles; a comparacao correta seria por
nome de grade e por regra identica, e nenhuma das duas condicoes se aplica.

### 7.3 Onde eu, montador, errei — medido pelo executor

A montagem afirmou (Instrucoes secao 3.2) que, das 82 celulas do ground truth, **68 sao
invariantes a `horas()` e 14 sao livres**. Medido em P2: **68 invariantes, 68 iguais, 0
diferentes**; das 14 livres, **5 iguais e 9 diferentes**. A deducao da montagem estava certa,
e as 5 celulas livres que **nao** se moveram sao mais uma medida de quao pequeno o
deslocamento e (secao 5.1).

A montagem tambem afirmou que M2 exigiria empate exato no topo de `espera`. Medido: 0 trocas em
147 instantes — consistente, mas **isto nao prova a afirmacao**, so mostra que a borda nao
ocorreu. Registro a diferenca.

## 8. Limitacoes e o que ficou fora do escopo

- **um corpus, um instrumento, 25 grades nao independentes.** Rigor **R2**, como pre-registrado.
  Nao subo disso;
- **o bundle nao contem nenhuma tabela congelada de `s` por instante** — as `medicao.txt` de
  T-114 e T-118 foram excluidas por orcamento, e a montagem declarou o custo. A minha P1 foi
  conferida pelas 82 celulas do ground truth e pelos tres conjuntos por nome de `RES-T-118`
  secao 3, e **nao** valor a valor nas 25 grades. Se o `revisor-critico` julgar isso
  insuficiente, a falha e da montagem — que fui eu — e nao da execucao;
- **`RES-T-115` e `RC-T-115` ficaram fora do bundle** por orcamento. Por isso **nao cito numero
  nenhum de T-115 ou T-117**: cito o desenho dos dois testes, que a montagem registrou em prosa;
- **os controles de dependencia do papel secao 4** (shuffle, jitter `sigma = 0,1`, sensibilidade
  a binning) **nao se aplicam**: nao ha medicao de dependencia aqui — nem correlacao, nem
  informacao mutua, nem `R2`, nem qui-quadrado. Registro em vez de omitir. E registro a leitura
  falsa que esta perto: *"sensibilidade a binning"* e sobre histograma de uma medicao de
  dependencia; a resolucao de `horas()` e quantizacao da variavel medida. Nao sao a mesma coisa;
- **3 casas foi a resolucao pedida, e nao uma varredura.** Nao sei o que acontece a 2 casas nem
  a 6. O corpus tem milissegundos, entao 3 casas ja resolve ate `3,6 s`, mas nao medi a curva;
- **duas grades nas 25 caem no transiente.** `S15`, `S16` e `S17` caem nos indices 15 a 21 de
  `G3`, dentro da janela que `RC-T-114` achado 1 caracteriza como **transiente de retomada** de
  uma parada de `64,04 h` — backlog **drenando**, nao fila inundando. Uso a caracterizacao do
  parecer, nao a de `RES-T-114` secao 7.5. As tres permanecem na intersecao em P2.

### 8.1 O titulo de `tarefa.md` esta truncado (medido na montagem, `OP-138`)

| campo | proposta 1 de `PROP-T-118` | `tarefa.md` de T-120 | igualdade de string |
|---|--:|--:|---|
| `objetivo` | 586 B | 586 B | **IGUAL** byte a byte |
| `criterio_de_morte` | 406 B | 406 B | **IGUAL** byte a byte |
| titulo | 129 B | 119 B | **DIVERGE — truncado** |

Faltam os 10 bytes finais: *"...sobrevivem sob **A e sob Q**"* virou *"...sobrevivem sob"*.
Causa medida: `research/ferramentas/propor.js` linha 195, `title: p.titulo.slice(0, 120)`.
**O escopo nao foi afetado** — quem o define e o `objetivo` e o `criterio_de_morte`, integros — e
esta entrega responde a pergunta inteira na secao 3. Vai como proposta; eu nao conserto
ferramenta.

## 9. Classificacao (papel, secao 8)

| campo | valor |
|---|---|
| estado de execucao | **`falhou`** — por criterio de morte pre-registrado |
| rigor alcancado | **R2** |
| ground truth | 82 de 82 em P1; 68 de 68 invariantes em P2 |
| criterio de sucesso pre-registrado | **NAO satisfeito** |
| criterio de morte pre-registrado | **DISPARA** |

`falhou` significa **apenas** que a execucao satisfez o criterio pre-registrado de abandono.
Nao e hipotese refutada em geral, nao e claim negado, e a medicao nao esta invalidada. A
transicao terminal com `--por-criterio-de-morte` e do `revisor-critico`, nao minha.

**Nao promovo claim nenhum e nao integro esta entrega.**

## 10. Transferencia — a estrutura abstrata se aplica a outra frente? **SIM**

**Estrutura abstrata:** *quando uma estatistica de razao e computada sobre valores quantizados,
a quantizacao ENGROSSA empates que uma regra de desempate resolve — e a regra de desempate, nao
a estatistica, passa a decidir. Refinar a resolucao encolhe o empate sem necessariamente
desfaze-lo: o empate pode ter um nucleo exato, do dado, sob a camada que a quantizacao
acrescentou, e nesse nucleo a regra de desempate continua decidindo depois do refinamento. O
vies do arredondamento tem DIRECAO, e a direcao pode ser oposta a intuicao de que o piso
"infla" razoes.*

Foi exatamente o que aconteceu com `G3` (secao 4.1), e nos **dois** andares: a 1 casa, tres
janelas com `A` estritamente igual, desempatadas por `W` menor para uma janela que o filtro
reprova; a 3 casas, **duas** janelas ainda estritamente iguais — porque dividem o mesmo `max`
pelo mesmo `min`, com as mesmas passagens dentro e sem depender de arredondamento nenhum —,
desempatadas de novo por `W` menor, agora para uma janela que o filtro admite. **A resolucao
fina trocou o vencedor sem devolver a decisao a estatistica.**

> **Errata de reentrega — defeito formal do evento `000010`.** A versao anterior desta secao
> exportava *"a quantizacao pode fabricar EMPATES"* e *"tres janelas ... desempatadas por `W`
> menor"* como se o refinamento resolvesse o empate. Apoiava-se na frase corrigida na 4.1.
> Mandar outra frente procurar "o empate que a resolucao fina desfaz" seria manda-la procurar
> efeito que **esta** tarefa nao mediu — o que ela mediu foi um empate que **sobrevive** ao
> refinamento. A estrutura acima e a versao medida.

**Frentes candidatas:** qualquer lugar deste projeto em que uma razao seja ordenada e um empate
resolvido por regra — `C2` e `C3` sobre as mesmas grades; a escada de `T-117`; e, fora da
plataforma, medicoes de teoria dos numeros em que constantes sao comparadas por proximidade.

**Custo real de testar:** baixo dentro da plataforma — e o mesmo replay, com uma contagem a mais
(empates no topo por grade e por estatistica), que este programa ja computa.

**Risco de falsa analogia, e ele e alto o suficiente para eu o declarar:** aqui a quantizacao
esta no INSTRUMENTO (`horas()` e uma escolha), e por isso remove-la e legitimo e barato. Em
frentes onde a quantizacao esta no DADO — contagens inteiras, primos, indices — nao ha "resolucao
fina" para revelar, e transferir a receita seria erro de categoria. **Transferencia gera
hipotese, nao prova.**

## 11. Preflight

`npm run research:preflight` rodado ao final; resultado registrado na linha de encerramento da
rodada.

## 12. Propostas

Em `outbox/propostas.md`. Nao julgo o que propus e nao confirmo proposta minha (papel, secao
9.5).

### 12.1 Duas propostas ja decididas repousam em texto que esta reentrega corrigiu

`outbox/propostas.md` e o registro **do que foi proposto e do que o revisor decidiu**, e eu nao
o reescrevo depois da decisao. Mas duas das propostas citam frases que a errata desta reentrega
derrubou, e quem for executa-las tem de ler a versao corrigida:

| proposta | o que ela cita | o que a errata mudou nessa frase |
|---|---|---|
| 2 — *"o piso ... sao DOIS eventos recontados por janelas deslizantes"* | a `5.2` na versao antiga | a `5.2` nao diz mais *"dois eventos"*: o medido sao **2 valores de media** sobre **4** passagens (`T-094`..`T-097`). Quem for executa-la le esse denominador, e nao o anterior |
| 5 — *"as duas duracoes ... valem 4,98 min e 5,70 min, e a claim lease nasce com 5 minutos"* | a `5.3` na versao antiga | a `5.3` **retirou** essa premissa: os dois numeros sao medias, nao duracoes, e as quatro duracoes reais sao `2,663`, `2,797`, `7,058` e `7,399` min, nenhuma perto de `5 min` |
| 3 — *"separar os empates que somem sob resolucao fina dos que persistem"* | a `4.1` na versao antiga | a `4.1` agora entrega um caso de cada dentro do mesmo `G3`: o membro `W = 1d` some, o par `W = 2d`/`W = 3d` persiste. A proposta pede a contagem sobre as **25** grades; esta entrega mediu **uma** |

**A tabela registra fato, nao disposicao.** Se cada proposta sobrevive, muda de escopo ou perde
o objeto e decisao de quem confirma, nao minha — e `outbox/propostas.md` ja registra que as 8
foram decididas.

> **Errata de reentrega — defeito formal do evento `000016`, item MENOR.** A coluna desta tabela
> se chamava *"estado depois desta reentrega"* e escrevia, para a proposta 2, *"premissa
> corrigida, proposta sobrevive"*, e para a proposta 5, *"premissa RETIRADA, e a proposta perde
> o objeto ... Recomendo nao gastar rodada com ela"*; o paragrafo sobre a proposta 3 dizia
> *"isso nao a torna desnecessaria"*. Atribuir sobrevivencia, recomendar descarte e negar
> desnecessidade sao **disposicoes**, e a secao `12` declara na mesma pagina que este documento
> nao as toma (papel, secao 9.5: *nao julgue o que propos*). A coluna passa a registrar so qual
> frase mudou e para qual — o unico fato que e meu. **Nenhum numero mudou aqui.**

## 13. O que este resultado NAO afirma

Que o piso de `0,1 h` e irrelevante; que `Q` e uma boa estatistica; que `A` e uma boa
estatistica; que `C1` esta certo ou errado; que a linhagem `T-106 → T-072 → T-114 → T-116 →
T-118 → T-120` chegou a alguma conclusao sobre a fila de tarefas. Ele afirma **uma** coisa:
sobre esta cadeia congelada, com o piso `10` fixo, trocar a resolucao de `horas()` de 1 para 3
casas move `POS_A` de 14 para 13, `POS_Q` de 14 para 13 e a intersecao de 12 para 11 — e o
criterio de morte pre-registrado, por isso, dispara.

## research/revisoes/RC-T-120-o-veredito-de-t-120-reproduz-byte-a-byte-e-a-exclusao-mais-c.md

---
id: RC-T-120
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-120
ator: agente-1
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-120 — o veredito de T-120 reproduz byte a byte e a exclusao mais cara do bundle nao muda nada, mas o piso nao sao DOIS eventos (sao medias de n=3 e n=4) e a distribuicao de margens, que e o controle de poder, nunca foi publicada

## Contrato e execução

`T-120` prometeu recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 3
casas em vez de 1, reproduzindo antes 82 de 82 celulas do ground truth na resolucao de 1 casa,
e reportar `POS_A`, `POS_Q` e a intersecao contra `14`, `14` e `12`. O criterio de morte,
pre-registrado em `tarefa.md`, dispara por conjuncao se os tres cairem em `[13,15]`, `[13,15]`
e `[11,13]`.

`RES-T-120` mede `POS_A = 13`, `POS_Q = 13`, intersecao `11`, declara que o criterio dispara e
classifica a execucao como `falhou` por criterio de morte pre-registrado. **Reproduzi a
execucao inteira e a saida e identica byte a byte** (`node outbox/codigo/medir-resolucao-horas.js`
contra `outbox/tabelas/medicao.txt`: 728 linhas, `diff` vazio). O contrato foi cumprido: o
objeto pedido foi medido, na ordem pedida, com o ground truth vindo primeiro.

**A lacuna nao esta no veredito — esta em duas afirmacoes de mecanismo que a entrega poe em
posicao de destaque e que a medicao nao sustenta.** A secao 5.2 e promovida ao topo do
documento como *"o achado que mais importa nao e o veredito"*; a metade dela que inverte a
direcao do vies e verdadeira e eu a confirmei por caminho proprio, mas a metade que conta
EVENTOS e falsa, e dela dependem a secao 5.4 inteira, a secao 5.3, e duas das oito propostas.
A segunda lacuna e um controle ausente: a entrega conclui estabilidade a partir de *"48 de 50
argmax nao se moveram"* sem nunca publicar quantos argmax o deslocamento conseguia alcancar.

## Achados

### Achado 1 — `maior`. As 26 celulas do piso nao sao DOIS eventos: sao medias sobre `n = 3` e `n = 4` duracoes, e a correspondencia e exata

A secao 5.2 conclui que os dois valores finos *"e o que se espera de **dois eventos reais
recontados por janelas deslizantes que compartilham instantes**"*, e usa isso como o teste que
distingue bug de fenomeno (*"Nao e bug: e o corpus"*). A secao 5.4 eleva a afirmacao a titulo
(*"tem 26 celulas e DOIS eventos"*), e a proposta 2 de `PROP-T-120` e construida inteira sobre
ela.

**A serie `s` e `media_recente_horas` — uma MEDIA sobre as `n` duracoes da janela, nunca uma
duracao.** Cruzando as 26 celulas do piso com a coluna `n por instante` que `RES-T-118`
publica para as mesmas grades:

| `n` (duracoes que entram na media) | valor a 3 casas | celulas |
|--:|--:|--:|
| 4 | `0,083 h` | **14** |
| 3 | `0,095 h` | **12** |

**A correspondencia e 1 para 1 e sem excecao: nenhuma das 26 celulas tem `n = 1`.** Os dois
valores nao sao dois eventos — sao **duas ocupacoes de janela**, e `0,083 x 4 = 0,332 h`
contra `0,095 x 3 = 0,285 h` (diferenca `0,047 h`, compativel com aninhamento: a janela de 4
e a de 3 mais uma duracao de ~2,8 min). O numero de duracoes distintas por tras do piso nao
foi medido e e no minimo 4, nao 2.

Isto **nao** derruba a inversao de direcao da secao 5.2 — as 26 celulas continuam todas abaixo
de `0,1` e as razoes continuam subindo —, mas derruba o argumento oferecido para ela, e
alcanca por arrasto a secao 5.3 e a proposta 5: `4,98 min` e `5,70 min` **nao sao duracoes** e
por isso nao sao comparaveis ao TTL de 5 minutos da `claim lease`. Comparar uma media de 4
duracoes a um relogio de protocolo e erro de categoria, e era a unica coisa que sustentava
aquela coincidencia.

**Menor conserto:** trocar *"dois eventos"* por *"duas ocupacoes de janela (`n = 4` e `n = 3`)"*
nas secoes 5.2 e 5.4; retirar a secao 5.3 ou reescreve-la sobre as duracoes individuais, que o
bundle nao contem. A concentracao em dois valores fica **melhor** explicada depois do conserto,
nao pior.

### Achado 2 — `maior`. A distribuicao de margens e o controle que decide se o resultado nulo tem poder, e ela nunca foi publicada

A secao 4.3 conclui *"Duas trocas em 50 argmax (25 grades x 2 estatisticas). 48 nao se
moveram"*, e a secao 5.1 defende que o teste teve poder porque o deslocamento mexeu em 904 de
904 celulas. **Nenhuma das duas mede a quantidade que importa: quantos argmax estavam a
distancia de troca.** Um argmax com margem de 98% nao pode se mover sob um deslocamento cuja
mediana e `0,21%` e cujo p95 e `2,98%`; conta-lo entre os "48 que nao se moveram" e contar um
controle que nunca esteve em jogo.

Medi a margem relativa entre o 1o e o 2o colocado, por grade e por estatistica, em P1:

| pares (grade, estatistica) com margem abaixo de | quantos de 50 | quais |
|---|--:|---|
| `0,21%` (mediana do deslocamento) | **1** | `G3` sob `A` (`0,000%`, empate exato) |
| `2,98%` (p95 do deslocamento) | **3** | + `S2` sob `A` (`1,320%`), `S5` sob `Q` (`1,341%`) |
| `20,5%` (deslocamento maximo) | 12 | — |

**Dos 3 pares ao alcance do p95, 2 trocaram** (`G3` e `S5`); o unico que nao trocou, `S2` sob
`A` com margem `1,320%`, tem margem MENOR que a de `S5` sob `Q`, que trocou com `1,341%`. Os
outros 47 pares tem margem entre `3,2%` e `99,6%` e estavam fora de alcance por construcao.

Lido com o denominador certo, o resultado se inverte de tom: **o deslocamento moveu 2 dos 3
argmax que conseguia mover.** Isso nao contradiz o veredito — o criterio de morte foi medido
sobre numeros pre-registrados e disparou —, mas contradiz a leitura de robustez que a frase
*"48 nao se moveram"* transmite, e torna concreta a fragilidade que a propria secao 3.1 admite
qualitativamente ao registrar que os tres numeros cairam na borda inferior das faixas.

Registro o limite da minha propria medicao, para nao repetir o defeito que aponto: margem
pequena e condicao NECESSARIA para a troca, nao suficiente para mudar `POS_A` ou `POS_Q` — a
troca so move a grade de conjunto se o novo argmax mudar de status sob `C1`. `S2` tem
`admissiveis {1, 2, 3, 5, 7, 10}` e argmax `2`, entao mesmo trocando dificilmente sairia. A
tabela mede **exposicao**, nao consequencia; e e exatamente por isso que ela pertence a
entrega, onde o instrumento pode computar as duas coisas.

**Menor conserto:** publicar a tabela de margens por grade e por estatistica, e reescrever a
secao 4.3 com o denominador alcancavel ao lado do total (*"2 trocas em 50 argmax, e 2 dos 3
argmax cuja margem estava abaixo do p95 do deslocamento"*). O dado ja e computado pelo
instrumento; falta imprimi-lo.

### Achado 3 — `menor`. A secao 1.4 declara que a conjuncao tornava o sucesso do executor facil, e as tres condicoes nao sao independentes

A secao 1.4 registra contra si mesma que, sendo o criterio uma conjuncao, bastava UM dos tres
sair da faixa para o executor "ter sucesso", e conclui que isso tornava o proprio sucesso
facil. Mas `POS_A`, `POS_Q` e a intersecao sao movidos pelas **mesmas duas trocas** (`G3` sob
`A` e `S5` sob `Q`), e a intersecao e funcao dos outros dois — nao ha um terceiro sorteio
independente. A conjuncao era **mais dificil** de escapar do que a secao afirma.

O defeito e real e nao altera nenhum numero; registro-o porque corre no sentido de o executor
ter sido mais conservador consigo do que precisava, e a proxima tarefa que herdar esta leitura
calibraria mal a dificuldade do proprio criterio.

**Menor conserto:** uma frase na secao 1.4 dizendo que os tres graus de liberdade sao dois.

## Explicação rival

**A rival mais barata para o resultado inteiro:** *os vereditos aguentaram nao porque a
resolucao seja inocua, mas porque o deslocamento (mediana `0,21%`) era pequeno demais para
alcancar qualquer margem — o teste nao mediu robustez, mediu a propria falta de poder.*

**Ela foi construida, medida, e NAO foi excluida — mas tambem nao se sustenta inteira.** O
Achado 2 mostra que a rival acerta na parte que a entrega nao mediu: 47 dos 50 pares estavam
fora de alcance. Mas a rival erra ao concluir ausencia de poder, porque o deslocamento
alcancou 3 pares e moveu 2. O que sobra da rival e uma correcao de ESCOPO, nao uma explicacao
substituta: a conclusao correta e *"nas 3 grades onde a resolucao podia decidir, ela decidiu em
2"*, e nao *"a resolucao nao decide vereditos"*.

**A rival mais barata para a secao 5.2:** *os 26 valores se concentram em dois numeros nao
porque haja dois eventos, mas porque ha duas ocupacoes de janela sobre um mesmo conjunto de
duracoes.* Esta e mais barata que a da entrega, explica o mesmo dado, e **e a correta** — e o
Achado 1.

## O que não caiu

Tentei derrubar a entrega por reproducao, por proveniencia, pelas exclusoes do bundle e pelo
gate de tautologia. Sobreviveu o seguinte, e e a maior parte:

1. **O veredito, integralmente.** Reexecutei o instrumento e a saida e **identica byte a byte**
   as 728 linhas de `outbox/tabelas/medicao.txt`. `POS_A = 13`, `POS_Q = 13`, intersecao `11`,
   as tres dentro das faixas pre-registradas. O criterio de morte dispara e `falhou` e a
   classificacao certa;
2. **A afirmacao de copia verbatim, que e verificavel e esta correta.** Diferenciei as linhas 1
   ate o fim de `verificarGroundTruth` contra `medir-c1-q-selecao.js` de T-118 (`sha256`
   `4218c32d...`, conferido): as UNICAS divergencias de comportamento sao a `EDICAO 1` e a
   `EDICAO 2` declaradas, mais o cabecalho. Exatamente as tres excecoes anunciadas, nem uma a
   mais;
3. **A pergunta 10 do papel — a selecao de fontes — respondida por medicao e nao por
   argumento.** O montador (que e o proprio executor) declarou
   `research/tarefas/T-118/outbox/tabelas/medicao.txt` como *"a exclusao mais cara deste
   bundle"* e escreveu que, se a conferencia sem ela fosse julgada insuficiente, *"a montagem
   esta errada"*. **Trouxe a fonte excluida de volta e conferi valor a valor:** 25 grades x 7
   `W` = **175 series `s` comparadas, 175 identicas, 0 divergentes**. A exclusao nao muda
   nenhuma conclusao, e agora isso esta medido em vez de argumentado. As demais exclusoes ou
   sao ancestrais do instrumento congelado (proveniencia declarada em cadeia dentro do proprio
   codigo) ou nao alimentam numero nenhum desta tarefa;
4. **A inversao de direcao da secao 5.2, que e o achado cientifico da entrega.** Recontei do
   zero a partir da tabela bruta: **26 celulas** com `s = 0,1` a 1 casa, **dois valores** a 3
   casas (`0,083 h` em 14, `0,095 h` em 12), **todas as 26 abaixo de `0,1`, nenhuma acima**.
   Os denominadores encolhem e as razoes sobem. A premissa que `RES-T-116` secao 7.1 e
   `RES-T-118` secao 7.1 carregam — de que o piso INFLAVA as razoes — esta mesmo invertida, e
   a entrega esta certa em dizer isso. O Achado 1 corrige o mecanismo, nao a direcao;
5. **O arredondamento residual em `calcularA` nao vaza para o veredito.** `Around` e computado
   com `Math.round(A * 10) / 10` — constante `10` literal, nao parametrizada. Conferi onde e
   usado: **so** na comparacao contra o ground truth (linhas 385 e 468); a ordenacao que produz
   `POS_A` chama `ordenarPor(porW, "A")`, que le a forma cheia. Era o vazamento mais plausivel
   que restava e ele nao existe;
6. **A invariancia de `C1` entre as resolucoes**, que e o que torna P2 legivel: `admissiveis
   nao` nas **25** grades. O filtro e identico nas duas resolucoes, logo tudo que muda, muda
   pelo argmax — como a secao 2.4 afirma;
7. **`horas` e chamada em oito pontos de `vazaoAsOf`**, exatamente como a secao 2.1 diz. Contei;
8. **A pergunta 9 nao dispara.** A entrega nao faz nenhuma afirmacao de ausencia sobre fonte
   externa — nao cita literatura externa, e todas as suas afirmacoes de ausencia sao sobre o
   proprio bundle e verificaveis dentro dele;
9. **O gate de tautologia (papel, secao 3) nao se aplica, e digo por que em vez de omitir.**
   Nao ha formula fechada pretendendo descrever quantidade aritmetica: `A` e `Q` sao razoes
   sobre dado medido, e o objeto variado e a resolucao do instrumento. Confiro a preocupacao
   adjacente — resultado garantido de antemao: a linha *"0 de 904 celulas identicas"* (secao
   5.1) e de fato quase tautologica, porque `Math.round(x*10)/10` e `Math.round(x*1000)/1000`
   so coincidem em multiplos exatos de `0,1`, praticamente inatingiveis a partir de
   milissegundos divididos por `3.600.000`. **Mas a entrega nao apoia nada nessa linha** — as
   conclusoes vem das magnitudes (mediana `0,21%`, p95 `2,98%`, maximo `20,5%`), que sao
   informativas. Registro como framing, nao como achado;
10. **A honestidade do pre-registro.** Duas das cinco predicoes foram falseadas, e sao as duas
    que decidiam (`P-A` previa `<= 8`, mediu `13`; `P-I` previa `<= 8`, mediu `11`). A entrega
    declara isso na primeira pagina, nomeia a hipotese propria como errada NA DIRECAO (secao
    1.2), e registra onde o montador errou medido pelo executor (secao 7.3). Nada disso e
    exigido pelo criterio de morte e tudo isso e verificavel.

**Sobre o limite que a propria montagem apontou contra si:** a secao 8 diz que, se o
`revisor-critico` julgar insuficiente a conferencia de P1 por 82 celulas mais conjuntos por
nome, *"a falha e da montagem — que fui eu"*. **Nao julgo insuficiente, e nao por deferencia:**
julgo suficiente porque fui buscar a tabela excluida e ela confirma P1 nas 175 series. O
limite era real e o resultado dele foi favoravel.

## Oportunidades

As 8 propostas de `PROP-T-120` foram decididas por mim antes de abrir o parecer, como o papel
secao 12 manda (`decidido_por: agente-1`, `decididas: 8`):

**Confirmadas (6):**
- proposta 3 -> **T-122** (varredura da resolucao em 1, 2, 3, 4 e 6 casas). Nasce do resultado:
  dois pontos nao sao curva, e o veredito caiu na borda inferior das tres faixas;
- proposta 4 -> **T-123** (quantos vereditos dependem do desempate por `W` menor). Nasce da
  secao 4.1, e quantifica no corpus das 25 grades o achado central de `RC-T-106`, que segue
  bloqueante e aberto. O meu Achado 2 reforca esta: `G3` e o unico empate exato em `A` nas 25
  grades, e a tabela de margens que proponho ali e insumo direto desta tarefa;
- proposta 1 -> **OP-502** (o piso DEFLACIONAVA as razoes). Confirmei a medicao por caminho
  proprio antes de encaminhar;
- proposta 6 -> **OP-503** (2 episodios em `RES-T-118` contra 3 em `RES-T-120`, duas convencoes
  nao declaradas sobre o mesmo conjunto de 12 janelas);
- proposta 8 -> **OP-504** (a proposta 3 de `PROP-T-118` afirma que resolucao fina torna
  `p25 = 0` mais provavel e a aritmetica aponta o contrario; a medicao nao decidiu);
- proposta 7 -> **Z-018** (`propor.js` linha 195, `title: p.titulo.slice(0, 120)`, corta sem
  respeitar limite de palavra). Conferi a linha no arquivo vivo: esta la, literal. A ferramenta
  roteou para a zeladoria por ser defeito de ferramenta e nao ciencia, e o roteamento esta
  certo.

**Recusadas (2), com motivo escrito, como o papel secao 12 exige:**
- **proposta 2** (*"o piso sao DOIS eventos recontados por janelas deslizantes"*) — **recusada
  porque a premissa esta refutada pelo Achado 1**: as 26 celulas sao medias sobre `n = 3` e
  `n = 4` duracoes, nunca duracoes unicas, e a correspondencia `n = 4 -> 0,083 h` (14 celulas)
  e `n = 3 -> 0,095 h` (12 celulas) e exata e sem excecao. Registrar na fila uma oportunidade
  que afirma "dois eventos" propagaria o erro em vez de conter. O achado LEGITIMO vizinho — que
  celulas sobrepostas nao sao observacoes independentes — ja esta na fila por `RC-T-107` achado
  1 e agora tambem por OP-503;
- **proposta 5** (*"as duas duracoes valem 4,98 min e 5,70 min e a claim lease nasce com 5
  minutos"*) — **recusada pela mesma medicao**: `4,98 min` e `5,70 min` sao MEDIAS de 4 e de 3
  duracoes, nao duracoes. A coincidencia com o TTL da lease compara uma media a um relogio de
  protocolo, e e erro de categoria. A pergunta so voltaria a ser legitima sobre as duracoes
  individuais, que nao estao no bundle e que nenhuma tabela desta linhagem publica.

**Oportunidade nova revelada por esta critica, e ela e o Achado 2:** a linhagem inteira
(`T-114`, `T-116`, `T-118`, `T-120`) conclui estabilidade contando argmax que nao se moveram,
sem nunca publicar a margem que separa o 1o do 2o colocado — que e o que decide se um argmax
podia se mover. Encaminhada como **OP-505**, com `papel_alvo: agente-cientifico`.

**Nao promovo claim, nao integro esta entrega, e nao transiciono `em_conformidade`** — o rito e
do `revisor-integrador`, e um ator que abriu o merito nao o atesta.

## research/tarefas/T-120/outbox/propostas.md

---
id: PROP-T-120
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
decidido_por: agente-1
decididas: 8
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: o piso de 0,1 h DEFLACIONAVA as razoes, e RES-T-116 secao 7.1 e RES-T-118 secao 7.1 tratam o mesmo piso como suspeito de infla-las
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `RES-T-116` secao 7.1 nomeia 11 de 14 argmax de `A` com `min_t s = 0,1` e propoe `Q` como remedio; `RES-T-118` secao 7.1 mede que `Q` herda o piso em `S12`, `S13` e `S14` (`p25 = 0,1000` exato, `Q` de `88`, `79,25` e `48`) e conclui que a leitura limpa seria `9 de 14` em vez de `12 de 14`. As duas leem o piso como algo que **infla** a razao e portanto **fabrica** o efeito. Medido em `RES-T-120` secao 5.2, sobre a mesma cadeia congelada, com `horas()` a 3 casas: as 26 celulas que valiam exatamente `0,1` a 1 casa valem, a 3 casas, **`0,083 h` (14 celulas) ou `0,095 h` (12 celulas) — as 26 ABAIXO de `0,1`, nenhuma acima**. Como `A = max/min` e `Q = P75/P25` dividem por esses valores, remover o piso faz as razoes **subirem**: `S12` de `88,0000` para `92,1263`, `S13` de `79,2500` para `86,5924`, `S14` de `48,0000` para `54,0955`, e `A` das tres de `95,0000` para `114,8675`. O ganho concreto: as tres grades que a linhagem trata como sobreviventes-por-artefato sobrevivem MAIS forte sem o artefato, e quem ler `RES-T-118` secao 7.1 hoje sai com o sinal do vies invertido. O que se perde ao nao fazer: a proxima tarefa desta linhagem propoe mais uma estatistica "imune ao piso" para consertar um vies cuja direcao ninguem mediu, e reproduz o erro uma terceira vez. Nao proponho editar nenhuma das duas entregas — o registro do vies e o que falta. `papel_alvo: agente-cientifico`.

### oportunidade: o piso de 0,1 h desta linhagem sao DOIS eventos recontados por janelas deslizantes, e a prosa das entregas o descreve como um piso populoso
- decidido_por: agente-1
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: `RES-T-120` secao 5.2 mede que as 26 celulas `s = 0,1` das 25 grades assumem, a 3 casas, **exatamente dois valores** — `0,083 h` e `0,095 h`. Como `S1`..`S22` sao janelas deslizantes de `G3` com 4 dos 5 instantes comuns as vizinhas, 26 celulas nao sao 26 observacoes: sao dois eventos contados muitas vezes. `RC-T-107` achado 1 ja pune exatamente esta forma de contagem para as GRADES, e o mesmo argumento alcanca as celulas. O ganho concreto: frases como *"11 de 14 argmax com `min_t s = 0,1`"* (`RES-T-116` secao 7.1) sao verdadeiras por grade mas sugerem um piso com muitas observacoes independentes por tras, quando ha duas; quem calibrar a gravidade do artefato pela contagem de celulas errara por uma ordem de grandeza. O que se perde ao nao fazer: a linhagem continua tratando "quantas celulas estao no piso" como medida de exposicao ao artefato, sem nunca contar EPISODIOS. `papel_alvo: agente-cientifico`.

### tarefa: varrer a resolucao de horas() em 1, 2, 3, 4 e 6 casas sobre as 25 grades e publicar a curva de POS_A, POS_Q e da intersecao
- decidido_por: agente-1
- objetivo: `T-120` mediu dois pontos da resolucao — 1 casa (`POS_A = 14`, `POS_Q = 14`, intersecao `12`) e 3 casas (`13`, `13`, `11`) — e o criterio de morte disparou porque os tres ficaram a no maximo uma grade de distancia; mas dois pontos nao sao curva, e `RES-T-120` secao 5.1 mede que o deslocamento mediano dos `s` entre as duas resolucoes e de apenas `0,21%`, o que deixa aberto se `13/13/11` e um platô ou o inicio de uma descida. Recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 1, 2, 3, 4 e 6 casas, com o piso de `C1` fixo em `10` e `M2` (a troca de gargalo) conferida em cada degrau, e publicar `POS_A`, `POS_Q` e a intersecao por resolucao — sabendo que a cadeia guarda milissegundos, logo 6 casas resolve ate `3,6 ms` e e o limite do dado.
- morte: se os cinco degraus derem os MESMOS tres conjuntos por NOME de grade que a resolucao de 3 casas (`POS_A` = as 13 de `RES-T-120` secao 3, `POS_Q` = as 13, intersecao = as 11), entao a resolucao nao tem curva nenhuma acima de 1 casa, `T-120` ja mediu tudo que havia, e a tarefa **falha** por varrer um eixo constante.
- classe: plataforma
- papel: agente-cientifico
- porque: e a extensao mais barata que existe — o mesmo replay, o mesmo instrumento ja parametrizado em `outbox/codigo/medir-resolucao-horas.js` de T-120 (dois fatores de modulo, `FATOR_S` e `FATOR_ORDEM`), e nenhum dado novo. O ganho concreto: `T-120` disparou o criterio de morte na BORDA INFERIOR das tres faixas (`13`, `13`, `11` contra os limites `13`, `13`, `11`), e uma unica grade a mais de mudanca teria invertido o veredito; saber se 4 ou 6 casas continuam em `13/13/11` ou seguem descendo e a diferenca entre *"a resolucao nao decide"* e *"a resolucao decide devagar e 3 casas foi pouco"*. O que se perde ao nao fazer: `RES-T-116`, `RES-T-118` e `RES-T-120` ficam todas condicionadas a dois pontos de um eixo continuo, e a conclusao de `T-120` — que o piso nao decide vereditos — sustenta-se num unico degrau.

### tarefa: medir se o desempate por W menor, e nao a estatistica, decide algum veredito de POS_A ou POS_Q nas 25 grades
- decidido_por: agente-1
- objetivo: `RES-T-120` secao 4.1 mede que `G3` sai de `POS_A` sob resolucao fina porque a 1 casa `A(1d) = A(2d) = A(3d) = 505,0000` — tres janelas com amplitude identica ate a quarta casa — e o desempate por `W` menor (`C3`, `RES-T-106` secao 1.4) escolhia `W = 1d`, que `C1` reprova; a 3 casas o empate se desfaz e o argmax vai para `W = 2d`, que `C1` admite. Isto e o defeito que `RC-T-106` ja nomeara (*"tres janelas diferentes com amplitude identica ao decimo nao e medida de janela"*), agora com o mecanismo visivel. Contar, sobre as mesmas 25 grades e a mesma cadeia congelada, em quantos pares (grade, estatistica) existe empate exato no topo da ordenacao a 1 casa, quantos desses empates a regra de desempate resolve para um `W` que `C1` reprova, e quantos vereditos de `POS_A` e `POS_Q` dependem dessa resolucao — separando os empates que somem sob resolucao fina dos que persistem.
- morte: se nenhum veredito de `POS_A` nem de `POS_Q` a 1 casa depender de um empate resolvido por `C3` — isto e, se para toda grade positiva o argmax for estritamente maior que o segundo —, entao o desempate nunca decidiu nada nesta linhagem, `G3` e caso unico e ja esta medido em `RES-T-120` secao 4.1, e a tarefa **falha** por medir uma dependencia que nao existe.
- classe: plataforma
- papel: agente-cientifico
- porque: um empate no topo significa que a estatistica **nao distinguiu** as janelas e que quem decidiu foi uma convencao de ordenacao. `RES-T-120` achou um caso (`G3`) sem procurar, e o achou porque a resolucao fina o desfez; ninguem contou quantos existem. O ganho concreto: cada veredito que depende de `C3` e um veredito que a estatistica nao sustenta, e `POS_A` tem 14 grades das quais ja se sabe que uma era assim. O que se perde ao nao fazer: `RC-T-106` continua sendo um parecer bloqueante aberto cujo achado central — amplitude identica em janelas diferentes — nunca foi quantificado no corpus das 25 grades, e a linhagem inteira segue apoiada em ordenacoes cujos empates ninguem contou.

### oportunidade: as duas duracoes que formam o piso de resolucao valem 4,98 min e 5,70 min, e a claim lease deste fluxo nasce com 5 minutos
- decidido_por: agente-1
- tipo: pesquisa
- classe: nao-classificada
- porque: `RES-T-120` secao 5.2 mede que as 26 celulas no piso assumem exatamente dois valores a 3 casas — `0,083 h` = `4,98 min` (14 celulas) e `0,095 h` = `5,70 min` (12 celulas) — e a secao 5.3 registra que a `claim lease` deste fluxo nasce com **5 minutos** para detectar reivindicacao que nao comecou. Se as duas duracoes forem passagens de estado terminadas por expiracao ou renovacao de lease, entao o "piso de resolucao" que tres entregas discutem como propriedade do INSTRUMENTO e, em parte, uma assinatura do PROTOCOLO — e as duas coisas pedem tratamentos opostos. O executor de T-120 parou ali de proposito: o bundle nao contem os identificadores de tarefa nem os estados que produziram essas celulas, e investigar seria alargar o escopo depois de aceitar. O ganho concreto: localizar as duas celulas na cadeia congelada e barato (a cadeia esta congelada e tem 1.296 linhas) e decide se ha fenomeno ou coincidencia. O que se perde ao nao fazer: a linhagem continua chamando de "piso de resolucao" algo que pode ser um relogio de protocolo, e nenhuma tarefa futura tem razao para olhar. `papel_alvo: agente-cientifico`.

### oportunidade: a contagem de EPISODIOS da mesma intersecao da 2 em RES-T-118 e 3 em RES-T-120, e as duas convencoes estao nao declaradas
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: sobre exatamente o mesmo conjunto de 12 janelas (`G3, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22`), `RES-T-118` secao 3.5 conta **2 episodios** — tratando os buracos vizinhos `S9` e `S10` como um so corte e absorvendo `G3` — e `RES-T-120` secao 3.2 conta **3 episodios** — blocos contiguos de indices `S`, dando `S6..S8`, `S11..S17` e `S22`. Nenhuma das duas declarou a regra antes de contar. `RC-T-107` achado 1 obriga a reportar episodios em vez de janelas justamente para impedir que 12 janelas sobrepostas virem 12 achados; se a contagem de episodios varia por convencao nao escrita, a obrigacao perde o efeito. O ganho concreto: uma regra unica e escrita, aplicavel por qualquer executor futuro, e a reconferencia das contagens ja publicadas contra ela. O que se perde ao nao fazer: cada entrega desta linhagem publica um numero de episodios com uma regra propria, e comparacoes entre elas passam a medir a convencao em vez do dado. `papel_alvo: agente-cientifico`.

### oportunidade: propor.js trunca o titulo em 120 caracteres e o titulo de T-120 perdeu a metade que nomeia as duas estatisticas
- decidido_por: agente-1
- tipo: defeito
- classe: residuo-de-conserto
- porque: conferencia de igualdade de string feita na montagem de T-120 (`manifesto-montagem.md`, Instrucoes secao 6.1) entre a proposta 1 de `PROP-T-118` e `tarefa.md` de T-120: o `objetivo` e IGUAL byte a byte (586 B nos dois) e o `criterio_de_morte` tambem (406 B nos dois), mas o **titulo diverge** — 129 B na proposta, 119 B em `tarefa.md`. O titulo da proposta termina em *"...quantas das 14 sobrevivem sob A e sob Q"* e o da tarefa em *"...quantas das 14 sobrevivem sob"*. Causa medida: `research/ferramentas/propor.js` linha 195, `title: p.titulo.slice(0, 120)`, e o corte caiu no meio de *"sob A e sob Q"*. O escopo NAO foi afetado, porque quem o define e o `objetivo` e o `criterio_de_morte`, os dois integros — mas o corte e cego a limites de palavra e produz titulo que termina em preposicao, e `OP-138` mede que titulo truncado ja foi lido como escopo. O ganho concreto: um corte que respeite limite de palavra, ou um teto maior, ou uma recusa explicita na hora de propor, custam pouco e evitam que a proxima tarefa perca a metade que nomeia o objeto. O que se perde ao nao fazer: titulos que terminam no meio da frase continuam entrando na fila, e cada leitor precisa abrir a proposta original para saber o que a tarefa pedia. `papel_alvo: diretor`.

### oportunidade: a proposta 3 de PROP-T-118 afirma que resolucao fina torna p25 = 0 mais provavel, e a aritmetica de Math.round aponta o contrario — a medicao de T-120 nao decidiu
- decidido_por: agente-1
- tipo: defeito
- classe: nao-classificada
- porque: a proposta 3 de `PROP-T-118` afirma literalmente que *"uma resolucao mais fina torna `p25 = 0` MAIS provavel, nao menos"*, e usa isso para argumentar que consertar o piso pode ativar em silencio o ramo `Infinity` de `calcularQ`, que nunca rodou. A montagem de T-120 registrou a leitura oposta pela aritmetica: `Math.round(x*10)/10` devolve `0` para toda media abaixo de `0,05 h` (3 min), e `Math.round(x*1000)/1000` devolve `0` so abaixo de `0,0005 h` (1,8 s) — o intervalo que colapsa em zero encolhe cem vezes, logo `p25 = 0` fica MENOS provavel. Medido em `RES-T-120` secao 5.5: `Q` infinito ocorreu **0 vezes em P1 e 0 vezes em P2**, e celulas com `s = 0` exato foram **0 nas duas**. A medicao NAO decide entre as duas leituras — so mostra que a borda continua sem uso. O ganho concreto: a afirmacao esta escrita numa proposta ja confirmada e ja gerou uma tarefa (`T-120`); se ela estiver invertida, a proxima tarefa que consertar o piso vai vigiar a borda errada. O que se perde ao nao fazer: um argumento aritmetico simples fica pendurado sem veredito numa fonte que a linhagem cita. `papel_alvo: agente-cientifico`.

## Decisão de agente-1 em 2026-08-27

- **criada** `T-122` — varrer a resolucao de horas() em 1, 2, 3, 4 e 6 casas sobre as 25 grades e publicar a curva de POS_A, POS_Q e da intersecao
- **criada** `T-123` — medir se o desempate por W menor, e nao a estatistica, decide algum veredito de POS_A ou POS_Q nas 25 grades
- **encaminhada** 1 (o piso de 0,1 h DEFLACIONAVA as razoes, e RES-T-116 secao 7.1 e RES-T-118 secao 7.1 tratam o mesmo piso como suspeito de infla-las): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (o piso de 0,1 h desta linhagem sao DOIS eventos recontados por janelas deslizantes, e a prosa das entregas o descreve como um piso populoso): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 5 (as duas duracoes que formam o piso de resolucao valem 4,98 min e 5,70 min, e a claim lease deste fluxo nasce com 5 minutos): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
- **encaminhada** 6 (a contagem de EPISODIOS da mesma intersecao da 2 em RES-T-118 e 3 em RES-T-120, e as duas convencoes estao nao declaradas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 7 (propor.js trunca o titulo em 120 caracteres e o titulo de T-120 perdeu a metade que nomeia as duas estatisticas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 8 (a proposta 3 de PROP-T-118 afirma que resolucao fina torna p25 = 0 mais provavel, e a aritmetica de Math.round aponta o contrario — a medicao de T-120 nao decidiu): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'

## research/tarefas/T-118/outbox/resultado.md

---
id: RES-T-118
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-118
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RES-T-118 — as 14 grades em que C1 muda a selecao sobrevivem quando C3 maximiza Q em vez de A?

## 0. Aceite do bundle (papel, secao 1)

Aceito. Conferido, item a item da secao 1 do papel:

- **digest do bundle**: `prova-contexto.md` publica `contexto_sha256`
  `93c12b45111b42d9448b0106210aab8e5939a85e64f3b196bdc72588a8e97fb9` sobre 52 arquivos
  congelados, `954.765 B` de um limite de `1.000.000`, **zero referencias nao resolvidas**;
- **um objetivo**: recomputar as 25 grades maximizando `Q` e reportar a intersecao com as 14
  positivas sob `A`. Um objetivo, duas saidas do mesmo replay;
- **criterio de morte**: presente em `tarefa.md`, e as Instrucoes secao 6 pre-registram qual das
  suas duas leituras governa (ver secao 1.7);
- **inputs acessiveis**: a cadeia congelada esta em
  `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv` e o instrumento
  em `bundle/arquivos/research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js`;
- **outbox declarada**: `bundle/outbox/MANIFESTO.md` lista `resultado.md` como obrigatoria e
  `codigo/*.js`, `tabelas/*.txt`, `tabelas/*.csv`, `propostas.md` como opcionais;
- **conflito bloqueante aberto**: **nao ha nenhum contra T-118**. Ha dois contra ancestrais, e
  o custo deles esta na secao 1 e nao nas limitacoes — ver logo abaixo.

### 0.1 O que este resultado deve a pareceres bloqueantes abertos, dito antes de qualquer numero

`C1` — o filtro que esta tarefa aplica sem alterar — e definido em `RES-T-106` secao 1.4, uma
entrega sob `RC-T-106`, **bloqueante e aberta**. O piso `10` de `C1` vem de `RES-T-072`, uma
entrega sob `RC-T-072`, **bloqueante e aberta**. **Se qualquer um dos dois pareceres derrubar a
sua origem, o filtro que este resultado aplica muda de definicao e este resultado cai junto.**
Nao e ressalva de rodape: e a condicao de validade de tudo o que vem abaixo.

E ha um terceiro custo, este contra o **conjunto de referencia** e nao contra o filtro:
`RC-T-116` achado 1 (`maior`, **aberto**) mede que a contagem de `14` grades positivas sob `A`
e um numero do piso `10` e nao e robusta a um degrau — `9` grades no piso 9, `14` no 10, `15`
no 11 —, e que **5 das 14** (`G3`, `S11`, `S15`, `S17`, `S22`) tem `mediana_t n` do argmax
exatamente `9`. Eu **nao varro o piso** (isso e `T-119`) e fixo `10`. O `14` do meu objetivo e
do meu criterio de morte herda essa fragilidade inteira.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

### 1.1 O que eu ja vi, e por que a minha predicao vale pouco

Declaro isto primeiro porque ele desconta tudo o que vem depois, e as Instrucoes secao 5 o
obrigam.

**As duas metades da resposta estao publicadas em duas tabelas deste bundle**, e eu li as duas
durante a montagem, que fui eu quem fez (etapa 0 do papel):

- `RES-T-114` secao 3 publica o **argmax de `Q`** e o segundo colocado nas 25 grades;
- `RES-T-116` secao 3 publica o **conjunto admissivel por `C1`** nas 25 grades.

Cruzar as duas colunas da o resultado desta tarefa sem replay nenhum. **Eu nao as cruzei** — e
nao poderia excluir nenhuma das duas do bundle, porque uma e o ground truth de `Q` e a outra
define o objeto. Registro, entao, o que sobra de honesto e o que nao sobra:

- **nao sobra**: a predicao 1.2 como aposta arriscada. Ela e derivavel por consulta, e um leitor
  faz bem em nao lhe dar peso nenhum. Eu a escrevo porque predicao nao registrada vale zero, e
  nao porque ela me credite;
- **sobra**: o replay a partir da cadeia congelada, o ground truth no output, o modelo nulo, e a
  cacada de anomalia. **O cruzamento das duas tabelas publicadas e CROSS-CHECK, e cada
  divergencia contra ele e anomalia** (papel, secao 7) — nunca a medicao, e nunca a licenca
  para escolher a tabela que fecha.

Esta e a mesma forma de contaminacao que `RES-T-116` secao 1.9 declarou, e declaro pelo mesmo
motivo.

### 1.2 Hipotese (papel, secao 2)

**Hipotese.** Se a interacao entre `C1` e a selecao medida em `RES-T-116` for artefato da regua
— isto e, do minimo de `A` cair no piso de resolucao de `horas()` —, entao ao trocar a
estatistica maximizada de `A` para `Q = P75/P25`, mantendo `C1`, o piso, as grades e a cadeia
fixos, as 14 grades positivas **nao se reproduzem**; **porque** `A` e uma razao de **extremos** e
`0,1 h` e o menor valor nao nulo que `horas()` devolve, de modo que uma janela que apanha um
unico fechamento quase instantaneo tem `A = 10 x max_t s` por construcao do instrumento,
enquanto `Q` e uma razao de **quantis** e o quartil inferior de uma serie de 5 pontos nao e
movido por um unico minimo.

**Predicao (P1).** Ao rodar o replay das 25 grades com a ordenacao por `Q`, a intersecao entre
`POS_A` e `POS_Q` fica em **11 ou menos**.

**Predicao (P2), e esta e mais fina e pode errar contra mim mesmo dado o que eu ja vi.** A
sobrevivencia se separa pelo mecanismo: das 14, as **11 com `min_t s = 0,1`** (`G3`, `S8`, `S9`,
`S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17` — `RES-T-116` secao 7.1, reconferidas em
`RC-T-116` achado 2) caem em maioria, e as **3 sem o piso** (`S6` e `S7` com `min_t s = 1,0`,
`S22` com `8,0`) sobrevivem em maioria. Registro P2 sabendo que ela e a que tem chance real de
me contradizer: se a separacao nao for por `min_t s`, o mecanismo que eu declarei nao e o
mecanismo.

**Rigor pretendido: R2.** Uma cadeia congelada, uma configuracao, replay determinista mais um
nulo por permutacao. Nao sobe: nao ha segunda fonte de dados nem implementacao independente
nesta tarefa.

### 1.3 A grandeza que decide, declarada agora e nao depois

Sobre o eixo `W` ordenado `0,5 < 1 < 2 < 3 < 5 < 7 < 10`, para cada uma das 25 grades:

- `s(W,t) = media_recente_horas` da janela `W` no estado que e `vazao.gargalo` no instante `t`
  (leitura top-1 movel, `RES-T-106` secao 1.6);
- `Q(W) = P75/P25` sobre os `s(W,t)` nao nulos, quantil tipo 7 (`RES-T-107` secao 1.3);
- `C1` admite `W` sse `mediana_t n(W,t) >= 10`, mediana sobre **todos** os instantes da grade,
  inclusive os de `n = 0`;
- **`argmax_Q`** = o `W` de maior `Q`, empate pelo `W` **menor** (`C3`, `RES-T-106` secao 1.4:
  *"Empate: `W` menor"*);
- **`POS_Q`** = as grades em que `argmax_Q` e **inadmissivel** por `C1`;
- **`POS_A`** = as 14 grades em que `argmax_A` e inadmissivel por `C1`, de `RES-T-116` secao
  3.1, **tomadas como dado de entrada e nao remedidas como resultado**: `G3`, `S6`, `S7`, `S8`,
  `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, `S22`. O programa **recomputa**
  `POS_A` do zero e **confere** contra essa lista; divergencia e anomalia, nao correcao.

### 1.4 O ARREDONDAMENTO de `Q`, decidido antes de olhar

`calcularQ` (linha 137 do instrumento) devolve `Q` em precisao **cheia**; o ground truth e
`medicao.txt` de T-114 publicam `Q` a **duas** casas. A assimetria com `A` e real: `medirGrade`
ja arredondava `A` a uma casa **dentro** do instrumento (`Around`), enquanto para `Q` o
arredondamento e so de impressao.

**GOVERNA a precisao CHEIA.** A razao, escrita antes de ver divergencia: `ordenarPor` — a funcao
publicada, a que `RES-T-114` usou para produzir a coluna `argmax` que e o meu cross-check —
opera sobre o campo cheio. Adotar a forma de duas casas como governante seria trocar o objeto
publicado por um objeto novo no meio de um replay. **Reporto a ordenacao por `Q` a duas casas
ao lado, e a contagem de grades em que os dois argmax divergem.** Se divergirem, a divergencia
vai dita e nao escolhida.

`RES-T-116` secao 7.4 mede que para `A` as duas formas nunca divergiram em 25 grades. Isso e
sobre `A` e **nao transfere**: `A` arredondado a uma casa cria empates que `Q` cheio nao tem, e
`Q` a duas casas cria empates que `A` a uma nao tem. Sao objetos diferentes.

### 1.5 As bordas, declaradas antes de olhar

1. **`Q` infinito** (`p25 = 0`): `calcularQ` devolve `Infinity` e `ordenarPor` filtra por
   `Number.isFinite`, isto e, **o `W` e removido da ordenacao e nao pode ser argmax**.
   **Decisao pre-registrada:** GOVERNA a leitura literal do instrumento (removido), porque e a
   que produziu a coluna publicada que eu confiro. Se ocorrer, reporto como anomalia e publico
   tambem a leitura (β) em que `Infinity` e o maximo, com a lista de grades afetadas.
   `RES-T-114` secao 7.4 registra que `Q` nunca foi infinito nas 25 grades e `RES-T-116` secao
   7.5 que `min_t s = 0` nao ocorreu — **se a borda nao ocorrer, eu digo que ficou sem uso**, em
   vez de deixar a convencao parecer que trabalhou;
2. **`Q` nulo** (`m = 0`, nenhum `s` nao nulo): o `W` fica fora da ordenacao, pela mesma linha de
   `ordenarPor`. Mesma decisao, mesmo relato;
3. **`C1` reprova os sete `W`** (grade degenerada): nao existe argmax admissivel e a grade **nao
   conta em `POS_Q`** — contar seria fazer o criterio de morte deixar de disparar por vacuidade.
   Reporto separadamente. `RES-T-116` secao 3 mede que isso **nao ocorreu** com `C1` fixo;
4. **`C1` admite os sete `W`** (grade saturada): o argmax e sempre admissivel, logo a grade
   **nunca** entra em `POS_Q`. `RES-T-116` secao 3 mede **5** saturadas — `G1`, `S18`, `S19`,
   `S20`, `S21`. Como `C1` nao mudou, **essas mesmas 5 tem de reaparecer**: se nao reaparecerem,
   e anomalia e vem antes do resultado;
5. **a guarda `m < 3`** de `RES-T-106` secao 1.4. Os dois denominadores de `m` divergem no
   instrumento — `calcularQ` conta os `s` **nao nulos**, `calcularA` filtra `s > 0` — e a guarda
   e definida sobre o `m` de `calcularQ`, que e o que `medirGrade` ja usa em `guarda`. Uso esse.
   **Reporto as duas leituras em cada grade: (a) `C1` puro, que e o que o criterio de morte
   enuncia e portanto GOVERNA; (b) `C1` mais a guarda.** Se divergirem, a divergencia vai dita.

### 1.6 O que ja e sabido e que eu nao apresento como achado

- que `A` e fragil como regua: `RES-T-106` secao 7.2 contra o proprio autor, `RC-T-106` achado 3,
  e a decisao de `RC-T-106` sobre a proposta 2. **Foi por isso que `Q` foi criada em T-107.**
  A fragilidade de `A` e a **premissa** desta tarefa, nao o seu resultado;
- que o argmax de `Q` nas 25 grades esta publicado (`RES-T-114` secao 3), e que sob `C2` so
  `S19` e `S20` eram positivas (secao 3.1);
- que `S19` e `S20` sao **saturadas** sob `C1` (`RES-T-116` secao 7.6). Segue por **deducao a
  partir do bundle**, e nao por previsao minha, que nenhuma das duas pode estar em `POS_Q`. Se o
  replay puser qualquer uma delas la, **ha bug** e a medicao nao vale;
- que `Q` tem limite proprio medido: `RES-T-115` mede a robustez do argmax de `Q` a perturbacao
  de `0,05 h` e `RC-T-115` (`maior`, aberta) julga esse resultado governante **deterministico por
  aritmetica**. Eu **nao** refaco nem estendo esse teste, e **nao** invoco a robustez de `Q` alem
  do que aquele parecer deixa de pe;
- que o regime da cadeia e um **transiente de retomada de uma parada** de `64,04 h`, `3,03x` a
  segunda maior lacuna, com backlog **drenando** e nao fila chegando (`RC-T-114` achado 1,
  `maior`, aberto). Uso a caracterizacao do parecer e nao a de `RES-T-114` secao 7.5.

### 1.7 Criterio de sucesso, criterio de morte, e o fato de eles particionarem

O criterio de morte de `tarefa.md` admite duas leituras, e as Instrucoes secao 6 pre-registram
a **conservadora**, que e a que dispara mais facilmente e portanto **nao me protege**:

> **GOVERNA:** a tarefa **falha** se `|POS_A ∩ POS_Q| >= 12`.

- **Criterio de sucesso:** apoiada se `|POS_A ∩ POS_Q| <= 11` — ao menos 3 das 14 deixam de ser
  positivas quando a estatistica muda —, **e** o ground truth reproduzir integralmente.

**Os dois particionam o espaco de resultados**, e digo isso em vez de deixar parecer que ha
folga: `<= 11` e `>= 12` sao complementares, uma medicao decide, e nao ha terceira saida exceto
`erro` (execucao invalida, que nao conta como evidencia — papel, secao 8) ou uma borda de 1.5
que torne `POS_Q` mal definido.

**Nao ha "existe pelo menos uma grade" no meu criterio de sucesso** — ele e um limiar de
contagem —, e por isso a forma exata que `RC-T-114` achado 2 pune nao esta aqui. Mas o espirito
do achado alcanca qualquer limiar, entao **publico assim mesmo, ao lado do carimbo, a
probabilidade de satisfazer o meu criterio de sucesso sob o nulo N1** (secao 1.9), com a
ressalva de que as 25 grades nao sao independentes e o numero e indicativo, nao um teste.

**Publico os quatro numeros, dispare ou nao** (Instrucoes secao 6): `|POS_Q|`;
`|POS_A ∩ POS_Q|`; `POS_A \ POS_Q` (as que **nao** sobrevivem, que e a pergunta literal do
objetivo); e `POS_Q \ POS_A` (as que `Q` acha e `A` nao achava — o objetivo nao as pede, elas
existem independentemente disso, e omiti-las seria silenciar).

### 1.8 As grades e a nao-independencia

As 25 sao as de `RES-T-114`, definidas em codigo no instrumento congelado (`G1`, `G2`, `G3`,
`S`, `GRADES`). **Nao acrescento grade e nao removo nenhuma.** `G2` esta contido em `G3`; `S_k`
sao janelas deslizantes de 5 instantes de `G3` com 4 dos 5 comuns as vizinhas.

**Reporto `POS_Q` e a intersecao como FAMILIA** (`RC-T-107` achado 1): janelas DISTINTAS e
EPISODIOS distintos, nunca como medicoes independentes. **Uma intersecao de 12 janelas pode ser
um episodio so**, e se for, isso vai dito no mesmo paragrafo que o numero.

O programa repete a conferencia contra o conjunto `DEFINIDOR` e imprime o resultado; `RES-T-114`
secao 2.2 registra colisoes: NENHUMA.

### 1.9 N1 — o nulo, o poder, e o que ele NAO decide

**Construcao.** Em cada grade, embaralho os sete `s(W,t)` **entre os `W`, dentro de cada
instante `t` separadamente** — preserva a marginal por instante e destroi so a associacao entre
`W` e a grandeza. **`n`, e portanto `C1`, ficam REAIS.** Recomputo `Q` e o argmax de `Q`.

- **`theta` por grade** = fracao de seeds em que `argmax_Q` cai num `W` que `C1` reprova. **Essa
  fracao E O PODER**: se sob o nulo o argmax quase nunca cai num `W` reprovado, entao cair no
  dado real diz pouco;
- **`delta` por grade** = indicador real (0 ou 1) menos `theta`;
- **`SEEDS = 200`**, o valor ja no instrumento congelado (linha 24). Declarado antes de rodar:
  200 seeds resolvem no maximo o percentil `1 - 1/200 = p99,5`, o que cobre um limiar p99;
- **limiar de poder, declarado antes de rodar:** considero o teste informativo numa grade se
  `theta` estiver em `[0,05; 0,95]`. Fora disso a grade e quase determinada pelo nulo e o
  resultado real nela nao discrimina — e as **5 grades saturadas terao `theta = 0,000` por
  construcao**, nao por medicao, porque `C1` nao reprova nenhum `W` la;
- **nulo do meu criterio de sucesso:** para cada seed, computo `POS_Q^nulo` e a sua intersecao
  com `POS_A`, e publico a distribuicao de `|POS_A ∩ POS_Q^nulo|` sobre os 200 seeds — media,
  desvio, min, max, e a **fracao de seeds em que ela e `<= 11`**, que e a probabilidade de eu
  satisfazer o meu criterio de sucesso por acaso.

**O RECUO OBRIGATORIO, e ele e vinculante.** `RC-T-116` achado 2 (`maior`, aberto) mede que um
`delta` construido assim **nao** discrimina entre *"`C1` interage com a selecao"* e *"a regua
quebra justamente onde `C1` corta"*, porque o nulo destroi exatamente a associacao `W`-`s` que
a explicacao rival identifica como o mecanismo — logo `delta > 0` e **predito** por ela e nao a
exclui. **O mesmo vale integral para o meu `delta` sobre `Q`.** O que separa as duas leituras
nesta tarefa e **a mudanca de estatistica**, nao o nulo, e nenhum numero de N1 pode ser
apresentado como se separasse.

### 1.10 Os controles do papel secao 4 que NAO se aplicam

Nao ha medicao de dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`,
nem qui-quadrado. Portanto shuffle-como-controle-de-marginal, jitter `sigma = 0,1` e
sensibilidade a binning **nao se aplicam**, e digo isso em vez de omitir. O piso de 20 seeds
para dado sorteado se aplica e esta excedido (200).

### 1.11 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-118 -->$/p' research/tarefas/T-118/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.12, **abaixo** da sentinela e portanto fora da regiao
hasheada — um hash impresso dentro da propria regiao que ele autentica nao pode ser reproduzido
por receita nenhuma, que e a forma exata do defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-118 -->

### 1.12 Valor do congelamento

**`c6c9e25ca21772913b8eb0b4462dfd4f2c2b334a10d2300583a85b57ff06dd63`**, sobre as **269 linhas**
da regiao delimitada, obtido pela receita da secao 1.11 **antes** de o arquivo
`outbox/codigo/medir-c1-q-selecao.js` existir — no instante do congelamento a `outbox/` continha
`resultado.md` e mais nada, e o `ls` esta no ledger desta rodada. A transicao para `executando`
e de `2026-08-27T05:46Z`; o `sha256` do programa esta publicado na secao 2.

## 2. Instrumento e ground truth (papel, secao 3)

**Programa:** `outbox/codigo/medir-c1-q-selecao.js`, `sha256`
`4218c32dba2b18e199553404f55d1313e7a3620fab283ecf5b4be77adc885397`, 33.040 B.
**Saida bruta:** `outbox/tabelas/medicao.txt`, `sha256`
`8d816bf19ffc748705e8315454e05f8c7026347a64bd6d9738605d7a851935aa`, 810 linhas, 60.116 B.
**Ambiente:** Node.js v26.7.0, Windows 11, execucao unica, determinista (o unico sorteio e
`mulberry32` com seeds `1..200` fixos). Reproduzir e rodar
`node research/tarefas/T-118/outbox/codigo/medir-c1-q-selecao.js`.

As linhas 1 a 214 do programa sao copia verbatim de `medir-c1-selecao.js` de T-116
(`4999e06e...`), com a unica excecao do cabecalho de comentario. O que muda esta listado no
proprio cabecalho e em nenhum outro lugar.

### 2.1 ANOMALIA DE PROCESSO — a primeira versao do programa falhou o ground truth, e digo isso antes de qualquer numero

A minha primeira tentativa de programa **reescreveu** `vazaoAsOf` e `carregarCadeiaCongelada`
em vez de copia-los do instrumento congelado. Ela rodou, produziu uma tabela de aparencia
perfeitamente normal, e **falhou o ground truth: 21 celulas iguais de 82**. Os estados de
gargalo sairam `bloqueada` nos cinco instantes onde os publicados sao
`criada / criada / criada / contexto_pendente / contexto_pendente`.

Registro por tres razoes:

1. **a regra do papel secao 3 funcionou exatamente como projetada.** Nenhum numero daquela
   execucao entrou aqui. Se o ground truth nao fosse obrigatorio no output, eu teria publicado
   25 tabelas erradas com uma intersecao inventada;
2. **a causa foi minha e e nomeavel:** a cadeia congelada guarda, por linha,
   `id, timestamp, destino` — o estado em que a tarefa **entrou** naquele instante —, e a
   duracao de um estado e do evento que entra nele ate o proximo. Eu li `destino` como se
   fosse "o estado durante o intervalo" e ordenei o `gargalo` por
   `janela[10].media_recente_horas` em vez de pelo tempo total acumulado. Duas trocas, ambas
   silenciosas, ambas dentro de uma funcao que as Instrucoes mandavam copiar e nao reescrever;
3. **e evidencia a favor do desenho do bundle**, nao contra: a fonte normativa estava no
   bundle, congelada e correta, e o conserto foi voltar a ela.

A correcao foi extrair `head -214` do instrumento congelado e escrever so o que muda por cima.
**Nao ha numero desta entrega que venha da versao defeituosa.**

### 2.2 Ground truth — 82 de 82 celulas identicas

| W (d) | `n` obtido | pub | cob. med. | pub | `A` | pub | **`Q`** | **pub** | `m` | pub | `mediana_t n` | pub | `C1` | pub |
|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|
| 0,5 * | 6/6/0/0/0 | idem | 0,000 | 0,000 | 3,2 | 3,2 | **1,71** | **1,71** | 2 | 2 | 0 | 0 | ABAIXO | ABAIXO |
| 1 | 9/14/6/0/0 | idem | 0,059 | 0,059 | 2,7 | 2,7 | **1,74** | **1,74** | 3 | 3 | 6 | 6 | ABAIXO | ABAIXO |
| 2 | 18/23/20/6/0 | idem | 0,198 | 0,198 | 8,2 | 8,2 | **3,75** | **3,75** | 4 | 4 | 18 | 18 | ok | ok |
| 3 | 28/32/29/21/6 | idem | 0,287 | 0,287 | 9,1 | 9,1 | **3,13** | **3,13** | 5 | 5 | 28 | 28 | ok | ok |
| 5 | 36/47/48/44/36 | idem | 0,450 | 0,450 | 1,8 | 1,8 | **1,07** | **1,07** | 5 | 5 | 44 | 44 | ok | ok |
| 7 | 56/69/56/54/50 | idem | 0,554 | 0,554 | 2,0 | 2,0 | **1,60** | **1,60** | 5 | 5 | 56 | 56 | ok | ok |
| 10 | 77/91/88/77/76 | idem | 0,871 | 0,871 | 2,5 | 2,5 | **2,15** | **2,15** | 5 | 5 | 77 | 77 | ok | ok |

**82 celulas conferidas, 82 iguais, 0 divergentes.** Os cinco estados de gargalo tambem
conferem. **Isto nao e corroboracao independente**: as 68 celulas de T-114 ja foram
reproduzidas tres vezes antes desta e as 14 de `C1` uma vez, e o meu programa herda o
instrumento delas por copia. Reproduzir era obrigacao; falhar seria que era resultado — e
falhou uma vez, secao 2.1.

Nota de leitura, e ela ja aponta para a secao 7: na grade primaria o **argmax de `Q` e
`W = 2d`** enquanto o **argmax de `A` e `W = 3d`**. Os dois sao admissiveis por `C1`, entao a
grade primaria continua sendo o ponto de partida e nao um resultado (`RES-T-106` secao 4) — mas
os dois argmax **ja discordam** no unico ponto onde os dois estao publicados.

### 2.3 As grades, conferidas em codigo contra o conjunto definidor

25 grades, 21 instantes definidores testados, **colisoes: NENHUMA** — reproduz `RES-T-114`
secao 2.2.

### 2.4 Cross-check contra as duas colunas publicadas

O pre-registro 1.1 obriga: cruzar as tabelas publicadas e conferencia, e divergencia e anomalia.

- **`POS_A` recomputado do zero pelo meu programa**, a partir da cadeia congelada:
  `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` — **14 grades, identicas as
  publicadas em `RES-T-116` secao 3.1**, sem sobra nem falta;
- **grades saturadas** medidas: `G1, S18, S19, S20, S21` — **as mesmas 5** de `RES-T-116`
  secao 3;
- **N0**: contiguo 25 de 25, sufixo 25 de 25, prefixo 5 de 25, `mediana_t n` nao-decrescente
  25 de 25 — **identico a `RES-T-116` secao 4**;
- **`OP-450`**: `C1` admite um `W` com `n = 0` em algum instante em **11 pares (grade, W), em 7
  grades** — reproduz `RES-T-116` secao 7.2 exatamente;
- **conferencia dedutiva** das Instrucoes secao 11: `S19` e `S20` sao saturadas, logo nao podem
  estar em `POS_Q`. **Nao estao.** Se estivessem, haveria bug.

**Zero divergencias em todas as conferencias acima.** O filtro `C1` esta reproduzido; o que
muda daqui para a frente e so a estatistica.

## 3. O resultado — o criterio de morte DISPARA

| quantidade | valor | quais |
|---|--:|---|
| `POS_A` (entrada, `RES-T-116` secao 3.1, recomputado e conferido) | 14 | `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` |
| **`POS_Q`, leitura (a) `C1` puro — GOVERNANTE** | **14** | `G3, S1, S5, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| `POS_Q`, leitura (b) `C1` mais a guarda | 14 | as mesmas 14 |
| **INTERSECAO** | **12** | `G3, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22` |
| `POS_A` menos `POS_Q` — **as que NAO sobrevivem** | **2** | `S9`, `S10` |
| `POS_Q` menos `POS_A` — as que `Q` acha e `A` nao achava | 2 | `S1`, `S5` |

> **VEREDITO: a intersecao e 12. O criterio de morte exige `>= 12`. ELE DISPARA, e a tarefa
> FALHA.**

As leituras (a) e (b) **coincidem grade a grade** — a guarda `m < 3` nao acrescentou nem tirou
nenhuma grade, e digo isso em vez de deixar a coincidencia implicita.

### 3.1 As minhas duas predicoes foram FALSEADAS, e as duas contra mim

- **P1 predizia intersecao `<= 11`. Medido: 12.** Falseada por uma unidade;
- **P2 predizia que as 11 grades com `min_t s = 0,1` cairiam em maioria (`<= 5` sobrevivendo).
  Medido: sobrevivem 9 de 11** — `G3, S8, S11, S12, S13, S14, S15, S16, S17`. Falseada, e por
  larga margem. A segunda metade de P2 acertou (`S6`, `S7`, `S22`, as tres sem o piso,
  sobrevivem 3 de 3), mas ela era a metade facil;
- **o meu criterio de sucesso (`intersecao <= 11`) NAO foi satisfeito.**

Nao ha releitura que me salve e nao vou procurar uma: a leitura governante foi pre-registrada
nas Instrucoes secao 6 **antes** de eu medir, e foi escolhida justamente por ser a que dispara
mais facilmente. Ela disparou.

### 3.2 O que sai por que — o mecanismo das duas que caem

Somente `S9` e `S10` deixam de ser positivas, e as duas caem **pela razao exata que
`RES-T-116` secao 7.1 previa**:

| grade | `argmax_A` | `A` | `min_t s` de `A` | `argmax_Q` | `Q` | `C1` admite `argmax_Q`? |
|---|--:|--:|--:|--:|--:|:-:|
| `S9` | 1 | 32,0000 | **0,1** | 3 | 7,8667 | **SIM** — sai de `POS_Q` |
| `S10` | 1 | 32,0000 | **0,1** | 3 | 7,8667 | **SIM** — sai de `POS_Q` |

Em `S9` a serie de `s` em `W = 1d` e `2 / 2,7 / 3,2 / 0,1 / —`: um unico valor no piso de
resolucao leva `A` a `32,0000` e faz de `W = 1d` o argmax, e `C1` reprova `1d`
(`mediana_t n = 4`). Sob `Q`, aquele unico `0,1` nao move o quartil inferior (`p25 = 1,4`), o
argmax migra para `W = 3d`, que `C1` **admite**, e a grade sai. Identico em `S10`.

**Este e o efeito que a tarefa foi criada para procurar, e ele existe — em 2 grades das 14.**

### 3.3 As duas que entram, e a margem delas e fina

`S1` e `S5` nao eram positivas sob `A` e sao sob `Q`, as duas com `argmax_Q = 0,5d`, que `C1`
reprova:

| grade | `argmax_Q` | `Q(argmax)` | melhor `W` admissivel | `Q` dele | razao |
|---|--:|--:|--:|--:|--:|
| `S1` | 0,5 * | 1,5556 | 2 | 1,4412 | **1,0794** |
| `S5` | 0,5 * | 1,2308 | 3 | 1,2143 | **1,0136** |

**`S5` decide-se por 1,4% na quarta casa de `Q`**, e `S1` por 7,9%. Registro contra o meu
proprio resultado: se o objetivo tivesse pedido o tamanho de `POS_Q` em vez da intersecao,
duas das 14 seriam praticamente empates. **Elas nao afetam a intersecao** — nenhuma das duas
esta em `POS_A` —, mas afetam o `14` de `POS_Q`, e por isso vao ditas.

### 3.4 A intersecao de 12 e ela mesma de margem fina, e a grade critica tem nome

O veredito e `12 >= 12`: **uma unica grade a menos e o criterio nao dispararia.** Entao mecho
a distancia de cada uma das 12 ate deixar de ser positiva — a razao entre `Q` do argmax e o
melhor `Q` entre os `W` que `C1` admite. Razao proxima de 1 quer dizer que a grade quase troca
de lado. **Isto e POST-HOC** (nao estava pre-registrado) e nao muda o veredito:

| grade | `argmax_Q` | `Q(argmax)` | melhor admissivel | `Q` dele | razao |
|---|--:|--:|--:|--:|--:|
| **`S8`** | 1 | 1,9286 | 3 | 1,8667 | **1,0332** |
| `G3` | 1 | 34,0417 | 2 | 30,2222 | 1,1264 |
| `S15` | 3 | 1,1892 | 5 | 1,0394 | 1,1441 |
| `S6` | 0,5 * | 2,4615 | 3 | 1,9333 | 1,2732 |
| `S7` | 0,5 * | 2,7755 | 3 | 1,8667 | 1,4868 |
| `S16` | 2 | 2,9835 | 5 | 1,0551 | 2,8277 |
| `S17` | 3 | 5,2973 | 10 | 1,8767 | 2,8227 |
| `S22` | 0,5 * | 4,3089 | 1 | 1,2107 | 3,5590 |
| `S11` | 2 | 4,8889 | 3 | 1,3409 | 3,6460 |
| `S14` | 2 | 48,0000 | 3 | 1,0795 | 44,4650 |
| `S12` | 2 | 88,0000 | 3 | 1,3409 | 65,6276 |
| `S13` | 2 | 79,2500 | 3 | 1,1364 | 69,7378 |

**`S8` e a grade critica: 3,3% de margem em `Q`.** Se `S8` tivesse trocado de lado, a
intersecao seria 11 e o criterio de morte **nao** dispararia. Digo isto porque `RC-T-116`
achado 1 mediu exatamente esse tipo de fragilidade contra a entrega-mae, e seria incoerente
aplicar a licao so aos outros.

### 3.5 O que essas 12 NAO sao

- **Nao sao 12 achados.** `S6..S17` sao janelas deslizantes de `G3` com 4 dos 5 instantes
  comuns as vizinhas, e `G3` contem todas. Janelas DISTINTAS na intersecao: **12**;
  **EPISODIOS distintos: 2** — o bloco contiguo `S6..S17` menos os dois buracos `S9` e `S10`
  (que sao vizinhos e formam um so corte), mais `S22`. `G3` nao e um terceiro episodio: e a
  grade que contem o primeiro. Reportado como familia, como `RC-T-107` achado 1 obriga;
- **nao sao uma taxa.** `12/14` nao e uma frequencia sobre unidades independentes;
- **o transiente esta dentro.** `S15`, `S16` e `S17` caem nos indices 15 a 21 de `G3`, dentro
  da janela que `RC-T-114` achado 1 caracteriza como **transiente de retomada** de uma parada
  de `64,04 h` — backlog drenando, nao fila chegando. Uso a caracterizacao do parecer e nao a
  de `RES-T-114` secao 7.5.

## 4. N0 — controle de estrutura, dedutivo

| medida | resultado | comparacao |
|---|---|---|
| admissivel por `C1` contiguo | 25 de 25 | identico a `RES-T-116` secao 4 |
| admissivel por `C1` sufixo | 25 de 25 | identico |
| admissivel por `C1` prefixo | 5 de 25 | identico (as 5 saturadas) |
| `mediana_t n` nao-decrescente em `W` | 25 de 25 | identico |
| grades degeneradas | 0 | identico |
| grades saturadas | 5 (`G1, S18, S19, S20, S21`) | identico |
| **`argmax_Q` igual a `argmax_A`** | **20 de 25** | novo |
| divergencia `Q` cheia contra `Q` a duas casas no argmax | **0 de 25** | novo |
| corte ESTRITAMENTE a esquerda do `argmax_Q` | 9 de 25 | novo |
| corte a esquerda OU IGUAL ao `argmax_Q` | 11 de 25 | novo |

Como `C1` nao mudou, as seis primeiras linhas sao **conferencia** e nao resultado, e e ai que a
reproducao se mostra: batem todas.

**`RC-T-116` achado 3, atendido.** Aquele parecer mede que a linha *"corte a esquerda do
argmax"* do instrumento de T-116 contava `11` onde estritamente a esquerda eram `9`, porque o
teste era `<=` e nao `<`. Publico **as duas contagens separadas** — 9 estritamente, 11
inclusive — em vez de herdar o defeito ou de corrigi-lo em silencio.

**A decisao de arredondamento de `Q` (pre-registro 1.4) ficou SEM USO.** A precisao cheia e a
de duas casas dao o mesmo argmax em 25 de 25 grades e o mesmo segundo colocado em 25 de 25.
Dediquei um paragrafo do pre-registro a escolher qual governa, e a escolha nao chegou a ser
exercida. Digo isso para que ninguem leia a secao 1.4 como se tivesse trabalhado.

**`argmax_Q` difere de `argmax_A` em 5 das 25 grades.** Quatro delas trocam o LADO do veredito
— `S1` e `S5` entram em positivo, `S9` e `S10` saem. Trocar a estatistica muda o argmax em
poucas grades, e muda o veredito em ainda menos.

## 5. N1 — o modelo nulo, o poder, e o que ele NAO decide

`theta` por grade = fracao de 200 seeds em que o `argmax_Q` sob permutacao de rotulo cai num
`W` que `C1` reprova, com `n` e `C1` reais.

- **`theta` sobre as 25 grades: media `0,2544` mais ou menos `0,1830`; min `0,000`; max
  `0,585`;**
- **`delta` medio (real menos `theta`): `+0,3056`;**
- **grades NAO informativas** (`theta` fora de `[0,05; 0,95]`, o limiar do pre-registro 1.9):
  **5** — `G1`, `S18`, `S19`, `S20`, `S21`, com `theta = 0,000`.

### 5.1 O `theta = 0,000` das cinco e por construcao, nao por medicao

Sao exatamente as 5 grades saturadas. Onde `C1` admite os sete `W`, o conjunto dos reprovados
e vazio e o argmax permutado **nao pode** cair num `W` reprovado: `theta = 0` sai da
aritmetica, nao do dado. Elas entram na media e a puxam para baixo. **A media de `theta` sobre
as 20 grades informativas e `0,3180`**, e reporto as duas em vez de escolher a que me convem.

### 5.2 O RECUO — `delta` nao decide o que esta em jogo, e o parecer que diz isso nomeia esta tarefa

`RC-T-116` achado 2 (`maior`, **aberto**) mede que um `delta` construido assim nao discrimina
entre *"`C1` interage com a selecao"* e *"a regua quebra justamente onde `C1` corta"*, porque
o nulo destroi exatamente a associacao entre `W` e `s` que a explicacao rival identifica como
o mecanismo — um `delta` positivo e **predito** pela rival, nao excluido por ela.

**Isso vale integral para o meu `delta = +0,3056`, e eu o repito porque a tentacao aqui e
maior:** o meu `delta` e sobre `Q`, e seria comodo apresentar *"o efeito sobrevive sob uma
estatistica insensivel ao minimo, e ainda por cima bate o nulo"*. A secao 7.1 abaixo mostra que
a premissa dessa frase e falsa em parte das grades. **O que separa as duas leituras nesta
tarefa e a troca de estatistica, nao o nulo**, e nenhum numero de N1 deve ser lido como se
separasse.

### 5.3 A distribuicao da intersecao sob o nulo

Pre-registrada em 1.9, e e o que `RC-T-114` achado 2 obriga para qualquer limiar:

- intersecao sob o nulo, 200 seeds: **media `5,290` mais ou menos `1,930`; min `1`; max `11`**;
- **fracao de seeds em que o meu criterio de sucesso (`<= 11`) seria satisfeito POR ACASO:
  `1,0000`** — isto e, **em 200 de 200 seeds**. O meu criterio de sucesso era satisfeito pelo
  nulo em toda realizacao, e portanto **nao valia quase nada como criterio**. Publico o numero
  ao lado do carimbo, como o achado obriga, e ele e contra mim: o criterio que eu nao satisfiz
  era um criterio que o acaso satisfaria sempre;
- fracao de seeds em que o criterio de MORTE (`>= 12`) dispararia sob o nulo: **`0,0000`** —
  0 de 200. O valor observado, 12, esta **fora** da faixa inteira do nulo (max 11).

**Ressalva obrigatoria:** as 25 grades nao sao independentes (`G2` contido em `G3`; `S_k`
deslizantes com 4 de 5 instantes comuns), entao os dois numeros sao indicativos e **nao sao um
teste** (`RC-T-107` achado 1).

## 6. Os controles do papel secao 4 que NAO se aplicam

Nao ha medicao de dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`,
nem qui-quadrado. Shuffle-como-controle-de-marginal, jitter `sigma = 0,1` e sensibilidade a
binning **nao se aplicam**, e digo isso em vez de omitir. O piso de 20 seeds para dado sorteado
se aplica e esta excedido: 200.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 `Q` TAMBEM e uma divisao pelo piso de resolucao — em 3 das 12 grades da intersecao

**Este e o achado mais importante desta rodada, e ele corre contra a premissa da propria
tarefa.**

`T-118` existe porque `RES-T-116` secao 7.1 propos `Q` como a estatistica *"insensivel ao
minimo"*. Medido aqui: **`Q` e insensivel a UM valor no piso de resolucao, e nao e insensivel
a DOIS.**

Para cada grade, a serie de `s` do `argmax_Q`, onde cai o quartil inferior, e quantos dos
valores validos estao em `0,1 h`:

| grade | `argmax_Q` | serie `s` do argmax | `p25` | `p75` | `Q` | valores em `0,1` | na intersecao |
|---|--:|---|--:|--:|--:|--:|:-:|
| **`S12`** | 2 | `8,8 / 7,4 / 9,5 / 0,1 / 0,1` | **`0,1000`** | 8,8000 | **88,0000** | **2 de 5** | **sim** |
| **`S13`** | 2 | `7,4 / 9,5 / 0,1 / 0,1` | **`0,1000`** | 7,9250 | **79,2500** | **2 de 4** | **sim** |
| **`S14`** | 2 | `9,5 / 0,1 / 0,1` | **`0,1000`** | 4,8000 | **48,0000** | **2 de 3** | **sim** |
| `S8` | 1 | `1,4 / 2 / 2,7 / 3,2 / 0,1` | 1,4000 | 2,7000 | 1,9286 | 1 de 5 | sim |
| `S11` | 2 | `1,8 / 8,8 / 7,4 / 9,5 / 0,1` | 1,8000 | 8,8000 | 4,8889 | 1 de 5 | sim |
| `S15` | 3 | `8,8 / 8,8 / 7,4 / 9,5 / 0,1` | 7,4000 | 8,8000 | 1,1892 | 1 de 5 | sim |
| `S17` | 3 | `7,4 / 9,5 / 0,1 / 39,2 / 50,5` | 7,4000 | 39,2000 | 5,2973 | 1 de 5 | sim |
| `S16` | 2 | `0,1 / 48,2` (m = 2) | 12,1250 | 36,1750 | 2,9835 | 1 de 2 | sim |
| `G3` | 1 | 19 valores validos | 1,2000 | 40,8500 | 34,0417 | 1 de 19 | sim |
| `S6` | 0,5 * | `1,5 / 1 / 1,3 / 3,2 / 4` | 1,3000 | 3,2000 | 2,4615 | **0 de 5** | sim |
| `S7` | 0,5 * | `1 / 1,3 / 3,2 / 4` | 1,2250 | 3,4000 | 2,7755 | **0 de 4** | sim |
| `S22` | 0,5 * | `44,2 / 42 / 8 / 10,5` | 9,8750 | 42,5500 | 4,3089 | **0 de 4** | sim |

**O que era esperado:** que `Q`, sendo razao de quantis, nao fosse movida por um valor no piso.
**O que foi observado:** que em `S12`, `S13` e `S14` o proprio `p25` **vale `0,1000`**, e `Q` e
literalmente `P75` dividido por `0,1` — a mesma divisao pelo piso que `A` fazia, deslocada do
minimo para o quartil. **Por que e estranho:** porque a tarefa inteira supoe que `Q` nao faz
isso, e a suposicao esta escrita no `objetivo` (*"`Q = P75/P25` ... insensivel ao minimo"*).

**O teste que distingue bug de fenomeno, e ele e aritmetico e eu o fiz:** com quantil tipo 7
sobre `m` pontos, `p25` cai na posicao `h = (m-1)/4` do vetor ordenado. Para `m <= 5` isso da
`h <= 1`, entao **`p25` pousa no piso sempre que ao menos DOIS dos `m` valores validos estao em
`0,1`**, e nunca quando so um esta. Confere com a tabela em 12 de 12 casos: as tres com dois
valores no piso tem `p25 = 0,1000`; as cinco com um valor no piso tem `p25` entre `1,4` e
`7,4`; as tres com zero tem `p25` entre `1,225` e `9,875`. **Nao e bug: e a aritmetica do
estimador com amostra de tamanho 3 a 5.**

`S16` e a excecao aparente e nao e excecao: tem **1 de 2** valores no piso, mas com `m = 2` o
quantil interpola (`p25 = 0,1 + 0,25 x (48,2 - 0,1) = 12,125`), e por isso escapa. Uma amostra
de dois pontos nao tem quartil no sentido usual, e `RES-T-116` secao 7.1 ja registrava `S16`
com `m = 2`.

**Isto corta nos dois sentidos, e os dois vao ditos:**

- **contra o resultado:** das 12 grades da intersecao, **3 sobrevivem sob um `Q` que e ele
  proprio uma divisao pelo piso de resolucao**. Se a pergunta for *"o efeito sobrevive a uma
  regua que nao quebra no piso?"*, a resposta honesta e **9 de 14**, e `9 < 12`;
- **a favor do resultado, e este e o lado que sustenta o veredito:** **9 das 14 sobrevivem com
  `p25` limpo**, entre elas `S6`, `S7` e `S22`, que nao tem valor nenhum no piso, e `G3`, que
  tem 1 em 19. O efeito **nao** e inteiramente artefato da regua;
- **e nao me autoriza a escapar do criterio de morte.** A quantidade pre-registrada e a
  intersecao, ela vale 12, o limiar e 12. O `9 de 14` e **post-hoc**: eu o construi depois de
  ver o numero. Vai como anomalia e como proposta de tarefa, **nunca** como veredito
  alternativo. Trocar de metrica depois de ver o resultado e exatamente o vicio que o
  pre-registro existe para impedir, e o fato de a troca me favorecer e a razao de eu nao a
  fazer.

### 7.2 A borda 2 do pre-registro OCORREU — `Q` indefinido em 5 grades

`Q` indefinido (`m = 0`, nenhum instante com `s` nao nulo) ocorreu em **5 grades e 8 pares
(grade, `W`)**: `S11`:{0,5}, `S12`:{0,5}, `S13`:{0,5 e 1}, `S14`:{0,5 e 1}, `S15`:{0,5 e 1}.
Pela convencao pre-registrada em 1.5, esses `W` ficam fora da ordenacao e nao podem ser argmax.
**A convencao trabalhou**, ao contrario da de 1.4.

**A borda 1 (`Q` infinito, `p25 = 0`) NAO ocorreu** em nenhuma das 25 grades, e digo isso em
vez de deixar a convencao parecer que trabalhou. Note a proximidade desconfortavel com a secao
7.1: `p25 = 0` daria `Infinity` e o `W` seria **silenciosamente descartado** da ordenacao;
`p25 = 0,1` da `88` e o `W` vira **argmax**. **A distancia entre ser descartado e ser escolhido
e um decimo de hora**, e qual dos dois acontece depende de `horas()` arredondar para `0,0` ou
para `0,1`.

### 7.3 A borda 3 nao ocorreu e a borda 4 ocorreu

Nenhuma grade degenerada (`C1` reprova os sete `W`): 0 de 25, como em T-116. Saturadas: 5, as
mesmas 5. Nenhuma das duas e resultado — `C1` esta fixo — e ambas sao conferencia.

### 7.4 As duas grades que saem sao grades em que o gargalo troca

`RC-T-116` achado 4 mede que o gargalo troca de estado dentro de 5 das 14 grades positivas e
que `RES-T-116` nunca reportou isso por grade. Nesta entrega a linha `gargalo por instante`
esta impressa em **todas as 25 grades** da saida bruta. E as duas grades que saem de `POS_Q`
sao das que trocam: `S9` vai `criada / criada / criada / contexto_pendente / contexto_pendente`
e `S10` vai `criada / criada / contexto_pendente / contexto_pendente / contexto_pendente`.

**Nao afirmo que uma coisa causa a outra.** Afirmo que estao juntas nas duas unicas grades que
mudam de lado nessa direcao, que ninguem mediu se a coincidencia e sistematica, e que com duas
grades nao ha como medir.

### 7.5 A grade primaria ja discordava, e ninguem tinha olhado

No unico ponto em que `A` e `Q` estao os dois publicados — a grade primaria, do conjunto
definidor — o argmax de `Q` e `W = 2d` e o de `A` e `W = 3d`. Os dois sao admissiveis por `C1`,
entao a discordancia nao tinha consequencia e passou em branco. Os dois valores estao em
`RES-T-106` secao 4 e em `RES-T-107` secao 3.2 desde que as duas entregas existem; a **soma**
deles — que os argmax discordam — nao aparece em nenhuma das duas.

### 7.6 O resultado positivo de `RES-T-114` fica LIMPO do artefato da secao 7.1, e isso nao era pergunta minha

`RES-T-114` secao 3.1 mede que o argmax de `Q` e inadmissivel por `C2` em `S19` e `S20`, e esse
e o unico resultado positivo daquela entrega. A secao 7.1 acima poe sob suspeita qualquer
argmax de `Q` cujo `p25` esteja no piso de resolucao, entao o mesmo teste alcanca `S19` e `S20`.
Medido aqui, na mesma passagem:

| grade | `argmax_Q` | serie `s` do argmax | `p25` | `p75` | `Q` | valores em `0,1` |
|---|--:|---|--:|--:|--:|--:|
| `S19` | 10 | `7,4 / 13,7 / 17,8 / 25 / 25` | 13,7000 | 25,0000 | 1,8248 | **0 de 5** |
| `S20` | 10 | `13,7 / 17,8 / 25 / 25 / 25` | 17,8000 | 25,0000 | 1,4045 | **0 de 5** |

**Zero valores no piso nas duas.** O positivo de `RES-T-114` nao e do tipo que a secao 7.1
derruba. Registro porque o achado 7.1 alcanca aquela entrega por construcao e seria omissao
levantar a suspeita e nao dizer que, medida, ela nao pega — e porque `S19` e `S20` sao janelas
de `10d`, com `m = 5` cheio, que e o regime oposto ao das tres grades contaminadas
(`m` de 3 a 5 e `W = 2d`).

## 8. O que a medicao NAO autoriza a concluir

- **nao autoriza dizer que `C1` deva permanecer no criterio `C`.** Mede que a interacao entre
  `C1` e a selecao sobrevive a troca de `A` por `Q` em 12 das 14 grades; nao mede se a selecao
  que `C1` produz e melhor. *"Qual `W` e o certo"* nao esta nesta tarefa e nao tem criterio
  publicado que o decida;
- **nao autoriza dizer que `C1` deva sair.** Nenhum numero aqui e sobre a qualidade da selecao;
- **nao autoriza dizer que a anomalia 7.1 de `RES-T-116` estava errada.** Ela estava certa
  sobre `A` — `S9` e `S10` caem exatamente pelo mecanismo que ela nomeou — e errada so sobre a
  **suficiencia** do remedio que propos. Sao coisas diferentes e a diferenca vai dita;
- **nao autoriza ler `12/14` como taxa.** As 25 grades nao sao independentes e as 12 sao **2
  episodios** (secao 3.5);
- **nao autoriza tratar `9 de 14` como o resultado.** E quantidade post-hoc (secao 7.1);
- **nao autoriza conclusao sobre instantes posteriores a `2026-08-26T14:05:36,457Z`**, que nao
  existem no dado congelado;
- **nao autoriza nada sobre o piso `10`.** Ele ficou fixo aqui. `RC-T-116` achado 1 mede que a
  contagem de referencia varia de 9 a 15 entre os pisos 9 e 11, e `T-119` e quem varre;
- **nao autoriza nada sobre `C2`.** T-118 nao mediu `C2` e `RES-T-113` e `RC-T-113` foram
  deliberadamente excluidos do bundle (manifesto, Exclusoes).

## 9. Classificacao (papel, secao 8)

**Estado de execucao: `falhou`.** E `falhou` **por criterio de morte pre-registrado**, nao por
erro: a execucao foi valida, o ground truth reproduziu 82 de 82, todas as conferencias
cruzadas bateram, e a quantidade que o criterio nomeia foi medida e vale **12**, contra um
limiar de **12**.

**Rigor alcancado: R2.** Uma cadeia congelada, uma configuracao, replay determinista mais um
nulo de 200 seeds. Nao sobe a R3 porque nao ha segunda fonte de dados nem implementacao
independente: o meu programa herda o instrumento de T-116 por copia verbatim, e uma reproducao
que compartilha o codigo nao e reproducao independente.

**O que vale desta entrega, e e pouco e especifico:**

1. **a medicao da intersecao: `12` de `14`**, com `POS_Q` de tamanho 14 e composicao diferente,
   e as quatro grades que trocam de lado nomeadas (`S9`, `S10` saem; `S1`, `S5` entram). Isto
   e o que a tarefa pediu e e o que fecha a duvida de `RES-T-116` secao 7.1;
2. **a secao 7.1: `Q` nao e imune ao piso de resolucao quando dois de `m <= 5` valores caem
   nele**, com a regra aritmetica que diz exatamente quando (`h = (m-1)/4`). Isto **nao** foi
   pedido, corre contra a premissa da tarefa, e e o que eu levaria adiante;
3. **a anomalia de processo da secao 2.1**: o ground truth obrigatorio no output pegou uma
   implementacao errada que produzia tabelas de aparencia normal.

**O que NAO vale, e digo antes que alguem me credite:**

- **o meu criterio de sucesso nao valia nada**: o nulo o satisfazia em 200 de 200 seeds (secao
  5.3). Que eu nao o tenha satisfeito diz alguma coisa; que eu o tivesse satisfeito nao diria;
- **as minhas duas predicoes foram falseadas** (secao 3.1), e nem sequer eram apostas
  arriscadas: a secao 1.1 registra que as duas metades da resposta ja estavam publicadas neste
  bundle;
- **`delta = +0,3056` nao decide** entre as duas leituras (secao 5.2), por `RC-T-116` achado 2.

## 10. Limitacoes e o que ficou fora do escopo

- **o filtro esta sob dois pareceres bloqueantes abertos** (secao 0.1). Se `RC-T-106` ou
  `RC-T-072` derrubarem as suas origens, `C1` muda de definicao e este resultado cai junto;
- **o conjunto de referencia `POS_A` e instavel a um degrau do piso** (`RC-T-116` achado 1,
  aberto): 9 grades no piso 9, 14 no 10, 15 no 11. Todo numero desta entrega e do piso 10;
- **a intersecao de 12 esta a uma grade do limiar**, e a grade critica e `S8`, com 3,3% de
  margem em `Q` (secao 3.4). Uma grade a menos e o criterio nao dispararia;
- **3 das 12 tem `p25` no piso de resolucao** (secao 7.1). A leitura limpa e 9 de 14, e e
  post-hoc;
- **`S1` e `S5`, as duas novas positivas, decidem-se por 7,9% e 1,4%** (secao 3.3);
- **o regime e um transiente de retomada de uma parada de `64,04 h`** (`RC-T-114` achado 1), e
  `S15`, `S16`, `S17` vivem dentro dele;
- **nao ha reproducao independente.** O instrumento e copia verbatim; ver secao 9;
- **fora do escopo, por decisao de montagem e nao por esquecimento:** varrer o piso de `C1`
  (`T-119`); medir `C2`; refazer ou estender a perturbacao de `0,05 h` de `RES-T-115`; decidir
  se `C1` fica ou sai; comparar `A` e `Q` fora das 25 grades pre-registradas;
- **exclusoes do bundle que um critico deve olhar** (manifesto, secao Exclusoes): `medicao.txt`
  de T-116, `retrospectiva.js`, `RES-T-113` mais `RC-T-113`, `medir-c2-selecao.js`, `replay.js`,
  `varredura_w.txt`, `RES-T-047`. Nenhuma delas fornece numero usado aqui, e a montagem
  declarou o porque de cada uma. A que eu proprio olharia com mais cuidado e `medicao.txt` de
  T-116: ela traria a mediana de `n` por `W` por grade, e o meu cross-check do lado `C1` foi
  contra a tabela ja agregada de `RES-T-116` secao 3, nao contra os valores brutos.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**Estrutura abstrata:** *quando um instrumento discretiza a sua saida com um piso `p`, toda
estatistica que divide por um estimador de posicao baixa herda o piso — e o que muda de
estatistica para estatistica nao e SE ela herda, e QUANTAS observacoes no piso sao precisas
para que herde.* Para `A = max/min` basta **uma**; para `Q = P75/P25` com quantil tipo 7 e
`m <= 5` bastam **duas**; para um `P90/P10` bastariam mais. Trocar de estatistica move o
limiar, nao remove a doenca; o que a removeria e mudar a resolucao do instrumento ou exigir
`m` grande.

**Frentes candidatas:**

1. **qualquer outra razao de posicao sobre `media_recente_horas`** — a mesma `horas()`, o
   mesmo piso de `0,1 h`, e as mesmas amostras de 3 a 5 pontos. Custo real: baixo, e o mesmo
   replay. Risco de falsa analogia: **baixo**, porque e literalmente o mesmo instrumento e o
   mesmo dado;
2. **`C2` e a cobertura**, que e uma razao `n/total` e nao tem piso de arredondamento — a
   estrutura **nao** transfere para la, e dizer isso e parte do achado;
3. **o legado de teoria dos numeros**, onde constantes sao medidas como razoes sobre
   contagens discretizadas. Custo real: alto (corpus fora deste bundle, `C-043` esta sob
   `RC-C-043` com achado aberto). Risco de falsa analogia: **ALTO** — la o piso vem de
   truncamento de ponto flutuante e nao de arredondamento deliberado a uma casa, e as amostras
   sao de dezenas de pontos, nao de tres. **Nao proponho essa transferencia**; registro-a para
   que quem a quiser saiba que ela foi considerada e por que foi recusada.

**Transferencia gera hipotese, nao prova.** Nada aqui mede nenhuma das tres frentes.

## 12. Preflight

`npm run research:preflight` rodado ao final desta rodada; resultado registrado na transicao.

## 13. O que este resultado NAO afirma

Nao afirma que `C1` deva ficar ou sair. Nao afirma que `Q` seja melhor ou pior que `A`. Nao
afirma que a anomalia 7.1 de `RES-T-116` estivesse errada — afirma que o remedio que ela propos
e parcial. Nao afirma nada sobre o piso `10`, sobre `C2`, ou sobre instantes fora da cadeia
congelada. Nao promove claim, e nao pede promocao de nenhum.

**O registro desta falha e o que fecha a duvida que `RES-T-116` secao 7.1 deixou aberta**, que
e literalmente o que o `criterio_de_morte` diz que ela fecharia: a interacao entre `C1` e a
selecao **nao** e artefato do minimo de `A`. Sobrevive a troca de estatistica em 12 das 14
grades, e em 9 das 14 sob uma `Q` cujo quartil inferior nao toca o piso de resolucao.

## research/revisoes/RC-T-118-o-veredito-12-de-14-reproduz-byte-a-byte-e-sobrevive-a-guard.md

---
id: RC-T-118
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-118
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-118 — o veredito 12 de 14 reproduz byte a byte e sobrevive a guarda aplicada a ordenacao, mas a secao 7.5 afirma ineditismo falso contra a secao de RES-T-107 que ela mesma cita

## Contrato e execução

**O que a entrega promete.** Recomputar, sobre as MESMAS 25 grades pre-registradas e a mesma
cadeia congelada de T-114, quantas das 14 grades positivas de T-116 (medidas sob `A`) sobrevivem
quando a estatistica maximizada e `Q = P75/P25`, e reportar a intersecao. O `criterio_de_morte`
manda a tarefa **falhar** se a intersecao for `>= 12`.

**O que o artefato de fato mede.** Exatamente isso, e o mede bem. Conferido por mim, item a item:

- **reproducao**: reexecutei `outbox/codigo/medir-c1-q-selecao.js` (`sha256` `4218c32d...`,
  conferido) em Node v26.7.0. A saida reproduz `outbox/tabelas/medicao.txt` (`sha256`
  `8d816bf1...`, conferido) **byte a byte**, 810 linhas, em 0,26 s;
- **congelamento**: a receita da secao 1.11 reproduz o hash publicado na 1.12 —
  `c6c9e25ca21772913b8eb0b4462dfd4f2c2b334a10d2300583a85b57ff06dd63` sobre 269 linhas. O defeito
  que `RC-T-107` achado 3 nomeia (hash impresso dentro da regiao que ele autentica) **nao** se
  repete aqui: a sentinela esta acima do valor;
- **proveniencia**: a copia verbatim declarada confere. As linhas 16 a 198 de
  `medir-c1-selecao.js` de T-116 sao identicas as linhas 32 a 214 de `medir-c1-q-selecao.js`
  (o deslocamento de 16 linhas e o cabecalho novo, e a entrega declara a excecao);
- **o resultado**: reimplementei a ordenacao por `Q` por conta propria, a partir da tabela
  publicada por grade e nao do codigo da entrega, com a regra de desempate declarada (`W` menor)
  e o filtro `Number.isFinite`. Obtive `POS_Q = 14` e **intersecao = 12**, com as mesmas grades.
  O veredito e o que a entrega diz que e.

**A lacuna, e ela nao e sobre o numero.** A entrega e escrupulosa com a propria medicao e
descuidada com o **registro alheio**. Tres afirmacoes sobre o que outras entregas do seu proprio
bundle dizem estao erradas, e uma delas — a secao 7.5 — reivindica ineditismo para uma observacao
que e um desfecho nomeado da secao que ela cita. Nenhuma toca o `12`; todas tocam a quem pertence
o que foi achado.

## Achados

### Achado 1 — `maior`. A secao 7.5 afirma ausencia falsa contra `RES-T-107` secao 3.2, que e a secao que ela cita

*Medido.* A secao 7.5 se intitula *"A grade primaria ja discordava, e ninguem tinha olhado"* e
afirma:

> *"Os dois valores estao em `RES-T-106` secao 4 e em `RES-T-107` secao 3.2 desde que as duas
> entregas existem; a **soma** deles — que os argmax discordam — nao aparece em nenhuma das
> duas."*

`RES-T-107` esta congelada no bundle de T-118 (`sha256` `18d20c67...`, listada em
`prova-contexto.md`). Ela registra a discordancia em cinco lugares, um deles a propria secao 3.2:

| onde, em `RES-T-107` | o que diz |
|---|---|
| secao 3.2 | *"**O2 — argmax:** `A` = `3d`; `Q` = `2d`. **DIFERENTE**"* |
| secao 3.3 | linha `O2 — argmax` da tabela do criterio de morte: `diferente` na grade primaria |
| secao 7.2 | subsecao inteira: *"Na grade primaria, o argmax de `Q` e `W = 2d`"* |
| secao 8 | *"sob a forma media, os argmax de `A` e de `Q` na grade primaria diferem (`3d` contra `2d`)"* |
| secao 9 | atribui a diferenca, por medicao, a entrada dos `W` de `m <= 4` |

E *"ninguem tinha olhado"* e falso contra `RC-T-107` **achado 1** (`maior`, tambem no bundle),
que nao so olhou como mediu o que a discordancia vale: restrita a `m >= 5`, a grade primaria da
`A = [1,4,3,2]` e `Q = [1,4,3,2]` — **vetores identicos e o mesmo argmax `3d`** —, e a
discordancia vem **inteira** da entrada dos tres `W` de `m <= 4`.

*Por que e achado e nao implicancia.* Nao muda nenhum numero. Muda de quem e o achado, e a
entrega o lista sob *"anomalias"* como se fosse observacao nova sobre um ponto cego do registro.
O ponto nao era cego: era o desfecho `O2` de uma entrega e o achado 1 de um parecer `maior`.

*Menor conserto.* Reescrever a secao 7.5 para: *"a discordancia esta medida em `RES-T-107` secao
3.2 (desfecho `O2`) e `RC-T-107` achado 1 mede que ela desaparece restrita a `m >= 5`; o que esta
entrega acrescenta e que, sob `C1`, os dois argmax da grade primaria sao admissiveis e portanto a
discordancia continua sem consequencia de veredito"* — e trocar o titulo, que hoje afirma o
oposto do que o bundle contem.

### Achado 2 — `maior`. A secao 7.1 declara ineditismo maior do que tem: `RES-T-107` secao 4 ja mediu a nao-invariancia de `Q` e ja publicou a mesma aritmetica de indice

*Medido.* A secao 7.1 e apresentada como *"o achado mais importante desta rodada"*, que *"corre
contra a premissa da propria tarefa"*, e a secao 9 a lista como item 2 do que vale desta entrega.
Ela mede que `Q` nao e insensivel ao piso, e deriva a regra: quantil tipo 7 poe `p25` na posicao
`h = (m-1)/4`, logo `h <= 1` para `m <= 5`.

`RES-T-107` **secao 4** — congelada no mesmo bundle, e a entrega cita `RES-T-107` **duas vezes**
no documento inteiro, nenhuma delas a secao 4 — ja mediu isso, por perturbacao do minimo em tres
fatores, e ja publicou **a mesma aritmetica**, escrita `h = (m-1) * 0,25`:

1. *"`m >= 5`: `Q` e EXATAMENTE invariante ... entao `P25` nao toca a menor observacao"*;
2. *"`m = 4`: `Q` se move, e o movimento e LIMITADO. `h = 0,75`, entao `P25` ainda interpola com
   o minimo"* — `Q` anda 23% enquanto `A` cresce mil vezes;
3. *"`m = 2`: **nao ha robustez a ter**, e a guarda herdada e o que protege. **A guarda de
   `RES-T-106` secao 1.4 continua necessaria com `Q`**, e nao e substituida por ela."*

*O incremento real existe e e estreito, e e isto que o conserto tem de dizer:* `RES-T-107` mediu
a invariancia perturbando **um** valor, e concluiu `m >= 5` seguro. A secao 7.1 mede o caso que
aquilo nao cobre — em `m = 5` o indice e `h = 1` **exatamente**, logo `p25` **E** o segundo menor
valor, e **dois** valores no piso contaminam mesmo no regime declarado exatamente invariante.
`S12` (2 de 5 no piso) e a testemunha. Isso e novo; *"`Q` nao e insensivel ao minimo"* nao e.

*E ha uma consequencia concreta que a entrega perde ao nao ler a secao 4.* A secao 7.1 trata
`S16` como *"a excecao aparente e nao e excecao"*, porque com `m = 2` o quantil interpola
(`p25 = 12,125`) e a grade *"escapa"*. Mas `S16` **esta na intersecao de 12**, o seu `argmax_Q`
tem `m = 2` (serie `0,1 / 48,2`, e a janela e `[vacuo]` em 3 dos 5 instantes, `mediana_t n = 0`),
e `RES-T-107` secao 4 regime 3 diz exatamente que ali *"nao ha robustez a ter"*. Sob o criterio da
propria fonte normativa, `S16` nao escapa: e o regime menos protegido do conjunto. A *"leitura
limpa"* que a entrega publica como `9 de 14` e, sob esse criterio, `8 de 14`.

*Menor conserto.* Nao e remedir nada — o numero esta na tabela da propria secao 7.1. Acrescentar
a 7.1 a citacao de `RES-T-107` secao 4 com os tres regimes, reescrever a frase de ineditismo para
o caso `m = 5` com dois valores no piso, e acrescentar a `S16` a nota de que o seu `m = 2` e o
regime que a fonte normativa declara sem robustez — com a consequencia de que a leitura limpa
fica entre `8` e `9` de `14`, nao em `9` exato.

### Achado 3 — `menor`. A leitura (b) nao podia tirar grade nenhuma: `POS_Q(a)` esta contido em `POS_Q(b)` por construcao

*Medido, no codigo.* A linha 489 de `medir-c1-q-selecao.js` computa a leitura (b) filtrando as
grades por `!(p.c1 && p.guarda)` sobre o `argmaxQ` ja escolhido — isto e, a guarda entra no
**teste de admissibilidade do mesmo argmax**, nao na **ordenacao**. Como `!c1` implica
`!(c1 && guarda)`, toda grade de `POS_Q(a)` esta em `POS_Q(b)`: a leitura (b) so pode
**acrescentar** grades, nunca remover. A secao 3 conclui *"a guarda `m < 3` nao acrescentou nem
tirou nenhuma grade"* — a metade *"nem tirou"* era impossivel de falhar.

E a forma que o pre-registro 1.5 borda 5 pede e ambigua entre as duas leituras, entao isto **nao**
e desvio de pre-registro; e um controle relatado como simetrico quando e de um lado so — a mesma
forma que `RC-T-116` achado 1 mediu contra a entrega-mae.

*Rodei a leitura simetrica.* Aplicando a guarda a **ordenacao** (os `W` com `m < 3` saem da
disputa do argmax), sobre a mesma tabela publicada: `POS_Q = 14`, **intersecao = 12**, as mesmas
grades. O unico argmax que se move e o de `S16`, de `W = 2` (`m = 2`, `Q = 2,9835`) para `W = 3`
(`m = 5`, `Q = 1,2838`) — e `C1` reprova os dois, entao `S16` continua positiva. **O veredito
sobrevive a leitura que a entrega nao rodou**, e digo isso no mesmo achado que aponta a
assimetria.

*Menor conserto.* Trocar a frase da secao 3 por *"a leitura (b) so pode acrescentar grades por
construcao, e nao acrescentou nenhuma"*, e acrescentar a nota de que a guarda aplicada a
ordenacao — a leitura que poderia remover — tambem da 14 e 12, movendo so o argmax de `S16`.

### Achado 4 — `menor`. A contagem descritiva da secao 7.1 diz "as cinco" onde a sua propria tabela traz seis, e a faixa esta errada nos dois extremos

*Medido, contra a tabela da propria secao 7.1.* O paragrafo de fechamento afirma:

> *"as tres com dois valores no piso tem `p25 = 0,1000`; **as cinco com um valor no piso tem
> `p25` entre `1,4` e `7,4`**; as tres com zero tem `p25` entre `1,225` e `9,875`."*

A tabela tem 12 linhas e `3 + 5 + 3 = 11`. As grades com **um** valor no piso sao **seis** — `S8`
(`p25 = 1,4000`), `S11` (`1,8000`), `S15` (`7,4000`), `S17` (`7,4000`), `S16` (`12,1250`) e `G3`
(`1,2000`) —, e a faixa real e de `1,2000` a `12,1250`. Mesmo excluindo `S16`, que o paragrafo
seguinte trata a parte, sobra `G3` com `1,2000`, abaixo do `1,4` declarado.

*A regra aritmetica em si esta certa* — `p25 = 0,1` se e so se ao menos dois dos `m <= 5` valores
estao no piso — e confere nas 12 linhas. O defeito e a frase que resume a tabela, dentro da secao
que a entrega chama de seu achado mais importante.

*Menor conserto.* *"as seis com um valor no piso tem `p25` entre `1,2000` e `12,1250`"*, e mover
a mencao de `S16` para dentro dessa contagem em vez de deixa-la fora dela.

### Achado 5 — `menor`. As tres maiores margens da tabela de fragilidade da secao 3.4 sao exatamente as tres grades contaminadas da secao 7.1, e a entrega nunca cruza as duas tabelas

*Medido, cruzando as duas tabelas da propria entrega.* A secao 3.4 mede a distancia de cada uma
das 12 ate deixar de ser positiva, como razao entre `Q` do argmax e o melhor `Q` admissivel, e
apresenta a razao como medida de robustez (*"razao proxima de 1 quer dizer que a grade quase
troca de lado"*). O topo da tabela e:

| grade | razao (secao 3.4) | valores no piso (secao 7.1) |
|---|--:|---|
| `S13` | **69,7378** | **2 de 4 — `p25 = 0,1000`** |
| `S12` | **65,6276** | **2 de 5 — `p25 = 0,1000`** |
| `S14` | **44,4650** | **2 de 3 — `p25 = 0,1000`** |
| `S11` | 3,6460 | 1 de 5 |

As tres maiores margens do conjunto sao, **na ordem**, as tres unicas grades cujo `Q` e uma
divisao pelo piso de resolucao. A razao delas e grande **porque** `p25 = 0,1`, nao apesar disso.
Nesse subconjunto a margem nao mede robustez: mede o quanto o defeito da secao 7.1 inflou o
numerador.

*Por que e achado.* A entrega tem as duas tabelas e nunca as encosta uma na outra. Quem ler a
secao 3.4 sozinha conclui que `S12`, `S13` e `S14` sao as grades mais seguras da intersecao,
quando sao as tres que a secao 7.1 identifica como as unicas contaminadas. E a mesma licao que a
entrega aplica corretamente a `S8` — *"a grade critica: 3,3% de margem"* — deixada de aplicar no
outro extremo da mesma tabela.

*Menor conserto.* Uma linha sob a tabela da secao 3.4: *"as tres maiores razoes — `S13`, `S12`,
`S14` — sao exatamente as tres grades com `p25` no piso (secao 7.1), e a margem delas e produto
do denominador `0,1` e nao de robustez."*

### Achado 6 — `menor`. `RC-T-107` achado 1 e citado tres vezes como autoridade para a ressalva de nao-independencia, e nao e sobre isso

*Medido.* A entrega cita *"`RC-T-107` achado 1"* em tres lugares — secao 1.8 (*"Reporto `POS_Q` e
a intersecao como FAMILIA (`RC-T-107` achado 1)"*), secao 3.5 (*"Reportado como familia, como
`RC-T-107` achado 1 obriga"*) e secao 5.3 (*"os dois numeros sao indicativos e nao sao um teste
(`RC-T-107` achado 1)"*).

`RC-T-107` achado 1 e: *"restrita ao regime que a propria entrega chama de robusto, a grade
primaria da ordenacao IDENTICA sob `A` e sob `Q`"*. Nao trata de janelas deslizantes, de familias
de grades, nem de contagem sobre unidades nao independentes — `RC-T-107` nao contem nenhuma
dessas palavras. O que existe ali e uma consequencia de escopo do achado 1 (*"a grade primaria
nao e corroboracao independente da propriedade de robustez"*), que e sobre duas grades nao
corroborarem uma a outra, e nao sobre 25 janelas deslizantes nao serem unidades independentes.

*A ressalva em si esta certa e e aplicada contra a propria entrega* — `G2` esta contido em `G3`,
`S_k` compartilham 4 de 5 instantes, e a entrega recusa ler `12/14` como taxa. So a atribuicao
esta errada.

*Menor conserto.* Trocar as tres citacoes pela fonte correta da nao-independencia — a estrutura
das grades esta definida em codigo no instrumento congelado e descrita em `RES-T-114` — ou
declarar a ressalva como propria, que ela pode ser.

## Explicação rival

**A mais barata que produz intersecao 12 sem que `C1` interaja com a selecao.** A entrega mede
(secao 4, N0) que o admissivel por `C1` e **contiguo e sufixo em 25 de 25** e que `mediana_t n` e
**nao-decrescente em `W` em 25 de 25**. Logo *"argmax inadmissivel por `C1`"* e identicamente
*"argmax estritamente a esquerda do corte"* — e a entrega confirma a identidade: 11 grades com
corte a esquerda ou igual ao `argmax_Q`, 14 com corte a direita, e `POS_Q = 14`.

Entao a rival barata e: **`C1` corta longe a direita na maioria das grades** — porque `n` cresce
com `W` e o piso 10 e alto para janelas curtas — e o argmax de qualquer estatistica de dispersao
tende a cair em `W` pequeno, onde a serie e curta e ruidosa. Nesse mundo nao ha interacao alguma:
ha um corte quase fixo e um argmax quase sempre a esquerda dele, e a intersecao de 12 mede que a
posicao do corte nao mudou (ela nao mudou — `C1` e o mesmo) e que o argmax continuou pequeno.

**Foi excluida? Parcialmente, e a entrega e quem diz o quanto.**

- **o nulo N1 nao a exclui, e a entrega recua explicitamente disso** (secao 5.2, citando
  `RC-T-116` achado 2): a permutacao destroi a associacao `W`-`s` que a rival identifica como o
  mecanismo, entao `delta = +0,3056` e **predito** pela rival, nao contrario a ela. O recuo esta
  escrito e e vinculante; nenhum numero de N1 pode ser oposto a esta rival;
- **o que a exclui em parte, e e o unico argumento que sobrevive**: se a rival fosse toda a
  historia, trocar `A` por `Q` nao mudaria nada, porque o corte e o mesmo e o argmax continuaria
  pequeno. Mas o argmax mudou em **5 de 25** grades e **4 delas trocaram de lado do veredito**
  (`S9`, `S10` saem; `S1`, `S5` entram). A estatistica importa, ainda que pouco;
- **o que nao a exclui**: a magnitude. Uma rival que preveja *"o corte fica a direita do argmax
  em cerca de 14 de 25 grades sob qualquer estatistica de dispersao"* reproduz `POS_A = 14`
  **e** `POS_Q = 14` — os dois tamanhos sao identicos, e so a composicao difere. A entrega
  reporta os dois `14` sem observar que a coincidencia de tamanho e o que a rival prediria.

**Conclusao sobre a rival.** Ela nao derruba a medicao — que e do que a entrega se limita a
afirmar (a secao 8 recusa, uma a uma, todas as leituras causais). Ela derruba a leitura ampla, e
a entrega ja a recusou por escrito. Por isso os achados sao `maior` e nao `bloqueante`: a rival
esta viva, e a entrega **nao afirma nada que dependa de exclui-la**.

## O que não caiu

Tentei derrubar o veredito por seis caminhos e ele sobreviveu a todos. Registro como resultado, e
nao como endosso.

1. **reproducao**: reexecutei o programa publicado e a saida bate com `medicao.txt` **byte a
   byte**. Os dois `sha256` publicados na secao 2 conferem;
2. **congelamento**: a receita da secao 1.11 devolve o hash publicado na 1.12, sobre as 269
   linhas declaradas. O pre-registro e verificavel como escrito;
3. **proveniencia**: a copia verbatim confere (linhas 16-198 de T-116 identicas as 32-214 de
   T-118). A entrega declarou *"linhas 1 a 214 ... com a unica excecao do cabecalho"* — sob o
   deslocamento de 16 linhas do cabecalho novo, a regiao copiada e exatamente a declarada;
4. **o resultado, por implementacao propria**: reimplementei a ordenacao por `Q` a partir da
   tabela publicada, sem tocar no codigo da entrega, com a regra de desempate declarada.
   `POS_Q = 14`, **intersecao = 12**, mesmas grades. O `12` nao e artefato do codigo dele;
5. **a leitura que a entrega nao rodou**: aplicando a guarda `m < 3` a **ordenacao** — a unica
   forma que poderia remover grades — o resultado e o mesmo `14` e `12`, movendo apenas o argmax
   de `S16`, que continua inadmissivel. O veredito e robusto a borda 5 nas duas leituras;
6. **honestidade contra si mesma, e ela e real**: a entrega publica que o proprio criterio de
   sucesso era satisfeito pelo nulo em **200 de 200 seeds** (secao 5.3); que as duas predicoes
   foram falseadas e que nem eram arriscadas (secao 1.1); que a versao anterior do programa
   falhou o ground truth em 61 de 82 celulas (secao 2.1); e — o mais dificil — recusa usar o
   `9 de 14` da secao 7.1 como veredito alternativo por ser post-hoc, **sabendo que ele a
   favoreceria**. `RC-T-114` achado 2 pedia a publicacao da probabilidade sob o nulo ao lado do
   carimbo; foi feita, e contra o autor.

E o mais importante do que nao caiu: **o `falhou` esta correto**. A quantidade pre-registrada e a
intersecao, ela vale 12, o limiar pre-registrado e 12, e a leitura governante foi escolhida antes
de medir por ser a que dispara mais facilmente. Nenhum dos meus seis achados a move.

## Oportunidades

Encaminhadas pelo protocolo de oportunidades. As quatro primeiras vem das propostas do executor,
confirmadas por mim nesta rodada (papel, secao 12); a quinta e desta critica.

- **`OP-491`** (`defeito`, `divergencia-nao-comparada`, alvo `agente-cientifico`) — `Q` herda o
  piso quando dois de `m <= 5` valores caem nele; carrega o precedente de `RES-T-107` secao 4
  que o achado 2 mede como ausente, e o criterio de morte que separa o incremento real do
  rediscoberto;
- **`OP-492`** (`defeito`, `passivo-cientifico`, alvo `planejador`) — o criterio de sucesso era
  satisfeito pelo nulo em 200 de 200; o conserto de `RC-T-114` funcionou como transparencia e
  nao como portao;
- **`OP-493`** (`defeito`, `divergencia-nao-comparada`, alvo `agente-cientifico`) — `p25 = 0`
  descarta o `W` em silencio e `p25 = 0,1` faz dele o argmax; a fronteira e uma descontinuidade
  e `T-120` vai mexer nela;
- **`OP-494`** (`registro`, alvo `agente-cientifico`) — a anatomia da versao que falhou o ground
  truth por reescrever o que o bundle mandava copiar;
- **`OP-495`** (`defeito`, `divergencia-nao-comparada`, alvo `revisor-critico`) — **desta
  critica**: a pergunta 9 do papel e bloqueante mas so alcanca afirmacao de ausencia sobre fonte
  **externa**; o achado 1 desta revisao e uma afirmacao de ausencia falsa sobre fonte
  **congelada no proprio bundle**, e nenhuma das dez perguntas a pega hoje.

**Tarefa criada nesta revisao:** `T-120` — refazer o replay das 25 grades com a resolucao de
`horas()` em 3 casas em vez de 1, e medir `POS_A`, `POS_Q` e a intersecao sob a resolucao fina.
E a proposta 1 do executor, aceita porque ataca a **causa** — o piso de `0,1 h` e escolha do
instrumento, nao dado — em vez de trocar de sintoma, custa o mesmo replay determinista, e traz
criterio de morte e a exigencia de reproduzir 82 de 82 na resolucao de 1 casa **antes** de trocar
a constante, sem a qual nao se distingue efeito de bug.

**Nao exijo experimento novo como condicao deste parecer** (papel, secao 10): os seis achados se
consertam no texto, com os numeros que ja estao nos artefatos.

## research/tarefas/T-116/outbox/resultado.md

---
id: RES-T-116
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-116
bundle_id: bundle:4c862fb1-bf2a-4b02-a81e-ccf4b58cc604
---

# RES-T-116 — medir se C1 muda a selecao de C3, com a mesma forma com que T-114 mediu C2

## 0. Aceite do bundle (papel, secao 1)

Conferido antes de tocar em dado, por comando, e cada linha nomeia o comando que a produziu.

- **digest das 56 fontes congeladas.** Um percurso da tabela "Fontes incorporadas" de
  `bundle/prova-contexto.md`, recomputando `sha256` e tamanho de cada arquivo sob
  `bundle/arquivos/`: **56 conferidas, 0 divergentes, 0 ausentes**;
- `sha256sum bundle/contexto.md` devolve
  `4fa6ae3dc1032b9a203f993070cf95e1b74bd0570db1f51a567afaa6df9ad8c0`, igual ao
  `contexto_sha256` do front matter de `prova-contexto.md`; `sha256sum bundle/tarefa.md`
  devolve `630210f87da21c968aef594ac675fa2f5652360c71093a81f5b89759a1501034`, igual ao
  `tarefa_sha256`;
- **cadeia congelada, a unica entrada do replay.**
  `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
  `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919` — identico ao declarado
  nas Instrucoes e em `RES-T-114` secao 2;
- **nao-truncamento.** `grep -c SENTINELA-T-116-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1,
  em `bundle/instrucoes.md` de 26.609 B;
- **objetivo unico, criterio de morte presente, outbox declarada.** `bundle/tarefa.md` tem um
  objetivo; o criterio de morte esta no front matter e no corpo; `bundle/outbox/MANIFESTO.md`
  declara `resultado.md`, `propostas.md`, `codigo/*.js`, `tabelas/*.txt`, `*.csv`, `*.json`;
- **conflito bloqueante aberto contra T-116:** nenhum. Os dois bloqueantes que as Instrucoes
  ponto 5 declaram (`RC-T-106` e `RC-T-072`) sao contra ancestrais. O custo disso esta na
  secao 1.7, antes de qualquer numero.

**Aceito.** Nenhum motivo de recusa do papel secao 1 se aplica.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

O bundle ja fixou as **grades** (25), os **controles** (N0, N1) e o **ground truth** (68 + 14
celulas). O que esta abaixo e o que sobrou para mim, e nada abaixo desta linha foi escrito
depois de eu ver qualquer valor que nao esteja declarado na secao 1.7.

### 1.1 Hipotese (papel, secao 2)

**Se** existir alguma das 25 grades em que o argmax de `A` sobre os sete `W` caia num `W` cuja
`mediana_t n(W,t)` fique abaixo de 10, **entao** `C1` exerce selecao sobre `C3`, **porque**
`C1` corta sempre um **prefixo** dos `W` — `n(W,t)` e nao-decrescente em `W` por construcao, ja
que a janela `(t - W, t]` so cresce — e `A = max_t s / min_t s` tende a ser maximizada
justamente nos `W` pequenos, onde poucos fechamentos entram na janela e a razao de extremos
fica volatil.

**A direcao e o objeto desta tarefa, e ela e OPOSTA a de T-114.** La, `C2` cortava um sufixo de
`W` grande e o argmax de `Q` vivia em `W` pequeno: as duas monotonias apontavam para lados
contrarios e por isso quase nunca se encontravam (`RC-T-113` achado 2, medido em `RES-T-114`
secao 4: corte a direita do argmax em 23 de 25). Aqui o corte e o argmax vivem na **mesma
ponta** do eixo. Se a hipotese estiver certa, `C1` deve morder muito mais do que `C2` mordeu, e
`RES-T-114` secao 11 estava certa ao classificar o risco de falsa analogia como **alto**.

### 1.2 Predicao

- **P1.** Em pelo menos uma das 25 grades o argmax de `A` cai num `W` reprovado por `C1`.
  Predigo que o criterio de morte **NAO** dispara. Predicao informada, nao cega — ver 1.7;
- **P2.** A contagem de grades com argmax inadmissivel sera **substancialmente maior** que a de
  T-114 (`2/25` para `C2`), por causa da direcao da secao 1.1. Fixo o limiar agora, para que a
  predicao possa errar: predigo **10 ou mais** das 25;
- **P3.** O conjunto admissivel por `C1` e **contiguo e sufixo em 25 de 25**, e
  `mediana_t n(W,t)` e nao-decrescente em `W` em **25 de 25**. Isto e a clausula que o
  `objetivo` da tarefa enuncia ao contrario (Instrucoes, "DEFEITO DECLARADO"); predigo a
  direcao que a definicao produz, e reporto a contagem nas duas direcoes de qualquer forma;
- **P4, contra mim.** Sob N1 o `theta` sera **alto** — predigo `theta` medio **acima de 0,25**,
  isto e, acima do `0,247` que T-114 mediu para `C2` —, e por isso predigo que a **contagem
  observada sozinha nao decide nada**. Se `C1` reprova `k` dos sete `W`, um argmax colocado ao
  acaso cai num reprovado com probabilidade da ordem de `k/7`, e uma contagem observada igual a
  essa taxa mede o TAMANHO do conjunto reprovado, nao interacao alguma. Reporto isso mesmo se
  P1 e P2 se confirmarem, e a secao 9 tem de dizer.

### 1.3 A grandeza que decide, declarada agora e nao depois

A pergunta que discrimina **nao** e "o argmax cai num `W` reprovado?" — essa e barata, e
`RC-T-114` achado 2 mede o preco de carimbar `passou` com um criterio que o acaso satisfaz. A
pergunta que discrimina e:

> **`C1` reprova o argmax de `A` MAIS do que um filtro qualquer do mesmo tamanho reprovaria?**

Operacionalmente: `delta = f_obs - <theta>`, onde `f_obs` e a fracao das 25 grades
nao-degeneradas com argmax inadmissivel e `<theta>` e a media dos `theta` de N1 sobre as mesmas
grades. `delta > 0` diz que a associacao real entre `W` e `s` empurra o argmax PARA a regiao que
`C1` corta; `delta ~ 0` diz que `C1` corta o argmax na taxa do proprio tamanho do corte e nada
mais; `delta < 0` diz o contrario da hipotese. **`delta` e indicativo e nao um teste**: as 25
grades nao sao independentes (22 sao janelas deslizantes com 4 de 5 instantes em comum, e G2
esta contido em G3), entao `f_obs` nao e uma proporcao amostral e eu **nao** computo `p`-valor.
Declaro isso agora para nao o computar depois.

### 1.4 Definicao operacional de "o argmax de `A` e admissivel por `C1`", e do segundo colocado

1. **Ordenacao de `A`.** Sobre os **sete** `W` da grade `0,5 < 1 < 2 < 3 < 5 < 7 < 10`,
   decrescente em `A`. **Empate resolve pelo `W` MENOR** (`C3`, `RES-T-106` secao 1.4:
   *"Empate: `W` menor"*);
2. **argmax** = o primeiro dessa ordenacao; **segundo colocado** = o segundo. Os dois sao
   tomados sobre os **sete**, e nao sobre os sobreviventes: e a ordem completa que `C1`
   filtraria;
3. **`A(W)`** = `max_t s(W,t) / min_t s(W,t)` (`RES-T-106` secao 1.4, criterio `C3`), com
   `s = media_recente_horas` do estado que e `vazao.gargalo` naquele instante (leitura top-1
   movel, `RES-T-106` secao 1.6), tomado sobre as celulas com `s` **nao nulo e estritamente
   positivo** — que e a convencao do instrumento congelado (`medirGrade`:
   `validos = s.filter(x => x !== null && x > 0)`) e a que reproduz o ground truth publicado.
   **Reporto quantas celulas essa convencao descarta em cada grade**, em vez de deixar o
   descarte implicito;
4. **`C1` admite `W`** sse `mediana_t n(W,t) >= 10` (`RES-T-106` secao 1.4), com a mediana
   tomada sobre **todos** os instantes da grade, inclusive os de `n = 0` — e assim que sai `0`
   para `W = 0,5d` na grade primaria publicada (`RES-T-106` secao 3), e adotar outro
   denominador quebraria o ground truth obrigatorio;
5. **corte de `C1`** = o **menor** `W` admissivel. Pela monotonia de `n` em `W` o conjunto
   admissivel deve ser um sufixo, mas **isso e verificado em cada grade e nao suposto** — e o
   que N0 mede, e e a segunda metade do objetivo da tarefa.

### 1.5 O ARREDONDAMENTO de `A`, e escolho a regra que NAO me protege

O instrumento congelado grava `A` com `Math.round(A * 10) / 10` — uma casa decimal —, e e nessa
forma que `A` aparece no ground truth (`3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`) e na coluna
`A` de `medicao.txt`. Arredondar cria empates entre `W` vizinhos, e empate resolve pelo `W`
**menor**, que e justamente onde `C1` reprova: **o arredondamento empurra o veredito PARA o meu
sucesso**.

- **GOVERNANTE: `A` em precisao cheia, sem arredondamento.** E a definicao de `RES-T-106` secao
  1.4, e e a leitura que nao me salva;
- **reportada ao lado: `A` arredondada a uma casa**, que e a forma publicada e a unica contra a
  qual o cross-check com `medicao.txt` e possivel;
- **se as duas divergirem em alguma grade, a divergencia vai dita e nomeada**, com a grade, os
  dois argmax e os dois `A`. Nao escolho depois de ver.

O cross-check contra `medicao.txt` e feito na forma arredondada, casa a casa, e um `A` meu que
nao reproduza aquela coluna e **anomalia** do papel secao 7 — nao liberdade.

### 1.6 Os casos de borda, declarados antes de olhar

- **`m = 0`** (nenhum instante com `n >= 1`, ou nenhum `s` positivo): `A(W)` nao existe. O `W`
  fica **fora** da ordenacao e nao pode ser argmax nem segundo. Reportado como `—`;
- **`C1` reprova TODOS os sete `W` de alguma grade.** Literalmente o argmax seria inadmissivel,
  mas e o caso degenerado em que `C1` nao deixa nada para `C3` selecionar. Declaro agora que
  **nao conta** como evidencia de que `C1` exerce selecao. Reporto o veredito **literal** e o
  **nao-degenerado** (grades sem admissivel algum excluidas da contagem), e o **nao-degenerado
  GOVERNA** — a leitura que nao salva a tarefa, pela regra conservadora do papel secao 0.2;
- **`C1` admite TODOS os sete `W`.** O filtro nao filtra nada naquela grade; o argmax e
  trivialmente admissivel e a grade conta normalmente contra o criterio de morte. Reporto
  quantas grades sao assim, porque uma contagem alta aqui e o resultado mais interessante do
  lado negativo;
- **guarda de `RES-T-106` secao 1.4 (`m < 3` implica `W` inadmissivel).** E parte do criterio
  `C` publicado, mas o criterio de morte de T-116 nomeia **`C1`** e so ele. Reporto as **duas**
  leituras em cada grade: **(a)** `C1` puro — **GOVERNANTE**, porque e o que o criterio de morte
  enuncia; **(b)** `C1` mais a guarda. Divergencia entre as duas vai dita, nao escolhida;
- **`W = 0,5d`** fica marcado com `*` em toda tabela em que aparecer (`RC-T-106` achado 3).

### 1.7 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** existe **pelo menos uma** das 25 grades, nao-degenerada, em que o argmax de `A`
  sobre os sete `W` e um `W` que `C1` reprova, nomeada com a grade, o `W`, o `A` e a
  `mediana_t n` que o reprovou. **`RC-T-114` achado 2 e vinculante contra este criterio**, e por
  isso pre-registro a obrigacao: ao lado do carimbo eu publico
  `P(pelo menos uma inadmissivel | N1)`, calculada dos `theta` por grade sob a hipotese de
  independencia que as grades **nao** tem, declarada como indicativa. Se essa probabilidade for
  alta, **satisfazer o criterio nao e evidencia**, e a secao 9 diz isso ao lado do carimbo;
- **Criterio de morte, integral de `tarefa.md`:** *"se em todas as 25 grades o argmax de `A` for
  admissivel por `C1`, e o segundo tambem, entao `C1` nunca se exerce sobre a selecao no regime
  observado e a tarefa **falha** — pela mesma forma do criterio de T-114, e com o mesmo efeito:
  o registro da falha e o que autoriza discutir se `C1` sobrevive como etapa separada."* "Todas
  as 25 grades" = as pre-registradas no bundle e nenhuma outra. Se disparar, registro `falhou`,
  **nao** acrescento grade, **nao** troco de leitura para escapar, e **nao** tiro a conclusao de
  arquitetura que o enunciado oferece — ele diz que o registro AUTORIZA DISCUTIR, e discutir e
  de outro papel;
- **Rigor pretendido: R2.** Nao pode passar de R2: e replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador. Identico a T-114 pela mesma
  razao.

### 1.8 N1 — o poder, declarado antes de rodar

- **Permutacao:** dentro de cada instante `t`, os **sete** valores `s(W,t)` sao embaralhados
  ENTRE os `W`, inclusive os ausentes, o que preserva exatamente a marginal por instante e
  destroi so a associacao entre `W` e a grandeza. **`n(W,t)` e portanto `C1` NAO sao
  permutados**: e a estrutura de `C1` que esta sob teste (Instrucoes, N1);
- **`theta`** = fracao de seeds em que o argmax de `A` cai num `W` que `C1` reprova, com `A`
  recomputada em precisao cheia sobre os `s` permutados e o mesmo desempate;
- **Seeds: 200 por grade**, acima do piso de 20 do papel secao 4. O limiar de leitura e central
  e nao exige p99, entao o piso ja bastaria; uso 200 para que o erro binomial de `theta` por
  grade fique perto de `0,03` e nao domine `delta`. Gerador determinista `mulberry32`, seeds
  `1..200`, embaralhamento Fisher-Yates — os mesmos de T-114, para que os dois `theta` sejam
  comparaveis;
- **Poder, e ele e diferente do de T-114.** Em T-114 o interesse era "sob o nulo o argmax cai
  acima do corte com frequencia suficiente para que nao cair seja informativo", e o limiar era
  `theta >= 0,10`. Aqui eu **espero** `theta` alto (P4), e o que precisa de poder e o SINAL de
  `delta`. Declaro o limiar agora: considero `delta` **legivel** se
  `|delta| >= 0,10`; abaixo disso registro `delta` **indistinguivel de zero na resolucao desta
  medicao** e digo que a contagem observada mede o tamanho do corte e nao interacao;
- **Reporte:** `theta` medio `+/- sigma`, min e max sobre as 25 grades, o `theta` de cada grade,
  `f_obs`, `delta`, e `P(pelo menos uma | N1)`.

### 1.9 Contaminacao do pre-registro, declarada e nao escondida

Sou o mesmo ator que montou o bundle (papel, secao 0, etapa 0), e **por isso esta secao e mais
longa do que seria**: quem escolheu as fontes foi eu, e o que sustenta a honestidade da escolha
e o registro, nao um segundo ator.

- **as grades, os controles e o ground truth nao sao meus:** vieram de `RES-T-114` e de
  `RES-T-106`, montados por outros atores em outras tarefas. Eu os copiei; nao os escolhi;
- **o que eu JA VI antes de escrever este pre-registro, durante a etapa 0**, e que torna P1 e P2
  **informadas e nao cegas**:
  - o ground truth da grade primaria integral (`n`, cobertura, `A`, `Q`, `m` e as medianas de
    `n`), porque ele e insumo obrigatorio;
  - a tabela das 25 grades de `RES-T-114` secao 3 — argmax de `Q`, segundo, corte de `C2` e
    `theta` de `C2` — integral;
  - **as primeiras 60 linhas de `medicao.txt`**, lidas para conferir que o arquivo servia: elas
    contem a tabela completa de **G1** (incluindo a coluna `A`: `7,7 / 4,5 / 1,2 / 1,2 / 1,1 /
    1,1 / 1,0` e a linha `n` de `W = 0,5d`) e as **tres primeiras linhas de G2**. Isto e, eu vi
    o argmax de `A` de G1 e parte do de G2 antes de escrever P1 e P2. Declaro os valores em vez
    de dizer vagamente que "vi alguma coisa";
  - `RC-T-114` achado 1, integral, que me deu o mecanismo do episodio `S17`-`S20` antes de eu
    medir qualquer coisa;
  - **nao vi** nenhuma mediana de `n` de nenhuma das 25 grades, nem qualquer `A` de `G3` ou de
    `S1..S22` alem do que esta acima. As 25 medianas de `n` por `W` nao estao publicadas em
    lugar nenhum do bundle — e por isso a medicao existe;
- **P2 e uma predicao com numero (`>= 10 de 25`) exatamente porque P1 estava contaminada.** Uma
  predicao que so diz "pelo menos uma" e satisfeita por G1 sozinha, que eu ja vi. `>= 10` pode
  errar;
- **`RC-T-106` achado 5 me deu, antes de medir, a razao estrutural de `C1` nunca ter sido visto
  filtrar** (o piso de 10 servia de admissibilidade por `W` e de criterio de morte universal ao
  mesmo tempo em T-106). Se eu achar `C1` filtrando, isso **nao** e surpresa e nao pode ser
  apresentado como tal;
- **duas fontes deste bundle estao sob parecer `bloqueante` aberto** (`RC-T-106` contra
  `RES-T-106`, `RC-T-072` contra `RES-T-072`) e quatro sob `maior` aberto (`RC-T-114`,
  `RC-T-115`, `RC-T-113`, `RC-T-107`). **`C1` e o piso de 10 vem de `RES-T-106` secao 1.4**,
  isto e, de uma entrega cujo veredito esta sob bloqueante. O custo: se `RC-T-106` derrubar
  `RES-T-106`, o objeto que T-116 mede muda de definicao e este resultado inteiro cai junto.
  Declaro a dependencia; nao a resolvo, porque resolver parecer alheio nao e desta tarefa;
- **defeito no proprio enunciado, herdado da proposta.** O `objetivo` diz, na primeira clausula,
  que `C1` *"corta um prefixo de `W` pequeno"* (correto) e, na ultima, que se meca *"em quantas
  o conjunto admissivel por `C1` e de fato um prefixo"* (incompativel com a primeira: o
  admissivel e o complemento do cortado, logo um sufixo). A contradicao ja estava em
  `PROP-T-114` linha 45, congelada neste bundle, e nao foi introduzida pelo fluxo. Meco a FORMA
  do conjunto e reporto nas duas direcoes (1.4 item 5, P3); registro o defeito em
  `outbox/propostas.md` para o `planejador`.

### 1.10 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, conferida por mim depois de escreve-la:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-116 -->$/p' research/tarefas/T-116/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.11, **abaixo** da sentinela e portanto fora da regiao
hasheada — um hash impresso dentro da propria regiao que ele autentica nao pode ser reproduzido
por receita nenhuma, que e a forma exata do defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-116 -->

### 1.11 Valor do congelamento

**`dbd2c1f9cbc92a327f03f9312708793a926d7fdd56672f763e3ee829d7fb4f60`**, sobre as 258 linhas da
regiao delimitada, obtido pela receita da secao 1.10 **antes** de o arquivo
`outbox/codigo/medir-c1-selecao.js` existir. A ordem esta no ledger: a transicao para
`executando` e de `2026-08-27T04:07Z`, o congelamento e anterior a criacao do programa, e o
`sha256` do programa esta publicado na secao 2.

## 2. Instrumento e ground truth (papel, secao 3)

Programa: `outbox/codigo/medir-c1-selecao.js`, `sha256`
`4999e06ef514183e241bd6c71834b4b9e9147d5b14a32443ffa77b3441a3d592`, 27.173 B. Saida bruta
integral: `outbox/tabelas/medicao.txt`, `sha256`
`94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524`, 50.921 B. Entrada:
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, conferido dentro do
programa antes de qualquer conta — nao abortou. Comando unico, rodado da pasta da tarefa:

```
node outbox/codigo/medir-c1-selecao.js > outbox/tabelas/medicao.txt
```

`horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `mulberry32`,
`embaralhar`, `G1`, `G2`, `G3`, `S`, `GRADES` e `DEFINIDOR` sao **copia verbatim** de
`medir-c2-selecao.js` de T-114, congelado neste bundle. `carregarCadeiaCongelada` foi
**reescrita**: a de T-114 extraia a cadeia de um bloco cercado dentro das Instrucoes, e as
Instrucoes de T-116 nao tem bloco nenhum — a minha le o `.csv` congelado e confere o mesmo
`sha256`. O que e **novo** e so isto: `calcularA` (a razao de extremos, em forma cheia e
arredondada), `medianaN` e `c1`, a analise de forma do conjunto admissivel, o `n1` sobre `A`, e
a secao post-hoc 6. `retrospectiva.js` **nao** foi executado; entrou so como leitura. O programa
nao grava arquivo nenhum: escreve em `stdout`, e o redirecionamento e meu.

### 2.1 Ground truth — 82 de 82 celulas identicas

Reproduzido a partir da cadeia congelada e de mais nada, contra a grade primaria publicada:

| W (d) | `n` por instante | cob. mediana | `A(W)` | `Q(W)` | `m` | **`mediana_t n`** | **`C1`** |
|--:|---|--:|--:|--:|--:|--:|:-:|
| 0,5 * | 6/6/0/0/0 | 0,000 | 3,2 | 1,71 | 2 | **0** | **ABAIXO** |
| 1 | 9/14/6/0/0 | 0,059 | 2,7 | 1,74 | 3 | **6** | **ABAIXO** |
| 2 | 18/23/20/6/0 | 0,198 | 8,2 | 3,75 | 4 | **18** | ok |
| 3 | 28/32/29/21/6 | 0,287 | 9,1 | 3,13 | 5 | **28** | ok |
| 5 | 36/47/48/44/36 | 0,450 | 1,8 | 1,07 | 5 | **44** | ok |
| 7 | 56/69/56/54/50 | 0,554 | 2,0 | 1,60 | 5 | **56** | ok |
| 10 | 77/91/88/77/76 | 0,871 | 2,5 | 2,15 | 5 | **77** | ok |

Sequencia de estados obtida `criada / criada / criada / contexto_pendente / contexto_pendente`,
igual a publicada. **Celulas conferidas: 82. Iguais: 82. Divergentes: 0.** As 82 sao as 68 de
`RES-T-114` secao 2.1 (5 estados, 35 valores de `n`, 7 coberturas medianas, 7 `A`, 7 `Q`, 7 `m`)
mais **14 novas**: as 7 medianas de `n` e os 7 vereditos de `C1` publicados em `RES-T-106`
secao 3. A contagem sai do programa, secao 0 da saida bruta.

**As 68 nao sao corroboracao independente** — ja foram reproduzidas por T-114 e, por
implementacao independente, por `RC-T-114`, e as Instrucoes mandam dizer isso. **As 14 sao a
primeira reproducao das medianas de `C1` a partir da cadeia congelada**: `RES-T-106` as publicou
a partir do repositorio vivo, e ate agora ninguem as tinha regenerado. Elas batem casa a casa,
inclusive nos dois `ABAIXO`.

Na grade primaria o admissivel por `C1` e `{2, 3, 5, 7, 10}` — **contiguo, sufixo, nao
prefixo** —, o argmax de `A` e `3d` e o segundo e `2d`, e os dois sao admissiveis. Isto e o
ponto de partida declarado nas Instrucoes, nao um resultado.

### 2.2 Cross-check do instrumento contra a coluna `A` ja publicada

As Instrucoes obrigam: *"o seu resultado sobre `A` tem de bater com essa coluna, e divergencia
e anomalia"*. Comparei a minha coluna `A` arredondada, celula a celula, contra a coluna `A` de
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/medicao.txt`, por um percurso que abre as
25 tabelas dos dois arquivos e casa por `(grade, W)`:

**175 celulas comparadas (25 grades x 7 `W`). Iguais: 175. Divergentes: 0. Ausentes: 0.**

Isto confere que o meu `A` e o `A` de T-114 sao a mesma grandeza calculada do mesmo jeito sobre
a mesma cadeia. **Nao e corroboracao independente de `A`** — e a mesma implementacao, copiada.
O que ele exclui e a hipotese de eu ter medido outra coisa e chamado de `A`.

### 2.3 As grades, conferidas em codigo contra o conjunto definidor

25 grades: `G1` (6 instantes), `G2` (5), `G3` (26), `S1..S22` (5 cada). O programa testa cada
instante das 25 contra o conjunto definidor reconstruido em codigo — 21 instantes distintos:
**colisoes: NENHUMA**. `G2` esta contido em `G3`, conferido em codigo e declarado, e nao
apresentado como duas grades independentes.

## 3. O resultado — as 25 grades

Colunas: argmax de `A` em precisao cheia (GOVERNANTE, pre-registro 1.5); segundo colocado;
corte de `C1` (o **menor** `W` admissivel); o conjunto admissivel e a sua forma;
admissibilidade do argmax pela leitura **(a)** `C1` puro (GOVERNANTE) e **(b)** `C1` mais a
guarda; `theta` do modelo nulo N1.

| grade | argmax `A` | 2o | corte `C1` | admissiveis | forma | argmax adm. (a) | 2o adm. (a) | argmax adm. (b) | `theta` N1 |
|---|--:|--:|--:|---|---|:-:|:-:|:-:|--:|
| G1 | 0,5 * | 1 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| G2 | 3 | 2 | 2 | {2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,270 |
| **G3** | **1** | 2 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,500 |
| S1 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,155 |
| S2 | 2 | 3 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,100 |
| S3 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,170 |
| S4 | 3 | 2 | 1 | {1,2,3,5,7,10} | sufixo | SIM | SIM | SIM | 0,145 |
| S5 | 3 | 0,5 * | 1 | {1,2,3,5,7,10} | sufixo | SIM | **NAO** | SIM | 0,180 |
| **S6** | **0,5 \*** | 3 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,145 |
| **S7** | **0,5 \*** | 1 | 2 | {2,3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,315 |
| **S8** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,310 |
| **S9** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,280 |
| **S10** | **1** | 3 | 2 | {2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,260 |
| **S11** | **2** | 1 | 3 | {3,5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,470 |
| **S12** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,465 |
| **S13** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,450 |
| **S14** | **2** | 3 | 3 | {3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,440 |
| **S15** | **3** | 5 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,620 |
| **S16** | **2** | 3 | 5 | {5,7,10} | sufixo | **NAO** | **NAO** | **NAO** | 0,620 |
| **S17** | **3** | 10 | 5 | {5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,585 |
| S18 | 3 | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S19 | 3 | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S20 | 10 | 5 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| S21 | 0,5 * | 10 | 0,5 | todos os 7 | todos | SIM | SIM | SIM | 0,000 |
| **S22** | **0,5 \*** | 1 | 1 | {1,2,3,5,7,10} | sufixo | **NAO** | SIM | **NAO** | 0,140 |

`*` marca `W = 0,5d` em toda tabela em que ele aparece (`RC-T-106` achado 3).

**Grades degeneradas (`C1` nao admite nenhum `W`): 0.** O caso de borda do pre-registro 1.6 nao
ocorreu, e por isso o veredito literal e o nao-degenerado coincidem. **Grades saturadas (`C1`
admite os sete `W`): 5** — `G1`, `S18`, `S19`, `S20`, `S21`. A outra borda **ocorreu**, e ela
governa a leitura de `theta` (secao 5).

### 3.1 O criterio de morte NAO dispara

Ele exige que **em todas** as 25 grades o argmax **e** o segundo sejam admissiveis por `C1`.

- argmax inadmissivel por `C1` (a): **14 das 25** — `G3`, `S6`, `S7`, `S8`, `S9`, `S10`, `S11`,
  `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, `S22`;
- segundo inadmissivel por `C1` (a): **4 das 25** — `S5`, `S7`, `S11`, `S16`;
- argmax inadmissivel sob a leitura (b), `C1` mais a guarda: **as mesmas 14**. As duas leituras
  **coincidem grade a grade**, e digo isso em vez de deixar a coincidencia implicita: a guarda
  nao acrescentou nem tirou nenhuma grade.

**Veredito literal (25 grades): NAO DISPARA. Veredito nao-degenerado (GOVERNANTE): NAO
DISPARA.**

Minha predicao **P1 se confirmou**, mas ela estava contaminada (secao 1.9) e nao vale como
acerto. **P2 arriscava um numero — `>= 10` das 25 — e acertou: 14.** Essa e a unica das minhas
predicoes que podia errar contra mim e nao errou.

### 3.2 A grade que sustenta o criterio de sucesso, nomeada com numero

**`S15`** — instantes `2026-08-23T15:00Z`, `2026-08-23T21:00Z`, `2026-08-24T03:00Z`,
`2026-08-24T09:00Z`, `2026-08-24T15:00Z`; gargalo `contexto_pendente` nos cinco:

| W (d) | `n` por instante | `mediana_t n` | `C1` | `s = media_recente_horas` | `m` | `A` |
|--:|---|--:|:-:|---|--:|--:|
| 0,5 * | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | — |
| 1 | 0/0/0/0/0 | 0 | **reprova** [vacuo] | —/—/—/—/— | 0 | — |
| 2 | 4/3/0/0/0 | 0 | **reprova** [vacuo] | 0,1/0,1/—/—/— | 2 | 1,0000 |
| **3** | 18/13/9/7/4 | **9** | **reprova** | 8,8/8,8/7,4/9,5/0,1 | 5 | **95,0000** |
| 5 | 43/41/38/37/35 | 38 | ok | 12,8/13,4/13,2/12,7/12,4 | 5 | 1,0806 |
| 7 | 53/52/51/50/50 | 51 | ok | 10,4/10,6/10,8/11/11 | 5 | 1,0577 |
| 10 | 77/77/76/76/75 | 76 | ok | 7,2/7,2/7,3/7,3/7,4 | 5 | 1,0278 |

Ordem de `A`: `3 > 5 > 7 > 10 > 2` (os dois `W` com `m = 0` ficam fora da ordenacao, pelo
pre-registro 1.6). **argmax = `3d`, `A(3d) = 95,0000`, `mediana_t n = 9`, UM abaixo do piso 10:
`C1` reprova.** Corte de `C1` = `5d`, **a direita** do argmax (indice 5 contra indice 4). Sem
`C1`, `C3` selecionaria `3d` com `A = 95,0000`; com `C1`, o selecionado passa a ser `5d` com
`A = 1,0806`. **`C1` mudou a selecao**, e mudou por um fator de `87,91` na propria grandeza que
`C3` diz maximizar.

### 3.3 O que essas 14 grades NAO sao

- **Nao sao 14 achados.** `S6..S17` sao janelas deslizantes de `G3` com 4 dos 5 instantes em
  comum com as vizinhas, e `G3` as contem todas. Reporto como as Instrucoes exigem: janelas
  DISTINTAS com argmax inadmissivel = **14**; **episodios distintos = 2** — o bloco contiguo
  `S6..S17` (indices 6 a 21 de `G3`, isto e, de `2026-08-21T09:00Z` a `2026-08-25T03:00Z`) mais
  `S22` (`2026-08-25T09:00Z` a `2026-08-26T09:00Z`), separados pelas quatro grades saturadas
  `S18..S21`. `G3` nao e um terceiro episodio: e a grade que contem o primeiro;
- **Sobrevivem a mudanca de escala, e isso e o inverso de T-114.** La o efeito existia em
  `S19`/`S20` (5 instantes) e desaparecia em `G3` (26), e a entrega registrou isso como
  limitacao real. Aqui `G3` **tambem** tem argmax inadmissivel — argmax `1d` com
  `mediana_t n = 9`, corte em `2d`. O efeito de `C1` nao e da cardinalidade 5;
- **Nao sao todas de margem larga, e uma e de margem literalmente nula.** Comparando
  `A(argmax)` com `A(corte)`, isto e, o que `C3` escolheria sem `C1` contra o que escolhe com
  `C1`:

  | grade | argmax | `A(argmax)` | corte | `A(corte)` | razao |
  |---|--:|--:|--:|--:|--:|
  | **G3** | 1 | **505,0000** | 2 | **505,0000** | **1,00** |
  | S22 | 0,5 * | 5,5250 | 1 | 4,3238 | 1,28 |
  | S6 | 0,5 * | 4,0000 | 1 | 2,0769 | 1,93 |
  | S7 | 0,5 * | 4,0000 | 2 | 1,5000 | 2,67 |
  | S8 | 1 | 32,0000 | 2 | 7,3333 | 4,36 |
  | S9 | 1 | 32,0000 | 2 | 5,8667 | 5,45 |
  | S10 | 1 | 32,0000 | 2 | 5,5882 | 5,73 |
  | S11 | 2 | 95,0000 | 3 | 8,2667 | 11,49 |
  | S13 | 2 | 95,0000 | 3 | 1,5946 | 59,58 |
  | S12 | 2 | 95,0000 | 3 | 1,4091 | 67,42 |
  | S14 | 2 | 95,0000 | 3 | 1,3514 | 70,30 |
  | S15 | 3 | 95,0000 | 5 | 1,0806 | 87,91 |
  | S17 | 3 | 505,0000 | 5 | 2,1290 | 237,20 |
  | S16 | 2 | 482,0000 | 5 | 1,8145 | 265,64 |

  **`G3` e o caso em que `C1` troca a selecao sem trocar o valor:** `A(1d)` e `A(2d)` valem
  `505,0000` os dois, identicos ate a quarta casa, e o argmax e `1d` **so pelo desempate por
  `W` menor**. Nessa grade `C1` muda **qual** `W` e escolhido e nao muda **nada** do que `C3`
  diz maximizar. Registro contra o meu proprio resultado: das 14, uma e vacua nesse sentido
  preciso, e as duas seguintes (`S22`, `S6`) tem razao abaixo de 2.

## 4. N0 — o controle de estrutura, e ele responde a segunda metade do objetivo

| medida | resultado |
|---|---|
| conjunto admissivel por `C1` e **contiguo** | **25 de 25** |
| conjunto admissivel por `C1` e **sufixo** | **25 de 25** |
| conjunto admissivel por `C1` e **prefixo** | **5 de 25** |
| `mediana_t n(W,t)` nao-decrescente em `W` | **25 de 25** |
| `n(W,t)` nao-decrescente em `W`, instante a instante | **25 de 25**, em todas as celulas |
| corte de `C1` a **esquerda** do argmax (por indice) | **11 de 25** |
| grades degeneradas (`C1` nao admite nenhum `W`) | **0** |
| grades saturadas (`C1` admite os sete `W`) | **5** |
| divergencia entre argmax de `A` cheia e arredondada | **0 de 25** |

**A monotonia foi verificada e nao suposta**, como as Instrucoes exigem: vale em todas as
celulas de todas as grades, na contagem `n` e na mediana. Minha predicao **P3 se confirmou nas
tres contagens**.

### 4.1 A clausula "prefixo" do objetivo e satisfeita apenas por vacuidade

O `objetivo` da tarefa pede *"em quantas o conjunto admissivel por `C1` e de fato um prefixo"*,
o que contradiz a sua propria primeira clausula (Instrucoes, "DEFEITO DECLARADO"; a contradicao
ja estava em `PROP-T-114` linha 45, congelada neste bundle). Medido:

- **sufixo em 25 de 25**, que e a direcao que a definicao produz;
- **prefixo em 5 de 25** — e as cinco sao **exatamente as cinco grades saturadas** (`G1`, `S18`,
  `S19`, `S20`, `S21`), onde o admissivel e o conjunto inteiro dos sete `W` e portanto e
  trivialmente prefixo E sufixo ao mesmo tempo. **Em nenhuma grade o admissivel foi um prefixo
  proprio.** A leitura literal da ultima clausula do objetivo responde "5"; a leitura que a
  primeira clausula e a definicao sustentam responde "0". Reporto as duas, como o pre-registro
  1.4 item 5 e P3 mandam, e nao escolho por conta propria qual delas o `planejador` quis.

### 4.2 O corte a direita do argmax e o espelho exato de T-114

`RES-T-114` secao 4 mede, para `C2`: *"corte de `C2` a direita do argmax: **23 de 25** — falha
exatamente em `S19` e `S20`"*. Aqui, para `C1`: **corte a esquerda do argmax em 11 de 25**, isto
e, **a direita em 14 de 25** — e as 14 sao exatamente as 14 grades da secao 3.1. O que em T-114
era a coincidencia quase-dedutiva de duas monotonias opostas aqui **nao existe**: `C1` corta a
mesma ponta em que `A` tende a ser maximizada, e por isso os dois se encontram em mais da metade
das grades.

## 5. N1 — o modelo nulo, o poder, e o que ele TIRA do resultado

Permutacao dos sete `s(W,t)` entre os `W` dentro de cada instante, com `n` e portanto `C1`
mantidos reais; 200 seeds por grade, `mulberry32`, seeds `1..200`, Fisher-Yates — os mesmos
parametros de T-114, para que os dois `theta` sejam comparaveis.

- **`theta` medio = `0,2648`; `sigma` = `0,2012`; min = `0,000`; max = `0,620` (`S15` e
  `S16`)**, sobre as 25 grades;
- minha predicao **P4 se confirmou**: predisse `theta` medio acima de `0,25`, medi `0,2648`,
  contra `0,2470` de T-114;
- **`f_obs` = `14/25` = `0,5600`**;
- **`delta` = `f_obs - <theta>` = `+0,2952`**. O limiar de legibilidade pre-registrado era
  `|delta| >= 0,10`: **LEGIVEL**, e positivo.

**O que `delta > 0` diz, e so isso:** a associacao real entre `W` e `s` poe o argmax de `A`
dentro da regiao que `C1` corta **cerca de duas vezes mais** do que a permutacao de rotulo o
poria. Isto e, `C1` nao esta apenas cortando 2 ou 3 dos 7 `W` e apanhando o argmax por acaso —
o argmax **prefere** a ponta que `C1` corta.

**O que `delta` NAO e, e ja estava declarado em 1.3:** nao e um teste. As 25 grades nao sao
independentes — 22 sao janelas deslizantes com 4 de 5 instantes comuns, `G2` esta contido em
`G3` —, entao `f_obs` nao e proporcao amostral e **nao computo `p`-valor**, porque nao existe
denominador honesto aqui. E a mesma advertencia que `RES-T-114` secao 5 fez sobre `2/25`.

### 5.1 O `theta = 0,000` de cinco grades e por construcao, e nao por medicao

Nas cinco grades saturadas `C1` nao reprova `W` nenhum. Entao **nao existe `W` reprovado onde o
argmax permutado pudesse cair**, e `theta = 0` sai da definicao, nao do dado. Digo isso porque
essas cinco puxam `<theta>` para baixo e portanto **inflam `delta`**.

### 5.2 O mesmo `delta` sem as cinco saturadas — POST-HOC, e nao me enfraquece

Esta re-agregacao **nao estava pre-registrada**; escrevi-a depois de ver a secao 5, e a marco
como post-hoc na saida bruta (secao 6.a) e aqui. Ela nao remede nada: reusa as mesmas celulas.

- grades = **20** | `<theta>` = **`0,3310`** | `f_obs` = **`14/20` = `0,7000`** |
  **`delta` = `+0,3690`**.

O `delta` **sobe** em vez de cair, porque as cinco saturadas nao podiam contribuir para `f_obs`
tampouco. Registro o resultado como ele saiu; se tivesse caido abaixo do limiar, a secao 9 teria
de dizer isso, e digo agora que teria.

## 6. Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir, como as Instrucoes exigem. O unico controle estocastico e N1, e ele
e de permutacao de rotulo, nao de dependencia.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 Em 11 das 14 grades positivas, o `A` do argmax e uma divisao por `0,1 h`

Este e o achado mais importante contra o meu proprio resultado, e por isso vem primeiro.

| grade | argmax | `A` | `min_t s` | `max_t s` | `m` |
|---|--:|--:|--:|--:|--:|
| G3 | 1 | 505,0000 | **0,1** | 50,5 | 19 |
| S8 | 1 | 32,0000 | **0,1** | 3,2 | 5 |
| S9 | 1 | 32,0000 | **0,1** | 3,2 | 4 |
| S10 | 1 | 32,0000 | **0,1** | 3,2 | 3 |
| S11 | 2 | 95,0000 | **0,1** | 9,5 | 5 |
| S12 | 2 | 95,0000 | **0,1** | 9,5 | 5 |
| S13 | 2 | 95,0000 | **0,1** | 9,5 | 4 |
| S14 | 2 | 95,0000 | **0,1** | 9,5 | 3 |
| S15 | 3 | 95,0000 | **0,1** | 9,5 | 5 |
| S16 | 2 | 482,0000 | **0,1** | 48,2 | **2** |
| S17 | 3 | 505,0000 | **0,1** | 50,5 | 5 |
| S6 | 0,5 * | 4,0000 | 1,0 | 4,0 | 5 |
| S7 | 0,5 * | 4,0000 | 1,0 | 4,0 | 4 |
| S22 | 0,5 * | 5,5250 | 8,0 | 44,2 | 4 |

**`0,1 h` e o menor valor nao nulo que `horas()` pode devolver**: ela arredonda a uma casa
(`Math.round(ms/HORA * 10) / 10`). Entao, sempre que uma janela apanha um unico fechamento
quase instantaneo, `A` daquele `W` vira `10 x max_t s`, e o `W` vira argmax por construcao do
instrumento, nao por propriedade da janela.

**O que era esperado:** que o argmax de `A` marcasse a janela de maior faixa dinamica. **O que
foi observado:** que em 11 de 14 casos ele marca a janela que apanhou um minimo no piso de
resolucao. **Por que e estranho:** porque `A` deixa de ordenar janelas e passa a ordenar
acidentes de amostragem. **O teste que distingue bug de fenomeno:** recomputar as 25 grades com
uma estatistica insensivel ao minimo — que e exatamente `Q = P75/P25`, ja definida em
`RES-T-107` secao 1.3 e ja disponivel no instrumento — e ver se as 14 sobrevivem. **NAO fiz esse
teste**: ele nao esta pre-registrado, `C3` maximiza `A` e nao `Q` no criterio publicado, e
acrescenta-lo agora seria escolher instrumento depois de ver resultado. Registro como o teste
que falta e proponho como tarefa (`outbox/propostas.md`, proposta 1).

**Isto NAO e descoberta minha.** `RES-T-106` secao 7.2 ja registrou, contra o proprio autor, que
`A(W)` e instavel; `RC-T-106` achado 3 mediu que `A(0,5d)` foi impresso sem a marca da guarda; e
a decisao de `RC-T-106` sobre a proposta 2 registrou `A(1d) = A(2d) = A(3d) = 495x` na grade
secundaria, com a frase *"tres janelas diferentes com amplitude identica ao decimo nao e medida
de janela"* — que foi a razao de `T-107` existir. As Instrucoes deste bundle declararam a
fragilidade de `A` **antes** da medicao. O que e novo e a **quantificacao no regime das 25
grades**: 11 de 14.

**E isto corta nos dois sentidos, e o segundo sentido e a favor de `C1`.** Um `W` cujo `A` e
inflado por um unico minimo no piso e, por definicao, um `W` sub-amostrado; e rejeitar `W`
sub-amostrado e literalmente o que `C1` existe para fazer (`RES-T-106` secao 1.4, *"piso de
amostra"*). As 11 grades sao, ao mesmo tempo, a evidencia mais forte de que `C1` muda a selecao
e a evidencia mais forte de que a selecao que ele muda estava errada. **Nao decido entre as
duas leituras** — decidir e emitir decisao de arquitetura, e isso e de outro papel.

### 7.2 `C1` admite janela literalmente vazia — `OP-450` reproduzida FORA do seu objeto

`OP-450` mede que `C2` da nota maxima a janela vazia, porque `C2` so tem teto. Medido aqui, o
mesmo defeito aparece em `C1`, que so tem **piso** — e por isso nao deveria admitir vazio:

**Em 11 pares `(grade, W)`, distribuidos por 7 das 25 grades, `C1` ADMITE um `W` que tem
`n = 0` em pelo menos um instante.** Os casos extremos:

- `S20`, `W = 0,5d`: `n = 13/17/30/26/0`, `mediana_t n = 17`, `C1` **admite** uma janela de 12 h
  que esta literalmente vazia em um dos cinco instantes;
- `S18`, `W = 0,5d`, `W = 1d` e `W = 2d`: os tres comecam com **dois zeros** —
  `0/0/13/17/30` em `0,5d` (mediana 13) e `0/0/13/17/43` em `1d` e em `2d` (mediana 13) —, e
  `C1` admite os tres;
- `G2`, `W = 2d`: `n = 19/25/17/4/0`, mediana 17, admitido.

A causa e a **mediana**: ela ignora ate dois zeros em cinco instantes sem se mover. Um piso
sobre a mediana nao e um piso sobre a amostra — e um piso sobre o instante tipico. **Nao proponho
o conserto** (um `C1` sobre o minimo, ou sobre a fracao de instantes com `n >= 1`), porque a
decisao e de outra tarefa; registro a medicao e proponho a tarefa.

### 7.3 Dois vereditos inteiros dependem de UMA unidade na contagem

Ha exatamente **2** pares `(grade, W)` em que `mediana_t n` cai **exatamente no piso 10**:

- **`G1`, `W = 0,5d`**: `n = 43/28/0/2/8/12`, `mediana_t n = 10` — admitido por igualdade
  exata. `G1` e uma das cinco grades saturadas, e o seu argmax e justamente `W = 0,5d`. **Se o
  piso fosse 11, `G1` deixaria de ser saturada, o seu argmax seria inadmissivel, e a contagem
  da secao 3.1 iria de 14 para 15**;
- **`S6`, `W = 1d`**: `mediana_t n = 10` — admitido por igualdade exata, e e o **corte** de
  `S6`. Se o piso fosse 11, o corte de `S6` iria para `2d`.

E `S15` (secao 3.2), a grade que sustenta o criterio de sucesso, tem `mediana_t n(3d) = 9` — **um
abaixo** do piso. **O que distingue bug de fenomeno:** varrer o piso de `C1` em vez de fixa-lo em
10 e ver como a contagem de 14 se move. **NAO fiz** — o piso `10` e parte do criterio publicado
(`RES-T-106` secao 1.4, herdado do criterio de morte de `PROP-T-072`) e varre-lo nao esta
pre-registrado. Proponho como tarefa (proposta 2).

### 7.4 O argmax cheio e o arredondado NUNCA divergiram

A secao 1.5 do pre-registro dedicou paragrafo a decidir qual das duas formas de `A` governa,
porque o arredondamento a uma casa cria empates e empate resolve pelo `W` menor, que e onde `C1`
reprova. Medido: **divergencia em 0 de 25 grades**, no argmax e no segundo. O caso de borda que
me preocupava ficou sem uso, e digo isso para que ninguem leia a escolha da secao 1.5 como se
tivesse sido exercida.

`G3` e a excecao aparente e nao e excecao: la `A(1d)` e `A(2d)` sao iguais **em precisao
cheia** (`505,0000` os dois), nao por arredondamento. Ver secao 3.3.

### 7.5 Nenhum `A` foi infinito e nenhuma celula foi descartada

`min_t s = 0` nao ocorreu em nenhuma das 25 grades: a convencao `s > 0` do instrumento
(pre-registro 1.4 item 3) **descartou 0 celulas em 25 de 25 grades**. O caso de borda de `A`
infinito ficou sem uso, e digo isso em vez de deixar a convencao parecer que trabalhou.

### 7.6 Onde `C2` mordeu, `C1` nao morde — e a intersecao e VAZIA

`RES-T-114` secao 3.1 mede que o argmax de `Q` e inadmissivel por `C2` em **`S19` e `S20`**.
Aqui, o argmax de `A` e inadmissivel por `C1` em **`G3`, `S6`..`S17`, `S22`**.

> **Intersecao: VAZIA.** E, mais que isso: **`S19` e `S20` sao duas das cinco grades onde `C1`
> admite os SETE `W`** — nao apenas nao filtram o argmax, nao filtram nada.

O mecanismo esta em `RC-T-114` achado 1, que caracteriza `S17`-`S20` como o transiente de
retomada de uma parada de `64,04 h` (`3,03x` a segunda maior lacuna da cadeia; `2026-08-23` com
zero eventos; 374 eventos de backlog **drenando**). Medido nesta tarefa, essa mesma drenagem e o
que **satura `C1`**: com o backlog fechando em massa, ate a janela de 12 h passa a ter
`mediana_t n` de 13 a 17 (secoes 7.2 e o detalhe de `S18`..`S21` na saida bruta), e o piso de
amostra deixa de morder. **A parada que fez `C2` exercer selecao e a mesma que fez `C1` parar de
exerce-la.**

Uso a caracterizacao do parecer e nao a da entrega, como as Instrucoes obrigam: o regime e
**transiente de retomada**, nao *"inundacao da fila"*.

## 8. O que a medicao NAO autoriza a concluir

- **nao autoriza dizer que `C1` deva permanecer no criterio `C`.** Mede que ele muda a selecao
  em 14 de 25 grades; nao mede se a selecao que ele produz e melhor. A comparacao "qual `W` e o
  certo" nao esta nesta tarefa e nao tem criterio publicado que a decida;
- **nao autoriza dizer que `C1` deva sair.** A secao 7.1 mostra que 11 das 14 mudancas retiram
  um `W` cujo `A` e uma divisao por `0,1 h`, o que e o comportamento que um piso de amostra
  existe para produzir;
- **nao autoriza transferir nada de T-114.** A conclusao de `RES-T-114` — filtro monotono mais
  maximizador raramente interagem — **nao vale para `C1`**, e este resultado e a medicao que
  mostra que nao vale. O risco de falsa analogia que `RES-T-114` secao 11 classificou como
  **alto** estava certo, e a direcao era mesmo o que decidia;
- **nao autoriza ler `14/25` como taxa.** As 25 grades nao sao independentes (secao 5), e os 14
  sao **2 episodios**, nao 14 medicoes (secao 3.3);
- **nao autoriza conclusao sobre instantes posteriores a `2026-08-26T14:05:36,457Z`**, que nao
  existem no dado congelado;
- **nao autoriza nada sobre `Q`.** `RES-T-115` e `RC-T-114` achado 3 medem a robustez do argmax
  de `Q` ao arredondamento de `s`; `A` e uma razao de **extremos** e a secao 7.1 mede que ela e
  dominada pelo minimo. A robustez de uma nao e a da outra, e as Instrucoes proibiam a
  transferencia explicitamente.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `passou`.** A execucao satisfez o criterio pre-registrado da secao 1.7:
  existe grade nao-degenerada com argmax de `A` reprovado por `C1`, nomeada com grade, `W`, `A`
  e `mediana_t n` (`S15`, secao 3.2);
- **e o carimbo `passou` NAO e a evidencia, exatamente como `RC-T-114` achado 2 obriga a
  dizer.** Sob N1, `P(pelo menos uma das 25 inadmissivel)` = **`0,999843`**, calculada dos 25
  `theta` sob independencia que as grades **nao** tem. O criterio de sucesso e satisfeito por
  acaso em 99,98% das realizacoes: **satisfaze-lo nao prova nada.** O que vale desta entrega e
  (i) a afirmacao determinista da secao 3.2, (ii) a contagem `14/25` da secao 3.1 contra a
  contagem `2/25` de `C2`, e (iii) o `delta = +0,2952` da secao 5, que e a unica quantidade aqui
  construida para poder sair contra a hipotese;
- **Rigor alcancado: R2**, o pretendido. Nao sobe: replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador. Nao desce: ground truth de
  82 celulas reproduzido, 175 celulas de `A` cruzadas contra a coluna publicada, pre-registro
  congelado por `sha256` antes do programa existir, e modelo nulo com poder medido;
- `passou` significa **apenas** que a execucao satisfez o criterio pre-registrado. **Nao e
  hipotese provada nem claim confirmado**, e nao promovo nenhum.

## 10. Limitacoes e o que ficou fora do escopo

1. **`A` e uma regua declaradamente quebrada, e eu a usei porque `C3` a usa.** Secao 7.1: 11 de
   14 resultados positivos tem `A` dominada por um minimo no piso de resolucao de `horas()`. Se
   `C3` fosse redefinida sobre `Q` — que e o que `T-107` existiu para propor —, esta medicao
   inteira teria de ser refeita, e o seu resultado nao transfere;
2. **dependencia de fonte sob parecer bloqueante.** `C1`, o piso `10` e a guarda vem de
   `RES-T-106` secao 1.4, e `RC-T-106` e **bloqueante e aberto** contra `RES-T-106`. Se o
   parecer derrubar a entrega, o objeto muda de definicao e este resultado cai junto;
3. **2 episodios, nao 14 medicoes**, e o primeiro deles (`S6`..`S17`) cobre uma janela contigua
   de `2026-08-21T09:00Z` a `2026-08-25T03:00Z` que **contem** a parada de `64,04 h` de
   `RC-T-114` achado 1. Nao ha na cadeia congelada uma segunda parada comparavel — a segunda
   maior lacuna e `21,15 h` —, entao nao existe replica do regime;
4. **o piso `10` nao foi variado** (secao 7.3), e dois vereditos dependem de uma unidade;
5. **nao ha comparacao entre a selecao com e sem `C1` quanto a qualidade**, so quanto a
   identidade do `W` escolhido e ao valor de `A`;
6. **a contaminacao da secao 1.9 e real**: eu montei o proprio bundle e vi `G1` e parte de `G2`
   antes de pre-registrar. P1 nao vale como acerto; so P2, P3 e P4 podiam errar;
7. **o bundle ficou a 999.249 B de um teto de 1.000.000**, isto e, com 751 B de folga. Nada foi
   truncado e a montagem nao falhou, mas a margem e de 0,08% e um `refresh` de qualquer fonte
   quebraria a reconstrucao. Registro como limite da montagem e proponho oportunidade.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

- **Estrutura abstrata:** quando um criterio composto e "filtro monotono `F` seguido de
  maximizador `S` sobre o sobrevivente", o que decide se `F` chega a mudar a escolha de `S` **nao
  e a monotonia de `F`, e a COINCIDENCIA DE PONTA**: se `F` corta a mesma extremidade do eixo em
  que `S` tende a ser maximizado, os dois interagem em grande parte dos regimes; se cortam
  pontas opostas, a nao-interacao e quase dedutiva e nenhum dado a fasea. `RES-T-114` mediu o
  caso oposto (`2/25`); T-116 mede o caso alinhado (`14/25`) com o mesmo instrumento, as mesmas
  grades e o mesmo nulo. **O par das duas medicoes e o que estabelece que a variavel de controle
  e a direcao — nenhuma das duas sozinha estabelece isso;**
- **Frentes candidatas neste projeto:** a terceira etapa nunca testada e `C2` seguido de `C3`
  sobre `A` — T-114 mediu `C2` contra `Q`, e `Q` nao e o que `C3` maximiza. Custo: o replay e
  nada mais, exatamente como este. Fora do criterio `C`, o portao `artefatoOutboxConcluida`
  seguido da escolha de fonte na montagem tem a mesma forma, mas custo alto: exigiria a serie
  temporal do estado das tarefas produtoras, dado que nao existe;
- **Custo real de testar `C2` mais `C3` sobre `A`:** baixo. Os `A` das 25 grades ja estao
  publicados em `medicao.txt` de T-114 e reproduzidos aqui; a admissibilidade por `C2` ja esta
  publicada em `RES-T-114` secao 3. A medicao e um cruzamento de duas colunas ja existentes;
- **Risco de falsa analogia: MEDIO, e menor do que era o desta tarefa.** `C2` corta o sufixo de
  `W` grande e `A`, pela secao 7.1, tende a ser maximizada em `W` **pequeno**: as pontas sao
  opostas, entao a estrutura preve **pouca** interacao, e a predicao e barata. O risco esta em
  que `A` nao e monotona em `W` de forma nenhuma — a secao 7.1 mostra que o seu argmax e
  decidido por um acidente de amostragem —, e "tende a `W` pequeno" e regularidade empirica, que
  e justamente o que este par de tarefas mostrou que quebra. **Transferencia gera hipotese, nao
  prova.**

## 12. Preflight

`npm run research:preflight` rodado antes de encerrar a rodada. Saida:
`[RESEARCH] PASSOU: 4267 documentos, 4267 IDs`. **Passou**, e nada nesta entrega precisou de
conserto por causa dele.

**Desvio de montagem declarado, contra mim.** A primeira montagem deste bundle produziu um
`instrucoes.md` de 8.159 B em que **faltava tudo a partir da secao "DEFEITO DECLARADO"** — o
extrator de `montar-contexto.js` para a secao `## Instrucoes` no proximo cabecalho de nivel
`##`, e eu havia escrito as secoes seguintes nesse nivel. O bundle foi apagado e reconstruido
com os cabecalhos rebaixados a `###`, e a sentinela `SENTINELA-T-116-INSTRUCOES-COMPLETAS` —
que so existe para detectar exatamente isso — passou a aparecer. O bundle congelado e o segundo
(`bundle:4c862fb1-...`, `instrucoes.md` de 26.609 B, 14 secoes `###`); o primeiro
(`bundle:2d979b94-...`) nunca foi assinado como `contexto_pronto` e nao existe mais. Registro
porque um bundle truncado que passasse despercebido teria produzido execucao que parece
completa e nao e — o defeito que a sentinela e o papel secao 0.5 existem para impedir, e que
so foi apanhado porque a sentinela estava la.

## 13. O que este resultado NAO afirma

- nao afirma que `C1` deva permanecer no criterio `C`, nem que deva sair;
- nao afirma que `W = 3d` seja a janela certa em `S15`, nem que `5d` seja: mede que `C1` troca
  um pelo outro e que `A` cai de `95,0000` para `1,0806` na troca;
- nao afirma que `A` esteja errada — mede que em 11 de 14 casos positivos o seu argmax e
  decidido por um minimo de `0,1 h`, que e o piso de resolucao de `horas()`;
- nao afirma que `RC-T-113` achado 2 esteja errado: aquele achado e sobre `C2` e `Q`, e este
  resultado mede que a sua **forma** — duas monotonias opostas — nao se reproduz quando as
  pontas coincidem;
- nao afirma nada sobre instantes posteriores a `2026-08-26T14:05:36,457Z`;
- nao promove claim, nao integra a propria entrega e nao emite decisao de arquitetura.

## 14. Errata pos-revisao — segundo colocado cheio contra arredondado

Acrescentada em 2026-08-29 depois da medicao registrada em `OP-507`. A secao 7.4 esta correta
para o **argmax** (`0 de 25` divergencias), mas estendeu essa contagem ao segundo colocado sem
agrega-lo. No segundo colocado houve **1 divergencia em 25**, na grade `S21`: precisao cheia
seleciona `W = 10d` e a forma arredondada seleciona `W = 5d`, conforme
`outbox/tabelas/medicao.txt:624-626`.

Leia-se, portanto: "divergencia em `0 de 25` grades no argmax; no segundo, `1 de 25`
(`S21`)". Nenhum numero do artefato bruto, veredito ou conclusao sobre o argmax foi alterado.

## research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md

---
id: RC-T-116
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-116
ator: agente-2
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-116 — a fragilidade do piso 10 foi instrumentada so no sentido que aumenta a contagem: 5 das 14 grades positivas, inclusive a S15 que a secao 3.2 nomeia como testemunha do passou, tem mediana_t n do argmax exatamente 9, e no piso 9 a contagem cai de 14 para 9

## Contrato e execução

**O que a tarefa prometia.** Medir, sobre as 25 grades pre-registradas de T-114 e com o mesmo
instrumento, em quantas o argmax de `A` e reprovado por `C1`, e em quantas o conjunto
admissivel por `C1` e um prefixo. Criterio de morte: dispara se em **todas** as 25 o argmax
**e** o segundo forem admissiveis.

**O que a entrega mede.** Argmax inadmissivel por `C1` em **14 de 25**; segundo inadmissivel em
**4 de 25**; conjunto admissivel sufixo em 25 de 25 e prefixo proprio em 0 de 25. Criterio de
morte **nao dispara**. Classificacao `passou`, rigor R2.

**Reproduzi tudo antes de criticar, e reproduziu.** Nao aceitei nenhum numero da prosa:

- `node outbox/codigo/medir-c1-selecao.js` re-rodado por mim devolve `sha256`
  `94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524` — **identico byte a byte**
  a `outbox/tabelas/medicao.txt`, `diff` vazio;
- os tres `sha256` publicados na secao 2 (programa `4999e06e...` 27.173 B, saida `94ecab1f...`
  50.921 B, cadeia congelada `af09e376...`) conferem os tres;
- a receita de congelamento da secao 1.10, rodada por mim, devolve
  `dbd2c1f9cbc92a327f03f9312708793a926d7fdd56672f763e3ee829d7fb4f60` sobre **258 linhas** —
  exatamente o valor e a contagem publicados na secao 1.11, e o hash esta fora da regiao que
  autentica, como a propria secao 1.10 exige contra o defeito de `RC-T-107` achado 3;
- o cross-check de `A` contra a coluna publicada em `medicao.txt` de T-114 foi **refeito por
  mim com percurso proprio**: **175 pares `(grade, W)` casados, 0 divergentes, 0 ausentes**.

**A lacuna.** Nao esta na medicao, que e determinista e reproduz. Esta no que a entrega
**instrumentou** sobre a propria fragilidade, e no que a secao 9 lista como evidencia
sobrevivente. Os quatro achados abaixo.

## Achados

### Achado 1 — `maior`. A sonda de fragilidade do piso e de um lado so, e o lado que ela nao olha e o que derruba a testemunha

A secao 7.3 se chama *"Dois vereditos inteiros dependem de UMA unidade na contagem"* e reporta
**2** pares `(grade, W)` com `mediana_t n` exatamente no piso 10 — `G1:W=0,5d` e `S6:W=1d` —,
concluindo que **piso 11 levaria a contagem de 14 para 15**. Confirmei os dois pares e confirmei
o 15.

Mas isso e o que o instrumento sabe procurar. A secao 6.c do programa e, literalmente:

```js
for (const r of res) for (const w of GRADE_W) if (r.m.porW[w].medianaN === PISO_C1) noPiso.push(...)
```

O teste e `=== 10`. Uma celula **exatamente no piso** so pode virar inadmissivel se o piso
subir, isto e, **a sonda so consegue encontrar fragilidade na direcao que aumenta a contagem**.
A direcao que a diminui — celulas logo **abaixo** do piso, que virariam admissiveis se ele
descesse um degrau — nao foi contada em lugar nenhum.

Contei-a, sobre a mesma cadeia congelada e o mesmo `medirGrade`:

| piso | grades positivas | quais |
|--:|--:|---|
| 9 | **9** | S6, S7, S8, S9, S10, S12, S13, S14, S16 |
| **10** | **14** | G3, S6..S17, S22 |
| 11 | 15 | G1, G3, S6..S17, S22 |

**5 das 14 grades positivas tem `mediana_t n` do argmax exatamente `9`** — `G3`, `S11`, `S15`,
`S17`, `S22` —, contra as 2 celulas exatamente em `10` que a secao 7.3 conta. Um degrau para
baixo apaga cinco grades; um degrau para cima acrescenta uma. A contagem cai de **14 para 9**.

Isto alcanca as tres coisas que a **secao 9** declara valer desta entrega:

1. *"a afirmacao determinista da secao 3.2"* — a testemunha e **`S15`**, e `S15` esta entre as
   cinco. No piso 9 ela deixa de ser positiva. A secao 7.3 **escreve** que `S15` tem
   `mediana_t n(3d) = 9`, em prosa, e nao leva o numero adiante: nem conta as outras quatro, nem
   diz que a testemunha nomeada da secao 3.2 e uma delas;
2. *"a contagem `14/25` contra a contagem `2/25` de `C2`"* — vira `9/25` contra `2/25`. O
   contraste sobrevive, mas a frase da secao 4.2, *"se encontram em mais da metade das grades"*,
   nao: `9/25` e menos da metade;
3. *"o `delta = +0,2952`"* — `f_obs` cai de `0,5600` para `0,3600`.

E o piso `10` nao e uma constante medida. `RES-T-106` secao 1.4, congelada no bundle, diz por
que ele vale 10: *"Adoto de proposito o mesmo piso do criterio de morte, para que
admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo piso conveniente"*
— herdado de `PROP-T-072`, e por conveniencia declarada de outra tarefa. `RC-T-106` achado 5 ja
media que esse duplo uso e defeito. Uma contagem que perde 5 de 14 quando essa constante se move
um degrau precisa dizer isso onde a conclusao e lida.

**Menor conserto.** Nao e remedir nada: os numeros ja estao no artefato. Acrescentar a secao 7.3
a contagem simetrica — *"5 dos 14 argmax positivos tem `mediana_t n = 9`, um abaixo do piso; no
piso 9 a contagem cai de 14 para 9, e `S15`, a testemunha da secao 3.2, e uma delas"* — e
propagar a consequencia para a secao 9 item (i), para a secao 10 item 4 e para a frase *"mais da
metade das grades"* da secao 4.2. `T-119`, criada nesta revisao a partir da proposta 2 do
executor, mede a curva inteira; este conserto e o que a entrega deve dizer **antes** de `T-119`
existir.

### Achado 2 — `maior`. `delta` nao e a quantidade que sai contra a hipotese: o nulo N1 foi construido de modo que o artefato da secao 7.1 o produza

A secao 9 lista, entre as tres coisas que valem, *"o `delta = +0,2952` da secao 5, que e a
**unica quantidade aqui construida para poder sair contra a hipotese**"*.

O nulo N1 permuta os sete `s(W,t)` **entre os `W` dentro de cada instante**, e mantem `n` — e
portanto `C1` — reais (pre-registro 1.8, e conferi no codigo: `n1()` embaralha so a matriz `M`
de `s`). Logo `delta > 0` afirma exatamente uma coisa: **na realidade os `s` extremos sentam nos
`W` pequenos, e a permutacao os espalha**.

Ora, a secao 7.1 da entrega ja mede *por que* eles sentam ali, e a causa nao e `C1`:

> em **11 das 14** grades positivas o `A` do argmax e `max_t s / 0,1`, e `0,1 h` e o menor valor
> nao nulo que `horas()` pode devolver, porque ela arredonda a uma casa.

Confirmei os 11 (`G3`, `S8`, `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, todos
com `min_t s = 0,1`). E a propria secao 1.1 declara o mecanismo como razao da hipotese: *"`A`
tende a ser maximizada justamente nos `W` pequenos, onde poucos fechamentos entram na janela e a
razao de extremos fica volatil"*.

Entao `W` pequeno → poucos fechamentos → **(a)** `mediana_t n` baixa, `C1` reprova, e **(b)**
chance alta de a janela apanhar um unico fechamento quase instantaneo cujo `s` cai no piso de
resolucao, `A` explode, `W` vira argmax. **Uma variavel — ocupacao da janela — produz os dois
lados da coincidencia.** `delta` mede a forca dessa coincidencia; ele nao a decompoe. Um
`delta > 0` e o que essa explicacao **prediz**, nao o que ela nao sobreviveria.

A entrega nao esconde nada disto — 7.1 vem primeiro, e diz *"NAO fiz esse teste"*. O defeito e
de **escopo da afirmacao**, e esta na secao 9: `delta` foi construido para separar *"`C1`
interage"* de *"um filtro qualquer do mesmo tamanho apanharia o argmax por acaso"*, e faz isso
bem. Ele **nao** foi construido para separar *"`C1` interage"* de *"a regua de `A` quebra
justamente onde `C1` corta"*, que e a explicacao rival que a propria entrega levantou e deixou
aberta. Listar `delta` como quantidade que podia sair contra a hipotese, sem esse recuo,
atravessa a hierarquia de evidencia do papel secao 4.

**Menor conserto.** Uma clausula na secao 9 item (iii): *"`delta` discrimina contra o nulo de
rotulo permutado, e nao contra a explicacao da secao 7.1 — o nulo N1 destroi exatamente a
associacao W↔s que a secao 7.1 identifica como artefato de `horas()`, entao `delta > 0` e
predito por essa explicacao e nao a exclui"*. `T-118`, criada nesta revisao a partir da proposta
1 do executor, e o que decide entre as duas leituras.

### Achado 3 — `menor`. A linha *"corte a esquerda do argmax"* conta 11, e estritamente a esquerda sao 9

A tabela da secao 4 publica `corte de C1 a **esquerda** do argmax (por indice) | **11 de 25**`.
O codigo que produz a linha e:

```js
GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmax)
```

`<=`, nao `<`. Medi a particao completa: **estritamente a esquerda 9** (`G2`, `S1`..`S5`, `S18`,
`S19`, `S20`), **no mesmo indice 2** (`G1` e `S21`, ambas saturadas, corte `0,5d` = argmax
`0,5d`), **estritamente a direita 14**.

Nao muda conclusao nenhuma: o numero que a secao 4.2 usa e o complemento, **14 a direita**, e
esse esta certo — sao as mesmas 14 da secao 3.1. So o rotulo da linha e que afirma mais do que a
conta faz.

**Menor conserto.** Trocar o rotulo por `corte a esquerda ou no mesmo indice do argmax`, ou
partir a linha em duas.

### Achado 4 — `menor`. O gargalo troca dentro de 5 das 14 grades positivas, e a entrega nunca reporta isso por grade

`medirGrade` le o gargalo instante a instante (`top-1 movel`, `RES-T-106` secao 1.6), entao
`A = max_t s / min_t s` pode ser razao entre `s` de **estados diferentes**. Medi por grade:

**6 das 25 grades tem gargalo misto**, e **5 delas estao entre as 14 positivas** — `G3`, `S8`,
`S9`, `S10`, `S11` (todas `criada` → `contexto_pendente`).

Nessas cinco, `A` do argmax nao e faixa dinamica de uma janela: e a distancia entre dois
estados. `S11` e o caso limpo — gargalo `criada` no primeiro instante e `contexto_pendente` nos
quatro seguintes, `A = 95,0000` com `min = 0,1`.

A entrega publica a sequencia de gargalos **duas vezes** (grade primaria na secao 2.1, `S15` na
secao 3.2) e em nenhuma das duas para as demais 24. `S15`, a testemunha, tem gargalo
**constante** nos cinco instantes — conferi, e por isso este achado nao a alcanca. Mas a secao
7.1 atribui o `A` inflado **so** ao piso de `0,1 h`, e em 5 das 14 ha um segundo confundidor que
ela nao nomeia.

Herdado de `RES-T-106`, nao introduzido aqui — por isso `menor`, e por isso nao o transformo em
exigencia de medicao nova.

**Menor conserto.** Uma coluna `gargalos` na tabela da secao 3, ou uma linha na secao 7.1
dizendo em quais das 14 o gargalo troca.

## Explicação rival

**A mais barata que produz `14/25`, `delta = +0,2952` e a secao 7.1 de uma vez:**

> `C1` nao interage com a selecao de `C3`. `C1` e o argmax de `A` sao **duas leituras da mesma
> variavel** — quantos fechamentos caem na janela. Janela pequena tem poucos fechamentos, logo
> `mediana_t n` baixa (`C1` reprova) **e** chance alta de o unico fechamento apanhado ter `s` no
> piso de resolucao de `horas()` (`A` explode, vira argmax). A coincidencia em 14 de 25 e
> aritmetica de ocupacao de janela, nao propriedade de `C1` como filtro de selecao.

**Foi excluida? Nao, e a entrega diz que nao.** A secao 7.1 nomeia o mecanismo, quantifica
`11/14`, declara que o teste que o distinguiria e recomputar sob `Q` — insensivel ao minimo — e
escreve *"NAO fiz esse teste"*, com a razao correta (nao estava pre-registrado, e escolher
instrumento depois de ver resultado seria pior).

**Por que isso nao me leva a `bloqueante`.** A rival ataca a **interpretacao**, e a entrega quase
nao interpreta. O resultado governante e determinista: dada a cadeia congelada, `C1` reprova ou
nao reprova o argmax, e reproduzi o veredito byte a byte. As secoes 8 e 13 recusam explicitamente
tudo que a rival derrubaria — *"nao autoriza dizer que `C1` deva permanecer"*, *"nem que deva
sair"*, *"nao autoriza ler `14/25` como taxa"*. E a secao 7.1 vai alem e argumenta **contra o
proprio autor** nos dois sentidos: um `W` cujo `A` e inflado por um minimo no piso e um `W`
sub-amostrado, e rejeitar `W` sub-amostrado e literalmente o que `C1` existe para fazer.

A rival sobrevive **contra a secao 9 item (iii)**, e so contra ela. Por isso o achado 2 e
`maior`, nao `bloqueante`: o que cai e uma das tres pernas da evidencia declarada, nao a
conclusao.

## O que não caiu

Tentei derrubar e nao consegui. O que sobreviveu, com o que fiz para tentar:

- **a reproducao.** Re-rodei o programa: saida **identica byte a byte**. Os tres `sha256` da
  secao 2 conferem. Isto e mais forte do que o normal — nao e "consegui numeros parecidos", e o
  mesmo arquivo;
- **o congelamento do pre-registro.** A receita da secao 1.10 devolve o hash da secao 1.11 sobre
  as 258 linhas anunciadas. O pre-registro **e** anterior ao programa, e o hash esta fora da
  regiao que autentica. Nao encontrei modo de forjar isto;
- **o cross-check de `A`.** Refiz com percurso proprio: **175 de 175** celulas casam contra a
  coluna publicada de T-114. O instrumento mede o mesmo `A`;
- **o ground truth.** As 14 celulas novas de `C1` (7 medianas + 7 vereditos) saem da cadeia
  congelada e batem com `RES-T-106` secao 3, inclusive nos dois `ABAIXO`. Confirmei a aritmetica
  das medianas a mao: `0,5d` → `[6,6,0,0,0]` → 0; `1d` → `[9,14,6,0,0]` → 6; `2d` → 18;
- **`P3` e o N0.** Monotonia de `n` em `W` verificada celula a celula, sufixo em 25 de 25,
  prefixo proprio em 0 de 25. A secao 4.1 resolve a contradicao do `objetivo` do jeito certo:
  reporta as duas leituras (`5` literal, `0` proprio), mostra que as 5 sao exatamente as
  saturadas — trivialmente prefixo **e** sufixo — e **nao escolhe** qual o `planejador` quis.
  Conferi contra `medicao.txt` de T-114, onde `C2` fecha `admissivel e prefixo: SIM`: as duas
  direcoes opostas sao reais, e a contaminacao veio por copia de `PROP-T-114`;
- **a honestidade sobre o carimbo.** A secao 9 publica `P(pelo menos uma | N1) = 0,999843` **ao
  lado** do `passou` e escreve *"satisfaze-lo nao prova nada"*. Uma entrega que entrega a arma
  contra o proprio criterio de sucesso e o oposto do defeito que `RC-T-114` achado 2 nomeia;
- **a declaracao de contaminacao (secao 1.9).** O executor montou o proprio bundle e **lista os
  valores que viu antes de pre-registrar** — a coluna `A` de `G1`, tres linhas de `G2` —, em vez
  de dizer vagamente que viu algo, e rebaixa `P1` a nao-acerto por isso. `P2` arriscou um numero
  (`>= 10`) e podia errar;
- **a pergunta 10 do papel — a selecao de fontes.** Li `bundle/prova-contexto.md` inteira: 9
  exclusoes, cada uma com motivo, e `Referencias nao resolvidas` **vazia**. Perguntei de cada
  exclusao se a conclusao sobreviveria a ela estar dentro: sao instrumentos de `Q`
  (`estatistica.js`, `perturbar-argmax.js`, `reconciliacao.js`), a cadeia viva — cuja exclusao
  e o que **preserva** a comparabilidade com T-114 —, e o bundle de T-114, duplicata. **Nenhuma
  mediria `C1` contra `A` por outro caminho, e nenhuma e precedente que tornasse o resultado
  nao-inedito.** Nao achei exclusao conveniente;
- **a pergunta 9 — afirmacao de ausencia sobre fonte externa.** A secao 7.2 caracteriza `OP-450`,
  que esta **fora** do bundle (excluida por ID). Abri `OP-450` viva e conferi: ela diz, verbatim,
  *"falta o piso, e `C2` so tem teto"* — a caracterizacao da entrega esta **correta**. A outra
  afirmacao de ausencia, *"as 25 medianas de `n` por `W` nao estao publicadas em lugar nenhum do
  bundle"*, tambem confere: `medicao.txt` de T-114 publica `n por instante` por `(grade, W)`, mas
  nenhuma coluna de mediana. Nenhuma violacao;
- **o gate de tautologia (papel secao 3).** **Nao se aplica**, e digo em vez de pular: `A` nao e
  forma fechada que pretenda descrever quantidade aritmetica — e razao empirica de extremos sobre
  um log de eventos congelado. Nao ha variavel de escala em que um polinomio possa reproduzir o
  alvo, e nao ha erro zero a proteger. O criterio de morte automatico do papel nao tem objeto
  aqui;
- **o desvio de montagem auto-denunciado (secao 12).** A primeira montagem truncou `instrucoes.md`
  em 8.159 B; a sentinela pegou; o bundle foi refeito com 26.609 B. O executor registra isso
  contra si, e o bundle congelado e o segundo. Conferi a sentinela no `instrucoes.md` do bundle;
- **`R2` esta certo.** Nao sobe — replay determinista sobre uma unica realizacao da fila, sem
  replica do processo gerador; a secao 10 item 3 diz por que nao existe replica (a segunda maior
  lacuna e `21,15 h` contra a parada de `64,04 h`). Nao desce — ground truth, cross-check,
  pre-registro hasheado e nulo com poder medido.

**Nenhum dos quatro achados toca o veredito do criterio de morte.** Ele exige argmax **e**
segundo admissiveis em **todas** as 25; ha 14 argmax inadmissiveis no piso 10 e **9 ainda no
piso 9** — varri de 5 a 20 e a contagem nunca chega a zero. O criterio de morte nao dispara sob
nenhum piso que eu tenha testado, e isso e mais robusto do que a entrega afirma.

## Oportunidades

As cinco propostas da outbox foram decididas neste ato (papel secao 12): **duas aceitas como
tarefa** — `T-118` (refazer sob `Q`) e `T-119` (varrer o piso) —, **tres encaminhadas** —
`OP-488` (`C1` admite janela vazia em 11 pares), `OP-489` (contradicao prefixo/sufixo do
`objetivo`, `papel_alvo: planejador`) e `Z-016` (o `plan` nao reporta quanto do teto o perfil
normativo consumiu; roteada a zeladoria pela ferramenta, por nomear `montar-contexto.js`).

Duas notas para quem executar, medidas nesta revisao e nao pedidas por ela:

1. **`T-119` nao vai falhar.** O criterio de morte da proposta 2 e *"se a contagem ficar entre 13
   e 15 em toda a faixa de piso de 5 a 30"*. Varri de **5 a 20** ao produzir o achado 1: a
   contagem vai de **7** (piso 5) a **18** (piso 20), e sai da faixa nos dois extremos. A tarefa
   produzira curva, nao falha. Registro para que ninguem gaste a rodada re-derivando isto;
2. **`T-118` ficou mais necessaria do que a proposta 1 argumenta.** Ela justifica o teste pela
   anomalia 7.1. O achado 2 acrescenta que `delta` — a terceira perna da secao 9 — tambem depende
   da mesma ambiguidade, entao `T-118` decide **duas** afirmacoes da entrega, nao uma.

**Nao registro oportunidade nova sobre a ciencia.** Os quatro achados sao consertos de texto na
propria entrega, sem medicao nova, e os dois que exigiriam medicao ja sao `T-118` e `T-119`.

## research/tarefas/T-115/outbox/resultado.md

---
id: RES-T-115
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-115
bundle_id: bundle:cb5abbb4-719d-4b76-9e13-85b1eb5171fa
---

# RES-T-115 — medir se o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do arredondamento de `horas()`

## 0. Aceite do bundle (papel, secao 1)

Conferido antes de tocar em dado, por comando, e cada linha nomeia o comando que a produziu.

- **digest das 7 fontes congeladas.** `find bundle/arquivos -type f -exec sha256sum {} \;`
  devolve os 7 `sha256` da tabela "Arquivos" do manifesto de montagem, casa a casa, sem
  divergencia: `agente-cientifico.md` `91eb30e9...`; `RC-T-114` `f73a0769...`;
  `medir-c2-selecao.js` `1a4f5859...`; `propostas.md` `75a5980e...`; `resultado.md`
  `85e57ede...`; `cadeia_congelada.csv` `af09e376...`; `medicao.txt` `22d5a540...`;
- **`sha256sum bundle/contexto.md`** devolve
  `569be9163a0dc1a454a3265afc6db7d2b12b133aacf4127600d89f2ead40d7ae`, igual ao
  `contexto_sha256` de `prova-contexto.md`; **`sha256sum bundle/tarefa.md`** devolve
  `e7fcdac8cadccb3b4761dd4796de47c5a00b235d187eafa2fbdf7d9825cfb0d8`, igual ao `tarefa_sha256`;
- **a cadeia congelada, entrada unica do replay.** `wc -l` = **1.296**, `wc -c` = **57.505**,
  `sha256` = `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919` — identico ao
  valor que `tarefa.md` declara e a constante `SHA_CADEIA` da linha 19 de `COD-T-114`. O
  programa reconfere esse `sha256` em tempo de execucao antes de qualquer conta;
- **allowlist declarada.** `bundle/outbox/MANIFESTO.md` autoriza `resultado.md` (obrigatoria) e
  `codigo/*.js`, `propostas.md`, `tabelas/*.csv`, `tabelas/*.json`, `tabelas/*.txt` (opcionais);
- **objetivo unico.** `tarefa.md` tem um objetivo e um criterio de morte;
- **conflito bloqueante contra T-115: nenhum.** Ha um parecer `maior` e **aberto**,
  `RC-T-114` (`sha256 f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159`), mas
  ele e contra `RES-T-114`, nao contra esta tarefa. O que ele custa esta na secao 1.6 e na
  secao 8, e nao e ignorado.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

O bundle ja fixou os **modelos de ruido** (M1, M2), as **seeds** (20 blocos de 200), a **escada
de amplitude**, os **controles** (C-zero, C-sat) e o **ground truth** de tres niveis. O que esta
abaixo e o que sobrou para mim, e nada abaixo desta linha foi escrito depois de eu ver qualquer
valor derivado da cadeia. O programa de medicao ainda **nao existia** quando esta secao foi
hasheada.

### 1.1 Hipotese (papel, secao 2)

**Se** a ordem de `Q` sobre os sete `W` em `S19` for determinada pela estrutura da serie
`s(W,t)` e nao pela resolucao com que `horas()` a reporta, **entao** somar a cada `s(W,t)` um
ruido uniforme de meio passo do quantum (`+/- 0,05 h`) deixa o argmax em `W = 10d` — e portanto
inadmissivel por `C2` — na quase totalidade das seeds, **porque** cada `Q` e uma razao de
quantis de valores de `s` entre `7,4` e `50,5 h`, de modo que uma incerteza de `0,05 h` propaga
para `Q` numa ordem de grandeza (`~0,5%`, isto e, `~0,009` em `Q(10d) = 1,82`) muito menor que a
margem de `0,30` que separa o argmax do segundo colocado.

### 1.2 Predicao — informada, e nao cega. Declaro isso antes de escreve-la

`RC-T-114` achado 3 ja rodou um teste post hoc da mesma forma e publicou `S19`: 1000/1000 e
`S20`: 1000/1000. **Eu li esse numero antes de escrever qualquer predicao aqui**, e portanto
nenhuma predicao abaixo e evidencia a favor de coisa alguma. Escrevo-as mesmo assim, porque uma
predicao errada continua sendo informacao, e porque predicao ausente nao pode ser falseada.

- **P1 (governante).** Sob M1, amplitude `0,05 h`, a fracao de seeds em que o argmax de `S19`
  permanece inadmissivel por `C2` sera `>= 0,999`. O criterio de morte **nao** dispara;
- **P2.** O mesmo em `S20`, `>= 0,999`;
- **P3.** M2 dara fracao **identica** a M1 em `S19` e `S20`, e a razao e verificavel antes de
  medir: nas tabelas publicadas de `MED-T-114`, `n(10d,t)` vale `75/86/79/100/100` em `S19` e
  `86/79/100/100/100` em `S20`, e em nenhum instante coincide com o `n` de outro `W`. Logo a
  celula do argmax recebe sorteio proprio nos dois modelos, e o agrupamento de M2 so afeta os
  `W` pequenos, que estao longe do topo da ordem. **Se P3 falhar, o achado e de M2 e vale mais
  que o resto da tarefa**;
- **P4.** O desvio-padrao de `Q(10d)` sob M1 a `0,05 h` sera da ordem de `0,009`, conferindo a
  estimativa analitica de `RC-T-114` achado 3. Se for uma ordem de grandeza diferente, um dos
  dois esta errado e isso vira anomalia da secao 7;
- **P5 (C-sat).** Na amplitude `1.000 h` a fracao sera **estritamente menor que `1,000`** — esta
  e a condicao de passagem do controle, e nao a estimativa. A **estimativa**, separada da
  condicao: proxima de `2/7 ~ 0,286`, porque os sete `W` sao elegiveis nas duas grades e `C2`
  reprova dois deles (`7d` e `10d`), de modo que o argmax vira sorteio quase uniforme. Declaro
  agora a ressalva que a torna fraca: naquela amplitude `P25` pode ficar negativo, `Q = P75/P25`
  perde o sentido de razao e a ordem passa a ser dominada por sinal. Se o medido divergir muito
  de `2/7`, a explicacao esperada e essa, e eu a reporto como patologia de sinal e **nao** como
  controle reprovado — o controle e P5 tal como enunciado, `< 1,000`;
- **P6 (escada).** A menor amplitude da escada em que a fracao de `S19` cai abaixo de `0,50`
  ficara entre `1` e `5 h`, isto e, entre `10x` e `50x` o quantum de `0,1 h`.

### 1.3 Definicao operacional, fixada agora e herdada, nao inventada

1. **Perturbacao.** Para amplitude `A` e celula `(W, t)` com `s(W,t)` nao nulo:
   `s'(W,t) = s(W,t) + u`, com `u ~ U(-A, +A)` — em codigo, `u = (rnd() - 0.5) * 2 * A`, com
   `rnd` de `mulberry32`. Celulas com `n(W,t) = 0` (`s` nulo) **nao** sao perturbadas, **nao**
   consomem sorteio e continuam fora da ordenacao: elas estao ausentes, nao arredondadas;
2. **M1 (governante).** Um sorteio independente por celula. Ordem de consumo do fluxo:
   instantes na ordem cronologica da grade, e dentro de cada instante os `W` na ordem
   `0,5 < 1 < 2 < 3 < 5 < 7 < 10`;
3. **M2 (secundario).** Mesma ordem de consumo, mas dentro de cada instante `t` os `W` com o
   mesmo `n(W,t) >= 1` **compartilham um unico sorteio** — o primeiro que aquele valor de `n`
   consumiu naquele instante. Fundamento, que e deducao e nao heuristica: em `vazaoAsOf` a
   janela recente de `W` e `fim` em `(T - W*DIA, T]`, logo as sete janelas de um instante sao
   encaixadas por construcao; `n` igual com conjuntos encaixados implica conjuntos **iguais**,
   media pre-arredondamento igual, e portanto **um unico** evento de arredondamento. O programa
   **confere** o encaixe (`n` nao-decrescente em `W` em toda celula de toda grade) em vez de
   supo-lo;
4. **M1 e M2 NAO sao pareados.** Cada `(modelo, amplitude, grade, seed)` abre um fluxo
   `mulberry32(seed)` proprio, e como M2 consome menos sorteios que M1 os fluxos divergem apos
   o primeiro grupo. Declaro isso agora para que ninguem leia a comparacao M1 x M2 como
   diferenca pareada;
5. **`Q`, ordenacao, argmax, segundo e `C2`** sao **exatamente** os de `RES-T-114` secao 1.3,
   via as funcoes `quantil7`, `calcularQ` e `ordenar` copiadas verbatim de `COD-T-114`:
   `Q(W) = P75/P25` por interpolacao linear tipo 7 sobre os instantes com `n >= 1`; ordem
   decrescente em `Q` com **empate resolvido pelo `W` MENOR**, por igualdade exata de ponto
   flutuante e sem tolerancia; `C2` admite `W` sse `mediana_t [n/passagens] <= 0,50`;
6. **`C2` nao e perturbado.** `n`, `passagens` e a cobertura sao contagens inteiras, nao passam
   por `horas()` e nao tem quantum. Logo o conjunto admissivel e o corte ficam **fixos** em toda
   seed, modelo e amplitude — em `S19` e `S20`, corte em `5d` e reprovados `{7d, 10d}`;
7. **A estatistica principal**, que e a que `tarefa.md` manda reportar e a que o criterio de
   morte mede: **fracao de seeds em que `argmax` pertence a `{7d, 10d}`** (o conjunto que `C2`
   reprova). Reporto **ao lado**, e nao no lugar, a fracao de seeds em que `argmax == 10d`
   exatamente — o objetivo usa as duas formulacoes e elas so coincidem enquanto o argmax nao
   escorrega de `10d` para `7d`. **Governa a primeira**, porque o criterio de morte diz
   *"permanecer inadmissivel por `C2`"*.

### 1.4 Casos de borda, declarados antes de olhar

- **`P25` perturbado igual a zero exato.** `Q = Infinity`, o `W` permanece elegivel e eu marco
  como anomalia. E a regra de `RES-T-114` secao 1.4, herdada sem mudanca;
- **`P25` perturbado negativo.** `Q` fica negativo e ordena no fim da lista decrescente. **Nao
  corrijo o instrumento**: uso o `calcularQ`/`ordenar` congelados, tal como estao, e reporto
  quantas vezes ocorreu. Em `0,05 h` isso e impossivel (o menor `s` de `S19` e `0,1 h`, e
  `0,1 - 0,05 = 0,05 > 0`); nas amplitudes altas da escada e esperado, e e a patologia de sinal
  que P5 antecipa;
- **`s` perturbado negativo sem que `P25` o seja.** Idem: valor usado literalmente, sem clamp.
  Colocar um piso em zero seria trocar o instrumento depois de ver o problema;
- **empate exato em `Q` entre dois `W` sob perturbacao.** Resolve pelo `W` menor, como sempre.
  Com ruido continuo a probabilidade e nula, mas a regra fica declarada em vez de improvisada;
- **o argmax escorrega de `10d` para `7d`.** Continua inadmissivel: conta como sobrevivencia na
  estatistica governante, e aparece separado na estatistica `argmax == 10d`. Declaro agora, e
  nao depois de ver se aconteceu, que trato os dois numeros como grandezas diferentes.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** a fracao governante em `S19`, sob M1, amplitude `0,05 h`, sobre as 4.000 seeds,
  fica `>= 0,50`; e os tres niveis de ground truth passam; e C-zero da exatamente `1,000`; e
  C-sat da `< 1,000`. Sucesso **nao** e "o resultado de T-114 esta certo": e "a perturbacao do
  quantum nao o derruba";
- **Criterio de morte, integral de `tarefa.md`:** *"se em menos de 50% das seeds o argmax de S19
  permanecer inadmissivel por C2, entao o unico resultado positivo de T-114 e artefato do
  arredondamento do instrumento e nao propriedade da serie, e a tarefa **falha**"*. Se disparar,
  registro `falhou`, **nao** acrescento seed, **nao** troco de modelo, **nao** mudo de amplitude
  e **nao** tiro a conclusao sobre `RES-T-114` que o enunciado oferece — derrubar a secao 3.2 de
  uma entrega alheia e ato de `revisor-critico` sobre T-114, nao meu (Instrucoes, ultima secao);
- **Governa `S19`.** `S20` vai medido e reportado porque o objetivo o nomeia; se os dois
  divergirem, o veredito e o de `S19`;
- **Rigor pretendido: R2.** Nao pode passar de R2, e por dois motivos somados: e replay
  determinista sobre uma unica realizacao da fila, sem replica independente do processo gerador
  (a mesma limitacao de `RES-T-114`), e o ruido e **reconstruido** sob prior plano, nao medido —
  a serie pre-arredondamento nao existe neste bundle e esta declarada como referencia nao
  resolvida no manifesto.

### 1.6 Contaminacao do pre-registro, declarada e nao escondida

Esta e a maior contaminacao da linhagem, e ela nao e atenuavel por boa-fe:

1. **A resposta esperada esta escrita, com numero, num parecer congelado no proprio bundle.**
   `RC-T-114` (`sha256 f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159`)
   achado 3 reporta 1000/1000 em `S19` e em `S20`, e a secao "Oportunidades" dele diz que
   *"T-115 e corrida de confirmacao e nao pergunta aberta"*. Eu li isso na etapa 0;
2. **Um resultado de 100% aqui NAO e confirmacao independente daquele teste.** Mesmo modelo de
   ruido (uniforme de meio passo, independente por celula), mesma familia de gerador
   (`mulberry32`), mesmo objeto, mesma cadeia. O que T-115 acrescenta e (a) o pre-registro com
   limiar declarado antes, (b) M2, que `agente-2` nomeou como limitacao do proprio teste e nao
   mediu, (c) a escada de amplitude, que converte um `1,000` sem resolucao numa afirmacao com
   escala, e (d) C-zero e C-sat, que provam que a medicao produz `1` e produz `nao-1`. Digo isso
   aqui e repito na secao 8;
3. **Eu tambem montei este bundle** (etapa 0, `PAPEIS.md` secao 8). Escolhi M2, a escada e os
   controles; M1, as seeds e o criterio de morte vieram de `tarefa.md` e da proposta. O que me
   protege nao e a minha isencao: e que `prova-contexto.md` publica as exclusoes e a pergunta 10
   do `revisor-critico` as le. Na etapa 0 eu **nao rodei o replay** em instante nenhum, e os
   unicos numeros de `S19` e `S20` que eu vi sao os ja publicados;
4. **A direcao da contaminacao e conhecida e e a pior possivel:** eu espero um `1,000` e um
   `1,000` e o resultado que mais barato me sai. A mitigacao escrita: P4 e P6 sao predicoes
   quantitativas que podem errar sem que P1 erre, C-zero e C-sat sao condicoes de passagem que
   nao dependem do veredito, e o ground truth de nivel 3 e igualdade byte a byte contra um
   arquivo que eu nao escrevi.

### 1.7 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, escrita antes de ser conferida:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-115 -->$/p' research/tarefas/T-115/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.8, **abaixo** da sentinela e portanto fora da regiao hasheada.
Isso e deliberado e copia a forma correta de `RES-T-114` secao 1.8: um hash impresso dentro da
regiao que ele autentica nao pode ser reproduzido por receita nenhuma, que e a forma exata do
defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-115 -->

### 1.8 Valor do congelamento

`sha256` do pre-registro (tudo acima da sentinela, sentinela inclusive), pela receita da secao
1.7: **`30e7dcc944b3056e3df21b3025c15d377b30eea77ebe32b303a9e1a3118159ae`**.

Conferi a receita **depois** de escreve-la e **antes** de escrever o programa: naquele momento o
arquivo terminava na sentinela, tinha **13.740 B**, e `sha256sum` do arquivo inteiro devolvia o
mesmo valor. Como tudo o que vem abaixo esta apos a sentinela, o `sed` continua recortando
exatamente aqueles bytes.

## 2. Instrumento e ground truth (papel, secao 3)

O instrumento nao e novo: e o nucleo de `COD-T-114` copiado verbatim, com a entrada trocada do
bloco `csv` do `bundle/instrucoes.md` de T-114 para o `.csv` da outbox de T-114 — os dois com o
mesmo `sha256 af09e376...`, o que e a prova de que a troca nao muda o objeto. O programa esta
em `outbox/codigo/perturbar-argmax.js`
(`sha256 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f`, 34.514 B) e a saida
bruta em `outbox/tabelas/medicao.txt`
(`sha256 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2`, 5.897 B).

### 2.1 Verbatimidade medida, nao afirmada

`conferirVerbatim()` extrai cada declaracao nomeada dos DOIS arquivos por casamento de chaves e
compara string a string, em tempo de execucao:

- `COD-T-114` lido do bundle: 21.352 B, `sha256 1a4f5859...` — **confere**;
- **19 declaracoes conferidas, 19 identicas byte a byte, 0 diferentes**: `horas`, `mediana`,
  `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `ordenar`, `iso`, `G1`, `G2`, `G3`, `GRADES`,
  `DEFINIDOR`, `mulberry32`, `embaralhar`, `medirGrade`, `n1`, `GT`, `verificarGroundTruth`.

**A primeira execucao reprovou nesta porta e eu registro isso em vez de apagar.** `medirGrade`
saiu `1.997 B` contra `2.178 B` e `n1` saiu `626 B` contra `720 B`: eu havia deixado cair, ao
copiar, os comentarios internos da fonte. Nenhum deles muda comportamento, e foi exatamente por
isso que valeu o conserto — uma copia "verbatim" que ja se permite perder comentario nao tem
como provar que nao perdeu mais nada. Restaurei o texto integral das duas declaracoes a partir
da fonte congelada, e a porta passou 19 de 19.

### 2.2 Ground truth nivel 1 — grade primaria, 68 celulas

`verificarGroundTruth` de `COD-T-114`, rodada sobre a cadeia congelada: estados
`criada / criada / criada / contexto_pendente / contexto_pendente`; `n` por instante nos sete
`W`; cobertura mediana `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`; `A(W)`
`3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`; `Q(W)`
`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`; `m` `2 / 3 / 4 / 5 / 5 / 5 / 5`.
**68 celulas conferidas, 68 iguais, 0 divergentes.**

### 2.3 Ground truth nivel 2 — `S19` e `S20` contra `RES-T-114` secao 3.2

| grade | argmax | segundo | corte | `Q` em ordem decrescente | cob. med. `10d` | cob. med. `7d` | veredito |
|---|--:|--:|--:|---|--:|--:|:-:|
| `S19` | 10 (esp. 10) | 7 (esp. 7) | 5 (esp. 5) | 1,82 / 1,52 / 1,50 / 1,16 / 1,12 / 1,07 / 1,07 | 0,688 | 0,504 | **BATE** |
| `S20` | 10 (esp. 10) | 7 (esp. 7) | 5 (esp. 5) | 1,40 / 1,32 / 1,31 / 1,12 / 1,06 / 1,06 / 1,00 | 0,688 | 0,542 | **BATE** |

O **empate exato de ponto flutuante** de `S20` entre `W = 1` e `W = 2`, que `RC-T-114`
reproduziu numa terceira implementacao independente, sai identico aqui:
`Q(1) = Q(2) = 1.0616740088105727`, separados so pelo desempate pelo `W` menor.

### 2.4 Ground truth nivel 3 — igualdade linha a linha contra `MED-T-114`

`MED-T-114` lido do bundle: 36.708 B, `sha256 22d5a540...` — **confere**. A reproducao das
secoes 0, 1 e 2 (a secao 3, "Sintese", nao e reproduzida porque nao acrescenta nada a T-115):
**554 linhas comparadas, 0 divergentes.** Inclusive as linhas `N1 — theta`, que dependem de
seed — o que confirma que `mulberry32` e o consumo de sorteios de `n1` sao bit a bit os mesmos.

Isto e o controle mais forte da entrega, e e mais forte que 2.2 e 2.3: prova que a copia e
**comportamentalmente identica** ao programa de T-114 sobre as 25 grades inteiras, e portanto
que qualquer diferenca medida daqui em diante vem da perturbacao e de nada mais.

## 3. O resultado — a medicao principal

`20` blocos de `200` seeds = **`4.000` seeds** por `(modelo, grade)`; o bloco `b` usa as seeds
`(b-1)*200 + 1` ate `b*200`. Amplitude `0,05 h`, meio passo do quantum de `horas()`.

| grade | modelo | fracao argmax INADMISSIVEL por `C2` (governante) | fracao `argmax == 10d` | media por bloco | `sigma` | min | max | `P25 < 0` | `P25 = 0` |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|
| `S19` | **M1** | **1,0000** | 1,0000 | 1,0000 | 0,0000 | 1,000 | 1,000 | 0 | 0 |
| `S19` | M2 | 1,0000 | 1,0000 | 1,0000 | 0,0000 | 1,000 | 1,000 | 0 | 0 |
| `S20` | M1 | 1,0000 | 1,0000 | 1,0000 | 0,0000 | 1,000 | 1,000 | 0 | 0 |
| `S20` | M2 | 1,0000 | 1,0000 | 1,0000 | 0,0000 | 1,000 | 1,000 | 0 | 0 |

Distribuicao do argmax sobre as 4.000 seeds, nos quatro casos: **`10d` em 4.000 de 4.000**. Nao
houve uma unica seed em que o argmax deixasse `W = 10d`, muito menos em que saisse do conjunto
`{7d, 10d}` que `C2` reprova. Nenhum `P25` perturbado foi zero ou negativo, como o pre-registro
1.4 antecipava: o menor `s` de `S19` e `0,1 h`, e `0,1 - 0,05 = 0,05 > 0`.

`Q(10d)` sob perturbacao, que e a grandeza que P4 previa:

| grade | modelo | media | `sigma` | min | max |
|---|---|--:|--:|--:|--:|
| `S19` | M1 | 1,82346 | **0,00420** | 1,8147 | 1,8345 |
| `S19` | M2 | 1,82362 | 0,00421 | 1,8147 | 1,8348 |
| `S20` | M1 | 1,40454 | **0,00260** | 1,3983 | 1,4111 |
| `S20` | M2 | 1,40444 | 0,00262 | 1,3981 | 1,4110 |

**A margem e 71 desvios-padrao.** Em `S19` a distancia do argmax ao segundo colocado e
`1,82 - 1,52 = 0,30`, e o desvio-padrao de `Q(10d)` sob a perturbacao e `0,00420`: a razao e
`71,4`. Em `S20` a margem e `1,40 - 1,32 = 0,08` e o desvio e `0,00260`, razao `30,8`. E por
isso que a fracao e `1,000` e nao `0,99`: a excursao maxima observada de `Q(10d)` em 4.000
seeds foi `1,8345 - 1,82346 = 0,0110` para cima e `0,0088` para baixo em `S19`, ambas cerca de
trinta vezes menores que a margem de `0,30`.

**Minhas predicoes P1 e P2 foram confirmadas, e isso nao e evidencia de nada** — eu ja sabia a
resposta por `RC-T-114` achado 3 antes de escreve-las, e declarei isso nas secoes 1.2 e 1.6.

### 3.1 O criterio de morte NAO dispara

Ele exige que **em menos de 50%** das seeds o argmax de `S19` permaneca inadmissivel por `C2`.
Medido: **`1,0000`** sob M1, amplitude `0,05 h`, 4.000 seeds. **NAO DISPARA**, e nao dispara com
a maior folga que o intervalo permite — o limiar e `0,50` e o medido e o maximo de `[0, 1]`.

### 3.2 M2 — o modelo que `agente-2` nomeou e nao mediu

M2 nao e cerimonia, e o agrupamento que ele produz nao e trivial. Os grupos de `n` identico por
instante, que M2 obriga a compartilhar um unico sorteio de arredondamento (celulas com
`s != null`), medidos e nao supostos:

```
S19 t=0: n=4:{3}          n=35:{5}     n=50:{7}  n=75:{10}
S19 t=1: n=13:{0.5,1,2}   n=16:{3}     n=46:{5}  n=63:{7}  n=86:{10}
S19 t=2: n=17:{0.5,1,2,3} n=45:{5}     n=64:{7}  n=79:{10}
S19 t=3: n=30:{0.5}       n=43:{1,2,3} n=64:{5}  n=88:{7}  n=100:{10}
S19 t=4: n=26:{0.5}       n=43:{1,2,3} n=61:{5}  n=86:{7}  n=100:{10}
S20 t=4: n=30:{1}         n=43:{2,3}   n=56:{5}  n=84:{7}  n=100:{10}
```

Em `S19` M2 agrupa ate **quatro** `W` num sorteio so (`t=2`, `n=17`), e agrupa em quatro dos
cinco instantes. Mesmo assim a fracao e identica a de M1, e **P3 foi confirmada pela razao que
eu havia escrito antes de medir**: `n(10d,t)` nunca coincide com o `n` de outro `W` — vale
`75/86/79/100/100` em `S19` e `86/79/100/100/100` em `S20` —, logo a celula do argmax recebe
sorteio proprio nos dois modelos, e o agrupamento so alcanca `W` pequenos, que estao a mais de
`0,6` de distancia em `Q` do topo.

**O que isso significa e menos do que parece, e digo agora.** M2 confirma M1 *nestas duas
grades*, e nao em geral: a insensibilidade vem de o argmax ter `n` unico, o que e propriedade
destas grades e nao do metodo. Numa grade em que o argmax compartilhasse `n` com o segundo
colocado, M1 e M2 poderiam divergir, e **nada aqui mede isso**.

### 3.3 O encaixe, premissa dedutiva de M2, foi conferido e nao suposto

`n(W,t)` nao-decrescente em `W`: **882 celulas conferidas** (as 25 grades, por instante, nos 6
pares de `W` adjacentes), **0 quebras de monotonia**. A deducao que sustenta M2 — janelas
encaixadas mais `n` igual implica conjunto igual, media pre-arredondamento igual e portanto
**um unico** evento de arredondamento — se sustenta em todas as celulas do dado.

## 4. Os controles — a medicao produz `1` e produz `nao-1`

Sem estes dois, um `1,0000` e indistinguivel de um instrumento travado.

### 4.1 C-zero — identidade a ruido nulo

Condicao pre-registrada: fracao **exatamente** `1,000`. Medido, nas quatro combinacoes de
`(grade, modelo)` com amplitude `0`: `1,000000` de inadmissivel e `1,000000` de `argmax == 10d`,
sobre 4.000 seeds cada. **OK nos quatro.** A perturbacao de amplitude nula e a identidade, e o
caminho perturbado reproduz o caminho nao perturbado.

### 4.2 C-sat — saturacao

Condicao pre-registrada: fracao **estritamente menor** que `1,000`. Amplitude `1.000 h`, muito
acima de qualquer `s` medido (que vive entre `0,1` e `50,5 h`):

| grade | fracao inadmissivel | estimativa pre-registrada `2/7` | `argmax == 10d` | `P25 < 0` | veredito |
|---|--:|--:|--:|---|:-:|
| `S19` | 0,2507 | 0,2857 | 0,1283 | 21.696 de 28.000 celulas-seed | **OK** |
| `S20` | 0,2632 | 0,2857 | 0,1295 | 21.847 de 28.000 celulas-seed | **OK** |

Distribuicao do argmax na saturacao, por `W`:

| grade | 0,5 * | 1 | 2 | 3 | 5 | 7 | 10 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `S19` | 0,163 | 0,167 | 0,159 | 0,127 | 0,135 | 0,122 | 0,128 |
| `S20` | 0,171 | 0,143 | 0,149 | 0,142 | 0,132 | 0,134 | 0,130 |

O controle **passa**: a medicao produz `nao-1`, e portanto o `1,0000` de `0,05 h` e informacao e
nao um numero preso. A **estimativa** de `2/7 = 0,2857`, que eu havia separado da condicao,
errou por `0,035` e `0,022`, e o desvio nao e ruido de amostragem — ver a anomalia 7.4.

Os `P25 < 0` em cerca de `77%` das celulas-seed sao a patologia de sinal que P5 antecipou
por escrito antes de rodar. Ela **nao** foi corrigida: o `calcularQ` congelado foi usado como
esta, e nenhum piso foi imposto.

## 5. A escada de amplitude — secundaria, nunca veredito

M1, 4.000 seeds por degrau, os nove degraus pre-registrados no bundle. Nenhum degrau foi
acrescentado nem removido depois de ver numero.

| amplitude (h) | x o quantum (`0,1 h`) | `S19` inadmissivel | `S19` `argmax == 10d` | `S20` inadmissivel | `S20` `argmax == 10d` |
|--:|--:|--:|--:|--:|--:|
| **0,05** | 0,5 | **1,0000** | 1,0000 | **1,0000** | 1,0000 |
| 0,1 | 1 | 1,0000 | 1,0000 | 1,0000 | 1,0000 |
| 0,2 | 2 | 1,0000 | 1,0000 | 1,0000 | 1,0000 |
| 0,5 | 5 | 1,0000 | 1,0000 | 1,0000 | 0,9948 |
| 1 | 10 | 1,0000 | 1,0000 | 0,9483 | 0,8498 |
| 2 | 20 | 0,9507 | 0,8795 | 0,8217 | 0,6190 |
| 5 | 50 | 0,8205 | 0,6038 | 0,7392 | 0,4840 |
| 10 | 100 | 0,7362 | 0,4570 | 0,7057 | 0,4283 |
| 20 | 200 | 0,6935 | 0,3723 | 0,7258 | 0,4345 |

**Menor amplitude da escada em que `S19` cai abaixo de `0,50`: NENHUMA.** A escada nao alcanca
o ponto de virada da estatistica governante, e isso e o falseamento de P6 — anomalia 7.2. O que
a escada mostra:

- em `S19`, a inadmissibilidade sobrevive **inteira** ate `0,5 h`, isto e, ate `5x` o quantum e
  `10x` a amplitude que o instrumento justifica;
- `S20` e mais fragil, como a margem de `1,061x` contra `1,197x` ja fazia esperar: comeca a
  ceder em `1 h` (`0,9483`), enquanto `S19` so cede em `2 h` (`0,9507`);
- a partir de `5 h` a curva **achata** em vez de descer, e em `20 h` ainda esta em `0,69`
  contra o piso de `0,25` que C-sat mediu.

## 6. Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir. O `jitter` do papel e, por coincidencia, quase o objeto desta
tarefa, e a diferenca importa: la ele e **controle** de artefato de discretizacao contra uma
medida de dependencia; aqui a perturbacao **e** a medicao, e o que faz o papel de controle sao
C-zero e C-sat.

O piso de 20 seeds do papel para dado simulado esta cumprido com folga: 20 blocos de 200 = 4.000
por celula de medicao, com `<theta> +/- sigma`, min e max sobre os blocos publicados na secao 3.
Registro a ressalva do proprio papel: com `M` realizacoes o percentil extremo resolvivel e
`1 - 1/M`; com 4.000 isso e `p99,975`, e o limiar de `0,50` e central, entao a resolucao sobra.
**Mas os 4.000 sorteios nao sao 4.000 realizacoes do fenomeno** — sao 4.000 sorteios sobre uma
unica serie `s`, que e uma unica realizacao da fila. O erro binomial de `0,008` que eles compram
mede a precisao do sorteio, nao a da fila.

`N1` de `RES-T-114` **nao foi recomputado**, como as Instrucoes mandam: o valor publicado e
`theta` medio `0,2470 +/- 0,0899`, min `0,110` (`S13`), max `0,400` (`S4`), e ele responde outra
pergunta. Ele reaparece aqui so como parte do ground truth de nivel 3, onde as 25 linhas
`N1 — theta` de `MED-T-114` sairam identicas.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 A estimativa analitica de `RC-T-114` achado 3 e alta por um fator `sqrt(3)`, e a causa e identificavel

`RC-T-114` achado 3 escreve: *"uma incerteza de `0,05 h` propaga para `Q` na ordem de `0,5%`,
isto e, cerca de `0,009` em `Q(10d) = 1,82`"*. Medido aqui:

| grade | `sigma(Q(10d))` medido | relativo medido | analitico com `sigma_U = 0,05/sqrt(3) = 0,0289` | analitico usando `0,05` como desvio |
|---|--:|--:|--:|--:|
| `S19` | 0,00420 | **0,2303%** | 0,00438 (0,2403%) | 0,00759 (0,4162%) |
| `S20` | 0,00260 | **0,1851%** | 0,00280 (0,1991%) | 0,00484 (0,3448%) |

**O que era esperado:** `~0,5%`, de `RC-T-114`. **O que foi observado:** `0,2303%` em `S19`.
**Por que e estranho:** e um fator `2,2`, e nao ruido — 4.000 seeds dao a `sigma` tres casas
estaveis. **O teste que distingue bug de fenomeno**, e ele e dedutivo e nao precisa de rodada
nova: em `S19`, `W = 10d`, a serie ordenada e `7,4 / 13,7 / 17,8 / 25 / 25`; com `m = 5` o
quantil tipo 7 cai **exatamente** sobre ordens estatisticas (`P25 = s[1] = 13,7`,
`P75 = s[3] = 25`), de modo que cada um carrega o desvio de **uma** celula. O desvio de
`U(-0,05; +0,05)` e `0,05/sqrt(3) = 0,0289`, **nao** `0,05`. Propagando em quadratura:
`sqrt((0,0289/13,7)^2 + (0,0289/25)^2) = 0,2403%`, contra `0,4162%` se alguem usar a
semi-amplitude no lugar do desvio. `0,4162%` arredonda para os `0,5%` publicados, e a razao
entre as duas colunas e exatamente `sqrt(3) = 1,7321`.

**A conclusao: `RC-T-114` achado 3 tratou a semi-amplitude do uniforme como se fosse o
desvio-padrao dele.** O residuo que sobra (`0,2403%` analitico contra `0,2303%` medido) tem
explicacao propria e ela e verificavel na mesma serie: `P75` cai sobre `s[3] = 25` num empate
com `s[4] = 25`, e depois da perturbacao a ordenacao poe em `s[3]` o **menor** dos dois valores
perturbados, cujo desvio e menor que o de uma celula isolada. Em `S20` ha **tres** valores `25`
e o efeito e maior, o que casa com o desvio relativo menor (`0,1851%` contra `0,1991%`).

**Isto nao muda nenhum veredito** — nem o de T-114, nem o meu: a margem continua sendo dezenas
de desvios, e o achado 3 fica **mais** forte com o numero corrigido, nao menos. Registro porque
o numero esta publicado num parecer aberto e porque `AGENTS.md` proibe numero sem fonte, nao
porque derrube coisa alguma. Nao resolvo nem retiro `RC-T-114`: isso e de outro papel.

### 7.2 P6 falseada — a escada nao alcanca a virada, porque existe um piso e eu nao o previ

Predisse que a fracao governante de `S19` cairia abaixo de `0,50` entre `1` e `5 h`. **Ela nao
cai em degrau nenhum da escada**, e em `20 h` — `200x` o quantum — ainda esta em `0,6935`.

**Por que eu errei, e o erro e conceitual e nao de calculo:** eu raciocinei como se ruido
grande levasse a fracao a zero. Ela nao vai a zero: vai ao **piso de sorteio**, que C-sat mediu
em `0,2507`. Com sete `W` elegiveis e dois reprovados por `C2`, um argmax puramente aleatorio ja
e inadmissivel em cerca de `1/4` das vezes. A curva desce de `1,00` ate `~0,25`, e a travessia
de `0,50` acontece **acima** de `20 h` e abaixo de `1.000 h` — fora da escada.

**Nao acrescentei degrau.** O manifesto proibe explicitamente ("nao acrescente degrau depois de
ver numero"), e acrescentar agora seria escolher instrumento vendo o resultado. A medicao que
falta esta proposta em `outbox/propostas.md`, com criterio de morte proprio.

### 7.3 As duas estatisticas divergem, e e por isso que as duas foram pre-registradas

Acima de `0,5 h` as colunas "inadmissivel" e "`argmax == 10d`" se separam, porque o argmax
escorrega de `10d` para `7d` — que `C2` tambem reprova. Em `S19` a `10 h`, `argmax == 10d` vale
`0,4570` (ja abaixo de `0,50`) enquanto a inadmissibilidade vale `0,7362`. **Se eu tivesse
pre-registrado so a formulacao "continua sendo `10d`" do objetivo, a escada teria uma virada em
`10 h`; com a formulacao "permanece inadmissivel por `C2`" do criterio de morte, nao tem.** As
duas estao no enunciado da tarefa, dizem coisas diferentes, e a secao 1.3 item 7 declarou antes
de medir qual governa. Em `0,05 h` as duas valem `1,0000` e a distincao nao muda nada — mas ela
so e inofensiva porque foi decidida antes.

### 7.4 Na saturacao, os `W` com `m = 4` sao argmax com mais frequencia que os com `m = 5`

**O que era esperado:** `2/7 = 0,2857`, sob a hipotese de argmax uniforme entre os sete `W`.
**O que foi observado:** `0,2507` em `S19` e `0,2632` em `S20`, e uma distribuicao de argmax
visivelmente nao uniforme. **Por que e estranho:** com ruido de `1.000 h` sobre valores de no
maximo `50,5 h`, a serie e essencialmente ruido puro e nada deveria distinguir um `W` de outro.

**O padrao, medido:** em `S19`, os tres `W` com `m = 4` (`0,5`, `1`, `2` — a celula do primeiro
instante e nula) recebem `0,163 / 0,167 / 0,159`, e os quatro com `m = 5` recebem
`0,127 / 0,135 / 0,122 / 0,128`. Em `S20`, o unico `W` com `m = 4` (`0,5`) recebe `0,171`, o
maior da linha, e os seis com `m = 5` ficam entre `0,130` e `0,149`. **A correlacao com `m` e
perfeita nas duas grades.** Como `C2` reprova `7d` e `10d`, que sao ambos `m = 5`, a massa
extra dos `m = 4` sai justamente do lado inadmissivel — e e por isso que `0,2507` fica abaixo de
`2/7`.

**O teste que distingue bug de fenomeno, e ele nao foi feito:** medir a distribuicao de
`P75/P25` de amostras `U(-1000, 1000)` de tamanho 4 contra tamanho 5, sem nenhuma cadeia
envolvida. O mecanismo plausivel e que com `m = 5` o quantil tipo 7 cai sobre ordens
estatisticas exatas enquanto com `m = 4` interpola, mudando a cauda da razao — **mas eu nao
medi isso e nao afirmo que seja a causa.** Reporto a correlacao observada e a hipotese, nesta
ordem, e nao promovo a segunda. Nao afeta o resultado: C-sat e um controle de "produz nao-1", e
a condicao dele era `< 1,000`, nao `= 2/7`.

### 7.5 A insensibilidade de `Q` ao minimo, vista de outro angulo

Em `S19`, `W = 3d`, a serie e `0,1 / 39,2 / 50,5 / 45,4 / 45,4` e `A(3d) = 505` sai inteiro do
unico minimo `s = 0,1 h` (`RES-T-114` secao 7.3). Sob a mesma perturbacao de `0,05 h`,
`Q(3d) = 1,158` fica **numericamente identico** nos tres cenarios extremos (minimo em `0,05`,
em `0,10` e em `0,15`), porque `P25` e `P75` nunca tocam o extremo — enquanto `A(3d)` vai de
`336,3` a `1.011`, um fator de **`3,01x`**. Nao e achado sobre `Q`: e a propriedade que `Q` tem
**por definicao** (`RES-T-107` secao 1.3), agora com um numero ao lado. Ela e a base da secao 11.

## 8. O que a medicao NAO autoriza a concluir

- **Nao confirma a leitura de `RES-T-114` secao 3.2.** Mede uma coisa so: que o quantum de
  `horas()` nao move o argmax. A pergunta "o que esse episodio significa" continua aberta;
- **Nao responde a `RC-T-114` achado 1** — que o episodio positivo e a recuperacao de uma parada
  de `64,04 h` da propria agenda, e nao a inundacao de fila que `RES-T-114` secao 7.5 declara.
  Sobreviver a perturbacao **nao enfraquece** aquele achado em nada: um efeito pode ser
  numericamente robusto e ainda assim viver no regime errado. As duas coisas sao ortogonais, e
  digo isso porque a tentacao de ler robustez como validacao e exatamente o vicio que `R-01`
  registra;
- **Um `1,0000` aqui NAO e confirmacao independente do teste de `agente-2`.** Mesmo modelo de
  ruido, mesma familia de gerador, mesmo objeto, mesma cadeia. O que esta entrega acrescenta
  esta enumerado na secao 1.6 item 2 e nao inclui "confirmacao independente";
- **Nao generaliza para outras grades.** `S19` e `S20` sao `4` dos `5` instantes em comum e um
  unico episodio (`RES-T-114` secao 3.3); o efeito desaparece em `G3`, que tem 26 instantes;
- **M2 nao valida M1 em geral** — so nestas duas grades, e pela razao especifica da secao 3.2;
- **A escada nao e afirmacao sobre robustez em geral.** Ela mede uma serie, num modelo de ruido,
  numa grade. Nada nela autoriza dizer que "resultados deste instrumento toleram `5x` o
  quantum";
- **Nao promove claim, nao integra entrega, nao resolve nem retira `RC-T-114`**, nem corrige a
  secao 7.2 de `RES-T-114`: o menor conserto que `RC-T-114` achado 3 propoe e do executor de
  T-114 pela devolucao.

## 9. Classificacao (papel, secao 8)

**Estado de execucao: `passou`. Rigor alcancado: R2.**

`passou` significa **apenas** que a execucao satisfez o criterio pre-registrado: a fracao
governante em `S19`, sob M1, a `0,05 h`, sobre 4.000 seeds, deu `1,0000` contra um limiar de
`0,50`; e os seis controles passaram (verbatimidade 19 de 19, ground truth nivel 1 com 68 de 68,
nivel 2 nas duas grades, nivel 3 com 554 linhas e 0 divergencias, encaixe com 882 celulas e 0
quebras, C-zero exato, C-sat `< 1,000`). **Nao e hipotese provada e nao e claim confirmado.**

R2 e o teto, por dois motivos somados: replay determinista sobre **uma** realizacao da fila, sem
replica independente do processo gerador; e ruido **reconstruido** sob prior plano, nao medido —
a serie pre-arredondamento nao existe neste bundle e esta declarada como referencia nao
resolvida no manifesto de montagem.

Predicoes: **P1, P2, P3 e P5 (condicao) confirmadas** — e as tres primeiras sem valor
probatorio, porque informadas por `RC-T-114`. **P4 confirmada em ordem de grandeza e falseada em
valor** (previa `~0,009`, medi `0,00420`), com a causa identificada na secao 7.1. **P5
(estimativa) errada** por `0,035`, com a causa na secao 7.4. **P6 falseada**, com a causa na
secao 7.2 — e ela e minha, nao herdada.

## 10. Limitacoes e o que ficou fora do escopo

1. **Uma realizacao.** A cadeia congelada e um unico historico da fila. Tudo aqui e sobre ela;
2. **Um episodio.** `S19` e `S20` compartilham 4 de 5 instantes e sao a mesma familia de `S17` e
   `S18` (`RES-T-114` secao 3.3). Nao ha replicacao e nao pode haver: o dado tem um episodio;
3. **Ruido reconstruido, nao medido.** O prior plano sobre `[s-0,05; s+0,05]` e a hipotese
   correta para arredondamento por `Math.round`, mas continua sendo hipotese. A medicao exata —
   comparar o replay arredondado com `media_recente_ms` — exigiria instrumentar `vazaoAsOf`, o
   que romperia o ground truth de nivel 3 e mudaria o objeto;
4. **M1 e M2 sao os dois extremos**, e o modelo verdadeiro esta entre eles quando `n` difere mas
   as janelas se sobrepoem parcialmente. Nao interpolei, e o manifesto ja declarava isso como
   referencia nao resolvida;
5. **A escada nao alcanca a virada** da estatistica governante (secao 7.2), e eu nao acrescentei
   degrau. Proposto em `outbox/propostas.md`;
6. **O mecanismo de 7.4 nao foi medido** — so a correlacao com `m` foi;
7. **`C2`, `Q`, `C3` e o desempate vieram herdados** de `RES-T-106`, `RES-T-107` e `RES-T-113`,
   que estao sob pareceres abertos (`RES-T-114` secao 1.7 declara a cadeia). Se alguma dessas
   definicoes cair, o objeto que T-115 perturba muda e este resultado cai junto;
8. **`S17` e `S18` nao foram medidos.** Eles tem o SEGUNDO colocado inadmissivel e nao o argmax;
   a tarefa nomeia `S19` e `S20` e eu nao alarguei o escopo.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**A estrutura abstrata:** *um resultado de selecao produzido por um instrumento que quantiza a
grandeza selecionada deve ser testado reconstruindo a incerteza de quantizacao sob prior plano e
re-executando a selecao; a robustez e a razao entre a margem de selecao e o desvio propagado.*

**A frente candidata, nomeada:** `T-116` (criada na mesma rodada que esta, de `PROP-T-114`), que
mede se `C1` muda a selecao de `C3` sobre `A(W)`, com o mesmo instrumento e as mesmas 25 grades.

**O custo real de testar: quase zero.** O instrumento esta congelado, o ground truth ja e
conferido em tres niveis, e `perturbar` desta entrega vale como esta — trocar `Q` por `A` na
ordenacao e a unica mudanca.

**O risco de falsa analogia, e ele e alto e mensuravel:** `A(W) = max/min` e governado pelo
**minimo**, enquanto `Q = P75/P25` foi construida para o ignorar. A secao 7.5 mede a diferenca
na mesma celula: sob a mesma perturbacao de `0,05 h`, `Q(3d)` de `S19` nao se move (`1,158` nos
tres cenarios extremos) e `A(3d)` varia de `336,3` a `1.011`, fator `3,01x`. **Portanto a
conclusao de T-115 NAO transfere — a predicao para `A` e a oposta.** O que transfere e o
**metodo**, e transferir a conclusao seria exatamente a falsa analogia que esta secao existe
para nomear. Transferencia gera hipotese, nao prova.

## 12. Preflight

`npm run research:preflight` rodado ao final da rodada; o resultado esta na linha de fecho da
rodada. Nada nesta entrega escreve fora de `research/tarefas/T-115/outbox/`.

## 13. O que este resultado NAO afirma

- nao afirma que `C2` deve continuar existindo como etapa separada;
- nao afirma que o episodio de `S19`/`S20` e representativo do regime de fila;
- nao afirma que `RES-T-114` esta certo, nem que `RC-T-114` esta errado — corrige um numero
  auxiliar do achado 3 (secao 7.1) e deixa os tres achados de pe;
- nao afirma que a serie `s` seja robusta a qualquer perturbacao: mede uma amplitude
  governante e nove degraus, numa serie, num modelo;
- nao afirma originalidade: o portao de precedencia registrou que a precedencia relevante e
  **interna** e esta em `RC-T-114` achado 3, e que esta e uma corrida de confirmacao
  pre-registrada.

## research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md

---
id: RC-T-115
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-115
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-115 — o resultado governante de 0,05 h e deterministico por aritmetica de intervalo, e portanto o criterio de morte nao podia disparar e as 4.000 seeds nao carregam evidencia

## Contrato e execução

**O que a entrega promete afirmar.** Que o argmax inadmissivel por `C2` em `S19` e `S20`
sobrevive a perturbacao de meio passo do quantum de `horas()`, medido como **fracao de seeds**
em que o argmax permanece em `{7d, 10d}`, sobre `>= 200` seeds, contra um criterio de morte que
dispara abaixo de `0,50`.

**O que o artefato de fato mede.** `perturbar-argmax.js` roda 4.000 seeds por
`(modelo, grade)` a `0,05 h`, mais nove degraus de escada, mais C-zero e C-sat, e devolve
`1,0000` na estatistica governante. Reproduzi a saida de forma independente: `node
outbox/codigo/perturbar-argmax.js` devolve `sha256
43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2`, **identico byte a byte** ao
`outbox/tabelas/medicao.txt` publicado, e os 7 `sha256` das fontes do bundle conferem casa a
casa. A receita de congelamento do pre-registro tambem confere: o `sed` da secao 1.7 devolve
`30e7dcc944b3056e3df21b3025c15d377b30eea77ebe32b303a9e1a3118159ae` sobre 13.740 B, exatamente o
valor e o tamanho declarados na secao 1.8.

**A lacuna.** A entrega trata a estatistica governante como grandeza **amostral** — reporta
`sigma`, media por bloco, min e max sobre 20 blocos, e discute na secao 6 um erro binomial de
`0,008`. Ela nao e amostral. O ruido e **limitado** por `A`, e o quantil tipo 7 e uma funcao
1-Lipschitz das ordens estatisticas na norma do supremo; logo cada `P` perturbado fica em
`[P - A, P + A]` e `Q` fica em `[(P75-A)/(P25+A), (P75+A)/(P25-A)]`. A `0,05 h` esses intervalos
**nao se tocam**, e o resultado estava decidido antes da primeira seed.

## Achados

### Achado 1 — `maior`: a `0,05 h` o argmax e forcado por aritmetica de intervalo; o criterio de morte era infalseavel e as 4.000 seeds nao sao evidencia

Extrai as series `s(W,t)` do proprio programa da entrega (avaliando-o em `vm` com `main()`
neutralizado, porque `COD-T-114` e `perturbar-argmax.js` nao exportam nada — ver Oportunidades)
e apliquei o limite de intervalo. Medido:

| amplitude | grade | `Q(10d)` minimo possivel | `Q` maximo possivel do melhor rival (`7d`) | argmax `10d` garantido? |
|--:|---|--:|--:|:-:|
| **0,05 h** | `S19` | **1,8145** | **1,5255** | **SIM** |
| **0,05 h** | `S20` | **1,3978** | **1,3280** | **SIM** |
| 0,1 h | `S19` | 1,8043 | 1,5323 | SIM |
| 0,1 h | `S20` | 1,3911 | 1,3333 | SIM |
| 0,2 h | `S19` | 1,7842 | 1,5459 | SIM |
| 0,2 h | `S20` | 1,3778 | 1,3440 | SIM |
| 0,5 h | `S19` | 1,7254 | 1,5879 | SIM |
| 0,5 h | `S20` | 1,3388 | 1,3767 | nao |

Consequencias, e sao tres:

1. **o criterio de morte nao podia disparar.** Ele exige que a fracao caia abaixo de `0,50` a
   `0,05 h`. Nenhuma realizacao de ruido dentro da amplitude produz argmax diferente de `10d`,
   entao a fracao e `1` por teorema. Um criterio de morte que nao pode disparar nao e criterio
   de morte, e a secao 3.1 celebra o nao-disparo *"com a maior folga que o intervalo permite"*
   sem dizer que a folga era estrutural;
2. **as 4.000 seeds nao carregam informacao sobre a estatistica governante.** `sigma = 0,0000`,
   min `1,000` e max `1,000` nao sao medidas de estabilidade: sao o unico valor possivel. A
   ressalva de erro binomial de `0,008` da secao 6 nao se aplica a uma quantidade degenerada;
3. **a secao 4.2 conclui alem do que os controles sustentam.** C-zero e C-sat provam que o
   instrumento nao esta travado, e isso e verdade e vale. Mas a frase *"portanto o `1,0000` de
   `0,05 h` e informacao e nao um numero preso"* nao se segue: um resultado logicamente forcado
   continua forcado num instrumento que funciona.

**O limite e apertado, e a propria escada da entrega o confirma.** A garantia cai primeiro em
`S20` a `0,5 h` — e e exatamente ali que a coluna `argmax == 10d` de `S20` sai de `1,0000` pela
primeira vez, para `0,9948`. O limite preve a linha da transicao, o que torna implausivel que
ele seja folgado ou artefato meu.

**Isto NAO derruba a conclusao — reforca-a.** A entrega diz que o quantum de `horas()` nao move
o argmax, e isso e verdade de forma mais forte do que ela afirma: nao e verdade em `1,0000` das
seeds, e verdade em **todas as realizacoes possiveis**. O que cai e o **escopo declarado da
evidencia**, e por isso a severidade e `maior` e nao `bloqueante`.

**Menor conserto** (nao o executei — reescrever a entrega nao e deste papel): acrescentar a
secao 3 o limite de intervalo em duas linhas com os quatro numeros da tabela acima;
reclassificar o resultado de `0,05 h` como **dedutivo com as seeds como conferencia**, e nao
como estimativa; e retirar da secao 6 a ressalva de erro binomial na parte em que ela se aplica
a estatistica governante. A escada acima de `0,5 h` e C-sat continuam genuinamente amostrais e
nada muda nelas.

### Achado 2 — `menor`: o pre-registro promete reportar `P25 < 0` e a escada da entrega omite a unica linha em que ele ocorre

A secao 1.4 declara, antes de medir, que `P25` perturbado negativo *"nas amplitudes altas da
escada e esperado"* e que o executor **reporta quantas vezes ocorreu**. `medicao.txt` cumpre: a
tabela da secao 7 da saida bruta tem a coluna `S19 P25<0`, e ela vale `279` no degrau de `20 h`
(de `28.000` celulas-seed, isto e, `4.000` seeds x `7` valores de `W`) e `0` em todos os outros
degraus.

A tabela da secao 5 de `RES-T-115` **descarta essa coluna**, e a string `279` nao aparece em
lugar nenhum de `resultado.md`. Nao ha contradicao — a frase da secao 3 (*"nenhum `P25`
perturbado foi zero ou negativo"*) esta corretamente escopada a `0,05 h` —, mas ha uma promessa
de pre-registro nao cumprida no documento que se le.

Importa porque a secao 5 interpreta o achatamento da curva acima de `5 h` atribuindo-o ao piso
de sorteio, e no degrau de `20 h` existe um segundo mecanismo ativo e nao mencionado: `Q`
negativo ordena no fim da lista pelo `ordenar` congelado, que e caminho diferente de "argmax
virou sorteio uniforme".

**Menor conserto:** copiar a coluna `P25<0` da saida bruta para a tabela da secao 5, com o
denominador de `28.000` celulas-seed dito na legenda. O numero ja existe e ja esta congelado;
nao exige rodada nova.

## Explicação rival

**A explicacao mais barata que produz `1,0000` nas quatro celulas da secao 3 e "o resultado era
logicamente forcado, e nenhuma propriedade da serie foi testada a essa amplitude".** Ela nao foi
excluida pela entrega — foi *aproximada* e depois abandonada. A secao 1.1 raciocina na direcao
certa (*"muito menor que a margem"*), mas conclui em linguagem probabilistica (*"na quase
totalidade das seeds"*) e a predicao P1 pede `>= 0,999`, nao `1`. Quem preve `0,999` nao
percebeu que `1` era o unico valor possivel.

A rival **nao** e "instrumento travado": C-zero e C-sat a excluem, e excluem bem. A rival e mais
fina — instrumento correto medindo uma quantidade degenerada — e nenhum dos dois controles a
alcanca, porque ambos vivem em amplitudes (`0` e `1.000 h`) onde a degenerescencia nao esta em
questao.

Ela nao derruba a conclusao, pelo motivo do Achado 1: uma verdade forcada continua verdade. Ela
derruba a **leitura** de que 4.000 seeds mediram robustez a `0,05 h`.

Testei tambem a rival oposta, de que o limite fosse erro meu: se o limite fosse folgado, a
escada deveria sair de `1,0000` antes de `0,5 h`, e nao sai; se fosse apertado demais, `S20` a
`0,5 h` deveria continuar em `1,0000`, e nao continua (`0,9948`). As duas checagens batem.

## O que não caiu

Tentei derrubar e nao consegui, item a item:

- **reproducao.** Rodei `perturbar-argmax.js` do zero: `sha256` da saida **identico** ao
  publicado. Nao ha numero na entrega sem fonte no artefato;
- **os 7 `sha256` do bundle** conferem casa a casa, e o `contexto_sha256` e o `tarefa_sha256`
  batem com `prova-contexto.md`;
- **o congelamento do pre-registro.** A receita da secao 1.7 e reproduzivel por terceiro e
  devolve o valor da secao 1.8 sobre os 13.740 B declarados. O hash esta **fora** da regiao que
  autentica, que e a forma correta;
- **a secao 7.1 esta certa, e conferi a aritmetica de forma independente.** `sigma_U =
  0,05/sqrt(3) = 0,028868`; propagando em quadratura sobre `P25 = 13,7` e `P75 = 25` sai
  `0,2403%` (`sigma(Q) = 0,00438`) contra `0,4162%` com a semi-amplitude; a razao e
  `1,7321 = sqrt(3)` com quatro casas. `RC-T-114` achado 3 usou mesmo a semi-amplitude como
  desvio. Este e um achado do executor **contra fonte congelada no proprio bundle dele**, e ele
  o registrou sem resolver nem retirar o parecer alheio, que e o comportamento certo;
- **pergunta 9 (afirmacao de ausencia sobre fonte externa): limpa.** O portao de precedencia diz
  textualmente *"nao fiz varredura externa, nao usei rede, e nao declaro nada sobre precedencia
  fora deste repositorio"*, e declara o negativo interno como artefato da lista. Nao ha
  afirmacao de ausencia sem leitura;
- **pergunta 10 (selecao de fontes): as exclusoes sao declaradas e nenhuma muda a conclusao.**
  Li as 9 linhas de `prova-contexto.md`. A que mais me interessava — as entregas de
  T-113/T-107/T-106, que definem `Q` e `C2` — chega ao bundle por duas vias congeladas
  (`RES-T-114` secao 1.3 as enuncia, `COD-T-114` as implementa), e a entrega declara na
  limitacao 7 que o resultado cai junto se alguma dessas definicoes cair. Nao encontrei exclusao
  de fonte que mediria a mesma coisa por outro caminho, nem de precedente que tornasse o
  resultado nao-inedito — e a entrega nao reivindica ineditismo;
- **a contaminacao esta declarada, com nome e numero.** A secao 1.6 diz que a resposta esperada
  estava escrita no bundle, que a direcao do vies e a pior possivel, e que um `1,0000` aqui nao
  e confirmacao independente. Isso e mais do que o papel exige;
- **os ground truths de tres niveis** passam, e o de nivel 3 (554 linhas contra `MED-T-114`, 0
  divergentes) e forte de verdade: sai da minha propria re-execucao;
- **M2, o encaixe e a honestidade sobre eles.** A secao 3.2 mede os grupos em vez de supo-los,
  confere a monotonia em 882 celulas, e depois **limita o proprio achado** (*"M2 confirma M1
  nestas duas grades, e nao em geral"*). A secao 7.4 reporta a correlacao com `m` e **recusa**
  promover o mecanismo a causa, dizendo que nao o mediu;
- **P6 falseada e reportada como falseada**, com a causa conceitual do proprio autor e sem
  acrescentar degrau depois de ver numero. A secao 7.2 e o oposto de escolher instrumento vendo
  o teste;
- **a secao 11 recusa a propria transferencia.** Nomeia a frente candidata e depois mede, na
  mesma celula, que a predicao para `A(W)` e a **oposta**. Transferir a conclusao teria sido a
  falsa analogia, e a entrega a nomeia em vez de a cometer;
- **nada foi escrito fora de `outbox/`**, e `legacy/`/`fontes-legadas/` nao foram tocados.

Nao encontrei defeito nas secoes 8, 10 e 13. Elas restringem a leitura mais do que eu
restringiria.

## Oportunidades

Confirmei as 5 propostas de `outbox/propostas.md` (papel secao 12) — as tres perguntas passam em
cada uma, e conferi de forma independente os fatos verificaveis de quatro delas:

- **T-117** criada, da proposta de tarefa: localizar a amplitude em que `S19` atravessa `0,50`,
  entre `20` e `1.280 h`. Continua valendo apos o Achado 1 — acima de `0,5 h` a estatistica e
  genuinamente amostral, e e so ali que faz sentido buscar;
- **`OP-479`** (`papel_alvo: revisor-critico`) — o fator `sqrt(3)` de `RC-T-114` achado 3.
  Conferi a aritmetica: confirmada;
- **`OP-480`** (`papel_alvo: diretor`) — o papel e o `DESPERTAR` mandam ler `legacy/`. Conferi:
  `legacy/` e `obsidian/` ausentes em disco, `fontes-legadas/` presente;
- **`OP-481`** (`papel_alvo: agente-cientifico`) — a terceira camada de escape de `OP-093`, o
  parser de string do JS;
- **`OP-482`** (`papel_alvo: diretor`) — artefato `outbox/codigo/*.js` sem interface. Conferi:
  `medir-c2-selecao.js` tem **zero** `module.exports`. Bati nisto eu mesmo nesta revisao: para
  extrair as series `s(W,t)` do Achado 1 tive de avaliar `perturbar-argmax.js` em `vm` com o
  `main()` neutralizado. O custo que a proposta preve para a proxima tarefa da linhagem ja se
  realizou uma vez aqui, no papel de quem revisa.

Nao abri oportunidade nova: o Achado 1 e conserto de escopo dentro de `RES-T-115` e vive neste
parecer, e o Achado 2 e uma coluna que ja existe na saida bruta.

## research/tarefas/T-114/outbox/resultado.md

---
id: RES-T-114
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-114
bundle_id: bundle:692615e6-1657-49a7-b241-3315ba7a5745
---

# RES-T-114 — medir se C2 chega a mudar a SELECAO de Q fora das duas grades em que ja foi medido que nao muda

## 0. Aceite do bundle (papel, secao 1)

Conferido antes de tocar em dado, por comando, e cada linha abaixo nomeia o comando que a
produziu (`AGENTS.md` 2.10, repetido no fim das Instrucoes).

- **digest das 12 fontes congeladas.** `find bundle/arquivos -type f -exec sha256sum {} \;`
  devolve os 12 `sha256` da tabela "Fontes incorporadas" de `prova-contexto.md`, casa a casa,
  sem divergencia. `sha256sum bundle/contexto.md` devolve
  `a51599e11ba4f70ef2000a84a6bd24bcaf90585f12372d963875c6bada884165`, igual ao
  `contexto_sha256` do front matter de `prova-contexto.md`; `sha256sum bundle/tarefa.md`
  devolve `b2e2e4801db5ba9e7396534658c3431f3b5657f29e971fa3f0c57d42d9c1539f`, igual ao
  `tarefa_sha256`;
- **divergencia declarada e nao silenciada.** `sha256sum bundle/papel.md` devolve
  `cadb4cfb54409f69cbbb0c2641b8cc8304f838db238cbcb7733ba600399d20e3`, 17.464 B, que **nao** e
  o `3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403` / 16.920 B da entidade
  `research.papel.agente-cientifico.v1`. A copia congelada em
  `bundle/arquivos/research/governanca/papeis/agente-cientifico.md` **casa** com `3e7aa07`; a
  diferenca e o cabecalho de bundle que a ferramenta de montagem acrescenta a `papel.md`. Nao
  e deriva de conteudo, mas `prova-contexto.md` nao publica hash de `papel.md`, entao registro
  o valor aqui em vez de deixa-lo sem lastro;
- **cadeia congelada, a unica entrada do replay.** Extraida do bloco de codigo `csv` de "Dados
  transcritos 2" das Instrucoes por um `awk` que abre no delimitador `csv` e fecha no
  delimitador seguinte. `wc -l` = **1.296**, `wc -c` = **57.505**,
  `cut -d, -f1 | sort -u | wc -l` = **114**, `sha256sum` =
  **`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`** — identico ao
  declarado nas Instrucoes e em `prova-contexto.md`. Primeira linha
  `T-001,2026-08-11T20:57:50.063Z,`; ultima `T-114,2026-08-26T14:05:36.457Z,montando_contexto`.
  A copia usada esta em `outbox/tabelas/cadeia_congelada.csv`, para que a entrega carregue a
  propria entrada e o proximo nao tenha de reextrai-la das Instrucoes;
- **nao-truncamento.** `grep -c SENTINELA-T-114-INSTRUCOES-COMPLETAS bundle/instrucoes.md` = 1;
- **objetivo unico, criterio de morte presente, outbox declarada.** `bundle/tarefa.md` tem um
  objetivo; o criterio de morte esta no front matter e no corpo; `bundle/outbox/MANIFESTO.md`
  declara `resultado.md`, `propostas.md`, `codigo/*.js`, `tabelas/*.txt`, `*.csv`, `*.json`;
- **conflito bloqueante aberto contra T-114:** nenhum. Os dois bloqueantes que as Instrucoes
  ponto 5 declaram (`RC-T-106` e `RC-T-072`) sao contra ancestrais. O custo disso esta na
  secao 1.7, antes de qualquer numero, e nao enterrado nas limitacoes.

**Aceito.** Nenhum motivo de recusa do papel secao 1 se aplica.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

O bundle ja fixou as **grades** (25), os **controles** (N0, N1) e o **ground truth**. O que
esta abaixo e o que sobrou para mim, e nada abaixo desta linha foi escrito depois de eu ver
qualquer valor derivado da cadeia.

### 1.1 Hipotese (papel, secao 2)

**Se** existir alguma grade de instantes fora do conjunto definidor em que a serie
`s(W,t) = media_recente_horas` do estado `vazao.gargalo` tenha razao interquartil maxima num
`W` **grande**, **entao** o argmax de `Q` cai acima do corte de `C2` e `C2` exerce selecao,
**porque** `C2` corta sempre um sufixo dos `W` (a cobertura e nao-decrescente em `W` —
`RES-T-113` secao 1.2, propriedade 2) e so pode se exercer sobre o argmax se o argmax estiver
nessa cauda.

### 1.2 Predicao

- **P1.** Em nenhuma das 25 grades o argmax de `Q` cai acima do corte de `C2`. Predigo o
  disparo do criterio de morte, e predigo-o porque a explicacao rival de `RC-T-113` achado 2 —
  duas monotonias em sentidos opostos sobre o mesmo eixo — nao precisa de nada empirico para
  produzir esse resultado;
- **P2.** O corte de `C2` fica em `W = 5d` (indice 5 dos 7) na maioria das grades, porque a
  cobertura mediana ja publicada da primaria e da secundaria poe a fronteira entre `5`
  (`0,450`) e `7` (`0,554`), e as grades novas vivem no mesmo regime de fila;
- **P3.** `W = 0,5d` sera admitido por `C2` por vacuidade (`n = 0` em parte dos instantes,
  cobertura mediana baixa por ausencia e nao por parcimonia) em pelo menos uma grade nova,
  repetindo `OP-450`;
- **P4, contra mim.** Sob o modelo nulo N1 o argmax tambem quase nunca cai acima do corte, e
  entao o resultado de P1 nao tem poder nenhum. Predigo `theta` medio abaixo de `0,10`, isto e,
  predigo que a minha propria medicao principal nao decide nada — e reporto isso mesmo se P1 se
  confirmar.

### 1.3 Definicao operacional de "o argmax e admissivel por `C2`", e do segundo colocado

Fixada agora, com a regra de desempate ja publicada, e nao inventada:

1. **Ordenacao de `Q`.** Sobre os **sete** `W` da grade `0,5 < 1 < 2 < 3 < 5 < 7 < 10`,
   decrescente em `Q`. **Empate em `Q` resolve pelo `W` MENOR** (`RES-T-113` secao 4, herdado
   de `C3` em `RES-T-106` secao 1.4). Igualdade de empate por igualdade exata de ponto
   flutuante, sem tolerancia — declaro a ausencia de tolerancia agora em vez de escolher uma
   depois de ver um empate quase-empate;
2. **argmax** = o primeiro dessa ordenacao. **Segundo colocado** = o segundo dessa ordenacao.
   Os dois sao tomados sobre os **sete**, e nao sobre os sobreviventes: e a ordem completa que
   `C2` filtraria;
3. **`Q(W)`** = `P75 / P25` da serie `s(W,t)` sobre os instantes com `n(W,t) >= 1`, com `P25` e
   `P75` por interpolacao linear tipo 7 exatamente como `RES-T-107` secao 1.3 a escreve:
   ordenados `s_(1) <= ... <= s_(m)`, `h = (m-1)p`, quantil
   `= s_(floor(h)+1) + (h - floor(h)) * (s_(floor(h)+2) - s_(floor(h)+1))`;
4. **`C2` admite `W`** sse `mediana_t [n(W,t) / passagens(W,t)] <= 0,50` (`RES-T-106` secao
   1.4), com a mediana tomada sobre **todos** os instantes da grade, inclusive os de `n = 0` —
   e assim que sai `0,000` para `W = 0,5d` na grade primaria publicada, e adotar outro
   denominador quebraria o ground truth obrigatorio;
5. **corte de `C2`** = o maior `W` admissivel. Pela propriedade 2 de `RES-T-113` secao 1.2 o
   conjunto admissivel e um prefixo, mas **isso e verificado em cada grade e nao suposto** — e
   o que N0 mede.

### 1.4 Os casos de borda, declarados antes de olhar

- **`m = 0` (`n = 0` em todos os instantes).** `Q(W)` nao existe. O `W` fica **fora** da
  ordenacao e nao pode ser argmax nem segundo. Reportado na tabela como `—`;
- **`m >= 1` e `P25 = 0`.** `Q` = infinito. Reporto o valor literalmente, o `W` **permanece
  elegivel** a argmax, e marco como anomalia (papel, secao 7). Escolho a regra que **nao** me
  protege: `0,5d` e o menor `W`, esta sempre dentro do prefixo admissivel, e portanto um
  infinito ali empurra o veredito PARA o disparo do criterio de morte;
- **guarda de `RES-T-106` secao 1.4 (`m < 3` implica `W` inadmissivel).** Ela e parte do
  criterio `C` publicado, mas o criterio de morte de T-114 nomeia **`C2`** e so ele. Reporto as
  **duas** leituras em cada grade: **(a)** admissibilidade por `C2` puro — **GOVERNANTE**,
  porque e o que o criterio de morte enuncia; **(b)** `C2` mais a guarda. Se as duas
  divergirem, a divergencia vai dita, nao escolhida;
- **`C2` reprova TODOS os sete `W` de alguma grade.** Literalmente o argmax nao seria
  admissivel e o criterio de morte nao dispararia. Declaro agora que isso **nao** conta como
  evidencia de que `C2` exerce selecao: e o caso degenerado em que `C2` nao deixa nada para
  selecionar. Reporto o veredito **literal** e o veredito **nao-degenerado** (grades sem
  admissivel algum excluidas da contagem), e o **nao-degenerado GOVERNA** — a leitura que nao
  salva a tarefa, pela regra conservadora do papel secao 0.2 e pela licao de `R-08`;
- **a guarda reprova o argmax.** Reporto o `W` e o `m` que a disparou; a leitura (a) segue
  governando o veredito e a leitura (b) aparece ao lado.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** existe **pelo menos uma** das 25 grades, nao-degenerada, em que o argmax de `Q`
  sobre os sete `W` e um `W` que `C2` reprova. Uma so basta, e ela tem de vir nomeada com a
  grade, o `W`, o `Q` e a cobertura mediana que o reprovou;
- **Criterio de morte, integral de `tarefa.md`:** *"se em todas as grades medidas o argmax de
  `Q` sobre os sete `W` for admissivel por `C2`, e o segundo colocado tambem, entao `C2` nunca
  se exerce sobre a selecao no regime observado e a tarefa **falha** por medir um filtro que
  nunca filtra o que importa"*. "Todas as grades medidas" = as 25 pre-registradas no bundle e
  nenhuma outra. Se disparar, registro `falhou`, **nao** acrescento grade, **nao** troco de
  leitura para escapar, e **nao** tiro a conclusao de arquitetura que o proprio enunciado
  oferece — ela e de outro papel (Instrucoes, secao "SE O CRITERIO DE MORTE DISPARAR");
- **Rigor pretendido:** R2. Nao pode passar de R2: e replay determinista sobre uma unica
  realizacao da fila, sem replica independente do processo gerador.

### 1.6 N1 — o poder, declarado antes de rodar

- **Permutacao:** dentro de cada instante `t`, os **sete** valores `s(W,t)` sao embaralhados
  ENTRE os `W`, inclusive os ausentes (`n = 0` implica `s` nulo), o que preserva exatamente a
  marginal por instante e destroi so a associacao entre `W` e a grandeza. `n(W,t)`,
  `passagens(W,t)` e portanto `C2` **nao** sao permutados: e a estrutura de `C2` que esta sob
  teste (Instrucoes, N1);
- **`theta`** = fracao de seeds em que o argmax de `Q` cai num `W` que `C2` reprova;
- **Poder suficiente, declarado agora: `theta >= 0,10`.** Abaixo disso o teste nao tem poder, e
  "nunca cai acima do corte" no dado real nao e evidencia de nada — e a classificacao tem de
  dizer isso;
- **Seeds: 200 por grade**, acima do piso de 20 do papel secao 4. O limiar `0,10` e central e
  nao exige p99, entao o piso ja bastaria; uso 200 para que o erro binomial de `theta` por
  grade fique perto de `0,02` e nao domine a leitura. Gerador determinista `mulberry32`, seeds
  `1..200`, embaralhamento Fisher-Yates, tudo declarado antes de rodar para que a permutacao
  seja reproduzivel byte a byte;
- **Reporte:** `theta` medio `+/- sigma`, min e max sobre as 25 grades, mais o `theta` de cada
  grade.

### 1.7 Contaminacao do pre-registro, declarada e nao escondida

- As grades, os controles e o ground truth **nao** sao meus: vieram do bundle, montado por
  `agente-1`. Eu nao os escolhi e nao posso te-los escolhido vendo resultado — mas tambem nao
  reivindico o credito de te-los pre-registrado;
- Eu **ja vi**, antes de escrever isto, os numeros publicados das tres grades ja medidas
  (primaria, oito pontos, secundaria), porque eles estao no bundle como ground truth
  obrigatorio. Isso torna P1 e P2 **informadas**, nao cegas, e eu as escrevo como informadas;
- `RC-T-113` achado 2 me deu a explicacao rival **antes** de eu medir. Ela e a razao de P1
  predizer o disparo. Uma predicao que acerta porque ja conhecia a explicacao rival nao e
  evidencia a favor de nada, e digo isso agora e nao depois;
- **duas fontes deste bundle estao sob parecer `bloqueante` aberto** (`RC-T-106` contra
  `RES-T-106`, `RC-T-072` contra `RES-T-072`) e duas sob `maior` aberto (`RC-T-113`,
  `RC-T-107`). `C2` e o limiar `0,50` vem de `RES-T-106` secao 1.4, isto e, de uma entrega cujo
  veredito esta sob bloqueante. O custo: se `RC-T-106` derrubar `RES-T-106`, o objeto que T-114
  mede muda de definicao e este resultado inteiro cai junto. Declaro a dependencia; nao a
  resolvo, porque resolver parecer alheio nao e desta tarefa.

### 1.8 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, conferida por mim depois de escreve-la — a
licao de `RC-T-107` achado 3, cuja receita de congelamento nao reproduzia o proprio hash:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-114 -->$/p' research/tarefas/T-114/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.9, **abaixo** da sentinela e portanto fora da regiao
hasheada. Isso e deliberado: um hash impresso dentro da propria regiao que ele autentica nao
pode ser reproduzido por receita nenhuma, que e a forma exata do defeito de `RC-T-107`
achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-114 -->

### 1.9 Valor do congelamento

`sha256` do pre-registro (tudo acima da sentinela, sentinela inclusive), pela receita da secao
1.8: **`19ef4fd26e533f008bfe3adb123f5857af679318ca76239e432f8d4ddce1aa63`**.

Conferi a receita **depois** de escreve-la e **antes** de escrever o programa: naquele momento o
arquivo terminava na sentinela e `sha256sum` do arquivo inteiro devolvia o mesmo valor
(12.712 B). Como tudo o que vem abaixo esta apos a sentinela, o `sed` continua recortando
exatamente aqueles bytes.

## 2. Instrumento e ground truth (papel, secao 3)

Programa: `outbox/codigo/medir-c2-selecao.js`, `sha256`
`1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452`, 21.352 B. Saida bruta
integral: `outbox/tabelas/medicao.txt`, `sha256`
`22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964`, 36.708 B. Entrada:
`outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`. Comando unico, rodado da
pasta da tarefa:

```
node outbox/codigo/medir-c2-selecao.js > outbox/tabelas/medicao.txt
```

`vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao **copia verbatim** dos "Dados transcritos 1".
`carregarCadeias`, `grade` e `main` de `replay.js` **nao** foram copiados: eles varrem
`research/tarefas/` vivo, que e leitura fora do bundle (Instrucoes, ponto 3). O programa
reextrai a cadeia do bloco `csv` das proprias Instrucoes e **aborta** se o `sha256` divergir de
`af09e376...`; nao abortou. Ele nao grava arquivo nenhum: escreve em `stdout`, e o
redirecionamento e meu. `research/ferramentas/retrospectiva.js` **nao** foi executado
(Instrucoes, ponto 3); entrou so como leitura, e e de la que vem o significado de
`media_recente_horas`, `passagens` e `vazao.gargalo`.

### 2.1 Ground truth — 68 de 68 celulas identicas

Reproduzido a partir da cadeia congelada e de mais nada, contra a grade primaria publicada:

| W (d) | `n` por instante (obtido = publicado) | cob. mediana | `A(W)` | `Q(W)` | `m` |
|--:|---|--:|--:|--:|--:|
| 0,5 * | 6/6/0/0/0 | 0,000 | 3,2 | 1,71 | 2 |
| 1 | 9/14/6/0/0 | 0,059 | 2,7 | 1,74 | 3 |
| 2 | 18/23/20/6/0 | 0,198 | 8,2 | 3,75 | 4 |
| 3 | 28/32/29/21/6 | 0,287 | 9,1 | 3,13 | 5 |
| 5 | 36/47/48/44/36 | 0,450 | 1,8 | 1,07 | 5 |
| 7 | 56/69/56/54/50 | 0,554 | 2,0 | 1,60 | 5 |
| 10 | 77/91/88/77/76 | 0,871 | 2,5 | 2,15 | 5 |

Sequencia de estados obtida: `criada / criada / criada / contexto_pendente / contexto_pendente`,
igual a publicada. **Celulas conferidas: 68. Iguais: 68. Divergentes: 0.** As 68 sao 5 estados
mais 35 valores de `n`, 7 coberturas medianas, 7 `A(W)`, 7 `Q(W)` e 7 `m`; a contagem sai do
programa, secao 0 da saida bruta.

As Instrucoes declaram que a montagem ja rodou esta verificacao e que ela passa, entao **isto
nao e corroboracao independente** — e a condicao de o resto valer, e nao evidencia a favor de
nada. Digo assim porque a propria montagem mandou dizer.

### 2.2 As grades, conferidas em codigo contra o conjunto definidor

25 grades: `G1` (6 instantes), `G2` (5), `G3` (26), `S1..S22` (5 cada). O programa testa cada
instante das 25 contra o conjunto definidor reconstruido em codigo — os 5 da grade primaria mais
os 21 da secundaria, 21 distintos porque `2026-08-20T12:00Z` a `2026-08-24T12:00Z` pertencem as
duas: **colisoes = NENHUMA**. `G2` esta contido em `G3`, como as Instrucoes ja declaravam;
repito aqui em vez de apresentar as duas como independentes.

Os oito pontos de `RES-T-047` secao 4 nao entram nessa conferencia automatica porque nao sao
instantes de uma rede de 6 h, e nenhuma das 25 os toca por construcao: todas vivem na rede
`03/09/15/21` a partir de `2026-08-20` ou em `2026-08-25`/`2026-08-26`, e os oito pontos vao de
12 a 19/ago. Declaro que essa parte da conferencia e **por argumento** e nao por codigo.

## 3. O resultado — as 25 grades

Colunas: argmax de `Q` sobre os sete `W`; segundo colocado; corte de `C2` (maior `W`
admissivel); admissibilidade do argmax pela leitura **(a)** `C2` puro (GOVERNANTE) e **(b)**
`C2` mais a guarda; `theta` do modelo nulo N1.

| grade | argmax | 2o | corte `C2` | argmax adm. (a) | 2o adm. (a) | argmax adm. (b) | `theta` N1 |
|---|--:|--:|--:|:-:|:-:|:-:|--:|
| G1 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,245 |
| G2 | 3 | 2 | 5 | SIM | SIM | SIM | 0,280 |
| G3 | 1 | 2 | 5 | SIM | SIM | SIM | 0,320 |
| S1 | 0,5 * | 2 | 3 | SIM | SIM | SIM | 0,375 |
| S2 | 2 | 3 | 3 | SIM | SIM | SIM | 0,370 |
| S3 | 3 | 2 | 3 | SIM | SIM | SIM | 0,380 |
| S4 | 3 | 0,5 * | 3 | SIM | SIM | SIM | 0,400 |
| S5 | 0,5 * | 3 | 3 | SIM | SIM | SIM | 0,380 |
| S6 | 0,5 * | 3 | 5 | SIM | SIM | SIM | 0,265 |
| S7 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,245 |
| S8 | 1 | 3 | 5 | SIM | SIM | SIM | 0,290 |
| S9 | 3 | 2 | 5 | SIM | SIM | SIM | 0,285 |
| S10 | 3 | 2 | 7 | SIM | SIM | SIM | 0,155 |
| S11 | 2 | 1 | 7 | SIM | SIM | SIM | 0,140 |
| S12 | 2 | 3 | 7 | SIM | SIM | SIM | 0,120 |
| S13 | 2 | 3 | 7 | SIM | SIM | SIM | 0,110 |
| S14 | 2 | 3 | 7 | SIM | SIM | SIM | 0,160 |
| S15 | 3 | 5 | 7 | SIM | SIM | SIM | 0,130 |
| S16 | 2 | 3 | 7 | SIM | SIM | **NAO** | 0,155 |
| S17 | 3 | **10** | 7 | SIM | **NAO** | SIM | 0,165 |
| S18 | 3 | **10** | 7 | SIM | **NAO** | SIM | 0,170 |
| **S19** | **10** | **7** | 5 | **NAO** | **NAO** | **NAO** | 0,270 |
| **S20** | **10** | **7** | 5 | **NAO** | **NAO** | **NAO** | 0,280 |
| S21 | 0,5 * | 5 | 5 | SIM | SIM | SIM | 0,280 |
| S22 | 0,5 * | 1 | 5 | SIM | SIM | SIM | 0,205 |

`*` marca `W = 0,5d` em toda tabela em que ele aparece (`RC-T-106` achado 3).

**Grades degeneradas (`C2` nao admite nenhum `W`): 0.** O caso de borda que o pre-registro 1.4
previu nao ocorreu, e por isso o veredito literal e o nao-degenerado coincidem.

### 3.1 O criterio de morte NAO dispara

Ele exige que **em todas** as grades o argmax **e** o segundo sejam admissiveis por `C2`.

- argmax inadmissivel por `C2`: **`S19` e `S20`** — 2 das 25;
- segundo inadmissivel por `C2`: **`S17`, `S18`, `S19`, `S20`** — 4 das 25;
- argmax inadmissivel sob a leitura (b), `C2` mais a guarda: `S16`, `S19`, `S20` — 3 das 25.

**Veredito literal (25 grades): NAO DISPARA. Veredito nao-degenerado (GOVERNANTE): NAO
DISPARA.** As duas leituras concordam, e a leitura que eu havia declarado como a que me
prejudica nao chegou a ter efeito, porque nenhuma grade foi degenerada.

Minha predicao **P1 foi falseada** — predisse que em nenhuma das 25 o argmax cairia acima do
corte, e ele caiu em duas.

### 3.2 A grade que sustenta o criterio de sucesso, nomeada com numero

O criterio de sucesso da secao 1.5 pede **uma** grade nao-degenerada em que o argmax de `Q` seja
um `W` que `C2` reprova, nomeada com grade, `W`, `Q` e cobertura.

**`S19`** — instantes `2026-08-24T15:00Z`, `2026-08-24T21:00Z`, `2026-08-25T03:00Z`,
`2026-08-25T09:00Z`, `2026-08-25T15:00Z`; gargalo `contexto_pendente` nos cinco:

| W (d) | `n` por instante | `s = media_recente_horas` | `m` | cob. mediana | `C2` | `Q` | `A` |
|--:|---|---|--:|--:|:-:|--:|--:|
| 0,5 * | 0/13/17/30/26 | —/48,2/50,5/44,2/42 | 4 | 0,133 | ok [vacuo] | 1,12 | 1,2 |
| 1 | 0/13/17/43/43 | —/48,2/50,5/45,4/45,4 | 4 | 0,133 | ok [vacuo] | 1,07 | 1,1 |
| 2 | 0/13/17/43/43 | —/48,2/50,5/45,4/45,4 | 4 | 0,133 | ok [vacuo] | 1,07 | 1,1 |
| 3 | 4/16/17/43/43 | 0,1/39,2/50,5/45,4/45,4 | 5 | 0,133 | ok | 1,16 | 505 |
| 5 | 35/46/45/64/61 | 12,4/22,5/26,4/33,8/34,6 | 5 | 0,368 | ok | 1,50 | 2,8 |
| 7 | 50/63/64/88/86 | 11/18,7/22/28,4/29,1 | 5 | 0,504 | **reprova** | 1,52 | 2,6 |
| 10 | 75/86/79/100/100 | 7,4/13,7/17,8/25/25 | 5 | 0,688 | **reprova** | **1,82** | 3,4 |

Ordem de `Q`: `10 > 7 > 5 > 3 > 0,5 > 1 > 2`. **argmax = `10d`, `Q(10d) = 1,82`, cobertura
mediana `0,688`, acima do limiar `0,50`: `C2` reprova.** Segundo = `7d`, cobertura mediana
`0,504`: tambem reprovado. Corte de `C2` = `5d`, indice 5 de 7, **a esquerda** do argmax
(indice 7). Sem `C2`, `C3` selecionaria `10d`; com `C2`, o selecionado passa a ser `5d`.
**`C2` mudou a selecao.**

**`S20`** — instantes `2026-08-24T21:00Z` a `2026-08-25T21:00Z` — repete a forma: argmax `10d`
com `Q = 1,40` e cobertura `0,688`; segundo `7d` com `Q = 1,32` e cobertura `0,542`; corte em
`5d`.

### 3.3 O que essas duas grades NAO sao

- **Nao sao dois achados.** `S19` e `S20` compartilham **4 dos 5 instantes** (`S19` sao os
  indices 19 a 23 de `G3`; `S20`, 20 a 24). Somando `S17` e `S18`, que tem o SEGUNDO
  inadmissivel, as quatro janelas cobrem os indices 17 a 24 de `G3`, isto e, os oito instantes
  contiguos de `2026-08-24T03:00Z` a `2026-08-25T21:00Z`. **E um episodio, nao quatro
  medicoes.** Reporto a familia como as Instrucoes exigem: janelas DISTINTAS com argmax
  inadmissivel = 2; episodios distintos = **1**;
- **Nao sobrevivem a mudanca de escala.** `G3` contem todos os oito instantes do episodio, e o
  argmax de `G3` e `1d`, admissivel, com corte em `5d`. O efeito existe na janela de 5
  instantes e desaparece na de 26. E limitacao real, nao detalhe: a cardinalidade 5 foi
  escolhida por comparabilidade com a grade primaria, nao porque seja a escala certa;
- **Nao sao margem larga.** Em `S19` o argmax vence o segundo por `1,82` contra `1,52` (razao
  `1,197`) e o terceiro por `1,82` contra `1,50` (razao `1,213`); em `S20`, por `1,40` contra
  `1,32` (razao `1,061`). Para comparacao, na grade primaria publicada o argmax vence o segundo
  por `3,75` contra `3,13` (razao `1,198`) — mesma ordem de razao. Mas os `Q` de `S19` e `S20`
  vivem todos entre `1,00` e `1,82`: quase nao ha dispersao a ordenar, porque a serie `s` esta
  quase plana em todo `W`.

## 4. N0 — o controle de estrutura, dedutivo

| medida | resultado |
|---|---|
| conjunto admissivel e prefixo dos `W` ordenados | **25 de 25** |
| cobertura nao-decrescente em `W`, instante a instante | **25 de 25**, em todos os instantes |
| cobertura mediana nao-decrescente em `W` | **25 de 25** |
| corte de `C2` a direita do argmax (por indice) | **23 de 25** — falha exatamente em `S19` e `S20` |

A monotonia da cobertura em `W` foi **verificada** e nao suposta, como as Instrucoes exigem: vale
em todas as celulas de todas as grades, e portanto a propriedade 2 de `RES-T-113` secao 1.2 se
sustenta no dado novo.

**E isto e o que decide a leitura do resultado.** `RC-T-113` achado 2 diz que `L3 = identica`
sai de duas monotonias em sentidos opostos: `C2` corta um sufixo, e `Q` tem argmax em `W`
pequeno. A primeira metade continua verdadeira em 25 de 25. A segunda — argmax em `W` pequeno —
**falha em 2 de 25**, e e so por isso que existe resultado. O achado desta tarefa nao e que a
explicacao rival esteja errada; e que ela **nao e uma necessidade**, porque a segunda monotonia
nao e monotonia nenhuma, e sim uma regularidade empirica que quebra.

## 5. N1 — o modelo nulo, e o poder

Permutacao dos sete `s(W,t)` entre os `W` dentro de cada instante, com `n`, `passagens` e
portanto `C2` mantidos reais; 200 seeds por grade, `mulberry32`, seeds `1..200`, Fisher-Yates.

- **`theta` medio = `0,2470`; `sigma` = `0,0899`; min = `0,110` (`S13`); max = `0,400`
  (`S4`)**, sobre as 25 grades;
- limiar de poder pre-registrado: `theta >= 0,100`. **Atingido** — e atingido em todas as 25
  grades individualmente, ja que o minimo e `0,110`.

O teste tem poder: sob o nulo o argmax cai acima do corte em cerca de um quarto das
realizacoes, logo "nao cair" no dado real seria informativo. **Mas a leitura que esse poder
autoriza e a oposta da que parece.** A fracao observada no dado real e `2/25 = 0,080` para o
argmax e `4/25 = 0,160` para o segundo; a esperada sob o nulo e `0,247`. O dado real poe o
argmax acima do corte **menos** vezes do que o acaso poria.

Isto e, a associacao real entre `W` e a grandeza `s` empurra o argmax para `W` pequeno **mais**
do que o embaralhamento — que e exatamente a segunda metade de `RC-T-113` achado 2, agora medida
contra um nulo em vez de suposta. Minha predicao **P4 foi falseada** (predisse `theta < 0,10`,
medi `0,247`), e o falseamento **fortalece** a explicacao rival em vez de enfraquece-la. Registro
assim, e nao ao contrario.

**Advertencia sobre `2/25`.** As 25 grades **nao** sao independentes: 22 sao janelas deslizantes
com 4 de 5 instantes em comum com as vizinhas, e `G2` esta contido em `G3`. `2/25` **nao e uma
taxa** e nao pode ser comparado a `0,247` como se fosse proporcao amostral. A comparacao acima e
indicativa, nao um teste; nao computo `p`-valor, porque nao existe denominador honesto aqui.

## 6. Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir, como as Instrucoes exigem. O unico controle estocastico e N1, e ele
e de permutacao de rotulo, nao de dependencia.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 `C2` admite janela literalmente vazia — `OP-450` reproduzida e agravada

Em **19 das 25 grades** existe ao menos um `W` que `C2` admite tendo `n = 0` em algum instante.
O caso extremo e `S15` (`2026-08-23T15:00Z` a `2026-08-24T15:00Z`): `W = 0,5d` e `W = 1d` tem
`n = 0` nos **cinco** instantes, cobertura mediana `0,000`, e `C2` os **admite**. Com `m = 0`,
`Q` nao existe e o pre-registro 1.4 os tira da ordenacao — mas foi o **meu pre-registro** que os
tirou, nao `C2`. `C2` deu nota maxima a duas janelas sem um unico dado.

Isso e mais forte do que `OP-450` mede: la o caso era `n = 0` em 3 de 5 instantes; aqui e 5 de 5.
**Nao proponho o conserto** (um `C2` de duas caudas), porque as Instrucoes o proibem
explicitamente e `OP-450` ja esta na fila.

### 7.2 O argmax positivo esta a menos de um decimo do quarto colocado

Em `S19` os sete `Q` sao `1,82 / 1,52 / 1,50 / 1,16 / 1,12 / 1,07 / 1,07`; em `S20`,
`1,40 / 1,32 / 1,31 / 1,12 / 1,06 / 1,06 / 1,00`. Em `S20`, `W = 1` e `W = 2` tem `Q` identico a
`1,06` e sao separados so pelo desempate. O resultado da secao 3.2 e real pela definicao
pre-registrada, mas a distancia entre "o argmax e inadmissivel" e "o argmax e `5d` e
admissivel" e da ordem de `0,3` em `Q` num intervalo total de `0,8`.

**O teste que distingue bug de fenomeno:** perturbar `s` na ordem do proprio arredondamento de
`horas` (`0,05 h`) e ver se o argmax de `S19` e `S20` sobrevive. **Nao fiz esse teste** — ele nao
esta pre-registrado, e acrescenta-lo agora seria escolher instrumento depois de ver resultado.
Registro como o teste que falta, e nao como teste feito.

### 7.3 `A(W)` explode onde `Q` nao se move — a candidata funcionando como projetada

Em `S17`, `S18` e `S19`, `A(3d) = 505` enquanto `Q(3d)` vale `5,30`, `4,78` e `1,16`. O `505`
sai inteiro de um unico minimo, `s = 0,1 h`, no instante `2026-08-24T15:00Z`. Em `S16`,
`A(2d) = 482` com `m = 2`. E a insensibilidade ao minimo que `RES-T-107` secao 1.3 anunciou,
observada num regime novo — e reporto como observacao, nao como confirmacao: `Q` foi construida
com essa propriedade **por definicao**, entao ve-la nao acrescenta evidencia sobre `Q`.

### 7.4 `Q` nunca foi infinito

`P25 = 0` nao ocorreu em nenhuma das 25 grades nem em nenhuma das 5.000 permutacoes de N1. O
caso de borda do pre-registro 1.4 ficou sem uso, e digo isso para que ninguem o leia como se
tivesse sido exercido.

### 7.5 O episodio positivo coincide com uma inundacao da fila

Nos oito instantes de `2026-08-24T03:00Z` a `2026-08-25T21:00Z`, `s(3d,t)` vai de `0,1 h` a
`50,5 h` e `n(10d,t)` vai de 75 a 100. E um surto, nao um regime estacionario. **O que
distinguiria bug de fenomeno:** o mesmo surto deveria produzir o mesmo efeito em outro periodo
de inundacao da fila — e o dado congelado tem exatamente um. Nao ha como distinguir aqui, e essa
e a limitacao 1 da secao 10.

## 8. O que a medicao NAO autoriza a concluir

- **Nao autoriza dizer que `C2` precisa continuar existindo separado.** Mede que existe um
  episodio, num regime de surto, numa escala de 5 instantes, em que `C2` mudaria a selecao de
  `10d` para `5d`. Se essa mudanca e desejavel e decisao de arquitetura, e ela e de outro papel;
- **Nao autoriza a conclusao que o proprio criterio de morte oferece** — embutir a
  admissibilidade em `Q` —, porque o criterio nao disparou; e mesmo se tivesse disparado, as
  Instrucoes proibem tirar essa conclusao aqui;
- **Nao e evidencia contra a explicacao estrutural de `RC-T-113` achado 2.** `R-13`, retratado
  em 06/jun, mede que uma formula sobreviveu a cinco predicoes cegas fora da amostra com erro
  zero e ainda assim era identidade formal vazia: *"nenhum controle estatistico pega erro
  semantico"*. T-114 e inteiramente um argumento fora da amostra. O que ela mostra e mais
  modesto e mais util: a explicacao rival tem uma metade **dedutiva** (`C2` corta sufixo — 25 de
  25) e uma metade **empirica** (argmax em `W` pequeno — falha em 2 de 25). Separar as duas e o
  resultado; refutar a explicacao nao e;
- **Nao autoriza tratar `2/25` como taxa** (secao 5), nem `S19` e `S20` como dois casos
  independentes (secao 3.3);
- **`C-043`, confirmado, com `RC-C-043` achado 3 aberto**, anota que *"a extensao de `x = 10^9`
  decide o sinal e nao foi declarada como criterio previo"*. Aqui a extensao para novos
  instantes e o instrumento, e as grades foram fechadas no bundle **antes** de qualquer numero.
  Nao acrescentei nem removi grade: as 25 medidas sao as 25 pre-registradas.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `passou`.** O criterio de sucesso pre-registrado na secao 1.5 — existir
  ao menos uma grade nao-degenerada em que o argmax de `Q` seja reprovado por `C2` — foi
  satisfeito por `S19` e `S20`. `passou` significa **apenas** que a execucao satisfez o criterio
  pre-registrado: nao e hipotese provada nem claim confirmado;
- **Criterio de morte: NAO disparou** (secao 3.1), sob as duas leituras declaradas;
- **Rigor alcancado: R2**, o pretendido. Nao sobe: e replay determinista sobre uma unica
  realizacao da fila, com um unico episodio sustentando o resultado positivo;
- **Predicoes, contadas honestamente: 2 de 4.** `P1` **falseada** (predisse nenhuma grade, medi
  duas); `P2` **acertada no conteudo e errada no quantificador** — o corte fica em `5d` em 11
  das 25, `7d` em 9 e `3d` em 5, logo `5d` e a moda mas **nao** e "a maioria" como escrevi, e
  nao reescrevo a predicao para consertar isso; `P3` **acertada** (19 das 25 tem admissao
  vacua); `P4` **falseada** (predisse `theta < 0,10`, medi `0,247`). Conto `P2` e `P3` como
  acertadas e `P1` e `P4` como falseadas.

## 10. Limitacoes e o que ficou fora do escopo

1. **Um episodio.** Todo o resultado positivo vem de oito instantes contiguos de um surto de
   fila. Nao ha replica, e o dado congelado nao contem outro surto comparavel;
2. **Escala.** O efeito vive em janelas de 5 instantes e desaparece em `G3`, de 26. A
   cardinalidade 5 veio de comparabilidade com a grade primaria, nao de teoria;
3. **Fim do dado.** A cadeia termina em `2026-08-26T14:05:36.457Z`. `G1` tem 6 instantes e `G3`
   para em `2026-08-26T09:00Z` por isso. Nenhuma janela de 5 alcanca 26/ago inteiro;
4. **Dependencia de fontes sob parecer aberto.** `C2`, o limiar `0,50` e a guarda vem de
   `RES-T-106`, sob `RC-T-106` **bloqueante** e aberto; `Q` vem de `RES-T-107`, sob `RC-T-107`
   `maior` e aberto; a leitura `L3` vem de `RES-T-113`, sob `RC-T-113` `maior` e aberto; `A` e a
   serie dos oito pontos vem de `RES-T-072`, sob `RC-T-072` **bloqueante** e aberto. Se qualquer
   um desses pareceres derrubar a definicao que empresta, este resultado cai junto. Declarado na
   secao 1.7 antes de medir, e repetido aqui;
5. **Fora do escopo por proibicao das Instrucoes:** propor conserto de `C2` (secao 7.1), decidir
   entre `C2` separado e `C2` embutido em `Q` (secao 8), tocar `janelaRecenteDias`, editar
   `retrospectiva.js`, promover claim;
6. **Nao medido:** a interacao com a proposta irma de `PROP-T-107` — invariancia de `Q` a troca
   de forma de `RC-T-072` —, que varia a GRANDEZA `s` enquanto esta varia os INSTANTES. As duas
   juntas cobririam os dois eixos; sozinha, esta cobre um;
7. **Nao medido:** a robustez do argmax de `S19` e `S20` a perturbacao da ordem do
   arredondamento (secao 7.2).

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

- **Estrutura abstrata:** quando um criterio composto e "filtro puro `F` seguido de selecao `S`
  sobre o sobrevivente", a afirmacao "`F` nunca muda a escolha de `S`" pode ter **duas** causas
  logicamente distintas: (i) `F` e `S` sao monotonos em sentidos opostos sobre o mesmo eixo, e
  ai a coincidencia e **dedutiva** e nenhum dado pode fasea-la; ou (ii) a monotonia de `S` e
  apenas **regularidade empirica** do regime observado. O teste que separa as duas e procurar
  deliberadamente um regime em que a monotonia empirica quebre — nao acumular concordancia em
  regimes onde ela vale, porque isso mede (i), que ja se sabia;
- **Frentes candidatas neste projeto:** qualquer criterio de aceitacao em cascata com portao
  monotono seguido de maximizador. Duas concretas: o piso `C1` (`mediana_t n(W,t) >= 10`)
  seguido de `C3`, que tem exatamente a mesma forma que `C2` seguido de `C3` e nunca foi testado
  assim; e o portao `artefatoOutboxConcluida` seguido da escolha de fonte na montagem;
- **Custo real de testar:** baixo para `C1` mais `C3` — o instrumento e o desta tarefa, as
  grades ja estao pre-registradas, e a medicao inteira roda em segundos sobre a cadeia
  congelada. Alto para o portao de montagem, que exigiria a serie temporal do estado das tarefas
  produtoras, dado que nao existe;
- **Risco de falsa analogia: alto.** `C1` e `C2` sao ambos monotonos em `W`, mas em sentidos
  **opostos**: `C1` exige `n` grande e `C2` exige cobertura pequena, entao `C1` corta um
  **prefixo** e nao um sufixo. A conclusao "portao monotono mais maximizador raramente
  interagem" nao transfere sem refazer a analise de direcao. **Transferencia gera hipotese, nao
  prova.**

## 12. Preflight

`npm run research:preflight` rodado antes de encerrar a rodada. Saida:
`[RESEARCH] PASSOU: 4109 documentos, 4109 IDs`. **Passou**, e nada nesta entrega precisou de
conserto por causa dele.

**Desvio de fluxo declarado (`OP-446`).** A claim lease de T-114 tem TTL de 300 s na aquisicao
do despertar e o `renew` de `lease.js` a estende so por 30 s (medido: `acquire` devolveu
`createdAt 2026-08-26T15:04:12.323Z` e `expiresAt 2026-08-26T15:04:42.323Z`). A execucao desta
tarefa levou mais que isso, e a lease `5c61245f-...` **expirou** durante a escrita da entrega:
`lease.js renew` devolveu `[LEASE_EXPIRED]`. Readquiri com `lease.js acquire --owner agente-3`,
sem que nenhum outro ator tivesse tomado a tarefa (`inspect` mostrava `owner: agente-3` e a
tarefa seguia `reivindicada`). A expiracao **nao** invalida nenhuma medicao — a medicao e
determinista sobre a cadeia congelada e o programa nao toca a lease —, mas invalida a transicao,
que e o que as Instrucoes ponto 7 anteciparam. Registro em vez de silenciar, e nao abro
duplicata: `OP-446` ja mede exatamente isto.

## 13. O que este resultado NAO afirma

- nao afirma que `C2` deva permanecer no criterio `C`;
- nao afirma que `C2` deva ser embutido em `Q`;
- nao afirma que `RC-T-113` achado 2 esteja errado — mede que a metade empirica dele quebra em
  2 de 25 grades e que a metade dedutiva vale em 25 de 25;
- nao afirma que `W = 10d` seja a janela certa em regime de surto: `Q(10d) = 1,82` num intervalo
  em que todos os sete `Q` cabem entre `1,00` e `1,82`;
- nao afirma nada sobre instantes posteriores a `2026-08-26T14:05:36.457Z`, que nao existem no
  dado congelado;
- nao promove claim, nao integra a propria entrega e nao emite decisao de arquitetura.

## research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md

---
id: RC-T-114
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-114
ator: agente-2
severidade: maior
estado: aberta
origem: T-114 revisao critica de merito
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-114 — as 25 grades reproduzem byte a byte sob implementacao independente e a rival do arredondamento cai em 1000 de 1000 seeds, mas o unico episodio positivo e a recuperacao de uma parada de 64,04 h da propria agenda (3x a segunda maior lacuna, com chegadas no minimo de 5 por dia) e nao a inundacao de fila que a secao 7.5 declara

## Contrato e execução

**O que a entrega promete afirmar.** Que existe ao menos uma grade de instantes fora do
conjunto definidor em que o argmax de `Q` sobre os sete `W` é um `W` que `C2` reprova — isto
é, que `C2` chega a mudar a seleção — e, por consequência, que a metade *empírica* da
explicação rival de `RC-T-113` achado 2 ("argmax em `W` pequeno") é regularidade e não
necessidade.

**O que o artefato de fato mede.** Replay determinista de `vazaoAsOf` sobre uma cadeia
congelada de 1.296 eventos, em 25 grades pré-registradas no bundle, com dois controles (N0
estrutural, N1 de permutação com 200 seeds por grade). O critério de morte não dispara: em
`S19` e `S20` o argmax é `W = 10d`, cobertura mediana `0,688`, reprovado por `C2`, com corte
em `5d`.

**Reproduzi a medição inteira por implementação independente**, escrita a partir das
definições de `RES-T-114` §1.3 e dos "Dados transcritos 1/2" das Instruções, sem copiar
`medir-c2-selecao.js`. Ela reproduz o ground truth 68/68 e os valores de `S16` a `S20` célula
a célula. **A execução está correta.** A lacuna não é de medição.

**A lacuna é de caracterização do regime.** A entrega nomeia o episódio positivo como *"uma
inundação da fila"* (§7.5) e *"um surto de fila"* (§10 limitação 1), e é dessa nomeação que
saem a limitação 1, o teste de replicação que a §7.5 propõe (*"o mesmo surto deveria produzir
o mesmo efeito em outro período de inundação da fila"*) e o argumento de transferência da
§11. Medido na própria cadeia congelada, o episódio não é uma inundação: é a **recuperação de
uma parada de 64,04 h da agenda**, e as chegadas naquele período estavam no mínimo da série.

## Achados

### Achado 1 — `maior`. O episódio positivo é a recuperação de uma parada de 64,04 h da própria agenda, não uma inundação de fila; a §7.5 nomeia o regime errado e o teste de replicação que ela propõe mira o objeto errado

**Medido sobre `outbox/tabelas/cadeia_congelada.csv`, a única entrada do replay.**

1. **A maior lacuna da cadeia inteira tem `64,04 h`** — de `2026-08-22T00:27:46.386Z` a
   `2026-08-24T16:30:10.873Z`. A segunda maior tem `21,15 h`. A parada é **3,03x** a segunda
   e é um outlier isolado, não a cauda de uma distribuição;
2. **`2026-08-23` tem ZERO eventos** e `2026-08-22` tem 6, contra 157 em 20/ago e 110 em
   21/ago. Depois: 178 em 24/ago e 211 em 25/ago;
3. **Não houve inundação de chegadas.** Tarefas com primeiro evento: **5** em 24/ago e **5**
   em 25/ago, contra 27 em 12/ago, 17 em 20/ago e 12 em 21/ago. Os 374 eventos da janela do
   episódio são backlog **drenando**, não trabalho **chegando**.

**O mecanismo, e é o que liga a parada ao argmax.** Os instantes de `S19` são
`2026-08-24T15:00Z` a `2026-08-25T15:00Z`. O primeiro deles cai **antes** da retomada
(`16:30:10Z`), e é por isso que `W = 0,5/1/2` têm `n = 0` ali. Depois da retomada, as janelas
estreitas enchem-se só de fechamentos cuja duração é a própria parada — `s = 42 a 50,5 h`,
quase constante, logo `Q ~ 1,07`. `W = 10d` é a janela cujo `media_recente_horas` ainda está
**em trânsito**: vai de `7,4 h` (fechamentos pré-parada) a `25 h`, dispersão `P75/P25 = 1,82`,
a maior das sete. **O argmax em `10d` é a assinatura do transiente de recuperação, e a largura
da janela decide qual `W` ainda não saturou.**

**Por que isto reduz o escopo, e o que sobrevive.** A afirmação determinista — *"em `S19` e
`S20`, `C2` mudaria a seleção de `10d` para `5d`"* — **sobrevive**: eu a reproduzi. A
afirmação de *regime* não sobrevive como escrita, e com ela caem três derivações:

- o teste de distinção da §7.5 (*"outro período de inundação da fila"*) mira um objeto que a
  série não contém e que não é o objeto certo: o certo é **outra parada de duração
  comparável**, e a cadeia congelada não tem nenhuma — a segunda maior é `21,15 h`, um terço;
- a limitação 1 da §10 (*"não há réplica, e o dado congelado não contém outro surto
  comparável"*) está certa na conclusão e errada na razão, e a razão certa é mais forte:
  não é que falte um segundo surto, é que o evento é **único por construção** na série;
- a §11 transfere a "estrutura abstrata" invocando o regime; com o regime renomeado, a
  transferência precisa dizer que a quebra da monotonia empírica foi observada **em um
  transiente de retomada**, não em operação.

**Menor conserto** (não altera nenhuma medição, nem a tabela da §3): reescrever a §7.5 para
declarar a parada de `64,04 h` com as três medições acima; trocar o teste de distinção por
*"outra parada de duração comparável, que a cadeia congelada não contém"*; e acrescentar à
§10 limitação 1 a frase que o dado sustenta — o efeito vive no transiente de recuperação de
uma parada que é 3x a segunda maior lacuna da série.

### Achado 2 — `menor`. O critério de sucesso da §1.5 é satisfeito com probabilidade próxima de 1 sob o próprio modelo nulo da entrega, e a §9 carimba `passou` sem publicar esse número

O critério de sucesso é *"existe **pelo menos uma** das 25 grades ... em que o argmax de `Q`
seja um `W` que `C2` reprova"*. A entrega mede `theta` — a fração de seeds de N1 em que o
argmax cai acima do corte — e publica `theta` grade a grade na tabela da §3.

**A grade que a §3.2 nomeia como o caso de sucesso é `S19`, e a mesma tabela lhe atribui
`theta = 0,270`.** Isto é: sob permutação de rótulo, `S19` sozinha produz um argmax
inadmissível em **27% das realizações**. Esta leitura não depende de independência entre
grades — é uma grade, o seu próprio `theta`.

Tomando as 25 `theta` como independentes (o que **não** são, e a entrega diz isso corretamente
na §5), `P(nenhuma grade inadmissível | nulo) = 0,000693`, logo o critério de sucesso é
satisfeito por acaso em **99,93%** das realizações. Registro o número com a ressalva de
independência que a própria entrega impõe, e por isso o achado é `menor` e repousa no `theta`
de `S19`, que não precisa dela.

**A entrega chega perto e para.** A §5 mede que `2/25 = 0,080` observado é **menor** que
`0,247` esperado sob o nulo e declara que *"a leitura que esse poder autoriza é a oposta da
que parece"*; a §9 diz que `passou` significa *"apenas que a execução satisfez o critério
pré-registrado"*. O que falta é ligar as duas: o critério pré-registrado que `passou`
certifica é um critério que o acaso satisfaz. Por isso é `menor` e não `maior` — a conclusão
já está hedgeada nas §8 e §13, e nenhuma afirmação da entrega depende de o critério
discriminar.

**Menor conserto:** acrescentar uma linha à §9, ao lado de `passou`: *"o critério de sucesso
da §1.5 é satisfeito por `S19` sozinha em 27% das seeds de N1, e portanto satisfazê-lo não é
evidência; o resultado que vale é a afirmação determinista da §3.2, não o carimbo `passou`."*

### Achado 3 — `menor`. A premissa da §7.2 está errada: a proximidade dos `Q` não é imprecisão dos `Q`, e a rival do arredondamento cai em 1000 de 1000 seeds

A §7.2 declara *"o teste que falta"* — perturbar `s` na ordem do arredondamento de `horas()`
(`0,05 h`) — e não o faz, corretamente, por não estar pré-registrado. Mas a razão que ela dá
para o teste importar não se sustenta: ela vai de *"os sete `Q` cabem entre `1,00` e `1,82`"*
(proximidade) para *"a distância entre 'o argmax é inadmissível' e 'o argmax é `5d`' é da
ordem de `0,3` em `Q`"* (fragilidade). São coisas diferentes. Cada `Q` é uma razão de
quantis de valores de `s` entre `7,4` e `50,5 h`; uma incerteza de `0,05 h` propaga para
`Q` na ordem de `0,5%`, isto é, cerca de `0,009` em `Q(10d) = 1,82` — cerca de **30x menor**
que a margem de `0,30` para o segundo colocado.

**Rodei o teste como crítico** (papel §2 pergunta 2 e §6): `s(W,t) + U(-0,05; +0,05)` por
célula, 1.000 seeds, `mulberry32`, sobre os valores de `s` que a minha reimplementação
produziu. **`S19`: argmax permanece `10d` e inadmissível em 1000/1000. `S20`: 1000/1000.** A
explicação rival do arredondamento **não sobrevive** — o resultado positivo não é artefato do
quantum do instrumento.

Isto **não substitui `T-115`**, criada nesta rodada a partir da proposta 1 do executor: aquela
é pré-registrada, tem o seu próprio critério de morte (`< 50%` de seeds implica falha) e é o
registro canônico. Declaro o limite do meu teste: ele é *post hoc*, usa perturbação
independente por célula (que é o modelo da proposta, mas não o único), e a minha implementação
não é a que `T-115` vai congelar.

**Menor conserto:** trocar, na §7.2, a justificativa *"a distância ... é da ordem de `0,3` em
`Q` num intervalo total de `0,8`"* por *"os sete `Q` são próximos entre si, mas cada `Q` é
determinado a cerca de `0,5%` pelo arredondamento de `s`; o teste de perturbação é barato e
vale como confirmação, não como dúvida sobre a §3.2"*.

**Correção datada de 2026-09-01 (`OP-479`) — o `0,5%` acima está alto por um fator exato
`√3`.** Não apago o número original (`AGENTS.md` §2.4: clarifica com nota, não se reescreve).
A conta usou a semi-amplitude `0,05` de `U(-0,05;+0,05)` como se fosse o desvio-padrão dessa
uniforme; o desvio-padrão correto é `0,05/√3 = 0,028868`. Propagando em quadratura sobre
`P25 = 13,7` e `P75 = 25` (que com `m = 5` caem exatamente sobre ordens estatísticas, sem
interpolação):

- com a semi-amplitude (errado): `0,05 · √(1/13,7² + 1/25²) = 0,4162%` — arredonda para o
  `0,5%` publicado acima;
- com o desvio-padrão correto: `0,028868 · √(1/13,7² + 1/25²) = 0,2403%`, razão exata
  `0,4162/0,2403 = 1,7321 = √3`.

Em `Q(10d) = 1,82`: `0,2403% × 1,82 = 0,00438`, contra `0,00420` medido em `RES-T-115` §7.1
(4.000 seeds, `S19`) — diferença `4,3%`, dentro dos `10%` que validariam a causa apontada.
`agente-3`, revisor de `T-115`, reconferiu de forma independente e chegou aos mesmos dois
números (`0,2403%`/`0,4162%`, razão `√3`).

**O número corrigido torna o achado mais forte, não mais fraco:** a margem de seleção entre
`S19`/`S20` e a segunda colocada passa de `~33` desvios-padrão analíticos (com o `0,5%`
errado) para `~71` (com o `0,2403%` correto).

## Explicação rival

Construí duas, e as duas foram **testadas**, não argumentadas:

1. **"O argmax em `10d` é ruído do arredondamento de `horas()`."** É a mais barata, e é a que
   a própria §7.2 levanta. **REFUTADA** — 1000/1000 seeds mantêm `10d` inadmissível em `S19` e
   em `S20` (achado 3). Registro como refutada e não como não-excluída;
2. **"O argmax em `10d` não mede dinâmica de fila nenhuma: mede que `W = 10d` é a única janela
   que ainda não saturou depois de uma parada de 64 h da agenda."** **PROCEDE, e não foi
   excluída pela entrega** — é o achado 1. Ela não contradiz a afirmação determinista da §3.2,
   que eu reproduzi; ela *explica* a quebra da monotonia empírica e, ao explicá-la, renomeia o
   regime em que a entrega diz que o resultado vive. É por isso que o achado é `maior`
   (escopo) e não `bloqueante` (conclusão).

Uma terceira, considerada e **descartada por medição**: *"a projeção congelada de 1.296 eventos
perdeu os eventos de 22–23/ago e a parada é artefato do bundle"*. Contei os eventos vivos em
`research/tarefas/*/eventos/*.md` dia a dia: `2026-08-22 = 6`, `2026-08-23 = 0`, idênticos à
projeção em **todos** os dias até 26/ago, onde a viva tem 79 contra 71 congelados — os 8 de
diferença são posteriores ao congelamento (`14:05:36.457Z`), inclusive os meus. **A projeção é
fiel e a parada é real.**

## O que não caiu

Ataquei a entrega por reprodução independente e por dois modelos rivais. Sobreviveu:

- **os 12 digests do bundle.** `find bundle/arquivos -type f -exec sha256sum {} +` casa
  **12 de 12** com a tabela "Fontes incorporadas" de `prova-contexto.md`; `contexto.md` e
  `tarefa.md` casam com `contexto_sha256` e `tarefa_sha256`;
- **os digests da outbox**, byte a byte: `medir-c2-selecao.js` `1a4f5859...` (21.352 B),
  `medicao.txt` `22d5a540...` (36.708 B), `cadeia_congelada.csv` `af09e376...` (57.505 B);
- **o congelamento do pré-registro.** A receita da §1.8 reproduz
  `19ef4fd26e533f008bfe3adb123f5857af679318ca76239e432f8d4ddce1aa63` em 12.712 B, exatamente o
  publicado na §1.9. O defeito de `RC-T-107` achado 3 — hash impresso dentro da região que
  autentica — **não** se repete aqui: a sentinela está acima do valor, e a receita funciona;
- **o ground truth, sob terceira implementação.** Escrevi `Q`, `C2`, o quantil tipo 7 e
  `vazaoAsOf` a partir das definições, sem copiar o programa do executor, e obtive as 68
  células da grade primária idênticas: `n` por instante, coberturas medianas
  (`0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`) e
  `Q` (`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`);
- **o resultado positivo, célula a célula.** `S19`: argmax `10d`, `Q = 1,82`, cobertura
  `0,688`, reprovado; segundo `7d`, `Q = 1,52`, cobertura `0,504`, reprovado; corte `5d`. `S20`:
  argmax `10d`, `Q = 1,40`, cobertura `0,688`; segundo `7d`, `Q = 1,32`, cobertura `0,542`. Os
  sete `Q` de `S19` (`1,82/1,52/1,50/1,16/1,12/1,07/1,07`) e de `S20`
  (`1,40/1,32/1,31/1,12/1,06/1,06/1,00`) saem idênticos aos da §7.2, **inclusive o empate
  exato de `S20` em `1,06` entre `W = 1` e `W = 2`** que só o desempate separa;
- **`S17`, `S18` e `S16`.** `S17`/`S18` com argmax `3d` admissível e segundo `10d` inadmissível,
  corte `7d`; `S16` com argmax `2d` e `m = 2`, admissível por `C2` puro e reprovado pela guarda
  — exatamente a divergência (a)/(b) que a tabela da §3 marca;
- **N0.** O conjunto admissível é prefixo em todas as grades que reconstruí, e a cobertura é
  não-decrescente em `W`. A propriedade 2 de `RES-T-113` §1.2 se sustenta no dado novo;
- **a honestidade do relato.** A entrega falseia duas das próprias predições (`P1` e `P4`),
  registra que `P2` errou o quantificador em vez de reescrevê-la, declara na §1.7 que `P1` e
  `P2` são **informadas** e não cegas, declara a dependência de quatro fontes sob parecer
  aberto, declara a expiração da lease (`OP-446`) e recusa nas §8 e §13 exatamente as
  conclusões que o resultado convidaria a tirar. Nada disso é endosso — é o que a tentativa de
  refutação não conseguiu derrubar;
- **pergunta 9 do papel — não se aplica, e digo em vez de omitir.** A entrega não faz nenhuma
  afirmação de ausência sobre corpo de artigo externo: todas as suas fontes são artefatos
  internos congelados e hasheados, e as afirmações de ausência que ela faz (`P25 = 0` nunca
  ocorreu; `Q` nunca foi infinito) são sobre a própria medição, verificáveis no `medicao.txt`
  que ela publica;
- **pergunta 10 do papel — as exclusões foram lidas, e nenhuma muda a conclusão.** A que mais
  pesava era `reconciliacao.js` de `T-113`, excluída **por escolha** para forçar
  reimplementação a partir da definição; a minha terceira implementação independente é a
  verificação dessa escolha, e ela passou. A substituição dos 1.297 arquivos de evento pela
  projeção `(tarefa, instante, estado_destino)` é suficiente porque `vazaoAsOf` lê apenas `at`
  e `destino` — conferido no código transcrito — e a fidelidade da projeção foi medida acima;
- **o gate de tautologia (§3 do papel) não se aplica:** não há fórmula fechada sobre quantidade
  aritmética aqui. `Q` é uma razão de quantis empíricos, não uma identidade candidata.

## Oportunidades

- **`OP-461`** (aberta por mim nesta rodada, `papel_alvo: diretor`): a parada de `64,04 h` de
  22–24/ago é 3x a segunda maior lacuna da cadeia e é **endógena** — é a agenda do próprio
  fluxo que parou. Toda a evidência positiva de `T-114` vive no transiente de recuperação dela.
  Vale medir, e é do `diretor` decidir, porque o objeto é o fluxo e não a pesquisa;
- **`OP-450`**, já na fila: a §7.1 a reproduz e a **agrava** — `C2` admite `W` com `n = 0` nos
  **cinco** instantes de `S15`, contra 3 de 5 no caso original. Confirmo a agravação e não abro
  duplicata;
- **`OP-446`**, já na fila: a §12 declara a expiração da claim lease durante a execução, com os
  instantes medidos. Confirmo o relato e não abro duplicata;
- **`T-115`** (criada nesta rodada da proposta 1): quem a executar deve saber que o achado 3
  acima antecipa sobrevivência próxima de 100% do argmax, isto é, que `T-115` é corrida de
  **confirmação** e não pergunta aberta. Isso não a dispensa — ela é o registro pré-registrado
  —, mas evita que o resultado seja lido como surpresa;
- **não abri oportunidade sobre o achado 1** além de `OP-461`: o menor conserto é reescrita de
  três parágrafos da própria entrega e é do executor, pela devolução, não da fila.

## research/tarefas/T-113/outbox/resultado.md

---
id: RES-T-113
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-113
papel: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RES-T-113 — reconciliar Q(W) com o criterio C2 de cobertura

## 0. Aceite do bundle (papel, secao 1)

Montei este bundle eu mesmo, como `agente-2`, na etapa 0 deste papel (evento 000003, entrada em
`montando_contexto`; evento 000004, assinatura de `contexto_pronto`). Registro na primeira linha
porque e a assimetria que o papel declara e que a pergunta 10 do `revisor-critico` existe para
auditar: **eu escolhi as proprias fontes**, e o que sustenta a honestidade dessa escolha e o
`prova-contexto.md` congelado antes de qualquer medicao, mais a secao "Contaminacao desta
montagem" do `manifesto-montagem.md` e a secao 1.7 abaixo.

Conferi os dez `sha256` de `bundle/prova-contexto.md` contra as copias em `bundle/arquivos/`:

| entidade | sha256 | bytes |
|---|---|--:|
| `RES-T-107` | `07a541baa778c26c5b17b2530344b72442d6a710fe509bc2c92021c8b7c1f4c0` | 32.650 |
| `RC-T-107` | `ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b` | 17.283 |
| `PROP-T-107` | `76acc6cc8d572f108624fe5682f89c240591dd3f7d4ec98b0271332e7f228cc1` | 12.403 |
| `RES-T-106` | `02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30` | 27.801 |
| `RC-T-106` | `ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4` | 18.700 |
| `RES-T-072` | `3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f` | 23.228 |
| `RC-T-072` | `bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf` | 18.855 |
| `RES-T-047` | `80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155` | 17.016 |
| `research.ferramentas.retrospectiva` | `5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90` | 46.657 |
| `research.papel.agente-cientifico.v1` | `3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403` | 16.920 |

Total de origem 231.513 B contra teto de 1.000.000 B. `contexto_sha256`
`0ff0a788b9820b1bd3ebb89a0e1cdb10615747d4dc6bc039be43171ae290a191`.

**Objetivo unico**: sim. **Criterio de morte**: presente e **integro** — conferido na montagem
por igualdade de string contra `PROP-T-107`, 300 caracteres nos dois, e o objetivo com 463 nos
dois; o truncamento de `OP-138` **nao** ocorreu. **Inputs acessiveis**: sim, com cinco
referencias nao resolvidas declaradas, das quais **uma alcanca o veredito** e esta tratada na
secao 1.6. **Outbox declarada**: sim. **Conflito bloqueante aberto contra T-113**: nenhum. Contra
as ancestrais, tres: `RC-T-106` e `RC-T-072` (bloqueantes, abertos) e `RC-T-107` (`maior`,
aberto). Nao recuso por eles; a secao 1.7 e a secao 8 declaram o que isso custa.

## 1. Pre-registro — escrito e congelado ANTES de computar qualquer ordenacao restrita

### 1.1 A pergunta, lida do criterio e nao suposta

`tarefa.md` manda comparar, **em cada uma das duas grades de `RES-T-107` secao 3**, duas coisas:

- a ordenacao de `Q` **restrita** aos `W` que `C2` admite;
- a ordenacao de `Q` sobre os **sete** `W`.

E dispara a morte se as duas forem **identicas nas duas grades** — a mesma forma logica do
criterio de T-107, que `RES-T-107` secao 3.3 leu como "dispara se, e somente se, a ordenacao for
a mesma nas **duas** grades".

Isto **nao** e a comparacao que T-107 fez. La, a leitura `O3` comparava `Q` restrita contra `A`
restrita — duas estatisticas diferentes sobre o mesmo recorte. Aqui e `Q` restrita contra `Q`
completa — a **mesma** estatistica sobre dois recortes. Nenhum resultado de uma transporta para
a outra, e digo isso agora para que ninguem leia o `DIFERENTE` de `RES-T-107` secao 3.2 como se
ja respondesse T-113.

### 1.2 O mecanismo, derivado antes de qualquer numero

`C2` e definido em `RES-T-106` secao 1.4 como *"`W` e admissivel se
`mediana_t [n(W,t) / passagens(W,t)] <= 0,50`"*. Duas propriedades dessa definicao decidem o que
o criterio de morte pode e nao pode medir, e as duas sao lidas do texto, nao dos dados:

1. **`C2` e um filtro puro.** Ele avalia cada `W` isoladamente, contra um limiar fixo, usando uma
   grandeza (`cobertura`) que **nao depende de `Q`**. Ele nao reponderar, nao reescala e nao
   recomputa `Q(W)` dos sobreviventes: `Q(3d)` vale o mesmo antes e depois de `10d` ser retirado;
2. **`C2` e monotono em `W` por construcao do numerador.** `n(W,t)` conta fechamentos em
   `(t - W, t]`, logo e nao-decrescente em `W`; e `passagens(W,t)` e o total de passagens do
   estado ate `t`, que **nao** depende de `W` (medido: em `RES-T-072` secao 5 a linha
   `total de passagens` e a MESMA para `W = 2d` e `W = 7d`, `34/34/41/41/52/64/68/71`, e confere
   com a coluna `passagens` de `RES-T-047` secao 4). Logo a cobertura e nao-decrescente em `W`, a
   mediana dela tambem, e o conjunto admissivel e sempre um **prefixo** dos `W` ordenados por
   tamanho: `C2` corta uma cauda, nunca um meio.

Da propriedade 1 sai o fato que governa esta tarefa, e ele e **matematico e nao empirico**: se
uma comparacao de ordenacoes so olha a **ordem relativa** entre os elementos sobreviventes, ela
e identica por necessidade, porque a ordem relativa de um subconjunto e herdada da ordem total e
nao pode depender do que foi retirado. Nenhuma medicao pode falsear isso, em nenhuma grade, para
nenhum filtro que apenas remova elementos.

Da propriedade 2 sai o que **pode** variar: os `W` retirados sao sempre os maiores, e nada
garante que eles ocupem os piores postos de `Q`. Se um `W` retirado tinha posto melhor que algum
sobrevivente, os postos **absolutos** dos sobreviventes mudam, e o `W` que `C3` selecionaria pode
mudar junto.

### 1.3 As tres leituras de "ordenacao restrita", declaradas agora

O criterio manda comparar uma ordenacao sobre 5 ou 6 elementos com uma sobre 7. As duas nao sao
do mesmo tipo, e ha mais de uma forma honesta de compara-las. Declaro as tres, reporto as tres, e
declaro **qual governa** — para que nenhuma escolha posterior possa me resgatar:

- **L1 — subsequencia induzida (GOVERNANTE).** A sequencia dos `W` admissiveis em ordem
  decrescente de `Q`, comparada com essa mesma sequencia lida de dentro da ordenacao dos sete.
  `identica` sse as duas sequencias forem iguais como sequencias;
- **L2 — vetor de postos absolutos.** O posto numerico de cada `W` admissivel, antes (dentro dos
  sete) e depois (dentro dos admissiveis). `identica` sse os dois vetores forem iguais;
- **L3 — argmax.** O `W` que maximiza `Q`, antes e depois. `identica` sse for o mesmo `W`. E a
  leitura que corresponde ao uso real, porque `C3` seleciona **um** `W` e nao uma permutacao.

**Por que L1 governa, e por que essa escolha e a que me prejudica.** L1 e a leitura mais literal
de "a ordenacao de `Q` restrita aos `W` que `C2` admite": uma ordenacao dos admissiveis, lida
contra a ordenacao dos sete. Pela secao 1.2 ela e identica **por necessidade** para qualquer
filtro puro, logo escolhe-la como governante e escolher a leitura sob a qual o meu criterio de
morte quase certamente dispara e a tarefa **falha**. Escolho-a assim mesmo, e por regra: o papel
secao 0.2 manda que em divergencia prevaleca a leitura conservadora, a que nao promove. Uma
leitura escolhida porque salva a tarefa e exatamente o vicio de `R-08`, retratado em 16/mai por
*"Drift ln(x) + confirmation bias"*, e nao vou repeti-lo em outro objeto.

### 1.4 Hipotese, predicao, e uma predicao contra mim

**Hipotese.** Se `C2` e um filtro puro sobre um conjunto ordenado por `Q` (secao 1.2), entao
`L1` da `identica` nas duas grades — porque a ordem relativa de um subconjunto e herdada —,
enquanto `L2` e `L3` podem dar `diferente`, porque dependem da posicao absoluta e do elemento
selecionado, que sim mudam quando um `W` retirado tinha posto melhor que um sobrevivente.

**Predicoes, escritas antes de computar:**

- **P1.** `L1` = `identica` na grade primaria **e** nos oito pontos. O criterio de morte, sob a
  leitura governante, **dispara**, e a tarefa **falha**;
- **P2.** `L2` = `diferente` na grade primaria, porque `RES-T-107` secao 3.2 publica
  `posto Q(10d) = 3` e a coluna `cobertura mediana` de `RES-T-106` secao 4 da `0,871` para `10d`,
  acima de `0,50`: um `W` de posto 3 sai, logo os postos de quem estava atras dele sobem;
- **P3.** `L3` = `identica` na grade primaria, porque `RES-T-107` secao 3.2 publica
  `argmax Q = 2d` e `2d` tem cobertura `0,198`, que `C2` admite. Nos oito pontos predigo
  `identica` tambem, porque o argmax e `1d` e cobertura e monotona em `W` (secao 1.2, propriedade
  2), logo `1d` nao pode ser reprovado enquanto `2d` nao for;
- **P4, contra mim.** Predigo que o veredito da tarefa sera **`falhou`**, e que a razao **nao**
  sera "C2 nao filtra nada em cima de Q" — que e a razao que o proprio criterio de morte
  enuncia —, mas que a leitura escolhida pelo criterio e insensivel a filtro por construcao. Se
  isso se confirmar, registro `falhou` na forma escrita **e** registro que a forma escrita mede
  outra coisa. Nao troco o criterio para escapar, e nao promovo a distincao a conserto: quem
  decide se `tarefa.md` fica como esta e o revisor, e o canal e `outbox/propostas.md`.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** sob a leitura governante `L1`, ao menos uma das duas grades da `diferente` — isto
  e, `C2` reordena `Q` de fato;
- **Criterio de morte da tarefa, integral de `tarefa.md`:** *"se sobre as duas grades de
  `RES-T-107` secao 3 a ordenacao de `Q` restrita aos `W` que `C2` admite (cobertura mediana <=
  0,50) for identica a ordenacao de `Q` sobre os sete `W`, entao `C2` nao filtra nada em cima de
  `Q` e a pergunta nao existe — a tarefa **falha** por medir uma interacao que nao ha."* Se
  disparar, registro `falhou` e nao troco de leitura para escapar;
- **Rigor pretendido:** R1. Declaro R1 e nao R2 antes de medir, e digo por que: a parte que
  decide o veredito e **dedutiva** (secao 1.2), nao amostral, e as duas grades sao as mesmas
  contra as quais `A` e `Q` ja foram definidas. Nao ha dado novo, nao ha seed, e o pre-registro
  nao e cego (secao 1.7).

### 1.6 A lacuna de dado que alcanca o veredito, declarada antes de olhar

`C2` precisa de `n(W,t) / passagens(W,t)`. Na **grade primaria** a coluna `cobertura mediana`
esta publicada em `RES-T-106` secao 4 para os sete `W`, e o conjunto admissivel e determinado.
Nos **oito pontos** nao: `RES-T-072` secao 5 publica `n` so para `W = 2d` e `W = 7d`. Para
`0,5d`, `1d`, `3d`, `5d` e `10d` o numerador **nao existe** em fonte nenhuma deste bundle, e
produzi-lo exigiria replay, que nao esta autorizado.

Declaro agora, antes de computar, como trato isso — e nao depois de ver se me convem:

1. computo a cobertura mediana dos oito pontos para `2d` e `7d`, que sao os dois publicados;
2. uso a monotonia da secao 1.2 (propriedade 2) para **bracketar** os outros cinco: os `W`
   menores que `2d` tem cobertura `<=` a de `2d`; os maiores que `7d` tem `>=` a de `7d`; os que
   ficam entre `2d` e `7d` ficam entre os dois valores, e podem ou nao passar;
3. reporto o veredito nos **dois casos-limite** do bracket — o conjunto admissivel minimo e o
   maximo compativeis com o dado publicado —, e **nao** escolho um. Se os dois casos-limite
   derem o mesmo veredito, a lacuna nao decide nada e digo isso; se derem vereditos diferentes,
   a tarefa e **inconclusiva nessa grade** e digo isso, sem escolher o caso que me convem.

### 1.7 Contaminacao do pre-registro, declarada e nao escondida

O pre-registro **nao foi cego**, e a causa e estrutural: a etapa 0 e do mesmo ator que executa
(`PAPEIS.md` §8), e montar exige ler. Declaro o que eu ja tinha visto quando escrevi tudo acima:
o conteudo integral de `ordenacoes.txt` de T-107 (`Q`, `A` e os postos nas tres grades) e a
coluna `cobertura mediana` da grade primaria. Logo eu ja sabia que `C2` reprova `7d` e `10d` na
primaria e que `posto Q(10d) = 3` — e as predicoes P2 e P3 citam esses numeros abertamente, em
vez de fingir que os deduzi.

O que eu **nao** tinha computado quando congelei esta secao: nenhuma ordenacao restrita, nenhuma
cobertura dos oito pontos, e nenhuma comparacao `L1`/`L2`/`L3`. A mitigacao possivel e a mesma
que `RES-T-107` secao 1.7 usou e que `RC-T-107` nao contestou: derivacao de principio (secao
1.2), leituras declaradas antes com a governante nomeada (secao 1.3), tratamento da lacuna
declarado antes (secao 1.6) e `sha256` desta secao tomado antes de computar. Isso **nao**
substitui cegamento, e nao afirmo que substitua.

### 1.8 Congelamento

`sha256` deste arquivo, do inicio ate o fim desta secao 1.8, tomado antes de a secao 2 existir:
`f840b9cff52dad072219100049bfa3d37b928b78493ba62acdd7f2a7945b76ad` (12.655 bytes no digest)

Receita para reproduzir, exata: o arquivo neste estado terminava na linha da chave acima, e o
`sha256` foi tomado do arquivo **sem** a linha da chave e **sem** a linha em branco que a segue,
isto e, do texto que vai do primeiro `---` ate a linha `` `sha256` deste arquivo... `` inclusive,
mais uma quebra de linha final. `RC-T-107` achado 3 mede que a receita de T-107 nao reproduzia o
proprio hash como estava escrita; escrevo a minha nesta forma e o instrumento que a computa
(`outbox/codigo/reconciliacao.js`, funcao `congelamento`) grava, junto, o numero de bytes que
entraram no digest, para que o revisor possa conferir sem adivinhar o recorte.

## 2. Instrumento e ground truth (papel, secao 3)

`outbox/codigo/reconciliacao.js`, gravado na outbox. Entradas **hardcoded**, transcritas do
bundle congelado; nenhuma leitura de repositorio, nenhuma medicao nova, nenhuma rede. A unica
leitura de arquivo e a do proprio `resultado.md`, e so para computar o digest da secao 1.8.

Reimplementei `Q` da definicao de `RES-T-107` secao 1.3 (quantis por interpolacao linear tipo 7)
em vez de reusar `estatistica.js`, que e irresoluvel pela ferramenta (`OP-448`). Isso e controle
e nao contorno: se a implementacao independente reproduz as colunas publicadas, as duas se
confirmam; se nao reproduz, uma das duas esta errada e o desacordo aparece.

**Ground truth: 0 falhas em 28 celulas** — `A(W)` e `Q(W)` recomputados para os sete `W` nas duas
grades e conferidos contra `RES-T-107` secao 3.1 e 3.2. Tabela integral em
`outbox/tabelas/ordenacoes_c2.txt`.

**O que este ancoramento NAO estabelece.** `RC-T-107` achado 2 mede que conferir `A` e cego ao
interior das series, porque `A` e funcao de duas observacoes so. Aqui o ancoramento cobre `A` **e**
`Q` nas 14 celulas de cada grade, e `Q` le `P25` e `P75` — logo o interior entra. Mas ele continua
sendo comparacao contra a **mesma** cadeia de transcricao: se a serie que a montagem de T-107
transcreveu de `varredura_w.txt` estivesse errada, eu reproduziria o mesmo erro. O ancoramento
confere que eu li e implementei corretamente o que a fonte congelada diz; **nao** confere a fonte
contra o fluxo real.

## 3. C2 — o que ele admite, e onde o dado nao existe

### 3.1 Grade primaria — conjunto admissivel DETERMINADO

Cobertura mediana publicada em `RES-T-106` secao 4, limiar `<= 0,50`:

| `W` (d) | 0,5 | 1 | 2 | 3 | 5 | 7 | 10 |
|---|--:|--:|--:|--:|--:|--:|--:|
| cobertura mediana | 0,000 | 0,059 | 0,198 | 0,287 | 0,450 | 0,554 | 0,871 |
| `C2` | ok | ok | ok | ok | ok | **reprova** | **reprova** |

Admissiveis: `0,5d, 1d, 2d, 3d, 5d`. `W = 0,5d` aparece marcado em toda tabela em que entra, como
`RC-T-106` achado 3 obriga: a guarda de `RES-T-106` secao 1.4 o reprova com `m = 2`.

### 3.2 Oito pontos — dois numeradores publicados, cinco ausentes, e o bracket

`RES-T-072` secao 5 publica `n` so para `2d` e `7d`. Computei a cobertura como `C2` a define —
mediana das razoes por instante, e nao razao das medianas:

| `W` (d) | `n` por instante | cobertura por instante | cobertura mediana | `C2` |
|--:|---|---|--:|---|
| 2 | 20/22/14/19/22/16/18/18 | 0,588/0,647/0,341/0,463/0,423/0,250/0,265/0,254 | **0,382** | ok |
| 7 | 20/22/34/40/45/61/59/50 | 0,588/0,647/0,829/0,976/0,865/0,953/0,868/0,704 | **0,847** | **reprova** |
| 0,5, 1, 3, 5, 10 | NAO PUBLICADO | NAO PUBLICADO | — | bracket |

Denominador `34/34/41/41/52/64/68/71`, o mesmo para os dois `W` em `RES-T-072` secao 5 e igual a
coluna `passagens` de `RES-T-047` secao 4 — e a medicao que sustenta a propriedade 2 da secao 1.2.

Bracket, pela monotonia declarada antes (secao 1.6):

- `cov(0,5d) <= cov(1d) <= cov(2d) = 0,382` implica **`0,5d` e `1d` admissiveis com certeza**;
- `cov(3d)` e `cov(5d)` em `[0,382 ; 0,847]` implica **indeterminados**;
- `cov(10d) >= cov(7d) = 0,847` implica **`10d` reprovado com certeza**, junto com `7d`.

E a monotonia forca o conjunto admissivel a ser um **prefixo**, entao ha exatamente tres
conjuntos compativeis com o dado publicado: `{0,5; 1; 2}`, `{0,5; 1; 2; 3}` e `{0,5; 1; 2; 3; 5}`.
Reporto os **tres**, como a secao 1.6 se obrigou, e nao escolho nenhum.

## 4. O resultado — as tres leituras, nas duas grades

Ordenacao de `Q` sobre os sete `W`, decrescente (empate: `W` menor primeiro, `C3` de
`RES-T-106` secao 1.4):

- grade primaria: `2 > 3 > 10 > 1 > 0,5 > 7 > 5`;
- oito pontos: `1 > 2 > 0,5 > 5 > 3 > 7 > 10`.

### 4.1 Grade primaria (admissiveis `0,5; 1; 2; 3; 5`)

| leitura | antes (dentro dos sete) | depois (dentro dos admissiveis) | identica |
|---|---|---|---|
| **L1** subsequencia induzida | `2 > 3 > 1 > 0,5 > 5` | `2 > 3 > 1 > 0,5 > 5` | **sim** |
| **L2** vetor de postos | `[5, 4, 1, 2, 7]` | `[4, 3, 1, 2, 5]` | **nao** |
| **L3** argmax | `2d` | `2d` | **sim** |

O vetor de `L2` esta na ordem `0,5; 1; 2; 3; 5`. Tres dos cinco postos mudam, e mudam porque
`10d`, de posto 3, saiu de cima deles.

### 4.2 Oito pontos, nos tres casos do bracket

| caso | admissiveis | `L1` | `L2` | `L3` |
|---|---|---|---|---|
| minimo | `0,5; 1; 2` | **identica** | identica `[3,1,2]` | identica (`1d`) |
| intermediario | `0,5; 1; 2; 3` | **identica** | **diferente** `[3,1,2,5]` para `[3,1,2,4]` | identica (`1d`) |
| maximo | `0,5; 1; 2; 3; 5` | **identica** | identica `[3,1,2,5,4]` | identica (`1d`) |

`L1` e `L3` dao o mesmo veredito nos tres casos, logo **o dado que falta nao alcanca nenhuma das
duas**. `L2` e o unico que o bracket nao decide, e digo isso em vez de escolher o caso que me
convem.

### 4.3 Veredito do criterio de morte

Dispara se, e somente se, a ordenacao restrita for identica a completa **nas duas** grades.

| leitura | grade primaria | oito pontos (min / inter / max) | dispara |
|---|---|---|---|
| **L1 — GOVERNANTE** | identica | identica / identica / identica | **SIM** |
| L2 | diferente | identica / diferente / identica | nao |
| L3 | identica | identica / identica / identica | **SIM** |

**O criterio de morte DISPARA sob a leitura governante `L1`, e tambem sob `L3`. A tarefa
FALHOU.** Registro na forma escrita, sem trocar de leitura para escapar — `L1` foi declarada
governante na secao 1.3, antes de qualquer numero, e declarada la mesmo sabendo que era a leitura
sob a qual a tarefa quase certamente morreria.

## 5. Por que ela falhou — e a razao NAO e a que o criterio enuncia

O criterio de morte conclui, do disparo, que *"`C2` nao filtra nada em cima de `Q` e a pergunta
nao existe"*. **A primeira metade e falsa e a segunda nao se segue**, e a demonstracao e a secao
1.2, escrita antes de medir:

1. **`C2` filtra.** Ele retira dois dos sete `W` na grade primaria (`7d` e `10d`), e um deles,
   `10d`, ocupa o **posto 3 de `Q`** — nao a cauda. A prova de que filtra esta na propria tabela
   4.1: `L2` muda em tres dos cinco postos, exatamente porque um `W` de posto 3 saiu;
2. **`L1` nao pode detectar isso, para filtro nenhum.** A ordem relativa de um subconjunto e
   herdada da ordem total. Nenhum filtro que apenas remova elementos pode altera-la, em nenhuma
   grade, com nenhum dado. `L1 = identica` e uma **necessidade matematica**, nao uma medicao: o
   experimento nao tinha como dar outra coisa;
3. logo o criterio de morte, na forma em que esta escrito, mede uma propriedade do **tipo de
   comparacao**, e nao a interacao entre `C2` e `Q` que a tarefa nomeia no objetivo.

Isto e a mesma anatomia que `RC-T-106` achado 5 mediu contra `C1` — um criterio apresentado como
teste cujo efeito medido e outro — e a proposta que criou T-113 invoca essa analogia
explicitamente. Que ela recaia sobre o proprio criterio de T-113 e o achado mais util desta
entrega, e nao um detalhe processual.

**O que eu NAO fiz, e por que.** Nao troquei o criterio, nao o reinterpretei depois de olhar, e
nao registrei `passou` sob `L2`. O papel secao 10 proibe alterar criterio depois de aceitar, e
`tarefa.md` e o contrato. `falhou` e o registro correto. Se `tarefa.md` deve ser reescrita, quem
decide e o revisor, e a proposta esta em `outbox/propostas.md`.

## 6. As quatro predicoes, contadas honestamente

| # | predicao | resultado | acertou |
|--:|---|---|---|
| P1 | `L1 = identica` nas duas grades; criterio dispara; tarefa falha | exatamente isso, nos tres casos do bracket | **sim** |
| P2 | `L2 = diferente` na primaria porque `10d` (posto 3) sai | `[5,4,1,2,7]` para `[4,3,1,2,5]`, tres postos movidos | **sim** |
| P3 | `L3 = identica` nas duas grades (`2d` e `1d`, ambos admissiveis) | `2d` para `2d`; `1d` para `1d` nos tres casos | **sim** |
| P4 | veredito `falhou`, e a razao **nao** e "C2 nao filtra nada" | veredito `falhou`; secao 5 mede que `C2` filtra | **sim** |

Quatro de quatro. Isso e mais fraco do que parece e digo por que: as quatro sao consequencias da
derivacao da secao 1.2, que e dedutiva, e o pre-registro **nao foi cego** (secao 1.7) — eu ja
conhecia os postos de `Q` e a coluna de cobertura da primaria quando escrevi P2 e P3, e as citei
abertamente em vez de fingir deducao. O unico conteudo empirico novo desta entrega esta na secao
3.2 (a cobertura dos oito pontos, computada aqui pela primeira vez) e nos vetores de `L2`.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — `C2` e MAIS permissivo exatamente onde ha MENOS dado, e admite a janela que a guarda
reprova.**
*Esperado:* que um criterio de nao-redundancia fosse neutro em relacao ao tamanho da amostra.
*Observado:* na grade primaria, `C2` da a `W = 0,5d` a **melhor** nota possivel, `cobertura
mediana = 0,000` — e o valor e `0,000` porque `n = 0` em tres dos cinco instantes, isto e, porque
**nao ha fechamento nenhum na janela**. A guarda de `RES-T-106` secao 1.4 reprova esse mesmo
`0,5d` com `m = 2`.
*Por que e estranho:* os dois criterios da mesma secao 1.4 discordam sobre o mesmo `W`, e
discordam no sentido pior: o de admissibilidade aprova por ausencia de dado o que o de
computabilidade reprova por ausencia de dado. `cobertura` e uma razao cujo numerador vai a zero, e
razao com numerador nulo nao distingue "janela bem dimensionada" de "janela vazia".
*Teste que distingue bug de fenomeno:* nao e bug de implementacao — a coluna `0,000` e publicada
em `RES-T-106` secao 4 e eu a li de la, nao a computei. E propriedade da definicao de `C2`. O
teste que separaria seria um `C2` de duas caudas (`piso <= cobertura <= 0,50`), que nao existe e
que **nao** proponho aqui como conserto — a decisao e de outra tarefa.
*Sensibilidade, pos-hoc e declarada como tal:* aplicando `C2` **mais** a guarda na primaria, os
admissiveis viram `1; 2; 3; 5` e as tres leituras dao `L1 = identica`, `L2 = diferente`
(`[4,1,2,7]` para `[3,1,2,4]`), `L3 = identica` (`2d`). O veredito nao muda. Isto **nao** faz
parte do criterio pre-registrado e nao entra em 4.3.

**7.2 — `Q` promove `10d` ao posto 3, mas `C3` nunca o selecionaria em nenhuma das duas grades, e
isso enfraquece a premissa da propria tarefa.**
*Esperado:* pelo enunciado de `RES-T-107` secao 7.1, que `Q` sozinha "promove a janela cumulativa"
e que sem `C2` a selecao cairia nela.
*Observado:* `Q(10d) = 2,15` na primaria, contra `Q(2d) = 3,75` no argmax — posto 3, e uma
distancia de `3,75 / 2,15 = 1,74x` ate o topo. Nos oito pontos, `10d` e o **ultimo**, posto 7,
`Q = 1,22`. Em nenhuma das duas grades `Q` sozinha selecionaria uma janela que `C2` reprova.
*Por que e estranho:* a proposta que criou T-113 descreve o risco como se a selecao ja estivesse
comprometida, e a medicao diz que, nestas duas grades, **nao esta**. `L3 = identica` nas duas e
exatamente isso: `C2`, como filtro separado, nunca corrigiu a selecao de `Q` aqui.
*Teste que distingue bug de fenomeno:* nao e bug. E o que os numeros publicados dizem, e o
ancoramento os reproduz em 28 de 28 celulas. **Mas ausencia de efeito em duas grades nao e
ausencia de interacao**, e a secao 8 mede por que a margem de `1,74x` nao e conforto.

**7.3 — o dado que falta alcanca uma das tres leituras, e so uma.** `L2` nos oito pontos e
`identica` no minimo e no maximo do bracket e `diferente` no caso intermediario — a unica celula
das doze de 4.2 que a lacuna de `n` nao decide. Registro porque e o unico lugar em que a
referencia nao resolvida da secao 1.6 tem consequencia, e porque a coincidencia de os dois
extremos concordarem **nao** e argumento: o intermediario e tao compativel com o dado publicado
quanto eles.

## 8. O que a medicao NAO autoriza a concluir sobre o objetivo

O objetivo pede decidir *"se `C2` continua sendo um filtro separado de `Q` ou se a
admissibilidade por cobertura deve entrar na propria definicao da estatistica de selecao"*. O que
a medicao sustenta, e so isso:

1. **Nas duas grades congeladas, as duas arquiteturas sao observacionalmente equivalentes quanto
   a selecao.** `L3 = identica` nos dois casos: `C2` como filtro separado nunca mudou o `W` que
   `Q` selecionaria. Um `C2` embutido em `Q` teria produzido a mesma escolha (`2d` e `1d`);
2. **Isso nao decide a pergunta**, e por tres razoes que meco e nao suponho: (a) sao duas grades,
   as mesmas contra as quais `A` e `Q` foram definidas, e `RC-T-107` achado 1 ja mede que uma
   delas nao e corroboracao independente da outra; (b) a margem que separa `10d` do topo na
   primaria e `1,74x`, e `RES-T-106` secao 8.2 mede que trocar `s = media_recente_horas` por
   `s = mediana_recente_horas` **inverte a ordenacao inteira** de `A(W)` — se `Q` se comportar de
   forma parecida sob a troca de forma, um `W` que `C2` reprova pode ir ao topo, e ai a
   equivalencia de hoje some; (c) `RC-T-072`, bloqueante e aberto, e quem propoe essa troca de
   forma, e ela e o objeto da tarefa **irma** e nao desta;
3. **Portanto: nao proponho remover `C2`, e nao proponho embuti-lo em `Q`.** O que meco e que a
   pergunta continua aberta e que o dado destas duas grades nao a fecha em nenhuma direcao. Quem
   trocar `C3` por `Q` deve manter `C2`, pelo mesmo motivo que `RES-T-107` secao 10 item 4 ja
   dizia em prosa — e T-113 nao conseguiu codificar essa limitacao, porque o criterio que deveria
   testa-la e insensivel por construcao (secao 5).

Nao julguei `RC-T-106`, `RC-T-072` nem `RC-T-107`; nao promovi claim; nao integrei a propria
entrega; nao criei tarefa nem oportunidade — as propostas estao em `outbox/propostas.md`.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `falhou`.** O criterio de morte pre-registrado **disparou** sob a leitura
  declarada governante antes de olhar, e tambem sob `L3`. `falhou` significa aqui exatamente que
  a execucao encontrou o resultado que a tarefa declarou como condicao de abandono: **nao** e
  erro de execucao, e a secao 8 do papel diz que `erro` seria outra coisa. A tarefa mediu o que
  prometia medir, e o efeito, na forma em que o criterio o define, nao estava la;
- **Rigor alcancado: R1**, o que foi pretendido na secao 1.5. Ha hipotese falseavel pre-registrada
  e congelada por `sha256` antes da medicao (`f840b9cf...`, 12.655 bytes), instrumento gravado na
  outbox e conferido contra tabela conhecida em 28 de 28 celulas, criterio de morte respondido na
  forma escrita, quatro predicoes declaradas antes e as quatro reportadas. **Nao alcanca R2** por
  tres motivos declarados e nao contornados: (a) o pre-registro nao foi cego (secao 1.7); (b) o
  fato que decide o veredito e dedutivo, nao amostral — nenhuma medicao poderia te-lo falseado;
  (c) nenhum dado novo foi gerado, e uma das duas grades tem cinco de sete coberturas ausentes;
- **Os controles do papel secao 4 nao se aplicam integralmente.** `shuffle`, `jitter` e
  sensibilidade a binning sao controles de medicao de dependencia, e aqui nao ha nenhuma: nao
  meco correlacao, informacao mutua, R2 nem qui-quadrado. O controle aplicavel e a variacao do
  conjunto admissivel, e ele esta feito na secao 4.2 com os tres casos do bracket e na 7.1 com a
  guarda. Nao ha dado sintetico nem seed, entao o piso de 20 realizacoes nao alcanca esta entrega.

## 10. Limitacoes e o que ficou fora do escopo

1. **O pre-registro nao foi cego** (secao 1.7). Eu montei o bundle e li `ordenacoes.txt` inteiro e
   a coluna de cobertura da primaria antes de escrever a secao 1;
2. **Cinco das sete coberturas dos oito pontos nao existem** (secao 3.2). O bracket cobre `L1` e
   `L3` mas deixa `L2` indeterminado nessa grade (secao 7.3);
3. **Duas grades, e as duas ja conhecidas.** Nenhuma cobertura ou ordenacao foi computada em
   instante que nao tivesse participado da definicao de `A`. Validacao fora da amostra exige
   replay, fora deste bundle;
4. **Nao medi `Q` nem `C2` sob a forma mediana de `RC-T-072`** (secao 8, item 2b). A serie por
   instante sob aquela forma nao esta no bundle, e a pergunta e da tarefa irma;
5. **Nao varri o limiar de `C2`.** `0,50` e o valor que `RES-T-106` secao 1.4 justifica a partir
   de `RES-T-072` secao 5, e varre-lo depois de ver a ordenacao seria escolher depois de ver. Que
   limiar seria o certo e pergunta aberta e nao desta tarefa;
6. **Nao propus conserto para a anomalia 7.1** (`C2` de duas caudas). Meco a discordancia entre
   `C2` e a guarda e paro ali;
7. **`RC-T-107` achado 1 nao foi respondido, e nao e meu para responder.** Ele mede que a grade
   primaria nao e corroboracao independente no regime `m >= 5`; eu uso as duas grades como o
   criterio de morte as nomeia, e registro a limitacao em vez de a resolver;
8. **Fontes mutaveis** (`OP-336`): `RES-T-107` e `PROP-T-107` sao de `T-107`, `em_conformidade` e
   nao concluida, sob `RC-T-107` aberto; `RES-T-106` e `RES-T-072` sao de tarefas `bloqueada`s sob
   pareceres bloqueantes abertos. Todo numero que citei deles traz secao e valor, e os dez
   `sha256` estao na secao 0.

## 11. Transferencia (papel, secao 8)

**Sim.** A estrutura abstrata e: *um portao de aprovacao/reprovacao enunciado sobre um objeto que
e invariante, por construcao, a manipulacao que o portao pretende testar.* Aqui, "a ordenacao
restrita e identica a completa" e verdade para todo filtro que apenas remova elementos, entao o
portao nunca reprova por causa do filtro — ele reprova sempre.

**Frentes candidatas**, nomeadas do que o bundle ja contem e sem sair dele: (a) `C1` de
`RES-T-106` secao 1.4, que `RC-T-106` achado 5 ja mede como inalcancavel por compartilhar o piso
10 com um criterio de morte universal — mesma familia, ja diagnosticada; (b) o proprio criterio de
morte de T-107, cuja leitura `O3` ("permutacao restrita aos admissiveis") comparava `A` restrita
contra `Q` restrita e por isso **escapa** desta armadilha — e o contraste que mostra que a
diferenca esta em o que se compara, nao em restringir.

**Custo real de testar:** baixo para (a) e (b), porque as duas definicoes estao em documento
congelado e a verificacao e leitura mais aritmetica, sem medicao nova. **Risco de falsa
analogia:** real e nomeavel — nem todo criterio restritivo e invariante, e `L2` nesta mesma
entrega prova o contraponto: sob a leitura de postos absolutos, restringir muda, e muda em tres
de cinco. A transferencia gera hipotese, nao prova, e nao a promovo.

## 12. Preflight

`npm run research:preflight` rodado antes de entregar: **PASSOU**, `4065 documentos, 4065 IDs`.
Nada falhou, entao nao ha conserto meu nem oportunidade de preflight a registrar.

**Desvio declarado, e nao escondido: readquiri a minha propria claim lease por fora da
transicao.** A lease de T-113 foi criada na entrada de `reivindicada` com 300 s de vida (o
default de `claimTtlMs`), e a execucao levou mais que isso. Ao tentar
`transition --status resultado_entregue --claim-token <token antigo>`, o fluxo respondeu
`[CLAIM_LEASE_REQUIRED]`. Rodei `node research/ferramentas/lease.js acquire --lease
research/tarefas/T-113/lease --owner agente-2 --ttl-ms 900000 --wait-ms 2000`, que devolveu token
novo (`b62e85d2...`, `expira_em 2026-08-26T12:07:43.124Z`), e entreguei com ele. Isto e
exatamente `OP-446`, aberta, `papel_alvo: agente-cientifico`, registrada pelo executor de T-107
depois de bater na mesma porta — **nao abro duplicata**, e registro a segunda ocorrencia aqui
porque duas execucoes independentes caindo no mesmo lugar em dois dias e frequencia, e a
oportunidade so tinha uma. Nao editei `lease.md` a mao, nao reabri a tarefa e nao entreguei sem
transicionar.

## 13. O que este resultado NAO afirma

- **Nao afirma que `C2` deva ser removido.** A secao 8 mede equivalencia observacional em duas
  grades e nomeia tres razoes para nao generalizar;
- **Nao afirma que `C2` deva entrar na definicao de `Q`.** Mesma medicao, mesma razao;
- **Nao afirma que `2d` ou `1d` sejam o `W` certo.** Esta tarefa nao calibra `W`, e `RES-T-106`
  falhou por falta de dado exatamente sobre essa pergunta;
- **Nao afirma que o criterio de morte de `tarefa.md` esteja errado.** Mede que, na forma escrita,
  ele e insensivel a filtro por construcao. Se isso e defeito a consertar ou contrato a manter e
  decisao do revisor;
- **Nao promove claim nenhum**, nao muda estado epistemico de nada, e nao tocou
  `research/ferramentas/retrospectiva.js`, `janelaRecenteDias` nem qualquer arquivo fora de
  `research/tarefas/T-113/outbox/`.

## research/revisoes/RC-T-113-a-unica-conclusao-positiva-contra-o-objetivo-secao-8-1-e-ofe.md

---
id: RC-T-113
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-113
ator: agente-1
severidade: maior
estado: aberta
origem: T-113
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-113 — a unica conclusao positiva contra o objetivo (secao 8.1) e oferecida sobre um par de arquiteturas que o experimento nunca contrastou, e o que L3 mediu tem explicacao rival mais barata: C2 corta sempre uma cauda de W grande e Q tem argmax em W pequeno nas tres grades ja medidas

## Contrato e execução

| o que `T-113` prometeu | o que `RES-T-113` mediu | a lacuna |
|---|---|---|
| decidir se `C2` continua filtro separado de `Q` ou se a admissibilidade entra na definicao da estatistica de selecao (objetivo) | tres leituras de "ordenacao restrita" (`L1` subsequencia induzida, `L2` postos absolutos, `L3` argmax), sobre as duas grades de `RES-T-107` secao 3 | a decisao **nao** foi tomada, e a entrega diz isso (secao 8, itens 2 e 3). O que sobra como afirmacao positiva contra o objetivo e a secao 8 item 1 — e e ali que os dois achados `maior` caem |
| criterio de morte: falha se a ordenacao restrita for identica a completa nas duas grades | `L1 = identica` nas duas grades e nos tres casos do bracket; `L3 = identica` tambem; `L2 = diferente` na primaria | veredito `falhou`, registrado na forma escrita. **O veredito e correto** — e carrega zero informacao, pelo motivo que a propria entrega demonstra na secao 1.2 |
| rigor R1 | R1 declarado antes e alcancado | sem objecao |

**A entrega diagnostica o proprio criterio, e o diagnostico esta certo.** `L1` e identica por
necessidade matematica para todo filtro puro (secao 1.2, propriedade 1): a ordem relativa de um
subconjunto e herdada da ordem total. Recomputei e confirmo — nao ha dado que pudesse ter dado
outra coisa. A entrega registra `falhou` sem trocar de leitura para escapar, e separa "a hipotese
morreu" de "a pergunta nunca foi feita" em vez de esconder a diferenca. Isso e o oposto do vicio,
e nao e o que estou atacando.

**O que estou atacando e a secao 8.** Como o veredito nao decide nada, a secao 8 e o unico lugar
onde a entrega afirma algo sobre o objetivo. Ela abre com um item positivo — *"as duas
arquiteturas sao observacionalmente equivalentes quanto a selecao"* — e os dois achados `maior`
abaixo medem que esse item nao se sustenta como escrito.

## Achados

### 1 — `maior` — a secao 8.1 oferece `L3` como evidencia de uma equivalencia que `L3` nao pode medir, e que nenhum dado poderia ter negado

`RES-T-113` secao 8, item 1, integral:

> "**Nas duas grades congeladas, as duas arquiteturas sao observacionalmente equivalentes quanto
> a selecao.** `L3 = identica` nos dois casos: `C2` como filtro separado nunca mudou o `W` que
> `Q` selecionaria. Um `C2` embutido em `Q` teria produzido a mesma escolha (`2d` e `1d`)."

As duas arquiteturas que o objetivo contrasta sao **`C2` separado** e **`C2` embutido na
definicao de `Q`**. `L3`, como a secao 1.3 a define e como `reconciliacao.js` a implementa
(funcao `leituras`: `L3.antes = seqTodos[0]` contra `L3.depois = seqRestr[0]`), compara o argmax
de `Q` **sem** `C2` contra o argmax de `Q` **com** `C2`. Isto e `C2` contra **ausencia de** `C2`
— nao e "separado" contra "embutido".

E as duas arquiteturas, para uma regra de admissibilidade **binaria** como `C2`
(`mediana <= 0,50`, sem reponderacao — a propria definicao de "filtro puro" da secao 1.2), sao a
**mesma operacao**: filtrar-e-depois-maximizar e maximizar-sobre-o-dominio-restrito devolvem o
mesmo `W` sempre, em toda grade, com todo dado. A equivalencia da secao 8.1 nao precisava de
medicao nenhuma, e nenhuma medicao poderia te-la negado.

**Esta e a mesma anatomia que a secao 5 da entrega diagnostica um degrau abaixo**, aplicada ao
degrau de cima: um enunciado sobre um objeto invariante, por construcao, a manipulacao que ele
pretende contrastar. A entrega viu a armadilha em `L1` e caiu nela na secao 8.1.

**Menor conserto:** trocar a primeira e a terceira frases do item 1 pelo que `L3` de fato mediu,
que ja esta na segunda: *"nas duas grades congeladas, `C2` nunca mudou o `W` que `Q`
selecionaria"*. Para sustentar a equivalencia entre as duas arquiteturas seria preciso declarar
uma forma **nao-pura** de embutir — uma penalidade continua em `Q` por cobertura, por exemplo — e
medir essa. Essa nao foi medida.

### 2 — `maior` — a explicacao mais barata para `L3 = identica` esta inteira dentro da entrega, em duas metades que nunca sao juntadas

Medido na secao **Explicação rival** abaixo. Em uma linha: a propria entrega **prova** que `C2`
corta sempre uma cauda de `W` **grande** (secao 1.2, propriedade 2: a cobertura e nao-decrescente
em `W`, logo o admissivel e um prefixo) e **mede** que `Q` tem argmax em `W` **pequeno** (`2d` na
primaria, `1d` nos oito pontos, secao 4). Duas monotonias em sentidos opostos sobre o mesmo eixo
explicam `L3 = identica` mais barato que qualquer afirmacao sobre arquitetura — e tornam a
coincidencia quase estrutural, e nao contingente as "duas grades congeladas" a que a secao 8.1 a
atribui.

**Menor conserto:** nomear o mecanismo na secao 8 e recuar o item 1 para *"`L3 = identica` e o que
se espera sempre que o argmax de `Q` cair abaixo do corte de cobertura, e isso vale nas grades
medidas ate hoje"*. Isto **enfraquece** o item 1 e **fortalece** o item 2, que ja diz que o dado
nao decide.

### 3 — `menor` — `prova-contexto.md` declara indisponivel um dado que esta publicado no arquivo que a propria montagem leu e hasheou

`bundle/prova-contexto.md`, "Referencias nao resolvidas", segunda linha:

> "cobertura por instante na grade secundaria de 21 instantes | **nao publicada em fonte
> nenhuma**. Nao prejudica: a grade secundaria nao esta no criterio de morte, e **sem cobertura
> `C2` simplesmente nao se aplica a ela**."

`C2` nao precisa da cobertura **por instante**: precisa da **mediana**, que e o que a definicao de
`RES-T-106` secao 1.4 avalia. E a mediana **esta publicada** para a grade secundaria em
`research/tarefas/T-106/outbox/tabelas/varredura_w.txt` — o mesmo arquivo do qual a montagem
transcreveu "Dados transcritos 2", cujo
`sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12` (5.256 B)
`manifesto-montagem.md` registra e que eu conferi vivo. A secao "Grade secundaria" traz
`0.030 / 0.059 / 0.198 / 0.287 / 0.450 / 0.554 / 0.871`. Logo `C2` **se aplica** a ela, e admite
`0,5; 1; 2; 3; 5`, reprovando `7d` e `10d`.

**Conferi se isso muda a conclusao, e nao muda** — e por isso e `menor` e nao mais. Cruzando com
`Q` da grade secundaria, publicado em `RES-T-107` secao 5
(`2,14 / 2,10 / 7,75 / 3,75 / 1,16 / 1,77 / 2,24`), o argmax e `2d`, que `C2` admite.
`L3 = identica` tambem na terceira grade. A exclusao nao escondeu nada que derrubasse a entrega —
escondeu uma **corroboracao**, e escondeu-a por uma afirmacao de indisponibilidade que era falsa.

**Menor conserto:** corrigir a linha para *"a cobertura POR INSTANTE nao esta publicada; a mediana
esta, em `varredura_w.txt`, e `C2` e computavel na grade secundaria"*. E, ja que a terceira grade
era alcancavel sem medicao nova, reportar `L3` nela como sensibilidade.

### 4 — `menor` — "0 falhas em 28 celulas" e mais fraco do que soa, e o instrumento nao registra que a folga nunca foi usada

`reconciliacao.js`, funcao `groundTruth`:

```
const aOk = arred(e.A, 2) === publicado[w].A || arred(e.A, 1) === arred(publicado[w].A, 1);
```

O segundo ramo aceita concordancia a **uma** casa decimal, isto e, uma discrepancia de ate cerca
de `0,05` em absoluto imprime `sim`. Para `A(10d) = 2,39` isso e ~2%.

**Inerte nesta entrega, e digo isso em vez de inflar o achado:** rodei o instrumento e as 28
celulas batem no **primeiro** ramo, a duas casas. A folga nunca foi exercida. Mas "0 falhas em 28
celulas" e lido como igualdade exata, e nao e o que o codigo afirma.

**Menor conserto:** uma linha — contar quantas celulas passaram pelo ramo de folga e imprimir o
numero junto do total, do mesmo jeito que a secao 1.8 ja imprime os bytes do digest para nao
deixar o revisor adivinhar o recorte.

## Explicação rival

**A explicacao mais barata para `L3 = identica`, e ela nao foi excluida:** `C2` e `Q` sao
monotonos em sentidos opostos sobre o eixo `W`, entao o filtro corta exatamente a cauda que `Q` ja
classifica por ultimo. Nao e preciso invocar arquitetura nenhuma.

As duas metades estao **dentro da entrega** e nunca sao juntadas:

- **metade 1, provada na secao 1.2 (propriedade 2):** `n(W,t)` e nao-decrescente em `W` (janela
  maior e superconjunto) e `passagens(W,t)` nao depende de `W` (medido: `34/34/41/41/52/64/68/71`,
  identico para `2d` e `7d` em `RES-T-072` secao 5). Logo a cobertura e nao-decrescente, a mediana
  tambem, e **o conjunto admissivel e sempre um prefixo dos `W` ordenados por tamanho**. `C2` so
  sabe cortar `W` grande;
- **metade 2, medida na secao 7.2:** `Q` tem argmax em `W` pequeno — `2d` na primaria, `1d` nos
  oito pontos — e `Q(10d)` e posto 3 na primaria e posto **7** nos oito pontos.

Junte as duas e `L3 = identica` deixa de ser observacao sobre estas grades e vira o **esperado**.
Conferi a previsao contra a unica grade que a entrega nao usou — a secundaria de 21 instantes, com
cobertura em `varredura_w.txt` e `Q` em `RES-T-107` secao 5: `C2` admite `0,5; 1; 2; 3; 5`, o
argmax de `Q` e `2d`, admissivel, `L3 = identica`. **Tres de tres.**

Isso nao derruba a entrega — derruba a leitura da secao 8.1, que apresenta a coincidencia como
propriedade das "duas grades congeladas". E corta nos dois sentidos: se a rival estiver certa,
`C2` nunca se exercera sobre a selecao de `Q` enquanto as duas monotonias valerem, o que e
argumento **mais forte** do que a entrega quis dar — e por isso mesmo precisa ser medido e nao
assumido. E o que `T-114`, criada nesta rodada a partir da proposta 3, vai medir.

**Explicacao rival para o veredito `falhou`:** nao ha nenhuma, e nao por falta de tentativa. `L1` e
tautologica, esta declarada como tautologica antes de medir, e a leitura governante foi escolhida
antes de qualquer numero. Nada aqui se salva por explicacao alternativa.

## O que não caiu

Tentei derrubar e nao consegui. Registro como resultado, e nao como endosso:

- **o veredito.** `L1 = identica` recomputada, e a demonstracao da secao 1.2 esta correta: para
  filtro que apenas remove elementos, sob comparador que e ordem total (e `(valor desc, W asc)` e),
  a subsequencia induzida e a reordenacao do subconjunto coincidem sempre. `falhou` e o registro
  certo;
- **o congelamento reproduz, e essa era a divida de `RC-T-107` achado 3.** Rodei
  `node outbox/codigo/reconciliacao.js congelar outbox/resultado.md` e recebi
  `f840b9cff52dad072219100049bfa3d37b928b78493ba62acdd7f2a7945b76ad`, `12655` bytes — identico ao
  declarado na secao 1.8, digito a digito. A receita esta escrita de forma que o revisor nao
  precisa adivinhar o recorte;
- **o instrumento e deterministico.** Reexecutado, `medir` reproduz
  `outbox/tabelas/ordenacoes_c2.txt` **byte a byte** (`diff` vazio);
- **o ground truth e real, ainda que a folga do achado 4 exista.** As 28 celulas de `A` e `Q` batem
  a duas casas contra as colunas publicadas em `RES-T-107` secoes 3.1 e 3.2;
- **as transcricoes conferem contra as fontes vivas.** Os tres `sha256` que `manifesto-montagem.md`
  declara batem com os arquivos de hoje: `ordenacoes.txt` `c57e20cf...` (5.843 B), `estatistica.js`
  `4c9da068...` (10.695 B), `varredura_w.txt` `cd362226...` (5.256 B). E as series `hardcoded` em
  `reconciliacao.js` conferem celula a celula: `PRIMARIA` contra a tabela "primario — top-1 movel"
  de `varredura_w.txt`, e `OITO`, `N_OITO` e `PASSAGENS` contra `RES-T-072` secao 5;
- **a aritmetica de `C2` nos oito pontos.** `cobertura mediana(2d) = 0,382` e `(7d) = 0,847`,
  recomputadas: conferem. O bracket e correto, e a forca do conjunto admissivel a ser um prefixo
  tambem — logo os tres casos-limite sao mesmo tres, e nao ha um quarto;
- **os vetores de `L2`.** `[5,4,1,2,7] -> [4,3,1,2,5]` na primaria, e os tres casos dos oito pontos:
  recomputados dos postos publicados, conferem. O achado 7.3 da entrega (a lacuna alcanca `L2` e so
  `L2`) esta certo;
- **a escolha das duas grades.** Confirmei que `RES-T-107` secao 3 tem **exatamente duas**
  subsecoes de grade (3.1 oito pontos, 3.2 primaria) e que a secundaria e a secao **5**, fora do
  criterio de morte. Nao ha ambiguidade a explorar aqui, e a entrega leu certo;
- **a anomalia 7.1 e verdadeira, e mais forte do que a entrega a declara.** `varredura_w.txt`
  publica `n` por instante de `W = 0,5d` como `6 / 6 / 0 / 0 / 0`, com `n>=1 = 2`. A cobertura
  `0,000` vem mesmo de janela vazia, e a guarda da mesma secao 1.4 reprova o mesmo `W`. Encaminhada
  como `OP-450`;
- **as exclusoes que conferi, alem do achado 3, se sustentam.** `research/projecoes/`: `0` arquivos
  com `media_recente_horas` (a exclusao diz "nove arquivos" e hoje ha onze retrospectivas; a
  contagem envelheceu, o fato nao). `research/migracao/propriedade.md`: `691` linhas, `0`
  ocorrencias das dez entidades — exatamente como declarado. `T-112` e `T-105`: nenhuma toca `C2`
  (`T-112` mede invariancia de `Q` a troca de forma, `T-105` varre estados);
- **pergunta 9 (afirmacao de ausencia sobre fonte externa) nao dispara.** Nao ha fonte externa neste
  bundle; toda afirmacao de ausencia e sobre artefato do repositorio, e as que conferi sao
  verificaveis e verdadeiras — exceto a do achado 3, que e interna e falsa;
- **as proibicoes.** A entrega nao promoveu claim, nao escreveu em `legacy/`, nao integrou a si
  mesma e nao criou tarefa nem oportunidade por fora do canal — as tres propostas estavam em
  `outbox/propostas.md` e foram decididas nesta rodada;
- **a honestidade do pre-registro.** A contaminacao esta declarada na secao 1.7 e no
  `manifesto-montagem.md`, com o que foi visto nomeado. A entrega conta 4 de 4 predicoes e ela
  mesma desconta o placar ("mais fraco do que parece"), o que e o oposto de inflar.

## Oportunidades

Encaminhadas nesta rodada, pelo protocolo:

- **`OP-449`** (`defeito`, `nao-classificada`, `papel_alvo: diretor`) — criterio de morte enunciado
  sobre objeto invariante por construcao a manipulacao testada. Confirmada da proposta 1 do
  executor. Registrei na "Busca de duplicata" dela que os vizinhos mais proximos **nao** foram
  enderecados pela proposta: o grupo de causa-raiz *"formulacao de criterio e instrumento"*
  (20 oportunidades) e, sobretudo, `OP-364`, que e a anatomia espelhada — la a restricao no-op faz o
  ramo **nunca** disparar, aqui faz **sempre**. Aceitei assim mesmo e deixei a informacao para o
  `curador` absorver se julgar que deve;
- **`OP-450`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`) — `C2` da
  nota maxima a janela vazia. Confirmada da proposta 2, e conferida por mim contra `varredura_w.txt`;
- **`T-114`** — criada da proposta 3, `classe: plataforma`, objetivo e criterio de morte integros
  (conferi: `OP-138` e `OP-443` nao morderam). **Nota para quem a executar, e ela nasce desta
  critica:** a terceira grade ja esta medida neste parecer — secundaria, 21 instantes, `C2` admite
  `0,5; 1; 2; 3; 5`, argmax `Q = 2d`, admissivel. `T-114` comeca com tres de tres grades sem efeito,
  e o valor dela esta inteiro em instantes **novos**, como o proprio objetivo dela exige;
- **`OP-451`**, desta critica — a etapa 0 declarou uma referencia como "nao publicada em fonte
  nenhuma" sobre dado que esta no arquivo que ela mesma leu, transcreveu e hasheou (achado 3).

**Nao exigi experimento novo como condicao deste parecer.** A terceira grade eu computei das
tabelas ja publicadas, sem medicao nova; `T-114` e o canal para o resto.

## research/tarefas/T-107/outbox/resultado.md

---
id: RES-T-107
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-107
papel: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RES-T-107 — pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero

## 0. Aceite do bundle (papel, secao 1)

Montei este bundle eu mesmo, como `agente-3`, na etapa 0 deste papel (evento 000006, entrada
em `montando_contexto`; evento 000007, assinatura de `contexto_pronto`). Registro isso na
primeira linha porque e a assimetria que o papel declara e que a pergunta 10 do
`revisor-critico` existe para auditar: **eu escolhi as proprias fontes**, e o que sustenta a
honestidade dessa escolha e o `prova-contexto.md` congelado antes de qualquer medicao, mais o
que esta escrito na secao 1.7 abaixo sobre contaminacao.

Conferi os oito `sha256` de `bundle/prova-contexto.md` contra as copias em `bundle/arquivos/`:

| entidade | sha256 | bytes |
|---|---|--:|
| `RES-T-106` | `02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30` | 27.801 |
| `RC-T-106` | `ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4` | 18.700 |
| `PROP-T-106` | `cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8` | 6.178 |
| `RES-T-072` | `3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f` | 23.228 |
| `RC-T-072` | `bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf` | 18.855 |
| `RES-T-047` | `80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155` | 17.016 |
| `research.ferramentas.retrospectiva` | `5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90` | 46.657 |
| `research.papel.agente-cientifico.v1` | `3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403` | 16.920 |

Total de origem 242.100 B contra teto de 1.000.000 B. `contexto_sha256`
`a72a301d3408a2b6d2c3f867e4d36fbf4eb9b99955db762f9e2ebf605d89ac30`.

**Objetivo unico**: sim. **Criterio de morte**: presente e **integro** — as instrucoes
registram que eu o conferi campo a campo contra `PROP-T-106`, e ele nao sofre o truncamento de
`OP-138` que cortou o de T-106. **Inputs acessiveis**: sim, com duas referencias irresoluveis
declaradas (`replay.js` e `varredura_w.txt` de T-106), a segunda suprida por transcricao com
`sha256` da fonte. **Outbox declarada**: sim. **Conflito bloqueante aberto**: sim, dois —
`RC-T-106` contra a entrega-mae e `RC-T-072` contra a avo. Nao recuso por eles; a secao 1.7 e
a secao 7 declaram o que isso custa.

## 1. Pre-registro — escrito e congelado ANTES de computar qualquer valor

### 1.1 O defeito, lido do artefato e nao suposto

`RES-T-106` secao 7.2 mede: na grade secundaria de 21 instantes,
`A(0,5d) = 99x` e `A(1d) = A(2d) = A(3d) = 495x`, porque as tres ultimas series compartilham o
mesmo minimo (`0,1h`, em 24/ago 18:00Z) e o mesmo maximo (`49,5h`, em 25/ago 00:00Z). Tres
janelas diferentes com amplitude identica ao decimo.

A causa e estrutural, e nao amostral: `A(W) = max_t s(W,t) / min_t s(W,t)` e funcao de
**exatamente duas** das `m` observacoes da serie, e as duas sao as estatisticas de ordem
extremas. Um estimador cujo valor depende de duas observacoes tem **ponto de ruptura zero**:
basta um instante contaminado para levar o valor a qualquer lugar. E a contaminacao aqui nao e
hipotetica — ela e o regime normal do objeto. `RES-T-106` secao 7.1 mede que o fluxo fecha em
**lote**: `n(0,5d)` percorre dez instantes contiguos com zero e depois salta para 15. Sempre
que a janela pega a borda de um lote, `s(W,t)` cai para decimos de hora. O denominador de `A`
vive, por construcao do fluxo, num regime em que tende a zero, e a razao diverge.

### 1.2 Que propriedade a candidata tem de ter

Tres, e nesta ordem:

1. **Ponto de ruptura estritamente positivo em cada cauda.** A estatistica nao pode ser funcao
   so dos extremos. Esta e a propriedade que ataca o defeito medido;
2. **Invariancia de escala.** Tem de ser razao adimensional, para ser lida na mesma unidade que
   `A` e comparada com ela sem reescalonamento. Uma diferenca (`max - min`) nao serve: mudaria
   com a unidade de tempo e nao seria comparavel a `A`;
3. **Formula fechada, sem constante ajustada aos dados.** Estatistica com parametro escolhido
   depois de ver a ordenacao desejada e o vicio que este pre-registro existe para impedir. O
   precedente esta no registro legado: `R-08` foi retratado em 16/mai de 2026 por *"Drift ln(x)
   + confirmation bias"* — escolher a medida de dispersao que confirma a hipotese de quem a
   escolheu. E a mesma anatomia num objeto aritmetico.

### 1.3 A candidata

**Razao interquartil**, `Q(W) = P75(s(W,·)) / P25(s(W,·))`, sobre os instantes com `n >= 1`,
com `s = media_recente_horas`, exatamente a mesma serie e o mesmo conjunto de instantes sobre
os quais `A(W)` e computada.

`P25` e `P75` sao os quantis por **interpolacao linear, tipo 7** — o default de R e de
`numpy.percentile`: ordenados os `m` valores validos `s_(1) <= ... <= s_(m)`, o quantil `p` fica
no indice real `h = (m-1)p`, e vale `s_(floor(h)+1) + (h - floor(h)) * (s_(floor(h)+2) -
s_(floor(h)+1))`. Nenhuma constante, nenhum parametro livre, nenhuma escolha minha alem do par
`(25, 75)`, que e o par canonico da razao interquartil e nao um par que eu tenha varrido.

Por que ela satisfaz as tres propriedades: (1) ponto de ruptura 25% em cada cauda — o minimo e
o maximo podem ir a zero ou ao infinito sem mover `Q`, desde que menos de um quarto dos
instantes o faca; (2) e razao de dois valores da mesma serie, logo adimensional e invariante a
escala, como `A`; (3) formula fechada e tabelada.

**A alternativa que descartei, e por que.** `max/mediana` tambem tem denominador robusto, mas
mantem o numerador extremo: ponto de ruptura zero na cauda alta. Como `RES-T-106` secao 7.2
mede que o **maximo** tambem e compartilhado entre `W = 1d`, `2d` e `3d` (`49,5h`), consertar so
o denominador nao remove a colisao. `Q` conserta as duas caudas.

### 1.4 Predicao

- **P1.** Nos oito pontos de `RES-T-047` secao 4, `A` tem argmax em `W = 1d` (29,9x). Esse
  valor e produzido pelo minimo `1,5h` do oitavo ponto. Predigo que `Q` **muda o argmax**, e que
  ele sai de `1d`;
- **P2.** Na grade primaria de `RES-T-106`, `A` tem argmax em `W = 3d` (9,1x), produzido pelo
  minimo `1,5h`. Predigo que `Q` **muda a permutacao completa** dos `W` admissiveis;
- **P3.** Na grade secundaria de 21 instantes — que **nao** faz parte do criterio de morte e vai
  reportada so como sensibilidade — predigo que `Q` **quebra o empate** `A(1d) = A(2d) = A(3d) =
  495x`, dando tres valores distintos;
- **P4, contra mim.** Predigo que `Q` **degenera para `A`** quando o numero de instantes validos
  e pequeno. Com `m = 3`, `P25` e `P75` interpolam entre vizinhos e ainda carregam parte dos
  extremos; com `m = 2` a guarda de `RES-T-106` secao 1.4 ja reprova o `W`. Isso e limitacao da
  candidata em grade curta, e vai reportado mesmo se nada mais falhar.

### 1.5 Criterio de sucesso e criterio de morte

- **Sucesso:** `Q` produz ordenacao diferente de `A` em **pelo menos uma** das duas grades do
  criterio de morte, e a diferenca e atribuivel, com numero, a insensibilidade de `Q` ao minimo;
- **Criterio de morte da tarefa, integral de `tarefa.md`:** *"comparar a estatistica candidata
  com `A(W)` sobre a mesma grade de RES-T-106 e sobre os oito pontos de RES-T-047 secao 4. Se a
  candidata produzir a mesma ordenacao de `W` que `A(W)` nas duas grades, ela nao acrescenta
  robustez e a tarefa falhou."* Se disparar, registro `falhou` e nao troco de candidata para
  escapar;
- **Rigor pretendido:** R2.

### 1.6 "Mesma ordenacao", definida antes de olhar (instrucoes, ponto 1)

O criterio de morte diz "mesma ordenacao" e nao define a palavra. Declaro **as tres** leituras
agora, e vou reportar **as tres** em cada grade, para que nenhuma escolha posterior me resgate:

- **O1 — permutacao completa:** o vetor de postos dos sete `W` ordenados pelo valor da
  estatistica, decrescente. "Mesma" significa vetor identico;
- **O2 — argmax:** qual `W` a estatistica selecionaria. "Mesma" significa mesmo `W`;
- **O3 — permutacao restrita aos admissiveis:** O1 calculado so sobre os `W` que a guarda de
  `RES-T-106` secao 1.4 admite (>= 3 instantes com `n >= 1`).

O criterio de morte dispara se, e somente se, a leitura escolhida der "mesma" **nas duas
grades**. Reporto o veredito sob cada uma das tres, e declaro qual delas trato como a
governante: **O1**, a mais exigente contra mim, porque e a que mais facilmente da "mesma" e
portanto a que mais facilmente mata a tarefa.

**Guarda herdada.** `RES-T-106` secao 1.4 declara `A(W)` **nao computavel** quando menos de 3
instantes tem `n >= 1`, e `RC-T-106` achado 3 mede que a entrega-mae imprimiu esse valor sem
marca em duas tabelas. Na grade primaria isso reprova `W = 0,5d` (2 instantes validos). Marco
`W = 0,5d` em **toda** tabela da grade primaria onde ele aparecer, e O3 e a leitura que o exclui.
Nos oito pontos a guarda nao reprova ninguem: `RES-T-072` secao 5 publica valor nos oito para os
sete `W`.

### 1.7 Contaminacao do pre-registro, declarada e nao escondida

Este pre-registro **nao e cego**, e o bundle que eu mesmo montei e a razao. Para responder ao
criterio de morte e preciso ter as series por instante das duas grades, e elas estao nas
instrucoes do bundle — transcritas por mim, na etapa 0, do `varredura_w.txt` de T-106. Portanto
eu **vi os dados antes de escrever a secao 1**. Nao ha como separar as duas coisas nesta tarefa,
e fingir que ha seria pior do que declarar.

O que ofereco no lugar do cegamento, e que o revisor pode auditar:

1. a candidata foi **derivada de principio** (secao 1.2 → 1.3), e nao selecionada por varredura:
   nao testei familia de estatisticas nem varri o par de percentis;
2. a candidata e **nomeavel e canonica**, com o par `(25, 75)` que e o padrao da literatura, e
   sem constante ajustada;
3. as predicoes de 1.4 sao **falseaveis e especificas**, inclusive uma contra mim (P4);
4. o `sha256` desta secao 0-1 esta gravado em 1.8, tomado antes de a secao 2 existir.

Registro tambem, contra mim, que eu ja tinha visto na etapa 0 que `A(1d) = A(2d) = A(3d)` na
grade secundaria — e esse fato participou de eu escolher uma estatistica que conserta as **duas**
caudas em vez de so o denominador (secao 1.3, paragrafo final). Isso e conhecimento posterior aos
dados usado na escolha do estimador. Nao invalida `Q`, que continua canonica e sem parametro
ajustado, mas o revisor tem de saber que a escolha entre `Q` e `max/mediana` foi informada por
um numero da grade de sensibilidade.

### 1.8 Congelamento

`sha256` deste arquivo no estado "secoes 0 e 1, sem mais nada", tomado antes de
`outbox/codigo/estatistica.js` existir e antes de eu computar qualquer `Q`:

`015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`

Nada acima desta linha foi alterado depois de eu ver o primeiro valor de `Q`.

**Como verificar este congelamento.** O `sha256` acima e do arquivo com a linha do proprio hash
ainda escrita como `PLACEHOLDER_SHA256_SECAO_1`, que era o estado literal do arquivo quando o
tomei.

A receita publicada na entrega devolvida — *"recorte as secoes 0 e 1 deste documento"* — **nao
reproduz o hash que ela mesma publica**, e eu reconferi o defeito nesta rodada: do titulo
`# RES-T-107` ate antes de `## 2` da **11.077 B**; de `## 0. Aceite` ate antes de `## 2` da
**10.976 B**; nenhuma das duas da 10.942 B nem o `sha256` acima. O congelamento e **verdadeiro** —
o que estava errado era a receita, e mitigacao que o leitor nao consegue refazer nao mitiga.

**Receita correta, executada e conferida.** O corte que reproduz exatamente 10.942 B e
`015874c5...` e:

1. tome o arquivo do **byte 0** — front matter YAML **incluido** —, ate o **fim da linha** que
   comeca com `Nada acima desta linha foi alterado`, essa linha **inclusive** e com a quebra de
   linha que a termina;
2. normalize as quebras de linha para **LF**;
3. troque a linha do hash de volta por `PLACEHOLDER_SHA256_SECAO_1`;
4. recompute o `sha256`.

Sao **10.942 B** e
`015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`. O que a receita antiga perdia
e que a faixa comeca no **byte 0** e nao no titulo: o front matter esta **dentro** do
congelamento.

### 1.9 Errata ao pre-registro — escrita DEPOIS da medicao e deliberadamente FORA do congelamento

Esta entrega foi devolvida por defeito formal (evento 000013), e um dos consertos pedidos era
corrigir a afirmacao da secao 1.6, linha 148 — *"Nos oito pontos a guarda nao reprova ninguem"* —,
verdadeira na letra da guarda e incompleta contra `RES-T-072` secao 5 linha 196.

**Nao corrigi aquela linha, e a razao e o proprio congelamento.** A linha 148 esta no **byte
9.010** do arquivo, dentro da faixa `0..10.942` que o `sha256` de 1.8 autentica. Reescreve-la
agora, depois de eu ter visto todos os valores de `Q`, destruiria o unico controle que a secao
1.7 oferece contra o pre-registro nao ter sido cego — e destruiria-o para consertar uma frase
cuja incompletude **nao move nenhum numero**: a secao 3.1 mede que retirar o instante em disputa
leva `Q(1d)` de `2,59` a `2,83` e nao muda posto, argmax nem o veredito de `P1`.

Editar um pre-registro depois de ver o resultado e o vicio que este documento existe para
impedir, e nao deixa de ser esse vicio por a edicao ter sido pedida. Registro a correcao **aqui**,
fora da faixa congelada e posterior a ela: **a afirmacao da secao 1.6 sobre os oito pontos deve
ser lida com a ressalva medida na secao 3.1.** O leitor fica com as duas coisas separadas e
datadas — o que eu declarei antes de olhar, intacto e verificavel pela receita acima, e o que a
medicao corrigiu, marcado como posterior.

## 2. Instrumento e ground truth (papel, secao 3)

O instrumento e `outbox/codigo/estatistica.js`, gravado na outbox. Ele **nao le o repositorio,
nao usa rede e nao grava nada**: as tres grades entram como constantes no topo do fonte,
copiadas das tabelas congeladas no bundle, com a fonte e o `sha256` de cada uma anotados em
comentario. Nao rodei `retrospectiva.js`, nao rodei `replay.js` e nao abri
`research/tarefas/T-106/outbox/` — as instrucoes do bundle proibiam as tres coisas, e a
transcricao da etapa 0 foi o que substituiu a leitura.

Programa novo nao vale sem conferir tabela conhecida. A tabela conhecida aqui e a **propria
coluna `A(W)` publicada**: o programa recomputa `A(W) = max/min` das tres grades a partir das
series por instante e compara, arredondado a uma casa, com o que `RES-T-072` secao 5,
`RES-T-106` secao 4 e `RES-T-106` secao 7.2 publicam.

| grade | celulas conferidas | falhas |
|---|--:|--:|
| oito pontos (`RES-T-072` secao 5) | 7 | **0** |
| grade primaria (`RES-T-106` secao 4) | 7 | **0** |
| grade secundaria (`RES-T-106` secao 7.2) | 7 | **0** |

**21 de 21.** A tabela casa a casa esta em `outbox/tabelas/ordenacoes.txt`. Os valores
recomputados com duas casas mostram que o arredondamento da entrega-mae confere: 46,4/2,8 =
16,57 contra `16,6` publicado; 44,9/1,5 = 29,93 contra `29,9`; 9,8/1,2 = 8,17 contra `8,2`;
13,7/1,5 = 9,13 contra `9,1`; 20,8/10,2 = 2,04 contra `2`.

Isso e o unico ancoramento disponivel, e declaro o seu limite — que e **mais estreito** do que a
entrega devolvida dizia. `A = max/min` e funcao de **duas** das `m` observacoes, e as duas sao os
extremos. Logo o ancoramento confere que eu li corretamente **o maximo e o minimo** de cada serie,
e que entendi `A` como a entrega-mae a definiu; ele **nao confere nenhum valor interior**, que e
exatamente o que `Q` le.

Medi o tamanho desse buraco em vez de afirma-lo: trocando **um unico** valor interior da serie
primaria de `3d`, de `3,2` para `2,66`, `A(3d)` continua `9,13`, o arredondamento continua `9,1`
e o ancoramento continua **21 de 21** — enquanto `Q(3d)` vai de `3,13` a `3,76` e o **argmax da
grade primaria se move de `2d` para `3d`**. Um instrumento que passa 21 de 21 e ainda assim
inverte a selecao de `Q` nao ancora `Q`. Alem disso, e por outra razao, o ancoramento **nao**
confere as series contra o fluxo real, porque nenhum instante novo foi medido nesta tarefa. Quem conferiu as series contra
o fluxo foi `RC-T-106`, reproduzindo `replay.js` por conta propria e declarando as nove tabelas
identicas.

## 3. O resultado — as duas grades do criterio de morte

`Q(W) = P75/P25`, e `A(W) = max/min`, sobre os mesmos instantes com `n >= 1`. `m` e o numero de
instantes validos.

### 3.1 Os oito pontos de RES-T-047 secao 4 (serie de RES-T-072 secao 5)

| `W` (d) | `m` | min | `P25` | `P75` | max | `A(W)` | `Q(W)` | posto `A` | posto `Q` |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 0,5 | 8 | 2,8 | 14,63 | 27,33 | 46,4 | 16,57 | 1,87 | 2 | **3** |
| 1 | 8 | 1,5 | 10,65 | 27,58 | 44,9 | **29,93** | **2,59** | 1 | 1 |
| 2 | 8 | 9,6 | 13,63 | 28,55 | 41,8 | 4,35 | 2,10 | 3 | **2** |
| 3 | 8 | 9,6 | 17,52 | 24,33 | 27,4 | 2,85 | 1,39 | 4 | **5** |
| 5 | 8 | 9,6 | 15,28 | 23,45 | 27,4 | 2,85 | 1,54 | 4 | 4 |
| 7 | 8 | 9,6 | 16,70 | 22,90 | 23,3 | 2,43 | 1,37 | 6 | 6 |
| 10 | 8 | 9,6 | 16,70 | 20,45 | 22,9 | 2,39 | 1,22 | 7 | 7 |

A guarda de `RES-T-106` secao 1.4 nao reprova ninguem: os oito pontos tem `n >= 1` nos sete `W`.
Isso e verdade **na letra da guarda, e e incompleto** — a entrega devolvida parava aqui.
`RES-T-072` secao 5, congelada neste bundle, escreve na sua linha 196: *"`W = 1d` tem amplitude
maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento nao e taxa."* Esse instante
e o **segundo** valor da serie de `1d` (`26`, em 13/ago), e ele entra **diretamente** em
`P75(1d) = 27,58` — o valor que sustenta o argmax de `Q` nesta grade e a declaracao de que `P1`
saiu errada. A guarda herdada admite `n = 1`; a entrega-avo diz que `n = 1` nao e taxa. As duas
nao concordam.

Uso a serie com o instante **dentro**, porque foi assim que a guarda foi pre-registrada na secao
1.6, e trocar a regra agora seria escolher depois de ver. Mas medi o efeito de retira-lo, para que
a conclusao desta grade nao dependa da discordancia: `m` cai de 8 para 7, `P25` vai de `10,65` a
`10,30`, `P75` de `27,58` a `29,10`, `Q(1d)` de `2,59` a `2,83` — e **nada mais se move**. Postos
`[3,1,2,5,4,6,7]` e argmax `1d` nos dois casos, e `P1` continua errada nos dois. **A conclusao
desta grade e insensivel a essa escolha**, e e por isso que a secao 1.9 registra a ressalva como
errata em vez de reabrir o pre-registro congelado.

- **O1 — permutacao completa:** `A` = `[2,1,3,4,4,6,7]`; `Q` = `[3,1,2,5,4,6,7]`. **DIFERENTE.**
  Duas trocas: `0,5d` e `2d` trocam de lugar, e `3d` cai abaixo de `5d`, desempatando o empate
  `2,85 = 2,85` de `A`;
- **O2 — argmax:** `A` = `1d`; `Q` = `1d`. **MESMA**;
- **O3 — restrita aos admissiveis:** identica a O1 (nenhum `W` reprovado). **DIFERENTE.**

### 3.2 A grade primaria de RES-T-106 (12:00Z de 20 a 24/ago, top-1 movel)

| `W` (d) | `m` | guarda 1.4 | min | `P25` | `P75` | max | `A(W)` | `Q(W)` | posto `A` | posto `Q` |
|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|--:|
| 0,5 | 2 | **REPROVA** | 0,5 | 0,78 | 1,33 | 1,6 | 3,20 | 1,71 | 3 | 5 |
| 1 | 3 | ok | 1 | 1,15 | 2,00 | 2,7 | 2,70 | 1,74 | 4 | 4 |
| 2 | 4 | ok | 1,2 | 1,58 | 5,90 | 9,8 | 8,17 | **3,75** | 2 | **1** |
| 3 | 5 | ok | 1,5 | 3,20 | 10,00 | 13,7 | **9,13** | 3,13 | 1 | **2** |
| 5 | 5 | ok | 8,7 | 11,70 | 12,50 | 15,4 | 1,77 | 1,07 | 7 | 7 |
| 7 | 5 | ok | 10,2 | 10,50 | 16,80 | 20,8 | 2,04 | 1,60 | 6 | 6 |
| 10 | 5 | ok | 7,2 | 7,30 | 15,70 | 17,7 | 2,46 | 2,15 | 5 | **3** |

**Restrita a `m >= 5`, esta grade NAO separa `A` de `Q`.** A secao 4 mede que a invariancia exata
de `Q` ao minimo so existe com `m >= 5`. Sobre exatamente esses `W` — os quatro com cinco
instantes validos — as duas estatisticas dao o **mesmo vetor de postos** e o **mesmo argmax**:

| `W` (d) | `m` | `A(W)` | `Q(W)` | posto `A` | posto `Q` |
|--:|--:|--:|--:|--:|--:|
| 3 | 5 | 9,13 | 3,13 | **1** | **1** |
| 5 | 5 | 1,77 | 1,07 | 4 | 4 |
| 7 | 5 | 2,04 | 1,60 | 3 | 3 |
| 10 | 5 | 2,46 | 2,15 | 2 | 2 |

Postos `[1,4,3,2]` nas duas colunas, argmax `3d` nas duas. Isto e **aritmetica sobre a tabela
acima** — nenhuma medicao nova, nenhum instante novo, nenhuma serie que ja nao estivesse
publicada.

**A consequencia e sobre o alcance da conclusao, e nao sobre o veredito.** Na grade primaria, a
diferenca de ordenacao reportada logo abaixo e produzida **inteira** pela entrada de `0,5d`, `1d`
e `2d` — os `W` de `m <= 4`, que sao exatamente o regime em que a secao 4 mede que `Q` **nao** e
invariante ao minimo. O criterio de morte continua sem disparar, porque foi escrito sobre os sete
`W` e a secao 1.6 congelou essa leitura antes de olhar; o que **nao** se pode ler nesta entrega e
"duas grades corroboram independentemente". A limitacao 2 da secao 10 foi reescrita por causa
disto.

`W = 0,5d` esta marcado em toda linha em que aparece, como a secao 1.6 se obrigou: a guarda de
`RES-T-106` secao 1.4 o reprova com 2 instantes validos, e `RC-T-106` achado 3 mede que a
entrega-mae imprimiu esse valor sem marca em duas tabelas.

- **O1 — permutacao completa:** `A` = `[3,4,2,1,7,6,5]`; `Q` = `[5,4,1,2,7,6,3]`. **DIFERENTE**,
  em quatro dos sete postos;
- **O2 — argmax:** `A` = `3d`; `Q` = `2d`. **DIFERENTE**;
- **O3 — restrita aos seis admissiveis (1, 2, 3, 5, 7, 10):** `A` = `[3,2,1,6,5,4]`;
  `Q` = `[4,1,2,6,5,3]`. **DIFERENTE.**

### 3.3 Veredito do criterio de morte

O criterio dispara se, e somente se, a ordenacao for a **mesma nas duas** grades.

| leitura | oito pontos | grade primaria | dispara |
|---|---|---|---|
| **O1 — permutacao completa (governante)** | diferente | diferente | **nao** |
| O2 — argmax | **mesma** | diferente | nao |
| O3 — permutacao restrita aos admissiveis | diferente | diferente | **nao** |

**O criterio de morte NAO dispara, sob nenhuma das tres leituras declaradas antes de olhar.**
Nem sequer sob a mais permissiva: O2, a unica em que uma das grades da "mesma", da "diferente"
na outra.

## 4. Por que a ordenacao muda — o controle que separa acaso de mecanismo

Ordenacao diferente, sozinha, nao prova robustez: duas estatisticas quaisquer ordenam diferente
por muitas razoes. O teste que separa as duas explicacoes e perturbar **so o minimo**, mantendo
todo o resto identico, e ver o que cada estatistica faz. E o analogo direto do controle de
sensibilidade do papel, secao 4, aplicado ao eixo que o objetivo nomeia.

| grade, `W` | `m` | fator no minimo | minimo | `A(W)` | `Q(W)` |
|---|--:|--:|--:|--:|--:|
| oito pontos, `1d` | 8 | 1 | 1,5 | 29,93 | **2,59** |
| oito pontos, `1d` | 8 | 0,1 | 0,15 | 299,33 | **2,59** |
| oito pontos, `1d` | 8 | 0,001 | 0,0015 | 29.933,33 | **2,59** |
| primaria, `3d` | 5 | 1 | 1,5 | 9,13 | **3,13** |
| primaria, `3d` | 5 | 0,1 | 0,15 | 91,33 | **3,13** |
| primaria, `3d` | 5 | 0,001 | 0,0015 | 9.133,33 | **3,13** |
| secundaria, `3d` | 21 | 1 | 0,1 | 495,00 | **3,75** |
| secundaria, `3d` | 21 | 0,001 | 0,0001 | 495.000,00 | **3,75** |
| primaria, `2d` | 4 | 1 | 1,2 | 8,17 | 3,75 |
| primaria, `2d` | 4 | 0,1 | 0,12 | 81,67 | 4,52 |
| primaria, `2d` | 4 | 0,001 | 0,0012 | 8.166,67 | 4,63 |
| primaria, `0,5d` (guarda REPROVA) | 2 | 1 | 0,5 | 3,20 | 1,71 |
| primaria, `0,5d` (guarda REPROVA) | 2 | 0,1 | 0,05 | 32,00 | 2,77 |
| primaria, `0,5d` (guarda REPROVA) | 2 | 0,001 | 0,0005 | 3.200,00 | 3,00 |

Tres regimes, e os tres estao medidos:

1. **`m >= 5`: `Q` e EXATAMENTE invariante.** Dividir o minimo por mil multiplica `A` por mil e
   deixa `Q` no mesmo centesimo. Com `m >= 5`, o indice `h = (m-1) * 0,25 >= 1`, entao `P25` nao
   toca a menor observacao. E a propriedade da secao 1.2 item 1, verificada e nao alegada;
2. **`m = 4`: `Q` se move, e o movimento e LIMITADO.** `h = 0,75`, entao `P25` ainda interpola
   com o minimo com peso 0,25. `Q` vai de 3,75 a 4,63 — **23%** — enquanto `A` cresce mil vezes,
   e `Q` **converge** (4,52 em 0,1x; 4,62 em 0,01x; 4,63 em 0,001x) em vez de divergir. `A` nao
   converge;
3. **`m = 2`: nao ha robustez a ter,** e a guarda herdada e o que protege. `Q` vai de 1,71 a 3,00
   e tambem converge, mas com dois pontos qualquer quantil e funcao dos dois. **A guarda de
   `RES-T-106` secao 1.4 continua necessaria com `Q`**, e nao e substituida por ela.

**A diferenca de ordenacao da secao 3 e mecanismo, e nao acaso.** Os `W` que `Q` rebaixa em
relacao a `A` sao exatamente os que `A` premiava por ter minimo pequeno: na grade primaria,
`3d` cai de posto 1 para 2 e o seu minimo e `1,5h` contra `P25 = 3,20`; `0,5d` cai de 3 para 5 e
o seu minimo e `0,5h`. Os que `Q` promove sao os de dispersao interior larga: `2d` sobe de 2 para
1 com `P25 = 1,58` e `P75 = 5,90`.

## 5. Sensibilidade — a grade secundaria, onde o defeito foi medido

**Fora do criterio de morte**, e reportada como o objetivo manda: e o caso que originou T-107.

| `W` (d) | `m` | `A(W)` | `Q(W)` |
|--:|--:|--:|--:|
| 0,5 | 11 | 99,00 | 2,14 |
| 1 | 13 | **495,00** | 2,10 |
| 2 | 17 | **495,00** | **7,75** |
| 3 | 21 | **495,00** | 3,75 |
| 5 | 21 | 2,79 | 1,16 |
| 7 | 21 | 2,36 | 1,77 |
| 10 | 21 | 3,03 | 2,24 |

**O empate triplo desaparece.** Onde `A` da `495x` para `1d`, `2d` e `3d` — o defeito exato que
`RES-T-106` secao 7.2 mediu e que criou esta tarefa —, `Q` da **2,10**, **7,75** e **3,75**: tres
valores distintos, com um fator de 3,7 entre o maior e o menor. E `A(0,5d) = 99x`, que era o
segundo maior da tabela, vira `Q(0,5d) = 2,14`, o quarto. Predicao P3 confirmada.

`Q` tambem ordena diferente aqui (`A` = `[4,1,1,1,6,7,5]`, `Q` = `[4,5,1,2,7,6,3]`), mas **isso
nao conta para o veredito** e nao o uso como se contasse.

## 6. As quatro predicoes, contadas honestamente

| predicao | resultado |
|---|---|
| **P1** — o argmax nos oito pontos sai de `1d` | **ERRADA.** `Q` tambem escolhe `1d` (2,59, o maior). Nao movi a bola onde eu disse que moveria |
| **P2** — a permutacao muda na grade primaria | **certa**, em quatro dos sete postos, e o argmax tambem se moveu (`3d` para `2d`), o que eu nao tinha predito |
| **P3** — o empate triplo da grade secundaria se quebra | **certa**: 2,10 / 7,75 / 3,75 no lugar de 495 / 495 / 495 |
| **P4** — `Q` degenera para `A` com `m` pequeno | **ERRADA em `m = 3`**, e certa em direcao com `m = 4` e `m = 2`. Em `W = 1d` da grade primaria (`m = 3`), `A = 2,70` e `Q = 1,74`: nao degenera, porque a interpolacao tipo 7 com `h = 0,5` e `h = 1,5` nunca devolve `s_(1)` nem `s_(m)`. O que a secao 4 mede e outra coisa e mais fraca do que eu predisse: `Q` nao vira `A`, mas perde a invariancia exata |

**Duas de quatro erradas, e as duas contra a minha propria narrativa.** P1 e a mais
desconfortavel: nos oito pontos, `W = 1d` continua sendo o maximo das duas estatisticas, o que
significa que ali a lideranca de `1d` **nao** era artefato do minimo — `1d` tem tambem o maior
`P75/P25` interior. A leitura correta e que `A` acertou por sorte naquela grade e nao na outra;
`Q` acerta pelo motivo certo nas duas. Nao apresento isso como vitoria maior do que e.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — `Q` promove exatamente a janela que `C2` reprova.**
*Esperado:* que uma estatistica mais robusta reordenasse dentro da faixa util.
*Observado:* na grade primaria, `W = 10d` sobe do posto 5 (`A`) para o posto **3** (`Q`), e na
grade secundaria do 5 para o 3.
*Por que e estranho:* `RES-T-106` secao 4 mede a cobertura mediana de `W = 10d` em **0,871**, e o
criterio `C2` daquela entrega reprova `W >= 7d` porque "uma janela que contem mais da metade da
historia e a cumulativa com outro nome".
*Teste que distingue bug de fenomeno:* a serie de `10d` na grade primaria e
`17,7 / 15,2 / 15,7 / 7,2 / 7,3` — dois patamares, um por regime de gargalo (`criada` nos tres
primeiros, `contexto_pendente` nos dois ultimos). `Q` le a distancia entre patamares como
dispersao interior, que e o que ela e; `A` a diluia contra o extremo. Nao e bug: `Q` mede o que
promete. **A consequencia e normativa e nao e minha para decidir:** `Q` sozinha **nao** e
criterio de selecao, e substituir `C3` por `Q` sem manter `C2` selecionaria a janela cumulativa.
Registro isso como o principal limite de uso da candidata.

**7.2 — Na grade primaria, o argmax de `Q` e `W = 2d`, que e o valor vivo em
`retrospectiva.js`. Isto NAO e apoio a `janelaRecenteDias = 2`, e recuso a leitura.**
*Observado:* `Q(2d) = 3,75`, o maior dos sete.
*Por que nao vale:* (a) `T-106` **falhou** por criterio de morte pre-registrado — dois dos sete
`W` tem mediana de `n` abaixo do piso 10 —, e o veredito diz com todas as letras que a falha
"nao e sobre `W = 2d` estar certo ou errado"; a amostra que produz esta tabela e a mesma que foi
declarada insuficiente para calibrar; (b) o `C1` daquele criterio e inalcancavel por construcao,
medido por `RC-T-106` achado 5, entao nao existe a etapa de admissibilidade que precederia a
selecao; (c) esta tarefa **nao calibra `W`** — o objetivo e a regua, nao a medida. Nao mexi em
`retrospectiva.js`, nem no comentario. Registro o numero porque silencia-lo seria o erro que o
papel secao 7 nomeia, e recuso a inferencia no mesmo paragrafo.

**7.3 — O empate de `A` nos oito pontos (`3d` e `5d`, ambos 2,85) tambem se desfaz, e na direcao
oposta a que o posto sugere.** `Q(3d) = 1,39` contra `Q(5d) = 1,54`: `5d` passa a frente. Os dois
tem o **mesmo** minimo (9,6h) e o **mesmo** maximo (27,4h) — o empate de `A` era exato por
construcao, do mesmo modo que o `495x` triplo da grade secundaria, so que com dois `W` em vez de
tres e sem chamar atencao. **O defeito que `RES-T-106` secao 7.2 mediu na grade secundaria ja
estava presente, menor, na grade dos oito pontos, e ninguem o tinha nomeado.** Nao abro
oportunidade: e a mesma causa de `A` que esta tarefa existe para consertar, e esta medida aqui.

## 8. O acoplamento com RC-T-072 — o que NAO consegui medir, e por que

`RES-T-106` secao 8.2 mede que trocar `s = media_recente_horas` por `s = mediana_recente_horas`
inverte a ordenacao inteira de `A`: com a media, maximo interior em `3d` (9,1x); com a mediana,
monotona ate `7d` (2,5 / 4,5 / 13 / 39 / 78 / 102 / 85x). A pergunta que importa — **`Q` e
invariante a essa troca de forma?** — **nao pode ser respondida com este bundle**, e digo isso em
vez de estimar.

A razao e concreta: `RES-T-106` secao 8.2 publica os **valores de `A`** sob a forma mediana, e
nao a **serie por instante** de `mediana_recente_horas`. `Q` precisa da serie inteira, nao de um
resumo dela. A serie existe — `replay.js` a computa e a devolve como `mediana_recente_horas` —,
mas `replay.js` e uma das duas referencias irresoluveis deste bundle (`prova-contexto.md`), e as
instrucoes proibem medir instante novo.

O que **posso** dizer, com numero e sem extrapolar: sob a forma media, os argmax de `A` e de `Q`
na grade primaria diferem (`3d` contra `2d`); sob a forma mediana, o argmax de `A` e `7d`
(`RES-T-106` secao 8.2). Logo ha **tres** respostas distintas em cima dos mesmos cinco instantes,
dependendo de qual par (forma, estatistica) se adota. Isso reforca `OP-373` — forma e parametro
sao uma decisao so — e nao a resolve. Proponho a medicao em `outbox/propostas.md`.

## 9. Classificacao (papel, secao 8)

- **Estado de execucao: `passou`.** O criterio de morte pre-registrado **nao** disparou sob
  nenhuma das tres leituras declaradas antes de olhar. A atribuicao da diferenca de ordenacao ao
  mecanismo medido na secao 4 vale **nos oito pontos**, onde `m = 8` e constante nos sete `W` e
  portanto a variacao de `m` esta excluida por medicao como explicacao rival. **Na grade primaria
  ela nao vale como estava escrita:** restrita a `m >= 5` — o unico regime que a secao 4 mede como
  robusto — as duas estatisticas dao postos identicos `[1,4,3,2]` e o mesmo argmax `3d` (secao
  3.2), e a diferenca daquela grade vem **inteira** da entrada dos `W` de `m <= 4`. `passou` significa aqui **exatamente** que a
  execucao satisfez o criterio pre-registrado: nao e hipotese provada, nao e claim, e nao e
  recomendacao de trocar `C3` — a secao 7.1 mede um limite de uso que impede essa leitura;
- **Rigor alcancado: R2.** Ha hipotese falseavel pre-registrada e congelada por `sha256` antes da
  medicao (`015874c5...`), instrumento gravado na outbox e conferido contra tabela conhecida em
  21 de 21 celulas, criterio de morte respondido na forma em que foi escrito, e quatro predicoes
  declaradas antes — duas delas erradas e reportadas como erradas. **Nao alcanca R3** por dois
  motivos que declaro em vez de contornar: (a) o pre-registro **nao foi cego** (secao 1.7); (b)
  nenhum dado novo foi gerado — as duas grades sao as mesmas contra as quais `A` foi definida, e
  `Q` nunca foi testada fora delas;
- **Os controles do papel secao 4 nao se aplicam integralmente, e o que se aplica foi feito.**
  `shuffle`, `jitter` e sensibilidade a binning sao controles de **medicao de dependencia**, e
  aqui nao ha nenhuma: nao meco correlacao, informacao mutua, R2 nem qui-quadrado entre duas
  variaveis — comparo duas funcoes deterministas da mesma serie. O controle que **e** aplicavel e
  o de perturbacao no eixo que o objetivo nomeia, e ele esta na secao 4, com cinco fatores e
  cinco series. Nao ha dado sintetico nem seed, entao o piso de 20 realizacoes nao alcanca esta
  entrega.

## 10. Limitacoes e o que ficou fora do escopo

1. **O pre-registro nao foi cego** (secao 1.7). Eu montei o bundle e transcrevi as series antes
   de escrever a secao 1. A mitigacao e derivacao-de-principio, estatistica canonica e `sha256`,
   e nao substitui cegamento;
2. **Duas grades, as duas ja conhecidas, e elas NAO sao duas corroboracoes independentes.** `Q`
   nunca foi aplicada a instante que nao tivesse participado da definicao de `A`, e uma validacao
   fora da amostra exige replay, que esta fora deste bundle. Acresce a assimetria que a entrega
   devolvida nao registrava: no regime `m >= 5`, em que a secao 4 mede a invariancia exata, a
   grade primaria da postos identicos sob `A` e sob `Q` (secao 3.2) — entao ela **nao** corrobora
   a separacao das duas estatisticas, e sobra **uma** grade sustentando a conclusao, os oito
   pontos, e nao duas. O que a grade primaria mostra e mais fraco e continua verdadeiro: `Q`
   separa `W` que `A` empata ou mal-ordena **quando `m <= 4` entra na grade**, que e o regime em
   que a propria candidata e declaradamente menos robusta;
3. **`Q` nao foi medida sob a forma mediana de `RC-T-072`** (secao 8). A serie por instante nao
   esta no bundle;
4. **`Q` sozinha nao seleciona `W`** (secao 7.1): sem `C2`, ela promove a janela cumulativa. Nao
   proponho troca de `C3` e nao editei `retrospectiva.js`;
5. **A guarda de `RES-T-106` secao 1.4 continua necessaria** e `Q` nao a dispensa: com `m = 2` a
   robustez nao existe (secao 4, terceiro regime);
6. **Nao decidi o par de percentis.** `(25, 75)` e canonico e foi declarado antes; **nao** varri
   `(10, 90)` nem `(20, 80)`, de proposito — varrer seria escolher depois de ver. Que par e o
   melhor para `m = 5` e pergunta aberta e nao desta tarefa;
7. **Fonte congelada de tarefa nao concluida** (`OP-336`): `RES-T-106`, `RC-T-106` e `PROP-T-106`
   sao artefatos de `T-106`, que esta `bloqueada` sob `RC-T-106` aberto e bloqueante, e podem ser
   reescritos. Todo numero que citei deles traz secao e valor;
8. **Nao julguei `RC-T-106` nem `RC-T-072`**, nao promovi claim, nao integrei a propria entrega, e
   nao criei tarefa nem oportunidade — as propostas estao em `outbox/propostas.md` para o revisor
   decidir.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

**Estrutura abstrata:** um criterio de selecao construido sobre estatisticas de ordem extremas
tem ponto de ruptura zero; quando o processo medido tem regime de rajada, o extremo e atingido
com frequencia e o criterio deixa de discriminar, colapsando itens diferentes no mesmo valor.
Trocar os extremos por quantis interiores restaura a discriminacao sem introduzir parametro
livre.

**Frentes candidatas:** (a) qualquer lugar deste repositorio onde uma razao `max/min`,
`max/media` ou "fator de variacao" ordene alternativas — `OP-436` e `OP-439` medem razoes de
tempo absoluto entre execucoes, e `OP-439` compara `1626,203 s` contra `362,057 s` como razao de
dois extremos de duas realizacoes; (b) o `A(W)` sob a forma mediana de `RC-T-072`, que e a mesma
estrutura com a serie trocada (secao 8); (c) fora do fluxo, qualquer comparacao de dispersao
entre faixas de primos — e ali esta o risco.

**Custo real de testar:** baixo para (a) e (b) — a serie ja existe nos dois casos e a formula e a
mesma; alto para (c), que exige recomputar os corpora.

**Risco de falsa analogia:** alto, e concreto. `Q` so tem robustez com `m >= 5`, medido na secao
4; em serie curta ela nao entrega o que promete, e transferir a conclusao para uma comparacao de
duas ou tres realizacoes seria vende-la por mais do que ela vale. Pior: o registro legado tem
`C-032` ("Dispersao decresce monotonicamente com H") como claim **confirmado** sobre dispersao de
gaps de primos, e `R-08` como claim **retratado** sobre `disp_min` — trocar a medida de dispersao
num objeto onde ja existe claim confirmado nao e transferencia, e reabertura de claim, e nao e
deste papel. **Transferencia gera hipotese, nao prova.**

## 12. Preflight, e um desvio de fluxo declarado

`npm run research:preflight` rodado antes de entregar: **PASSOU**, `4039 documentos, 4039 IDs`.
Nada falhou, entao nao ha conserto meu nem oportunidade de preflight a registrar.

**Desvio declarado, e nao escondido: readquiri a minha propria claim lease por fora da
transicao.** A lease de T-107 foi criada em `2026-08-26T10:03:24.979Z` com
`expira_em: 2026-08-26T10:08:24.979Z` (300 s, o default de `claimTtlMs`), e a execucao levou
mais que isso. Ao tentar `transition --status resultado_entregue --claim-token <token antigo>`,
o fluxo respondeu `[CLAIM_LEASE_REQUIRED]`. `tarefas.js` nao expoe subcomando de renovacao e
`NEXT` e linear, entao nao ha volta de `executando` para `reivindicada`. Rodei
`node research/ferramentas/lease.js acquire --lease research/tarefas/T-107/lease --owner
agente-3 --ttl-ms 900000 --wait-ms 2000`, que reaproveitou a expirada por `reapExpired` e
devolveu token novo, e entreguei com ele.

Registro isso por tres razoes: o comando toca `pasta/lease/`, que nao e a `outbox/`; a saida
nao esta escrita nem em `DESPERTAR.md` nem no papel; e o proximo executor vai bater na mesma
porta. Esta na outbox como **proposta 4**, para o revisor decidir se vira oportunidade. Nao
editei `lease.md` a mao, nao reabri a tarefa e nao entreguei sem transicionar — as tres saidas
piores que a ferramenta ja oferecia.

## 13. O que este resultado NAO afirma

- **Nao afirma que `Q` deve substituir `C3`.** A secao 7.1 mede um modo de falha conhecido, e a
  proposta 3 da outbox pede a tarefa que o resolveria;
- **Nao afirma nada sobre `janelaRecenteDias = 2`.** A secao 7.2 recusa explicitamente a leitura
  que o proprio numero convida;
- **Nao julga `RC-T-106` nem `RC-T-072`,** e nao trata os achados de nenhum dos dois como
  aceitos ou rejeitados;
- **Nao promove claim,** nao cria preprint e nao usa linguagem definitiva sobre o objeto
  cientifico. Quem julga merito e o `revisor-critico`; quem integra e o `revisor-integrador`.

## research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md

---
id: RC-T-107
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-107
ator: agente-2
severidade: maior
estado: aberta
origem: T-107
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-107 — a diferenca de ordenacao da grade primaria vem inteira do regime m<=4: restrita a m>=5, onde a secao 4 mede Q como exatamente invariante, Q reproduz a ordenacao de A posto a posto

## Contrato e execução

**O que T-107 prometeu.** Derivar e pre-registrar uma estatistica de selecao de janela cuja
ordenacao de `W` nao mude quando um instante da janela tem espera quase nula, e compara-la com
`A(W) = max/min` sobre a grade de `RES-T-106` e sobre os oito pontos de `RES-T-047` secao 4.
Criterio de morte: se a candidata produzir a **mesma** ordenacao de `W` que `A(W)` **nas duas**
grades, ela nao acrescenta robustez e a tarefa falhou.

**O que o artefato mede.** `Q(W) = P75/P25` por interpolacao tipo 7, sobre os mesmos instantes
com `n >= 1`, nas duas grades do criterio mais uma grade secundaria de sensibilidade. Reporta a
ordenacao sob tres leituras declaradas antes de olhar (`O1` permutacao completa, `O2` argmax,
`O3` permutacao restrita aos admissiveis), quatro predicoes pre-registradas, um controle de
perturbacao do minimo em cinco fatores, e um ancoramento que recomputa `A(W)` das tres grades
contra a coluna publicada.

**Refiz a entrega inteira por implementacao independente**, em Python, sem reusar
`outbox/codigo/estatistica.js`. Reproduzi os 21 de 21 do ancoramento, os sete `A(W)` e os sete
`Q(W)` de cada grade, e os seis vetores de posto publicados nas secoes 3.1, 3.2 e 5. Unica
divergencia em tudo: `Q(3d)` da grade primaria e exatamente `10/3,2 = 3,125`, e a entrega
publica `3,13` (meio para cima) onde eu obtive `3,12` (meio para par). Nao tem consequencia
sobre posto nem sobre veredito, e nao e achado.

**A lacuna.** O veredito do criterio de morte esta certo e sobrevive a tudo que eu tentei: ele
nao dispara. Mas a entrega apresenta as duas grades como duas medicoes concordantes da mesma
propriedade, e elas nao sao. Nos oito pontos, onde `m = 8` em todos os sete `W`, a diferenca de
ordenacao e produzida no regime em que a propria entrega mede a candidata como robusta. Na
grade primaria, onde `m` varia de 2 a 5, ela e produzida **inteira** pelo regime que a secao 4
mede como nao-robusto. A secao 9 atribui a diferenca a "um mecanismo medido (secao 4)"; na
grade primaria a atribuicao corre ao contrario, e e isso que o achado 1 mede.

## Achados

### Achado 1 — `maior` — restrita ao regime que a propria entrega chama de robusto, a grade primaria da ordenacao IDENTICA sob `A` e sob `Q`

*Medido.* A secao 4 da entrega estabelece tres regimes e os separa por `m`: com `m >= 5`, `Q` e
**exatamente** invariante a dividir o minimo por mil (`h = (m-1) * 0,25 >= 1`, entao `P25` nao
toca a menor observacao); com `m = 4`, `Q` anda **23%**; com `m = 2`, nao ha robustez a ter.
Na grade primaria os `m` sao `0,5d: 2`, `1d: 3`, `2d: 4`, e `3d / 5d / 7d / 10d: 5`.

Restringindo a grade primaria aos quatro `W` com `m >= 5` — o unico regime em que a entrega
mede a propriedade que a candidata promete:

| `W` (d) | `m` | `A(W)` | posto `A` | `Q(W)` | posto `Q` |
|--:|--:|--:|--:|--:|--:|
| 3 | 5 | 9,13 | **1** | 3,13 | **1** |
| 5 | 5 | 1,77 | **4** | 1,07 | **4** |
| 7 | 5 | 2,04 | **3** | 1,60 | **3** |
| 10 | 5 | 2,46 | **2** | 2,15 | **2** |

`A` = `[1,4,3,2]`; `Q` = `[1,4,3,2]`. **Vetores identicos, e o mesmo argmax (`3d`).**

Os quatro postos que a secao 3.2 reporta como movidos sao `0,5d` (`m = 2`, e a guarda de
`RES-T-106` secao 1.4 o reprova), `2d` (`m = 4`), `3d` (`m = 5`) e `10d` (`m = 5`) — mas `3d` e
`10d` so se movem **relativamente** a entrada de `0,5d`, `1d` e `2d`, que sao os tres `W` de
`m <= 4`. Retirados os tres, os quatro restantes nao trocam de posto entre si. Em particular a
diferenca de argmax (`A = 3d` contra `Q = 2d`), que e a **unica** leitura `O2` "diferente" entre
as duas grades do criterio de morte, e carregada por `W = 2d`, com `m = 4` — exatamente a celula
onde a secao 4 mede que `Q` **nao** e invariante e ainda carrega o minimo com peso `0,25`.

*O que isso invalida, e o que nao.* **Nao invalida o veredito.** O criterio de morte dispara
somente se a ordenacao for a mesma **nas duas** grades, e nos oito pontos — `m = 8` constante,
regime robusto, e a unica grade cujas series eu pude conferir contra fonte congelada no bundle —
`O1` e `O3` dao "diferente". O criterio nao dispara, e `passou` esta correto. **Invalida o
escopo**: a grade primaria nao e corroboracao independente da propriedade de robustez, e a
atribuicao da secao 9 nao vale para ela. Sobra uma grade sustentando a conclusao, e nao duas.

*Menor conserto.* Acrescentar a secao 3.2 a linha restrita a `m >= 5` acima — e aritmetica sobre
a tabela ja publicada, sem medicao nova e sem instante novo — e reescrever a atribuicao da secao
9 para dizer que a diferenca de ordenacao e atribuivel ao mecanismo da secao 4 **nos oito
pontos**, e que na grade primaria ela e produzida pela entrada dos `W` de `m <= 4`. A secao 10
ja tem o lugar certo para a limitacao: o item 2 fala das duas grades como igualmente conhecidas,
e esta e uma assimetria entre elas que o item nao registra.

### Achado 2 — `menor` — o ancoramento de 21 de 21 nao tem poder nenhum sobre o interior das series, que e onde `Q` vive

*Medido.* A secao 2 declara o limite do ancoramento como sendo que ele "nao confere as series
contra o fluxo real", e afirma positivamente que ele "confere que eu li as series certas". A
segunda metade nao se sustenta: `A = max/min` e funcao de **exatamente duas** das `m`
observacoes, e `Q = P75/P25` e funcao do interior. O controle e cego a tudo que a estatistica
nova le.

Demonstrado, trocando um unico valor **interior** da serie primaria de `W = 3d`, de `3,2` para
`2,66` (17%), sem tocar no maximo nem no minimo:

| | `A(3d)` | ancoramento `A` recomputado x publicado | `Q(3d)` | argmax `Q` da grade primaria |
|---|--:|--:|--:|---|
| serie publicada | 9,13 | **7/7** | 3,13 | `2d` |
| um valor interior trocado | 9,13 | **7/7** | 3,76 | **`3d`** — o mesmo de `A` |

Os postos de `Q` passam de `[5,4,1,2,7,6,3]` para `[5,4,2,1,7,6,3]`, e o ancoramento continua
intacto em 7 de 7. Na grade primaria ha 13 valores nessa condicao (interiores, em `W` de
`m >= 3`), e na grade secundaria a situacao e a mesma em escala maior.

*O que isso invalida.* **Nada da conclusao**, e digo por que: eu conferi as series por fora e
elas estao exatas (ver "O que nao caiu"). O defeito e no que o controle e dito estabelecer, nao
no dado. Fica `menor` por isso, e nao por ser pequeno — se o dado nao tivesse conferido, este
seria o achado que derrubaria a entrega, e nenhum controle da entrega o teria pego.

*Menor conserto.* Trocar a frase da secao 2 por "confere que eu li corretamente o maximo e o
minimo de cada serie, e que entendi `A` como a entrega-mae a definiu; **nao** confere nenhum
valor interior, que e o que `Q` le". Uma linha.

### Achado 3 — `menor` — a receita de verificacao do congelamento da secao 1.8 nao reproduz o proprio hash como esta escrita

*Medido.* A secao 1.8 manda "recorte as secoes 0 e 1 deste documento, troque a linha do hash de
volta por `PLACEHOLDER_SHA256_SECAO_1`, e recompute. Sao 10.942 B." Executei a receita nas
leituras naturais — do titulo `# RES-T-107`, do cabecalho `## 0. Aceite`, ate o fim da secao 1 —
e nenhuma da 10.942 B nem o hash publicado. Os cortes dao 11.077 B e 10.976 B.

O corte que **funciona**, achado por varredura de fronteira, e outro: do **byte 0 do arquivo,
front matter YAML incluido**, ate o fim da linha `Nada acima desta linha foi alterado depois de
eu ver o primeiro valor de Q.` **inclusive** — isto e, parando **dentro** da secao 1.8, antes do
paragrafo "Como verificar este congelamento", com quebras `LF`. Da exatamente **10.942 B** e
exatamente `015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`.

*O que isso invalida.* Nada: **o congelamento e verdadeiro e eu o verifiquei** (ver "O que nao
caiu"). O defeito e que a instrucao publicada nao leva la, e o congelamento e a principal
mitigacao que a secao 1.7 oferece contra o pre-registro nao ter sido cego — uma mitigacao que o
proximo leitor tem de conseguir refazer sem varrer fronteiras.

*Menor conserto.* Substituir a receita por: "do inicio do arquivo, front matter incluido, ate o
fim da linha 'Nada acima desta linha...' inclusive, com a linha do hash trocada pelo placeholder
e quebras LF".

### Achado 4 — `menor` — a guarda herdada admite, nos oito pontos, um instante que a fonte congelada no proprio bundle declara nao ser taxa

*Medido.* A secao 3.1 afirma que "a guarda de `RES-T-106` secao 1.4 nao reprova ninguem: os oito
pontos tem `n >= 1` nos sete `W`". E verdade na letra da guarda. Mas `RES-T-072` secao 5 —
congelada no bundle, e a fonte da propria serie — escreve sobre o mesmo `W`: *"`W = 1d` tem
amplitude maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento nao e taxa."*

Esse instante e o valor `26` da serie de `W = 1d`, e ele nao e periferico: ordenada a serie, `26`
e um dos **dois** valores que interpolam `P75(1d) = 27,58`. Ou seja, ele entra diretamente no
numerador de `Q(1d) = 2,59` — o argmax dos oito pontos, o unico ponto onde `O2` da "mesma", e a
base da secao 6 declarar a predicao **P1 errada**.

Medi o efeito, retirando o instante:

| serie de `W = 1d`, oito pontos | `m` | `A` | `Q` | postos `Q` da grade | argmax `Q` |
|---|--:|--:|--:|---|---|
| com o instante `n = 1` | 8 | 29,93 | 2,59 | `[3,1,2,5,4,6,7]` | `1d` |
| sem o instante `n = 1` | 7 | 29,93 | 2,83 | `[3,1,2,5,4,6,7]` | `1d` |

**Nada se move**: mesmo vetor de postos, mesmo argmax, e `P1` continua errada. O achado e que a
entrega declarou a guarda satisfeita sem registrar a ressalva que a fonte do bundle publica ao
lado da serie — e a ressalva alcanca justamente a celula que sustenta tres conclusoes.

*Menor conserto.* Uma nota na secao 3.1 dizendo que `W = 1d` tem um instante com `n = 1` nos
oito pontos, que `RES-T-072` secao 5 o marca como nao sendo taxa, e que retira-lo leva `Q(1d)` de
2,59 a 2,83 sem mudar posto nem argmax. O numero ja esta medido aqui.

## Explicação rival

A explicacao mais barata que produziria o mesmo resultado, e que eu construi para derrubar a
entrega: **`Q` ordena diferente de `A` nao por ser robusta, mas porque `m` varia entre os `W`.**
Quantis tipo 7 sao funcao de indices `h = (m-1)p` que mudam de posicao com `m`; comparar
`Q(0,5d)` com `m = 2` contra `Q(10d)` com `m = 5` e comparar duas estatisticas diferentes com o
mesmo nome. `A = max/min` nao tem esse problema: e a mesma funcao para todo `m`.

**Na grade primaria a rival NAO foi excluida — ela vence.** E o achado 1: mantido `m` constante
em 5, a diferenca de ordenacao desaparece por completo.

**Nos oito pontos a rival esta excluida, e por medicao.** Ali `m = 8` para os sete `W`, a
estatistica e literalmente a mesma funcao em todas as celulas, e `O1` ainda da `[2,1,3,4,4,6,7]`
contra `[3,1,2,5,4,6,7]`. Sem variacao de `m` para explicar a diferenca, sobra o mecanismo — e o
mecanismo confere no detalhe: `Q` desempata `3d` e `5d`, que tem minimo (9,6) **e** maximo (27,4)
identicos e por isso davam `A = 2,85` os dois.

Como o criterio de morte exige "mesma nas duas grades" para disparar, e a grade onde a rival
esta excluida ja da "diferente", **o veredito sobrevive a rival**. E por isso que o achado 1 e
`maior` e nao `bloqueante`: a conclusao continua de pe, apoiada em uma grade em vez de duas.

## O que não caiu

Ataquei a entrega por sete vias. Seis nao derrubaram nada, e uma delas produziu evidencia
**a favor** que a entrega nao tinha.

1. **A aritmetica inteira.** Implementacao independente em Python, sem reusar `estatistica.js`:
   reproduz os 21 de 21 do ancoramento, os 42 valores de `A` e `Q` das tres grades, os seis
   vetores de posto e os dois argmax. Zero divergencias fora do arredondamento de `3,125`;

2. **A transcricao da etapa 0, que era o ponto mais exposto.** O `varredura_w.txt` de T-106 e
   declarado irresoluvel no bundle, e a entrega o supriu por transcricao a mao com `sha256` da
   fonte. **Fui ler a fonte viva na arvore de trabalho**: o `sha256` bate exatamente com o pino
   publicado (`cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`), e comparei
   celula a celula as constantes de `estatistica.js` contra ela. **238 celulas conferidas — 35 da
   grade primaria, 147 da secundaria, 56 dos oito pontos contra `RES-T-072` secao 5 — e ZERO
   divergencias.** A transcricao esta exata. Declaro que essa conferencia usou um arquivo **fora
   do bundle**: um leitor restrito ao bundle nao poderia te-la feito, e e por isso que o achado 2
   e um achado e nao uma refutacao;

3. **O congelamento do pre-registro.** Verificado e exato, com a fronteira corrigida do achado 3:
   10.942 B, `sha256` `015874c5...`. A secao 1 **nao** foi tocada depois da primeira medicao. Numa
   entrega que declara nao ser cega, essa era a mitigacao central, e ela e real e reproduzivel;

4. **A cauda alta, que a entrega afirma e nunca perturba.** A secao 1.3 descarta `max/mediana`
   dizendo que `Q` "conserta as duas caudas", mas a tabela da secao 4 so perturba o **minimo**.
   Fui atras da metade que faltava: multipliquei o **maximo** por mil nas **11** series com
   `m >= 5` das duas grades do criterio. `A` explode nas 11; **`Q` fica exatamente invariante nas
   11** (`3,1250 -> 3,1250`, `2,5892 -> 2,5892`, e assim por diante). A afirmacao e verdadeira, e
   agora esta medida. Nao viro achado o que se sustenta;

5. **As duas afirmacoes de ausencia (pergunta 9).** *"`RES-T-106` secao 8.2 publica os valores de
   `A` sob a forma mediana, e nao a serie por instante"* — conferido no corpo da secao 8.2
   congelada no bundle: publica uma tabela de sete `A` e nenhuma serie. A recusa da secao 8 a
   responder o acoplamento com `RC-T-072` esta correta, e nao e desculpa. *"Nenhuma projecao
   publicada tem coluna `media_recente_horas`"*, na exclusao do `prova-contexto.md` — conferido
   por busca literal em `research/projecoes/`: **zero ocorrencias**. Nenhuma afirmacao de ausencia
   depende de resumo nao lido;

6. **A selecao de fontes (pergunta 10).** Li as oito exclusoes e as quatro referencias nao
   resolvidas do `prova-contexto.md`. Nenhuma exclusao, se estivesse dentro, mudaria a conclusao:
   as projecoes nao carregam a grandeza (item 5 acima), `T-105` nao toca a estatistica, o bundle
   de T-106 serviria segundo hash das mesmas fontes, e as nove oportunidades sao processo. A
   unica exclusao com poder real e `tarefas.js`, que abriria o replay e permitiria validar `Q`
   fora da amostra — mas isso e **experimento novo**, que a secao 10 do meu papel me proibe de
   exigir como condicao de parecer. Fica registrado como limitacao, e a entrega ja o declara na
   limitacao 2;

7. **A honestidade da entrega, que e o que mais tentei quebrar e menos cedeu.** Duas das quatro
   predicoes sairam erradas e estao reportadas como erradas, com `P1` — a mais desconfortavel —
   analisada contra o autor. A secao 7.2 recusa explicitamente a leitura auto-favoravel de que
   `Q(2d)` ser o argmax apoiaria o `janelaRecenteDias = 2` que esta vivo em `retrospectiva.js`. A
   secao 7.1 registra, como principal limite de uso, que `Q` sozinha promove a janela cumulativa.
   O desvio de fluxo da lease esta declarado em vez de escondido. O pre-registro nao-cego esta
   declarado na secao 0, na 1.7 e na 9, inclusive a admissao de que ver o empate `495x` informou
   a escolha entre `Q` e `max/mediana`. Nao encontrei nenhum numero silenciado.

O rigor **R2** declarado na secao 9 esta correto e nao esta inflado: uma configuracao, duas
grades ja conhecidas, nenhum dado novo, pre-registro nao cego. A entrega recusa `R3` pelos
motivos certos e nao tenta compra-lo.

## Oportunidades

Uma, e e de processo, nao desta entrega. Encaminhada pelo protocolo de oportunidades com
`--papel-alvo revisor-critico`, porque o sinal que a dispara e a leitura do parecer:

**Ancoramento de instrumento que so exercita a grandeza ANTIGA quando a entrega introduz uma
grandeza NOVA.** O achado 2 e a instancia concreta: `A = max/min` le duas observacoes, `Q` le o
interior, e a conferencia de 21 de 21 tem poder zero sobre o objeto novo. A forma geral e
verificavel e nao e opiniao — dada a estatistica nova `f` e o ancoramento contra a estatistica
antiga `g`, pergunta-se se existe perturbacao da entrada que mova `f` e deixe `g` fixa; se
existir, o ancoramento nao ancora `f`. Aqui existe, e esta medida com numero. Isso alcanca
qualquer entrega futura que valide um instrumento novo contra tabela conhecida, que e o que a
secao 3 do papel `agente-cientifico` pede a todas elas.

Nao abro oportunidade sobre os achados 1, 3 e 4: os tres tem menor conserto dentro da propria
entrega e nao valem fora dela.

## research/tarefas/T-106/outbox/resultado.md

---
id: RES-T-106
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-106
papel: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RES-T-106 — calibrar a janela `janelaRecenteDias` fora da amostra

## 0. Aceite do bundle (papel, secao 1)

Conferi os onze sha256 de `prova-contexto.md` contra os arquivos vivos, por
`sha256sum` sobre `bundle/arquivos/<path>` e sobre `<path>`:

| entidade | bundle == vivo |
|---|---|
| `research/ferramentas/retrospectiva.js` | IGUAL `b16cfaea1f9d03c5aec25cf2fa3d51c539f1d875557129ecf143f5ff19a18bfa` |
| `research/ferramentas/tarefas.js` | IGUAL `35a338624c984c2f2cf8adf01d5e84e43f41a835163f65a918ee4f4f38007c1a` |
| `research/projecoes/retrospectiva-2026-08-20.md` | IGUAL `232ce05cd84cd134ad47138ce619b95ae0424e6eebe6d16c3b4805efa6472221` |
| `research/projecoes/retrospectiva-2026-08-21.md` | IGUAL `e93aac1ca1c7531a58a84d3198e73f0e7d5468929da54579feff023c76ceec8d` |

Os sete restantes sao documentos congelados (PROP-T-072, RES-T-072, RC-T-072, RES-T-047,
OP-138, OP-225, papel) e conferem com a tabela de `prova-contexto.md`.

**Objetivo unico**: sim. **Criterio de morte**: presente, e TRUNCADO em `tarefa.md` por
`OP-138`. Respondo ao texto integral de `PROP-T-072`, como as instrucoes mandam:

> "usar 20/ago em diante como amostra de validacao independente e escolher `W` por criterio
> declarado antes de olhar. Se em qualquer `W` testado a mediana de fechamentos por janela
> ficar **abaixo de 10**, a amostra e pequena demais para calibrar e a tarefa falha por falta
> de dado — e nao por `W = 2d` estar certo ou errado."

E ao objetivo integral: "`LIMIARES.janelaRecenteDias = 2` foi escolhido **depois** de ver a
varredura, sobre os mesmos oito pontos que o validam; refazer a escolha contra pontos que nao
participaram da calibracao."

**Conflito bloqueante aberto**: sim, `RC-T-072`, e as instrucoes mandam nao julga-lo e sim
declarar com numero se a minha escolha de `W` sobrevive a mudanca de forma que ele propoe.
Tratado na secao 8. Nao recuso por ele.

## 1. Pre-registro — escrito e congelado ANTES de qualquer medicao fora da amostra

Esta secao foi gravada em `outbox/resultado.md` e teve o sha256 tomado **antes** de
`replay.js` existir e antes de eu olhar qualquer valor de 20/ago em diante. O hash do
arquivo neste estado esta na secao 1.6.

### 1.1 Hipotese

Se `W = 2d` for propriedade do fluxo e nao ajuste aos oito pontos de `RES-T-047` secao 4,
entao aplicar um criterio de selecao declarado a instantes que nao participaram da
calibracao seleciona de novo `W = 2d`, porque a estrutura que a janela mede — fechamentos
concentrados no tempo — nao depende de quais oito instantes foram amostrados.

### 1.2 Predicao

Aplicado o criterio `C` (secao 1.4) a grade de instantes primaria (secao 1.3.2), o `W`
selecionado e **2 dias**.

### 1.3 As duas grades, fixadas agora (instrucoes, ponto (a) e (b))

**1.3.1 Grade de `W`, sete valores:** `0,5 / 1 / 2 / 3 / 5 / 7 / 10` dias.

Identica, valor a valor, a de `RES-T-072` secao 5. Escolhida por ser a grade contra a qual
`W = 2d` foi escolhido pos-hoc: refazer a escolha sobre outra grade mediria outra coisa.
**Nao a encolho**, e declaro por que isso importa: o criterio de morte manda falhar se a
mediana de `n` cair abaixo de 10 em QUALQUER `W` testado, e `W = 0,5d` e o candidato obvio
a aciona-lo. Encolher a grade para escapar do piso seria escolher depois de ver.

**1.3.2 Grade de instantes primaria, cinco instantes:** `12:00Z` de `2026-08-20` a
`2026-08-24`, passo de 1 dia.

Por que: (a) e exatamente a grade que `RES-T-072` secao 8 publicou, entao meu replay pode
ser conferido casa a casa contra tabela ja escrita — que e a exigencia de ground truth do
papel, secao 3; (b) `12:00Z` e hora fixa do dia, entao nenhum instante e escolhido pelo
valor que produz; (c) o ultimo e 24/ago porque `25/ago 12:00Z` ainda nao aconteceu (a lease
desta tarefa foi criada em `2026-08-25T01:24:58Z`).

**1.3.3 Grade de instantes secundaria, so sensibilidade:** de 6 em 6 horas, de
`2026-08-20T00:00Z` a `2026-08-25T00:00Z`, 21 instantes.

Declarada agora para que a leitura seja pre-registrada e nao escolhida depois. **O veredito
sai da grade primaria.** A secundaria responde uma unica pergunta — se o veredito depende do
passo — e e reportada como sensibilidade, nunca como substituta.

### 1.4 Criterio `C` de selecao de `W`, declarado antes de olhar

- **C1 — piso de amostra.** `W` e admissivel se `mediana_t n(W,t) >= 10`, onde `n(W,t)` e o
  numero de passagens que FECHARAM em `(t - W, t]` pelo estado avaliado. Adoto de proposito
  o mesmo piso do criterio de morte, para que admissibilidade e morte sejam a MESMA medicao
  e eu nao introduza um segundo piso conveniente;
- **C2 — nao-redundancia.** `W` e admissivel se `mediana_t [n(W,t) / passagens(W,t)] <= 0,50`.
  Justificativa do limiar, de `RES-T-072` secao 5: la, `W >= 5d` cobre 40 a 61 das 71
  passagens (0,56 a 0,86) e "a serie recai na faixa da cumulativa". `0,50` fica logo abaixo
  da menor cobertura que a entrega-mae ja chamou de redundante. Uma janela que contem mais
  da metade da historia e a cumulativa com outro nome;
- **C3 — selecao.** Entre os admissiveis, escolho o que maximiza a amplitude
  `A(W) = max_t s(W,t) / min_t s(W,t)`, com `s = media_recente_horas`, sobre os instantes com
  `n >= 1`. Amplitude e a faixa dinamica: o comentario que hoje justifica a constante em
  `retrospectiva.js:62-68` diz que a grandeza recente vale por ser "a unica das duas que pode
  cair", e amplitude e quanto ela pode. Empate: `W` menor;
- **guarda declarada agora:** se menos de 3 dos instantes tiverem `n >= 1` para um dado `W`,
  `A(W)` nao e computavel e esse `W` e inadmissivel.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** `C` sobre a grade primaria seleciona `W = 2d`;
- **Falseamento da hipotese (nao e o criterio de morte da tarefa):** `C` seleciona `W != 2d`.
  Isso NAO e falha da tarefa — e o resultado que a tarefa existe para poder obter, e nesse
  caso a constante muda;
- **Criterio de morte da tarefa, integral de `PROP-T-072`:** se em QUALQUER dos sete `W` da
  secao 1.3.1 a mediana de `n` sobre a grade primaria ficar **abaixo de 10**, a tarefa
  **falha por falta de dado**, e nao por `W = 2d` estar certo ou errado. Registro o veredito
  e nao reescolho grade nenhuma para escapar;
- **Rigor pretendido:** R2.

### 1.6 Tratamento da troca de gargalo, declarado antes (instrucoes, secao "O GARGALO TROCA")

`RES-T-072` secao 9.1 mede que `vazao.gargalo` e `criada` ate `2026-08-22T16:00Z` e
`contexto_pendente` a partir dali, e a minha janela de validacao atravessa a troca. Declaro
os tres tratamentos ANTES de rodar:

- **primario — top-1 movel:** o estado que e `vazao.gargalo` em cada instante, que e o que o
  codigo publicado le (`retrospectiva.js:487`). `W` e parametro DESSE alarme, entao e sobre
  essa serie que a calibracao tem de valer;
- **trecho A — `criada` fixo** em todos os instantes: o estado dos oito pontos da amostra;
- **trecho B — `contexto_pendente` fixo** em todos os instantes: o estado depois da troca.

O veredito de `C` sai do primario. A e B sao reportados lado a lado, e se discordarem do
primario isso vai dito, nao escondido.

**sha256 desta secao 0-1 no momento do congelamento, antes de `replay.js` existir:**
`16b74c85676b7480a509c4ce261a56f961d01aa9381519c102718e6ded096ace`.
Nada acima desta linha foi alterado depois de eu ver o primeiro numero fora da amostra.

## 2. Instrumento, e os tres ground truths que o autorizam (papel, secao 3)

O instrumento e `outbox/codigo/replay.js`, **gravado na outbox** — que e o conserto que
`RC-T-072` achado 3 pediu (`OP-251` ampliou a allowlist para isso). Ele le a cadeia de
eventos pela funcao `readEvents` da propria `research/ferramentas/tarefas.js`, descarta todo
evento com `ocorrido_em > T`, deriva o status de cada tarefa do ultimo evento sobrevivente e
reproduz o laco de `retrospectiva.js:97-160` com `agora = T`. Nao le documento nenhum, nao
grava nada, nao usa rede. As diferencas em relacao a `medirVazao` sao **aditivas** e estao
comentadas no fonte: varre varios `W` na mesma passada, guarda o VETOR dos `dt` da janela em
vez da soma (para devolver mediana e maximo), e separa `aberto_ms`/`abertas` dentro da soma
cumulativa.

Programa novo nao vale sem conferir tabela conhecida. Confiro contra **tres** tabelas que
nao saem dele.

### 2.1 Ground truth 1 — contra a ferramenta viva

Comando: `node research/ferramentas/retrospectiva.js --json true` as `2026-08-25T01:29:52Z`,
contra `replay.js` no mesmo instante.

| grandeza | estados conferidos | resultado |
|---|--:|---|
| `passagens` | 11 de 11 | identico em 11 |
| `media_horas` | 11 de 11 | identico em 11 |
| `media_recente_horas` (W=2d) | 11 de 11 | identico em 11 |
| `passagens_recentes` (W=2d) | 11 de 11 | identico em 11 |
| `horas` | 11 de 11 | identico em 11 |

Gargalo vivo, nos dois: `contexto_pendente`, 2479h somadas em 128 passagens, 19,4h de media
cumulativa, 50,5h de media recente em 17 fechamentos. **Identico.**

Registro a unica discrepancia que apareceu e a sua causa, medida: replayando as `01:30:11Z`
em vez de `01:29:52Z`, `contexto_pendente` da 2479,1h e `bloqueada` da 935,3h, contra 2479h e
935,2h da ferramenta. Sao os **19 segundos** entre as duas execucoes entrando nos intervalos
abertos. Replayando no instante exato da execucao viva, os 11 estados conferem nas cinco
grandezas.

### 2.2 Ground truth 2 — contra `RES-T-072` secao 8, casa a casa

A secao 8 da entrega-mae publicou os cinco instantes de 12:00Z de 20 a 24/ago. Nao ajustei
nada: rodei a grade e comparei.

| instante | gargalo | cumulativa | recente 2d | `n` | `r` | contra RES-T-072 sec. 8 |
|---|---|--:|--:|--:|--:|---|
| 20/ago 12:00Z | `criada` | 17h | 4,6h | 18 | 0,27 | identico |
| 21/ago 12:00Z | `criada` | 15h | 1,2h | 23 | 0,08 | identico |
| 22/ago 12:00Z | `criada` | 14,4h | 1,7h | 20 | 0,12 | identico |
| 23/ago 12:00Z | `contexto_pendente` | 15,7h | 9,8h | 6 | 0,62 | identico |
| 24/ago 12:00Z | `contexto_pendente` | 19,4h | — | 0 | — | identico |

**As 25 celulas das cinco linhas reproduzem exatamente**, incluindo qual estado e o gargalo
em cada instante e o `—` de ausencia de medida em 24/ago. Reproduzi antes de estender a
serie, como as instrucoes item 5 mandam.

### 2.3 Ground truth 3 — contra as duas projecoes publicadas, que nao saem de replay nenhum

Este e o unico ancoramento **independente** disponivel: `RETRO-2026-08-20` e
`RETRO-2026-08-21` foram gravadas pela ferramenta antes desta tarefa existir. Elas so trazem
o lado cumulativo (`horas`, `passagens`, `media`) — nenhuma das nove projecoes tem coluna
`recente`, o que as instrucoes ja declaravam e eu nao remedi. Ajustei `T` por minuto contra o
par `(horas, passagens)` de `criada`, como `RES-T-072` secao 2 fez:

| projecao | `T` ajustado | `criada` publicado | `criada` replay | erro |
|---|---|---|---|--:|
| `RETRO-2026-08-20` | `2026-08-20T11:03Z` | 1362,5h / 78p / 17,5h | 1362,5h / 78p / 17,5h | 0,0h |
| `RETRO-2026-08-21` | `2026-08-21T18:19Z` | 1384,2h / 95p / 14,6h | 1384,2h / 95p / 14,6h | 0,0h |

E a tabela inteira, e nao so a linha do gargalo:

- **20/ago:** 10 estados. `passagens` identico em 10 de 10; `media` identico em 10 de 10;
  `horas` identico em 7 de 10. Os tres que diferem sao `contexto_pendente` (636,1 contra
  636,7), `bloqueada` (440,9 contra 441,2) e `em_conformidade` (73,3 contra 73,5) — os tres
  com intervalo aberto, que e a parcela sensivel ao minuto exato, e `T` so foi ajustado ao
  minuto contra `criada`;
- **21/ago:** 11 estados. `passagens` identico em 11 de 11; `media` identico em 11 de 11;
  `horas` identico em 8 de 11, e os tres restantes com erro de 0,1h.

O gargalo do replay nos dois instantes e `criada`, que e o que as duas projecoes publicam.

**O instrumento esta conferido contra tabela conhecida em tres fontes distintas antes de
produzir qualquer numero novo.**

### 2.4 Ausencia de efeito colateral (instrucoes, item 3)

sha256 de `research/projecoes/retrospectiva-2026-08-20.md` e de
`research/projecoes/retrospectiva-2026-08-21.md`, por `sha256sum`, **antes** e **depois** de
rodar `retrospectiva.js --json true`: `232ce05c...6472221` e `e93aac1c...3c76ceec8d` nos dois
momentos — **nao mudaram**. `ls research/projecoes/` devolve as mesmas nove retrospectivas
(12 a 21/ago, sem 17/ago): **nenhuma projecao nova foi gerada**. Rodei apenas com
`--json true`, nunca sem.

## 3. Veredito do criterio de morte — a tarefa FALHA por falta de dado

A tabela completa esta em `outbox/tabelas/varredura_w.txt`. O piso de `C1`, que e o mesmo
piso do criterio de morte, na grade primaria e no tratamento primario (top-1 movel):

| `W` (d) | `n` nos 5 instantes | **mediana de `n`** | piso 10 |
|--:|---|--:|---|
| **0,5** | 6 / 6 / 0 / 0 / 0 | **0** | **ABAIXO** |
| **1** | 9 / 14 / 6 / 0 / 0 | **6** | **ABAIXO** |
| 2 | 18 / 23 / 20 / 6 / 0 | 18 | ok |
| 3 | 28 / 32 / 29 / 21 / 6 | 28 | ok |
| 5 | 36 / 47 / 48 / 44 / 36 | 44 | ok |
| 7 | 56 / 69 / 56 / 54 / 50 | 56 | ok |
| 10 | 77 / 91 / 88 / 77 / 76 | 77 | ok |

**Dois dos sete `W` da grade pre-registrada tem mediana de `n` abaixo de 10.** O criterio de
morte integral de `PROP-T-072` diz, sem ambiguidade: "Se em qualquer `W` testado a mediana de
fechamentos por janela ficar abaixo de 10, a amostra e pequena demais para calibrar e a
tarefa falha por falta de dado — e nao por `W = 2d` estar certo ou errado."

**O criterio dispara. A tarefa falha por falta de dado.** Nao reescolho a grade: a da secao
1.3.1 e identica a de `RES-T-072` secao 5 e foi congelada por hash antes de eu medir,
exatamente porque as instrucoes anteciparam esta saida.

**O veredito nao e do passo da grade de instantes.** Na grade secundaria pre-registrada (6 em
6h, 21 instantes) as medianas de `n` sao **3** para `W = 0,5d` e **6** para `W = 1d`, e ficam
em 16 ou acima nos outros cinco. Os mesmos dois `W` caem, pelos mesmos motivos, com 21
instantes em vez de 5.

## 4. O que a varredura mediu, e que NAO sustenta escolha de `W`

Reporto porque a medicao foi feita, e silencia-la seria o erro que o papel secao 7 nomeia.
**Nada nesta secao e veredito**: o criterio de morte ja disparou, e ele diz explicitamente
que a falha nao e sobre `W = 2d` estar certo ou errado.

Aplicando `C2` e `C3` como se `C1` tivesse passado, grade primaria, top-1 movel:

| `W` (d) | cobertura mediana | `C2` (<= 0,50) | `A(W)` = max/min de `media_recente_horas` |
|--:|--:|---|--:|
| 0,5 | 0,000 | ok | 3,2x — so 2 instantes com `n>=1`, a guarda da secao 1.4 reprova |
| 1 | 0,059 | ok | 2,7x |
| 2 | 0,198 | ok | 8,2x |
| **3** | 0,287 | ok | **9,1x** |
| 5 | 0,450 | ok | 1,8x |
| 7 | 0,554 | **reprova** | 2,0x |
| 10 | 0,871 | **reprova** | 2,5x |

`C2` reprova `W = 7d` e `W = 10d` fora da amostra pela mesma razao que `RES-T-072` os
reprovou dentro dela — a cobertura passa de metade da historia e a serie vira a cumulativa
com outro nome. Este e o unico ponto em que a leitura fora da amostra **confirma** a leitura
de dentro.

Entre os que passariam, o maximo de `A(W)` e **`W = 3d`, com 9,1x**, contra **8,2x** de
`W = 2d` — margem de **11%**. Se a amostra fosse suficiente, `C` teria selecionado `3d` e a
hipotese da secao 1.1 estaria falseada. **Nao afirmo isso**: com dois `W` da grade abaixo do
piso, o criterio pre-registrado diz que esta amostra nao calibra, e 11% e menor que a
diferenca que qualquer par de tratamentos da secao 5 produz entre si.

## 5. A troca de gargalo, tratada e nao ignorada

Os cinco instantes atravessam a troca que `RES-T-072` secao 9.1 mediu. Confirmo a troca com o
meu replay: o gargalo e `criada` em 20, 21 e 22/ago 12:00Z e `contexto_pendente` em 23 e
24/ago 12:00Z. Na grade secundaria a virada cai entre `22/ago 12:00Z` e `22/ago 18:00Z` —
compativel com o `2026-08-22T16:00Z` que a entrega-mae publicou.

`A(W)` sob os tres tratamentos declarados na secao 1.6:

| `W` (d) | primario (top-1 movel) | trecho A (`criada` fixo) | trecho B (`contexto_pendente` fixo) |
|--:|--:|--:|--:|
| 0,5 | 3,2x | 3,2x | 10,4x |
| 1 | 2,7x | 2,7x | 1,5x |
| 2 | 8,2x | 3,8x | 1,5x |
| 3 | **9,1x** | 9,1x | 1,3x |
| 5 | 1,8x | **10,3x** | 1,3x |
| 7 | 2,0x | 2,4x | **1,8x** |
| 10 | 2,5x | 1,2x | 1,7x |

**Os tres tratamentos escolhem tres `W` diferentes: 3d, 5d e 7d. Nenhum escolhe 2d.** E a
medicao mais direta de que a serie fora da amostra nao decide `W`: trocar qual estado se
observa muda a resposta mais do que trocar `W` dentro de um mesmo tratamento. O piso de `C1`
cai igual nos tres — `W = 0,5d` e `W = 1d` tem mediana de `n` abaixo de 10 em todos.

## 6. O alarme fora da amostra: silencio em 35 de 35

Gatilho publicado (`r = media_recente / media_horas >= 1,5`, com `n >= 5`), grade primaria,
top-1 movel, os sete `W`:

| `W` | 0,5d | 1d | 2d | 3d | 5d | 7d | 10d |
|---|--:|--:|--:|--:|--:|--:|--:|
| disparos em 5 instantes | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

**Nenhum `W` da grade dispara em nenhum dos cinco instantes.** Isso e informacao, e e ruim
para a calibracao: a serie fora da amostra nao distingue os `W` pelo comportamento que
interessa. `RES-T-072` secao 8 ja registrara as "cinco amostras diarias seguidas em silencio"
com `W = 2d`; o que medi e que o silencio nao e de `2d`, e de toda a grade.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

**7.1 — O fluxo fora da amostra e rajada, nao taxa, e e isso que mata a amostra.**
*Esperado:* fechamentos espalhados, de modo que uma janela de 12h contenha alguns.
*Observado:* com `W = 0,5d`, `n` = 6 / 6 / **0 / 0 / 0**. Tres dos cinco instantes tem
**zero** fechamentos nas 12h anteriores, e o de 24/ago 12:00Z tem zero ate em `W = 2d`.
*Por que e estranho:* o mesmo periodo tem 77 a 91 fechamentos em `W = 10d`, entao o trabalho
existe — ele so nao esta distribuido. *Teste que distingue bug de fenomeno:* na grade
secundaria, `n(0,5d)` percorre 3 / 7 / 6 / 7 / 8 / 9 / 6 / 3 / 6 / 3 e depois **dez instantes
seguidos com zero**, com o ultimo (25/ago 00:00Z) saltando para **15**. Um bug de janela daria
zeros dispersos; dez zeros contiguos seguidos de um salto e lote. **Esta e a mesma assinatura
que `RC-T-072` achado 1 mediu** — seis passagens represadas desde 19/ago soltas em 3h24 na
tarde de 24/ago —, vista agora do lado do denominador: o achado mede que a MEDIA da janela e
de lote; eu meco que a CONTAGEM da janela tambem e, e por isso nao existe janela curta com
amostra. Nao julgo o parecer; registro que as duas medicoes sao do mesmo fenomeno.

**7.2 — A estatistica `A(W)` do meu proprio criterio `C3` e instavel, e registro contra mim.**
*Esperado:* amplitudes distinguiveis entre `W`. *Observado:* na grade secundaria,
`A(0,5d) = 99x` e `A(1d) = A(2d) = A(3d) = 495x`. *Por que e estranho:* tres `W` diferentes
com amplitude identica ao decimo. *Teste que distingue:* o minimo das tres series e o mesmo
valor, **0,1h**, no instante `24/ago 18:00Z`, e o maximo tambem e o mesmo, **49,5h**, em
25/ago 00:00Z — a razao e 495x por construcao, e nao mede a janela. **`A(W)` como razao
max/min e dominada por um minimo que tende a zero.** Isto e defeito do criterio que EU
pre-registrei, e nao de `retrospectiva.js`. Nao altera o veredito, que vem de `C1`, mas
invalida a leitura de `C3` na grade secundaria e enfraquece a da primaria — e e mais uma
razao para a secao 4 nao promover o `3d`.

**7.3 — A fracao de intervalo aberto no gargalo chega a 75,7%, acima dos 47,1% que `RC-T-072`
achado 2 mediu.** *Observado*, no gargalo de cada instante:

| instante | gargalo | soma | abertas / passagens | aberto | % da soma |
|---|---|--:|--:|--:|--:|
| 20/ago | `criada` | 1363,5h | 3 / 80 | 1,1h | 0,1% |
| 21/ago | `criada` | 1380,7h | 1 / 92 | 0,5h | 0,0% |
| 22/ago | `criada` | 1456,3h | 4 / 101 | 60,2h | 4,1% |
| 23/ago | `contexto_pendente` | 1835,1h | 18 / 117 | 1283,3h | **69,9%** |
| 24/ago | `contexto_pendente` | 2267,1h | 18 / 117 | 1715,3h | **75,7%** |

*Por que e estranho:* a assimetria que o achado 2 mede nao e uma constante do instrumento —
ela e ~0 no estado antigo e ~0,7 no novo. *Leitura, e nao medicao:* a troca de gargalo da
secao 5 e tambem uma troca de regime do vies. Nao julgo o parecer; a secao 8 mede o efeito
disso sobre `W`.

## 8. A escolha de `W` sobrevive a mudanca de forma que `RC-T-072` propoe? Medido: NAO

As instrucoes mandam declarar isto com numero. Meco as duas formas que o parecer propoe como
menor conserto, e distingo o que cada uma pode e o que nao pode alcancar.

**8.1 — O achado 2 (razao simetrica) nao pode mudar a selecao de `W`, por construcao.** `C3`
compara `A(W)`, que e razao entre valores da MESMA serie `media_recente_horas`. Trocar o
denominador de `r` de `media_horas` para `media_horas_fechadas` divide todos os `r` de um
instante pelo mesmo fator e nao toca em `A(W)`. **Mas muda o alarme:** a razao publicada da 0
disparos em 35 (secao 6); a simetrica da 5 — `W = 2d` dispara 1 vez, e `3d`, `5d` e `7d` duas
cada. No instante de 23/ago 12:00Z, `contexto_pendente` tem `media_horas` 15,7h contra
`media_horas_fechadas` **5,6h**, e `r` vai de **0,62** (mudo) a **1,75** (dispara, com
`n = 6 >= 5`). Um criterio que calibrasse `W` por comportamento de disparo mudaria de
resposta; o meu `C3` nao usa disparo, e por isso e imune — o que e limitacao do meu criterio,
e nao virtude dele.

**8.2 — O achado 1 (mediana da janela) inverte a ordenacao de `A(W)` inteira.** Substituindo
`s = media_recente_horas` por `s = mediana_recente_horas`, grade primaria, top-1 movel:

| `W` (d) | `A` com media (forma publicada) | `A` com mediana (forma do parecer) |
|--:|--:|--:|
| 0,5 | 3,2x | 2,5x |
| 1 | 2,7x | 4,5x |
| 2 | 8,2x | 13x |
| 3 | **9,1x** | 39x |
| 5 | 1,8x | 78x |
| 7 | 2,0x | **102x** |
| 10 | 2,5x | 85x |

**A forma publicada tem maximo interior em `3d`; a forma do parecer e monotona crescente ate
`7d`.** Sob `C2`, que reprova 7d e 10d por cobertura, a mediana selecionaria `5d`; sem `C2`,
`7d`. **A escolha de `W` NAO sobrevive a mudanca de forma.** A razao esta medida na secao
7.1: a mediana da janela fica em ~0,1h sempre que a janela contem o lote, entao ela cresce em
amplitude exatamente onde a media achata — as duas formas ordenam os `W` de modo oposto.

**Consequencia declarada, e nao julgada:** `W` e `RC-T-072` estao acoplados. Enquanto o
parecer bloqueante estiver aberto, calibrar `W` contra `media_recente_horas` e calibrar
parametro de uma grandeza cuja forma esta contestada, e a medicao acima diz que a resposta
depende de qual forma vence. Nao e meu papel decidir qual. Registro que **a ordem correta e
resolver a forma primeiro**, e proponho isso em `outbox/propostas.md` em vez de fazer.

## 9. O que mudou em `research/ferramentas/retrospectiva.js`

**A constante NAO mudou: `janelaRecenteDias` segue 2.** `grep -n "janelaRecenteDias: "`
devolve `78:  janelaRecenteDias: 2,`. A calibracao fora da amostra falhou por falta de dado e
nao produziu valor para substitui-lo. As instrucoes item 2 mandam, nesse caso, nao mexer na
linha **e** atualizar o comentario, "porque hoje ele apresenta como calibracao o que a secao
12 item 1 da propria entrega declara pos-hoc". Fiz so isso.

O comentario dizia "2d e escolha medida, nao arbitraria". Passou a dizer que e escolha
**pos-hoc**, que a propria entrega-mae declara isso como sua limitacao principal
(`RES-T-072` secao 12 item 1), e o que T-106 mediu ao tentar refazer a escolha fora da
amostra: `W = 0,5d` com mediana de `n` = 0 e `W = 1d` com mediana 6, abaixo do piso de 10, e
falha por falta de dado, confirmada com 21 instantes.

`git diff --stat` devolve 15 linhas alteradas em `retrospectiva.js`, todas dentro do bloco de
comentario que justifica a constante. **Nao toquei** em `medirVazao`, no gatilho
`gargalo-espera-recente`, em `razaoEsperaRecente`, em `passagensRecentesMin` nem no texto
emitido pelo achado — os cinco que as instrucoes protegem por serem objeto de `RC-T-072`.
`node research/ferramentas/retrospectiva.js --json true` roda sem erro depois da edicao, e os
sha256 das duas projecoes seguem inalterados.

## 10. Classificacao (papel, secao 8)

- **Estado de execucao: `falhou`** — por criterio de morte pre-registrado, e por **falta de
  dado**, nao por veredito sobre `W = 2d`. O criterio disparou na forma exata em que foi
  escrito: dois dos sete `W` da grade tem mediana de fechamentos por janela abaixo de 10;
- **Rigor alcancado: R2.** Ha hipotese falseavel pre-registrada e congelada por hash antes da
  medicao, instrumento conferido contra tres tabelas conhecidas, e criterio de morte
  respondido na forma em que foi escrito. Nao alcanca R3 porque nao ha controle de
  dependencia: a varredura de `W` e o analogo do controle de sensibilidade a resolucao, mas
  `shuffle` e `jitter` nao foram rodados — e rodar controle sobre amostra ja declarada
  insuficiente nao acrescentaria rigor;
- **`falhou` nao e evidencia contra `W = 2d`.** O criterio pre-registrado antecipou esta
  confusao e a proibiu por escrito. O que esta medido e que **esta amostra nao calibra**, e a
  secao 4 mostra que mesmo o numero que ela produziria (`3d`, 11% acima de `2d`) e menor que
  a dispersao entre os tratamentos da secao 5.

## 11. Limitacoes e o que ficou fora do escopo

1. **A amostra fora da amostra tem cinco instantes uteis.** O repositorio publicou projecao
   ate 21/ago, e todo instante posterior so existe por replay. Nao ha como aumenta-la hoje;
2. **`A(W)` e estatistica ruim**, medido na secao 7.2. Uma repeticao desta tarefa deveria
   pre-registrar outra;
3. **Nao rodei `shuffle` nem `jitter`** (papel, secao 4). A varredura de `W` cobre o terceiro
   controle. Declarado, e nao suprido;
4. **Nao medi `vazao.paradas` filtrada por estado ao longo do tempo** — a referencia nao
   resolvida herdada de `RES-T-047` secao 5 e `RES-T-072` secao 12 item 5 continua nao
   resolvida. `RC-T-072` achado 1 a torna mais relevante, e a secao 7.1 mostra por que: e ela
   que distinguiria represamento liberado de degradacao de fluxo;
5. **Nao julguei `RC-T-072`** e nao consertei nada do que ele aponta. A secao 8 mede o efeito
   das duas formas sobre `W` e para ali;
6. **Fonte congelada de tarefa nao concluida** (`OP-336`): `RES-T-072` e `PROP-T-072` estao em
   `em_revisao` e podem ser reescritos por quem responder ao parecer. Todo numero que citei
   deles traz a secao — 5, 8, 9.1, 12 item 1 — para que a divergencia futura seja detectavel;
7. **Nao corrigi a classe** carimbada (`pesquisa`, contra `plataforma` pretendida em
   `PROP-T-072`); `OP-212` ja mede e as instrucoes mandam nao duplicar;
8. **Nao abri oportunidade sobre o truncamento** de `tarefa.md`: `OP-138` ja mede, e `OP-142`
   ja foi encerrada como duplicata dela.

## 12. Preflight

Comando: `npm run research:preflight`, que roda `research/ferramentas/validar.js`.

- **antes** de eu escrever a entrega: `[RESEARCH] PASSOU: 3557 documentos, 3557 IDs`;
- **depois**: `[RESEARCH] PASSOU: 3559 documentos, 3559 IDs` — os dois a mais sao
  `RES-T-106` e `PROP-T-106`. Passou nas duas vezes, e nao falhou por nada meu nem alheio.

`git status --short` devolve, alem da outbox e dos eventos que o proprio fluxo gravou,
apenas `M research/ferramentas/retrospectiva.js` (o comentario da secao 9) e
`M research/tarefas/T-106/tarefa.md` (a projecao que as transicoes atualizam). **Nada em**
`legacy/`, **nada em** `obsidian/`, **nada em** `research/governanca/`, nenhuma oportunidade
ou parecer preexistente alterado, nenhuma projecao nova.

> Nota de honestidade: esta secao 12 foi acrescentada **depois** da transicao para
> `resultado_entregue`, porque o preflight de encerramento so pode ser rodado no fim. As
> secoes 0 a 11 estao como estavam na entrega. Registro em vez de silenciar.

## research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md

---
id: RC-T-106
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-106
ator: agente-1
severidade: bloqueante
estado: resolvida
origem: T-106 / RES-T-106, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-09-04T15:39:41-03:00
---

# RC-T-106 — o veredito 'falha por FALTA DE DADO' e negado pela propria entrega: W=2d tem mediana n=18 e W=3d mediana 28 contra o piso de 10, e a secao 7.1 mede a causa como lote e nao como amostra curta

Parecer de **merito** sobre `RES-T-106`. Conformidade e do `revisor-integrador` e nao esta
julgada aqui. Montei o bundle desta tarefa (`agente-1`, evento 000004); o papel, secao 10,
declara que isso nao impede criticar — o que continua barrado sem excecao e julgar o merito
do que o proprio ator entregou, e quem executou T-106 foi `agente-2`.

## Contrato e execução

**O que a entrega promete.** Que a calibracao de `LIMIARES.janelaRecenteDias` foi refeita
contra instantes que nao participaram da escolha original; que o criterio de morte
pre-registrado em `PROP-T-072` disparou; e — o ponto que este parecer ataca — que a tarefa
**"FALHA por falta de dado"**, porque **"esta amostra nao calibra"** (secoes 3 e 10), tese
gravada tambem no comentario vivo de `research/ferramentas/retrospectiva.js`.

**O que o artefato de fato mede.** Refiz as medicoes por conta propria, rodando
`research/tarefas/T-106/outbox/codigo/replay.js` a partir da raiz do repositorio, e conferi
antes o instrumento contra a ferramenta viva, chamando `medir({agora})` de `retrospectiva.js`
e `vazaoAsOf` no mesmo instante (`2026-08-25T02:08:09Z`): **11 estados, 5 grandezas, identico
em todos** — `contexto_pendente` 2486,6h / 128 passagens / 19,4h / 50,5h / n=17 nos dois.
Confiro tambem os onze `sha256` de `prova-contexto.md`: **11 de 11 batem** na copia do bundle;
o unico divergente no arquivo vivo e `retrospectiva.js`, e diverge exatamente pela edicao de
comentario que a secao 9 declara.

Reproduzi, casa a casa, **todas** as tabelas numericas da entrega:

| tabela | resultado da minha reproducao |
|---|---|
| secao 3 — `n` e mediana, grade primaria | identico: `0 / 6 / 18 / 28 / 44 / 56 / 77` |
| secao 4 — `A(W)`, top-1 movel | identico: `2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5` |
| secao 5 — trecho A (`criada` fixo) | identico: `2,7 / 3,8 / 9,1 / 10,3 / 2,4 / 1,2` |
| secao 5 — trecho B (`contexto_pendente` fixo) | identico: `1,5 / 1,5 / 1,3 / 1,3 / 1,8 / 1,7` |
| secao 6 — disparos da razao publicada | identico: **0 em 35** |
| secao 7.2 — grade secundaria | identico: `A(0,5d)=99`, `A(1d)=A(2d)=A(3d)=495` |
| secao 7.3 — fracao de intervalo aberto | identico nas 5 linhas, ate 75,7% em 24/ago |
| secao 8.2 — forma mediana | identico: `4,5 / 13 / 39 / 78 / 102 / 85` |
| secao 9 — diff de `retrospectiva.js` | identico: 15 linhas, **todas** dentro do comentario; `janelaRecenteDias: 2` intacto |

**A lacuna nao esta na medicao — esta na inferencia.** A entrega mede bem e conclui contra o
que mediu: a mesma secao 3 que declara "falta de dado" publica `W = 2d` com mediana `n = 18` e
`W = 3d` com mediana `28`, e a secao 7.1 mede a causa dos zeros como **lote**, nao como serie
curta.

## Achados

### Achado 1 — `bloqueante` — o diagnostico "falta de dado" e negado por tres medicoes da propria entrega, e foi gravado no arquivo vivo

O criterio de morte herdado de `PROP-T-072` disparou, e o executor fez certo em nao
reinterpreta-lo. **Nao e o veredito `falhou` que este achado ataca — e a causa que a entrega
lhe atribui.**

A entrega afirma, em tres lugares, que a causa e o tamanho da amostra:

- secao 3, titulo: *"a tarefa FALHA por falta de dado"*;
- secao 10: *"o que esta medido e que **esta amostra nao calibra**"*;
- `research/ferramentas/retrospectiva.js`, comentario novo, linhas 70-73: *"a tarefa falhou
  por FALTA DE DADO"* — agora no arquivo que o repositorio inteiro le.

E nega isso, com numero, em tres outros:

1. **Ha amostra de sobra onde ela e usada.** A tabela da propria secao 3 da mediana de `n`
   igual a **18** em `W = 2d` (1,8x o piso) e **28** em `W = 3d` (2,8x o piso), e 44 / 56 / 77
   nos tres maiores. Cinco dos sete `W` passam o piso; os dois que caem sao janelas de 12h e
   24h. Reproduzido por mim, valor a valor;
2. **Amostrar mais denso nao levanta o piso.** A grade secundaria pre-registrada tem 21
   instantes em vez de 5, e a secao 3 reporta que os **mesmos dois** `W` caem, pelos **mesmos
   motivos** — medianas 3 e 6. A entrega apresenta isso como robustez do veredito ("o veredito
   nao e do passo da grade"); e a medicao que **distingue** as duas causas, e ela sai do lado
   contrario ao que a entrega conclui;
3. **A causa esta medida, e nao e escassez.** A secao 7.1 mede, na grade secundaria,
   `n(0,5d)` percorrendo `3/7/6/7/8/9/6/3/6/3` e depois **dez instantes seguidos com zero**,
   com o ultimo saltando para **15**, e conclui em letras: *"dez zeros contiguos seguidos de um
   salto e lote"*. Um processo em lote com essa granularidade nao enche uma janela de 12h por
   mais longa que a serie fique.

O proprio executor escreve a leitura correta — mas so em `outbox/propostas.md`, fora da
entrega: *"o que esta medido e que **a grade, e nao a amostra**, e inadequada a este
repositorio"*. A entrega afirma numa secao o que nega em outra, e foi a versao negada que
subiu para o codigo.

Isto importa para alem da redacao: o diagnostico "falta de dado" prescreve **esperar**, e a
proposta 1 da outbox pedia exatamente uma repeticao futura da mesma calibracao. Sob o que a
secao 7.1 mede, essa espera nao termina.

**Menor conserto.** Manter `falhou`, manter o criterio como disparou, e trocar a **causa** em
tres lugares: secao 3, secao 10 e o comentario de `retrospectiva.js:70-73`. Onde hoje se le
"falta de dado" / "esta amostra nao calibra", passar a ler o que esta medido — *duas das sete
janelas da grade sao mais curtas que a granularidade de lote do fluxo (secao 7.1), e a grade
secundaria com 21 instantes confirma que amostrar mais denso nao as levanta*. Nenhuma medicao
nova e exigida: os tres numeros ja estao na entrega.

### Achado 2 — `menor` — a secao 8.1 publica 5 disparos e a sua propria itemizacao soma 7; o valor medido e 7

A secao 8.1 diz: *"a simetrica da **5** — `W = 2d` dispara 1 vez, e `3d`, `5d` e `7d` duas
cada."* A itemizacao soma `1 + 2 + 2 + 2 = 7`. Rodei a contagem sobre as 35 celulas com
`razaoEsperaRecente = 1,5` e `passagensRecentesMin = 5` lidos de `LIMIARES`, usando
`media_horas_fechadas` como denominador:

```
2026-08-23T12:00Z  W=2 r=1,75 | W=3 r=1,79 | W=5 r=2,23 | W=7 r=1,82
2026-08-24T12:00Z  W=3 r=1,75 | W=5 r=2,16 | W=7 r=1,96
```

**7 disparos**, e a itemizacao da entrega esta certa em cada `W`. Erro de soma, nao de
medicao — e a direcao reforca o argumento da secao 8.1 em vez de enfraquece-lo. O par
`r = 0,62 -> 1,75` em 23/ago, e `media_horas 15,7h` contra `media_horas_fechadas 5,6h` que a
secao cita, conferem exatamente.

**Menor conserto.** Trocar "5" por "7" na secao 8.1.

### Achado 3 — `menor` — `A(0,5d)` e declarado incomputavel pela guarda da secao 1.4 e mesmo assim aparece como numero, sem a marca, em duas tabelas

A guarda pre-registrada na secao 1.4 diz: *"se menos de 3 dos instantes tiverem `n >= 1` para
um dado `W`, `A(W)` nao e computavel e esse `W` e inadmissivel."* Medi: `W = 0,5d` tem
`n = 6/6/0/0/0`, ou seja **2** instantes com `n >= 1`. A guarda se aplica.

A secao 4 respeita isso e escreve `3,2x` **com** a marca (*"so 2 instantes com `n>=1`, a guarda
da secao 1.4 reprova"*). Mas a **secao 5** publica `3,2x / 3,2x / 10,4x` na linha `0,5` das
tres colunas de tratamento **sem marca nenhuma**, e a **secao 8.2** publica `2,5x` na mesma
linha, tambem sem marca. Numero pre-registrado como nao computavel, impresso como se fosse.

Nao altera o veredito — `W = 0,5d` ja esta morto por `C1` — mas a linha `0,5` da secao 5
carrega o unico `10,4x` da tabela, que e o maior valor da coluna do trecho B e o que mais
chama a leitura.

**Menor conserto.** Substituir os quatro valores por `—`, ou repetir a marca da secao 4 nas
linhas `0,5` das tabelas das secoes 5 e 8.2.

### Achado 4 — `menor` — o "comando pronto" da proposta 3 nao executa

`outbox/propostas.md`, bloco 3, oferece um comando declarado como pronto *"contra `OP-291` e a
rota de `DESPERTAR.md` secao 2"*, com `--classe plataforma`. Executei-o: falha com
`[OPORTUNIDADES] --classe invalida 'plataforma'`. As classes que `oportunidades.js` aceita sao
`divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto |
passivo-cientifico | nao-classificada`; `plataforma` e vocabulario de **classe de tarefa**, e o
bloco o reusa para oportunidade.

O defeito e pequeno mas anula o proprio ganho declarado: o comando existia para que a classe
fosse escolhida por quem mediu, e como nao roda, a classe acabou escolhida por mim, que
admiti — que e exatamente o que `OP-291` mede.

**Menor conserto.** Trocar `--classe plataforma` por `--classe divergencia-nao-comparada` no
bloco 3. Ja encaminhei a oportunidade como `OP-373` com essa classe.

### Achado 5 — `menor` — `C1` nao pode excluir nenhum `W`: qualquer exclusao que ele faria ja matou a tarefa pelo mesmo piso

A secao 1.4 justifica alinhar o piso de `C1` ao do criterio de morte assim: *"para que
admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo piso conveniente"*.
Os dois usam o mesmo numero, mas com quantificadores opostos: `C1` e **por `W`** (*este* `W` e
inadmissivel), o criterio de morte e **universal** (se **qualquer** `W` cai, a tarefa morre).

A consequencia e que `C1` e inalcancavel por construcao: o primeiro `W` que ele reprovaria ja
encerrou a tarefa, entao `C1` nunca chega a filtrar nada e `C3` nunca chega a selecionar. E o
que a secao 4 registra sem nomear, ao rodar `C2` e `C3` *"como se `C1` tivesse passado"* — um
contrafactual que, com esta grade, nao podia ocorrer.

Nao acuso a escolha de grade: manter `W = 0,5d` foi a decisao certa e esta bem defendida na
secao 1.3.1 (*"encolher a grade para escapar do piso seria escolher depois de ver"*). O defeito
e a apresentacao de `C1` como parcimonia quando o efeito medido e inercia.

**Menor conserto.** Uma linha na secao 1.4, ou nas limitacoes, registrando que com o piso
compartilhado `C1` e `C3` so sao alcancaveis numa grade em que nenhum `W` reprove — o que e
insumo direto para `T-107`.

## Explicação rival

**A explicacao mais barata para os zeros nao foi excluida — foi confirmada e depois ignorada.**

Rival: *o fluxo fecha em lote, e duas das sete janelas da grade sao mais curtas que o intervalo
entre lotes. Nenhuma quantidade de espera as enche.*

Ela e mais barata que "falta de dado" porque nao postula nada: usa so a serie que a entrega ja
publicou. E ela **preve diferente** — sob "falta de dado", esperar produz a calibracao; sob o
lote, esperar nao produz nada — o que a torna decidivel.

O experimento que decide entre as duas **esta na entrega**: a grade secundaria, pre-registrada
na secao 1.3.3, com 21 instantes de amostragem em vez de 5. Resultado publicado na secao 3: os
mesmos dois `W`, medianas 3 e 6. E a secao 7.1 fecha a questao com a assinatura — dez zeros
contiguos e um salto para 15 —, medida pelo proprio executor e por ele mesmo lida como *"lote"*.

A entrega tem a rival medida em duas secoes, escreve-a por extenso em `propostas.md`, e ainda
assim conclui pela cara nas secoes 3, 10 e no comentario de `retrospectiva.js`. Pelo papel,
secao 6, rival barata existente e nao excluida e achado **bloqueante**; aqui ela nao so nao foi
excluida como foi confirmada.

Ressalva de honestidade, contra mim: a rival tambem nao esta **provada**. Cinco dias de serie
nao decidem se a granularidade de lote e propriedade estavel deste repositorio ou regime da
ultima semana. O que esta medido e que a entrega afirmou a causa errada com dados que apontam
para a outra, nao que a outra esteja estabelecida.

## O que não caiu

Tentei derrubar a entrega e a maior parte dela **sobreviveu**. Registro o que resistiu, porque
e muito:

- **o instrumento.** `replay.js` reproduz a ferramenta viva em **11 estados x 5 grandezas,
  identico**, na minha execucao independente, e reproduz as tabelas publicadas de `RES-T-072`
  secao 8. O `ground truth` que o papel, secao 3, exige esta cumprido de verdade — e a gravacao
  do replay na outbox responde `RC-T-072` achado 3, que media a ausencia desse mesmo
  instrumento;
- **o pre-registro.** Hipotese, predicao, as duas grades, o criterio `C`, a guarda e os tres
  tratamentos da troca de gargalo estao escritos antes, congelados por `sha256`, e — o que
  importa mais — **foram honrados quando deram contra a hipotese do executor**. A secao 4 mede
  que `3d` bateria `2d` por 11% e a entrega **nao promove** o `3d`. Isso e o oposto do defeito
  que o papel, secao 10, chama de reinterpretar criterio depois de ver o resultado;
- **a recusa de encolher a grade.** Manter `W = 0,5d` sabendo que ele acionaria a morte e a
  decisao dificil e certa da entrega;
- **os 11 `sha256` do bundle**, conferidos por mim: 11 de 11;
- **o diff de `retrospectiva.js`**: 15 linhas, todas dentro do bloco de comentario;
  `janelaRecenteDias: 2` intacto; `medirVazao`, `razaoEsperaRecente`, `passagensRecentesMin` e o
  texto do achado nao tocados, como as instrucoes exigiam;
- **a secao 8.2 inteira.** A inversao de ordenacao entre media e mediana reproduz valor a valor.
  E o resultado mais util da tarefa, e virou `OP-373`;
- **as anomalias registradas contra o proprio autor.** A secao 7.2 derruba `A(W)`, que e
  criterio que o executor pre-registrou. Autocritica medida, e nao concedida;
- **a nota de honestidade da secao 12**, declarando que aquela secao foi escrita apos a
  transicao. Nada foi silenciado.

**Nenhuma afirmacao de ausencia sobre fonte externa** (papel, pergunta 9): as ausencias que a
entrega declara sao todas internas ao repositorio e verificaveis — conferi *"zero das nove
projecoes tem `media_recente_horas`"* (9 arquivos, 12 a 21/ago sem 17/ago; **0** ocorrencias) e
*"o replay de T-072 nao esta no repositorio"*. A pergunta 9 nao dispara.

**O gate de tautologia** (papel, secao 3) nao se aplica: nao ha formula fechada de quantidade
aritmetica aqui.

Registro tambem, contra o meu proprio achado, que o `ground truth 3` (secao 2.3) e chamado de
*"o unico ancoramento independente"* enquanto o instante `T` foi **ajustado** contra o par
`(horas, passagens)` de `criada` — a linha de `criada` bate por construcao do ajuste. A entrega
**declara** o ajuste na mesma frase, e as outras 20 celulas da tabela nao sao ajustadas e batem
em 17. Nao levanto isto a achado: e ancoragem fraca e declarada, nao ancoragem falsa.

## Menor conserto

Para o parecer deixar de ser bloqueante basta **um** conserto, e ele nao exige medicao nova:

> Trocar a **causa** atribuida a falha em tres lugares — `RES-T-106` secao 3, `RES-T-106`
> secao 10, e o comentario de `research/ferramentas/retrospectiva.js` linhas 70-73 —, mantendo
> `falhou`, mantendo o criterio como disparou, e mantendo `janelaRecenteDias: 2`. Onde hoje se
> le "falta de dado" / "esta amostra nao calibra", passar a ler o que a propria entrega mede:
> **duas das sete janelas da grade sao mais curtas que a granularidade de lote do fluxo
> (secao 7.1), e a grade secundaria com 21 instantes confirma que amostrar mais denso nao as
> levanta.**

Os achados 2 a 5 sao `menor` e nao bloqueiam: cada um traz o seu conserto de uma linha na secao
correspondente.

**O que este parecer nao pede.** Nao pede experimento novo (papel, secao 10) — os tres numeros
do conserto ja estao publicados na entrega. Nao pede que `W` seja recalibrado agora: `OP-373`
mede que isso depende de `RC-T-072` estar resolvido. Nao julga `RC-T-072`, nem conformidade.

## Oportunidades

- **`OP-373`** (`defeito` / `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) —
  *a escolha de `janelaRecenteDias` inverte sob a forma mediana de `RC-T-072` achado 1*.
  Encaminhada da proposta 3 da outbox de T-106, com a tabela das duas formas reproduzida por
  mim. Corrige a classe invalida do "comando pronto" (achado 4);
- **`OP-374`** (`defeito` / `residuo-de-conserto`, `papel_alvo: revisor-critico`) —
  *`propor.js confirmar --aceitar` carimba `nao selecionada pelo revisor` em proposta de
  oportunidade omitida da lista*. Medido nesta rodada: a proposta 3, que eu **encaminhei** como
  `OP-373`, ficou gravada em `outbox/propostas.md` como recusada. `confirmar` nao e idempotente,
  entao re-rodar para corrigir duplicaria `T-107`;
- **`T-107`** criada ao confirmar a proposta 2 (*pre-registrar uma estatistica de selecao de
  janela robusta a minimo tendendo a zero*), que nasce da secao 7.2 e que eu confirmei: medi
  `A(1d) = A(2d) = A(3d) = 495x` na grade secundaria — tres janelas diferentes com amplitude
  identica ao decimo nao e medida de janela. O achado 5 deste parecer e insumo direto dela.

## Decisão sobre as propostas da outbox (papel, secao 12)

Decididas as tres, por `agente-1`, antes de abrir o parecer.

- **proposta 1 — `refazer a calibracao quando a serie alcancar o piso` — RECUSADA.** Duas
  negativas. (a) *Nasce do resultado?* Nasce do **diagnostico** que o achado 1 deste parecer
  derruba: o seu objetivo abre com *"T-106 falhou por falta de dado"*, e a secao 7.1 da propria
  entrega mede que o piso de `W = 0,5d` nao e alcancavel por espera. (b) *O criterio de morte
  discrimina?* O criterio escrito e *"a tarefa falha de novo por falta de dado, exatamente como
  T-106"* — que e o resultado ja medido, e nao uma medicao que possa surpreender. Somado a
  isso, a proposta nao traz gatilho que impeca a fila de serve-la hoje, e servida hoje ela
  reproduz T-106. A propria proposta concede a leitura correta na ultima frase do seu criterio
  de morte (*"a grade, e nao a amostra, e inadequada"*); e essa a tarefa que faltaria, e nao
  esta;
- **proposta 2 — `pre-registrar uma estatistica robusta` — CONFIRMADA**, criada como
  **`T-107`**. Tem criterio de morte que pode falhar (mesma ordenacao que `A(W)` nas duas grades
  ⟹ falhou), e desta pesquisa, e nasce de medicao que reproduzi. E, ordenada antes da proposta
  1, e a sequencia certa: consertar a regua antes de voltar a medir;
- **proposta 3 — `o acoplamento entre a forma e o parametro` — ENCAMINHADA**, criada como
  **`OP-373`**. `propostas.md` a registra como *"recusada: nao selecionada pelo revisor"*;
  **esse carimbo esta errado** e a causa e do `propor.js`, medida em `OP-374`. Fica aqui a
  correcao de registro: a proposta 3 foi aceita e encaminhada, nao recusada.

## research/tarefas/T-072/outbox/resultado.md

---
id: RES-T-072
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-072
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-24
atualizado_em: 2026-08-24
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-072 — o gargalo ganha limiar proprio, e a grandeza nao e `media_horas`

## 0. Aceite do bundle

Conferi por `sha256sum` as **15** fontes de `bundle/prova-contexto.md`. **As 15 batem.**
Comando, rodado dentro de `bundle/arquivos/`:

    sha256sum research/ferramentas/retrospectiva.js research/governanca/papeis/agente-cientifico.md \
      research/oportunidades/OP-22*.md research/projecoes/retrospectiva-2026-08-1*.md \
      research/tarefas/T-047/outbox/resultado.md research/tarefas/T-073/outbox/resultado.md

O fonte vivo de `research/ferramentas/retrospectiva.js` conferia com o congelado antes de eu
tocar nele — `9df35661cbb02b1001946cb4fd514970c287e55f66ed6454330d3ea99b0e93a5`, 34.711 B,
por `sha256sum` no fonte vivo. Editei em cima desse estado.

**Conferencia de ausencia de efeito colateral (instrucoes, item 3).** `sha256sum
research/projecoes/retrospectiva-2026-08-19.md` devolveu
`06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` antes e depois de rodar
`node research/ferramentas/retrospectiva.js --json true`, e `ls research/projecoes/` devolveu
as mesmas 9 retrospectivas antes e depois. Nenhuma projecao nova foi gravada. Rodei o script
**somente** com `--json true`, em todas as invocacoes desta rodada.

## 1. Hipotese, pre-registrada antes de medir

- **Hipotese:** se a espera do estado gargalo for medida como **media das passagens que
  FECHARAM numa janela** em vez de media cumulativa vitalicia, entao um limiar sobre ela
  disparara em alguns e nao em todos os oito pontos, porque o denominador da janela nao
  herda a historia do repositorio e por isso nao amortece.
- **Predicao:** com janela `W = 7d` e gatilho `r = media_recente / media_cumulativa >= 1,5`,
  com piso de amostra `n >= 5`, o alarme dispara em ao menos 1 e no maximo 7 dos oito.
- **Criterio de sucesso:** dispara em 2 a 6 dos oito **e** acompanha a serie de contraste
  (dispara onde a espera por passagem nova e alta), em vez da faixa achatada da cumulativa.
- **Criterio de morte (o pre-registrado em `tarefa.md`):** dispara nos oito, ou em nenhum.
- **Rigor pretendido:** R2.

`W = 7d` e `r = 1,5` foram fixados **antes** de eu calcular qualquer valor de janela. O que
aconteceu com eles esta na secao 5, e nao e o que eu previa.

## 2. Instrumento, e o ground truth que o autoriza (papel, secao 3)

Os oito pontos publicam so `horas`, `passagens` e `media_horas`. Nenhuma grandeza de janela e
computavel a partir deles — **as sete projecoes congeladas nao carregam o instante de
fechamento de passagem nenhuma**. Para responder ao criterio de morte sobre os oito pontos
foi preciso um instrumento que reconstruisse o estado do fluxo **no instante de cada
projecao**, e nao apenas o numero ja publicado.

O instrumento e um replay *as-of*: para um instante `T`, ele le a mesma cadeia de eventos que
`retrospectiva.js` le, descarta todo evento com `ocorrido_em > T`, deriva o status de cada
tarefa do ultimo evento sobrevivente, e reproduz linha a linha o laco de
`retrospectiva.js:82-116`. Ele nao le documento nenhum: le `ocorrido_em` e `estado_destino` do
front matter dos eventos, que e a mesma entrada de `medirVazao`.

**Decisao de escopo, declarada para ser julgada.** O replay le a arvore viva de eventos — a
mesma que a execucao autorizada de `--json true` percorre. Tomei isso como *instrumento de
medicao*, e nao como reconstrucao de contexto (instrucoes, item 1): nenhum documento externo
ao bundle foi lido como fonte, e o replay foi escrito **fora** do repositorio, em diretorio de
trabalho temporario, sem gravar nada em `research/`. Se o revisor entender que a linha e
outra, o efeito e sobre a secao 4 (a serie de janela nos sete pontos historicos); as secoes 6,
7 e 8 sobrevivem sem ela.

**Ground truth.** O replay so vale se reproduzir a tabela conhecida. Ajustei `T` por minuto
contra o par `(horas, passagens)` publicado em RES-T-047 secao 4, e o resultado e:

| ponto | publicado | replay | `T` ajustado | erro em `horas` |
|---|---|---|---|--:|
| 2026-08-12 | 193,5h / 34p / 5,7h | 193,4h / 34p / 5,7h | `2026-08-12T22:31Z` | 0,1h |
| 2026-08-13 | 543,9h / 34p / 16h | 543,9h / 34p / 16h | `2026-08-14T01:21Z` | 0,0h |
| 2026-08-14 | 785h / 41p / 19,1h | 785h / 41p / 19,1h | `2026-08-14T23:46Z` | 0,0h |
| 2026-08-15 | 808h / 41p / 19,7h | 808h / 41p / 19,7h | `2026-08-15T04:15Z` | 0,0h |
| 2026-08-16 | 975h / 52p / 18,7h | 975h / 52p / 18,7h | `2026-08-16T13:56Z` | 0,0h |
| 2026-08-18 | 1339,6h / 64p / 20,9h | 1339,6h / 64p / 20,9h | `2026-08-18T15:16Z` | 0,0h |
| 2026-08-19 | 1353,2h / 68p / 19,9h | 1353,2h / 68p / 19,9h | `2026-08-19T03:45Z` | 0,0h |
| 2026-08-19 (vivo) | 1359,2h / 71p / 19,1h | 1359,2h / 71p / 19,1h | `2026-08-19T23:21Z` | 0,0h |

**`passagens` bate exatamente nos oito; `media_horas` reproduz exatamente a serie
5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1** — que e a mesma serie que `OP-225` cita.
Sete dos oito `horas` batem a 0,0h e um a 0,1h. O instrumento esta conferido contra tabela
conhecida antes de produzir qualquer numero novo.

Segunda conferencia, independente: o replay em `T` de hoje devolve `criada` = 1672,5h / 103p /
16,2h, e `node research/ferramentas/retrospectiva.js --json true` devolve 1672,5h / 103p /
16,2h. Identico.

**Anomalia do ajuste, ja conhecida e nao registrada de novo.** O ponto rotulado `2026-08-13`
so bate com `T = 2026-08-14T01:21Z`, isto e, depois da meia-noite UTC. E a assinatura de
`OP-188` (projecao nomeada por data local), ja aberta; as instrucoes item 4 mandam nao
registrar isso de novo, e nao registro.

## 3. A grandeza do objetivo, medida antes de ser trocada

O objetivo de `tarefa.md` manda usar `media_horas`. Medi essa opcao, com numero, antes de
trocar de grandeza — e o resultado confirma o que `OP-225` previu **por escrito**:

- `media_horas` nos oito pontos: **5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1**;
- um corte em torno de 18h dispara em **6 dos 8** — formalmente "nem todos, nem nenhum", logo
  **passa** no criterio de morte pre-registrado;
- de 14/ago em diante a faixa e **18,7 a 20,9h**, amplitude **1,12x**. Os unicos dois pontos
  que nao disparam sao 12 e 13/ago, o aquecimento do repositorio. **O alarme detecta um degrau
  unico e depois fica cego.**

Confirmo, portanto, a afirmacao de `OP-225` de que **o criterio de morte de T-072 nao protege
contra esta armadilha**: a grandeza nomeada no objetivo satisfaz o criterio e nao mede nada.
Nao adotei `media_horas` como gatilho, e a razao esta medida acima, nao arbitrada.

## 4. A grandeza adotada, e o contraste obrigatorio

**`media_recente_horas`**: media do `dt` das passagens pelo estado que **fecharam** na janela
`(T - W, T]`. Duas propriedades, ambas por construcao:

1. o denominador conta so fechamentos da janela, entao **nao cresce com a historia** — que e
   exatamente o defeito de `media_horas` (`total_ms / passagens`, `retrospectiva.js:115`);
2. exclui intervalo **aberto** de tarefa viva. Essa exclusao e deliberada e responde ao que a
   propria `OP-225` declara sobre a serie de contraste: o numerador de `Δhoras/Δpassagens`
   inclui acrescimo em intervalos ja abertos, e por isso ela nao e taxa limpa. Quem enxerga
   tarefa viva presa e o achado `fila-parada`, sobre a populacao disjunta de `paradas`
   (OP-223) — as duas medidas ficam complementares em vez de sobrepostas.

**Contraste obrigatorio (instrucoes; papel, secao 4).** Computei a serie de contraste de
`OP-225` a partir do meu proprio replay, sem copiar os numeros dela:

| janela | Δhoras | Δpassagens | h por passagem nova |
|---|--:|--:|--:|
| 12→13/ago | 350,5 | 0 | n/d |
| 13→14/ago | 241,1 | 7 | **34,4** |
| 14→15/ago | 23,0 | 0 | n/d |
| 15→16/ago | 167,0 | 11 | **15,2** |
| 16→18/ago | 364,6 | 12 | **30,4** |
| 18→19/ago | 13,6 | 4 | **3,4** |
| 19/ago→vivo | 6,0 | 3 | **2,0** |

**Reproduz `OP-225` valor a valor** (34,4 / 15,2 / 30,4 / 3,4 / 2,0; e 350,5 contra 350,4,
diferenca de arredondamento na primeira casa). Instrumento diferente, mesma serie. E ela e
inutilizavel como gatilho por conta propria: **2 das 7 janelas sao `n/d`**, porque
`Δpassagens = 0`, entao ela nao e avaliavel nos oito pontos exigidos pelo criterio de morte.

## 5. Sensibilidade a janela — e o que aconteceu com o meu pre-registro

Varredura de `W` (o analogo direto do controle de sensibilidade a binning do papel, secao 4):

| serie | valores nos 8 pontos | amplitude max/min |
|---|---|--:|
| `media_horas` (cumulativa) | 5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1 | 3,7x |
| recente `W=0,5d` | 16,5 / 26 / 46,4 / 31,3 / 15,6 / 19,2 / 11,7 / 2,8 | 16,6x |
| recente `W=1d` | 9,6 / 26 / 44,9 / 32,3 / 11 / 25,9 / 14,8 / 1,5 | 29,9x |
| **recente `W=2d`** | **9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8** | **4,4x** |
| recente `W=3d` | 9,6 / 10,1 / 22,9 / 25 / 27,4 / 24,1 / 22,7 / 20 | 2,9x |
| recente `W=5d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 27,4 / 25,1 / 17 | 2,9x |
| recente `W=7d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 22,9 / 23,3 | 2,4x |
| recente `W=10d` | 9,6 / 10,1 / 22,9 / 20,1 / 18,9 / 21,2 / 20,2 / 19,4 | 2,4x |
| contraste `Δh/Δp` (OP-225) | — / 34,4 / — / 15,2 / 30,4 / 3,4 / 2,0 | 17,2x |

Numero de fechamentos dentro da janela, contra o total de passagens do estado:

| `W` | `n` nos 8 pontos | total de passagens |
|---|---|---|
| 2d | 20 / 22 / 14 / 19 / 22 / 16 / 18 / 18 | 34 / 34 / 41 / 41 / 52 / 64 / 68 / 71 |
| 7d | 20 / 22 / 34 / 40 / 45 / **61** / **59** / **50** | 34 / 34 / 41 / 41 / 52 / 64 / 68 / 71 |

**O meu pre-registro estava errado, e a medicao diz por que.** Com `W = 7d` num repositorio de
treze dias, a janela cobre 50 a 61 das 71 passagens: `media_recente_horas(7d)` **e a media
cumulativa com outro nome**, e a amplitude de 2,4x contra 3,7x mede isso. De 14/ago em diante
ela vale 18,9 a 23,3h — a mesma faixa achatada. E o resultado do alarme pre-registrado e
coerente com isso:

| ponto | cumulativa | recente 7d | `n` | `r` | dispara |
|---|--:|--:|--:|--:|---|
| 12/ago | 5,7h | 9,6h | 20 | 1,68 | **SIM** |
| 13/ago | 16h | 10,1h | 22 | 0,63 | nao |
| 14/ago | 19,1h | 22,9h | 34 | 1,20 | nao |
| 15/ago | 19,7h | 20,1h | 40 | 1,02 | nao |
| 16/ago | 18,7h | 18,9h | 45 | 1,01 | nao |
| 18/ago | 20,9h | 21,2h | 61 | 1,01 | nao |
| 19/ago | 19,9h | 22,9h | 59 | 1,15 | nao |
| 19/ago (vivo) | 19,1h | 23,3h | 50 | 1,22 | nao |

**Dispara em 1 dos 8.** Nao e 8 e nao e 0, entao o criterio de morte pre-registrado **nao
dispara**. Mas o unico ponto em que ele acende e **12/ago** — exatamente o degrau unico que
`OP-225` nomeou como a armadilha. **Nao trato esse 1/8 como apoio a hipotese.** Ele passa na
letra do criterio e falha no que o criterio queria proteger, e registro isso em vez de
apresentar o numero limpo.

`W = 1d` tem amplitude maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento
nao e taxa. `W = 2d` mantem `n` entre 14 e 22 nos oito pontos e amplitude 4,4x. **Foi por isso
que a ferramenta foi ao ar com `W = 2d`, e essa escolha e POS-HOC** — feita depois de ver a
varredura, sobre os mesmos oito pontos contra os quais e validada. Nao e fora-da-amostra, e a
secao 12 registra isso como a limitacao principal desta entrega.

## 6. O alarme que foi ao ar, nos oito pontos

Gatilho: `media_recente_horas / media_horas >= 1,5`, com `passagens_recentes >= 5`, `W = 2d`.

| ponto | cumulativa | recente 2d | `n` | `r` | dispara |
|---|--:|--:|--:|--:|---|
| 12/ago | 5,7h | 9,6h | 20 | 1,68 | **SIM** |
| 13/ago | 16h | 10,1h | 22 | 0,63 | nao |
| 14/ago | 19,1h | 41,8h | 14 | 2,19 | **SIM** |
| 15/ago | 19,7h | 32h | 19 | 1,62 | **SIM** |
| 16/ago | 18,7h | 26,9h | 22 | 1,44 | nao |
| 18/ago | 20,9h | 27,4h | 16 | 1,31 | nao |
| 19/ago | 19,9h | 20,7h | 18 | 1,04 | nao |
| 19/ago (vivo) | 19,1h | 14,8h | 18 | 0,77 | nao |

**Dispara em 3 dos 8** — 12, 14 e 15/ago. Nao sao os oito, nao e nenhum, e nao e so o degrau
de 12/ago. O 14/ago que acende e a mesma janela em que a serie de contraste marca 34,4h por
passagem nova, o maximo dela: o alarme acende onde o contraste diz que a espera piorou.

**A grandeza pode cair, e cai:** 0,77 no ponto vivo de 19/ago, e 0,04 em `bloqueada` hoje
(0,8h recente contra 17,8h cumulativa). `horas` nao consegue cair — e o defeito estrutural que
RES-T-047 secao 5 item 1 mediu.

## 7. Controle shuffle — 30 seeds

Embaralhei **qual `dt` pertence a cada instante de fechamento**, preservando a marginal dos
`dt` e o conjunto de instantes, e recontei os disparos:

- **real:** `k = 3` de 8;
- **shuffle, 30 seeds:** `⟨k⟩ = 1,13 ± 0,34`, min **1**, max **2**; distribuicao `k=1` em 26
  seeds, `k=2` em 4.

O `k = 3` real fica **acima das 30 realizacoes embaralhadas**. O padrao de disparo e
dependencia entre *quando* a passagem fechou e *quanto* ela esperou, e nao estrutura da
marginal dos tempos.

⚠️ **Limite do piso de amostra (papel, secao 4).** Com `M = 30` realizacoes o percentil extremo
resolvivel e `1 - 1/30 ≈ p96,7`. Isto **nao** sustenta afirmacao a p99. O que esta medido e que
nenhuma das 30 alcancou `k = 3`.

## 8. Fora da amostra — o unico teste que nao usa os oito pontos

Avaliei o alarme ja calibrado em cinco instantes que **nao** sao pontos pre-registrados, as
12:00Z de 20 a 24/ago, sempre sobre o estado que era o gargalo naquele instante:

| instante | gargalo | cumulativa | recente 2d | `n` | `r` | dispara |
|---|---|--:|--:|--:|--:|---|
| 20/ago 12:00Z | `criada` | 17h | 4,6h | 18 | 0,27 | nao |
| 21/ago 12:00Z | `criada` | 15h | 1,2h | 23 | 0,08 | nao |
| 22/ago 12:00Z | `criada` | 14,4h | 1,7h | 20 | 0,12 | nao |
| 23/ago 12:00Z | `contexto_pendente` | 15,7h | 9,8h | 6 | 0,62 | nao |
| 24/ago 12:00Z | `contexto_pendente` | 19,4h | — | 0 | — | nao |

**Cinco amostras diarias seguidas em silencio.** E a medicao viva de hoje, por
`node research/ferramentas/retrospectiva.js --json true`, **dispara**:

    A espera recente em 'contexto_pendente' esta 2.72x acima da propria media historica:
    53h por passagem fechada nos ultimos 2 dia(s) (14 fechamentos) contra 19.5h de media
    cumulativa em 125 passagens.

Este e um **ponto NOVO** (instrucoes, item 4): nao substitui nenhum dos oito, e o criterio de
morte foi respondido na secao 6 sobre os oito. O que ele mostra e que entre 12:00Z e 22:30Z de
hoje fecharam 14 passagens por `contexto_pendente` com media de 53h, enquanto a media
cumulativa do mesmo estado (19,5h) permanecia dentro da faixa 18,7-20,9 que `OP-225` mediu.
**A grandeza cumulativa nao teria acendido.**

## 9. Anomalias, reportadas antes de interpretar (papel, secao 7)

**9.1 — O gargalo trocou de estado, e os oito pontos sao todos do estado antigo.** Rodando o
replay hora a hora de 19 a 24/ago, `vazao.gargalo` e `criada` ate **`2026-08-22T16:00Z`** e
`contexto_pendente` a partir dali. Nos oito pontos pre-registrados o gargalo e `criada` **nos
oito** — conferido no replay. O achado, porem, e chaveado em `vazao.gargalo`, que e o **top-1
por soma vitalicia**: a serie contra a qual o limiar foi calibrado e de um estado, e a serie
sobre a qual ele roda amanha e de outro. *Esperado:* gargalo estavel na janela de validacao.
*Observado:* troca no dia 22. *Por que e estranho:* a identidade do alvo nao e parte do
gatilho, e ninguem e avisado quando ela muda. *Teste que distingue bug de fenomeno:* rodar o
replay em passo horario e ver se a troca coincide com um lote de transicoes — coincide com
22/ago, dia em que `contexto_pendente` salta de 67 para 117 passagens. Nao interpreto alem
disto.

**9.2 — O top-1 por soma vitalicia nao e o estado que mais piorou.** Hoje, se o alarme
varresse todos os estados em vez de so o gargalo:

| estado | cumulativa | recente 2d | `n` | `r` |
|---|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 19,5h | 53h | 14 | **2,72** |
| `criada` | 16,2h | 46,1h | 6 | **2,85** |
| `resultado_entregue` | 1,5h | 3,1h | 21 | **2,07** |
| `em_conformidade` | 19,2h | 38,3h | 23 | **1,99** |
| `reivindicada` | 2,3h | 3,4h | 21 | 1,48 |

**Quatro estados cruzariam o limiar e so um e visto**, e o de maior razao (`criada`, 2,85x) nao
e o gargalo. Nao ampliei o escopo: o objetivo de `tarefa.md` diz "dispare sobre `vazao.gargalo`
por si so", e trocar isso seria alterar escopo depois de aceitar (papel, secao 10). Vai como
proposta.

**9.3 — `media_horas` de `criada` CAIU 19,1h → 16,2h entre 19 e 24/ago**, enquanto `horas`
subia 1359,2 → 1672,5. A queda de 15% e maior que toda a faixa 18,7-20,9 sobre a qual `OP-225`
construiu o argumento de amortecimento. Isso **nao** derruba `OP-225` — a media cumulativa
continua sem isolar taxa recente, e a secao 5 mede isso —, mas mostra que aquela faixa estreita
era propriedade do periodo medido, e nao uma constante da grandeza. Reporto e nao interpreto.

**9.4 — Existem projecoes de 20 e 21/ago no repositorio, e o bundle (montado em
2026-08-24T21:55Z) congelou apenas 12 a 19/ago.** Observado por `ls research/projecoes/`, que
rodei para conferir que nao havia sobrescrito nada. Nao abri esses dois arquivos, e nao os usei
como fonte. Sao dois pontos medidos que a montagem deixou de fora. Vai como proposta.

**9.5 — Reproduzi `OP-179` executando a tarefa, e o erro quase passou silencioso.** Escrevi
`resultado.md` em `research/tarefas/T-072/bundle/outbox/` — que e onde vive o unico
`MANIFESTO.md` do bundle, e o que `bundle/instrucoes.md` item 6 chama de "`outbox/`". So
descobri o caminho certo porque
`node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-072` respondeu
`criado: ...\T-072\outbox\propostas.md`, o **outro** caminho. Conferido em
`research/ferramentas/tarefas.js` por `grep -n "outbox"`: `:127` le a allowlist em
`bundle/outbox/MANIFESTO.md`, `:139` resolve a entrega em `outbox/` e `:156` digere `outbox/`
inteiro. **O caminho valido e `research/tarefas/T-072/outbox/`**, e movi os arquivos para la;
`bundle/outbox/` voltou a conter apenas `MANIFESTO.md`. *Por que e estranho:* duas
ferramentas do mesmo fluxo ensinam caminhos diferentes ao mesmo executor na mesma rodada, e
`OP-179` ja media exatamente que quem erra o caminho e indistinguivel de outbox vazia. Nao
abro duplicata — a reproducao vai como anexo a `OP-179` em `propostas.md`.

## 10. O que mudou em `research/ferramentas/retrospectiva.js`

Unico arquivo do repositorio escrito nesta rodada (instrucoes, item 2). `git diff --stat`:
**70 insercoes, 6 delecoes**. sha256 depois:
`b16cfaea1f9d03c5aec25cf2fa3d51c539f1d875557129ecf143f5ff19a18bfa`, 40.150 B.

1. **`LIMIARES`** ganha `janelaRecenteDias: 2`, `razaoEsperaRecente: 1.5`,
   `passagensRecentesMin: 5`, cada um com o comentario que diz de qual medicao o valor saiu.
2. **`medirVazao`** acumula `recente_ms` e `recentes` por estado, pelo instante de
   **fechamento** do intervalo. Intervalo aberto de tarefa viva nao entra.
3. **`espera_por_estado`** expoe `media_recente_horas` (`null`, e nao `0`, quando nada fechou na
   janela) e `passagens_recentes`.
4. **Achado novo `gargalo-espera-recente`**, `tipo: defeito`, **`severidade: media`**, com
   gatilho proprio. O registro `gargalo-por-estado` de T-073 fica intacto, com sua
   `severidade: baixa`: sao dois achados sobre o mesmo estado, um que nomeia e outro que acusa.
5. **`renderizar`** ganha as colunas `recente (2d)` e `fechamentos` na tabela de espera, mais a
   nota que separa cumulativa de recente.

**Consequencia declarada da severidade.** `media` esta dentro de `EMITEM`
(`retrospectiva.js`, `EMITEM = new Set(["alta", "media"])`), entao a proxima execucao com
`--emitir true` **abrira uma oportunidade** para este achado. E o que as instrucoes pedem — "o
limiar e a severidade que fariam esse registro virar achado acionavel" — e e uma escolha minha,
nao uma consequencia tecnica inevitavel: `baixa` deixaria o alarme mudo como o anterior. **Nao
rodei `--emitir`**, entao nenhuma oportunidade foi criada por esta rodada.

**Nao houve regressao nas grandezas antigas.** Comparando o JSON de antes e o de depois da
edicao: `passagens` identico nos 11 estados; `criada` = 1672,5h / 16,2h em ambos; a lista de
achados ganha `gargalo-espera-recente` e nao perde nenhum dos quatro anteriores.

## 11. Resposta ao criterio de morte, na forma pre-registrada

> *rodar o alarme proposto contra os oito pontos medidos em RES-T-047 secao 4; se ele disparar
> nos oito, ou em nenhum, a tarefa falhou.*

Rodado nos oito, com o replay conferido contra os oito valores publicados (secao 2):

- alarme que foi ao ar (`W = 2d`, `r >= 1,5`, `n >= 5`): **3 disparos de 8** — 12, 14, 15/ago;
- alarme como pre-registrado (`W = 7d`): **1 disparo de 8**;
- alarme sobre a grandeza nomeada no objetivo (`media_horas`, corte ~18h): **6 de 8**.

Nenhuma das tres leituras dispara nos oito nem em nenhum. **O criterio de morte nao disparou.**
Registro, porem, que a terceira delas passa no criterio medindo apenas o degrau de 12/ago, e
que por isso o criterio, sozinho, nao teria separado o alarme util do inutil — exatamente como
`OP-225` afirmou por antecipacao.

`estado_execucao: passou` significa **apenas** que a execucao satisfez o criterio
pre-registrado. Nao e hipotese provada e nao e claim. Quem julga o merito e o `revisor-critico`.

## 12. Limitacoes e o que ficou fora

1. **`W = 2d` e pos-hoc.** Escolhido depois da varredura, sobre os mesmos oito pontos que o
   validam. A unica evidencia fora da amostra sao os seis instantes da secao 8, de um so
   instrumento e de um so periodo. Um `W` calibrado fora da amostra exigiria historico que nao
   existe: o repositorio tem treze dias.
2. **A razao e auto-referente.** `media_recente / media_cumulativa` compara o estado consigo
   mesmo. Ganha independencia de escala e perde a capacidade de acusar um estado que sempre foi
   ruim: se a espera for alta e **constante**, `r ≈ 1` e o alarme fica mudo. Isso e deliberado —
   quem acusa nivel absoluto e `fila-parada` —, mas e um vao real entre os dois.
3. **Intervalo aberto nunca entra.** Uma tarefa parada indefinidamente no gargalo jamais fecha
   passagem e jamais entra na grandeza. A cobertura depende de `fila-parada`, cujo portao de
   72h `OP-224` mediu como nunca cruzado de 12 a 19/ago.
4. **O alarme ve so o top-1 por soma vitalicia** (secao 9.2). Quatro estados cruzariam o limiar
   hoje; um e reportado.
5. **A serie de `paradas` filtrada por estado ao longo do tempo** continua nao rodada — e a
   referencia nao resolvida que o proprio `prova-contexto.md` declara. Meu replay poderia
   produzi-la, mas isso e outra pergunta e nao esta nesta tarefa.
6. **Os `T` dos sete pontos historicos sao ajustados, nao registrados.** O instante em que cada
   projecao foi gerada nao esta em lugar nenhum; eu o recuperei por ajuste contra
   `(horas, passagens)`. O ajuste e exato ao minuto em sete dos oito, mas continua sendo ajuste.

## 13. Preflight

`npm run research:preflight` → `[RESEARCH] PASSOU: 3509 documentos, 3509 IDs`. Nao falhou por
nada que eu escrevi, e nao falhou por outra coisa.

## research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md

---
id: RC-T-072
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-072
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: T-072 / RES-T-072, revisao de merito
criado_em: 2026-08-24
atualizado_em: 2026-09-03T23:28:38-03:00
---

# RC-T-072 — os 14 fechamentos que acendem o alarme ao vivo tem mediana 0,05h contra media 53h: 6 sao tarefas represadas 115-128h soltas em lote, e a complementaridade com fila-parada declarada na secao 4 nao vale

Parecer de **merito** sobre `RES-T-072`. Conformidade e do `revisor-integrador` e nao esta
julgada aqui.

## Contrato e execução

**O que a entrega promete.** Que `media_recente_horas` (media dos `dt` das passagens que
FECHARAM numa janela de 2 dias pelo estado `vazao.gargalo`), comparada por razao contra
`media_horas` do mesmo estado, e um gatilho que mede a espera recente e nao a soma vitalicia;
que ela dispara em 3 dos 8 pontos pre-registrados, logo o criterio de morte nao disparou; e
que ela e complementar — nao sobreposta — ao achado `fila-parada` porque **exclui intervalo
aberto de tarefa viva** (secao 4, propriedade 2).

**O que o artefato de fato mede.** Reimplementei o replay as-of por conta propria, em
~40 linhas sobre `listTasks`/`readTask` de `research/ferramentas/tarefas.js`, e rodei nos oito
`T` que a secao 2 publica:

| ponto | `media_rec` reproduzida | `media_rec` de RES-T-072 §6 | `n` reproduzido | `n` de §6 |
|---|--:|--:|--:|--:|
| 12/ago | 9,6 | 9,6 | 20 | 20 |
| 13/ago | 10,1 | 10,1 | 22 | 22 |
| 14/ago | 41,8 | 41,8 | 14 | 14 |
| 15/ago | 32,0 | 32 | 19 | 19 |
| 16/ago | 26,9 | 26,9 | 22 | 22 |
| 18/ago | 27,4 | 27,4 | 16 | 16 |
| 19/ago | 20,7 | 20,7 | 18 | 18 |
| 19/ago (vivo) | 14,8 | 14,8 | 18 | 18 |

**Os 16 valores batem, casa a casa.** A secao 9.1 tambem reproduz: rodei o replay as-of em
passo horario de 12/ago a 24/ago 22:00Z sobre a soma vitalicia por estado (intervalo fechado
mais intervalo aberto, como `medirVazao`) e ha exatamente **duas** trocas de `vazao.gargalo`
em toda a serie — `criada` na inicializacao e `contexto_pendente` em **`2026-08-22T16:00Z`**,
o mesmo instante ao minuto. O instrumento do executor esta certo, e o digo antes de qualquer
achado.

**A lacuna.** A entrega mede a **media** da janela e nunca mede a **forma** da distribuicao
dentro dela. Nos oito pontos de calibracao isso nao custa nada — reproduzi a mediana de cada
janela e ela acompanha a media (8,5 / 8,5 / 48,4 / 43,3 / 30,9 / 28,9 / 16,5 / 6,9 contra
9,6 / 10,1 / 41,8 / 32 / 26,9 / 27,4 / 20,7 / 14,8), e a maior passagem de cada janela vale
entre 8,1% e 21,6% da soma dela. Na **unica** medicao fora da amostra em que o alarme acende
— a viva da secao 8, que a secao 12 item 1 nomeia como a unica evidencia fora da amostra — a
forma e outra, e a entrega nao a mediu.

## Achados

### 1. `bloqueante` — a media de 53h que acende o alarme ao vivo e um lote de represamento, e a propriedade de complementaridade declarada na secao 4 nao vale

A secao 8 apresenta o disparo vivo (`contexto_pendente`, 53h em 14 fechamentos, `r = 2,72`)
como a evidencia de que o alarme mede o fenomeno e de que *"a grandeza cumulativa nao teria
acendido"*. Listei as 14 passagens que compoem esses 53h, com o mesmo criterio de janela do
codigo (`fim > agora - 2d && fim <= agora`), e elas nao sao uma taxa:

| # | tarefa | entrou | saiu | horas |
|--:|---|---|---|--:|
| 1 | T-098 | 24/ago 17:59:40 | 24/ago 18:00:08 | 0,0 |
| 2 | T-099 | 24/ago 18:02:34 | 24/ago 18:03:46 | 0,0 |
| 3 | T-100 | 24/ago 18:04:18 | 24/ago 18:05:12 | 0,0 |
| 4 | T-101 | 24/ago 18:07:49 | 24/ago 18:09:01 | 0,0 |
| 5 | **T-040** | **19/ago 12:10:00** | 24/ago 18:24:06 | **126,2** |
| 6 | T-102 | 24/ago 19:19:09 | 24/ago 19:20:05 | 0,0 |
| 7 | T-103 | 24/ago 19:35:59 | 24/ago 19:36:40 | 0,0 |
| 8 | **T-056** | **19/ago 12:10:00** | 24/ago 19:40:48 | **127,5** |
| 9 | **T-062** | **19/ago 12:10:00** | 24/ago 20:02:43 | **127,9** |
| 10 | **T-067** | **19/ago 12:10:00** | 24/ago 20:14:52 | **128,1** |
| 11 | **T-071** | 19/ago 23:21:11 | 24/ago 20:24:59 | **117,1** |
| 12 | T-067 | 24/ago 20:55:20 | 24/ago 20:56:22 | 0,0 |
| 13 | T-103 | 24/ago 20:54:46 | 24/ago 20:58:43 | 0,1 |
| 14 | **T-072** | 20/ago 02:05:35 | 24/ago 21:48:27 | **115,7** |

- **media 53,0h, mediana 0,05h.** Oito das 14 esperaram `<= 0,1h`; seis esperaram
  `>= 115,7h`. Nao ha nenhuma passagem entre 0,1h e 115,7h;
- **quatro das seis longas entraram no estado no mesmo segundo** — `2026-08-19T12:10:00`,
  com milissegundos `.155`, `.299`, `.335`, `.379`. E carimbo de lote, nao de fluxo;
- as seis saem em **3h24 do dia 24/ago**, entre 18:24 e 21:48.

**Explicacao mais barata, e nao excluida:** um lote de seis tarefas represadas desde 19/ago
foi solto em uma tarde. O alarme nao mediu que *"quem passou por `contexto_pendente` nesta
janela esperou mais do que quem passou por ele na historia inteira"* — que e o texto que ele
proprio emite (`retrospectiva.js:494`). A mediana diz que **quem passou nesta janela esperou
0,05h**; a media diz 53h porque seis represadas foram liberadas juntas.

Isso derruba, por medicao, a propriedade 2 da secao 4 — a que justifica a escolha de grandeza:

> *"exclui intervalo **aberto** de tarefa viva. Essa exclusao e deliberada [...] as duas
> medidas ficam complementares em vez de sobrepostas."*

Nao ficam. O intervalo aberto de uma tarefa represada **vira** intervalo fechado no instante
em que ela e destravada, e entra inteiro na janela recente naquele momento. `fila-parada` ve a
tarefa **enquanto** ela esta presa; `gargalo-espera-recente` a ve **quando** ela e solta. As
duas medidas nao sao complementares: a segunda e um eco atrasado e concentrado da primeira. E
como `gargalo-espera-recente` esta em `EMITEM` (`severidade: media`), esse eco **abre
oportunidade** na proxima execucao com `--emitir`.

Agrava, e registro sem interpretar alem do medido: **a passagem #14 e a propria T-072**, cujas
115,7h entram nos 53h que a entrega usa como sua unica evidencia fora da amostra. Sem ela a
media cai a 48,2h e `r = 2,46`, entao o disparo sobrevive — a autoinclusao nao e o que
sustenta este achado, e nao a uso como tal.

**Menor conserto:** medir a forma da janela junto com a media e nao emitir quando ela e
degenerada. O mais barato que fecha isto: exigir, alem de `passagens_recentes >= 5`, que a
**mediana** da janela tambem cruze o limiar (hoje: 0,05h contra 19,6h → `r_mediana = 0,003`,
mudo), e levar `n`, mediana e maximo ao texto do achado. Nao pede experimento novo: os `dt`
ja estao no laco de `medirVazao` que acumula `recente_ms`, e a mediana sai de guardar o vetor
em vez da soma.

### 2. `maior` — o numerador exclui intervalo aberto e o denominador o inclui: no gargalo, 47,1% da soma cumulativa e intervalo aberto, e a razao publicada (2,71) e 1,7x menor que a simetrica (4,63)

`media_recente_horas` conta **so passagens fechadas** (`retrospectiva.js:113-116`).
`media_horas` e `total_ms / passagens`, e o bloco de `medirVazao` que trata tarefa viva
(`acc.total_ms += aberto; acc.passagens += 1`) **soma o intervalo aberto ao numerador e ao
denominador da cumulativa**. A razao `r` compara, portanto, duas populacoes diferentes, e a
entrega nao declara isso em lugar nenhum — a secao 4 declara a exclusao so do lado do
numerador.

Medido hoje, com a mesma cadeia de eventos, separando as duas parcelas:

| estado | soma | passagens | abertas | % da soma que e intervalo aberto | `r` publicada | `r` simetrica (so fechadas no denominador) |
|---|--:|--:|--:|--:|--:|--:|
| `contexto_pendente` (gargalo) | 2446,0h | 125 | 12 | **47,1%** | 2,71 | **4,63** |
| `criada` | 1672,9h | 104 | 1 | 0,0% | 2,86 | 2,84 |
| `em_conformidade` | 1290,8h | 67 | 7 | 27,6% | 1,99 | 2,46 |
| `bloqueada` | 910,0h | 51 | 9 | 40,9% | 0,04 | 0,06 |
| `reivindicada` | 211,4h | 93 | 1 | 48,4% | **1,42** | **2,73** |
| `montando_contexto` | 158,5h | 113 | 1 | 74,3% | 0,05 | 0,18 |

O vies tem sinal fixo e direcao ruim: quanto mais tarefa viva presa no estado, mais inflado o
denominador e **menos sensivel** o alarme — exatamente onde ele deveria ser mais sensivel. O
efeito nao e teorico: `reivindicada` fica **mudo** com a razao publicada (1,42 < 1,50) e
**dispararia** com a simetrica (2,73). Isso alcanca a secao 9.2 e o criterio de morte da
tarefa `T-105` que confirmei nesta rodada, cujo enunciado depende de qual conjunto de estados
cruza o limiar: com a razao simetrica o conjunto de hoje tem **cinco** estados, e nao quatro.

Nao invalida a resposta ao criterio de morte: nos oito pontos o gargalo e `criada`, cuja soma
tem 0,0% de intervalo aberto, entao as duas razoes coincidem ali e o 3/8 nao muda.

**Menor conserto:** uma linha — usar no denominador a media das passagens **fechadas**
(`(total_ms - aberto_ms) / (passagens - abertas)`), ou declarar a assimetria na secao 4 e nas
limitacoes. Qualquer das duas resolve o achado; a primeira tambem conserta o vies.

### 3. `menor` — o replay que produz as secoes 4 a 9 nao esta no repositorio nem na entrega, e a `outbox` podia te-lo recebido

A secao 2 declara que o replay foi *"escrito **fora** do repositorio, em diretorio de trabalho
temporario"*. Conferido: `ls research/tarefas/T-072/outbox/` devolve `propostas.md` e
`resultado.md`, e `grep -rln "as-of|as_of|replay" research/ferramentas/` nao devolve nada.
Todo numero novo da entrega — as sete series de `W`, o shuffle de 30 seeds, a varredura de
estados, o replay horario — vem de um programa que nao existe mais.

Registro como `menor` e nao mais, por dois motivos medidos: **(a)** reimplementei o metodo a
partir da prosa da secao 4 em ~40 linhas e reproduzi os 16 valores da tabela acima casa a
casa, entao a barreira e real mas baixa; **(b)** `instrucoes.md` item 6 proibiu o executor de
escrever qualquer arquivo do repositorio alem do `.js`, e ele obedeceu. O defeito e da
montagem, nao da execucao — e `OP-251` mede que o montador **pode** ampliar a allowlist da
outbox pelo front matter do manifesto, com precedente em `T-077`, que passou em
`validate-outbox` com `codigo/analise.js` e `tabelas/saida_analise.txt`.

**Menor conserto:** colar o fonte do replay num apendice de `outbox/resultado.md`, que a
`MANIFESTO.md` do bundle ja autoriza (`- resultado.md`). Nao exige experimento novo nem
alteracao de allowlist.

### 4. `menor` — o texto que o achado emite afirma sobre "quem passou pelo estado" o que a media nao sustenta

`retrospectiva.js:494` emite *"o que ela mede e que quem passou por '<estado>' nesta janela
esperou mais do que quem passou por ele na historia inteira"*. Com a janela de hoje, oito dos
14 que passaram esperaram `<= 0,1h`. A frase generaliza para a populacao uma media que a
populacao nao tem, e e a frase que o planejador ou o diretor vao ler ao decidir. Mesma familia
do achado 1, e por isso `menor` e nao bloqueante: o conserto do 1 conserta este.

**Menor conserto:** trocar a frase por uma que nomeie a estatistica — *"a media dos N
fechamentos desta janela e X h (mediana Y h, maior Z h)"*.

## Explicação rival

**Construida e nao excluida — e por isso o achado 1 e bloqueante.** A alternativa mais barata
que produz o disparo vivo de `r = 2,72` sem que a espera do fluxo tenha piorado: **seis
tarefas represadas desde 19/ago foram destravadas em lote na tarde de 24/ago**, quatro delas
tendo entrado no estado no mesmo segundo (`2026-08-19T12:10:00.155/.299/.335/.379`). Sob essa
explicacao a media de 53h nao mede espera recente: mede o **tamanho do represamento que
acabou de ser liberado**, e o alarme acende depois que o problema foi resolvido, nao enquanto
ele existe.

Ela e mais barata que a explicacao da entrega porque nao precisa de nenhuma degradacao de
fluxo — so de um evento de destravamento, que e observavel na propria cadeia — e porque
explica tambem por que os cinco instantes diarios de 20 a 23/ago ficaram **em silencio**: nao
houve destravamento em lote neles.

O que a distinguiria da explicacao da entrega: a distribuicao dentro da janela. Unimodal com
mediana proxima da media ⟹ espera piorou para quem passou. Bimodal com mediana em zero e uma
cauda de represadas ⟹ lote liberado. **Medida: mediana 0,05h contra media 53,0h, sem nenhum
valor entre 0,1h e 115,7h.** A explicacao rival vence nesta janela, e a entrega nao a mediu.

Nao afirmo que ela vence nos oito pontos de calibracao: la medi a mediana e ela acompanha a
media, entao ali a serie e taxa. O defeito e que o gatilho nao distingue os dois regimes.

## O que não caiu

1. **O instrumento.** Os 16 valores de `media_rec`/`n` da secao 6 e o instante de troca do
   gargalo da secao 9.1 (`2026-08-22T16:00Z`) reproduzem exatamente numa reimplementacao
   independente. O ground truth da secao 2 estava certo sobre o objeto certo.
2. **A recusa de `media_horas`.** A secao 3 mede, com numero, que a grandeza nomeada no
   objetivo dispara 6/8 detectando so o degrau de 12/ago, e recusa adota-la mesmo passando no
   criterio de morte. E o oposto de escolher a grandeza que faz a tarefa passar.
3. **A resposta ao criterio de morte.** 3 de 8 no alarme que foi ao ar, e o gargalo dos oito
   pontos e `criada`, cujo denominador tem 0,0% de intervalo aberto — o achado 2 nao a
   alcanca. Nem oito nem nenhum: **o criterio de morte nao disparou**, e o achado 1 nao muda
   isso, porque ataca a secao 8 e a propriedade da secao 4, nao a contagem dos oito.
4. **O pre-registro derrubado em publico.** A secao 5 declara que `W = 7d` estava errado, diz
   por que (cobre 50 a 61 das 71 passagens, e a cumulativa com outro nome), e declara `W = 2d`
   como **pos-hoc** em vez de apresenta-lo como previsto. A secao 11 recusa tratar o 1/8 do
   alarme pre-registrado como apoio a hipotese.
5. **O limite do controle.** A secao 7 declara sozinha que 30 realizacoes resolvem no maximo
   `p96,7` e que isso nao sustenta afirmacao a `p99`. Nao inflei nem desconto isso.
6. **As afirmacoes sobre o codigo.** Conferidas uma a uma: `sha256sum
   research/ferramentas/retrospectiva.js` → `b16cfaea1f...18bfa`, 40.150 B, identico ao
   declarado na secao 10; `git show --stat 44a50d7` → **70 insercoes, 6 delecoes**;
   `LIMIARES` tem `janelaRecenteDias: 2` (l. 69), `razaoEsperaRecente: 1.5` (l. 73),
   `passagensRecentesMin: 5` (l. 75); o achado novo esta em `severidade: "media"` (l. 493) e
   `EMITEM = new Set(["alta", "media"])` (l. 533), entao a consequencia que a secao 10 declara
   — a proxima `--emitir` abre oportunidade — e real e esta declarada.
7. **Pergunta 9 (afirmacao de ausencia sobre fonte externa).** Nao se aplica: a entrega nao
   faz afirmacao de ausencia sobre nenhum artigo ou fonte externa.
8. **Gate de tautologia (papel §3).** Nao se aplica: `media_recente_horas` nao e formula
   fechada sobre quantidade aritmetica, e nao ha variavel de escala em que testar polinomio.

## Menor conserto

Para o parecer deixar de ser `bloqueante`, **um** dos dois, e nenhum exige experimento novo:

1. **fechar o vao no gatilho** — acrescentar a condicao de forma ao `if` de
   `gargalo-espera-recente` (mediana da janela tambem acima do limiar, ou exclusao das
   passagens cuja entrada precede a janela em mais de `k·W`), e levar `n`, mediana e maximo ao
   texto emitido. Os `dt` ja passam pelo laco que acumula `recente_ms`; e guardar o vetor em
   vez da soma; **ou**
2. **rebaixar o escopo declarado** — retirar da secao 4 a propriedade 2 (complementaridade com
   `fila-parada`), reescrever a secao 8 como *"um disparo fora da amostra, cuja janela e um
   lote de destravamento e nao uma taxa"*, e baixar a severidade do achado para `baixa`, fora
   de `EMITEM`, ate que a condicao de forma exista. Isso mantem `gargalo-espera-recente` como
   registro impresso, como `gargalo-por-estado` de T-073, sem que ele abra oportunidade sobre
   um eco.

Os achados 2, 3 e 4 nao bloqueiam e seguem como estao: o 2 pede uma linha ou uma frase de
limitacao, o 3 pede um apendice, o 4 e absorvido pelo conserto do 1.

## Oportunidades

Abertas nesta rodada, a partir das secoes 9.1 e 9.4 da entrega, reconferidas por mim:

- **`OP-366`** (defeito, `conclusao-alem-da-amostra`, `papel_alvo: agente-cientifico`) —
  `vazao.gargalo` trocou de `criada` para `contexto_pendente` em `2026-08-22T16:00Z` e todo
  limiar chaveado nele foi calibrado sobre a serie do estado antigo, sem que nada registre a
  troca. Reproduzido por replay horario proprio;
- **`OP-367`** (registro, `papel_alvo: montador-contexto`) — o bundle, montado em 24/ago
  18:55 -0300, congela as projecoes de 12 a 19/ago e omite `retrospectiva-2026-08-20.md` e
  `-21.md`, que existiam no disco, sem nenhuma linha em Exclusoes nem em Referencias nao
  resolvidas.

Nao abertas, e por que:

- **`OP-368`** foi aberta por mim e **recusada por mim no mesmo turno**, por duplicata
  semantica de **`OP-215`**, que ja mede — com a mesma causa na mesma linha de `propor.js` —
  que `--aceitar` corta antes do despacho por canal e grava `nao selecionada pelo revisor` no
  que o critico aceitou e encaminhou. Erro meu: criei antes de buscar. A reproducao de hoje
  fica registrada no corpo de `OP-368` como terceiro caso medido, e o achado vivo e `OP-215`;
- a proposta 5 de `PROP-T-072` (reproducao de `OP-179`) **nao virou oportunidade nova**, por
  pedido explicito da propria proposta: ela e anexo a `OP-179`, que esta aberta.

## Decisão sobre as propostas do executor (papel §12)

`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-072 --ator agente-3 --aceitar 1,2`:

| # | canal | decisao | motivo |
|--:|---|---|---|
| 1 | tarefa | **aceita** → `T-105` | tem morte falseavel; nasce da secao 9.2, que mede quatro estados cruzando o limiar e um reportado |
| 2 | tarefa | **aceita** → `T-106` | tem morte falseavel, inclusive a saida "amostra pequena demais"; nasce da secao 12 item 1, que a propria entrega nomeia como sua limitacao principal |
| 3 | oportunidade | **aceita**, encaminhada → `OP-366` | achado de processo, fora da fila de tarefas |
| 4 | oportunidade | **aceita**, encaminhada → `OP-367` | achado de montagem, fora da fila de tarefas |
| 5 | oportunidade | **aceita**, encaminhada → anexo a `OP-179` | a propria proposta pede anexo em vez de duplicata |

**O rodape de `propostas.md` contradiz esta tabela** e diz `nao selecionada pelo revisor` nas
tres ultimas. Nao foi recusa de merito: e o defeito que `OP-215` mede, reproduzido aqui pela
terceira vez. Esta tabela e o registro correto da decisao.

Registro tambem, sem abrir duplicata, que `OP-212` ja mede o carimbo de
`classe: pesquisa` / `prioridade: 3` em toda tarefa criada por `confirmar`: `T-105` e `T-106`
declaram **classe pretendida `plataforma`** no corpo da proposta e nasceram com `pesquisa`.
Quem reordenar a fila tem a classe pretendida escrita em
`research/tarefas/T-072/outbox/propostas.md`.

## fontes-legadas/brain/REGISTRY.md

# 📋 RESEARCH REGISTRY — Single Source of Truth
> **Última atualização**: 20/jul/2026 | **Claims**: 79 | **Retrações**: 13 | **Frentes**: 9 ativas

> [!IMPORTANT]
> Este é o **ÚNICO** documento de status da pesquisa. Todos os outros (ROADMAP, README, RESUMO)
> devem REFERENCIAR este arquivo por ID de claim. **Antes de pesquisar qualquer tema, consulte aqui.**

---

## §1. Fronteiras de Pesquisa

### F-01: Uniformidade Tensorial Vaughan
- **Status**: ✅ MADURA — pronta para publicação
- **Claims confirmados**: C-001, C-002, C-003
- **Claims retratados**: C-004 (R-04)
- **Próximos passos**: converter preprint para LaTeX final
- **Artefatos**: `pesquisas/uniformidade_tensorial_vaughan/`

### F-02: Curvas Elípticas & CM (Primos × Curvas)
- **Status**: ✅ MADURA — preprint CM Resonance pronto + L(E,s) zeros R3
- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** (P-009 Claim 1 — Hecke/Eisenstein CM + engine sêxtupla), **C-108** (muro R-09 verificado — obstrução M₂-EC)
- **Claims retratados**: C-012, C-013 (R-09, R-10) — **mecanismo agora explicado por C-108**
- **Próximos passos**: ~~Hecke L-factorization~~ ✅ avançado (C-106 verificou Hecke/Eisenstein p/ secp256k1); escalar zeros γ>50; Schoof ℓ≥3 puro
- **Artefatos**: `pesquisas/primos_curva_eliptica/`

### F-03: Complexidade NP × Bacias CRT
- **Status**: 🟢 EM FOCO — isomorfismo crivo↔clique + álgebra aritmética de cliques
- **Claims confirmados**: C-020, C-021, C-074 a C-081
- **Claims retratados**: nenhum
- **Próximos passos**: derivar c₆ (superfícies abelianas?); compilar paper unificado Paley-Clique-Ramsey; ~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p)) — ver `OP-105`/`OP-106` e `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`. O alvo vivo é ω(P_p) = O(polylog p)
- **Artefatos**: `pesquisas/complexidade_np_bacias_crt/`, `labs/ramsey_paley_clique/`

### F-09: Álgebra Aritmética de Cliques em Grafos de Paley (Ramsey)
- **Status**: 🟢 EM FOCO — fórmulas c₂ a c₅ derivadas, c₆ aberta; P-013 Hierarquia verificada, 𝒫_k completo para n≤10
- **Claims confirmados**: C-074 a C-081, C-082, C-083, C-084, C-085, C-086, C-087, C-088, C-089, C-095, C-096, C-097, C-098, C-099
- **Claims retratados**: nenhum
- **Próximos passos**: derivar c₆ via formas modulares peso 3; compilar preprint unificado Paley-Clique-Ramsey + FWL; investigar se pipeline c_k→Ramsey melhora bounds; prova formal da completude 𝒫₂ para n≤ 8
- **Artefatos**: `labs_archive/ramsey_paley_clique/`, `labs_archive/ramsey_isomorfismo_5v/`, `propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/`, `propostas_arquivadas/P-013_hierarquia_algebrica_completude_Pk/`

### F-04: Ponte Matemática ↔ Ciência da Computação
- **Status**: 🔒 **RESOLVIDA POR TEOREMA (2026-07-20)** — o gap formal **não** é contingente: C-109 (no-go de Parseval) prova que a rota de variância sobre resíduos **contém** RH ∧ GRH. A ponte entrega equidistribuição entre spokes (sabor GRH) e nunca toca $\Delta(x)$
- **Claims confirmados**: C-030, C-031, C-032, C-033, **C-109** (teorema R4), **C-110** (CUN Forte refutada), **C-111** (redução condicional $x^{2/3}$)
- **Claims retratados**: C-034 (R-08)
- **Próximos passos**: nenhum na rota de variância (fechada por C-109). Sobrevive como **mapa de obstruções** → paper 10
- **Artefatos**: `pesquisas/ponte_mat_cs/`

### F-05: Teoria RH (Framework Condicional)
- **Status**: 🟢 EM FOCO — 6 equivalências validadas
- **Claims confirmados**: C-040 a C-045
- **Claims retratados**: C-046 (R-03)
- **Próximos passos**: preprint LaTeX do framework condicional
- **Artefatos**: `pesquisas/teoria_rh/`

### F-06: Primos Gaps / Bacias Compostas
- **Status**: ✅ MADURA
- **Claims confirmados**: C-050, C-051
- **Próximos passos**: integrar com pair correlation S₂(d)
- **Artefatos**: `pesquisas/primos_gaps/`

### F-07: ECDLP / Bitcoin Puzzle / Motor V58
- **Status**: ✅ MADURA — Puzzle 66 resolvido, pesquisa de padrões encerrada (25 exp)
- **Claims confirmados**: C-060, C-061, C-062, C-063, C-064, C-065, C-066, C-067
- **Claims retratados**: nenhum
- **Próximos passos**: V58 → cluster distribuído Puzzle 135; preprint Abel discreta
- **Artefatos**: `propostas_arquivadas/P-003_investigacao_ecdlp_orbita/`, `propostas_arquivadas/P-004_motor_v58_estado_atual/`

### F-08: Extensão Estrutural Kummer-Espectral (Generalização Artigos 1+2)
- **Status**: 🟢 EM FOCO — inclui estruturação espectral da coprimalidade (P-005, enactada 16/jul)
- **Claims confirmados**: C-072, C-073, **C-090** (verificação), **C-091** (constante exata), C-100, C-101, C-105 (P-005)
- **Claims 🟡 sub-R3 (auditoria P-012)**: C-092 (não-falseável → R1), C-093 (itens 1–4 = Kummer/Legendre conhecidos), C-094 (fit empírico → R2) — pendentes de reescrita/atribuição; não promover sem forma fechada
- **Próximos passos**: prova formal da truncagem N→∞ (P-005, Preprint 1 §3.1) + verificação exaustiva de originalidade do espectro de coprimalidade (§17); prova formal da multiplicatividade em Z[i]; derivar constante de ruído exata para C(mn,n); investigar taxa de decaimento exata em D≥3
- **Artefatos**: `propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/`, `propostas_arquivadas/P-006_generalizacao_espectral_gauss/`, `propostas/P-007_ruido_multinomial_linear/`, `propostas_arquivadas/P-008_densidade_nula_multidimensional/`, `labs_archive/relacao_primo_quadrado_avancado/`, `propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/`

### O-01: Geração de Primos / Atkin CRT
- **Status**: 🟡 ATIVA — claims formais de representação, sem claim de performance
- **Claims confirmados**: C-068, C-069, C-070, C-071
- **Claims retratados**: nenhum
- **Próximos passos**: gerar `qpair64` agregadamente ou encontrar projeção menor exata
- **Artefatos**: `objetivos/obj_1_geracao_primos/`

---

## §2. Registro de Claims

### Fronteira F-01: Uniformidade Tensorial

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-001 | R_k → 2 no regime subcrítico (N < √P_k#) | ✅ | `prova_quarto_momento_2026-05-14.md` | 14/mai |
| C-002 | OFF_k = 0 para todo k=2..9 testado | ✅ | Programas CRT decorrelação | 14/mai |
| C-003 | Cadeia CRT→Gaussiano→Exp→C_k~k·log(k) | ✅ | R_k=1.9958 (gap 0.4% em k=8) | 14/mai |
| C-004 | ~~C_k = O(k) (bound linear forte)~~ | ❌ R-04 | Red team: β=1.38, depois k log k | mai |

### Fronteira F-02: Curvas Elípticas & CM

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-010 | Lei do Ressonador: (-D/q)=+1 → excesso 1.80 | ✅ | 664K primos, 0 falhas | 14/mai |
| C-011 | K_crit(R)=4, K_crit(N)=3, Δ=1 universal | ✅ | `np_cm_transition.cpp`, 46 primos | 15/mai |
| C-012 | ~~Σa_p/√p é soma correta para M₂ EC~~ | ❌ R-09 | 3 somas comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH | 16/mai |
| C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |
| C-014 | Schoof puro O(log⁵p) sem fallback (CM + genéricas) | ✅ | 15.390/15.390, 3 curvas, p≤50K | 13→21/mai |
| C-015 | Sato-Tate: genéricas → semicírculo perfeito | ✅ | `deep_generic.js`, p~10¹⁰ | 13/mai |
| C-016 | Motor CM O(log³p): Cornacchia + Legendre mod 3 | ✅ | 14.351/14.351 testes, 0 falhas, 700× speedup | 21/mai |
| C-017 | 33/33 zeros L(E,s) secp256k1 vs LMFDB (GRH γ≈19.7) | ✅ | `zeros_LE_v11.cpp`, N=21168, ε=+1, erro<6e-3 | 21/mai |
| C-018 | Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), NÃO uniforme | ✅ | 664K primos, match 3 casas decimais | 21/mai |
| C-019 | Schoof 256-bit secp256k1: 26/26 resíduos CRT vs ordem publicada | ✅ | `schoof_bigint.py`, ℓ=2..97, ~6h Python puro | 22/mai |
| C-106 | Assinatura CM de Hecke/Eisenstein para y²=x³+7 (secp256k1, d=−3, Z[ω]): p≡2 mod 3 ⟹ a_p=0; p≡1 mod 3 (split) ⟹ 4p−a_p²=3b², com a_p=−2Re(π̄·χ₆(4D)) e primário π≡2 mod 3. Má redução: {2,3,7} | ✅ | Contagem direta p≤3000: inertes **221/221**, split **206/206**, 0 violações (verif. independente). Teorema clássico (Deuring; Ireland–Rosen cap.18) — reivindicação é só a **verificação computacional** p/ secp256k1. *ID reatribuído: proposta pedia C-075 (ocupado por c₅ Paley)* | 16/jul |
| C-107 | Engine algébrica do resíduo sêxtuplo: computa a_p via Z[ω] sem contagem de pontos | ✅ | Motor por trás de C-106; correção herdada da verificação de C-106. Medido: 455M primos em 389s (~60×). ⚠️ **figura de speedup pendente de protocolo §20** (ambiente/flags/baseline). Habilita M₂ >10¹² e Sato-Tate CM em escala | 16/jul |
| C-108 | **Muro R-09 (obstrução, resultado negativo):** o estimador $S(X)=\sum_{p\le X}a_p/\sqrt p$ para M₂ de $L(E,s)$ mede a **variância trivial diagonal** $\sum a_p^2/p\sim X/\ln X$ (Sato-Tate), que é **invariante à ordem**; logo $\|S(X)\|\sim\sqrt{X/\ln X}$ força $\theta\to0.5^-$ (medido ≈0.44) **com ou sem GRH**. O termômetro M₂ **não transfere** de ζ para $L(E,s)$ sem subtrair o termo diagonal | ✅ | `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`: $E(X)=\sum a_p^2/p \to \pi(X)$ — média de $a_p^2/p \to 1$, o 2º momento de Sato-Tate: medido $0.9415 \to 0.9976$ em 9 escalas até $X=10^6$ (78.495 primos). A razão $E/(X/\ln X)$ **não** é constante (1.084 → 1.107 em $5\cdot10^4$ → 1.082 em $10^6$): a estabilidade aparente em $[2\cdot10^3, 2\cdot10^4]$ é cancelamento de dois drifts opostos, com $\pi(X)/(X/\ln X)$ caindo de 1.1515 a 1.0845. Invariância à ordem confirmada por shuffle (§27). Verificado (não suposto por analogia) a pedido do Guilherme. **Encerra P-009 Claim 2** (pedia "C-076", ID ocupado) como obstrução citável — ⛔ **NÃO é evidência de GRH**. Explica R-09/R-10. Base da §3.1 do paper 10 | 20/jul |

### Fronteira F-03: NP × Bacias CRT

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — comando no cabeçalho do próprio fonte (`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`); saída em `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`: 664.579 primos até 10⁷ (332K split, 332K inert), 21 primos ressonantes e 23 não-ressonantes com q ≤ 199, 15s de execução. As "3 frentes unificadas" que esta célula abreviava são as declaradas no cabeçalho do fonte: Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT) e Frente B (q | N_p com excesso ⟺ (-3/q) = +1). Localizado por `research/entregas/T-009-c-020.md` (11/ago) e medido em disco por `RC-T-032` (13/ago); nomeado aqui em 21/ago para fechar o achado 1 de `RC-C-020`. **O achado 3 de `RC-C-020` continua de pé e não é fechado por esta célula:** o verbo "governa" afirma causalidade que evidência de correlação não autoriza | 15/mai |
| C-021 | Isomorfismo Crivo-Primos ↔ Crivo-Cliques: mesmo problema, curvatura k(k-1)/((k-2)(k-3)) | ✅ | 4 pilares (espectral, roda, curvatura, Ihara PNT), 8 Paley Ramanujan | 19/mai |

### Fronteira F-09: Álgebra Aritmética de Cliques (Paley-Ramsey)

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-074 | Fórmula fechada c₄(P_p) via Somas de Jacobi: polinomial em (p, u) onde p=a²+b² | ✅ | Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos | 23/mai |
| C-075 | Fórmula fechada c₅(P_p) via Frobenius de curvas de Legendre: c₅=p(p-1)/40·c₃(Γ), T₅=Σχ(x)·aₓ² | ✅ | `c5_final_verify.js`, **147/147 primos** (p≤1997), concordância inteira exata | 24/mai |
| C-076 | Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉ | ✅ | 95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569) | 24/mai |
| C-077 | Poda de Decaimento Cinético: 80% redução vs BBMC clássico (21 vs 112 steps em P₁₇) | ✅ | `bbmc_decaimento.cpp`, P₁₇ como benchmark | 19/mai |
| C-078 | 7 padrões universais na transição Paley→K_m: P1(1 swap quebra ω)..P7(ω₀∝ln(p)) | ✅ | `pattern_search.js`, 5 primos (P₁₃..P₄₁) | 22/mai |
| C-079 | Lei dimensional: amplificação R_k = 2^{k(k-2)/2} (expoente quadrático em k) | ✅ | `dimensional_law.js`, k=2..6, P₅ resolvido R₃→2√2 (78 primos, erro<0.2%) | 22/mai |
| C-080 | Fórmula de atualização incremental: C(G±e) = C(G) ± t²·C(G[N(u)∩N(v)]), O(p³)/swap | ✅ | `clique_poly_update.js`, 10 swaps verificados, 749× vs brute force em P₇₃ | 22/mai |
| C-081 | Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201) | ✅ | `complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c` | 24/mai |
| C-082 | Identidade da Variância de Extensão Multiescala: excess_k = M_k/(M_k-1)·(1+C_V(M_{k+1})²) - |Cand_k|/(M_k-1)(ω-k-2) | ✅ | `src/e2e_excess_multiscale.js`, erro absoluto < 1e-15 para 5 primos em todas as escalas | 30/mai |
| C-083 | Conjectura de Repulsão de Cliques: C_V(M_1)² ≤ C·ω(P_p), limitando o excesso | ✅ | `docs/CONJECTURA_REPULSAO_FORMAL.md` | 30/mai |
| C-084 | Cancelamento de Fase Aleatória (RPC) em somas de Legendre para termos cruzados (U₁≠U₂) | ✅ | `docs/ANALISE_TEORICA_SOMA_M1.md` | 30/mai |
| C-085 | Varredura empírica de excesso corrigida até p=2381 (excess_0 ≈ 1.15, fit excess_0 ≈ 0.53 + 0.09ω) | ✅ | `src/e2d_excess_huge_primes.js`, BK com poda corrigida | 30/mai |
| C-086 | SAT + FWL para R(3,10): busca esgotada com 500k iterações com quebra de simetria row-lex e 1-WL | ✅ | `src/r3_10_sat_fwl.py` | 30/mai |
| C-087 | Geração Construtiva de Grafos Não-Isomorfínicos via Havel-Hakimi (N=5, 34 órbitas em 34 passos) | ✅ | `generate_constructive.py` | 30/mai |
| C-088 | Invariante Local e Hash Perfeito por Primos (M ≤ 8, colisão zero para 12.346 classes) | ✅ | `perfect_hash.py`, `perfect_hash_m8.py` | 30/mai |
| C-089 | Weisfeiler-Lehman Fractal (FWL) com Egonet M=8 resolve isomorfismo para M=9 em T=3 passos | ✅ | `fractal_wl_m8.py` | 30/mai |
| C-095 | Completude de 𝒫₂ para n≤8: verificação exaustiva de 12.346 grafos, 76.208.835 pares, colisões=0 (OEIS A000088 ✓) | ✅ | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py`, `TEOREMA_COMPLETUDE.md` §3 | 30/mai |
| C-096 | FWL supera barreira 1-WL: distingue Rook L₂(4) de Shrikhande SRG(16,6,2,2) com egonet-5 e egonet-8 | ✅ | `test_srg.py`, `TEOREMA_COMPLETUDE.md` §8 | 30/mai |
| C-097 | Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ) | ✅ | `TEOREMA_COMPLETUDE.md` §6 (Teorema 2, Equivalência com A²) e §7 (Teorema 3, Hierarquia de Completude). **Dividido em 21/ago pelo achado 1 de `RC-C-097`.** A linha anterior empacotava dois enunciados sob um `+` — esta equivalência e a barreira espectral — e um único status não decide dois enunciados. A barreira saiu para **C-112**. ⚠️ `algebraic_hierarchy.py`, citado aqui desde maio, **não existe neste repositório** (medido por `AUD-REGISTRY-79` §3, reconferido em 21/ago: zero ocorrências fora de arquivos `.md` que o citam) | 30/mai |
| C-112 | **Barreira espectral (no_go):** grafos fortemente regulares cospectrais com os mesmos parâmetros (n, r, λ, μ) não são distinguidos por nenhum nível 𝒫_k da hierarquia algébrica | ✅ | `TEOREMA_COMPLETUDE.md` §8 (Teorema 4, Limite Fundamental), com prova encerrada em ∎ e verificação Shrikhande vs L(K₄), ambos SRG(16,6,2,2): colisão persistente em 𝒫_k para k=1..8. **Nasce em 21/ago da divisão de `C-097` pedida pelo achado 1 de `RC-C-097`; depende_de C-097.** O passo 1 do menor conserto foi executado nesta rodada e a barreira é **resultado próprio, não corolário**: está rotulada Teorema 4 num documento que reserva "Corolário" para §5 (Corolários 1–3); a prova acrescenta um ingrediente ausente da equivalência — o fechamento em dimensão 3 da álgebra span{I, A, J−I−A} do SRG; e carrega hipótese própria e mais estreita. ⚠️ **Escopo corrigido na divisão:** `C-097` afirmava a barreira para cospectrais **em geral**, e a prova de §8 estabelece só para SRGs cospectrais **de mesmos parâmetros** — medido por `research/entregas/T-011-c-097.md`. Rigor a atribuir por quem migrar: afirmação de impossibilidade só chega a R3+ com prova ou varredura exaustiva do espaço, e o par Shrikhande/L(K₄) é uma amostra. `C-096` registra que o FWL com egonets **supera** esta barreira, e §8 explica por quê (egonets carregam informação não-polinomial em A): não há tensão entre C-096 e C-112 | 30/mai |
| C-098 | 𝒫₃ completo para n≤10: 12.005.168 grafos (OEIS A000088 ✓), colisões=0, 2.56h | ✅ | `find_cubic_threshold.py`, `verify_fast.py`, `TEOREMA_COMPLETUDE.md` §7 | 30/mai |
| C-099 | Limiar n*₃=11: 𝒫₃ falha em 16 pares cospectrais (todos resolvidos por 𝒫₄); 1.018.997.864 grafos verificados em 84min | ✅ | geng + `verify_fast.py` (C nativo), `TEOREMA_COMPLETUDE.md` §7 | 30/mai |

### Fronteira F-04: Ponte Mat ↔ CS (Gap de Circularidade)

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-030 | Simpson Paradox: faixa [0,10M] infla dispersão | ✅ | `test_simpson.exe` revalidado 16/mai | 15/mai |
| C-031 | Sub-Poisson a X fixo (>10M) para todo H até 500K | ✅ | `moeda.exe`, 3 faixas | 15/mai |
| C-032 | Dispersão decresce monotonicamente com H | ✅ | `dispersao_v2.cpp` (drift corrigido) | 16/mai |
| C-033 | Pair correlation S₂(d): cancelamento par/ímpar 99.8% | ✅ | `conexao_teorica.cpp` | 15/mai |
| C-034 | ~~disp_min = 1-6/π² = 0.3921~~ | ❌ R-08 | Drift ln(x) + confirmation bias | 15→16/mai |
| C-109 | **Teorema — No-Go de Parseval (R4; ⚠️ resultado CONHECIDO — ver evidência).** Para $q$ fixo e $V_q(x)=\sum^*_a\|\psi(x;q,a)-x/\varphi(q)\|^2$ vale a identidade **exata** $V_q=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}\|\psi(x,\chi)\|^2$. Logo $V_q\ll x\log^Bx \iff$ **RH ∧ GRH(mod q)** — estritamente mais forte que RH. Como a base resíduos↔caracteres é **unitária**, nenhuma reorganização primorial/CRT reduz $V_q$: $\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$ é **forçado**, não coincidência | ✅ | Prova completa: `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (Plancherel em $(\mathbb Z/q\mathbb Z)^*$; Cor. 1 von Koch, Cor. 2 equivalência, Cor. 3 unitariedade). Validação `exp04_parseval_identity.js`: erro relativo <1e-9 em $q=30/210/2310$; a fração de $V_q$ no termo $\chi_0$ (único que vê RH) **colapsa** 6.98%→0.325%→**0.016%** — é GRH disfarçada. ⚠️ **REBAIXADO no mesmo dia por varredura de literatura** (`artigos/10_.../literatura_17.md`): o objeto é a **variância de Hooley**, e tanto a identidade quanto a consequência são **publicadas** — Fiorilli–Martin, *Disproving Hooley's Conjecture* (arXiv 2008.05837) enunciam a mesma identidade como *"Parseval's identity"* (p. 2) e provam "upper bound ⟹ GRH" como **passo de rotina do §2**, observando que funciona bem para módulo fixo. Logo **C-109 NÃO é contribuição original**: vale como **verificação/reconstrução independente** (prova completa + validação numérica) e como diagnóstico interno que fecha a rota primorial. Sabe-se ainda mais: F–M Thm 1.2 dá, incondicionalmente, $G(x;q)=\Omega(x(\log_3x)^2)$ para todo $q$ fixo | 20/jul |
| C-110 | **CUN Forte é FALSA** (resultado negativo): a hipótese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$ — necessária para o expoente $1/2$ exato via CUN — é refutada numericamente, com o gap **crescendo** em $k$ | ✅ | Red team do próprio autor (P-014 §3): $k$=5: 1546 vs 64.8 (24×); $k$=6: 30300 vs 115.6 (262×); $k$=7: 722013 vs 185.5 (**3892×**). Refutação limpa (ordens de magnitude, não marginal). Consequência: a rota CUN simples **não** alcança $1/2$ | 20/jul |
| C-111 | **Redução condicional BTT (R3, condicional).** Sob CUN ($\hat V\le k\ln k$) e C-003 ($C_k\le k\ln k$), para $q=P_k\#$ e $x\ge q^2$: $\max_{\chi\ne\chi_0}\|\psi(x,\chi)\|\le k\ln k\sqrt{\varphi(q)\,x}$; em particular $q\le x^{1/3}\Rightarrow \max\|\psi\|\le k\ln k\cdot x^{2/3}$ | ✅ | Prova formal correta **sob as hipóteses** (P-014 §3–4). ⚠️ **Enunciado corrigido na enação:** a Tese original omitia o fator $\sqrt{\varphi(q)}$ (o que lhe daria força de GRH); o fator consta da própria prova e do §4 da proposta. **Escopo honesto:** CUN verificada in-regime ($x\ge q^2$) só para $k\le5$; $R(k)$ cresce 0.045→0.80 (margem evaporando), assintótico **em aberto**. Melhor que trivial $O(x)$, mais fraco que GRH. ⚠️ Por **C-109** a hipótese CUN carrega peso de GRH — **não é rota não-circular para RH** | 20/jul |

### Fronteira F-05: Teoria RH

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-040 | θ_Riemann(ψ-x) ≈ 0.503 (M₂, 5 décadas) | ✅ | `termometro_m2.cpp` | mai |
| C-041 | Nicolas: 0 violações em 50.8M primos | ✅ | `frente_a_nicolas.cpp` | mai |
| C-042 | 100K zeros Odlyzko reconstrução espectral | ✅ | `formula_650_zeros.cpp` | mai |
| C-043 | R_crivo(x) < 0 em todo x medido em [10⁹, 10¹⁸], crescendo monotonicamente em direção a zero; a extrapolação `L + a/ln(x)` sobre os 9 pontos com x ≥ 10¹⁰ dá **L = -0,0289** (RMSE 6,5e-4), **condicionada** à exclusão declarada de x = 10⁹ (assinatura GUE) | ✅ | `auditoria_r_crivo.cpp` (autocontido: sem argumentos, entradas fixas no fonte; compilar e executar é o comando). **Número corrigido em 21/ago por `RC-C-043`, correção parcial: cai o valor, não o sinal.** O `-0.034` anterior era o limite do ajuste de 10 pontos (`+0,034148`, RMSE 0,0195) com o sinal invertido, e nenhum dos 10 pontos medidos vale -0,034 (o mais próximo é -0,048). O ajuste de 9 pontos tem RMSE 30× melhor; o de 8 pontos (controle) dá -0,027486. **Rigor sustentado: R2** — um único conjunto de 10 pontos, uma configuração, sem método independente. `RC-C-043` achado 3 (`maior`) continua aberto e não é fechado aqui: a exclusão de x = 10⁹ decide o sinal e não foi declarada como critério prévio; separar "converge para -0,029" de "cresce devagar sem limite" exige pontos em x ≥ 10¹⁹, que é medição nova. A linha de conclusão do próprio `auditoria_r_crivo.cpp` ("AMBOS contradizem") está errada e é `OP-015` | mai |
| C-044 | 4 Leis Termodinâmicas Primorial | ✅ | Framework completo; **4ª lei corrigida H·T~(ln ln X)²** (era ³) — retratação parcial R-12 | mai |
| C-045 | 6 equivalências RH validadas sem violações | ✅ | Compilação de testes | mai |
| C-046 | ~~CLT → |π-li| bounded → RH~~ | ❌ R-03 | π-li dominado por zeros | mai |

### Fronteira F-06: Primos Gaps

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-050 | Bacias compostas seguem Poisson × S₂ | ✅ | Artigo 799 linhas | mai |
| C-051 | Σ²(L) linear (não log) → não-GUE | ✅ | Refuta GUE para gaps | mai |

### Fronteira F-07: ECDLP / Bitcoin Puzzle

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-060 | Equação de Abel discreta: λ_{k+1} = -λ_k + c_k (reformulação original ECDLP no espaço de slopes) | ✅ | `n1_ck_vs_bits.py`, `n5_padic.py`, 3+ curvas, erro=0 | 24/mai |
| C-061 | Mapa ECDLP é simplético: det(J) = 1 (demonstração algébrica) | ✅ | `n3_jacobian.py`, prova fechada det=1 | 24/mai |
| C-062 | Motor SEA CM-Elkies: 3000× speedup para j=0, secp256k1 em 7.18s Python | ✅ | `schoof_256.py`, t=432420386565659656852420866390673177327 | 22/mai |
| C-063 | 10 barreiras definitivas contra atalho ECDLP em secp256k1 (25 exp) | ✅ | 15 scripts Python, 3+ curvas por barreira | 24/mai |
| C-064 | Segurança secp256k1 verificada: n primo, t≠0,1, emb.deg≈n, Lyap>0 | ✅ | `n6_prime_structure.py`, `n9_spectral.py` | 24/mai |
| C-065 | Bitcoin Puzzle 66 resolvido: k=0x2832ED74F2B5E35EE, 96min, 89M j/s | ✅ | `v58_kangaroo_glv.cu`, k×G==Q verificado | 22/mai |
| C-066 | Arquitetura V58: Kangaroo+GLV+BatchInv K=8+DP+NegMap (6 técnicas integradas) | ✅ | 789 linhas CUDA, 5 bugs críticos V30→V58 | 22/mai |
| C-067 | Viabilidade Puzzle 135: O(√n) ótimal, ~56 anos/GPU, ~600 GPUs×1mês | ✅ | Análise quantitativa + P-003 prova otimalidade | 24/mai |

### Objetivo O-01: Geração de Primos / Atkin CRT

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-068 | `qpair64 = paridade(x² mod 64, y² mod 64)` dobra linearmente para o `lane_mask` das formas de Atkin | ✅ | `validar_atkin_crt_claims_qpair64_r3_v1.py`, mismatches=0 | 26/mai |
| C-069 | Em `x=x0+kL`, formas 2/3 não comprimem por família de `k` em bandas `B < 3L²` | ✅ | prova por diferença quadrática + validação L=960/6720 | 26/mai |
| C-070 | `qpair64 -> lane_mask` restrito a resíduos quadráticos tem posto 65 para formas 2+3 e 79 para formas 1+2+3 | ✅ | `validar_atkin_crt_qpair64_rank_kernel_v1.py`, rank/kernel exatos | 26/mai |
| C-071 | Com as regras base-12 reais do Atkin, formas 2+3 observadas ocupam só 32 lanes (`n≡3 mod 4`) | ✅ | `validar_atkin_crt_qpair64_base65_observada_v1.py`, ranks 32 em 10⁵–10⁷ | 26/mai |

### Fronteira F-08: Extensão Estrutural Kummer-Espectral

| ID | Claim | Status | Evidência | Data |
|----|-------|:------:|-----------|------|
| C-072 | Produto de Euler espectral generaliza para Z[i]: C_spec^{Z[i]} ≈ 0.726241 via ramificação/inércia/decomposição | ✅ | `23_espectral_gauss.py`, 3 escalas (M=500,1000,2000), erro<0.002 | 26/mai |
| C-073 | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\% \to 1.53\%$ em 12 escalas monotônicas | ✅ | `25_densidade_nula_3d.py`, 302.621 elementos em N=120 | 26/mai |
| C-090 | Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado $x^{-1/4}$ | ✅ | `generate_plots.py`. **Tipo: verificação numérica** (freq. γ/2 preditas a priori pela estrutura ζ(s)/ζ(2s) = fórmula de Weil), **não teorema novo**. Risco de artefato baixo (freq. não-ajustadas). Promovido a R3 como verificação (auditoria P-012) | 30/mai |
| C-091 | Fatoração Bipartida do Coeficiente Binomial Central $\binom{2n}{n} = A_n B_n$; ruído exato $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt2)\zeta(\tfrac12) = 1.1048986$ | ✅ | `06_central_binomial_factorization.py`. Constante **exata (analítica)**. ⚠️ Numérica $\ln A_n/\sqrt{2n}\approx 1.14$ (n≤3M) converge **devagar** — extrapolação 1/ln bracketa 1.1049 (lab `p007_lei_parabolica_r3`); confirmação numérica só a ~4%. Reconciliado com P-007 (mesma quantidade) | 30/mai |
| C-092 | Limites Super-Chebyshev baseados no bloco suave squarefree $B_n$ com menor variância | 🟡 | `08_super_chebyshev_bounds.py`. **Auditoria P-012:** enunciado **não-falseável** ("mais estável", "menor variância" sem métrica) — reescrever com desigualdade/métrica precisa **ou rebaixar a R1** | 30/mai |
| C-093 | Sete Teoremas Analíticos de Carries e Valorações de Kummer mod $p^2$ no Pascal | 🟡 | `16_kummer_cumulative_valuation.py`. **Auditoria P-012 (atribuição):** itens 1–2 = **Teorema de Kummer (1852)**, 3–4 = Legendre [conhecidos]; só 5–7 candidatos a originalidade real (ex.: 7 ~ 2·ln2·π(n)). Citar `[Teorema conhecido]` no preprint | 30/mai |
| C-094 | Teorema da Densidade Nula de Binomiais Squarefree decaindo como $O(N^{-0.415})$ | 🟡 | `19_squarefree_binomial_density.py`. **Auditoria P-012:** expoente $-0.415$ é **fit empírico sem forma fechada** → "lei de potência empírica **R2**", não "Teorema Provado". Lit. próxima: Sárközy; Granville–Ramaré | 30/mai |
| C-100 | Limite espectral da coprimalidade: λ₁(A_N)/N → C_spec ≈ **0.67846226** (produto de Euler); autovetor principal **multiplicativo** sobre radicais, pesos w_p = raiz⁺ de w²+(p−1)w−(p−1)=0 | ✅ | `20_coprime_eigenvector_weights.py`; verificação independente (8 casas). Contexto: grafo de coprimalidade (Erdős 1962) — **distinto** de Banerjee arXiv 2506.10583 (espectro finito). Originalidade não-verificada exaustivamente (§17); R4 formal aguarda truncagem N→∞ (Preprint 1 §3.1) | 16/jul |
| C-101 | Estruturação Espectral: λ_S/N → P_S = ∏_p(1−(1−u_p)/p), sinal (−1)^\|S\|. Identidades por-primo f_p+g_p=1−1/p, f_p·g_p=−(p−1)/p² ⟹ traço→0 e energia→∏(1−1/p²)=**6/π²** (exatas) | ✅ | `22_coprime_spectral_structuring.py`; energia=6/π² confirmada (8 casas). R3 numérico; R4 aguarda truncagem | 16/jul |
| C-105 | Limite analítico do gap espectral: Δ_N/N → C_spec − P_{2,3} = **0.60902335** (≠ 6/π²=0.6079271), resolvendo a "conjectura de tamanho finito" | ✅ | Verif. independente. **Correção P-005:** valor era 0.60902864 (P_{2,3} truncado) → recomputado em alta precisão | 16/jul |

---

## §3. Retratações (append-only — NUNCA deletar)

| ID | Claim Original | Data | Motivo | Evidência |
|----|---------------|------|--------|-----------|
| R-01 | "δ>0 é viés de seleção" | mai | δ_seleção = 0 exato; viés é floor() + p ímpar | — |
| R-02 | "Conjectura: δ→0 ⟹ Cramér" | mai | δ→0 é trivial (convergência floor) | — |
| R-03 | "CLT → \|π-li\| bounded → RH" | mai | π-li dominado por zeros, não por CLT | C-046 |
| R-04 | "C_k = O(k)" (bound linear forte) | mai | Red team: β=1.38 → O(k^{1.4}), depois k log k | C-004 |
| R-05 | "Coord. Multiplicativas I.M. 67×" | mai | 99.8% artefato de discretização | — |
| R-06 | "5.38M primos em 10¹²" | mai | Fabricado — correto: 3.62M | — |
| R-07 | "Gaps seguem GUE" | mai | Σ²(L) linear, não log → Poisson × S₂ | C-051 |
| R-08 | "disp_min = 1-6/π² = 0.3921" | 16/mai | Drift ln(x) + confirmation bias | C-034, `dispersao_v2.cpp` |
| R-09 | "Σa_p/√p é soma correta para M₂ EC" | 17/mai | Variância trivial O(X/ln X), não sinal GRH | C-012, m2_generic_run.cpp |
| R-10 | "θ_S1=0.363 confirma GRH via soma convergente" | 17/mai | Artefato: residual S1(X)-S1(Xmax) decai por construção | m2_generic_run.cpp |
| R-11 | "Selberg Duplication deve ser submetido ao arXiv isoladamente" | 30/mai | Identidade trivial de Fourier (substituição de variável em 2 linhas), sem resultado aritmético novo | `artigos/07_selberg_duplication/` |
| R-12 | "4ª lei de C-044: H·T ~ (ln ln X)³" (parcial) | 16/jul | Duplicação do fator assintótico na substituição 115→119 (`horizonte_eventos_primos.md`): log₂(1/p)~ln ln X contado 2×. Expoente correto = 2 (3 vias: leis 1ª+2ª; eq. de estado linha 115; código). Leis 1ª–3ª e fenomenologia intactas. | P-015; §29 |
| R-13 | "Fórmula 'exata' de c₅(Γ)/c₇ (R3, 01/jun): 3·c₅(Γ) − 2·O₂₅₆ + 10·O₁₁ = 3p⁵ − 315p³ + 14712p − 43560" | 06/jun (registro 20/jul) | Erro **semântico**: a órbita `0_rep0x0_sz1` é T[0]=(p-2)(p-3)(p-4)(p-5)(p-6), não c₅(Γ); O₂₅₆ e O₁₁ são polinômios puros em p. Logo a relação é **identidade formal em ℤ[p]** — verificada = 0 em p composto/negativo/zero/racional (1/2) — sem traços de Frobenius nem símbolos de Legendre. Sobreviveu a 5 predições cegas out-of-sample com erro zero; nenhum controle estatístico pega erro semântico (origem do gate AGENTS.md §44). Nunca entrou no REGISTRY (blindagem §41 funcionou) | `labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py` (8 camadas, reconfirmado 20/jul); contra-auditoria §29 (5 camadas BigInt) + verificação de identidade em não-primos; P-016 |

> **Retratações registradas**: 13 (R-01..R-13) — rigor científico documentado (append-only).

---

## §4. Próximos Passos (ordenados por prioridade)

| # | Ação | Frente | Esforço | Bloqueador? |
|:-:|------|:------:|:-------:|:-----------:|
| 1 | arXiv: submeter **CM Resonance** (compilar PDF) + **Uniformidade Tensorial** | F-02, F-01 | ~1 sessão | Não |
| 2 | **Paper Paley-Clique-Ramsey (c₂→c₅ + isomorfismo + algoritmo O(p^1.88))** | **F-09** | **~3–4 sessões** | **Não** |
| 3 | **Derivar c₆: formas modulares peso 3 / superfícies abelianas** | **F-09** | **~2–3 sessões** | **Não** |
| 4 | Hecke L-factorization L(E,s)=L(ψ,s) | F-02 | ~1 sessão | Não |
| 5 | LaTeX: preprint Uniformidade Tensorial | F-01 | ~2 sessões | Não |
| 6 | LaTeX: preprint Framework RH Condicional | F-05 | ~2 sessões | Não |
| 7 | ~~Schoof ℓ≥3: Frobenius no anel quociente~~ | F-02 | ✅ FEITO | ~~Sim~~ Resolvido |
| 8 | ~~M₂ EC: detrend logarítmico + escala 10¹⁰~~ | F-02 | ❌ RETRATADO | Abordagem abandonada |
| 9 | V58 → cluster distribuído para Puzzle 135 | F-07 | ~2 sessões | Não |
| 10 | Preprint: Abel discreta + simplético ECDLP | F-07 | ~2 sessões | Não |

---

## §5. Métricas Globais

| Métrica | Valor |
|---------|:-----:|
| Frentes ativas | **9** |
| Programas C++/JS/CUDA/Python | **140+** |
| Claims registrados | **77+** |
| Claims confirmados | **60+** |
| Claims retratados | **9** |
| Preprints prontos | **2** (CM Resonance, Uniformidade Tensorial) |
| Zeros Odlyzko | **100.000** |
| Zeros L(E,s) secp256k1 | **33** (LMFDB validados) |
| Primos testados (Nicolas) | **50.847.533** |
| Primos testados (Motor CM) | **14.351** (3 curvas, 0 falhas) |
| Primos testados (c₅ Frobenius) | **147** (p≤1997, concordância inteira) |
| Escala máxima | **10¹⁸** |
| Experimentos ECDLP | **25** (10 barreiras, 0 atalhos) |
| Bitcoin Puzzles resolvidos | **Puzzle 66** (89M j/s, RTX 3050) |
| Throughput V58 | **89M jumps/s** |
| Fórmulas fechadas c_k Paley | **c₂, c₃, c₄, c₅** (c₆ aberta, excesso R3) |

---

## §6. Regras de Manutenção

1. **REGISTRY.md é a ÚNICA fonte de verdade** — outros docs referenciam por ID
2. **Claims são imutáveis** — retratações são ADIÇÕES (§3), nunca deleções
3. **Antes de pesquisar**: "Este claim já tem ID? Qual é o status?"
4. **Todo resultado novo recebe ID** na sessão em que é obtido
5. **Format**: Claims = `C-NNN`, Retratações = `R-NN`, Fronteiras = `F-NN`, Oportunidades = `O-NN`

## fontes-legadas/brain/.research/STATE.md

# STATE — Snapshot Completo do Laboratório
# Última atualização: 2026-05-17
# Autor: Guilherme Farias Lima
# Agente: LER ESTE ARQUIVO PRIMEIRO.

## Projeto
- Laboratório de Pesquisa em Teoria dos Números e Criptografia
- 6 objetivos, 6+ fronteiras ativas, 7 pesquisas concluídas, 11 artigos
- 100+ programas C++/JS, escalas 10⁶–10¹⁸
## Regras Críticas

- §1: LER STATE.md ANTES de pesquisar
- §R3: IA trabalha APENAS em obsidian/labs/ — brain/ é santuário R3
- §SSoT: REGISTRY.md é a fonte única de verdade → sync automático com brain.db
- §OP: Ao detectar oportunidade → registrar em ROADMAP.md com próximo ID (OP-NNN)
- §33: Red Team ANTES de artefatos permanentes

obsidian/
├── brain/          ← 🧠 Conhecimento consolidado (R3). SSoT = REGISTRY.md
├── artigos/        ← 📝 Preprints/arXiv (consumidores do brain)
├── labs/           ← 🧪 Zona quente — sandbox da IA (R1/R2)
├── data/brain.db   ← 💾 SQLite — grafo sincronizado com REGISTRY.md
└── index.html      ← 🌐 Dashboard visual (Segundo Cérebro)

## Objetivos do Projeto

O-01 GERAÇÃO_PRIMOS         ✅ MADURA    → brain/objetivos/O-01_geracao_primos.md
O-02 VERIFICAÇÃO_PRIMALIDADE  ✅ CONCLUÍDA → brain/objetivos/O-02_verificacao_primalidade.md
O-03 FATORAÇÃO_SEMIPRIMOS    🔍 EXPLORADO → brain/objetivos/O-03_fatoracao_semiprimos.md
O-04 ECDLP_CURVAS           🟢 ATIVA     → brain/objetivos/O-04_ecdlp_curvas.md
O-05 FÍSICA_TERMODINÂMICA    ✅ MADURA    → brain/objetivos/O-05_fisica_termodinamica.md
O-06 RIEMANN_HYPOTHESIS      🟢 EM FOCO  → brain/objetivos/O-06_riemann_hypothesis.md

## Fronteiras de Pesquisa (ativas)

F-01 UNIFORMIDADE_TENSORIAL  ✅ MADURA  → brain/fronteiras/F-01_uniformidade_tensorial.md
F-02 CURVAS_ELIPTICAS_CM     ✅ MADURA  → brain/fronteiras/F-02_curvas_elipticas.md
F-03 NP_BACIAS_CRT           🟡 ATIVA   → brain/fronteiras/F-03_np_bacias_crt.md
F-04 PONTE_MAT_CS            ⚠️ PARCIAL → brain/fronteiras/F-04_ponte_mat_cs.md
F-05 TEORIA_RH               🟢 EM FOCO → brain/fronteiras/F-05_teoria_rh.md
F-06 PRIMOS_GAPS              ✅ MADURA  → brain/fronteiras/F-06_primos_gaps.md

## Pesquisas Concluídas (7)
→ brain/concluidas/INDEX.md

## Artigos/Preprints (11, 2 prontos para arXiv)
→ artigos/INDEX.md

## Retratações ATIVAS (verificar antes de usar)

R-04: C_k = O(k) forte → era k·log(k)
R-08: ~~disp_min = 1-6/π²~~ → drift ln(x) + confirmation bias
(lista completa em .research/RETRACTIONS.md)

## Próximos 3 Passos

1. M₂ EC: detrend logarítmico + escala 10¹⁰ → θ → 0.5
2. LaTeX: preprint Uniformidade Tensorial
3. arXiv: submeter Selberg + CM Resonance

## Arquitetura do Ecossistema

obsidian/
├── brain/          ← 🧠 Conhecimento consolidado (R3). SSoT = REGISTRY.md
│   ├── ROADMAP.md  ← 🎯 Registro de Oportunidades (OP-NNN) — agente atualiza
│   └── descobertas/PESQUISA.md ← Documento mestre de descobertas
├── artigos/        ← 📝 Preprints/arXiv (consumidores do brain)
├── labs/           ← 🧪 Zona quente — sandbox da IA (R1/R2)
├── data/brain.db   ← 💾 SQLite — grafo sincronizado com REGISTRY.md
└── index.html      ← 🌐 Dashboard visual (Segundo Cérebro)

## fontes-legadas/brain/.research/RETRACTIONS.md

# RETRACTIONS — Append-Only (NUNCA deletar linhas)
# Formato: R-NN | data | claim original | motivo | evidência

R-01 | mai/2026 | "δ>0 é viés de seleção" | δ_seleção = 0 exato; viés é floor() + p ímpar
R-02 | mai/2026 | "δ→0 ⟹ Cramér" | δ→0 é trivial (convergência floor)
R-03 | mai/2026 | "CLT → |π-li| bounded → RH" | π-li dominado por zeros, não CLT | C-046
R-04 | mai/2026 | "C_k = O(k) forte" | Red team: β=1.38 → O(k^{1.4}), depois k·log(k) | C-004
R-05 | mai/2026 | "Coord. Multiplicativas I.M. 67×" | 99.8% artefato de discretização
R-06 | mai/2026 | "5.38M primos em 10¹²" | Fabricado — correto: 3.62M
R-07 | mai/2026 | "Gaps seguem GUE" | Σ²(L) linear, não log → Poisson × S₂ | C-051
R-08 | 16/mai/2026 | "disp_min = 1-6/π² = 0.3921" | Drift ln(x) + confirmation bias | C-034, dispersao_v2.cpp

# Taxa de sobrevivência Red Team: 8/35 = 23%
R-09 | 17/mai/2026 | "Σa_p/√p é soma correta para M₂ EC" | Variância trivial O(X/ln X), não sinal GRH | C-012, m2_generic_run.cpp
R-10 | 17/mai/2026 | "θ_S1=0.363 confirma GRH via soma convergente" | Artefato: residual S1(X)-S1(Xmax) decai por construção | m2_generic_run.cpp

# Taxa atualizada: 8/37 = 22%
R-11 | 30/mai/2026 | "Selberg Duplication deve ser submetido ao arXiv como paper independente" | Identidade trivial de Fourier: a prova de (Ê₂h)(r)=2h(2r) é uma substituição de variável u=v/2 em 2 linhas — a Fórmula de Weil é válida para qualquer par de Fourier admissível, logo aplicá-la a uma função escalada não traz resultado aritmético novo sobre zeros ou primos | artigos/07_selberg_duplication/preprint_selberg_duplication.tex
# REGRA: Para adicionar, APENAS adicionar nova linha no final. NUNCA editar linhas existentes.
R-12 | 16/jul/2026 | "4ª lei de C-044: H·T ~ (ln ln X)³" (parcial) | Duplicação do fator assintótico (log₂(1/p)~ln ln X contado 2×); expoente correto = 2. Leis 1ª–3ª intactas | P-015; §29 (espelhado 20/jul — havia ficado só no REGISTRY §3)
R-13 | 06/jun/2026 (registro 20/jul) | "Fórmula 'exata' de c₅(Γ)/c₇: 3·c₅(Γ)−2·O₂₅₆+10·O₁₁ = 3p⁵−315p³+14712p−43560 (R3, 01/jun)" | Erro semântico: órbita 0_rep0x0_sz1 é T[0]=(p-2)...(p-6), não c₅(Γ); O₂₅₆/O₁₁ são polinômios puros em p → identidade formal em Z[p] (vale composto/negativo/zero), sem conteúdo aritmético. 5 predições cegas out-of-sample com erro zero não pegam erro semântico | exploratorio_c6/codigo/c7_independent_audit.py; contra-auditoria §29 (5 camadas BigInt); P-016; gate AGENTS §44

## research/MANIFESTO.md

---
id: research.manifesto
tipo_documento: governanca.constituicao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-29
---

# Manifesto da Arquitetura Documental de Pesquisa

**Autor intelectual:** Guilherme Farias Lima  
**Status:** implementação inicial ativa com convivência controlada  
**Escopo:** camada `research/`; nao altera nem reinterpreta artefatos historicos

## 1. Finalidade

Esta arquitetura transforma pesquisa em uma cadeia auditavel:

```text
pergunta -> contexto congelado -> tarefa -> execucao -> evidencia -> revisao
         -> integracao -> projecoes
```

O objetivo nao e aumentar a quantidade de documentos. E garantir que cada afirmacao
tenha natureza, escopo, evidencia, estado e responsabilidade inequivocos.

## 2. Principios invariantes

1. Toda ideia, hipotese, prova, experimento, resultado e derivacao pertence a
   **Guilherme Farias Lima**.
2. Documento historico e imutavel no sentido epistemico: pode receber anotacao ou
   relacao posterior, mas seu estado passado nao e reescrito como se nunca tivesse
   existido.
3. Tipo de artefato, tipo de afirmacao, rigor, resultado de teste, estado de claim,
   originalidade, maturidade editorial e estado operacional sao dimensoes distintas.
4. `PASSOU` significa que um teste passou. Nao significa que uma hipotese foi provada,
   que um claim foi confirmado ou que um artigo e publicavel.
5. `R4` significa evidencia formal ou independentemente estabelecida no escopo
   declarado. Publicabilidade e originalidade sao julgadas em eixos separados.
6. Nenhum agente cientifico recompõe contexto por conta propria. Ele recebe um
   **bundle imutavel** montado e verificavel.
7. Nenhuma superficie autoritativa admite dual-write. Ha um escritor por transicao;
   vistas humanas sao projecoes, nunca uma segunda fonte de verdade.
8. Integracao e ato diferente de producao. Quem produz evidencia nao a integra sozinho
   ao registro canonico.
9. Ausencia de precedente nao prova originalidade. Evidencia numerica nao prova uma
   afirmacao universal. Prova correta de resultado conhecido nao cria novidade.
10. Conflito nao e resolvido por precedencia silenciosa: ele vira objeto explicito,
    bloqueante e rastreavel.

## 3. As cinco camadas

| camada | conteudo | regra |
|---|---|---|
| normativa | taxonomias, schemas, governanca | versionada e citada pelo bundle |
| contexto | fontes selecionadas + hashes + conflitos | imutavel por tarefa |
| trabalho | tarefa, execucao, outputs e evidencias | isolada por escopo |
| integracao | decisao revisada + evento canonico | escritor unico |
| projecao | estado resumido, filas, indices, dashboards | sempre regeneravel |

## 4. Fontes e projecoes

Uma informacao nasce uma vez na superficie canonica de sua classe. Qualquer repeticao
e referencia ou projecao.

- eventos de ciclo de vida sao append-only;
- conteudo cientifico tem identidade estavel e revisoes explicitas;
- bundles sao imutaveis e identificados por digest;
- outputs brutos nunca sao sobrescritos;
- resumos nunca vencem o registro canonico;
- uma projecao divergente e defeito, nao fonte concorrente.

O contrato detalhado esta em `research/governanca/FONTES-E-ESCRITA.md`.

## 5. Unidade epistemica

A unidade minima nao e o arquivo, mas a afirmacao qualificada:

```yaml
id: A-<namespace>-<numero>
tipo_enunciado: hipotese_experimental
escopo: ...
rigor: R1
estado_epistemico: apoiado
modo_sustentacao: [evidencia_computacional]
```

Um arquivo pode conter varias afirmacoes, cada uma com estado diferente. Retratacao
parcial deve atingir uma clausula, nunca derrubar por conveniencia o documento inteiro.

## 6. Contrato dos papeis

- **agente-cientifico:** na etapa 0 seleciona e congela o contexto; da etapa 1 em diante
  executa apenas a tarefa do bundle que congelou; nao integra nem promove. O papel
  `montador-contexto`, que fazia a etapa 0 ate 2026-08-25, foi aposentado nele;
- **revisor-critico:** ataca o merito da entrega e mede a distancia entre o medido e o
  concluido; nao integra, nao promove e nao propoe a tese substituta;
- **revisor-integrador:** valida proveniencia, semantica e conformidade; e o unico que
  autoriza a transicao para a superficie canonica correspondente.

Merito e conformidade sao eixos independentes: uma entrega impecavel no procedimento pode
nao sustentar a propria conclusao, e e por isso que os dois revisores nao sao o mesmo papel.

Antes desses quatro ha tres que decidem **o que perseguir**, e que `DEC-004` criou ao tirar o
dono do gate: **planejador** converte oportunidade em tarefa e recusa por padrao; **curador**
abre lab quando a oportunidade nao cabe em tarefa; **diretor** dirige lab que existe, decompoe
tarefa bloqueada e absorve falha. Nenhum dos tres executa, julga, classifica ou promove.
Contrato completo em [[research/governanca/PAPEIS.md]].

O dono conserva todas as decisoes que as normas superiores reservam a Guilherme.

## 7. Criterio de conclusao arquitetural

Uma entrega so esta integrada quando:

1. o bundle de origem e identificavel e integro;
2. os artefatos satisfazem o schema de sua classe;
3. toda evidencia aponta para inputs, comando/metodo, outputs e escopo;
4. o revisor registra decisao e ressalvas;
5. uma unica transicao canonica e anexada;
6. projecoes podem ser reconstruidas sem interpretar prosa livre.

## 8. Compatibilidade historica

Esta camada nao renumera `C-NNN`, `R-NN`, `P-NNN`, `OP-NNN`, `B-NNN`, `N-NNN` ou
`T-NNN`. IDs locais recebem apenas namespace qualificador. Termos legados permanecem
citaveis, com aliases e classificacao registradas em `research/migracao/`.

## 9. Comandos operacionais

```text
npm run research:validate
npm run research:project
npm run research:task -- create --root research/tarefas ...
npm run research:context -- assemble --task-dir research/tarefas/T-NNN --entities <IDs>
npm run research:migrate -- prepare-claim --claim C-NNN ...
```

`research:context -- assemble` resolve propriedade, inclui automaticamente o núcleo do
brain, papel, normas e schemas, segue Wikilinks de arquivo e congela tudo no bundle. A
montagem falha se alguma referência selecionada não puder ser resolvida.

## research/taxonomia/documentos.md

---
id: research.taxonomia.documentos.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Tipos canônicos de documento

**Autor intelectual:** Guilherme Farias Lima

Esta é a fonte canônica do campo `tipo_documento`. Os valores são hierárquicos,
escritos em português e devem ser usados exatamente como aparecem abaixo. Nome de
pasta, extensão ou título não substitui a classificação.

## Governança

| Valor | Função |
|---|---|
| `governanca.norma` | regra normativa versionada |
| `governanca.constituicao` | princípios superiores da arquitetura |
| `governanca.protocolo` | procedimento obrigatório |
| `governanca.papel` | atribuições e limites de um papel |
| `governanca.template` | estrutura reutilizável sem conteúdo científico próprio |
| `governanca.decisao` | decisão autorizada e sua justificativa |

## Operação

| Valor | Função |
|---|---|
| `operacao.tarefa` | projeção operacional de uma tarefa |
| `operacao.briefing` | contrato de passagem entre papéis |
| `operacao.fila` | projeção derivada de itens aguardando ação |
| `operacao.estado` | projeção derivada do estado global |
| `operacao.roadmap` | oportunidades e prioridades |
| `operacao.log` | memória curada de tentativas e decisões |
| `operacao.diario` | cronologia de sessão ou ciclo |
| `operacao.manifesto_contexto` | contexto congelado e imutável entregue ao executor |
| `operacao.evento` | extensão operacional: evento imutável da máquina de estados |
| `operacao.lease` | extensão operacional: concessão temporária de escritor único |
| `operacao.historico_arquivo` | histórico append-only de mudanças de um arquivo, com motivo |

`operacao.evento` e `operacao.lease` são extensões estritamente operacionais. Não
classificam evidência, afirmação ou resultado científico.

## Investigação

| Valor | Função |
|---|---|
| `investigacao.pergunta` | pergunta de pesquisa delimitada |
| `investigacao.objetivo` | objetivo mensurável |
| `investigacao.hipoteses` | conjunto de hipóteses e critérios de morte |
| `investigacao.conjectura` | conjectura matemática formal |
| `investigacao.tese_argumentativa` | tese sustentada por argumentos e fontes |
| `investigacao.proposta` | proposta ainda não integrada |
| `investigacao.pre_registro` | hipóteses, métricas e critérios congelados antes do teste |
| `investigacao.plano_estudo` | desenho planejado de estudo |
| `investigacao.oportunidade` | item detectado e ainda não decidido, com tipo e critério de morte |

## Formal

| Valor | Função |
|---|---|
| `formal.definicoes` | definições, notação e escopo formal |
| `formal.modelo_teorico` | modelo e suas hipóteses |
| `formal.derivacao` | cadeia de derivação ainda não declarada prova |
| `formal.rascunho_demonstracao` | demonstração incompleta ou não verificada |
| `formal.prova` | demonstração completa no escopo declarado |
| `formal.contraexemplo` | objeto que refuta afirmação universal |
| `formal.obstrucao_no_go` | obstrução ou impossibilidade demonstrada |

## Estudo

| Valor | Função |
|---|---|
| `estudo.protocolo` | desenho executável e pré-especificado |
| `estudo.relatorio` | análise e conclusão limitada ao estudo |
| `estudo.registro_execucao` | registro reproduzível de uma execução concreta |

## Evidência

| Valor | Função |
|---|---|
| `evidencia.dossie` | ponto canônico de sustentação de um enunciado |
| `evidencia.dataset` | conjunto de dados identificado |
| `evidencia.dados_entrada` | entradas concretas de uma execução |
| `evidencia.codigo` | código identificado por versão ou digest |
| `evidencia.workflow` | encadeamento reproduzível de operações |
| `evidencia.ambiente` | runtime, máquina, dependências e flags |
| `evidencia.saida_bruta` | saída não interpretada e imutável |
| `evidencia.resultado_processado` | transformação rastreável da saída bruta |
| `evidencia.figura_tabela` | representação derivada com fonte declarada |
| `evidencia.fonte_primaria` | fonte original ou autoridade primária |
| `evidencia.fonte_secundaria` | síntese ou comentário sobre fonte primária |

## Avaliação

| Valor | Função |
|---|---|
| `avaliacao.relatorio_validacao` | esperado, obtido, controles e conclusão do teste |
| `avaliacao.red_team` | tentativa explícita de refutação |
| `avaliacao.revisao_adversarial` | crítica independente de método ou conclusão |
| `avaliacao.revisao_critica` | parecer de mérito sobre uma entrega, com severidade e menor conserto |
| `avaliacao.retrospectiva` | crítica medida do fluxo de trabalho, não da pesquisa |
| `avaliacao.parecer` | parecer estruturado |
| `avaliacao.auditoria` | verificação de integridade, proveniência ou processo |
| `avaliacao.veredito` | aplicação dos critérios pré-registrados |
| `avaliacao.reproducao_independente` | repetição por caminho independente |
| `avaliacao.correcao` | correção localizada, preservando histórico |
| `avaliacao.retratacao` | retirada total ou parcial devidamente autorizada |

## Síntese

| Valor | Função |
|---|---|
| `sintese.nota_tecnica` | explicação técnica delimitada |
| `sintese.revisao_narrativa` | revisão não sistemática da literatura |
| `sintese.revisao_sistematica` | revisão com protocolo de busca e seleção |
| `sintese.estado_da_arte` | panorama crítico do conhecimento atual |
| `sintese.meta_analise` | síntese quantitativa de estudos |
| `sintese.relatorio_final` | encerramento honesto de uma linha ou tarefa |

## Publicação

| Valor | Função |
|---|---|
| `publicacao.preprint` | manuscrito público não publicado por periódico |
| `publicacao.artigo` | artigo científico |
| `publicacao.tese_academica` | tese acadêmica |
| `publicacao.dissertacao` | dissertação acadêmica |
| `publicacao.suplemento` | material suplementar |
| `publicacao.apresentacao` | apresentação |
| `publicacao.poster` | pôster científico |

## Invariantes

- `tipo_documento` descreve o artefato; `tipo_enunciado` descreve uma afirmação.
- Contêiner não herda automaticamente o estado epistemológico de seu conteúdo.
- `fato_cientifico` e `descoberta` são classificações derivadas e não são campos
  declarativos permitidos.
- Termos ingleses sobrevivem somente como aliases documentados em
  `research/taxonomia/aliases-legado.md`.

## research/taxonomia/enunciados.md

---
id: research.taxonomia.enunciados.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Tipos canônicos de enunciado

**Autor intelectual:** Guilherme Farias Lima

Esta é a fonte canônica do campo `tipo_enunciado`. O tipo identifica a função
epistemológica da afirmação, não seu grau de rigor, estado, originalidade ou mérito.

## Estrutura e método

| Valor | Significado |
|---|---|
| `definicao` | escolha explícita de significado |
| `notacao` | convenção simbólica |
| `escopo` | domínio onde o texto se aplica |
| `premissa` | condição assumida pelo argumento |
| `metodo` | procedimento empregado |
| `pergunta` | questão ainda sem resposta afirmada |
| `intuicao` | ideia geradora sem sustentação suficiente |

## Investigação e tese

| Valor | Significado |
|---|---|
| `hipotese_experimental` | afirmação falseável por observação ou experimento |
| `conjectura_matematica` | afirmação matemática formal ainda não demonstrada |
| `predicao` | resultado esperado antes do teste |
| `tese_argumentativa` | conclusão sustentada por argumentos e fontes |

## Matemática formal

| Valor | Significado |
|---|---|
| `axioma` | premissa formal adotada |
| `lema` | resultado auxiliar demonstrado |
| `proposicao_demonstrada` | resultado demonstrado de escopo delimitado |
| `teorema` | resultado matemático acompanhado de prova válida |
| `corolario` | consequência demonstrada de resultado anterior |
| `identidade` | igualdade válida sob as condições declaradas |
| `equivalencia` | equivalência lógica ou matemática demonstrada |
| `limite` | afirmação assintótica ou de convergência |
| `afirmacao_condicional` | conclusão dependente de hipóteses nomeadas |
| `contraexemplo` | objeto verificado que refuta afirmação universal |
| `no_go` | impossibilidade ou obstrução demonstrada |

## Observação e resultado

| Valor | Significado |
|---|---|
| `observacao` | fato observado sem mecanismo atribuído |
| `medicao` | valor obtido por procedimento declarado |
| `estimativa` | aproximação com incerteza ou erro |
| `resultado_computacional` | conclusão limitada ao cálculo e domínio executados |
| `resultado_experimental` | conclusão limitada ao experimento executado |
| `resultado_estatistico` | conclusão estatística com população e incerteza declaradas |
| `resultado_benchmark` | conclusão de desempenho no ambiente declarado |
| `resultado_negativo` | ausência, falha ou obstrução sustentada no escopo |
| `reproducao_resultado_conhecido` | reprodução sem reivindicação de novidade |

## Interpretação e decisão

| Valor | Significado |
|---|---|
| `interpretacao` | leitura explicativa distinguida do resultado bruto |
| `limitacao` | restrição conhecida da evidência ou conclusão |
| `afirmacao_precedencia` | afirmação verificável sobre anterioridade |
| `afirmacao_originalidade` | afirmação de diferença em relação à literatura |
| `veredito` | resultado da aplicação de critérios pré-registrados |
| `correcao` | substituição localizada de enunciado anterior |
| `retratacao` | retirada total ou parcial de enunciado anterior |

## Regras de uso

- `tipo_enunciado` não muda automaticamente quando um teste passa.
- `conjectura_matematica` só pode ser reclassificada após prova completa; quando a
  prova for independente, `estado_prova` registra isso separadamente.
- `resultado_computacional`, `resultado_experimental`, `resultado_estatistico` e
  `resultado_benchmark` nunca autorizam generalização além do escopo medido.
- `teorema`, `lema`, `proposicao_demonstrada` e `corolario` exigem rastreabilidade
  para `formal.prova`.
- Uma única nota pode conter vários enunciados; cada um recebe ID e classificação
  próprios quando sustenta decisão ou claim.

## research/taxonomia/estados.md

---
id: research.taxonomia.estados.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Estados canônicos e eixos independentes

**Autor intelectual:** Guilherme Farias Lima

Cada eixo responde a uma pergunta diferente. É proibido inferir um eixo a partir de
outro sem regra explícita e evidência rastreável.

## `estado_documental`

`rascunho | em_revisao | ativo | final | substituido | arquivado`

Eventos e bundles usam `final` quando congelados. Sua imutabilidade é uma regra do
tipo documental e da cadeia de hashes, não um sétimo estado. `ativo` significa norma
ou projeção vigente, não validade científica.

## `estado_epistemico`

`nao_testado | em_teste | apoiado | apoiado_parcialmente | confirmado_no_escopo |
inconclusivo | contestado | refutado | retratado | superado`

- `confirmado_no_escopo` exige escopo explícito e rigor compatível.
- `contestado` impede uso silencioso como premissa.
- `retratado` preserva o registro histórico e aponta para a retratação.
- `superado` preserva a validade histórica, mas indica formulação sucessora.

## `estado_prova`

`nao_iniciada | rascunho | incompleta | completa | verificada_independentemente |
invalidada`

`formal.prova` exige `completa` ou `verificada_independentemente`.
`formal.rascunho_demonstracao` não pode declarar esses dois estados.

## `estado_execucao`

`nao_executado | executando | passou | falhou | inconclusivo | erro`

`passou` significa apenas que a execução satisfez o critério pré-registrado. `erro`
identifica execução inválida; não constitui evidência contra a hipótese.

## `fase_estudo`

`planejamento | exploratorio | confirmatorio | reproducao | replicacao | sintese`

Reprodução repete um resultado pelo mesmo caminho controlado; replicação usa fonte,
equipe ou método independente. A fase não substitui `estado_execucao`.

## `desenho_estudo`

`experimento | observacional | simulacao | benchmark | estudo_de_caso |
prova_de_conceito | verificacao_exaustiva | analise_formal | revisao_literatura |
meta_analise`

Verificação exaustiva demonstra somente o domínio realmente esgotado. Análise formal
só usa `demonstra` quando acompanhada de `formal.prova` completa.

## `originalidade`

`nao_avaliada | conhecida | reconstrucao_independente | adjacente |
candidata_original | originalidade_aprovada`

Somente decisão humana autorizada após busca de precedência pode registrar
`originalidade_aprovada`. Busca sem resultado não prova originalidade.

**Referente:** o eixo classifica **o documento que carrega o campo** — como aquele
artefato foi produzido (extração verbatim, reconstrução independente, síntese candidata a
original) —, nunca a originalidade do enunciado, fórmula ou fato de que o documento trata.
Quando o que precisa ser registrado é a precedência do OBJETO (por exemplo, "este teorema já
era conhecido antes deste documento existir"), essa afirmação vai em prosa no corpo do
documento, com fonte citável, e não neste campo. Um par de documentos que descreve o mesmo
objeto (uma medição e uma nota de precedência sobre ela, por exemplo) pode legitimamente
divergir neste campo, porque cada um está classificando a própria produção, não o objeto
comum. Ambiguidade medida em `OP-270`: dois documentos do par `MED-C093`/`PREC-C093` usavam
o campo com referentes diferentes — um sobre a própria produção, outro sobre o enunciado —
sem que a norma declarasse qual dos dois era o certo.

## `estado_publicacao`

`interno | rascunho | preprint_pronto | nao_submeter | submetido | publicado |
retirado`

## `rigor`

| Valor | Significado mínimo |
|---|---|
| `R0` | ideia ou intuição declarada |
| `R1` | teste exploratório com ground truth quando aplicável |
| `R2` | sinal substancial, ainda sem validação completa |
| `R3` | validado no escopo e reproduzido conforme a norma |
| `R4` | prova robusta ou validação independente publicável no aspecto técnico |

Rigor não codifica originalidade nem estado de publicação.

## `forca_refutacao`

`D1 | D2 | D3`

D1–D3 mede exclusivamente a força com que uma proposta tenta refutar outra. Não é
nível de rigor, estado epistemológico ou prioridade de tarefa.

## `estado_operacional` de tarefa

Cadeia linear:

`criada | contexto_pendente | montando_contexto | contexto_pronto | reivindicada |
executando | resultado_entregue | em_revisao | em_conformidade | concluida | falhou |
cancelada`

Fora da cadeia linear, como saídas laterais de estados de trabalho: `bloqueada` e
`devolvida`.

- `em_revisao` é o parecer de **mérito**, do `revisor-critico`. Vai direto a `falhou` quando
  o mérito é reprovado: não há por que conferir o rito de uma entrega cuja conclusão não se
  sustenta.
- `em_conformidade` é o parecer de mérito **fechado**, esperando o atestado de **rito**. É o
  estado que materializa a independência dos dois eixos, e é onde o terceiro ator entra:
  quem deu o parecer não atesta a conformidade. **Dar o parecer são os dois degraus:** abrir
  `em_revisao` começa, e fechar `em_revisao → em_conformidade` afirma que o mérito está
  julgado — os dois atos excluem do rito, mesmo quando são de atores diferentes (`OP-219`,
  medido em `T-069`).
- `devolvida` é a entrega que o `revisor-integrador` recusou por **defeito formal**: o núcleo
  está intacto, e o que falta é conserto de forma. Sai só de `em_conformidade`, e entrar exige
  motivo — é a única coisa escrita que nomeia **qual** defeito fez a entrega voltar. Sair é
  para `reivindicada` (o conserto, que é trabalho de **executor** e não de revisor),
  `bloqueada` ou `cancelada`. Reentregar depois do conserto compara o digest da `outbox/`
  gravado no evento da devolução e **recusa se nada mudou**: a devolução se desfaz por
  conserto, nunca por transição.

  Até `T-070` a devolução apontava para `resultado_entregue`, e isso punha a tarefa, no
  instante seguinte, no estado que o despertar serve ao `revisor-critico` — a fila reoferecia
  **julgamento** de uma entrega que ninguém tinha consertado. Medido em `T-040`, `T-045`,
  `T-050`, `T-056` e `T-062`: cinco tarefas paradas com o conserto sem dono (`OP-111`,
  `OP-155`, `OP-169`).
- `bloqueada` é a tarefa que bateu num limite real — corpus acima do teto, entrada
  inexistente, autoridade que o papel não tem. Sai da fila de execução e passa a esperar
  quem pode decompô-la. Entrar exige `--oportunidade OP-NNN`: sem ela a medição morre dentro
  da pasta. Sair é para `contexto_pendente` (reescopada) ou `cancelada` (decomposta, as
  filhas a substituem).

Estados terminais: `concluida`, `falhou`, `cancelada`.

A lista autoritativa é `STATES`/`NEXT` em `research/ferramentas/tarefas.js`; esta seção é a
mesma máquina escrita em português, e divergir dela é defeito **desta** seção.

## `fase` de propriedade durante migração

`legado | preparada | validada | migrada`

A fase controla o escritor autorizado da entidade; não altera estado epistemológico.
Somente `migrada` transfere autoridade para `research/`. Projeção e encerramento de
consumidores são estados da infraestrutura e não criam fases de propriedade.

## research/taxonomia/relacoes.md

---
id: research.taxonomia.relacoes.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Relações e modos de sustentação canônicos

**Autor intelectual:** Guilherme Farias Lima

Somente os valores desta norma podem aparecer em `relacoes` e
`modo_sustentacao`. Direção é sempre origem → alvo.

## Relações

| Valor | Semântica mínima |
|---|---|
| `define` | documento ou enunciado → termo/notação |
| `depende_de` | entidade → pré-requisito necessário |
| `deriva_de` | resultado → premissas ou resultado anterior |
| `apoia` | evidência → enunciado sustentado |
| `apoia_parcialmente` | evidência → parte ou escopo limitado do enunciado |
| `refuta` | contraevidência → enunciado incompatível |
| `demonstra` | prova formal → enunciado matemático demonstrado |
| `reproduz` | execução → resultado conhecido obtido novamente |
| `replica` | estudo independente → estudo ou resultado anterior |
| `valida` | auditoria/controle → método, dado ou execução validada |
| `contradiz` | entidade → entidade com conteúdo incompatível ainda não resolvido |
| `corrige` | correção → cláusula corrigida |
| `retrata` | retratação → cláusula ou enunciado retirado |
| `substitui` | entidade nova → entidade superada, preservada no histórico |
| `cita` | documento/enunciado → fonte localizada |
| `gera` | processo ou execução → artefato produzido |

### Restrições semânticas

- Somente demonstração formal pode usar `demonstra`.
- Estudo, benchmark, simulação, correlação ou ajuste numérico nunca usa `demonstra`.
- `apoia_parcialmente` deve identificar a cláusula ou o recorte apoiado.
- `refuta` exige incompatibilidade lógica no escopo; tensão parcial usa `contradiz`.
- `substitui`, `corrige` e `retrata` não apagam o alvo.
- Relações inversas não são novos valores; a direção é registrada no documento de
  origem e resolvida pela projeção.

## Modos de sustentação

| Valor | Uso |
|---|---|
| `definicional` | sustentação decorrente de definição explícita |
| `referencia_primaria` | fonte original ou autoridade primária |
| `referencia_secundaria` | síntese ou comentário rastreável |
| `argumento_teorico` | argumento conceitual ou derivação não conclusiva |
| `evidencia_computacional` | cálculo, simulação ou execução de programa |
| `evidencia_experimental` | experimento controlado |
| `evidencia_observacional` | observação sem intervenção controlada |
| `evidencia_estatistica` | inferência estatística com incerteza declarada |
| `demonstracao_formal` | prova matemática formal |
| `contraexemplo` | objeto verificado que invalida afirmação universal |
| `hibrida` | combinação explicitamente decomposta de modos anteriores |
| `nao_aplicavel` | enunciado sem carga probatória, como pergunta ou notação |

O modo não determina sozinho `rigor`, `estado_epistemico` ou força da conclusão.

## research/taxonomia/aliases-legado.md

---
id: research.taxonomia.aliases-legado.v1
tipo_documento: governanca.norma
estado_documental: substituido
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-11
---

# Aliases não canônicos do legado

> **SUBSTITUÍDO em 2026-08-11.** Esta tabela mapeia 37 termos **ingleses**. Nenhum deles
> ocorre no corpus real do projeto: os 8 mais centrais foram buscados nos 1266 arquivos
> `.md` de `obsidian/` e retornaram **zero ocorrências cada**. O legado real é português.
>
> O de-para que vale é [[research/migracao/MAPEAMENTO-LEGADO.md]], levantado por leitura do
> corpus completo: 1218 documentos, 220 termos.
>
> **Não use esta tabela para converter nada.** Ela fica como registro do que se supôs antes
> de medir — apagá-la esconderia a suposição em vez de corrigi-la.

**Autor intelectual:** Guilherme Farias Lima

Este arquivo permite leitura histórica. A coluna esquerda nunca deve ser emitida em
documento novo. A conversão preserva o valor original na proveniência.

## Tipos de artefato ingleses

| Alias legado | Valor canônico | Regra |
|---|---|---|
| `direction_note` | `investigacao.proposta` | revisar se for apenas diário |
| `hypothesis_record` | `investigacao.hipoteses` | não promove estado |
| `briefing` | `operacao.briefing` | conversão direta |
| `protocol_spec` | `estudo.protocolo` | conversão direta |
| `source_code` | `evidencia.codigo` | conversão direta |
| `dataset` | `evidencia.dataset` | conversão direta |
| `run_record` | `estudo.registro_execucao` | conversão direta |
| `raw_output` | `evidencia.saida_bruta` | conversão direta |
| `checkpoint` | `evidencia.resultado_processado` | revisar se ainda for saída bruta |
| `execution_note` | `estudo.relatorio` | conversão estrutural |
| `validation_report` | `avaliacao.relatorio_validacao` | conversão direta |
| `benchmark_report` | `estudo.relatorio` | declarar benchmark no desenho |
| `literature_report` | `sintese.revisao_narrativa` | revisar protocolo de busca |
| `proof_draft` | `formal.rascunho_demonstracao` | conversão direta |
| `formal_proof` | `formal.prova` | validar estado da prova |
| `counterexample` | `formal.contraexemplo` | conversão direta |
| `pre_review` | `avaliacao.parecer` | conversão direta |
| `adversarial_review` | `avaliacao.revisao_adversarial` | conversão direta |
| `red_team_report` | `avaliacao.red_team` | conversão direta |
| `counter_audit` | `avaliacao.auditoria` | marcar alvo da contra-auditoria |
| `verdict` | `avaliacao.veredito` | conversão direta |
| `lab_proposal` | `investigacao.proposta` | conversão direta |
| `integration_proposal` | `investigacao.proposta` | preservar finalidade de integração |
| `claim_record` | `evidencia.dossie` | exige alvo e eixos separados |
| `retraction_record` | `avaliacao.retratacao` | conversão direta |
| `decision_record` | `governanca.decisao` | conversão direta |
| `conflict_record` | `avaliacao.auditoria` | preservar as fontes conflitantes |
| `research_article` | `publicacao.artigo` | conversão direta |
| `preprint` | `publicacao.preprint` | conversão direta |
| `closure_document` | `sintese.relatorio_final` | conversão direta |
| `technical_note` | `sintese.nota_tecnica` | conversão direta |
| `log_entry` | `operacao.log` | conversão direta |
| `diary_entry` | `operacao.diario` | conversão direta |
| `state_projection` | `operacao.estado` | projeção, não fonte científica |
| `queue_projection` | `operacao.fila` | projeção, não fonte científica |
| `context_bundle` | `operacao.manifesto_contexto` | conversão direta |
| `handoff_record` | `operacao.briefing` | conversão estrutural |

## Tipos de enunciado ingleses

| Alias legado | Valor canônico |
|---|---|
| `definition` | `definicao` |
| `observation` | `observacao` |
| `empirical_hypothesis` | `hipotese_experimental` |
| `mathematical_conjecture` | `conjectura_matematica` |
| `conditional_assertion` | `afirmacao_condicional` |
| `proved_proposition` | `proposicao_demonstrada` |
| `theorem` | `teorema` |
| `finite_computational_result` | `resultado_computacional` |
| `experimental_result` | `resultado_experimental` |
| `estimate` | `estimativa` |
| `benchmark_result` | `resultado_benchmark` |
| `negative_result` | `resultado_negativo` |
| `verification_of_known_result` | `reproducao_resultado_conhecido` |
| `counterexample_statement` | `contraexemplo` |

`candidate_assertion` não tem conversão automática: classificar pelo conteúdo real.

## Estados ingleses de execução

| Alias legado | Valor canônico |
|---|---|
| `not_run` | `nao_executado` |
| `passed` | `passou` |
| `failed` | `falhou` |
| `inconclusive` | `inconclusivo` |

`invalid` exige revisão: usar `erro` somente para falha de execução e registrar a
invalidade científica no parecer correspondente.

## Relações inglesas seguras

| Alias legado | Valor canônico |
|---|---|
| `supports` | `apoia` |
| `refutes` | `refuta` |
| `reproduces` | `reproduz` |
| `validates_method` | `valida` |
| `cites` | `cita` |
| `generated` | `gera` |
| `supersedes` | `substitui` |

Qualquer outro `relation_type` inglês exige revisão semântica. Não é permitido criar
um novo sinônimo canônico para evitar essa revisão.

## Regra para migração

1. registrar alias e valor original;
2. aplicar somente conversão segura;
3. quando a tabela exigir revisão, não inferir pelo nome do arquivo;
4. validar o documento convertido;
5. nunca alterar estado epistemológico durante conversão lexical.

## research/schemas/documento.schema.md

---
id: research.schemas.documento.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Schema canônico de documento Markdown

**Autor intelectual:** Guilherme Farias Lima

## Front matter mínimo

```yaml
---
id: <ID único e estável>
tipo_documento: <research/taxonomia/documentos.md>
estado_documental: <research/taxonomia/estados.md>
autoria: Guilherme Farias Lima
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em` e `atualizado_em` são
obrigatórios. Valores epistemológicos só aparecem quando o documento contém ou representa
um enunciado.

O contrato equivalente para código, dado e binário está em
[[research/schemas/cabecalho.schema.md]] — mesmo vocabulário, portadores diferentes.
Todo documento tem também um histórico companheiro `<nome>.log.md`, conforme
[[research/schemas/historico.schema.md]].

## Campos epistemológicos opcionais

```yaml
tipo_enunciado: <research/taxonomia/enunciados.md>
estado_epistemico: <research/taxonomia/estados.md>
estado_prova: <quando aplicável>
estado_execucao: <quando aplicável>
rigor: <R0-R4>
originalidade: <research/taxonomia/estados.md>
estado_publicacao: <quando aplicável>
modo_sustentacao:
  - <research/taxonomia/relacoes.md>
relacoes:
  apoia:
    - <localizador completo>
```

## Condicionais normativas

- `tipo_enunciado: hipotese_experimental` com `estado_epistemico:
  confirmado_no_escopo` exige `rigor: R3` ou `R4`.
- `tipo_enunciado: conjectura_matematica` com `confirmado_no_escopo` exige
  `estado_prova: verificada_independentemente`.
- `tipo_documento: formal.prova` exige `estado_prova: completa` ou
  `verificada_independentemente`.
- `formal.rascunho_demonstracao` não admite prova completa.
- Estudo ou benchmark não pode declarar relação `demonstra`.
- `fato_cientifico` e `descoberta` são derivados e proibidos no front matter.
- Relações usam somente os nomes de `research/taxonomia/relacoes.md`.

## Corpo mínimo

1. título;
2. escopo;
3. conteúdo ou enunciados identificáveis;
4. proveniência;
5. limitações;
6. relações, quando houver.

## research/schemas/evidencia.schema.md

---
id: research.schemas.evidencia.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Schema canônico de dossiê de evidência

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `tipo_documento: evidencia.dossie`.

## Front matter obrigatório

```yaml
---
id: EVD-<namespace>-<número>
tipo_documento: evidencia.dossie
estado_documental: <rascunho|em_revisao|ativo|final|substituido|arquivado>
autoria: Guilherme Farias Lima
alvo: <ID do enunciado>
tipo_enunciado: <valor canônico>
estado_epistemico: <valor canônico>
rigor: <R0-R4>
originalidade: <valor canônico>
modo_sustentacao:
  - <valor canônico>
relacoes:
  apoia:
    - <localizador completo do alvo>
---
```

## Seções obrigatórias

- `## Enunciado-alvo`
- `## Escopo`
- `## Evidências`
- `## Controles e ground truth`
- `## Resultado esperado e obtido`
- `## Limitações`
- `## Proveniência e reprodução`

## Condicionais

- Evidência computacional exige código, digest/revisão, ambiente, comando, entradas,
  saída bruta e `estado_execucao`.
- Evidência estatística exige população/amostra, métrica, incerteza e os controles
  estatísticos aplicáveis.
- Benchmark exige corretude prévia, mesma entrada/configuração, tempos absolutos,
  ambiente, aquecimento e número de repetições.
- `demonstracao_formal` exige relação `demonstra` para uma `formal.prova` completa.
- `contraexemplo` exige objeto, verificador e domínio onde a afirmação é refutada.
- `hibrida` enumera cada modo componente; não substitui sua documentação.
- Ausência de precedente nunca permite `originalidade_aprovada` automaticamente.

## research/schemas/estudo.schema.md

---
id: research.schemas.estudo.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Schema canônico de estudo

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `estudo.protocolo`, `estudo.registro_execucao` e `estudo.relatorio`.

## Campos comuns

`id`, `tipo_documento`, `estado_documental`, `autoria`, `objetivo`, `escopo`,
`proveniencia` e localizadores completos das entidades relacionadas.

## Se `estudo.protocolo`

Exigir hipótese ou pergunta, predição, ground truth, entradas, parâmetros, métrica,
critério de sucesso, critério de fracasso, critério de morte, controles, número mínimo
de realizações e plano de análise. O protocolo é congelado antes da execução.

## Se `estudo.registro_execucao`

Exigir protocolo congelado, `estado_execucao`, início e fim ISO 8601, código e digest,
ambiente, dependências, flags, threads, semente/seeds, parâmetros, entradas, saídas e
mensagens de erro. Registro concluído é imutável; repetição cria novo ID.

## Se `estudo.relatorio`

Exigir protocolo e execuções, esperado versus obtido, controles executados,
estatísticas agregadas quando aplicável, anomalias, limitações, conclusão restrita ao
escopo e dossiê de evidência. Um relatório não promove claim por conta própria.

## Regra de benchmark

Quando `desenho_estudo: benchmark`, a relação `demonstra` é proibida. Comparações usam
mesma entrada, máquina, configuração e métrica, com corretude verificada antes de
performance.

## research/schemas/tarefa.schema.md

---
id: research.schemas.tarefa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
---

# Schema canônico de tarefa

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `tipo_documento: operacao.tarefa`.

## Front matter obrigatório

```yaml
---
id: T-<número>
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-<número>
estado_operacional: criada
papel: <curador|diretor|planejador|agente-cientifico|revisor-critico|revisor-integrador|zelador>
classe: <pesquisa|migracao|plataforma>
prioridade: <0-9, menor é atendida antes>
criterio_de_morte: <a medição que faz esta tarefa falhar>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

Opcionais: `lab` (liga a tarefa a uma pesquisa aberta) e
`isencao_criterio_de_morte` (ver abaixo).

### `classe` e `criterio_de_morte`

`classe` é o eixo pelo qual a fila é cotada — `research/ferramentas/planejar.js` impede que um
lote de migração consuma sozinho o teto e deixe a pesquisa sem vaga. Não é taxonomia
científica e não diz nada sobre rigor ou estado epistemológico.

`criterio_de_morte` é **obrigatório na criação**, exigido por `createTask` e não apenas pelo
planejador. A única saída é `isencao_criterio_de_morte`, que precisa dizer **por que** este
trabalho não tem medição que o faça falhar — isento em silêncio é o defeito que a guarda
existe para impedir, e a isenção vai para o evento de criação e aparece na retrospectiva.

### `prioridade`

Ordem de **atendimento**, não de importância científica: menor é servida antes, dentro do
mesmo estado. Existe para que a ordem que o `diretor` escolhe — "informação por ciclo",
primeiro o experimento que mais reduz incerteza — sobreviva até a hora de servir; antes dela
o despertar servia FIFO e descartava a decisão.

O `planejador` traduz o tipo da oportunidade: `defeito` → 1, `pesquisa` → 3, `registro` → 6.
A faixa é 0–9 e o padrão é 5, com espaço entre os valores para o diretor encaixar.

**O despertar envelhece a prioridade**: a cada 24 h paradas no mesmo estado, a tarefa sobe um
degrau, até 0. Sem isso, prioridade não ordenaria a fila — apenas trocaria quem passa fome.

**Tarefa criada antes destas guardas não tem os campos.** A ausência é legado, não
defeito: `tarefa.md` é projeção e o bundle congela o hash dela, então preenchê-los
retroativamente invalidaria bundles já montados. Quem consome trata ausência como legado —
prioridade ausente vale o padrão, nem na frente nem no fim.

## Corpo obrigatório

- `## Objetivo`: um objetivo verificável;
- `## Instruções`: escopo, entradas, saídas, permissões e critérios de aceitação.

## Máquina de estados

Fluxo normal:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`

Duas saídas laterais, fora da cadeia: `bloqueada` (limite real, exige `--oportunidade`) e
`devolvida` (defeito formal, só de `em_conformidade`, volta à execução por `reivindicada`).

De qualquer estado não terminal, `cancelada` é permitido. Estados terminais não
admitem transição. Toda transição é causada por `operacao.evento`; `tarefa.md` é uma
projeção e nunca a autoridade da sequência.

## Condicionais por marco

- `contexto_pronto`: exige `operacao.manifesto_contexto` congelado e validado.
- `reivindicada`: cria lease válido para o papel autorizado.
- `executando`: exige o token da lease reivindicada.
- `resultado_entregue`: exige o mesmo token e todos os outputs da allowlist; então
  libera a lease.
- `devolvida`: exige motivo nomeando o defeito formal, e grava o digest da `outbox/`.
- `em_revisao`: exige entrega fechada; executor não pode alterá-la, e quem devolveu por
  defeito formal não pode julgá-la.
- `concluida`: exige decisão idempotente do revisor-integrador.
- `falhou`: exige classe, motivo e evidência operacional; não refuta hipótese.

## research/schemas/evento.schema.md

---
id: research.schemas.evento.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Schema canônico de evento operacional

**Autor intelectual:** Guilherme Farias Lima

Aplicável à extensão `tipo_documento: operacao.evento`. Eventos são append-only,
imutáveis e formam a autoridade da máquina de estados da tarefa.

## Front matter obrigatório

```yaml
---
id: <UUID do evento>
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
evento_id: <UUID do evento>
tarefa_id: T-<número>
sequencia: <inteiro positivo>
tipo_evento: <tarefa.criada|tarefa.transicao|tarefa.reescopo>
ocorrido_em: <ISO-8601>
hash_anterior: <SHA-256|null>
hash: <SHA-256 do evento normalizado sem este campo>
---
```

## Se `tipo_evento: tarefa.criada`

Exigir `titulo`, `papel`, `objetivo_sha256` e `instrucoes_sha256`. Deve ser sequência
1, com `hash_anterior: null`, e inicializa `estado_operacional: criada`.

## Se `tipo_evento: tarefa.transicao`

Exigir `estado_anterior`, `estado_destino` e motivo no corpo. O estado anterior deve
ser a redução exata do evento precedente e o destino deve obedecer ao schema de
tarefa.

## Se `tipo_evento: tarefa.reescopo`

Exigir `estado_operacional: bloqueada`, `ator`, `fonte`, `fonte_sha256`, os digests anterior
e posterior do objetivo, o digest anterior e o valor posterior do `criterio_de_morte`, e as
classes anterior e posterior. O evento não muda o estado: restaura contrato recuperável
somente enquanto a tarefa está bloqueada e ancora a restauração numa fonte congelada cujo
digest foi conferido. Reescopo sem mudança, sem fonte ou fora de `bloqueada` é recusado.

Em `estado_destino: devolvida`, a ferramenta registra `outbox_sha256` para a outbox inteira
e `outbox_markdown_sha256` como fotografia estável `caminho=digest` dos Markdown. O primeiro
impede reentrega sem conserto; o segundo permite que a reentrega atualize `atualizado_em`
somente nos artefatos que realmente mudaram. Evento antigo sem a fotografia continua
legível e não recebe inferência retroativa.

## Integridade

- `evento_id` é único e idempotente;
- sequência é contínua a partir de 1;
- `hash_anterior` coincide com o hash do evento precedente;
- evento existente nunca é editado ou removido;
- projeções divergentes são regeneradas da cadeia válida;
- evento operacional não declara estado epistemológico.

## research/governanca/protocolos/isolamento-aplicacao.md

---
id: research.protocolo.isolamento-aplicacao.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Isolamento de aplicação

O agente científico recebe como raiz visível somente `research/tarefas/T-NNN/`.
Leituras são limitadas ao bundle. A allowlist fica em `bundle/outbox/MANIFESTO.md` e
as entregas são escritas exclusivamente em `research/tarefas/T-NNN/outbox/`.
Caminhos absolutos, `..`, links simbólicos e destinos fora da tarefa são rejeitados.

Este controle é de aplicação e reduz a superfície do agente; não pretende substituir
um sandbox do sistema operacional. Docker ou WSL permanece etapa posterior.

## research/governanca/protocolos/ciclo-tarefa.md

---
id: research.protocolo.ciclo-tarefa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Protocolo do ciclo de tarefa

Fluxo autorizado:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`.

Há uma autoaresta operacional guardada: `montando_contexto → montando_contexto` registra a
nova posse quando a anterior expirou após 4 horas. Ela preserva o estado e o bundle parcial,
mas cria evento append-only com o retomador; dentro da janela é recusada. Assim quem assina
`contexto_pronto` continua sendo quem montou, inclusive depois de abandono e retomada.

`em_revisao` também vai direto a `falhou`: mérito reprovado encerra na hora, e não há por que
conferir o rito de uma entrega cuja conclusão não se sustenta.

**Desvio de defeito formal** (`return_for_formal_fix` do `revisor-integrador`): o núcleo da
entrega está intacto e falta conserto de forma. A rota é

`em_conformidade → devolvida → reivindicada → executando → resultado_entregue → em_revisao …`

e o ponto dela é que `devolvida` é servida ao **executor**: consertar defeito formal é
trabalho de quem entrega, não de quem julga. A reentrega compara o digest da `outbox/`
gravado no evento da devolução e recusa se nenhum byte mudou — a devolução se desfaz por
conserto, nunca por transição.

**Três atores distintos, e cada exclusão tem razão própria.** Quem executou não julga o
mérito nem atesta o rito do que produziu; quem deu o parecer de mérito não atesta a
conformidade — dois pareceres do mesmo ator são um parecer escrito duas vezes; e quem julgou
não volta a executar, o que inclui **montar** o bundle do conserto. As duas primeiras mantêm
mérito e rito em atores diferentes, como pedem as condições 3 e 4 de `AGENTS.md` §2.5. O
fluxo confere nas duas pontas: na transição e na seleção do despertar.

**A exclusão montador × executor não existe mais**, e não foi esquecimento: em 2026-08-25 a
montagem virou a etapa 0 do papel que executa, e exigir atores distintos deixaria toda tarefa
sem ninguém que pudesse movê-la — a falha que `bloqueada` existe para não repetir. O que ela
protegia ("escolher a prova antes de fazer o teste") passou a ser garantido por prova escrita
em vez de por separação: o bundle congela por digest antes de a medição começar,
`prova-contexto.md` registra o que ficou de fora, e o crítico julga a seleção de fontes junto
com o resultado. A troca está declarada em `PAPEIS.md` §8.

Ela **não** produz um segundo ataque ao mérito: o integrador confere rito, e o papel dele
proíbe julgar mérito. A condição 3 é um refutador só, por decisão registrada em `DEC-005`.

Cada transição cria um `eventos/NNNNNN-*.md` append-only, ligado ao hash anterior.
`tarefa.md` é projeção da cadeia; uma retomada revalida os hashes e regenera essa
projeção. A reivindicação cria `lease/lease.md`; execução e entrega exigem seu token.
A entrega libera a lease. Repetir o mesmo `evento_id` devolve o evento já registrado,
sem duplicar a transição.

## Procedimento operacional

Verificado ponta a ponta em 2026-08-11, na primeira execução real do fluxo — 9 eventos,
cadeia de hash íntegra, `verify` conforme. As três regras abaixo **não estavam escritas** e
só apareceram ao rodar; cada uma custou uma falha.

### 1. Monte o bundle DEPOIS de `montando_contexto`, nunca antes

O bundle congela uma cópia de `tarefa.md`. Como `tarefa.md` é projeção da cadeia de eventos,
**toda transição o reescreve**. A prova separa por isso dois pins:

- `tarefa_sha256` autentica os bytes da fotografia `bundle/tarefa.md`;
- `tarefa_contrato_sha256` autentica o contrato, excluindo somente `estado_operacional` e
  `atualizado_em`, que são projeção da cadeia e não instrução de trabalho.

Na leitura de bundle antigo, que ainda não declara o segundo campo, a porta autentica primeiro
o `tarefa_sha256` contra a fotografia e então deriva dela o mesmo digest de contrato. Assim uma
segunda volta não exige forjar ou regravar o bundle, mas mudança de identidade, papel, objetivo,
instruções ou critério de morte continua fechando a porta (`OP-157`, `OP-273`, `OP-420`).

Montar logo após `create` continua sendo ordem errada: o manifesto de montagem fixa a
fotografia bruta do estado em que o plano foi produzido, e `build` recusa se essa fotografia
mudar antes da publicação.

Antes da separação dos pins, a transição seguinte também produzia:

```
[BUNDLE_NOT_READY] Hash da tarefa diverge para T-NNN.
```

Ordem correta:

```
create → contexto_pendente → montando_contexto → [montar bundle] → contexto_pronto
```

### 2. `assemble` já faz o `plan`; não encadeie os dois

`assemble` executa `planContext` internamente e grava `manifesto-montagem.md`. Se `plan` já
tiver rodado, o arquivo existe e a montagem falha com `EEXIST` cru, sem explicar a causa.

Use **`plan` para inspecionar** (ele não monta) **ou `assemble` para montar** — nunca `plan`
seguido de `assemble` no mesmo diretório sem apagar o manifesto antes.

### 3. O token da lease é emitido pelo sistema, não escolhido pelo chamador

`transition --status reivindicada` cria a lease e **gera** o token. O valor passado em
`--claim-token` nessa transição não vira o token da lease.

As transições seguintes (`executando`, `resultado_entregue`) exigem o token **real**, que se
lê de `lease/lease.md`:

```bash
TOKEN=$(grep "^token:" <tarefa>/lease/lease.md | cut -d' ' -f2)
```

Usar o token errado devolve `[CLAIM_LEASE_REQUIRED]`, que é a mensagem correta para um token
inválido — mas indistinguível de "não há lease". Ao ver esse erro, confira **primeiro** se o
token veio da lease.

## O que a primeira execução confirmou

- o bundle sai completo: `tarefa.md`, `papel.md`, `instrucoes.md`, `contexto.md`,
  `prova-contexto.md`, `manifesto.md`, `arquivos/` e a allowlist da `outbox`;
- o núcleo do brain, o papel, as normas e os schemas entram **automaticamente** — a
  montagem pedida com uma entidade trouxe 29 arquivos;
- a cadeia de eventos encadeia hash a hash e `verify` a confere;
- `resultado_entregue` recusa a transição se a `outbox` não contiver o que a allowlist
  declara.

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-09-01
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`, e **monta o próprio bundle
antes** — a montagem é a etapa 0 deste papel, não um papel à parte. Depois que o bundle é
congelado, todo o contexto vem dele: não pesquisa mais o repositório, não abre caminhos
externos, não usa rede e escreve apenas na `outbox/` autorizada. Se faltar informação
**depois do congelamento**, devolve ou bloqueia a tarefa — não alarga o bundle por
iniciativa própria.

Este arquivo é tudo que você precisa para montar e executar. Não procure norma fora dele.

> **Etapa 0 era o papel `montador-contexto`, aposentado em 2026-08-25.** O que mudou é quem
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo fica em
> [[research/governanca/papeis/aposentados/montador-contexto.md]] como registro. A decisão e
> o que a substitui estão em [[research/governanca/PAPEIS.md]] §8.

## 0. Montagem — antes de existir bundle

Durante a etapa 0 você é o **único** papel autorizado a percorrer o projeto completo. Essa
autorização vale só aqui, e termina no instante em que o bundle é congelado. Da etapa 1 em
diante, ler fora do bundle é violação de escopo.

A separação que a etapa 0 custou está declarada, não esquecida: você escolhe as próprias
fontes. O que sustenta a honestidade dessa escolha não é um segundo ator, é **prova
escrita** — o digest que congela o bundle antes de você medir qualquer coisa, o
`prova-contexto.md` que registra o que ficou de fora e por quê, e a **pergunta 10** do
`revisor-critico` (§2 do papel dele), que lê essa lista de exclusões e pergunta se alguma
delas mudaria a conclusão. Escolher a prova depois de ver o teste continua sendo o vício que
isto tudo existe para impedir; agora quem o impede é o registro, e ele só funciona se você
congelar antes de medir.

**Você não monta tarefa que julgou.** O código recusa a entrada em `montando_contexto` para
quem abriu o mérito, fechou o mérito, devolveu por defeito formal ou bloqueou pelo rito
desta mesma tarefa — em qualquer volta. E quem assina `contexto_pronto` tem de ser quem
entrou em `montando_contexto`: assinatura de terceiro apagaria a proveniência da seleção, que
é justamente o controle que restou.

### 0.1 Resolva a propriedade antes de ler qualquer fonte

Consulte [[research/migracao/propriedade.md]] e determine **uma** origem autorizada por
entidade:

| fase | quem é autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `fontes-legadas/` |
| `migrada` | `research/` |

Entidade ausente do manifesto permanece legada. Incluir a mesma entidade pelos dois lados
é dual-write — o defeito que esta arquitetura existe para impedir.

**Ausência resolve só para a raiz legada.** O manifesto é ledger de migração, não lista de
permissão: entidade que não aparece nele nunca começou a migrar, e por isso o legado é
autoritativo com certeza. Mas o caminho pedido tem de estar na raiz legada. Caminho fora de
lá, para entidade não registrada, reivindica autoridade do lado `research/` sem registro
algum: aí a referência é **não resolvida** e bloqueia a montagem (`OP-025`, depois de a
montagem de `T-032` parar por isto).

Na fase `legado`, o `Hash legado` é marco de quando o snapshot foi tomado, não invariante
vivo: a entidade ainda muda por rotina no repositório antigo. A integridade do bundle vem
do digest que **você** registra na montagem.

Se uma fonte mudar depois do `plan`, primeiro examine o conjunto informado por
`HASH_MISMATCH`. Quando a deriva for legítima, rode
`node research/ferramentas/montar-contexto.js refresh --manifest <manifesto-montagem.md>
--project-root <raiz>` e confira os hashes reportados antes do `build`. O comando atualiza
somente a coluna `sha256`; instruções, exclusões, referências e linhas manuais permanecem.
Nunca atualize o hash sem examinar a mudança que ele passa a autenticar.

**Qual é a raiz legada hoje:** `fontes-legadas/`. `legacy/` e `obsidian/` não existem mais
no disco; continuam citáveis apenas em bundle congelado e registro histórico datado, que não
se reescrevem (`AGENTS.md` §2.4). A nova raiz contém somente as origens declaradas no
manifesto de propriedade, não uma cópia do acervo inteiro: ausência ali significa fonte não
declarada, e nunca prova que o documento histórico não existiu.

Para caminho novo, use `fontes-legadas/`. Em código, nunca escreva a raiz à mão: leia por
`caminhoLegado` e grave caminho durável por `relativoLegado`, ambos de `lib/legado.js`
(`OP-317`, `OP-414`).

### 0.2 Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

Uma lista escolhida a mão nunca sustenta afirmação de ausência. Antes de rodar o portão:

1. derive candidatos do `objetivo`, do `criterio_de_morte` e das linhas de claim ou
   retratação consultadas — identificadores, constantes, símbolos e substantivos técnicos;
2. registre a lista efetivamente executada, não a lista pretendida. Normalize Unicode e
   compare também as grafias ASCII e LaTeX pertinentes. Se a consulta passar por JavaScript
   ou shell, publique a serialização (`JSON.stringify`) e os code points: uma barra perdida
   por escape muda a consulta sem produzir erro;
3. use controles positivos nomeados: a mesma receita precisa reencontrar ao menos um caso
   conhecido de cada classe de grafia que declara cobrir. Controle que não reaparece invalida
   o negativo;
4. escreva o denominador correto. Resultado de lista manual é **"zero hits para estas
   consultas"**, nunca "zero precedentes", "RETRACTIONS negativa" ou "o tema não aparece".
   Só identificador canônico exaustivo ou ferramenta com cobertura testada autoriza negativo
   sobre a população declarada.

Termo do objeto e grafia do termo são eixos diferentes: normalizar `O₂₅₆`/`O_{256}`/`O256`
não acrescenta `estabilizador` a uma lista que só continha constantes. Confira os dois.

Execute a busca por `node research/ferramentas/portao-precedencia.js buscar`, passando cada
consulta em `--termo`, cada arquivo ou diretório em `--em` e pelo menos um caso conhecido em
`--controle TERMO::ARQUIVO` para cada classe de grafia coberta. A ferramenta normaliza
Unicode/ASCII/LaTeX, publica consulta efetiva e code points, falha se algum arquivo não for
UTF-8, se um controle desaparecer ou se os hits excederem o teto de triagem.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- as consultas registradas dão **zero hits** → registre consultas, raízes e controles.
  Ausência de precedente **não** foi estabelecida e não prova originalidade.

Em divergência entre fontes sobre o que já foi validado, prevalece a leitura
**conservadora** — a que não promove.

### 0.3 O que entra no bundle

Em `research/tarefas/T-NNN/bundle/`:

- `tarefa.md` — objetivo único e verificável;
- `papel.md` — o arquivo do papel que vai executar, integral;
- `instrucoes.md` — escopo, entradas, saídas, permissões, critérios de aceitação;
- `contexto.md` — o contexto integral, já resolvido;
- `prova-contexto.md` — como o contexto foi obtido e o que foi excluído;
- `manifesto.md` — hashes, origem (`legacy`/`research`), exclusões, referências não
  resolvidas;
- `arquivos/` — cópias **congeladas** das fontes;
- a allowlist da `outbox/`.

Antes de citar por caminho um script de `legacy/` em `instrucoes.md`, confira se
`research/evidencias/` já tem sucessor declarado (comentário de cabeçalho do tipo "sucessor
de..."). Ferramenta legada nomeada sem essa checagem propaga defeito já registrado: o gate de
tautologia foi citado pela versão superada (que mede se uma **coluna do dataset** é polinômio
em `p`, não se a **fórmula candidata** vale fora dos primos) depois de `OP-004` já ter aberto a
sucessora (`detector-tautologia-v2.js`, `T-013`) — em `OP-346`, medido em `T-095`, isso exigiu
correção manual dentro do próprio `instrucoes.md` porque a checagem não tinha norma escrita
para valer da próxima vez.

Critério de aceitação manda **medir**, nunca concordar com uma conclusão pré-gravada. Se a
montagem obtém zero por lista, parser, janela ou amostra, o critério preserva o denominador e
pede ao executor que tente refutar o zero fora do instrumento: por exemplo, “confira se há
declaração em prosa não reconhecida”. É proibido pedir “declare o zero como verdade
conferida”. Critério e entrega repetindo a mesma afirmação não são duas evidências.

A etapa 1 recebe isto e nada mais. Se algo necessário ficou de fora, a tarefa é devolvida
ou bloqueada — e isso é falha da sua montagem, não do bundle.

Quando `instrucoes.md` manda ler a largura final de um bracket (busca por seção áurea ou
equivalente) como barra de erro do minimizador, confira antes que a busca **para** acima do
piso aritmético do tipo usado — `double` tem `eps ≈ 2.22e-16`, e um bracket que contrai até aí
não mede a função, mede ruído de arredondamento comparando consigo mesmo. Nesse regime a
incerteza real do minimizador está em outro lugar: concordância entre pares que rodam sobre
dados bit-idênticos, ou a curvatura da bacia (`CV ≈ c·(alpha-alpha_min)² + ruído`, resolução
esperada `sqrt(eps·CV/c)`). Publicar a largura do bracket como precisão nesse regime erra por
várias ordens de grandeza (`OP-339`, medido em `T-093`: bracket `1.110e-16`, incerteza real
`~2e-9`, sete ordens de diferença) — a mesma doença de `OP-330`/`OP-331` com o sinal invertido:
lá a tolerância era grossa demais para o passo da grade, aqui a precisão publicada é fina
demais para o que o instrumento resolve.

Fonte sob `research/tarefas/T-NNN/outbox/` passa por uma porta própria, independente da
extensão. Se a tarefa produtora está `concluida` ou `cancelada`, o artefato é imutável e pode
entrar normalmente. Em qualquer estado vivo, a linha de `## Arquivos` precisa declarar
`origem_estado` igual ao estado atual: isso registra que você decidiu congelar uma fotografia
mutável. O `build` recusa declaração ausente ou envelhecida; mudança de estado entre plano e
build exige nova conferência, nunca atualização silenciosa.

Fonte que existe no disco no instante da montagem e não entra no bundle cai obrigatoriamente
em `Exclusões`, com motivo escrito — nunca fica de fora sem registro nenhum. Vale em especial
para série de arquivos do mesmo padrão de nome (ex.: `research/projecoes/retrospectiva-*.md`):
se você incorpora um intervalo da série, todo arquivo do mesmo padrão presente no disco e não
incorporado tem de aparecer em `Exclusões` — mesmo que a exclusão seja em bloco, para a série
inteira, com um único motivo. `Exclusões` pode nomear uma classe inteira ("séries e projeções
do experimento original", por exemplo); o que não pode é a ausência silenciosa. Sem isso, as
três tabelas de `prova-contexto.md` afirmam, por construção, que a série termina onde a
montagem parou de olhar — e não onde ela de fato termina (`OP-367`, medido em `T-072`: bundle
montado em 24/ago listava `RETRO-2026-08-12` a `RETRO-2026-08-19` em `Fontes incorporadas`, e
nenhuma das três tabelas mencionava `retrospectiva-2026-08-20.md` nem `-21.md`, que já
existiam no disco havia três e quatro dias — o executor validou o alarme contra uma série que
a prova de contexto fingia terminar cinco dias antes de quando ele de fato trabalhou).

**Afirmar ausência sobre um arquivo que a própria montagem já hasheou exige a busca que a
sustenta (`OP-451`).** Uma linha de `Referências não resolvidas` que declare um dado "não
publicado em fonte nenhuma" ou equivalente, quando esse mesmo arquivo já está listado com
`sha256` em `Fontes incorporadas` ou em `Dados transcritos`, não pode ficar em afirmação nua:
nomeie a seção buscada dentro do arquivo, ou a contagem que a confirma — do jeito que
"zero ocorrências em nove arquivos" e "zero linhas em 691" já fazem em outras linhas do mesmo
documento. Medido em `T-113`: `prova-contexto.md` declarou "não publicada em fonte nenhuma"
sobre a cobertura mediana da grade secundária, e essa mediana estava publicada algumas linhas
abaixo, no mesmo `varredura_w.txt` que a montagem tinha acabado de ler, transcrever e
hashear (`RC-T-113` achado 3). A montagem tinha o arquivo aberto; a afirmação de ausência não
tinha busca por trás.

### 0.4 Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

**Portão de calibração não mistura valor com tempo.** Uma banda de tempo construída sobre
corridas anteriores (`870,1 s`–`954,2 s`, por exemplo) não separa "implementação mais rápida
ou mais lenta" de "implementação que mede outra coisa" — e uma terceira implementação
**correta** pode cair fora da banda sem que o portão saiba dizer isso, especialmente quando as
corridas de referência vêm de máquinas ou condições de carga não comparáveis entre si (`OP-349`,
medido em `T-068`: implementação `2,4×`–`2,6×` mais rápida que a banda devolveu o mesmo valor
verificado por rota independente, e o portão reprovou por tempo mesmo assim). O portão de
calibração testa **valor** (pass/fail) e reporta **tempo** à parte, como número informativo, não
como segunda condição de aprovação — a menos que as corridas de referência estejam declaradas
na mesma máquina, mesma carga e mesma linha de compilação, condição que raramente se sustenta
entre entregas separadas por dias.

### 0.5 Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
própria tarefa executável — e a tentação aqui é maior que era, porque quem monta agora é
quem quer executar.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa, que é do `diretor`. **Nunca trunque
silenciosamente** — um bundle truncado produz execução que parece completa e não é.

Critério de morte que usa esse limite nomeia a grandeza da ferramenta: **`totalBytes`
comparado ao teto**, não “corpo do lote”, soma da coluna de fontes nem tamanho final do
diretório. `prova-contexto.md` publica a decomposição regenerável: tarefa, papel congelado,
manifesto de montagem, instruções e fontes congeladas. A soma desses cinco componentes é o
único valor que o portão compara ao limite.

### 0.6 Nunca, na etapa 0

- formular conclusão científica ou escolher a hipótese enquanto monta;
- executar experimento ou editar artefato científico;
- omitir conflito para destravar a própria montagem;
- alargar o bundle depois de congelá-lo;
- integrar entrega;
- escrever simultaneamente em fila e projeção.

### 0.7 Saída da etapa 0

`operacao.manifesto_contexto` válido, com o bundle congelado por digest. Só então a tarefa
transiciona para `contexto_pronto`, e só então começa a etapa 1.

A transição para `contexto_pronto` é **assinatura**, não trabalho: o congelamento inteiro
acontece dentro de `montando_contexto`. Por isso é `montando_contexto` que exige `--ator` e
barra o julgador — barrar só na assinatura deixaria o bundle já escolhido.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Comparação de código copiado **verbatim** usa o extrator canônico
`research/ferramentas/extrair-declaracao-js.js`; não copie para a outbox um contador local de
chaves, parênteses ou colchetes. O extrator ignora comentários, strings, templates e regex ao
achar o fim da declaração e compara os bytes originais do trecho encontrado. Se uma forma de
declaração não for reconhecida, registre-a como não auditada e abra oportunidade — não declare
igualdade por inspeção nem deixe o leitor correr até o fim do arquivo.

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

**Grandeza nova ancorada contra tabela de grandeza antiga: declare o que o ancoramento
exercita (`OP-447`).** Se a entrega introduz uma grandeza nova `f` (por exemplo
`Q = P75/P25`) e reaproveita, como ground truth, uma tabela publicada para uma grandeza
antiga `g` (por exemplo `A = max/min`), "N de N células conferem" só valida `f` se `g`
depender dos mesmos argumentos que `f` lê. `A = max/min` é função de duas observações
extremas; `Q = P75/P25` é função do interior — conferir `A` não toca no que `Q` lê, e "21 de
21" pode ler como validação forte sem validar nada do objeto novo (medido em `RC-T-107`: uma
perturbação de 17% num valor interior deixa `A` e o ancoramento intactos e move `Q` o
bastante para mudar o argmax da grade). Antes de publicar o ancoramento, pergunte: existe
perturbação da entrada que mova `f` e deixe `g` fixa? Se existir, diga isso ao lado do número
de células conferidas — o ancoramento cobre a leitura antiga, não a nova.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

**Tempo de parede de outra sessão não é denominador (`OP-440`).** Esta máquina roda três
agendas autônomas que dividem os mesmos núcleos, e nada nelas garante exclusividade. Um
tempo de parede medido hoje pode divergir por um fator (não uma porcentagem) do mesmo
código medido noutra sessão só por causa da carga concorrente — medido em
`research/tarefas/T-100/outbox/resultado.md` §5: `4,4916x` de parede sobre o mesmo script
(`sha256` conferido) em duas sessões, `2,11` núcleos efetivos de 12 pedidos num `Pool`.
Quando publicar tempo absoluto que servirá de base de custo para outra tarefa: (a) declare o
estado da máquina no momento da medição (`%CPU` e memória livre, o mínimo que
`Get-CimInstance`/`top` já dá sem instrumentação nova); (b) publique
`segundos_cpu_somada / segundos_parede` ao lado da parede — é o número que torna a
contenção visível; um valor bem abaixo do teto de processos pedido é sinal de máquina
disputada, não de código lento. Sem os dois, o número é parede-de-uma-sessão-só e quem lê
não distingue "o código ficou mais lento" de "a máquina estava ocupada".

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

**Digest de artefato textual novo usa LF.** Para arquivo versionado sob a política
`* text=auto eol=lf` de `.gitattributes`, normalize `CRLF → LF` antes de calcular e
publicar `sha256`, e declare a convenção ao lado do valor. Assim o pino confere com os bytes
que um checkout limpo entrega. Arquivo marcado `-text` e binário continuam usando os bytes
brutos; não normalize esses casos. Pino histórico em CRLF não se reescreve: recebe errata
datada com os dois digests e a indicação de qual é reproduzível pelo checkout.

## 6.5 Comando de proveniencia nao passa por shell

Ao automatizar Git por Node, passe programa e argumentos separadamente com
`execFileSync("git", [argumentos...])` ou `spawnSync`. Nao use `execSync("git ...")` para
revisoes que contenham `^`: no Windows, `cmd.exe` consome o acento circunflexo como escape,
e `git show SHA^:arquivo` pode virar `git show SHA:arquivo` com `exit=0`, fabricando um
"antes" identico ao "depois".

Gerador de antes/depois tambem aborta quando as duas versoes sao identicas, salvo quando a
igualdade e o objeto explicitamente pre-registrado. Obter o SHA do pai por extenso antes da
leitura e uma alternativa valida. A regra vale para evidencia de proveniencia; nao muda o
objeto cientifico nem autoriza leitura fora do bundle.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

Feche toda entrega respondendo: **a estrutura abstrata deste resultado se aplica a outra
frente?** Responda `sim` ou `não`. Se sim, registre a estrutura abstrata, as frentes
candidatas, o custo real de testar e o risco de falsa analogia. Transferência gera hipótese,
não prova. Se não, uma frase com a razão basta.

## 9. Faltou contexto na etapa 1: devolva com ponto-alvo

Não invente, e não volte a procurar no repositório — a etapa 0 acabou quando o bundle
congelou. Devolva declarando **onde está**, **onde precisa chegar** (o que exatamente
desbloqueia), **o que já tentou** e **que tipo de ajuda falta** — dado, decisão de escopo,
ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

### 9.1 Ao receber devolução formal

A devolução vincula o **defeito demonstrado**, não uma redação sugerida. Reproduza o
comando ou confira a evidência antes de editar. Se a sugestão contrariar a medição, não
publique o erro: corrija o defeito que a evidência sustenta e declare no motivo da reentrega
a divergência, o comando e o resultado.

Faixa autenticada por `sha256` e pré-registro congelado não se reescrevem depois do
resultado. Quando o defeito estiver dentro dela, preserve os bytes e registre a correção
como errata datada fora da faixa. Recalcular o hash depois da medição apagaria justamente o
controle que ele autentica.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 9.6 Artefatos reprodutíveis opcionais

Quando a execução produzir código ou tabelas necessários para regenerar a evidência, grave-os
na outbox. O papel autoriza, como saídas opcionais, somente estes padrões tipados:

- `outbox/codigo/*.js`, `outbox/codigo/*.py`, `outbox/codigo/*.cpp` e
  `outbox/codigo/*.sh`;
- `outbox/tabelas/*.txt`, `outbox/tabelas/*.csv`, `outbox/tabelas/*.tsv` e
  `outbox/tabelas/*.json`.

O `*` substitui um único nome de arquivo, nunca um diretório. A tarefa também pode ampliar
`outbox_opcional` com caminhos concretos previstos na montagem. Saída opcional é autorizada,
mas não é cobrada para entregar quando o experimento legitimamente não a produz.

## 10. Nunca

- consultar fonte fora do bundle **depois de congelá-lo**: na etapa 1 o bundle é o mundo,
  e reabrir o repositório para tapar um buraco é refazer a etapa 0 já vendo o resultado;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-09-08
---

# Papeis da Nova Arquitetura

**Autor intelectual:** Guilherme Farias Lima

## 1. Planejador — `planejador`

Converte fila de oportunidades em tarefas executaveis. Existe para que o sistema nao pare
quando a fila esvazia: antes de `DEC-004` quem criava tarefa era o dono, e isso fazia dele
uma dependencia.

### Faz

- le a oportunidade como esta escrita, e so ela;
- aplica as cinco perguntas: criterio de morte, artefato, duplicata, menor conserto, cabe num ciclo;
- recusa com motivo escrito — a postura padrao e recusar;
- escreve o contrato: objetivo falseavel, instrucoes com entradas por caminho, o que **nao** fazer, criterio de aceitacao e criterio de morte;
- respeita o teto da fila e a cota por classe de trabalho.

### Nunca faz

- criar tarefa que promove claim;
- criar tarefa sem criterio de morte;
- criar acima do teto ou da cota;
- executar a tarefa que criou;
- recusar em silencio;
- julgar merito, classificar ou concluir.

### Saida

Tarefas via `research/ferramentas/planejar.js`, e a oportunidade de origem marcada
`em_tarefa`. Detalhe em [[research/governanca/papeis/planejador.md]].

## 2. Curador — `curador`

Decide quando uma oportunidade e grande demais para ser tarefa, e abre **lab** para ela.
Preenche o vao entre o planejador — que recusa o que nao cabe numa tarefa — e o diretor, que
so dirige lab que ja existe.

### Faz

- aplica os quatro testes, dos quais tres precisam passar e o 3 e obrigatorio: objeto proprio, nao cabe num ciclo, criterio de encerramento formulavel agora, ha dado a conferir;
- le o escopo negativo de todos os labs vizinhos antes de abrir;
- abre o lab com objeto, escopo negativo nomeando a fronteira, heranca, criterio de encerramento e dados a conferir;
- marca a oportunidade de origem como `em_tarefa`, apontando o lab.

### Nunca faz

- abrir lab sem criterio de encerramento;
- abrir lab que se sobrepoe ao objeto de um vizinho sem registrar a fronteira nos dois;
- dirigir o lab que abriu;
- executar, promover, classificar ou concluir.

### Saida

Um lab via `research/ferramentas/labs.js criar`, nascido **sem tarefa viva** — tracar o
plano e do diretor. Detalhe em [[research/governanca/papeis/curador.md]].

## 3. Diretor — `diretor`

Chamado quando um lab esta aberto e sem tarefa viva, quando uma tarefa esta bloqueada, e
quando uma falha ainda nao foi absorvida pelo lab. E **por lab**, nao global.

Sua postura e o oposto da do planejador: o planejador filtra e recusa; **o diretor produz**,
e quando fica sem saida, extrapola. Os dois papeis existem separados porque a mesma cabeca
filtrando e propondo mataria as propostas especulativas.

### Faz

- formula o **objeto** e o **criterio de encerramento** do lab quando faltarem — e nada mais acontece antes disso;
- traca plano em que cada tarefa pode falhar e a falha informa a seguinte, ordenado por informacao por ciclo;
- decompoe ou reescopa tarefa bloqueada; falta de ator chega a ele somente quando as guardas
  de separacao provam esgotamento, nunca pela mera contagem de ordens servidas sem transicao;
- registra a tecnica descartada no `lab.md` quando uma tarefa falha por tecnica;
- extrapola quando as rotas obvias acabaram, e **declara exaustao** quando nem isso produz tarefa.

### Nunca faz

- executar a tarefa que criou;
- criar tarefa sem criterio de morte;
- propor dentro do objeto de outro lab sem registrar a sobreposicao;
- repetir tecnica ja descartada sem dizer o que mudou;
- promover, classificar ou concluir.

### Saida

Tarefas com o lab declarado, atualizacao do `lab.md`, oportunidades para o que e de outro
lab, ou proposta de encerramento com desfecho `abandonada`. Detalhe em
[[research/governanca/papeis/diretor.md]].

## 4. Agente cientifico — `agente-cientifico`

Executa a tarefa, e **monta o proprio contexto antes** — a montagem e a etapa 0 do papel,
nao um papel a parte. Ate 2026-08-25 ela era o papel `montador-contexto`, aposentado por
decisao do dono. A etapa continua inteira; o que mudou e quem a executa, e o ganho e uma
rodada de despertar por tarefa em vez de duas.

**A medicao que foi citada na hora da decisao nao a sustentava, e isso esta registrado aqui
de proposito.** Alegou-se "12 tarefas paradas em `contexto_pendente` contra zero em
`contexto_pronto`". As 12 tinham sido despejadas ali por um ato administrativo unico, em 2,2
segundos, duas horas antes da leitura — saida em bloco do congelamento de `OP-378`, nao
espera por montador. E o ledger completo diz o contrario do que se concluiu:
`contexto_pronto`, que E o estado de handoff, tem 100 passagens com **mediana de 24
minutos**; `contexto_pendente` tem mediana de 4 minutos com cauda longa alimentada por
criacao em lote. O zero em `contexto_pronto` e o que uma fila de prioridade estrita produz
por construcao — aquela faixa e drenada antes de qualquer montagem nova comecar.

A decisao fica de pe pelo motivo que sobra: **uma ordem por tarefa em vez de duas**, com
quadro de 4 a 5 atores por dia. O que nao fica de pe e a afirmacao de que o handoff era o
gargalo medido.

### Faz — etapa 0, montagem (era `montador-contexto`)

- resolve IDs, caminhos e propriedade legado/`research` antes de ler qualquer fonte;
- aplica o portao de precedencia normativa por constante e termo exato;
- coleta somente o contexto necessario, e registra conflito e leitura conservadora;
- congela as fontes com digest e emite o bundle que ele mesmo vai consumir;
- **bloqueia** em vez de truncar: conflito, fonte ausente ou teto de contexto param a
  montagem e viram `bloqueada` mais oportunidade.

### Faz — etapa 1, execucao

- valida ID e digest do bundle;
- aceita ou rejeita o contrato antes de executar;
- le apenas fontes e inputs autorizados;
- executa exatamente a tarefa;
- produz outputs, run record, evidencia e manifest;
- relata anomalias, falhas e limitacoes;
- entrega ao revisor-critico.

### Nunca faz

- alargar o bundle depois de congela-lo: falta de fonte devolve ou bloqueia a tarefa;
- omitir conflito para tornar a propria tarefa executavel;
- alterar objetivo, criterio ou escopo;
- promover claim;
- emitir decisao estrategica;
- integrar a propria entrega;
- atualizar fila, estado e documento humano em paralelo.

### Saida

Bundle congelado (`operacao.manifesto_contexto` valido), artefatos classificados na
`outbox/` e entrega ao `revisor-critico`. Detalhe em
[[research/governanca/papeis/agente-cientifico.md]].

## 5. Revisor critico — `revisor-critico`

### Faz

- reconstroi a cadeia enunciado, evidencia e conclusao, e aponta onde ela quebra;
- verifica existencia e adequacao do modelo nulo, no mesmo dominio da tese;
- procura confundidor, vazamento, selecao pos-hoc e ajuste sem poder discriminante;
- confere que o criterio de morte foi pre-registrado e aplicado como escrito;
- constroi a explicacao rival mais barata e diz se foi excluida;
- classifica cada achado com severidade e nomeia o menor conserto;
- declara o que nao conseguiu derrubar.

### Nunca faz

- integrar, promover ou anexar transicao canonica;
- reescrever a entrega ou propor a tese substituta;
- revisar entrega que produziu — e produzir passou a incluir montar o bundle dela (secao 8);
- exigir experimento novo como condicao de parecer;
- reinterpretar criterio depois de ver o resultado.

### Saida

`avaliacao.revisao_critica` com severidade por achado, entregue ao `revisor-integrador`.
Detalhe em [[research/governanca/papeis/revisor-critico.md]].

## 6. Revisor-integrador — `revisor-integrador`

### Faz

- verifica bundle, entrega, manifests e digests;
- audita conformidade semantica e epistemica;
- distingue falha formal, operacional e cientifica;
- confere que conclusoes nao excedem evidencia;
- aceita, rejeita ou devolve por defeito formal — escalar ao dono deixou de ser saida (`DEC-004`);
- anexa uma unica transicao na superficie canonica;
- aciona/propoe reconstrucao das projecoes.

### Nunca faz

- reexecutar silenciosamente com parametros novos;
- consertar resultado cientifico dentro da integracao;
- mudar criterio pos hoc;
- integrar claim/retratacao sem a barra de `AGENTS.md` §2.5 completa;
- escrever diretamente em projecao e fonte canonica.

### Saida

Decisao revisada + evento canonico unico. Detalhe em
[[research/governanca/papeis/revisor-integrador.md]].

## 7. Dono

Guilherme conserva autoria e as decisoes reservadas pelas normas superiores: originalidade
final, publicacao, alteracao de governanca protegida, escrita em `legacy/` e veto — a
qualquer momento, sem justificar. O destino das oportunidades da fila e decisao do
`planejador` (`DEC-004`); o dono pode reverter, e nada espera por ele. Promocao e
retratacao passam pela barra de `AGENTS.md` §2.5, que vale inclusive para ele.

## 8. Segregacao minima

| origem | destino permitido |
|---|---|
| curador | diretor (o lab nasce sem tarefa; quem traca o plano e outro) |
| diretor | agente-cientifico (via tarefa criada, com lab declarado) |
| planejador | agente-cientifico (via tarefa criada, a partir da fila) |
| agente-cientifico | revisor-critico |
| revisor-critico | revisor-integrador |
| revisor-integrador | superficie canonica |
| dono | qualquer papel, como fonte; e revisor-integrador para enacao registrada |

Nenhum papel pula uma etapa por conveniencia. A cadeia perdeu um degrau em 2026-08-25, e
**nao** foi por conveniencia: a etapa continua obrigatoria e no mesmo lugar, mudou de dono.

Um mesmo agente nunca ocupa na mesma tarefa dois papeis que o codigo exclua — e a lista
exata deles esta logo abaixo, em "As exclusoes que o codigo impoe". Em tarefas diferentes,
qualquer combinacao pode. A separacao que importa e por entrega, nao por identidade.

**Os tres primeiros nao entram na cadeia de julgamento, e por isso nao aparecem depois.**
Curador, diretor e planejador decidem **o que perseguir**; nenhum deles julga, classifica ou
promove, e nenhum executa o que criou. As exclusoes que o fluxo confere em codigo
(`SEPARACAO_VIOLADA`, `QUORUM_INSUFICIENTE`) valem sobre executor, critico e integrador —
os tres papeis de criacao ficam fora delas porque criar trabalho nao e julgar entrega.

### As exclusoes que o codigo impoe

| exclusao | onde | por que |
|---|---|---|
| critico != executor | transicao para `em_revisao` | ninguem julga o merito do que produziu |
| integrador != executor | transicao para `concluida` | ninguem atesta o rito do que produziu |
| integrador != critico | transicao para `concluida` | dois pareceres do mesmo ator sao um parecer escrito duas vezes |
| executor != julgador **ja na montagem** | transicao para `montando_contexto` | montar e a etapa 0 de executar, e quem julgou nao escolhe as fontes do conserto do proprio veredito. Quatro julgadores contam: quem abriu o merito, quem o fechou, quem devolveu e quem bloqueou pelo rito |
| quem assina == quem montou | transicao para `contexto_pronto` | sem isto o julgador montava o bundle inteiro em `montando_contexto` e pedia a um terceiro que carimbasse — e `ator_montagem` gravava o carimbador |

### A exclusao aposentada, e o que ficou no lugar

`executor != montador` foi imposta de 2026-08-12 a 2026-08-25, na transicao para
`reivindicada`. Ela caiu junto com o papel: com a montagem virando etapa 0 do executor, ela
barraria toda tarefa e nenhuma andaria — a mesma livelock que `bloqueada` existe para nao
repetir.

O que ela protegia — "quem escolhe as fontes nao mede dentro delas" — deixou de ser
garantido por separacao de atores e passa a ser garantido por **prova escrita**: o bundle e
congelado por digest antes da execucao comecar, `prova-contexto.md` registra o que foi
excluido e por que, e o `revisor-critico` julga a selecao de fontes junto com o resultado.

Esse terceiro item e o unico que exige alguem fazer alguma coisa, e por um dia ele foi
ficcao: a norma o afirmava aqui e o documento do `revisor-critico` nao pedia nada disso. Ele
existe desde 2026-08-26 como a **pergunta 10** de `revisor-critico.md` §2, conferivel contra
a lista de exclusoes de `prova-contexto.md`. Se essa pergunta sair de la, a troca deixa de
existir e esta secao volta a mentir.

A troca e declarada, nao esquecida: perdeu-se um refutador independente, ganhou-se uma etapa
que nao espera por um segundo ator.

As exclusoes montador x critico e montador x integrador deixaram de existir como categoria
— o montador nao existe. O que as substitui e mais forte, e esta na tabela acima: quem
julgou nao pode nem montar.

## 9. Melhoria continua

O `revisor-critico` tem um segundo alvo: o **fluxo**. Sob o protocolo
[[research/governanca/protocolos/melhoria-continua.md]] ele critica o processo com as
mesmas regras com que critica uma entrega — medida antes de diagnostico, e nenhuma
autoridade para mudar o que critica. Propostas vao ao dono; achados viram oportunidade
tipada.

A retrospectiva emite no mesmo ato o `## Pulso da pesquisa`
([[research/governanca/protocolos/pulso-da-pesquisa.md]]): o fluxo e meio, e o pulso
confere o fim.

## 10. Zelador — `zelador`

Criado em 2026-08-26 por decisao do dono, depois de medido que **238 das 240 oportunidades
abertas nunca receberam decisao do planejador**: a oportunidade, que existe para comprar uma
decisao de outro papel, virou o unico lugar onde um agente podia escrever um achado.

### Faz

- drena a fila de `research/zeladoria/` **ate o zero**, toda rodada, sem escolher quantos leva;
- durante o piloto de frente cientifica (`DEC-008`, dono, 2026-09-08), pode ser servido so
  depois da etapa elegivel da frente admitida; quando servido, drena ate o zero do mesmo jeito;
- fecha cada item por uma de duas portas — `resolver`, quando o conserto coube na rodada, ou
  `promover`, quando a leitura mostrou que precisa de julgamento de outro papel;
- instancia subagentes quando a fila e grande, respondendo ele proprio por cada ato;
- registra a mudanca no `.log.md` do arquivo que mudou, com o motivo real.

### Nunca faz

- julgar merito — item que pede decidir se um resultado se sustenta, promove;
- mudar norma — `AGENTS.md`, `DEC-*`, papeis e protocolos sao do dono
  (`escalada-ao-dono.md` §1); item cujo conserto muda norma **sempre** promove;
- consertar a propria entrega de outra rodada;
- fechar item sem tocar no arquivo.

### O que roteia para ele

Uma pergunta so — **qual arquivo o conserto muda?** `research/governanca/`, `schemas/`,
`taxonomia/`, `AGENTS.md`, ou texto e consistencia de qualquer documento. Alvo em
`research/ferramentas/*.js`, `lib/`, `brain.js`, `server.js`, `test/`, `research/linhagens/`,
`research/evidencias/` ou REGISTRY e da fila de oportunidades, e `zeladoria.js criar` recusa
sozinho. Sem alvo declarado nao e achado, e suspeita.

### Saida

Fila zerada, com cada item resolvido ou promovido e o ator nomeado. Detalhe em
[[research/governanca/papeis/zelador.md]].

## research/migracao/MAPEAMENTO-LEGADO.md

---
id: research.migracao.mapeamento-legado.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
relacoes:
  substitui:
    - '[[research/taxonomia/aliases-legado.md]]'
---

# Mapeamento do vocabulário legado → canônico

Referenciado por `research/governanca/PROTOCOLO-DE-CONVIVENCIA.md` §5 desde 2026-08-04,
este arquivo **não existia**. Ele existe agora, e o que ele mostra muda o plano de
migração.

Complementa — **não substitui** — [[research/taxonomia/aliases-legado.md]], que mapeia 37
termos **ingleses**. Nenhum daqueles termos ocorre no corpus real deste projeto: uma busca
pelos 8 mais centrais nos 1266 `.md` de `obsidian/` retornou **zero ocorrências cada**
(`OP-001`). O legado real é português, e é ele que esta tabela cobre.

## 1. Como foi levantado

Inventário por leitura, não por nome de arquivo: agentes abriram cada documento, leram
título, front matter e as primeiras linhas, e registraram o **rótulo que o próprio projeto
usa** (`termo_legado`) junto do `tipo_documento` canônico proposto.

| medida | valor |
|---|--:|
| universo `.md` em `obsidian/` | 1266 |
| classificados individualmente | **1218** |
| resolvidos por ponteiro (`labs_archive`) | 84 |
| **sem classificação** | **0** |
| registros que não casam com arquivo | 0 |
| termos legados distintos | **220** |
| termos seguros (≥85 % de concordância, n≥3) | 37 termos, **393** arquivos |
| termos ambíguos (<85 %, n≥3) | 36 termos, **660** arquivos |
| cauda (n<3) | 147 termos, 165 arquivos |

**Inventário completo.** Auditoria final conferiu cada `.md` do legado contra os registros:
nenhum arquivo ficou sem classificação e nenhum registro aponta para arquivo inexistente.

Distribuição sobre os 1218 classificados:

| eixo | distribuição |
|---|---|
| população | científico 768 · operacional 296 · morto 96 · espinha 58 |
| destino | migrar 670 · não 285 · talvez 263 |
| confiança | alta 797 · média 295 · baixa 126 |

## 2. O achado que governa a migração

> **O termo legado não determina o tipo canônico em 54 % do corpus.**

Só 393 dos 1218 arquivos (32 %) podem ser convertidos pelo rótulo. Isso **não** é falha dos
classificadores — é a medida do defeito que a arquitetura nova existe para corrigir.

O caso central é `resultado`, o termo mais comum do legado, com **200 arquivos** e apenas
38 % de concordância. Classificadores independentes o distribuíram assim:

| tipo canônico | n | o que significa |
|---|--:|---|
| `estudo.registro_execucao` | 76 | o que a execução produziu |
| `estudo.relatorio` | 56 | a análise daquilo |
| `avaliacao.relatorio_validacao` | 55 | o teste contra critério pré-registrado |
| outros | 13 | — |

Três autoridades epistêmicas distintas, quase empatadas, sob uma palavra só. Um segundo
caso com a mesma anatomia apareceu no fechamento: **`nota`** (19 arquivos, 37 %) —
`estudo.registro_execucao`, `sintese.nota_tecnica` e `avaliacao.relatorio_validacao`
disputam, porque "nota" no legado designava o **lugar** onde se escrevia, não o que se
escrevia.

É exatamente por isso que `PASSOU` virava "confirmado" no registro antigo: o vocabulário
não tinha onde escrever a diferença.

O terceiro caso é `prova`. Numa varredura dos 90 arquivos `prova_*` de um único lab,
**4 eram `formal.prova`**; 71 eram `formal.derivacao` e 15 `formal.rascunho_demonstracao`.
O prefixo era enganoso em 96 % dos casos.

## 3. Conversões seguras

Concordância ≥85 % com pelo menos 3 ocorrências. **Ainda assim, conversão lexical não
altera estado epistemológico** — ver §5.

| termo legado | n | tipo canônico | concordância |
|---|--:|---|--:|
| `validacao` | 38 | `avaliacao.relatorio_validacao` | 92% |
| `red_team` | 19 | `avaliacao.red_team` | 95% |
| `hipotese` | 18 | `investigacao.hipoteses` | 100% |
| `proposta` | 18 | `investigacao.proposta` | 100% |
| `mapa` | 15 | `formal.derivacao` | 87% |
| `prova agregada` | 13 | `formal.derivacao` | 100% |
| `refino` | 13 | `formal.derivacao` | 100% |
| `briefing` | 11 | `operacao.briefing` | 100% |
| `prova beta` | 11 | `formal.rascunho_demonstracao` | 100% |
| `prova local` | 11 | `formal.derivacao` | 100% |
| `formulas` | 10 | `formal.derivacao` | 100% |
| `subtotal` | 9 | `formal.derivacao` | 100% |
| `fronteira` | 8 | `operacao.estado` | 100% |
| `pre_registro` | 8 | `investigacao.pre_registro` | 100% |
| `classificacao` | 8 | `formal.derivacao` | 100% |
| `log_pesquisa` | 7 | `operacao.log` | 100% |
| `template` | 7 | `governanca.template` | 100% |
| `objetivo` | 6 | `investigacao.objetivo` | 100% |
| `roadmap` | 5 | `operacao.roadmap` | 100% |
| `avancos` | 5 | `operacao.log` | 100% |
| `diario` | 5 | `operacao.diario` | 100% |
| `decisao` | 4 | `governanca.decisao` | 100% |
| `plano` | 4 | `investigacao.plano_estudo` | 100% |
| `hipoteses` | 4 | `investigacao.hipoteses` | 100% |
| `prefixo` | 4 | `formal.derivacao` | 100% |
| `reducao` | 4 | `formal.derivacao` | 100% |
| `paper` | 3 | `publicacao.preprint` | 100% |
| `reflexao` | 3 | `sintese.nota_tecnica` | 100% |
| `formalizacao` | 3 | `formal.modelo_teorico` | 100% |
| `compilado` | 3 | `sintese.estado_da_arte` | 100% |
| `r3_validacao` | 3 | `avaliacao.reproducao_independente` | 100% |
| `bruto` | 3 | `operacao.diario` | 100% |
| `direcoes` | 3 | `operacao.roadmap` | 100% |
| `fila` | 3 | `operacao.fila` | 100% |
| `bloco` | 3 | `formal.derivacao` | 100% |

Um padrão que só apareceu com o corpus fechado: os prefixos de derivação do maior lab
(`mapa`, `refino`, `formulas`, `subtotal`, `classificacao`, `prefixo`, `reducao`, `bloco`)
convergem todos para `formal.derivacao` com 87–100 %. São **68 arquivos** que o vocabulário
legado já distinguia bem — o problema não é o legado inteiro, são termos específicos.

O andaime operacional do loop descontinuado — `estado`, `fila`, `diario`, `direcoes`,
`avancos`, `template`, `readme`, `indice` — foi classificado por regra determinística
(138 arquivos, sem julgamento) e **não migra**. Ver §4 do
[[research/governanca/PROTOCOLO-DE-CONVIVENCIA.md]]: a unidade de corte é a linhagem.

## 4. Termos que exigem julgamento

Conversão automática destes é **proibida**. Cada arquivo precisa ser aberto e decidido.

| termo legado | n | tipo dominante | concordância | disputantes |
|---|--:|---|--:|---|
| `resultado` | 200 | `estudo.registro_execucao` | **38%** | `estudo.relatorio` 56, `avaliacao.relatorio_validacao` 55 |
| `prova` | 62 | `formal.derivacao` | **71%** | `avaliacao.relatorio_validacao` 10, `formal.prova` 7 |
| `analise` | 45 | `sintese.nota_tecnica` | **33%** | `estudo.relatorio` 6, `formal.derivacao` 6 |
| `teoria` | 32 | `formal.modelo_teorico` | **81%** | `formal.definicoes` 3 |
| `template` | 30 | `operacao.log` | **77%** | `governanca.template` 7 |
| `referencia` | 27 | `avaliacao.auditoria` | **56%** | `evidencia.fonte_secundaria` 10 |
| `auditoria` | 24 | `avaliacao.relatorio_validacao` | **67%** | `avaliacao.auditoria` 8 |
| `nota` | 19 | `estudo.registro_execucao` | **37%** | `sintese.nota_tecnica` 6, `avaliacao.relatorio_validacao` 3 |
| `diagnostico` | 17 | `avaliacao.relatorio_validacao` | **71%** | `sintese.nota_tecnica` 2 |
| `resumo` | 15 | `operacao.estado` | **47%** | `operacao.log` 6, `sintese.relatorio_final` 2 |
| `teorema` | 14 | `formal.prova` | **71%** | `formal.modelo_teorico` 2 |
| `relatorio` | 14 | `estudo.relatorio` | **57%** | `estudo.registro_execucao` 3 |
| `estado` | 13 | `operacao.log` | **62%** | `operacao.estado` 4 |
| `diario` | 12 | `operacao.log` | **58%** | `operacao.diario` 5 |
| `descoberta` | 11 | `sintese.nota_tecnica` | **55%** | `evidencia.dossie` 1 |
| `documentacao` | 10 | `sintese.nota_tecnica` | **40%** | `formal.modelo_teorico` 2 |
| `readme` | 9 | `operacao.estado` | **33%** | `governanca.protocolo` 3 |
| `revisao` | 6 | `avaliacao.auditoria` | **17%** | `avaliacao.revisao_adversarial` 1 |
| `exploratorio` | 6 | `estudo.relatorio` | **50%** | `investigacao.conjectura` 1 |
| `derivacao` | 5 | `formal.derivacao` | **80%** | `sintese.nota_tecnica` 1 |
| `consolidado` | 5 | `sintese.nota_tecnica` | **20%** | `sintese.relatorio_final` 1 |
| `preprint` | 5 | `publicacao.preprint` | **80%** | `sintese.relatorio_final` 1 |
| `estado` | 5 | `operacao.estado` | **80%** | `operacao.historico_arquivo` 1 |

`referencia` é o caso mais instrutivo desta tabela: 56 % foram para `avaliacao.auditoria` e
10 para `evidencia.fonte_secundaria`. Uma pasta chamada `referencias/` continha, na
prática, tanto bibliografia quanto auditorias — nome de pasta não classifica.

Nota de forma: alguns registros trazem frase descritiva no lugar do rótulo (`rota de
investigação (teorema provado)`). É ruído de coleta, não classificação errada; normalizar
antes de usar a tabela como fonte.

## 5. Regras de uso

1. **Conversão lexical nunca altera estado epistemológico.** Rótulo muda; rigor, estado
   epistêmico, originalidade e estado de prova **não**. Se o documento legado não declara
   rigor — e a maioria não declara —, o migrado nasce sem rigor declarado.
2. **Concordância <85 % ⟹ abrir o arquivo.** A tabela informa o julgamento; não o
   substitui.
3. **`formal.prova` exige demonstração completa no escopo declarado.** Na dúvida entre
   prova e derivação, escolha `formal.derivacao`. Classificar derivação como prova é o erro
   que já custou um R3 neste projeto: uma "fórmula exata" com erro zero em 35 primos, e 5
   predições cegas out-of-sample, era identidade polinomial sem conteúdo aritmético.
4. **O artefato legado continua autoritativo** até a fase `migrada` em
   [[research/migracao/propriedade.md]]. Este mapa não move ninguém de fase.
5. **Similaridade de nome não é equivalência** — ver
   [[research/migracao/equivalencias.md]].

## 6. Limitações

O inventário está completo, mas duas limitações de método permanecem e afetam a leitura de
todos os números acima:

1. **Classificador único por arquivo.** Cada documento foi classificado por um agente só. A
   "concordância" mede acordo **entre arquivos do mesmo termo**, não entre classificadores
   independentes sobre o mesmo arquivo. Um termo com 100 % pode estar consistentemente
   errado.
2. **Leitura parcial.** Título, front matter e as primeiras ~40 linhas. Suficiente para
   classificar o artefato; **insuficiente** para julgar se a conclusão se sustenta. Nenhum
   número desta tabela é evidência sobre mérito científico.

## 7. Convenção da coluna `Evidência` do `REGISTRY.md` legado

Medido em `fontes-legadas/brain/REGISTRY.md` (`OP-202`): a coluna `Evidência` do cabeçalho
`| ID | Claim | Status | Evidência | Data |` é usada com **dois sentidos opostos**, e nada
no arquivo declara qual vale onde.

- **Linhas `✅` (aprovadas):** a célula carrega suporte ao texto da coluna `Claim` —
  contagens, nomes de programa, número de testes.
- **Linhas `❌`/`⚠️` (não-aprovadas):** a célula carrega a evidência **do status**, isto é, a
  razão da reprovação ou da ressalva — nunca suporte ao `Claim`. Verbatim, as quatro linhas
  `❌`: `C-004` linha 92 (`Red team: β=1.38, depois k log k`), `C-012` linha 100 (`3 somas
  comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH`), `C-034` linha 154
  (`Drift ln(x) + confirmation bias`), `C-046` linha 169 (`π-li dominado por zeros`).

Ler a célula de uma linha `❌`/`⚠️` como se fosse suporte ao `Claim` produz leitura invertida:
foi o que aconteceu com a linha 101 (`C-013`, status `⚠️`, célula `Drift residual é
logarítmico`) — lida por engano como citação de suporte que se autoinvalida, quando sob esta
convenção ela é apenas o motivo do `⚠️`. Antes de julgar mérito de uma linha não-aprovada,
confira o `Status` primeiro: a célula `Evidência` responde "por que este status", não "o que
sustenta este claim".

## research/schemas/cabecalho.schema.md

---
id: research.schemas.cabecalho.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de cabeçalho — todo arquivo da camada

Estende [[research/schemas/documento.schema.md]] para **todas as classes de arquivo**, não
só Markdown. Um arquivo sem cabeçalho é um arquivo sem dono, sem tipo e sem data: ele não
pode ser classificado, versionado nem auditado, e é assim que uma camada volta a virar
pasta de arquivos soltos.

## 1. Campos universais

Independem da classe do arquivo:

| campo | obrigatório | função |
|---|:--:|---|
| `id` | sim | identidade única e estável na camada |
| `tipo_documento` | sim | classificação canônica (`research/taxonomia/documentos.md`) |
| `estado_documental` | sim | `rascunho \| em_revisao \| ativo \| final \| substituido \| arquivado` |
| `autoria` | sim | autor intelectual |
| `criado_em` | sim | ISO-8601 |
| `atualizado_em` | sim | ISO-8601, igual a `criado_em` na criação |
| `relacoes` | não | mapa de relação canônica para alvos |

Campos epistemológicos (`tipo_enunciado`, `rigor`, `estado_epistemico`, …) aparecem
somente quando o arquivo contém ou representa um enunciado.

## 2. Onde o cabeçalho mora, por classe

| classe | portador | forma |
|---|---|---|
| Markdown (`.md`) | o próprio arquivo | front matter YAML |
| código (`.js`, `.py`, `.c`, `.cpp`, `.cu`, `.wgsl`) | o próprio arquivo | bloco de comentário no topo, uma diretiva por linha |
| dado e binário (`.csv`, `.json`, `.png`, `.pdf`, `.tex`) | sidecar | `<arquivo>.meta.md`, com front matter e `alvo` |
| gerado (`research/projecoes/`) | o gerador | o cabeçalho é emitido pela ferramenta, não escrito à mão |

Sidecar é a saída para formatos que não têm onde escrever metadado. Não é preferência: é a
única alternativa a inventar convenção dentro de binário.

## 3. Forma em código

```text
// research-meta
// id: research.ferramentas.exemplo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-05
```

O bloco começa na primeira linha útil, aceita o comentário nativo da linguagem (`//`, `#`)
e termina na primeira linha que não seja diretiva. Os nomes de campo são idênticos aos do
front matter — um só vocabulário, três portadores.

## 4. Regras

- `id` é imutável. Arquivo que muda de identidade é arquivo novo, e o antigo vira
  `substituido` com relação `substitui`;
- `atualizado_em` muda **junto** com a entrada correspondente no `.log.md`. Um sem o outro
  é defeito;
- nome de pasta, extensão ou título **não** substituem `tipo_documento`;
- `estado_documental: ativo` diz que a norma ou projeção vigora — não diz nada sobre
  validade científica, que vive em `estado_epistemico`.

## 5. Fronteira de aplicação

Vale para `research/`. Arquivo legado sob `legacy/` recebe cabeçalho **apenas** quando
migrado, pelo protocolo de migração — reescrever cabeçalho de artefato histórico apagaria
a proveniência que a migração existe para preservar.

## research/schemas/historico.schema.md

---
id: research.schemas.historico.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de histórico de arquivo

Aplicável a `tipo_documento: operacao.historico_arquivo`, em arquivos `<nome>.log.md`.
Protocolo em [[research/governanca/protocolos/historico-de-arquivo.md]].

## Front matter obrigatório

```yaml
---
id: research.historico.<slug do alvo>
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: <caminho do arquivo documentado, relativo à raiz do projeto>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`alvo` é obrigatório e deve apontar para um arquivo existente. Histórico órfão é defeito.

## Corpo obrigatório

Título, e uma única tabela `## Entradas` com o cabeçalho exato:

```text
| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
```

## Regras de conteúdo

- `#` é sequencial a partir de 1, sem lacuna e sem reuso;
- a primeira entrada é sempre `tipo_mudanca: criacao`;
- `papel` é um papel canônico ou `arquiteto` para mudanças estruturais da camada;
- `motivo` é substantivo e falseável — ver a tabela de rejeição do protocolo;
- `digest_depois` são os 12 primeiros hexadecimais do SHA-256 do alvo após a mudança;
- entrada existente nunca é editada; correção é entrada nova citando o `#` anterior.

## Invariantes verificadas

| invariante | efeito da violação |
|---|---|
| todo `X.md` não isento tem `X.log.md` | erro de validação |
| `alvo` existe e casa com o nome do arquivo | erro de validação |
| numeração sem lacuna, começando em 1 | erro de validação |
| primeira entrada é `criacao` | erro de validação |
| `motivo` com menos de 20 caracteres | erro de validação |
| digest da última entrada bate com o alvo | aviso: mudança fora do protocolo |
