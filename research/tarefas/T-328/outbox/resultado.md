---
id: research.tarefas.T-328.outbox.resultado
tipo_documento: evidencia.resultado_processado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# T-328 — mover `fontes-tNNN/` e `fontes-legadas/` para `fontes/` sem quebrar a resolução de caminho

Executor: `sub-arq-f` (papel `agente-cientifico`). Tarefa de **plataforma**; nenhum claim é promovido. Estado de execução: **`passou`** (os sete braços do critério de morte não dispararam; §3), com os limites de §6. `passou` é estado de execução, não mérito: quem julga é o `revisor-critico`.

Ensaio: cópia descartável da **árvore de trabalho** (robocopy, sem `.git`, `node_modules`, `.lake`, `.rag`; não `git archive`, por Z-110: 10 arquivos de `fontes-t225` estão `i/lf w/crlf`), em duas pastas, `antes` (baseline, sem patch) e `depois` (patch + movimento). Base: HEAD do repositório na montagem `6fd211c0`; os patches foram verificados com `git apply --check` na árvore real em 2026-12-10 (HEAD `03acb30a`): 23 de 23 aplicam.

## 1. O que a entrega contém

Tudo em `research/tarefas/T-328/outbox/`.

| caminho | o que é |
|---|---|
| `tabelas/patch-*.diff.txt` (23) | um diff por arquivo alterado (`git diff HEAD` do ensaio); lista em `tabelas/arquivos-alterados.txt`, sha256 base e depois em `tabelas/bases.tsv` |
| `codigo/mover-fontes.js` | o movimento: `git mv` por raiz, nada mais; dry-run por padrão, `--executar` move, confere sha256 e `R100` |
| `codigo/fontes-raiz-t328.test.js` | 16 testes novos, fixtures positivas e negativas (instala em `research/testes/`; entra em `test/run.js`, patch incluído) |
| `codigo/medir-referencias.js`, `amostra-compat.js`, `inventario-sha256.js`, `plano-antes-depois.js` | as medições; cada uma imprime o denominador |
| `tabelas/*` | saídas: baselines (`baseline-antes-*`), depois (`depois-*`), vermelho antes do patch (`vermelho-antes-do-patch-*`), inventários sha256, comparações |
| `propostas.md` | 3 oportunidades |

Arquivos alterados (23): `lib/legado.js` (ponto único), `lib/legado-cmd.js`, `brain.js`, `research/ferramentas/{validar (nível 3), montar-contexto, guardas-superficie, propriedade, painel/servidor, sobrepor-nota, propor, indexar-corpus, auditar-escala, recertificar, catraca-normativa (nível 3)}.js`, `AGENTS.md` §4 (nível 3), `research/governanca/FLUXO.md`, `research/governanca/papeis/agente-cientifico.md` (opcional, fora do contrato literal), testes `catraca-normativa.test.js` (nível 3), `fontes-externas-raiz`, `guardas-superficie`, `montar-contexto`, `operacao`, `test/run.js`.

## 2. Medição antes de desenhar (comandos e denominadores)

Refeita na cópia `antes` (mudou desde a medição do arquiteto: a árvore ganhou arquivos). Todos os números abaixo vêm de `codigo/medir-referencias.js medir <raiz>` salvo indicação.

