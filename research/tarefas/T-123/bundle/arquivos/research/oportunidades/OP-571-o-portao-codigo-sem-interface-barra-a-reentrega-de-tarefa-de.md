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
