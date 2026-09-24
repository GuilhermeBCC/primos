---
id: T-194-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-194
ator: agente-1
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# T-194 — resultado: a isencao de `CODIGO_SEM_INTERFACE` passa a usar a fotografia do ultimo `resultado_entregue` (OP-716)

**Estado de execucao: `passou`** — no sentido estrito do papel: o teste sintetico falhou antes
e passou depois, a suite e o validador nao regrediram e a catraca continua verde. Nao e claim
nenhum, e **nao** destrava `T-092` (secao 5).

Arquivos editados fora da outbox, como a tarefa manda: `research/ferramentas/tarefas.js` e
`research/testes/operacao.test.js`. Nenhum outro arquivo de ferramenta, norma, `validar.js`,
`catraca-normativa.js` ou `EXIGEM_ATOR` foi tocado. `T-092` e a sua outbox nao foram tocadas.

Arquivos temporarios desta rodada (saidas coladas abaixo) ficaram no scratchpad, subdiretorio
`agente-1-T-194/`, e nao sao artefato do repositorio.

---

## 1. Passo 0 — bases, antes de qualquer edicao

| o que | comando | saida |
|---|---|---|
| git status | `git status --short -- research/ferramentas/tarefas.js research/testes/operacao.test.js` | vazio, exit 0 (arvore limpa nos dois) |
| blob antes | `git hash-object research/ferramentas/tarefas.js research/testes/operacao.test.js` | `748784bf92a01a4e763cacdb396b9cef7c0769b5`, `b43cf04e108e562870a4b34f5cc6f2e84bee6306` |
| sha256 antes de `tarefas.js` | `montar-contexto.js build` (coluna do bundle) | `b53eafa24b754ca7829b8f328358e54750d0a89c7d86b814308b5f5366bdd78c` (bytes brutos; `grep -c $'\r'` = 0, entao igual ao LF) |
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`, exit 0 |
| validador | `node research/ferramentas/validar.js` | `[RESEARCH] PASSOU: 6471 documentos, 6471 IDs, 1 aviso(s)`, exit 0; o aviso e `OP-770 ... mudou fora do protocolo` (arquivo de outro ator), zero erros |
| suite | `npm test` (inicio `2026-09-24T20:56:11Z`) | `tests 369`, `pass 361`, `fail 0`, `cancelled 0`, `skipped 8` |

A suite base terminou com **exit 1** mesmo com `fail 0`: o guarda de `test/run.js` acusou
`research/projecoes/fila-oportunidades.md` e `research/projecoes/fila-zeladoria.md` como
*reescritas durante a suite*. A propria mensagem lista duas causas, uma delas "outro agente
regenerou a projecao de verdade enquanto a suite rodava"; havia outros atores ativos na mesma
hora (a ordem do despertar lista leases vivas de `agente-2` e `agente-3`). Nao restaurei nada
(nao faco `git checkout`) e a corrida **depois** (secao 3) terminou com exit 0 sem o aviso — o
que e compativel com a segunda causa, mas nao a prova: registro como limite, nao como
diagnostico.

## 2. O teste, rodado SEM o conserto (criterio de morte 1)

Teste novo em `research/testes/operacao.test.js`, logo depois do teste de `OP-571`, com o
titulo `OP-716: reentrega que volta por bloqueada pula CODIGO_SEM_INTERFACE so para o .js
byte-identico ao do ultimo resultado_entregue`. Raiz temporaria (`temporaryRoot`, sobre
`fs.mkdtempSync`), tarefa sintetica `T-716`, e a maquina real — nenhum evento forjado a mao:

1. primeira entrega com `medir.js` sem interface → **tem de** barrar (`CODIGO_SEM_INTERFACE`);
2. entrega com interface → revisao → `devolvida` com o byte sem interface (o mesmo proxy de
   codigo anterior ao portao que o teste de `OP-571` usa e justifica) → reentrega isenta por
   `OP-571`. Este e o ultimo `resultado_entregue`, e o que ele contem e o byte sem interface;
3. a volta **por bloqueio**: `em_revisao → bloqueada (--oportunidade OP-716) →
   contexto_pendente → montando_contexto → contexto_pronto → reivindicada → executando` —
   nenhum `devolvida` no caminho, que e o caso de `T-092`;
4. sonda `--dry-run` da reentrega com o `.js` byte-identico → **tem de** passar;
5. `.js` alterado → **tem de** barrar; `.js` novo (`novo.js`) sem interface ao lado do
   byte-identico → **tem de** barrar, e a mensagem tem de nomear `novo.js`;
6. reentrega real com o byte-identico → passa, o `.js` sai intocado, e o evento grava
   `outbox_codigo_sha256 = medir.js=<sha256>`, que sobrevive ao round-trip pelo disco.

A sonda do passo 4 vem antes dos passos que barram de proposito: e ela a primeira asercao que o
codigo antigo reprova, entao a falha **antes** cai exatamente no caso que o criterio 1 nomeia.

Comando: `node --test --test-name-pattern "OP-716" research/testes/operacao.test.js`, com
`tarefas.js` ainda no blob `748784bf…`:

```
✖ OP-716: reentrega que volta por bloqueada pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao do ultimo resultado_entregue (712.8865ms)
  Error: medir.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
      at validateDeliveryReady (...research\ferramentas\tarefas.js:244:15)
      at transitionTask (...research\ferramentas\tarefas.js:1201:42)
      at TestContext.<anonymous> (...research\testes\operacao.test.js:3102:23)
    code: 'CODIGO_SEM_INTERFACE'
