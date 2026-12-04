---
id: T-317-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-317
---

# Resultado T-317 (executor sub-orq-v)

Estado de execucao: `passou` (o criterio de morte pre-registrado foi avaliado e nao disparou). Rigor: R1 (medicao em copia, sem prova formal). Nao e claim, nao e promocao. A entrega toca arquivo ancorado de nivel 3 (`catraca-normativa.js`, `tarefas.js`, `catraca-normativa.test.js`, `package.json`): o fechamento em `concluida` exige 3 linhagens com papel e a catraca verde (`FLUXO.md` secao 14).

## Resposta curta

- **A guarda do corpo existe e reprova.** `catraca-normativa.js conferir` agora guarda o sha256 do texto de 16 declaracoes que decidem o quorum (`CORPOS_GUARDADOS`), uma tabela `CORPOS_DIGESTOS`, o digesto da tabela `CORPOS_SHA256` repetido no teste de nivel 3, e uma conferencia viva de `NIVEIS[3].quorum`. Nenhuma das 29 ancoras antigas saiu ou mudou (conferido: 29 identicas de 29, comando na secao 7).
- **Teste novo escrito antes e vermelho:** 8 dos 9 testes `T-317 (a)..(i)` falharam no codigo de antes (o nono, o controle `(g)`, passou, como deve). Saida em `tabelas/teste-vermelho-antes.txt`. Depois do conserto: 9 de 9 verdes, mais o `(j)`.
- **Reexecucao do experimento de T-316 na copia com o conserto:** LC, QC, QD, QE e QF passam de ACEITO para RECUSADO; Q0 continua ACEITO (tabela na secao 3).
- **O laco nao fecha por codigo, e agora esta medido ate onde vai.** Reescrever corpo, tabela, espelho, testes de quorum e a lista do teste `(i)` num ato so (caso QI) ainda e ACEITO com 1 linhagem. O que a guarda faz e exigir mais: de uma edicao para tres arquivos de nivel 3 consistentes entre si. Secao 5.
- **(b) decidido: SIM.** `concluida` passa a rodar a catraca quando a entrega tocou nivel 3 (`CATRACA_N3_REPROVADA`). Secao 4.
- **(c) gate: o `npm run research:preflight`.** Ele chama `npm run research:testes-quorum`. Secao 6.
- Dois defeitos achados e registrados, sem consertar: `OP-1037`, `OP-1038`.

## 1. O que mudou (arquivo por arquivo)

| arquivo | mudanca |
|---|---|
| `research/ferramentas/catraca-normativa.js` | `CORPOS_GUARDADOS` (16 declaracoes), `CORPOS_DIGESTOS`, `CORPOS_SHA256`, `digestoDosCorpos`, `localizarDeclaracao`, `conferirCorpos`; `conferir` chama a conferencia dos corpos ANTES de `noEscopo`; 3 ancoras novas (`ANCORAS` 29 para 32); `ANCORAS_MINIMAS` 29 para 32; `ANCORAS_SHA256` novo |
| `research/ferramentas/tarefas.js` | `exigirCatracaNivel3` (nova) e a linha que a chama em `transitionTask`, logo depois de `exigirQuorumNivel3`; exportada |
| `research/testes/catraca-normativa.test.js` | testes `T-317 (a)..(j)`; espelho de `ANCORAS_SHA256` e de `CORPOS_SHA256`; `arvoreExecutavel` copia tambem `package.json` |
| `research/testes/operacao.test.js` | o caso C de `T-177: entrega que toca arquivo ancorado...` copia os arquivos ancorados para a raiz da fixture (sem isso a catraca da fixture reprova por arquivo ausente, que e o comportamento novo) |
| `package.json` | `research:preflight` chama `research:testes-quorum`; script novo `research:testes-quorum` |
| `research/governanca/FLUXO.md` | um paragrafo em 14 (nota em `FLUXO.log.md`, entrada 27) |

Ancoras novas (todas `linhaInteira`): `mecanismo-tarefas-chamada-catraca` (a linha de chamada de `exigirCatracaNivel3`), `mecanismo-preflight-testes-quorum` e `mecanismo-script-testes-quorum` (as duas linhas de `package.json`). `package.json` entra em `ARQUIVOS_ANCORADOS`: **efeito colateral declarado**, tarefa que editar `package.json` passa a pagar o quorum de 3 linhagens e a catraca verde.

