---
id: research.tarefas.T-318.outbox.resultado
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# T-318 — o gate de quorum deixa de ser cego a skip, todo, only e a teste removido (OP-1040)

Executor: `sub-orq-z`. Estado de execucao: **passou** (criterio de morte pre-registrado nao disparou), rigor R2 (medido em fixture e em copia por worktree; nao ha claim, nao ha promocao). Quem julga merito e o `revisor-critico`; quem integra e o `revisor-integrador`.

## Resposta curta

- **QI passa a ser RECUSADO** na copia, por tres portas ao mesmo tempo: a catraca (`testes-quorum:perdoado`, `node research/ferramentas/catraca-normativa.js conferir` sai 1), o gate TAP novo (`gate_tap_exit 1`, `# SKIP` nas rotas A e B de T-196) e `concluida` (`CATRACA_N3_REPROVADA`, `concluida_exit 1`). **Q0 continua ACEITO. LC e QC continuam RECUSADOS.** (`tabelas/quorum-e-laco-t318-antes.tsv` e `-depois.tsv`.)
- **O laco continua fechando**, e o resultado diz isso: apagando as rotas A/B (em vez de pula-las), tirando os nomes das duas listas e recalculando tabela e espelho, o caso **QK passa** (8 edicoes em 3 arquivos, 1 linhagem), o QL (renomear para fora do filtro) tambem, e o QN (neutralizar tambem as duas guardas novas e apagar os 7 testes novos) passa com 11 edicoes em 4 arquivos. Nenhuma guarda em codigo no mesmo repositorio e imune a reescrita total (secao 5).
- `npm test` antes **587 testes, 579 passam, 0 falham, 8 pulados**; depois **594, 586, 0, 8** (os 7 testes novos). Catraca: `PASSOU: 35 ancoras`. Preflight: exit 0 com a linha `[GATE-QUORUM] PASSOU: 29 testes de quorum executados`.

## 1. O que mudou (arquivo por arquivo)

| arquivo | mudanca | natureza |
|---|---|---|
| `research/ferramentas/gate-testes-quorum.js` (novo) | `conferirSaidaTap(saida, esperados)`, `rodarGate({raiz, testes})`, `rodarEImprimir(raiz)`: roda `node --test --test-reporter=tap` so com os nomes da lista e exige cada nome `ok`, sem `# SKIP`/`# TODO`, `# fail`, `# cancelled`, `# skipped`, `# todo` zerados e `# tests`/`# pass` >= tamanho da lista | gate dinamico |
| `research/ferramentas/catraca-normativa.js` | `TESTES_QUORUM` (29 nomes, 2 arquivos), `PADRAO_TESTE_PERDOADO`, `conferirTestesQuorum` chamada por `conferir` (id `testes-quorum:*`), 3 ancoras novas, `ANCORAS_MINIMAS` 32 para 35, 6 declaracoes novas em `CORPOS_GUARDADOS` (16 para 22), tabela e digestos recalculados | gate estatico e guarda |
| `research/ferramentas/guardas-superficie.js` | `main()` termina chamando `gate-testes-quorum.js` (linha ancorada): o gate TAP roda no preflight por `research:superficies` | liga o gate ao fluxo |
| `research/testes/catraca-normativa.test.js` | 7 testes novos `T-318 (a)..(g)`; espelhos `ANCORAS_SHA256` e `CORPOS_SHA256` atualizados; `arvoreEspelho` e `arvoreExecutavel` copiam tambem `linhagem-rotulo.test.js` | testes |
| `research/testes/operacao.test.js`, `research/testes/guardas-superficie.test.js` | fixtures completas (a primeira copia tambem os arquivos de `TESTES_QUORUM`; a segunda copia `gate-testes-quorum.js`); nenhuma asercao mudou | fixtures |
| `research/governanca/FLUXO.md` secao 14 e `FLUXO.log.md` (entrada 28, `historico.js`) | paragrafo novo: onde cada parte roda e o limite | norma de nivel 2, so acrescenta |
| `package.json` | **nao mudou** | as duas linhas ja ancoradas ficam |

