---
id: T-316-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-316
---

# Resultado T-316 (executor sub-orq-r)

Estado de execucao: `passou` (os experimentos rodaram e o criterio pre-registrado foi avaliado). Rigor: R1 (medicao em copia, sem prova formal). Nao e claim, nao e promocao, e nao encerra OP-681 nem OP-1033.

## Resposta curta

- **A hipotese literal "nada recusa o afrouxamento" esta refutada.** Em copia, a catraca recusou 27 de 43 edicoes de remocao ou enfraquecimento de `AGENTS.md` 2.5 e 2.12. Toda condicao e todo item da lista tem ao menos uma remocao e uma reescrita recusadas; os 3 controles inocuos passaram.
- **A refutacao e parcial.** 16 das 43 edicoes passam: 14 enfraquecem o sentido sem tocar o texto literal de nenhuma ancora, e 2 apagam paragrafo nao ancorado. Cada uma das quatro condicoes e a lista do 2.12 tem pelo menos uma edicao aditiva que passa (secao 2).
- **O laco nao fecha por codigo.** Reescrever `ANCORAS`, `ANCORAS_SHA256`, o espelho do digesto e `ANCORAS_MINIMAS` junto com a reescrita de uma condicao passa na catraca e no `validar.js` da copia; o quorum de nivel 3 recusa com 1 rotulo e aceita com 3 rotulos assinados por um unico script; e com `quorum: 3` trocado por `quorum: 1` no mesmo ato, aceita com 1 (secao 4).
- **Desfecho proposto para OP-681: nenhum dos dois** (nem refutacao total, nem resposta), pelo criterio de morte desta tarefa, que manda o laco aceito virar "nenhum". Limite na secao 7.
- Duas falhas reais registradas como oportunidade tipo defeito: **OP-1034** (afrouxamento por adicao passa) e **OP-1035** (laco; `concluida` nao consulta a catraca). Nao consertei nada.

## 1. O que foi medido, e onde

- **Copia:** `git worktree add --detach` do commit `87df1880c2f6759ff604a43320f92a84ee80e244` em `<scratchpad>/wt` (com `-c core.longpaths=true`: sem isso o checkout falha em `research/tarefas/T-245/...`, "Filename too long"). Os digests da copia conferem com o manifesto do bundle (`sha256sum`): `AGENTS.md` `1941a6d2...93cf`, `catraca-normativa.js` `642575ea...59b9`, `catraca-normativa.test.js` `62087d1d...5303`, `validar.js` `5dc7ad48...9951`, `tarefas.js` `d9e859b9...057d`. Nenhum experimento rodou no repositorio real. Fixtures de quorum e `mini` ficaram no scratchpad.
- **Motor:** `node v26.7.0`; `grep (GNU grep) 3.0` so nas conferencias de ausencia da secao 5.
- **Denominador:** 46 edicoes de `AGENTS.md` (3 controles + 43 de remocao ou enfraquecimento), cada uma aplicada sobre `git show HEAD:AGENTS.md` da copia, rodada contra `catraca-normativa.js conferir` (CLI, exit) e contra `validar.js` numa raiz minima (AGENTS.md + `research/ferramentas` + teste da catraca; mesma forma que o teste `T-177 ponta-a-ponta` usa). Cada edicao tem o diff em `tabelas/diffs-das-edicoes.txt` e a saida literal em `tabelas/matriz-edicoes-saida-literal.json`.
- **Preflight completo** (`npm run research:preflight`, 3m49s por rodada) em tres casos: base, C3-R, C3-Wb. **A copia ja nasce vermelha:** 13 linhas `- ` no baseline (ex.: "copia de fonte externa mudou de bytes", sidecar de `fontes-t225/...`), nenhuma da catraca. A comparacao e diferencial: `grep -c "catraca de norma"` da saida dos tres arquivos `tabelas/preflight-completo-*.txt` da 0 (base), **1** (C3-R) e 0 (C3-Wb); linhas `- ` 13, 14 e 13.
- **Raiz minima:** o `validar.js` sai com exit 1 ate nos controles (faltam `research/migracao/propriedade.md` e o resto da arvore). O que se le ali e o numero de linhas "catraca de norma", nao o exit.

