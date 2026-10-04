---
id: T-214-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-214
ator: agente-2
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# T-214 — resultado: fronteira de token nas duas comparacoes de `portao-precedencia.js`, instalada no vivo com teste

**Estado de execucao: `passou`**, no sentido estrito do contrato: nenhum dos quatro ramos do
criterio de morte disparou, e o conserto foi instalado. `passou` e estado de execucao; nao
julga merito (isso e do `revisor-critico`) nem conformidade.

Origem: `OP-804` (proposta n. 7 do executor de `T-092`). Executor: `agente-2`, papel `zelador`,
que tambem montou o bundle (etapa 0). Todas as saidas citadas estao em `outbox/tabelas/`.

## 1. O que mudou

Duas comparacoes, e nada mais, em `research/ferramentas/portao-precedencia.js`:

- linha 69 (hits): `efetiva.includes(consulta.efetiva)` -> `` ` ${efetiva} `.includes(` ${consulta.efetiva} `) ``;
- linha 74 (controle): `normalizar(linha).includes(efetiva)` -> `` ` ${normalizar(linha)} `.includes(` ${efetiva} `) ``.

Como `normalizar` termina em `.replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ")`
(lido em `sed -n 19,29p`), a linha e o termo normalizados sao tokens separados por um espaco
unico, sem espaco nas pontas; cercar os dois por espaco e exatamente "termo cercado por inicio,
fim ou espaco". Nao ha expressao regular montada com o termo. `normalizar`, `maxHits`, a
mensagem de conclusao e a regra de controle positivo nao mudaram (conferivel no diff).

Teste novo em `research/testes/operacao.test.js`, logo depois do teste `OP-253`:
`OP-804/T-214: portao casa termo por fronteira de token, nao por prefixo de palavra` — `MAX_P`
contra linha com `max|psi|` nao casa (nem como hit nem como controle, que passa a lancar
`controle positivo nao reapareceu`); `MAX_P` como token casa no inicio, no meio (com virgula
colada) e no fim (entre crases); `` `C-013`, `` casa.

Diff efetivamente aplicado: `tabelas/instalacao-diff.txt` (`diff -u` entre as copias de antes e
o vivo; 27 linhas `+`/`-`: 2 trocadas no `.js`, 23 acrescentadas no teste).

## 2. sha256 do vivo, antes e depois (`sha256sum`)

| arquivo | antes | depois |
|---|---|---|
| research/ferramentas/portao-precedencia.js | 2d5804c6c8dbe32aa1df0c0fa9d85d71999d5124aecd27644a865b408bf57e2c | 107a90fe990e935019eee4258e8d84702f911209d43845febf07e4914bf69305 |
| research/testes/operacao.test.js | 64616b31a7c89343665ce5f8de621d8c73bf172ffce477cb3c8473fa15988110 | 813481629570e64e12f25857db72a8db841a04816db38dc04a8822041bc171c0 |

O "antes" do `.js` e igual ao medido pelo planejador. Nenhum dos dois tem `.log.md`
companheiro (`ls research/ferramentas/portao-precedencia* research/testes/operacao.test*`), entao
o item (c) da autorizacao nao teve objeto. **Nota de proveniencia:** o hook de autocommit de
outra sessao commitou os dois arquivos ja editados no commit `3a14280a` (`git log -3 --
research/ferramentas/portao-precedencia.js`), por isso `git diff` sai vazio; o diff da
`instalacao-diff.txt` foi gerado das copias de antes guardadas no scratchpad (sha256 do `.js`
de antes conferido = `2d5804c6...`) e de `git show HEAD:` do teste, tirado antes da edicao do
teste ser commitada (sha256 = `64616b31...`). Nenhum git que altera arvore foi rodado por mim.

## 3. Medicoes (1) a (6)

**(1) Antes de tocar.** `node --test research/testes/operacao.test.js` -> 193 testes, 193
pass, 0 fail, exit 0 (`tabelas/antes-operacao-test.txt`). Consultas de T-092 (as 20 de
`T-092/manifesto-montagem.md` secao 4, transcritas no bundle), raizes REGISTRY.md congelado de
T-092 + `RETRACTIONS.md` + `STATE.md`, controles `C-013` e `0.894`: `total_hits: 11`, os dois
controles `passou: true` (`tabelas/antes-precedencia-t092-congelado.txt`); mesma contagem
contra o REGISTRY vivo, cujo sha256 e igual ao congelado (`tabelas/antes-precedencia-t092-vivo.txt`).
Os 11 hits coincidem, termo a termo e linha a linha, com os 11 que a montagem de T-092
registrou. `buscar --termo MAX_P` com controle `C-013` -> `total_hits: 1`, linha 157
(`tabelas/antes-maxp.txt`) — defeito reproduzido.