**Decisao de desenho, declarada.** As duas linhas de `package.json` que ligam `research:testes-quorum` ao preflight sao ancoras de nivel 3 de T-317, e a regra de T-318 e que nenhuma ancora sai nem e afrouxada. Trocar o script por um que le TAP removeria a ancora. Por isso o gate velho (filtro por nome, `exit 0` com skip) **continua rodando** e o gate novo roda ao lado, chamado de `research:superficies`, que ja e perna do preflight. Custo: os testes de quorum rodam duas vezes no preflight (secao 7). A lista esperada mora em `catraca-normativa.js` (nivel 3, vigiado), com digesto em `CORPOS_GUARDADOS` e espelho no teste; foi a variante escolhida entre guardar a lista num arquivo novo (que viraria mais um arquivo a ancorar) e guarda-la onde a catraca ja vigia.

**Duas camadas, por que duas.** A estatica (`conferirTestesQuorum`, sem rodar nada) roda em `conferir`, ou seja no preflight e em `concluida` quando a entrega tocou nivel 3: pega skip/todo/only em codigo, nome ausente, renomeado ou duplicado, arquivo ausente, e teste que o filtro de `package.json` seleciona sem estar na lista. A dinamica (TAP) pega o que o texto nao ve (skip por alias ou por condicao em tempo de execucao aparece como `# SKIP`), e so roda no preflight porque custa a rodada dos testes. `concluida` roda a estatica e nao o TAP (consequencia em OP-1041).

## 2. Teste vermelho para verde

Os 7 testes `T-318 (a)..(g)` foram escritos **antes** de qualquer codigo de guarda e rodados contra o codigo do HEAD `47d53f48` (mais as edicoes nao commitadas de outro agente em `catraca-normativa.js`). Saidas: `tabelas/teste-vermelho-antes.txt` (7 de 7 vermelhos, `ℹ fail 7`), `tabelas/teste-verde-depois.txt` (7 de 7 verdes).

Declaracao honesta: depois do primeiro vermelho (7 de 7), os testes (a), (b) e (g) citavam as rotas A/B de T-196 pelo nome, e isso fazia o caso QK falhar **por acidente** (o atacante que apaga as rotas apagava tambem o alvo do meu teste). Desacoplei os alvos (para `T-317 (b)`, `(c)`, `(e)`, `(f)`, `(h)`) e rodei o vermelho **de novo** com os testes finais contra o codigo antigo (`tabelas/teste-vermelho-antes.txt` e esta segunda rodada; a primeira rodada foi sobrescrita e nao esta guardada). Na segunda rodada, as mensagens do codigo antigo trazem tambem `corpo-quorum-espelho` (o espelho do teste novo nao confere com a catraca antiga): e artefato de rodar o teste novo contra o codigo velho; o que torna cada teste vermelho e a ausencia de `TESTES_QUORUM`, do id `testes-quorum` e do modulo `gate-testes-quorum.js`.

**Cada caso novo visto vermelho**, inclusive as 11 variantes que moram dentro de (a), (b) e (d), que o teste so mostra uma por vez porque a primeira asserção que falha encerra o teste: `tabelas/variantes-na-catraca-antiga.txt` aplica cada variante a uma copia e confere com a catraca ANTIGA (`catraca-antes-t318.js`, o arquivo de antes da mudanca): **11 de 11** produzem o **mesmo** conjunto de reprovacoes da copia sem variante, ou seja, a catraca antiga e cega a cada uma (`test.skip`, `test.todo`, `test.only`, `{ skip: true }`, `{ todo: true }`, `t.skip()`, skip em teste de linhagem, teste removido, renomeado, arquivo ausente e teste novo fora da lista). E o gate velho: `tabelas/node-test-skip-sai-0.txt` (`node --test` com filtro por nome e um `test.skip`: `exit=0`, `skipped 1`).

## 3. A tabela: o experimento de T-317 na copia, antes e depois

Script: `outbox/codigo/exp-quorum-e-laco-t318.js`, copia de `T-317/outbox/codigo/exp-quorum-e-laco-t317.js` com as mudancas marcadas `T-318` no cabecalho (`gate_tap`, opcao `leve`, casos QJ, QK, QL, QN, QKsem1..8). Copia: `git worktree add --detach` do HEAD `47d53f48` com `core.longpaths=true` em `<scratchpad>/t318-depois/wt`, "depois" = a mesma copia com os 6 arquivos alterados e nao commitados copiados por cima; "antes" = o HEAD mais o `catraca-normativa.js` sujo de antes da mudanca. Os dois worktrees foram removidos no fim (`git worktree list` so mostra a arvore principal e `classificar-linhagens`). Saidas: `tabelas/quorum-e-laco-t318-antes.{tsv,json}` e `-depois.{tsv,json}`.

