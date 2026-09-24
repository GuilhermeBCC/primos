---
id: T-192-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-192
ator: agente-4
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# T-192 — resultado: `validar.js` deixa de conferir wikilink em arquivo append-only (OP-755)

Executor: `agente-4`, papel `agente-cientifico`. O conserto segue o que a Decisao de `OP-755`
nomeou, copiada em `bundle/instrucoes.md`. Horas em UTC. Saidas brutas das rodadas ficaram no
scratchpad da sessao; as que cabem na allowlist estao em `outbox/tabelas/`.

## 0. Declaracao sobre o bundle (para a pergunta 10 do critico)

O evento 4 (`contexto_pronto`) diz que as fontes manuais entraram no bundle. **Isso esta
errado.** As 11 linhas manuais do manifesto de montagem (`validar.js`, `nucleo.test.js`,
`catraca-normativa.js`, `package.json`, `OP-755` e os quatro append-only) foram escritas com
id de entidade inventado (`T192-*`) em vez do `id` de front matter/`research-meta` do arquivo.
Por isso `montar-contexto.js build` as mandou para `Referencias nao resolvidas` (conferido em
`bundle/prova-contexto.md`, linhas 77-98). O erro foi declarado no motivo do evento 5
(`reivindicada`), antes de qualquer medicao. O bundle nao foi reaberto. O contexto que decide
o conserto, a Decisao de `OP-755`, esta inteiro em `instrucoes.md`. `validar.js` e
`nucleo.test.js` sao o objeto editado, lidos ao vivo para serem editados, como em `T-183`, cujo
bundle tambem nao continha `tarefas.js`.

## 1. Passo 0 — bases antes de editar

| medida | comando | resultado |
|---|---|---|
| mudanca alheia nos alvos | `git status --short research/ferramentas/validar.js research/testes/nucleo.test.js` | vazio (nenhuma) |
| validar.js | `node research/ferramentas/validar.js` | exit 1, `[RESEARCH] FALHOU (5 erro(s))`, os 5 sao `Wikilink nao resolvido`: OP-755.log.md (2), T-179/eventos/000004, Z-076.log.md, Z-077.log.md; nenhum outro erro |
| preflight | `npm run research:preflight` | exit 1, a mesma lista de 5 |
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | exit 0, `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos` |
| npm test | `npm test` | exit 0; `tests 368`, `pass 360`, `fail 0`, `skipped 8`; zero ocorrencias de `OP-755` na saida, entao o teste novo nao estava nessa base |

## 2. Teste novo, antes do conserto

`research/testes/nucleo.test.js`, `test("OP-755: ...")`, hoje na linha 712. Ele esta modelado no
teste de `OP-120`/`OP-465`. Numa raiz temporaria, grava o mesmo tipo de link quebrado em tres
portadores: `research/comum.md`, `research/tarefas/T-999/eventos/000001-tarefa-criada.md` e
`research/oportunidades/OP-999-teste.log.md`. O assert exige que so o link do comum seja
acusado. O documento comum funciona como controle positivo: a regra continua valendo ali.

Contra `validar.js` sem conserto:
`node --test --test-name-pattern="OP-755" research/testes/nucleo.test.js` terminou com **exit 1**.
Pelo diff do assert, os tres links foram acusados, e o esperado era so o do comum
(`outbox/tabelas/teste-op755-antes.txt`). A mesma combinacao existe no commit `5bae0982`. O
autocommit de outra sessao gravou ali o teste ja escrito. O `validar.js` desse commit tem
`sha256` `7f10fcfd...6559`, o mesmo da linha do manifesto de montagem, ou seja, e a versao sem
conserto (`git show 5bae0982:research/ferramentas/validar.js | sha256sum`). A falha anterior pode
ser regenerada a partir desse commit.

## 3. Conserto

`research/ferramentas/validar.js`, em `validateLinksAndBlocks`, no laco de resolucao
(linhas 530-537 hoje). Sao 7 linhas de comentario citando `OP-755` e a razao (append-only nao
tem canal de correcao) e uma linha de codigo:

```js
if (label.endsWith(".log.md") || /^research\/tarefas\/[^/]+\/eventos\//.test(label)) continue;
```

`label` e o caminho relativo a raiz com `/`. So a resolucao de wikilink, incluindo ancora de
block ID, e pulada. A varredura de block ID duplicado, no primeiro laco, nao mudou.
`git diff --stat research/ferramentas/validar.js` mostra `8 insertions(+)` e nenhuma remocao.
Nenhuma outra pasta foi isentada.

## 4. Depois do conserto

| medida | comando | resultado |
|---|---|---|
| teste novo | `node --test --test-name-pattern="OP-755" research/testes/nucleo.test.js` | exit 0, `pass 1`, `fail 0` (`outbox/tabelas/teste-op755-depois.txt`) |
| preflight | `npm run research:preflight` | **exit 0**, `[RESEARCH] PASSOU: 6381 documentos, 6381 IDs` |
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | exit 0, `PASSOU: 28 ancoras` |
| ancoras de validar.js | `grep -n` das duas linhas | linha 22 `const { conferirCatraca } = require("./catraca-normativa");`, linha 830 `conferirCatraca(projectRoot, issues);`; o texto nao mudou e so o numero da segunda linha andou (+8) |
| npm test | `npm test` | exit 0; `tests 369`, `pass 361`, `fail 0`, `skipped 8`, ou seja, a base de 368 mais 1 teste novo |
| quorum | `node research/ferramentas/catraca-normativa.js quorum --id T-192` | 1 linhagem com papel (`agente-4`, executor); critico e integrador AUSENTE; `NAO ATINGIDO`. Cabe as proximas etapas, nao a mim |

Criterio de morte, item por item: (1) nenhum dos cinco e acusado, porque o preflight passou;
(2) o teste falhou antes e passa depois, com o comum acusado e o evento e o `.log.md` nao;
(3) nenhum erro novo, zero erros; (4) zero fail, e 369 = 368 + 1; (5) a catraca deu PASSOU e o
texto das ancoras nao mudou; (6) fica em aberto, porque depende de critico e integrador
distintos.

## 5. O que nao foi medido e onde a afirmacao para

- **Custo declarado:** o unico wikilink real em `.log.md` que o planejador mediu
  (`research/oportunidades/agrupamentos/OP-001-120-causas-raiz.log.md:13`) deixou de ser
  conferido. Nao reconferi essa contagem de 5 em 4 arquivos. Ela vem do planejador, na OP.
- Nao medi quantos wikilinks existem hoje em todos os eventos e `.log.md`. A afirmacao cobre
  "o preflight passou", nao "nenhum link real ficou sem conferencia".
- Um evento fora de `research/tarefas/*/eventos/` (se existir outro portador de eventos) nao
  esta isento. Isso segue a OP e e intencional.
- A causa a montante, o titulo gravado verbatim no historico por `oportunidades.js` e
  `zeladoria.js`, continua viva e ficou fora do escopo.

## 6. Classificacao

Estado de execucao: **passou**, porque o criterio pre-registrado foi satisfeito nos itens 1 a 5.
O item 6 depende das revisoes. Rigor: R2 (teste de regressao com controle positivo, falha
anterior regeneravel por commit).

**A estrutura abstrata se aplica a outra frente?** Nao como pesquisa. A estrutura e "portao que
acusa erro em portador imutavel nao tem canal de correcao", e vale para qualquer outra regra de
`validar.js` que leia eventos ou `.log.md`. Isso e zeladoria de ferramenta, nao frente
cientifica.
