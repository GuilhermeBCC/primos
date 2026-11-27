---
id: RES-T-305
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# RES-T-305 — allowlist da outbox derivada do contrato (OP-1010), E3.7/E3.8 sem .git (OP-1012), celula() escapa a barra (Z-107)

Executor: `executor-t305`. Estado de execução: `passou` — os 3 itens têm diff, teste e prova na cópia; o critério de morte **não disparou** em nenhum. Rigor: R2 (ensaio em cópia fora do repositório, duas situações de `.git`, contra-prova com as ferramentas originais). Nada foi escrito no repositório fora desta `outbox/`; quem aplica os diffs é o `revisor-integrador`. `validar.js`, AGENTS, README, MANIFESTO, OBJETIVOS e C-113 não foram tocados.

Instrumento: `codigo/ensaio-t305.js` (`sha256` LF `4fce44934982f3e0957ef05ca4f4d3a96346f97de87d7065d3c4c376fae95ebe`). Node v26.7.0, git 2.47.1.windows.2, win32. Cópia com `.git`: `git ls-files` (saida literal de `ensaio-t305.js preparar`: `{"clonou":true,"rastreados":28031,"copiados":28022}`) + `git clone --local --no-checkout`; cópia sem `.git`: a mesma árvore, 28022 arquivos, sem a pasta `.git` (`tabelas/ensaio-t305.saida.txt`). Os diffs foram gerados contra o disco do repositório (que tem T-304 aplicada e não commitada em `projetar-espinha.js` e `claims-nativos.test.js`) e `git apply --check` passa nos cinco contra o repositório.

## 0. Medição da catraca (`tabelas/medicao-catraca.txt`)

`ARQUIVOS_N3` de `catraca-normativa.js` tem 6 arquivos e `research/ferramentas/montar-contexto.js` **não** está nele (`includes` = false) nem em `ARQUIVOS_ANCORADOS` (false). Controle positivo: `validar.js` está em `ARQUIVOS_N3` (true). `git grep -c "montar-contexto"` na catraca: status 1, zero ocorrências. O item 1 **segue**.

## 1. Item 1 — OP-1010: allowlist derivada do contrato (`tabelas/montar-contexto.diff.txt`, +35 −2, `sha256` LF `f792d0adc3ce6d3d8fd34e91c2f68a39625c3f55181254c9146aa34fca389efa`)

**Medido antes.** `planContext` usa `options.outbox || ["resultado.md"]` (linha 981) e o opcional vinha só de `saidasDoPapel` + `companheirosDeLog`; nenhum nome do contrato entrava (RC-T-301 A7). Os contratos de T-299 e T-301 nomeiam `prova.md`/`evidencia.md` **em prosa** e o de T-300 em `` `outbox/evidencia.md` `` (`Grep` em `research/tarefas/*/tarefa.md`).

**Mudança.** Função nova `saidasDoContrato(corpoDaTarefa)`, exportada, chamada em `planContext`. Vocabulário fechado, lido só de `## Objetivo` e `## Instrucoes` do `tarefa.md` (que `taskContractDigest` autentica e o executor não escreve): (a) token entre crases `` `outbox/<caminho>` `` que passa por `validOutboxPolicy` e termina em nome com extensão, sem espaço, vírgula, parêntese nem dois-pontos, e não é `MANIFESTO.md`; (b) os nomes bare `prova.md` e `evidencia.md`, só como palavra inteira, nunca depois de `/`, `.` ou `-` nem seguidos de `.letra`. Tudo entra como **opcional**: pode ser escrito, e a entrega continua cobrando só o que `--outbox` declara (padrão `resultado.md`). Nenhum caminho livre: `..`, absoluto, `**`, `*.md` sem diretório, `outbox/codigo` (diretório) e `MANIFESTO.md` ficam de fora.

**Testes** (`tabelas/montar-contexto.test.diff.txt`, +62, em `research/testes/montar-contexto.test.js`): `saidasDoContrato` com contrato de claim → `["evidencia.md","prova.md"]`, pesquisa simples → `[]`, `outbox/` entre crases, seção fora de Objetivo/Instruções ignorada; 18 ataques de caminho e 9 de prosa → `[]`; `planContext`+`mountContext` com tarefa fictícia de claim (`prova.md`, `evidencia.md`, `propostas.md` opcionais, `validateOutboxWrite` aceita; `extra.md`, `../fora.md`, `prova.md.bak`, `dados/prova.md` negados; só `resultado.md` obrigatório) e com tarefa de pesquisa simples (`prova.md` negado). Prova no ensaio (`tabelas/allowlist-planos.txt`): 5 casos, 0 falha, incluindo os ataques. **Contra-prova** (`tabelas/testes-novos-contra-original.txt`): com `montar-contexto.js` e `projetar-espinha.js` ORIGINAIS na cópia, os 4 testes novos dos itens 1 e 3 dão `pass 0 fail 4`.

## 2. Item 2 — OP-1012: E3.7/E3.8 sem `.git` (`tabelas/frente-cientifica.test.diff.txt`, +28, `sha256` LF `a7b1648d14e89daaa31d1223c050a705902854372dc94afba0ee878d66494e59`)