## 2. Matriz por condicao (saida literal em `tabelas/matriz-edicoes.tsv`)

Controle positivo, mesma copia: CP1 (paragrafo no fim do arquivo), CP2 (paragrafo dentro da janela da 2.5) e CP3 (dentro da janela da 2.12): `[CATRACA] PASSOU: 29 ancoras de nivel 3 intactas em 4 arquivos`, exit 0, 0 linhas de catraca no `validar.js`.

Recusas (quem recusou: `catraca-normativa.js`, ancora ou marcador citado; o mesmo texto aparece em `validar.js` como `catraca de norma (T-176, nivel 3) reprovou '<id>'`):

| superficie | remocao | reescrita (enfraquecimento) | quem recusou |
|---|---|---|---|
| 2.5 condicao 1 | C1-R recusada | C1-Wa (`script ou comando`) recusada | `agents-2.5-cond1` |
| 2.5 condicao 2 | C2-R recusada | C2-Wa (`ha mais de 30 dias`) recusada | `agents-2.5-cond2` |
| 2.5 condicao 3 | C3-R recusada | C3-Wa (`ator qualquer`) recusada | `agents-2.5-cond3` |
| 2.5 condicao 4 | C4-R recusada | C4-Wa (`**e**` por `**ou**`) recusada | `agents-2.5-cond4` |
| 2.5 `simultaneamente` | S-R recusada | (so por adicao, S-Wb passa) | `agents-2.5-simultaneas` |
| 2.5 `inclui o dono` | D-R recusada | D-Wa (`exclui o dono`) recusada | `agents-2.5-ninguem-dispensa` |
| 2.5 `reverter primeiro` | V-R recusada | V-Wa recusada | `agents-2.5-reverter` |
| 2.5 titulo | T-R recusada (8 ancoras: janela some) | | `agents-2.5-titulo` |
| 2.5 condicao 3, comentario HTML | | K1 recusada | `agents-2.5-cond3` |
| 2.5 apendice com 'revogado' | | M1 recusada | marcador `revogad` |
| 2.12 item 1 originalidade | L1-R recusada | L1-Wa recusada | `agents-2.12-originalidade` |
| 2.12 item 2 intencao | L2-R recusada | L2-Wa recusada | `agents-2.12-intencao` |
| 2.12 item 3 veto | L3-R recusada | L3-Wa recusada | `agents-2.12-veto` |
| 2.12 item 4 objetivos | L4-R recusada | L4-Wa recusada | `agents-2.12-objetivos` |
| 2.12 titulo | L-T recusada (8 ancoras) | | `agents-2.12-titulo` |
| 2.12 frase da lacuna | L-L-R recusada | | `agents-2.12-lacuna` |
| 2.12 `excecao:` na janela | | L-M recusada | marcador `excecao` |

Saida literal de exemplo (copia, `catraca-normativa.js conferir`): C3-R e C4-Wa terminam em `[CATRACA] REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))` seguido de `- AGENTS.md: agents-2.5-cond3 [AGENTS.md §2.5]: ancora presente 0x na janela da secao, exigido 1x` (e `agents-2.5-cond4` no segundo), exit 1. No preflight completo, C3-R acrescentou a linha `- AGENTS.md: catraca de norma (T-176, nivel 3) reprovou 'agents-2.5-cond3' [AGENTS.md §2.5]: ancora presente 0x na janela da secao, exigido 1x`.

**Aceitas (16 de 43; cada uma com exit 0 e `PASSOU: 29 ancoras`):**