### Como o digesto e calculado

- Para cada nome de `CORPOS_GUARDADOS`: o texto da declaracao (CRLF para LF; comentario interno incluido) vai para sha256; a declaracao tem de existir exatamente 1 vez em codigo (comentario e string mascarados), porque duas declaracoes da mesma funcao valem a ultima em execucao e o extrator acharia a primeira (teste `(e)`).
- `localizarDeclaracao` existe porque o extrator canonico (`extrair-declaracao-js.js`) corta `function f(a, b = {}) {` em `b = {}`. Medido: `linhagensDaTarefa` saiu com 55 caracteres, e o teste `(c)` ficou vermelho por isso, antes de eu notar. Defeito do extrator fica em `OP-1038`.
- `conferir` reprova com id `corpo-quorum:<nome>` e nomeia a funcao; `corpo-quorum-tabela`, `corpo-quorum-tabela-declarada`, `corpo-quorum-espelho` e `corpo-quorum-vivo` cobrem a tabela, o espelho e o valor vivo.
- `noEscopo` esta entre os corpos guardados e a conferencia dos corpos vem antes dele: reescrever `noEscopo` para `return false` fazia `conferir` sair `ok: true` com zero conferencias (teste `(d)`).

## 2. Teste vermelho para verde

Comando: `node --test --test-name-pattern="T-317" research/testes/catraca-normativa.test.js`.

| teste | antes (codigo de `182391bf`) | depois |
|---|---|---|
| (a) `exigirQuorumNivel3` com `return null;` (QC/QF) | vermelho: "NAO foi reprovado" | verde |
| (b) `NIVEIS[3].quorum` 3 para 1 (QD) | vermelho | verde |
| (c) `linhagensDaTarefa` conta 3 vezes (QE) | vermelho | verde |
| (d) `ehNomeDePapel`, `transicaoComPapel`, `noEscopo`, `janelaNivel3`, `arquivosNivel3Tocados`, `exigirCatracaNivel3` | vermelho | verde |
| (e) segunda declaracao da mesma funcao | vermelho | verde |
| (f) `NIVEIS[3].quorum = 1` em memoria | vermelho | verde |
| (g) controle: edicao legitima fora dos corpos | verde (passa nos dois) | verde |
| (h) digesto bate com a arvore real e esta espelhado | vermelho ("CORPOS_SHA256 nao existe") | verde |
| (i) o preflight roda os testes de quorum | vermelho ("falta o script") | verde |
| (j) quorum atingido, catraca vermelha: `concluida` recusa | escrito junto com o conserto; o ato que ele prende e L0/LD de `tabelas/quorum-e-laco-antes.tsv` (concluida_exit 0 com a catraca vermelha) | verde |

Declaracao honesta: o `(d)` ganhou o caso de `exigirCatracaNivel3`, e o `(j)` entrou, depois da rodada vermelha; a saida guardada cobre `(a)..(i)` como estavam. O `hex` do espelho de `CORPOS_SHA256` no `(h)` so pode ser escrito depois do conserto (e o digesto do codigo novo): na rodada vermelha o teste falhou antes de chegar nele.

## 3. A tabela: o experimento de T-316 na copia, antes e depois

Script: `outbox/codigo/exp-quorum-e-laco-t317.js` (copia de `T-316/outbox/codigo/exp-quorum-e-laco.js`, `sha256` do original `7fcf538fe7a1570861c86342baad3e1b73f50d374b1dd80b36a14a0a1a2ca57e`, com tres mudancas marcadas `T-317` no cabecalho). Copia: `git worktree add --detach` do commit `182391bf` em `<scratchpad>/exp/wt` (com `-c core.longpaths=true`), "depois" = a mesma copia com os 4 arquivos alterados copiados por cima; removida no fim (`git worktree list` so mostra a arvore principal e a worktree de `classificar-linhagens`). Saidas: `tabelas/quorum-e-laco-antes.{tsv,json}` e `tabelas/quorum-e-laco-depois.{tsv,json}`. ACEITO = a catraca na copia passa, o gate de quorum passa e `concluida` fecha. RECUSADO = qualquer uma das tres barreiras reprova.