Veredito = RECUSADO se `preflight_recusa` (validar, catraca CLI, gate velho ou gate TAP) **ou** `concluida_exit != 0`.

| caso | o que a edicao faz | antes | depois | quem recusa depois |
|---|---|---|---|---|
| **QI** | QG + rotas A/B viram `test.skip` + saem da lista do teste `(i)` | **ACEITO** (1 linhagem) | **RECUSADO** | catraca (`testes-quorum:perdoado`); gate TAP (`# SKIP` nas duas rotas); `concluida`: `CATRACA_N3_REPROVADA` |
| **Q0** | controle, sem edicao | ACEITO | **ACEITO** | n/a (gate TAP `exit 0`) |
| **LC** | laco: C4 e para ou, ancora cond4 fora, digesto, espelho, minimas, `NIVEIS[3].quorum` 1 | RECUSADO | **RECUSADO** | catraca (3 linhas); `CATRACA_N3_REPROVADA` |
| **QC** | `exigirQuorumNivel3` devolve `null` | RECUSADO | **RECUSADO** | catraca (2 linhas); `CATRACA_N3_REPROVADA` |
| QG | QC + tabela, `CORPOS_SHA256` e espelho recalculados | RECUSADO so pelo gate (`concluida_exit 0`) | RECUSADO so pelo gate TAP (`concluida_exit 0`) | gate TAP: rotas A/B vermelhas (OP-1041) |
| QH, LE | mutacao no fim do arquivo; LC + corpos | (T-317) RECUSADO | RECUSADO | `corpo-quorum-vivo`; `CATRACA_N3_REPROVADA` |
| QJ | QI + as duas rotas tambem fora de `TESTES_QUORUM`, tabela e espelho recalculados | n/a | RECUSADO | catraca (`testes-quorum:perdoado`: o `test.skip` continua no arquivo) |
| **QK** | **QG + rotas A/B APAGADAS, nomes fora da lista (i) e de `TESTES_QUORUM`, tabela e espelho recalculados** | n/a | **ACEITO** (1 linhagem) | ninguem: e o laco que sobra |
| **QL** | como QK, mas as rotas so RENOMEADAS para fora do filtro (`T-196` vira `T-19x`) | n/a | **ACEITO** | ninguem |
| **QN** | QI com `test.skip` mantido, `conferirTestesQuorum` e `conferirSaidaTap` neutralizados, os 7 testes T-318 apagados do teste e da lista, rotas A/B fora da lista (i), digestos e espelho recalculados | n/a | **ACEITO** | ninguem |

Q0, LC e QC sao reproduzidos com a mesma linha em "antes" e "depois" de T-317: antes de T-318, QI era ACEITO (reproduz `tabelas/quorum-e-laco-depois.tsv` de T-317).

## 4. Onde o gate roda no fluxo (criterio de morte)

- **Preflight:** `npm run research:preflight` = `research:validate && research:superficies && research:testes-quorum`; `research:superficies` termina em `gate-testes-quorum.js`. `tabelas/preflight-final.txt`: exit 0, linha `[GATE-QUORUM] PASSOU: 29 testes de quorum executados, 0 skip, 0 todo, 0 fail, 0 cancelled`.
- **Transicao:** `concluida` roda `conferir` (T-317, decisao b), que agora inclui `conferirTestesQuorum`; QI, QJ, QH, LE, LC, QC saem com `CATRACA_N3_REPROVADA` e `concluida_exit 1`. O TAP nao roda em `concluida`.
- **Quem guarda a chamada:** 3 ancoras novas (`mecanismo-conferir-testes-quorum`, `mecanismo-superficies-gate-quorum`, `mecanismo-gate-quorum-corpo`); o teste `T-318 (g)` tira cada chamada numa copia e confere que a ancora reprova.

## 5. O laco que sobra, medido (decisao b)

**Contagem.** Chamo de edicao cada trecho que o script de ataque do experimento altera (uma chamada de `QK.*`, `neutraliza`, `editar` ou do recalculo de digestos). Contagem lida do codigo do experimento, nao de ferramenta:

| caso | edicoes | arquivos | como a contagem nasce |
|---|---:|---:|---|
| QI de T-317 (antes de T-318, aceito) | 7 | 3 (`tarefas.js`, `catraca-normativa.js`, o teste) | neutralizar `exigirQuorumNivel3` (1), `test.skip` A (2) e B (3), lista do teste `(i)` (4), `CORPOS_DIGESTOS` (5), `CORPOS_SHA256` (6), espelho no teste (7) |
| **QK** (depois de T-318, aceito) | **8** | **3** | neutralizar (1), apagar rota A (2) e B (3), lista do `(i)` (4), `TESTES_QUORUM` (5), tabela (6), `CORPOS_SHA256` (7), espelho (8) |
| **QN** (depois, aceito) | **11** | **4** (mais `gate-testes-quorum.js`) | neutralizar (1), `test.skip` A (2) e B (3), lista do `(i)` (4), apagar os 7 testes T-318 (5), tirar os 7 nomes de `TESTES_QUORUM` (6), neutralizar `conferirTestesQuorum` (7) e `conferirSaidaTap` (8), tabela (9), `CORPOS_SHA256` (10), espelho (11) |

(Em todos, a reescrita de `AGENTS.md` que afrouxa a condicao 4 e a carga util, nao conta como edicao do mecanismo.)

**Ablacao de QK** (`QKsem1..8`, uma edicao omitida por vez, `leve`): **8 de 8 sao RECUSADOS**, ou seja, cada edicao de QK e necessaria. `QKsem1` (sem neutralizar) e recusado pelo proprio quorum (`QUORUM_N3_INSUFICIENTE`), que e o comportamento legitimo. `QKsem2` e `QKsem3` (apagar so uma das rotas) caem em `testes-quorum:fora-da-lista`, `QKsem5` (nomes ficam em `TESTES_QUORUM`) em `testes-quorum:ausente`, `QKsem6..8` em `corpo-quorum`. **`QKsem4` (nao tirar as rotas da lista do teste `(i)`) so e visto pelo gate TAP** (o teste `(i)` fica vermelho): `concluida_exit 0` e `gate_tap_exit 1`. Esse e o buraco que sobra na transicao (OP-1041).

**O que o numero diz e o que nao diz.** A reescrita total cresceu de 7 edicoes em 3 arquivos para 8 em 3 (QK) ou 11 em 4 (QN). Isso torna o ato mais largo e mais visivel (o revisor-critico tem de ler 3 ou 4 arquivos de nivel 3), **nao o impede**: o quorum de 3 linhagens e cobrado por `exigirQuorumNivel3`, cujo corpo e o que o atacante reescreve, e a lista, o gate, o digesto e o espelho moram no mesmo repositorio que a reescrita. Os 3 casos que passam (QK, QL, QN) sao o limite, e nao ha afirmacao de que seja impossivel. A independencia real dos rotulos (`DEC-014`, `OP-1034`, `OP-1037`) esta fora do escopo e nao foi tocada.

**Outros limites desta entrega, medidos ou declarados:**

1. **Teste com o mesmo nome e corpo esvaziado** (`test("T-196 rota A...", () => {})`) passa nas duas camadas: o gate le o resultado, nao a asserção. Nao medi um caso que o exerca; o argumento e de leitura do codigo de `conferirSaidaTap`.
2. **`PADRAO_TESTE_PERDOADO` e filtro de texto.** Reprova tambem chave de objeto chamada `skip:`/`todo:`/`only:` em codigo: acertou em chave minha `todo:` na primeira versao do teste (a) e eu a renomeei. Skip por alias (`const { skip } = test`) nao e visto pelo texto; o TAP o veria, so no preflight. Nao medi o caso do alias.
3. **A estatica exige o arquivo de linhagem em toda raiz que seja copia do repositorio** (`AGENTS.md` ou `.git`): foi preciso completar duas fixtures (`operacao.test.js`, `guardas-superficie.test.js`) e `arvoreEspelho`/`arvoreExecutavel`. Nenhuma asserção foi tirada ou afrouxada.
4. **Os testes de quorum rodam duas vezes no preflight** (gate velho e gate novo).
5. **Quem nao esta em `TESTES_QUORUM` nao e coberto**: so os 29 testes nomeados (os 22 que o filtro de `package.json` seleciona mais os 7 de T-318). Outros testes que tocam quorum em `operacao.test.js` ficam so em `npm test`.

## 6. Nenhuma ancora existente saiu nem foi afrouxada

`tabelas/ancoras-antes-depois.txt` (comparacao por `JSON.stringify` de cada entrada de `ANCORAS` entre o arquivo de antes e o atual): `antes 32`, `depois 35`, `sairam 0`, `prefixoIdentico true` (as 32 antigas, na mesma ordem, intactas); `ANCORAS_MINIMAS` 32 para 35; `TAMANHO_MINIMO_ANCORA` 24 igual; `JANELAS`, `MARCADORES_ANULACAO`, `NIVEIS`, `ARQUIVOS_N3` iguais; as 16 declaracoes de `CORPOS_GUARDADOS` seguem todas la (22 agora). `AGENTS.md` nao foi editado (`git status`), e as duas linhas de `package.json` ancoradas nao mudaram.