ℹ tests 1   ℹ pass 0   ℹ fail 1
```

A linha `operacao.test.js:3102` e a chamada da sonda do passo 4. **Criterio 1 nao dispara**: o
teste reproduz `CODIGO_SEM_INTERFACE` na reentrega byte-identica que volta por bloqueio.

## 3. O conserto e as corridas DEPOIS

**Escolha entre (a) e (b) de OP-716: (a).** A fotografia de `outbox/codigo` passa a ser gravada
tambem no evento de `resultado_entregue` (a mesma funcao `manifestoCodigoOutbox`, mesma chave
`outbox_codigo_sha256`, ja na allowlist de chaves de evento). Na reentrega, a referencia e:

- a da devolucao pendente, se houver e tiver fotografia (comportamento de `OP-571`, intacto);
- senao, a do **ultimo** `resultado_entregue` desta tarefa — e so dele. Se esse evento nao
  gravou fotografia, a funcao devolve vazio e **nao** procura uma mais antiga: o que esta
  pinado e o que a tarefa entregou por ultimo;
- sem `resultado_entregue` anterior (primeira entrega), vazio: portao cheio.

Por que (a) e nao (b): (b) exigiria uma fonte fora do ledger da tarefa (o git, por exemplo) e
acoplaria o portao a historia do repositorio. (a) so le o ledger hash-encadeado que a propria
maquina escreve, e o byte que entra na fotografia de um `resultado_entregue` ou passou pelo
portao naquela entrega ou herdou a isencao de uma fotografia anterior — nunca e byte que nao
tenha sido entregue antes. O custo de (a) esta na secao 5.

Codigo: nova funcao `fotografiaDeReferencia(eventos, devolucao)` logo apos `devolucaoPendente`;
`transitionTask` passa o resultado dela a `validateDeliveryReady`; a linha que calcula
`outboxCodigoSha256` inclui `status === "resultado_entregue"`. Comentarios citando `OP-716` nos
tres pontos e no comentario do portao. Diff: `git diff 9e7cf837 f4effb8c --
research/ferramentas/tarefas.js` → `+36/-3` na contagem de `git diff --stat` (as edicoes foram
capturadas pelo autocommit `f4effb8c`, do hook Stop; eu nao fiz commit).

| o que | comando | saida |
|---|---|---|
| teste novo + vizinhos | `node --test --test-name-pattern "OP-716\|OP-571\|OP-482" research/testes/operacao.test.js` | `tests 3`, `pass 3`, `fail 0`, exit 0 |
| suite | `npm test` | `tests 370`, `pass 362`, `fail 0`, `cancelled 0`, `skipped 8`, exit 0 |
| validador | `node research/ferramentas/validar.js` | `[RESEARCH] PASSOU: 6486 documentos, 6486 IDs, 3 aviso(s)`, exit 0; zero erros |
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`, exit 0 |
| blob depois | `git hash-object ...` | `tarefas.js` `9950a31933a6cd0c6302087fbd883255d699e740`; `operacao.test.js` `7caa09503041a5df962f2dcb422ea5851eb22d88` |
| sha256 depois (LF, `tr -d '\r' \| sha256sum`) | idem | `tarefas.js` `1d67471db90dfbe9baf30436a3f00e8cccc71ac2b7917ef91a11569a5ecd092f`; `operacao.test.js` `20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba` |