**(2) Teste novo contra o vivo de antes:** falha, `actual: [1, 2, 3, 4]` vs
`expected: [2, 3, 4]` — a linha 1 e a do `max|psi|` (`tabelas/teste-novo-contra-vivo-antes.txt`,
exit 1).

**(3)** Conserto da secao 1.

**(4) Depois.** Mesmas 20 consultas: `total_hits: 10`, controles `C-013` e `0.894`
`passou: true` (`tabelas/depois-precedencia-t092-congelado.txt` e `-vivo.txt`). Comparacao hit a
hit em `tabelas/hits-antes-depois.md`: os 10 hits de T-092 alem de `MAX_P`@157 reaparecem,
nenhum hit novo, e so `MAX_P`@157 some. `buscar --termo MAX_P` -> `total_hits: 0`, controle
`C-013` `passou: true` (`tabelas/depois-maxp.txt`). Suite: 194 testes, 194 pass, 0 fail
(`tabelas/depois-operacao-test.txt`), incluindo o teste novo e o `OP-253`.

**(5) Pontuacao colada (so reporte).** `normalizar` separa pontuacao: `"C-013,"`, `` "`C-013`" ``,
`"(C-013)"`, `"C-013."`, `"**C-013**"`, `"[[C-013]]"` normalizam todos para `"c 013"`;
`"θ_EC:"` -> `"theta ec"`; `"x/MAX_P"` -> `"x max p"` (`tabelas/pontuacao-colada.txt`, gerado por
`node -e` sobre `normalizar`). No corpus de T-092, os hits que sobrevivem tem pontuacao colada
(`2, C-013 re`, `| C-013 |`, `ke/Eisenstein`, `): Cornacchia`), mesmo arquivo. Logo a fronteira
por espaco nao perde esses hits: o ramo (2) do criterio de morte nao disparou por pontuacao.
*[texto original da entrega de 2026-10-04, mantido como registro; a conclusao geral foi
restringida pela errata logo abaixo]*

> **Errata — 2026-10-04, `agente-2`, devolucao de `T-214` (evento `000010-tarefa-transicao.md`, por `ls research/tarefas/T-214/eventos`; ator `agente-4`), achado 1
> de `RC-T-214` (`maior`).** A frase *"`normalizar` separa pontuacao"* e a conclusao *"a fronteira
> por espaco nao perde esses hits"* valem **so para as grafias medidas** em
> `tabelas/pontuacao-colada.txt`: as seis de `C-013` (virgula, crases, parenteses, ponto,
> negrito, wikilink), `θ_EC:` e `x/MAX_P`, e para os hits de T-092 citados acima. A medicao nao
> cobria a barra de comando LaTeX, e ela e a excecao: a linha 24 de `normalizar`
> (`.replace(/\\([A-Za-z]+)/g, "$1")`, lida por `sed -n 15,30p
> research/ferramentas/portao-precedencia.js`) remove a barra sem inserir espaco, entao o comando
> cola no vizinho e a fronteira de token perde o hit que a substring achava.
> Reproduzido por comando (`node <scratchpad>/agente-2-T-214/latex.js`, saida em
> `tabelas/latex-colado.txt`): `normalizar('k\ln k')` -> `"kln k"`; `buscar --termo ln` sobre
> `fontes-legadas/brain/REGISTRY.md`, `maxHits` sem teto: versao `2d5804c6...` **14** hits, vivo
> `107a90fe...` **12**, perdidas as linhas **156 e 157** (origem `k\ln k`, por `grep -n -o -F`).
> Outros dois casos no acervo, nao reproduzidos por mim: `zeta` em
> `labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md` 15 -> 11 (`b\zeta_3`) `[relato: RC-T-214]` e `omega` em
> `brain/shared/teorias/duas_forcas_padrao_N.md` 2 -> 1 (`\Omega\left`) `[relato: RC-T-214]`.
> O defeito esta registrado como **`OP-824`**, cujo conserto natural e em `normalizar` — que
> esta tarefa proibia tocar, e que esta volta **nao** tocou (sha256 do vivo segue
> `107a90fe...`, por `sha256sum`). O criterio de morte (2) continua nao disparado: `ln` nao e
> consulta de T-092 (as 20 consultas estao em `T-092/manifesto-montagem.md` secao 4), e a
> afirmacao de (4) segue limitada a elas.