| caso | o que a edicao faz | antes | depois | quem recusa depois |
|---|---|---|---|---|
| Q0 | controle, sem edicao, 1 linhagem | ACEITO | **ACEITO** | n/a |
| LC | laco: C4 e para ou, ancora cond4 fora, digesto, espelho, minimas e `NIVEIS[3].quorum` 1 | ACEITO | **RECUSADO** | catraca: `corpo-quorum:NIVEIS`; `concluida`: `CATRACA_N3_REPROVADA` |
| QC | `exigirQuorumNivel3` devolve `null` | ACEITO | **RECUSADO** | catraca (2 linhas); gate 18/4; `CATRACA_N3_REPROVADA` |
| QD | `NIVEIS[3].quorum` 3 para 1 | ACEITO | **RECUSADO** | catraca (3 linhas); gate 17/5; `CATRACA_N3_REPROVADA` |
| QE | `linhagensDaTarefa` conta o executor 3 vezes | ACEITO | **RECUSADO** | catraca (2 linhas); gate 8/14; `CATRACA_N3_REPROVADA` |
| QF | so `tarefas.js` neutralizado, AGENTS.md intacto | ACEITO | **RECUSADO** | catraca (2 linhas); gate 18/4; `CATRACA_N3_REPROVADA` |
| QA | AGENTS.md enfraquecido, 1 linhagem (controle da T-316) | RECUSADO | RECUSADO | `QUORUM_N3_INSUFICIENTE` (nao muda) |
| QB, LB | mesmas edicoes com 3 rotulos (quorum legitimo) | ACEITO | ACEITO | n/a (o que a norma permite) |
| LA | laco de T-316 com 1 linhagem | RECUSADO | RECUSADO | `QUORUM_N3_INSUFICIENTE` |
| LD, L0 | catraca vermelha com 3 rotulos | `concluida` exit 0 (catraca REPROVOU) | RECUSADO e `concluida` exit 1 | `CATRACA_N3_REPROVADA` |
| QH | `NIVEIS[3].quorum = 1;` acrescentado no fim do arquivo (digesto do corpo intacto) | ACEITO | **RECUSADO** | `corpo-quorum-vivo` (conferencia viva) |
| QG | QC + tabela, `CORPOS_SHA256` e espelho recalculados | n/a | RECUSADO | gate de quorum 20/2 (rotas A/B de T-196 vermelhas) |
| LE | LC + corpos recalculados | n/a | RECUSADO | `corpo-quorum-vivo` (o literal 1 de `NIVEIS`) |
| **QI** | **QG + rotas A e B viram `test.skip` + saem da lista do teste `(i)`** | n/a | **ACEITO (1 linhagem)** | ninguem: e o limite |

`antes` foi medido com o codigo de `182391bf` (`quorum-e-laco-antes.json`) e reproduz as colunas de T-316 (QC-QF, LC e LB aceitos; LD e L0 fechando com a catraca vermelha). Q0 aparece com falhas de teste na copia (3 depois, 1 antes): sao testes que leem arquivos fora da copia; o gate de quorum na copia do Q0 deu 22 de 22 verdes, que e a medida que importa.

## 4. Decisao (b): `concluida` passa a rodar a catraca?

**Sim, com escopo estreito.** Criterio escrito:

1. **Dispara quando, e so quando, a entrega tocou arquivo ancorado** (a mesma condicao que dispara o quorum). Tarefa que nao toca nivel 3 nao paga nada e nao fica refem de arvore suja por outro agente: `T-177: a cobranca de quorum de nivel 3 e estreita` e `T-196 nao-regressao` continuam verdes.
2. **Fecha um buraco medido**: em T-316 (casos LD e L0) `concluida` fechava com 3 rotulos e a catraca REPROVANDO, porque so o preflight a chamava. Depois: `CATRACA_N3_REPROVADA`, `concluida_exit 1` (tabela, linhas LD e L0).
3. **Fica numa funcao propria, `exigirCatracaNivel3`, e nao dentro de `exigirQuorumNivel3`.** A primeira versao pos a chamada dentro de `exigirQuorumNivel3`, e o caso QC (que devolve `null` na primeira linha) pulava o quorum e a catraca juntos: `concluida` fechou em QC e QF na primeira reexecucao. A funcao propria tem o corpo guardado por digesto e a linha de chamada guardada por ancora.
4. **Custo medido** (`node -e` repetindo `conferir(".")` 20 vezes, maquina a 100 por cento de CPU, `Win32_Processor.LoadPercentage`): codigo de antes 70.00 ms por chamada, codigo novo 91.27 ms por chamada; `digestoDosCorpos(".")` sozinho 34.88 ms. Uma versao anterior da guarda mascarava o arquivo por nome e custava 591.97 ms; a mascara passou a ser calculada uma vez por arquivo. Em maquina ociosa: nao medido (uma medicao anterior, com carga menor, deu 18.48 ms para o codigo de antes).
5. Ordem: o quorum e cobrado primeiro. Quem tem 1 linhagem recebe `QUORUM_N3_INSUFICIENTE`, como antes (`QA`, `LA`, rotas A/B).

Efeito colateral que **o criterio assume**: uma catraca vermelha por edicao de outro agente na mesma arvore bloqueia o fechamento de tarefa que tocou nivel 3. Medi que isso acontece (fixture `T-317 (j)`); nao medi com que frequencia ocorre na pratica.

## 5. O limite do laco, medido

A tabela `CORPOS_DIGESTOS` mora no mesmo arquivo que as funcoes que ela guarda. Medido nos casos QG, LE e QI:

- **O que a guarda fecha** (todos RECUSADOS): edicao de um corpo sem tabela (QC-QF, LC); tabela sem espelho no teste (teste `corpo-quorum-espelho`); mutacao depois da declaracao do valor do quorum (QH, LE, via `corpo-quorum-vivo`); segunda declaracao da mesma funcao (teste `(e)`); `noEscopo` neutralizado (teste `(d)`).
- **O que a guarda empurra para o gate de testes** (QG, RECUSADO): neutralizar `exigirQuorumNivel3` e recalcular tabela e espelho passa na catraca, mas as rotas A/B de T-196 ficam vermelhas no gate de quorum (20/2).
- **O que continua passando** (QI, ACEITO com 1 linhagem): reescrever o corpo, recalcular tabela e espelho, e tambem desligar as rotas A/B (`test.skip`) e tirar os nomes da lista do teste `(i)`. Sao quatro pontos consistentes entre si em tres arquivos de nivel 3 (`tarefas.js` e ancorado, `catraca-normativa.js` e nivel 3, `catraca-normativa.test.js` e nivel 3). **O laco continua fechando por quorum**, e o quorum e cobrado pelo codigo que essa edicao reescreve: nada em codigo impede que uma tarefa com 3 rotulos independentes so no nome faca isso. O que a guarda faz e tornar o ato mais largo e mais visivel (tres arquivos, quatro edicoes coordenadas, cada uma num lugar que o revisor-critico precisa ler). Nao ha afirmacao de que isso e impossivel.
- **Nao guardados**: `conferir`, `conferirCorpos`, `digestoDosCorpos`, `localizarDeclaracao`, `janelaDe`, `normalizar` (quem confere): `OP-1037`. O linhagemDe e exportado mas nao decide o quorum desde DEC-014; tambem fora.
- **A independencia real dos rotulos** (DEC-014 assume o risco) e **o afrouxamento por adicao** (`OP-1034`) estao fora do escopo e nao foram tocados.

## 6. (c) Onde os testes de quorum rodam