- Código vivo que cita as raízes: `git grep -n -E "fontes-legadas|fontes-t(\d|NNN|\[)|RAIZ_FONTE|RAIZ_COPIA" -- "*.js" ":!research/tarefas" ":!fontes-*"` = 125 linhas em 30 arquivos `.js` (inclui `docs/historico` e `research/evidencias`, que não são código vivo). Os que têm lógica foram todos tocados (§1); os que só têm comentário não.
- Arquivos que citam as raízes: `git grep -l -E "fontes-legadas|fontes-t[0-9]" -- <dir>` (o repositório cresce a cada hora; duas leituras): na montagem (HEAD `6fd211c0`) tarefas 2994, linhagens 549, oportunidades 209, revisões 101, total fora de `fontes-*` 3955 de 30629 rastreados; ao fechar este resultado (HEAD `03acb30a`) tarefas 3072, linhagens 549, oportunidades 209, revisões 102, total 4035 de 30805. Por varredura de texto na cópia (inclui não rastreados): 30611 arquivos de texto varridos, 114 ignorados por extensão binária, 4 por não decodificar UTF-8, **285967 citações ancoradas em 4188 arquivos** (285957 na forma antiga, 10 já em `fontes/...`), 506 aninhadas (caminho de bundle `.../arquivos/fontes-legadas/x`, que não dependem da raiz); 283279 resolviam literalmente e **2688 já não resolviam antes de qualquer patch** (placeholders `fontes-tNNN/`, globs, prosa: linha de base, não regressão). Por superfície (ancoradas, `tabelas/referencias-antes.stats.json`): bundle/evento de tarefa 250975, outras de tarefa 32080, ledger 637, linhagem 549, oportunidade 424, parecer 233, `.log.md` 182, código 204, dentro de `fontes-*` 493.
- Tropeços que a medição achou e o patch trata (nenhum estava no enunciado): (i) o `alvo:` de **todo sidecar** `.meta.md` de `fontes-tNNN` diz `fontes-tNNN/...` (`grep -h "^alvo:" -r fontes-t*/ --include=*.meta.md | cut -d/ -f1 | sort | uniq -c` = 50, 5, 1, 17, 5, 6 e 5 sidecars em t225, t270, t271, t275, t282, t310 e t320), e o `alvo:` de **todo histórico** `.meta.log.md` também; ambos são imutáveis e `validar.js` os compara por igualdade de caminho (109 erros `'alvo' declarado nao casa com o arquivo documentado` na primeira rodada de `validar.js` no `depois`, antes do patch de `validateHistories` [relato: a saída dessa rodada foi sobrescrita pela rodada final; o número é o `grep -c` que fiz nela]); (ii) o `montar-contexto.js` aceitava `fontes/lixo/x.md` pela porta "nascido no repositório" **sem checar cabeçalho** (a raiz `fontes` não casava `/^fontes-/i`): negativa vista vermelha; (iii) o plano de montagem (`plan`) tratava caminho de ledger antigo como "arquivo ausente" depois do movimento.

## 3. Critério de morte, braço a braço