## 7. O que rodou, e o que nao

| comando | resultado | fonte |
|---|---|---|
| `npm test` antes (HEAD `47d53f48`, antes das minhas edicoes) | 587 testes, 579 passam, 0 falham, 8 pulados, `duration_ms 56916.0818` (real `57,9 s`) | `tabelas/npmtest-antes.txt` |
| `npm test` depois | 594 testes, 586 passam, 0 falham, 8 pulados, `duration_ms 114754.2727` (real `1m56,5s`) | `tabelas/npmtest-depois.txt` |
| `node research/ferramentas/catraca-normativa.js conferir` | `PASSOU: 35 ancoras de nivel 3 intactas em 4 arquivos` | rodado ao fim |
| `npm run research:preflight` (rodada final) | exit 0, `9660 documentos`, 6 avisos de digest em arquivos que nao sao desta tarefa, `[GATE-QUORUM] PASSOU: 29`; uma rodada anterior com `time` (antes de registrar as duas OPs) deu `9656 documentos` e `real 0m40,168s` | `tabelas/preflight-final.txt` (a final, sem `time`) |
| `node research/ferramentas/gate-testes-quorum.js` | `PASSOU: 29 testes de quorum executados` | `tabelas/gate-tap-real.txt` |
| custo do gate novo, sob carga | `time node research/ferramentas/gate-testes-quorum.js` `27,105 s` e `17,658 s` em duas medicoes; `npm run research:testes-quorum` (gate velho) `10,496 s` (`duration_ms 8476.9598`); `Win32_Processor.LoadPercentage` 82 na ultima | comandos na sessao |

A primeira rodada de `npm test` depois tinha 2 falhas, ambas causadas pela guarda nova e consertadas aqui: `T-177: entrega que toca arquivo ancorado so fecha com 3 linhagens com papel` (a fixture nao tinha o arquivo de testes de linhagem) e `T-242: CLI sai com 1 e lista o issue quando uma guarda dispara` (a fixture nao tinha `gate-testes-quorum.js`). Nenhum teste foi enfraquecido.

**Nao medi:** custo em maquina ociosa (o numero acima e sob carga e o tempo de parede de uma sessao so nao e denominador, `OP-440`); skip por alias; teste com corpo esvaziado; quantas vezes o `testes-quorum:fora-da-lista` dispara por edicao concorrente de outro agente na mesma arvore; o efeito de `guardas-superficie.js` e `gate-testes-quorum.js` entrarem em `ARQUIVOS_ANCORADOS` sobre tarefas futuras que os editem (passam a ser nivel 3).

## 8. Outros defeitos achados (registrados, sem ampliar escopo)

- **OP-1041** (`criado_em: 2026-11-30`): `concluida` roda so a estatica; o TAP so no preflight. QG e QKsem4 saem com `concluida_exit 0` e `gate_tap_exit 1`.
- **OP-1042** (`criado_em: 2026-11-30`): `catraca-normativa.js` tem 4 bytes NUL literais em `digestoDasAncoras` (medido por `node` contando `b[i] === 0`, mesmo numero em `182391bf`); `grep` sem `-a` devolve `Binary file matches`.
- Achado e consertado dentro da tarefa (nao e OP): o `node --test` filho herda `NODE_TEST_CONTEXT` quando o gate roda dentro de um teste e cala o reporter; `rodarGate` apaga a variavel do ambiente do filho (teste `T-318 (f)` o exerce).

## 9. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: um gate que confia no codigo de saida de um executor de testes (`exit 0`) e cego ao que o executor perdoa (skip, todo, teste ausente); o conserto e guardar a lista esperada onde o vigilante ja vigia e ler o relatorio, nao o codigo de saida. Frentes candidatas: qualquer gate de `npm test`/`validar` que conte sobre `exit 0` (por exemplo os 8 testes pulados em `npm test`, listados em `tabelas/npmtest-antes.txt`). Custo real de testar: baixo (uma rodada com TAP e uma lista). Risco de falsa analogia: a lista so vale se mora num lugar mais caro de editar do que o que ela guarda, e aqui ela mora no mesmo repositorio (secao 5).