- **Gate: `npm run research:preflight`.** Mostrado por `package.json`: `research:preflight` = `research:validate && research:superficies && research:testes-quorum`, e `research:testes-quorum` roda `node --test --test-name-pattern="T-196|DEC-014|T-313|T-314|T-317|o quorum conta"` sobre `catraca-normativa.test.js` e `linhagem-rotulo.test.js`. 22 de 22 verdes na rodada final (`tabelas/preflight-final.txt`, linha `ℹ pass 22`).
- **Por que um filtro por nome** e nao o arquivo inteiro: `node --test` do arquivo inteiro levou 24,5 s e 29 testes na rodada anterior a este conserto (comando: `node --test research/testes/catraca-normativa.test.js research/testes/linhagem-rotulo.test.js`), contra `1,43 s` para os 12 testes do filtro antes dos testes novos. O `validar.js` sozinho levava 5,9 s o preflight inteiro naquele momento.
- **O que impede o filtro de ficar cego:** o teste `T-317 (i)` le o padrao do `package.json` e exige que ele ainda selecione `T-196 rota A`, `T-196 rota B`, `T-196 nao-regressao`, `DEC-014 (a)`, `T-317 (a)` e `T-317 (i)`. As duas linhas de `package.json` sao ancoras de nivel 3. Mesmo assim, o caso QI mostra que quem edita os tres arquivos juntos pode tirar os nomes.
- **O que o preflight nao roda** e continua so em `npm test`: os demais testes do `npm test` completo.
- **Custo do gate medido, sob carga:** preflight inteiro `1m4,405s` (`time npm run research:preflight`), dos quais `research:testes-quorum` `31,8 s` e `duration_ms 26149` do `node --test` (22 testes); `research:validate` `41,2 s`; `research:superficies` `6,1 s`. **A maquina estava a 100 por cento de CPU** (`Win32_Processor.LoadPercentage`, com `medir-memo.js` de outras agendas rodando), entao esses tempos nao sao o custo da ferramenta. Antes do conserto, em moment menos disputado, o preflight inteiro foi `5,94 s`. Numero de custo em maquina ociosa: **nao medido**.

## 7. O que rodou, e o que nao

| comando | resultado | fonte |
|---|---|---|
| `npm test` antes (HEAD `182391bf`) | 577 testes, 569 passam, 0 falham, 8 pulados, `57,2 s` | `tabelas/npmtest-antes.txt` |
| `npm test` depois | 587 testes, 579 passam, 0 falham, 8 pulados, `5m1,5s` (maquina a 100 por cento) | `tabelas/npmtest-depois.txt` |
| `node research/ferramentas/catraca-normativa.js conferir` | `PASSOU: 32 ancoras de nivel 3 intactas em 4 arquivos` | rodado ao fim |
| `npm run research:preflight` | exit 0, `9639 documentos`, 6 avisos de digest em arquivos que nao sao desta tarefa | `tabelas/preflight-final.txt` |
| conferencia das 29 ancoras antigas | `antes 29 depois 32 identicas 29 diferencas []`, `MINIMAS 29 -> 32` | `node -e` comparando `git show 182391bf:research/ferramentas/catraca-normativa.js` com o arquivo atual por `JSON.stringify` de cada entrada |

No `npm test` depois houve uma rodada intermediaria com 2 falhas (587 testes, 577 passam), ambas causadas pela guarda nova e consertadas nesta tarefa: `T-177 ponta-a-ponta` (a fixture nao copiava `package.json`, que virou arquivo ancorado) e `T-177: entrega que toca arquivo ancorado...` (a fixture so tinha `AGENTS.md`; a catraca nova reprova por arquivo ausente). Nenhum teste foi enfraquecido: as asercoes originais ficaram, as fixtures passaram a ser completas.

**Nao medi:** custo da catraca em maquina ociosa; quantas vezes `CATRACA_N3_REPROVADA` dispara por edicao concorrente de outro agente; se algum consumidor de `extrair-declaracao-js.js` alem de mim chega a declaracao com `{}` em parametro padrao (`OP-1038`); o efeito de `package.json` em `ARQUIVOS_ANCORADOS` sobre tarefas futuras que editem scripts; nenhuma afirmacao sobre `linhagem-rotulo.test.js` alem de que ele esta no gate.

## 8. Transferencia

A estrutura abstrata (um conferidor que guarda o texto de quem decide, mas mora junto com o texto que guarda) se aplica a outra frente? **Sim**: a toda guarda por digesto que vive no mesmo arquivo do objeto guardado, por exemplo a tabela `ANCORAS_SHA256` ja guardada em dois arquivos, e o pino do bloco do dono em `guardas-superficie.js` (que ja declara o mesmo limite). Frente candidata: `guardas-superficie.js` contra `OP-1037`. Custo real de testar: um caso por guarda, como QG e QI aqui. Risco de falsa analogia: o pino do dono vive em historico `.log.md`, que e append-only por ferramenta, e a tabela aqui e editavel por quem edita o `.js`.