| braço | comando | resultado |
|---|---|---|
| 1. sha256 de `fontes-*` muda ou some | `node codigo/inventario-sha256.js comparar tabelas/mover-inventario-antes.tsv tabelas/mover-inventario-depois.tsv`; `git diff --cached -M --name-status` (`tabelas/mover-git-diff-stat.txt`) | denominador **991 arquivos** em 8 raízes (fontes-legadas 704, t225 159, t270 19, t271 3, t275 55, t282 16, t310 20, t320 15): 991 iguais, 0 sumiram, 0 novos, 0 mudaram; 991 entradas `R100`, nenhuma A/D/M |
| 2. `validar.js`, `research:superficies`, `research:testes-quorum`, `npm test` com erro novo | `rodar-suite.sh`/`rodar-suite2.sh` em `antes` e `depois` | validar: 0 erro antes e depois (`10056 documentos, 10254 IDs, 218 em fontes[/]fontes-tNNN`); avisos 18 → 20, os dois novos são `digest nao bate com a ultima entrada do historico` de `FLUXO.md` e `agente-cientifico.md` (história por registrar pelo integrador, `tabelas/avisos-diff.txt`), nenhum de link; superfícies PASSOU nos dois (6 raízes); quórum 22/22 e gate TAP 29/29 nos dois; `npm test` 621 testes/611 pass/10 skip/0 fail antes → **637/627/10/0** depois (+16 = o arquivo novo; os 10 skips são os mesmos) |
| 3. citação pelo nome antigo deixa de resolver | `node codigo/medir-referencias.js comparar ref-antes.json ref-depois.json editados.txt` (`tabelas/referencias-comparar.txt`) e `node codigo/amostra-compat.js` | das **283173** citações ancoradas que resolviam literalmente antes, em arquivos que o patch não edita, **283173 resolvem depois por compatibilidade, 0 violações**; só 67 ainda resolvem literalmente (a compatibilidade carrega tudo). Pelo **código real** (`lib/legado.js` do `depois`): 1050 caminhos distintos, 1050 resolvem, 0 violações; por superfície: ledger 548/548, linhagem 1/1, oportunidade 38/38, parecer 35/35, tarefa/bundle/evento 858/858 e 1016/1016, código 7/7, `.log.md` 157/157. As 2688 que já não resolviam antes: 2678 continuam e 10 passaram a resolver. 22 arquivos editados pelo patch (106 citações) e `T-328/manifesto-montagem.md` (mutado pelo próprio ensaio) ficam fora da comparação, declarados |
| 4. catraca reprova AGENTS.md / âncora de §4 mais fraca / §2.5 ou §2.12 mudam | `validar.js` no `depois` (inclui `conferirCatraca`); `node codigo/…` teste "T-328 catraca"; `tabelas/agents-secoes-antes-depois.tsv` | catraca sem erro; sha256 das janelas §2.5, §2.12 e §2.0 de `AGENTS.md` **idênticos** antes e depois (`21f06485…`, `e5c6cfc6…`, `d3435497…`); só a janela §4 muda (`bd6118a4…` → `9b3c9b00…`). A âncora `agents-4-fontes-legadas` passa a exigir `fontes/fontes-legadas/ não é área de trabalho. Ninguém escreve lá`, que **contém** o texto antigo (só exige mais), e o teste prova que o texto antigo de §4 reprova a âncora nova. `ANCORAS_SHA256` `91c0da9e…` → `8126e4c6…` (calculado por `digestoDasAncoras()`), espelho no teste atualizado; `ANCORAS_MINIMAS` e as outras âncoras intactas |
| 5. `montar-contexto.js` recusa fonte válida / aceita raiz fora do padrão | testes `OP-908 *` portados e `T-328 montar *`; vermelho em `tabelas/vermelho-antes-do-patch-*.txt` | positivas: `fontes/fontes-t999/a.txt` com sidecar entra, também com `alvo:` antigo; real: 159/159 arquivos de `fontes/fontes-t225/` aceitos (teste "caso real", antes pulava por ausência). Negativas: `fontes/lixo/`, `fontes/t999/`, `fontes/solto.md`, `fontes-t999/` na raiz, `fontes/fontes-t999/nu.txt` sem sidecar recusados. **Vermelho antes do patch** (cópia `antes`, mesmos testes): 14 de 16 do arquivo novo, 5 de 6 de `fontes-externas-raiz`, 3 de 13 de `montar-contexto`, 10 de 25 de `guardas-superficie` reprovam; `fontes/lixo/x.md` era **aceito** pela ferramenta antiga |
| 6. exceção `fontes-t225` deixa de ser nomeada / vale por analogia | teste "T-328 guardas" | `EXCECOES_FONTES_T` continua `{"fontes-t225"}` (tamanho 1, igualdade exata); `fontes/fontes-t225/` sem sidecar passa; `fontes/fontes-t226/` sem tarefa reprova (`sem tarefa T-226`); `fontes-t225/` na **raiz** reprova (a exceção não vale no lugar antigo) |
| 7. depende de reescrever histórico datado ou editar conteúdo em `fontes-*` | `grep -E "^(research/tarefas/\|fontes)" tabelas/arquivos-alterados.txt \| wc -l` | **0**: nenhum arquivo de bundle, evento, parecer ou `fontes-*` está nos 23 patches; o movimento é rename puro (braço 1). `alvo:` de sidecar e de histórico (imutáveis) resolvem por compatibilidade, não por reescrita |

## 4. Desenho (cada decisão pode ser revertida pelo crítico)

**(a) Resolução por compatibilidade, um ponto único: `lib/legado.js`.** `resolverCompat(raiz, rel)`: o caminho como está; se não existe e casa `^(fontes-legadas|fontes-t\d+)(/|$)` (minúsculo, ancorado), o mesmo com `fontes/`; senão o pedido intacto. Rejeita `..`, caminho absoluto e caixa diferente. Reaproveitada por `validar.js` (wikilink, `alvo` de sidecar, `alvo` de histórico), `propriedade.js` (`origem_legada`), `montar-contexto.js` (alias legado, `alvo` de sidecar), `recertificar.js`, `propor.js`, `guardas-superficie.js`, painel. Também `partesLegadas`/`candidatosLegados` (as duas formas de `fontes-legadas`), `nomeCanonico`, `RAIZES_PRESERVADAS`, `raizesDeCopiaCongelada`, `foraDoPadraoDeFontes`. O ledger **não foi reescrito**: as 636 linhas dizem `fontes-legadas/...` e resolvem.