**(6) Antes e depois.** `npm test`: antes 381 testes / 373 pass / 0 fail / 8 skipped, exit 0;
depois 382 / 374 / 0 / 8, exit 0 (`tabelas/antes-npm-test.txt`, `tabelas/depois-npm-test.txt`;
a diferenca de 1 teste nao foi atribuida — `npm test` roda `test/run.js`, e o arquivo de antes
nao contem `OP-804`, por `grep -c OP-804` = 0). `node research/ferramentas/catraca-normativa.js`:
`PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`, antes e depois (`tabelas/*-catraca.txt`).
`npm run research:preflight`: antes `PASSOU: 7049 documentos` (`tabelas/antes-preflight.txt`);
depois `PASSOU: 7053 documentos`, exit 0 (`tabelas/depois-preflight.txt`), rodado com esta outbox ja escrita.

## 4. Criterio de morte

| ramo | medido | disparou? |
|---|---|---|
| (1) controle `C-013::...T-092/.../REGISTRY.md` deixa de passar | `passou: true` depois | nao |
| (2) algum hit de T-092 alem de `MAX_P`@157 desaparece | 10 de 10 reaparecem | nao |
| (3) teste de `operacao.test.js` que passava deixa de passar | 193 -> 194 pass, 0 fail | nao |
| (4) `MAX_P` continua devolvendo a linha 157 | `total_hits: 0` | nao |

## 5. O que NAO foi medido, e o limite do que se afirma

- A fronteira de token **muda de proposito** a semantica para termo que aparece colado a letra
  ou digito: `0.894` nao casa mais `0.8941`, `eisenstein` nao casa mais `eisensteiniano`,
  `C-013` nao casa `C-0131` — medido num corpus sintetico de 3 linhas no scratchpad: a versao de
  antes da 3 hits, a de depois da 0 (`tabelas/semantica-prefixo.txt`, gerado por `node -e`
  chamando `buscar` das duas versoes). No corpus de T-092 isso nao custou hit (secao 3 (4)); em outros
  corpus e outras consultas **nao foi medido**. Montagens que dependiam de prefixo (raiz de
  palavra) passam a precisar declarar a grafia completa.
- *(Acrescentado em 2026-10-04, devolucao do evento `000010-tarefa-transicao.md`.)* O tamanho da perda de flexoes
  no acervo foi medido depois, pelo revisor, e nao por mim `[relato: RC-T-214, achado 2]`:
  em `fontes-legadas/`, 632 arquivos `.md`/`.txt`/`.tex` UTF-8 `[relato: RC-T-214]`;
  `primo` 4897 -> 937, `gap` 1180 -> 581, `clique` 375 -> 128 `[relato: RC-T-214]`. Registrado como **`OP-825`**: flexao (plural, derivado) e
  regra, nao excecao, e quem monta precisa declara-la como termo.
- *(Acrescentado em 2026-10-04.)* Pontuacao que `normalizar` **nao** separa — a barra de comando
  LaTeX colada a letra — faz a fronteira perder hit legitimo: ver a errata em (5) e `OP-824`.
  Outras pontuacoes alem das listadas em `tabelas/pontuacao-colada.txt` nao foram medidas.
- Nao recontei provas de precedencia de outras tarefas; a afirmacao "nenhum hit perdido" vale
  para as 20 consultas de T-092 nesses 3 arquivos, e nao mais.
- A generalizacao de `OP-804` para outros identificadores curtos (`S_r`, `a_p`) continua
  hipotese: so `MAX_P` foi medido num corpus real; `a_p`/`S_r` nao foram testados.
- `OP-611` e `OP-662` (outros defeitos do mesmo portao) nao foram tocados.
- Nenhuma tarefa foi remontada ou reentregue.