Criterios de morte, um por um:

- **(2)** a reentrega byte-identica passa; `.js` alterado e `.js` novo barram com
  `CODIGO_SEM_INTERFACE` nomeando o arquivo; a primeira entrega barra. Nao dispara.
- **(3)** `370 = 369 + 1` (o unico teste novo), `fail 0`. Nao dispara.
- **(4)** zero erros antes e depois. Os avisos mudaram de 1 para 3, e nenhum e desta tarefa:
  antes `OP-770`; depois `OP-771`, `OP-772` e `Z-080`, todos "mudou fora do protocolo", arquivos
  criados por outros atores durante a rodada. Nao dispara.
- **(5)** catraca `PASSOU` antes e depois. As duas linhas ancoradas, conferidas com `grep -nF`
  na copia congelada do bundle e no arquivo vivo: o `require("./catraca-normativa.js")` e a
  linha 22 nos dois, texto identico; `exigirQuorumNivel3(root, id, current.events, previous,
  status, atorEfetivo);` tem o mesmo texto (linha 1317 antes, 1346 depois — deslocada pelas 29
  linhas inseridas acima dela, texto intocado). Nao dispara.
- **(6)** so pode ser medido em `concluida`, por quem integra. Hoje:
  `catraca-normativa.js quorum --id T-194` → `linhagens com papel=0`, `NAO ATINGIDO`, como
  esperado antes de qualquer julgamento.

## 4. O que a entrega NAO mediu

- nao rodei o portao contra nenhuma tarefa real; o teste e sintetico, e o "codigo anterior ao
  portao" e o mesmo proxy do teste de `OP-571` (byte escrito antes de `devolvida`), nao uma
  cadeia historica real;
- nao medi o efeito de a chave `outbox_codigo_sha256` aparecer agora em todo
  `resultado_entregue` com `.js` na outbox sobre consumidores fora da suite (painel, projecoes,
  `revisao-critica.js`). A suite inteira passa, e esse e o limite do que afirmo;
- a outra tarefa com volta por bloqueio e `.js` pre-portao, se existir alem de `T-092`, nao foi
  procurada.

## 5. `T-092` passaria a reentregar? **Nao.**

Leitura dos 21 eventos de `T-092` congelados no bundle
(`grep -l '^outbox_codigo_sha256:' bundle/arquivos/research/tarefas/T-092/eventos/*.md | wc -l`
→ `0`): nenhum evento tem fotografia. O ultimo `resultado_entregue` e o evento `000010`
(`executando → resultado_entregue`, 2026-08-26), anterior a `OP-571` e a este conserto; nao ha
`devolvida` na cadeia. Com o conserto, `fotografiaDeReferencia` devolve vazio para essa cadeia e
o portao roda cheio sobre `fracao_por_escala.js` e `patch_divergencia_ap.js`, exatamente como
antes. Leitura de codigo, nao execucao: nao transicionei nem sondei `T-092`, que a tarefa manda
nao tocar.

Isto e o custo declarado da opcao (a): ela vale para toda volta de entrega feita **depois** do
conserto e nao alcanca cadeia gravada antes dele. Destravar `T-092` pede uma decisao sobre a
opcao (b) — outra fonte de fotografia que nao seja prosa — ou uma via de gravacao unica
autorizada para cadeias antigas. Isso e escopo novo, e esta proposto como oportunidade em
`outbox/propostas.md`, nao feito aqui.

## 6. A estrutura abstrata se aplica a outra frente?

**Sim, dentro da plataforma:** "isencao que so le a fotografia de um dos caminhos de volta" e o
mesmo formato de `DEVOLUCAO_SEM_CONSERTO`/`outbox_markdown_sha256`, que tambem so sao gravados em
`devolvida`. Candidato: conferir se alguma guarda da reentrega depende de fotografia que a volta
por bloqueio nao grava. Custo: uma leitura de `transitionTask` e um teste por guarda. Risco de
falsa analogia: aquelas guardas existem **para** a devolucao (comparam conserto contra o defeito
devolvido), e na volta por bloqueio podem simplesmente nao se aplicar. E hipotese, nao achado.