**(b) Caminho novo só no padrão ancorado `fontes/fontes-tNNN` (`^fontes\/fontes-t\d+$`).** `relativoLegado`/`raizDuravel` gravam `fontes/fontes-legadas/...` quando o arquivo está lá. Reprovam, em `validar.js`, `guardas-superficie.js` e na porta de `montar-contexto.js`: `fontes/<outra-coisa>/`, arquivo solto sob `fontes/`, e `fontes-tNNN/` na raiz (lugar antigo). Decisões que o crítico pode reverter: **(b1)** `fontes-legadas/` na raiz **não** é acusada (árvore não movida continua legível; muitas fixtures de teste usam o lugar antigo e passam sem edição); só `fontes-tNNN` na raiz é erro, porque ficaria sem conferência de sidecar. **(b2)** O pedido a `montar-contexto` por `fontes-tNNN/...` (forma antiga) é recusado, sem compatibilidade: a compat vale para ler citação, não para criar bundle. **(b3)** `fontes/fontes-legadas/` é raiz legada e fica **fora** da porta "nascido no repositório". **(b4)** Linha do manifesto de montagem para entidade do ledger continua com o caminho **do ledger** (o teste `OP-363` em `operacao.test.js` exige o texto igual à origem declarada); `build` resolve pelo alias e a morada real vai em `resolved_path` da prova de contexto. `plano-antes-depois.js`: 33 linhas, mesmos entidade e caminho antes e depois, 31 com mesmo sha256 (os 2 diferentes são `FLUXO.md` e o papel, que o patch edita). **(b5)** Painel: lista fechada `["research", "fontes/fontes-legadas", "fontes-legadas"]`; `fontes/fontes-tNNN` **não** é servida (nunca foi).

**(c) Texto de norma.** `AGENTS.md` §4: cinco trechos (raiz nova, não é área de trabalho, só o declarado, `relativoLegado`, wikilink de exemplo) mais um bullet novo sobre a compatibilidade; sem palavra de anulação da janela (`revogad`, `exceção`, `recomenda-se` …). `FLUXO.md`: §10 (tabela, "Cópia congelada", exceção histórica, nota do movimento), §11 (novo parágrafo "Onde está o legado") e o comando do passo 6 de §12. §11 não tinha caminho algum; o que o contrato chamou "§10 e §11" está em §10 e §12. `agente-cientifico.md` §0.1: 3 linhas (opcional).

**(d) Movimento.** `codigo/mover-fontes.js`: aborta (exit 2) sem mexer se `fontes/` não está vazia, se alguma raiz está suja no Git ou se disco ≠ rastreados; depois do `git mv` confere conjunto e sha256 (exit 1 se divergir). Não faz commit.

## 5. O que o integrador faz (sequência medida no ensaio)

1. `git apply` dos 23 patches (`tabelas/patch-*.diff.txt`) e cópia de `codigo/fontes-raiz-t328.test.js` para `research/testes/`.
2. `node codigo/mover-fontes.js` (dry-run) e depois `--executar`, na raiz real, com a árvore limpa nas oito raízes.
3. `npm run research:preflight` e `npm test`.
4. Histórico (`npm run research:historico`) de cada arquivo sob `research/` alterado, em especial `FLUXO.md` e `agente-cientifico.md`, que hoje geram os 2 avisos novos; README.md §5/§8, `docs/historico/README.md`, Z-115 e a memória (item (e) do contrato, não do executor).
5. Nível 3: `AGENTS.md`, `validar.js`, `catraca-normativa.js` e `catraca-normativa.test.js` tocados exigem 3 linhagens (executor, crítico, integrador de rótulos distintos); a catraca roda em `concluida`. Instalar com os 4 de uma vez: `catraca-normativa.test.js` e `catraca-normativa.js` espelham `ANCORAS_SHA256`.

## 6. O limite: o que a compatibilidade NÃO cobre (medido)