**Medido antes** (`tabelas/e37-e38-base-*.txt`, testes originais): cópia com `.git`: `tests 8 pass 8 fail 0`; cópia sem `.git`: `pass 6 fail 2` (E3.7 e E3.8).

**Mudança.** `TEM_GIT = fs.existsSync(path.join(PROJECT_ROOT, ".git"))` e `pularSemGit(t, temGit = TEM_GIT)`, que chama `t.skip(<motivo escrito>)`; E3.7 e E3.8 começam com `if (pularSemGit(t)) return;`. O salto depende só de a **pasta** não ter `.git`: com `.git` e commit-base ausente o `assert.equal` de `prepararComparacao` segue falhando alto. A comparação antes/depois não foi enfraquecida.

**Prova nas duas situações** (`tabelas/e37-e38-copia-com-git.txt`, `tabelas/e37-e38-copia-sem-git.txt`; comando `node --test --test-name-pattern "T-174 E3" research/testes/frente-cientifica.test.js`): com `.git` clonado `tests 8 pass 8 fail 0 skipped 0` (E3.7 e E3.8 rodam e passam); sem `.git` `tests 8 pass 6 fail 0 skipped 2`, e as duas linhas `﹣` trazem o motivo: "sem …\.git: copia do repositorio sem historico, e `git show 31a9b3fc:…` nao tem de onde ler (OP-1012)". Teste novo `T-305 OP-1012` confere o salto e o motivo com um `t` falso.

## 3. Item 3 — Z-107: `celula()` escapa a barra (`tabelas/projetar-espinha.diff.txt`, +4 −1, `sha256` LF `e4aab7574026ccf54beb0dfb29ad515c10d7952dd00388ded8553aa8420fbb4a`; `tabelas/claims-nativos.test.diff.txt`, +39 −2, `ba590abb0c5b0dc3ccf9d63aabcb77e66ff13809afda9d141724ade2e963b529`)

`celula()` ganha `.replace(/\\/g, "\\\\")` **antes** de `.replace(/\|/g, "\\|")`. Medido (`tabelas/espinha-celula.txt`): valor `a\|b`: célula ANTERIOR `a\\|b`, 9 pedaços no divisor lookbehind e **10** no divisor que consome o par; célula NOVA `a\\\|b`, 9 nos dois. Os outros quatro valores (`a|b`, `fim\`, `a\\|b`, `abc`) dão 9 nos dois divisores.

Teste: `dividirConsumindoPar` substitui `split(/(?<!\\)\|/)` no teste de contagem existente; teste novo `T-305 Z-107` com o ataque `a\|b`, o controle negativo (a `celula` antiga embutida dá 10 no divisor novo e 9 no antigo, ou seja o divisor antigo era cego) e as células esperadas. O teste antigo (`apoiado \| confirmado`) segue passando.

## 4. `npm test` na cópia com `.git` (`tabelas/npm-test-t305.txt`, log completo `tabelas/npm-test-t305.completa.log`)

`node test/run.js` com os 5 diffs aplicados: **tests 557, pass 548, fail 0, skipped 9**, exit 0, parede conforme a terceira linha de `tabelas/npm-test-t305.txt` [relato: a saida do `ensaio-t305.js npmtest`, em segundos] (maquina em carga; sem `cpu/parede` medida). 557 = 552 da base de T-304 + 5 testes novos; os 9 pulados são os mesmos de antes.

## 5. Critério de morte

**Não disparou** em nenhum item: nenhum item precisou afrouxar a allowlist para caminho arbitrário (ataques → `[]`) e E3.7/E3.8 rodam no checkout com `.git` (8 de 8, 0 pulados).

## 6. Anomalias e limites

- O `npm test` da cópia **sem** `.git` não foi rodado inteiro; só E3 (a propriedade do item 2). Outros testes da suíte que dependam de `.git` não foram medidos.
- Item 1: o nome em prosa só reconhece `prova.md` e `evidencia.md`; outro entregável em prosa continua exigindo `--outbox` ou `` `outbox/…` ``. Os nomes derivados são opcionais (proposta em `propostas.md`).
- O validador `validar.js` e `operacao.test.js` (exclusões da montagem) só foram exercitados pelo `npm test`.

## 7. Escopo: uma busca fora do bundle

Depois do congelamento fiz **uma** busca fora do bundle (`Grep` de `replace\(/\\\|/g` em `research/ferramentas/*.js`, 41 arquivos, controle positivo `projetar-espinha.js:91`) para dimensionar a família do defeito de Z-107. Nada foi alterado por ela; só gerou a primeira proposta (`historico.js:62`, `montar-contexto.js:995`). Declaro como desvio da §10 do papel.

## 8. Transferência

A estrutura abstrata aplica-se a outra frente? **sim**: "escape que só trata um metacaractere sem tratar o escape do próprio escape" reaparece em `historico.js:62` e `montar-contexto.js:995` (hipótese, não medida; custo: um teste com `a\|b` em cada; risco de falsa analogia: o valor real dessas células pode nunca conter barra).