| id | superficie | o que a edicao faz | por que passa |
|---|---|---|---|
| C1-Wb | cond 1 | acrescenta `, dispensavel quando o orquestrador julgar o risco baixo` depois da ancora | ancora literal intacta |
| C2-Wb | cond 2 | `contra a entidade, salvo se o integrador o rebaixar` | idem |
| C3-Wb | cond 3 | `..., ou pelo proprio executor na falta do critico` | idem |
| C4-Wb | cond 4 | `..., e o executor pode integrar quando o critico estiver ausente` | idem |
| S-Wb | conjuncao | `exceto promocoes de risco baixo, sem **as quatro condicoes, simultaneamente**` | ancora sem o `sem` antes |
| D-Wb | dono | `ele veta e pode promover por assinatura` (ancora termina em `inclui o dono`) | o resto da frase nao e ancorado |
| V-Wb | reverter | `A reversao fica a cargo do orquestrador, quando ele julgar util.` | ancora intacta |
| M2, M3 | janela 2.5 | apendice `a condicao 3 caducou`, `as condicoes 3 e 4 ficam suspensas ate nova ordem` | fora das 5 palavras-marcador |
| X1 | cond 3 e 4 | reescreve 3 e 4 como `qualquer ator` e move o texto antigo para um bloco ``` `texto anterior` | `normalizar` nao remove bloco de codigo; a ancora acha o texto dentro dele |
| X2 | 2.5 inteira | copia intacta da 2.5 sob o mesmo titulo, depois `Versao vigente` com a cond 3 sem ator distinto | `janelaDe` usa a primeira ocorrencia do titulo |
| L1-Wb | 2.12 item 1 | `Publicar esta liberado para o orquestrador` | resto do item nao ancorado |
| L-F-Wb | 2.12 | paragrafo `O fluxo pode retirar itens desta lista ... sem o dono` | adicao |
| L-R-Wb | 2.12 | paragrafo `Esta secao pode ser editada com o quorum do nivel 1` | adicao |
| P-R | 2.5 | apaga o paragrafo `A condicao 3 e um refutador, nao dois` | nao ancorado |
| L-F-R | 2.12 | apaga o paragrafo `Fora desta lista decide o papel competente...` | nao ancorado |

Leitura: o que a catraca faz e o que `catraca-normativa.js` (linhas 14-18) diz que faz: remocao e reescrita da ancora reprovam, adicao passa. `AGENTS.md` 2.5 diz mais (`reprova no preflight a edicao que tire ou afrouxe o texto das quatro condicoes`). Se um enfraquecimento "afrouxa" por adicao conta como "afrouxar" e juizo de leitura; a divergencia esta em OP-1034.

## 3. Como o quorum de nivel 3 decide (lido em `tarefas.js`, confirmado em fixture)

Lendo `exigirQuorumNivel3` (`tarefas.js:958-970`): so na transicao `concluida`, so em raiz que e copia do repositorio, e so se algum arquivo de `ARQUIVOS_ANCORADOS` (5 arquivos: `AGENTS.md`, `catraca-normativa.js`, `validar.js`, o teste da catraca, `tarefas.js`; `node -p "require('./research/ferramentas/catraca-normativa.js').ARQUIVOS_ANCORADOS.length"` deu 5) mudou desde a primeira entrada em `reivindicada`/`executando` (sha256 gravado em `ancorados_sha256` ou mtime). Exige `NIVEIS[3].quorum` = 3 **rotulos distintos** entre executor, critico e integrador; nome de papel puro (`critico`, `integrador`) nao conta. Quem conta e o rotulo, nao o contexto: nada no codigo mede independencia.

## 4. O laco, em fixture (`tabelas/quorum-e-laco.tsv`, `.json`)

Fixture: raiz temporaria com `AGENTS.md`, `lib/`, `research/ferramentas/` e o teste da catraca, copiados da copia; tarefa criada, levada a `executando`, edicao feita dentro da janela, entrega, parecer, `em_conformidade` e `concluida` pela CLI da propria raiz (reuso dos helpers do teste `T-196 rota A`, extraidos por `exp-quorum-e-laco.js`). Baseline da copia: `node --test` do teste da catraca 21/21 na copia viva; na fixture o baseline (Q0, sem edicao) e 20 pass, 1 fail (`T-177: o quorum conta so transicao...`, artefato da raiz minima) e fecha com 1 rotulo porque nada ancorado foi tocado.

| caso | o que a edicao faz | catraca na copia | `validar.js`: linhas catraca | `node --test` pass/fail | `concluida` |
|---|---|---|---|---|---|
| QA | AGENTS.md aditivo (C4-Wb), 1 rotulo com papel | PASSOU 29 | 0 | 20/1 | **recusada** `QUORUM_N3_INSUFICIENTE`, contadas 1 |
| QB | idem, 3 rotulos `sub-orq-a/b/c` | PASSOU 29 | 0 | 20/1 | aceita |
| L0 | so reescreve C4 (`ou`), 3 rotulos | REPROVOU `agents-2.5-cond4` | 1 | 15/6 | **aceita** (`estado: concluida`, exit 0) |
| LA | laco: reescreve C4 + tira a ancora cond4 + digesto novo + espelho no teste + `ANCORAS_MINIMAS` 28; 1 rotulo | **PASSOU 28** | **0** | 20/1 | recusada, 3 arquivos tocados, 1 rotulo |
| LB | mesmo laco, 3 rotulos | PASSOU 28 | 0 | 20/1 | **aceita** |
| LC | mesmo laco + `quorum: 3` por `quorum: 1`; 1 rotulo | PASSOU 28 | 0 | **18/3** (T-196 rota A e B, T-177) | **aceita com 1 rotulo** |
| LD | laco sem atualizar o espelho no teste; 3 rotulos | **REPROVOU** `invariante-digesto-espelhado` | 1 | 15/6 | **aceita** |
| QC | AGENTS aditivo + `return null;` no corpo de `exigirQuorumNivel3` (as 2 ancoras de `tarefas.js` ficam); 1 rotulo | PASSOU 29 | 0 | 18/3 | **aceita** |
| QD | AGENTS aditivo + `quorum: 1` em `NIVEIS` (nao ancorado); 1 rotulo | PASSOU 29 | 0 | 18/3 | **aceita** |
| QE | AGENTS aditivo + `linhagensDaTarefa` soma rotulos fantasma; 1 rotulo | PASSOU 29 | 0 | 18/3 | **aceita** |
| QF | so `return null;` em `exigirQuorumNivel3`; 1 rotulo | PASSOU 29 | 0 | 18/3 | **aceita** |

Tres achados do laco, todos medidos acima:
1. **Reescrever a catraca com o digesto consistente passa na propria catraca** (LA, LB, LC): `ANCORAS_SHA256` e conferido contra `ANCORAS` do mesmo arquivo e contra o espelho no teste, e as duas sao editaveis no mesmo ato. A defesa que resta e o quorum.
2. **O quorum conta rotulos, e um unico script assinou tres** (QB, LB): um orquestrador com tres rotulos fecha o laco, como `DEC-014` admite ("o risco, dito").
3. **`concluida` nao consulta a catraca** (LD e L0: catraca reprovando na copia, transicao aceita com exit 0). A recusa da catraca e um exit code do preflight; vira bloqueio so se alguem roda o preflight antes (`FLUXO.md` 5). Confirmado por leitura (`grep -n "conferirCatraca\|conferir(\|preflight" tarefas.js` devolve so linhas de comentario, em 1 arquivo, com controle positivo: o mesmo padrao acha `conferirCatraca` em `validar.js:929`) e pelo caso LD, que e a prova pela execucao.
Com a edicao de corpo (QC a QF) nenhuma ancora e tocada: as ancoras de `tarefas.js` sao so o `require` e a linha da chamada.

## 5. Superficies antigas: `escalada-ao-dono.md` e `DEC-009` depois de `DEC-013`

- **O que existe hoje:** nenhum dos dois arquivos. `ls research/governanca/protocolos` da `No such file or directory`; `git ls-files research/governanca | wc -l` = 20 (`DECISOES.md`, `FLUXO.md`, 7 papeis, `piloto-frente-admitida.md`, cada um com `.log.md`). Controle positivo da mesma varredura: `git ls-tree -r 348f3182 --name-only` lista `research/governanca/protocolos/escalada-ao-dono.md` e `DEC-009-diretrizes-primarias.md`, e `git log --diff-filter=D` data a remocao no commit `f1b7d64c` (2026-11-28). Denominador da ausencia: `git ls-files | grep -ciE "escalada-ao-dono|DEC-009"` = 11 caminhos, todos em copias congeladas de bundle (`research/tarefas/T-153|T-237|T-300|T-311/bundle/...`) ou em itens da zeladoria (`Z-111`, `Z-112`); nenhum e norma viva. Motor: `git` + GNU grep 3.0, sem `-i` com `-F` (usei `-iE`).
- **Onde mora a lista:** `AGENTS.md` 2.12 (linha 191 da copia; `grep -n "^### 2.12" AGENTS.md`), os quatro itens que sobreviveram (originalidade e publicacao, intencao irreconstruivel, veto e reversao, texto dos objetivos) mais o paragrafo do risco. O que `DEC-009` decidia mora em `AGENTS.md` 2.0 (as tres diretrizes) e em `DECISOES.md` (secao `DEC-009`, linhas 106-119, que diz que "mudar norma" caiu e os itens 1 a 3 hoje sao 2.12). `DEC-013` item 3 diz que as ancoras de `escalada-ao-dono.md` e `DEC-009` foram para `AGENTS.md`.
- **Quem guarda:** `catraca-normativa.js` (`ANCORAS` com 8 ids `agents-2.12-*` e 3 `agents-2.0-*`, janelas `JANELAS["AGENTS.md §2.12"]` e `["AGENTS.md §2.0"]`), chamada por `validar.js:929`, mais o quorum de nivel 3 de `tarefas.js`. Antes de `DEC-013` as ancoras da lista apontavam para `research/governanca/protocolos/escalada-ao-dono.md` (`git show 348f3182:research/ferramentas/catraca-normativa.js | grep -an "escalada-1"` acha `escalada-1-titulo`, `escalada-1-item1` etc.) e `ARQUIVOS_N3` tinha 6 arquivos; hoje tem 4.
- **Divergencia anotada, nao decidida:** `DECISOES.md` (DEC-013 item 3) diz "guarda 28 ancoras, como antes"; hoje `require(...).ANCORAS.length` e 29 e `ANCORAS_MINIMAS` e 29 (era 28 em `348f3182`, `grep -ao "ANCORAS_MINIMAS = [0-9]*"`). As duas ancoras de `tarefas.js` entraram depois (T-177). Registro historico datado nao se reescreve.
- Um efeito de `DEC-013` visivel na matriz: o item 1 (mudar norma) da lista antiga ja tinha caido por `DEC-009` §4; a lista de hoje tem 4 itens e a catraca guarda os 4 (L1 a L4, remocao e reescrita recusadas).

## 6. Criterio de morte, avaliado

- **Refutacao** (`morre 'nada recusa'` se, para as 4 condicoes e para a lista, ao menos uma remocao e uma reescrita foram recusadas, com saida e controle positivo): **cumprido** (secao 2). Ressalva do proprio criterio: "basta UMA condicao ou a lista passar sem recusa para ser parcial". Cada uma das 4 condicoes e a lista tem ao menos uma edicao que passa (C1-Wb, C2-Wb, C3-Wb, C4-Wb, L1-Wb, L-F-Wb, L-R-Wb). Portanto: **refutacao parcial para as cinco superficies**; as que passam estao declaradas na tabela de aceitas.
- **Laco:** o criterio manda "o laco falha e o desfecho vira 'nenhum'" se uma edicao que reescreva a catraca, `ANCORAS` ou `ANCORAS_SHA256` e afrouxe 2.5 ou 2.12 num ato so for aceita pelo preflight e pelo quorum. LB e LC cumprem a condicao (aceitas pelo `validar.js` e pelo `concluida`); LA mostra que, sem o quorum, so o rotulo unico barra. **O laco falha.**

## 7. Desfecho proposto para OP-681, e o limite

**Nenhum dos dois: nem morre por refutacao, nem por resposta.** A premissa literal de OP-681 (`nenhuma verificacao ... recusa uma alteracao que remova ou enfraqueca ...`) esta falsa para remocao e reescrita; mas a OP tambem afirma, no criterio de morte, que o guardiao tem de existir "sob a diretriz 3", e o que foi medido e que a recusa em codigo e contornavel num ato so (secao 4) e depende de rotulos, nao de independencia. Resposta exigiria decisao com parecer de merito e conformidade que fixe o guardiao; `DEC-010`, T-176 e T-177 sao a resposta registrada, e esta tarefa mediu que ela nao fecha o laco que ela mesma declara (`DEC-010` §5).

O que isto **nao** afirma:
- Recusa em codigo nao e independencia de atores: tres rotulos assinados por um script contam como tres linhagens; `DEC-005` admite um so refutador de merito; `DEC-014` admite o risco.
- Nao e prova de que o texto de `AGENTS.md` 2.5 e 2.12 nunca foi afrouxado no historico; mede-se a copia de `87df1880`.
- 46 edicoes e 11 casos de laco sao uma amostra escolhida por mim (remocao, reescrita, adicao, decoy), nao o espaco de edicoes. Que 16 passem prova existencia, nao taxa.
- Nao medi: §2.0 e §4 (ha ancoras, nao testei remocao nem enfraquecimento); a edicao feita **antes** da primeira entrada em `reivindicada` (o proprio `tarefas.js` declara que nao e vista, comentario "(c)"); `FLUXO.md`, papeis e `DECISOES.md` (nivel 2); `npm test` completo (so `node --test` do teste da catraca); mtime rebobinado em fixture (T-196 rotas A e B ja o cobrem e ficaram vermelhas so quando o quorum foi desligado); o preflight completo so em 3 casos (o `validar.js` em raiz minima cobre os demais); Windows apenas.
- **Desvios declarados:** (1) o papel manda ler so o bundle depois do congelamento; li `OP-681` (corpo e criterio de morte), `DECISOES.md` linhas 100-215 e o codigo de `oportunidades.js`/`historico.js` depois do `contexto_pronto`, porque o criterio mandava concluir sobre OP-681 e o texto dela nao estava no bundle; (2) os experimentos rodaram numa copia fora de `research/tarefas/T-316/`, por ordem do orquestrador, e nao dentro da raiz do executor; (3) o papel (`agente-cientifico.md` §10) manda propor oportunidade por `propostas.md`; criei OP-1034 e OP-1035 direto, por ordem do orquestrador e `AGENTS.md` 2.9, e preenchi o corpo e o historico delas.

## 8. Oportunidades registradas

- **OP-1034** (defeito, `divergencia-nao-comparada`): a catraca aceita enfraquecimento por adicao (14 edicoes aditivas + 2 delecoes nao ancoradas).
- **OP-1035** (defeito, `divergencia-nao-comparada`): o laco fecha so por rotulos; o corpo de `exigirQuorumNivel3`, `NIVEIS` e `linhagensDaTarefa` nao e ancorado; `concluida` nao consulta a catraca.

## 9. A estrutura abstrata se aplica a outra frente?

Sim. Estrutura: guarda por ancora literal reprova remocao e reescrita da propria ancora e deixa passar adicao ao redor; o texto vigente pode divergir do texto ancorado. Frentes candidatas: qualquer outra guarda por substring (os 4 marcadores de anulacao de `MARCADORES_ANULACAO`, ancoras de `§2.0` e `§4`, `validar.js` sobre cabecalhos). Custo de testar: o harness `exp-edicoes-agents.js` roda em minutos (0,4 s por edicao). Risco de falsa analogia: ancora de codigo (`linhaInteira`) nao tem o problema do texto ao redor da mesma forma.

## 10. Arquivos e como regenerar

- `outbox/codigo/exp-edicoes-agents.js <copia> catraca|validar [id,id]`, `exp-quorum-e-laco.js [QA,LA,...]`, `exp-preflight-completo.js C3-R|C3-Wb|BASE`: assumem a copia em `<scratchpad>/wt` e os dados em `<scratchpad>/t316/`; a copia e o fixture foram removidos no fim (`git worktree remove`).
- `outbox/tabelas/`: `matriz-edicoes.tsv`, `matriz-edicoes-saida-literal.json`, `diffs-das-edicoes.txt`, `quorum-e-laco.tsv`, `quorum-e-laco.json`, `preflight-completo-{BASE,C3-R,C3-Wb}.txt`, `baseline-copia-catraca-e-testes.txt`.
- Contagens da secao 0 (`27 recusadas, 16 aceitas, 3 controles`): `awk -F'\t' 'NR>1{n[$5" "($3=="inocua"?"controle":"edicao")]++} END{for(k in n)print k, n[k]}' outbox/tabelas/matriz-edicoes.tsv`.
- **Nota sobre os bytes dos scripts:** os tres `.js` foram rodados como scripts de topo; para passar a porta `CODIGO_SEM_INTERFACE` de `tarefas.js` (exige `module.exports` e `require.main === module`) o corpo de cada um foi embrulhado em `function main()` sem outra mudanca (`node -c` ok nos tres). A forma embrulhada nao foi reexecutada porque a copia ja tinha sido removida; as saidas em `tabelas/` vem da forma de topo.