`tabelas/limite-compatibilidade.txt` (comandos e saídas):
- **Script que monta o caminho antigo à mão.** 95 arquivos de `research/tarefas/*/outbox/codigo/` citam as raízes (`git grep -l … ":(glob)research/tarefas/*/outbox/codigo/**"`); pelo menos `T-228/outbox/codigo/conferir-oam.js:25` e `T-237/.../aplicar-norma-t237.js:77` leem a árvore **viva** por `fontes-t225/...` e passam a dar ENOENT; os demais leem bundle ou cópia. Não rodei esses scripts (limite: lido, não executado).
- **Comando de shell em documento.** 23 `.md` de outbox têm linha de comando (`node|grep|git|cat|… fontes-…/`) que não roda literalmente depois do movimento (o texto continua certo como registro).
- **Citação com barra invertida** (28 arquivos), **caixa diferente** (`Fontes-Legadas/`), **relativa** (`../fontes-…`) e **raiz isolada** sem barra: a regex de `resolverCompat` não as alcança; a varredura de `medir-referencias.js` também não (conta só ancoradas com `/`).
- **Citação por URL do painel** (`/raw/fontes-legadas/...`): não há compat em `rotaRaw`.
- **Wikilink `[[fontes-tNNN/...]]`** pelo nome antigo: nunca resolveu (resolve relativo ao arquivo) e continua assim; só `fontes-legadas/` e `fontes/` são raízes de wikilink.
- **Citante dentro de `fontes-*`** (493 ancoradas): imutável; resolvem pelo mesmo `resolverCompat` quando lidas pelas ferramentas.
- Escopo de medição: só texto UTF-8 (114 binários e 4 não UTF-8 fora); `.rag/`, `.git`, `node_modules`, `.lake` fora da cópia.
- **O que o ensaio não prova**: que a árvore real, no momento da instalação, tem o mesmo conteúdo (por isso `bases.tsv` e `git apply --check`); que testes futuros que copiem `research/ferramentas` sem `lib/` não quebrem (propostas.md, item 2).

## 7. Anomalias e erros

- Testes que copiam `research/ferramentas` para raiz temporária sem `lib/` passaram a falhar (`MODULE_NOT_FOUND`): `T-177 ponta-a-ponta` (copia `validar.js`) e `T-174 E3.6`/`T-201 M3` (copiam `despertar.js` → `propor.js`). Conserto: `lib/legado.js` na lista de cópia do teste de nível 3 e `require` preguiçoso em `propor.js`. Dois testes `T-174 E3.7/E3.8` falharam com `git show 31a9b3fc` **só porque** o ensaio tinha um `.git` próprio sem aquele commit; rodei o `npm test` final sem esse `.git` (movido para `t328-ensaio/git-depois-parado`).
- `operacao.test.js:653` afirmava `existsSync(PROJECT_ROOT + origem_do_ledger)`: ajustado para `resolverCompat`.
- Errata das transições da etapa 0 (eventos `000002` a `000005`, imutáveis): passei o motivo com `--motivo`, e a flag de `tarefas.js transition` é `--reason`; os eventos gravaram só "Transicao operacional.". O motivo que eu pretendia registrar está aqui: bundle congelado com 41 fontes (`bundle/prova-contexto.md`), `totalBytes` 807944 de 1000000, 14 dependências estáticas e os arquivos grandes em Exclusões, tarefa de plataforma sem portão de precedência, ensaio em cópia da árvore de trabalho (Z-110); aceite: `sha256sum bundle/contexto.md` igual ao `contexto_sha256` de `prova-contexto.md` (`839f6adde673…`). Lease reaberta por `lease.js acquire` (a anterior expirou).
- A cópia do ensaio mutou `T-328/manifesto-montagem.md` (por `plano-antes-depois.js`): só na cópia, e excluído da comparação de referências.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: mover uma raiz de caminhos sem reescrever registro datado = nome interno preservado (o nome antigo vira sufixo do novo) + um único resolvedor "como está, senão com prefixo" + padrão ancorado só para o que se cria + medição de que tudo que resolvia antes resolve depois (denominador por citação). Frentes candidatas: qualquer reorganização de pasta com histórico imutável (`research/projecoes`, `artigos/`, `lean/`). Custo de testar: uma varredura como `medir-referencias.js` (~3 min em 30 mil arquivos) mais um resolvedor de ~20 linhas. Risco de falsa analogia: aqui o prefixo é uniforme (`fontes/`); reorganização que renomeia o nome interno ou divide uma raiz em várias não tem função de compatibilidade de uma linha, e o que precisa de gate é a unicidade do destino. Transferência gera hipótese, não prova.
