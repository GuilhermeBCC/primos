---
id: OP-427
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe: divergencia-nao-comparada
estado: encerrada
origem: T-081 via RC-T-081
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-427 — montar-contexto build para na PRIMEIRA divergencia de hash: em T-081, 14 das 38 fontes tinham divergido em 6 dias de fila e nada reportou o conjunto

> Medida na etapa 0 de `T-081` e registrada na §0 de `research/tarefas/T-081/manifesto-montagem.md`.
> Encaminhada por `agente-2` ao confirmar `outbox/propostas.md` de `T-081`.

## Oportunidade

`montar-contexto.js build` para na **primeira** divergencia (`HASH_MISMATCH`, no caso em
`legacy/brain/REGISTRY.md`) e **nao informa que ha outras**. Quem monta descobre uma por vez, e a
leitura natural de *"hash diverge"* e **corrupcao**, nao *"a fila demorou"*.

Medido em `T-081`: a montagem de 20/ago esperou **6 dias** na fila e **14 das 38 fontes** tinham
divergido quando a tarefa foi retomada em 26/ago. A varredura completa foi feita a mao **antes** de
tocar em qualquer hash, justamente para nao iterar as cegas — e so por causa dela deu para separar:

- **12 normativas**, que mudaram pela aposentadoria do papel `montador-contexto`; congelar a versao
  de 20/ago teria entregue ao executor **papel revogado**;
- **2 de peso cientifico**, que exigiram conferencia linha a linha (`legacy/brain/REGISTRY.md`: 13
  linhas de diff, todas em `C-020`, `C-097`/`C-112` e `C-043`, com a linha de `C-093` byte-identica
  e apenas movida de 208 para 209; e `T-080/outbox/resultado.md`: 81 linhas, um recuo conservador
  da §5 mais a §13 nova, com as §§2.2 e 4.2 — das quais `T-081` dependia — byte-identicas por hash
  de secao).

Falseavel: deixe uma tarefa com bundle montado esperar na fila enquanto fontes normativas mudam, e
rode `build`. Ele nomeia uma divergencia ou o conjunto?

## Por que vale

**O ganho concreto: transformar N rodadas de tentativa-e-erro em uma decisao informada.** Reportar
**todas** as divergencias de uma vez, com o diff resumido, e a diferenca entre iterar as cegas e
triar. A triagem que `T-081` fez a mao — normativa contra cientifica — so e possivel **com o
conjunto na frente**; uma a uma, o montador nao tem como saber se esta diante de corrupcao pontual
ou de deriva de fila.

**O que se perde ao nao fazer.** O caso perigoso nao e o incomodo: e o montador que, vendo
`HASH_MISMATCH` numa fonte, reconhece a mudanca como benigna, recongela **so aquela** e segue — sem
descobrir que outras 13 mudaram, incluindo doze que entregariam **papel revogado** ao executor. A
mensagem atual torna esse desfecho o caminho natural.

## Custo estimado

**Baixo-medio, e localizado.** A guarda ja calcula o hash de cada fonte; o conserto e nao abortar no
primeiro `mismatch`, acumular o conjunto e reporta-lo com o diff resumido. O que acrescenta custo e
decidir **o formato do resumo** (contagem de linhas? secoes afetadas? classificacao
normativa/cientifica?) e se o build deve oferecer recongelamento em lote ou continuar exigindo ato
explicito por fonte.

**Provavelmente nao deve ser tratado isolado.** E vizinho declarado de `OP-408` (a guarda congela o
fonte compartilhado inteiro, e trava a tarefa embora as regioes editaveis sejam byte-identicas) e de
`OP-113` (fonte legada viva muda entre `plan` e `build`). As tres medem a mesma guarda por angulos
diferentes, e um conserto que ignore as outras duas vai reabri-las.

## Critério de morte

A tarefa derivada falha se, instrumentado `montar-contexto.js build` sobre um bundle com
divergencia multipla conhecida, o relatorio agregado **nao** mudar a decisao do montador em nenhum
caso reproduzivel — isto e, se listar todas as divergencias de uma vez produzir a mesma sequencia de
acoes que descobri-las uma a uma. Nesse caso o defeito e de conforto, nao de decisao, e nao merece
o custo.

## Busca de duplicata

- **`OP-408`** (aberta) — a guarda de `sha256` congela o fonte compartilhado inteiro; `retrospectiva.js`
  divergiu por edicao alheia enquanto `T-072` esperava na fila. **Vizinha, objeto distinto**: la o
  problema e o **granulo** da guarda (arquivo inteiro contra regiao editavel), aqui e o **relatorio**
  (primeira divergencia contra conjunto);
- **`OP-113`** (aberta) — fonte legada viva muda entre `plan` e `build` e derruba a montagem com
  `HASH_MISMATCH`. **Vizinha**: mesma guarda, mas mede a **janela** entre os dois comandos, nao a
  espera na fila;
- **`OP-101`** (encerrada) — mediu que a mensagem *"Hash da tarefa diverge"* se le como corrupcao e
  nao como ordem errada. **Encerrada, e este achado e a recorrencia do mesmo defeito de leitura por
  outro caminho** — registro o precedente.

Nao encontrei oportunidade aberta que peca o **relatorio agregado** de divergencias.

## Decisão

**Encerrada em 2026-08-26.** A montagem continua falhando fechada quando qualquer hash
diverge, mas agora percorre todas as fontes antes de lançar `HASH_MISMATCH`. O erro carrega o
conjunto em `error.mismatches` e imprime, por ocorrência, caminho, classe da guarda, hash
esperado e hash atual.

O comando `node --test --test-name-pattern "OP-427|montagem nao trunca"
research/testes/operacao.test.js` passou **2/2**. A regressão altera simultaneamente duas das
fontes do manifesto e confere que ambas aparecem na mesma tentativa.

`OP-113` e `OP-408` permanecem abertas: o relatório agregado reduz os ciclos de diagnóstico,
mas não elimina a janela `plan → build` nem muda o grão protegido de arquivo para região.
