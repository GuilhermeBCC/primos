---
id: research.tarefas.T-327.outbox.resultado
tipo_documento: evidencia.resultado_processado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
---

# T-327 — o estado `arquivada` para oportunidade aceita obsoleta (`aceita -> arquivada`)

Executor: `sub-orq1209-a` (papel `agente-cientifico`, etapa 0 e etapa 1). Tarefa de **plataforma**; nenhum claim é promovido, nenhuma
oportunidade real é arquivada, nenhum `.md` de OP existente é editado, `AGENTS.md` e `catraca-normativa.js` não são tocados, `research/tarefas/T-325`
não é lido nem tocado. Estado de execução: **passou** o critério pré-registrado (nenhum dos seis braços do critério de morte disparou, §3).
`passou` é estado de execução, não mérito: o `revisor-critico` julga.

**Rota de entrega.** O papel `agente-cientifico` não escreve fora da `outbox/` (`agente-cientifico.md` §1 e §10), então **nenhum arquivo vivo foi
editado**: o conserto está em arquivos inteiros e em diffs na `outbox/`, e a instalação é do integrador (§2). O ensaio rodou numa **cópia** da árvore
viva, `C:\Users\guilh\AppData\Local\Temp\t327-ensaio-orig`, tirada em 2026-12-09 do disco (`git rev-parse HEAD` no início do ensaio: `86e8a9848d0deb3b8bbb0fa7075c247d53274ab4`,
mais o working tree sujo daquele momento), e numa árvore enxuta, `C:\Users\guilh\AppData\Local\Temp\t327-mut`, para a matriz de mutações. Depois de tudo,
`git status --short research/ferramentas research/schemas research/governanca research/testes test lib package.json AGENTS.md research/oportunidades research/projecoes`
na árvore real devolveu 0 linhas.

## 1. O que a entrega contém, arquivo a arquivo

| arquivo da outbox | destino | o que mudou |
|---|---|---|
| `codigo/oportunidades.js` | `research/ferramentas/oportunidades.js` (arquivo inteiro; base `sha256` `4c1524ce1b6b…`, a do bundle) | `STATES` ganha `arquivada` (7 estados). Função nova `arquivarOportunidade(id, {motivo, papel, raiz})` e a auxiliar `registrarDecisaoDeArquivo`. Comando de CLI `arquivar`. `renderQueue` ganha a seção `## Arquivadas (…)` depois de `Recusadas`. O texto de uso nomeia `arquivar` e `arquivada`. `aferirFila`: só o comentário (a lista padrão não muda, §5). Exporta `arquivarOportunidade` e `PAPEL_QUE_ARQUIVA`. `listar --estado arquivada` não precisou de código (o filtro é genérico); está travado em teste |
| `codigo/validar.js` | `research/ferramentas/validar.js` (arquivo inteiro; nível 3) | `OPPORTUNITY_STATES` ganha `arquivada`; um guarda novo em `validateOpportunity`: `arquivada` exige motivo escrito em `## Decisao`, **descontando comentários HTML** antes de medir os 20 caracteres. O guarda de `recusada` fica como estava (§7, anomalia 2) |
| `codigo/despertar.js` | `research/ferramentas/despertar.js` (arquivo inteiro) | `ESTADOS_DE_BLOQUEIO_CAIDO` passa de `{encerrada, recusada}` a `{encerrada, recusada, arquivada}`, com o comentário que diz por que é o contrário de `sem_desfecho` |
| `codigo/retrospectiva.js` | `research/ferramentas/retrospectiva.js` (arquivo inteiro) | as **três** listas que tratam `encerrada` e `recusada` como terminais (defeitos vivos por classe em `medir`, deduplicação de `emitir`, `TERMINAIS_OP` de `medirNaoAplicado`) ganham `arquivada`; a prosa do relatório (`renderizar`) também |
| `schema/oportunidade.schema.md` | `research/schemas/oportunidade.schema.md` (arquivo inteiro) | o enum de `estado` ganha `arquivada`; a regra de `arquivada` (o que afirma, que é terminal, aresta única, o que o validador cobra e o que não cobra); uma linha na tabela de invariantes |
| `governanca/FLUXO.md` | `research/governanca/FLUXO.md` (arquivo inteiro) | §3: causa caída passa a `encerrada`, `recusada` ou `arquivada`. §7: lista de estados (`aceita → arquivada`), linha `arquivar` na tabela de atos, parágrafo `arquivada (DEC-016, T-327)` com os limites declarados, e `arquivada` entre os que derrubam a causa de bloqueio |
| `governanca/DECISOES.md` | `research/governanca/DECISOES.md` (arquivo inteiro) | linha `DEC-016` na tabela e a seção `DEC-016` com a ordem do dono verbatim (*"crie um estado arquivado e passe as obsoletas para la"*, 2026-12-09), o decidido, o que não muda, diretriz 2 (com o número 224, §6), o risco e como saber se falhou |
| `codigo/oportunidades-arquivada.test.js` | `research/testes/oportunidades-arquivada.test.js` (arquivo novo) | 12 testes com fixtures (§4) |
| `tabelas/patch-*.diff.txt` | — | os nove diffs: sete arquivos, o teste novo, e **uma linha** em `test/run.js` (`ARQUIVOS`). `git apply --check` de cada um contra os originais congelados do bundle saiu `rc=0`; aplicados, reproduzem os arquivos da `outbox/` (comparação com `CRLF` removido, porque `git apply` neste Windows grava `CRLF`) |
| `codigo/mutacoes.js`, `codigo/medir-oportunidades.js`, `codigo/medir-recusada-placeholder.js`, `codigo/medir-pontos-nao-alterados.js`, `codigo/run-suites.sh`, `codigo/registrar-historicos.sh` | só medição e instalação | os instrumentos usados nas seções 3 a 6 e os comandos de histórico que o integrador roda |
| `tabelas/*.txt` | — | as saídas brutas citadas abaixo |

`sha256` dos arquivos entregues (conteúdo com `CRLF → LF`, convenção de `agente-cientifico.md` §6; todos já estão em LF, `grep -c` de `\r` deu 0):

| arquivo | sha256 |
|---|---|
| `codigo/oportunidades.js` | `44be9fdb90151394d16f1ea749b637d1422171b3ebe10cfdd86677d52be6718c` |
| `codigo/validar.js` | `600a08e791fbfae2ace4fb62a7bb03903e738fa251a52d1a09b658ca171c0ceb` |
| `codigo/despertar.js` | `6a7dafe36e15ecf39bc931bdf055655363a949aed61b39f19749fc027f8632c4` |
| `codigo/retrospectiva.js` | `2ad056df1e221d9098995820ec0dd991e97b0bf57fdb269cc495cba2661932dd` |
| `codigo/oportunidades-arquivada.test.js` | `0e6cbc65efd106bd0ef0056c56d2eea819ea2e5c842f6c675c37d68c66484b32` |
| `schema/oportunidade.schema.md` | `0faad954ba84de269e9e68cb8d06094f51c44b8edd47492e87b4c3eb7b3578fa` |
| `governanca/FLUXO.md` | `404c03a097c90ca70c1e80890bbdbf275be4ba7adf30e9e8b3d172e85a454508` |
| `governanca/DECISOES.md` | `cdc1d3fe9cfbcf87486f53e8ac2c9c2e63f02b3b638b710f22574f9cbadae71b` |

Comando que os produziu: `tr -d '\r' < <arquivo> | sha256sum`.

## 2. Instalação (do integrador) e três avisos que ela exige

1. **Aplicar os diffs, não copiar os arquivos inteiros.** `validar.js` é arquivo que outras tarefas editam (o `T-326` o editou, e a base deste ensaio já o tem); copiar `codigo/validar.js` por cima apagaria
   qualquer mudança que entrar depois da base `sha256` `69e3f66a94f4…` do bundle. `git apply tabelas/patch-research_ferramentas_validar.js.diff.txt` falha com mensagem se a base mudou, que é o comportamento certo. O mesmo vale para os outros seis.
2. **Três entradas de histórico, no mesmo ato da instalação.** `FLUXO.md`, `DECISOES.md` e `oportunidade.schema.md` têm `.log.md` (`FLUXO.md` §9). Sem as entradas, `node research/ferramentas/validar.js` na cópia ganha **3 avisos** (`mudou fora do protocolo — digest nao bate…`), medido em `tabelas/validar-antes.txt` (18 avisos) e `tabelas/validar-depois-sem-historico.txt` (21 avisos). Os três comandos exatos, com o motivo, estão em `codigo/registrar-historicos.sh`; com eles a saída é **byte a byte igual** à de antes (§3, braço 6). Arquivos `.js` não têm `.log.md`, e o teste novo não precisa de log (`ls research/ferramentas/*.log.md research/testes/*.log.md` devolveu nada, nos dois padrões).
3. **Nível 3.** `validar.js` é arquivo de nível 3 (`FLUXO.md` §14): `tarefas.js` recusa `concluida` abaixo de 3 linhagens independentes com papel, e a catraca roda em `concluida` (`CATRACA_N3_REPROVADA`). A catraca **passa** com o `validar.js` novo (§4). O quórum é do rito, não deste resultado.
4. **Uma linha em `test/run.js`** (`ARQUIVOS`, depois de `oportunidades-saida-sem-desfecho.test.js`): `tabelas/patch-test_run.js.diff.txt`. Sem ela `npm test` não roda o teste novo.
5. Depois da primeira OP arquivada de verdade, `node research/ferramentas/oportunidades.js fila` regenera a projeção: `arquivar`, como `aceitar` e `encerrar`, não regenera a fila sozinho.

## 3. Critério de morte, braço a braço

Critério de `tarefa.md`: morre se (1) o teste novo passar igual sem o conserto; (2) `arquivar` aceitar OP fora de `aceita`; (3) aceitar sem `--papel planejador`; (4) aceitar motivo com menos de 20 caracteres; (5) `arquivada` valer como causa viva no despertar; (6) `validar.js` ou `npm test` ficarem vermelhos por causa da mudança.

| braço | resultado | de onde vem |
|---|---|---|
| 1. teste novo passa sem o conserto | **não disparou**: 12 de 12 reprovam sem o conserto, **todos por asserção** (0 `TypeError`/`ReferenceError`/`Cannot find` na saída); e 19 de 19 mutações do conserto, uma de cada vez, são mortas por pelo menos um teste | §4 |
| 2. aceita OP fora de `aceita` | **não disparou**: `aberta`, `em_tarefa`, `sem_desfecho`, `encerrada`, `recusada` e a própria `arquivada` recusam, cada uma com `X -> arquivada` e `FLUXO.md secao 7` na mensagem, e sem mudar um byte da OP nem do histórico; mutações M03 e M04 (aceitar `aberta`, aceitar `arquivada`) são mortas | teste 5 de `oportunidades-arquivada.test.js`; `tabelas/mutacoes.txt` |
| 3. aceita sem `--papel planejador` | **não disparou**: papel `undefined`, `null`, `""`, `revisor-integrador`, `agente-cientifico`, `revisor-critico`, `diretor`, `Planejador`, `sistema` recusam; mutação M05 (sem checar papel) é morta; pela CLI, ausente e `revisor-integrador` saem `1` | testes 6 e 8 |
| 4. aceita motivo < 20 caracteres | **não disparou**: `undefined`, `null`, `""`, `"curto"`, `"true"`, 19 caracteres e 19 caracteres com espaços nas pontas recusam; 20 caracteres passam (a fronteira); M06 morta; pela CLI, `"curto"` sai `1` | testes 6 e 8 |
| 5. `arquivada` causa viva no despertar | **não disparou**: com duas tarefas bloqueadas, uma por OP `aceita` (a mais antiga) e outra por OP `arquivada`, `despertar` serve primeiro a presa à `arquivada` com `bloqueio_caiu: true` e `porque` "OP-9612 esta arquivada: o bloqueio caiu"; a presa à `aceita` segue com `bloqueio_caiu: false`; M15 (tirar `arquivada` do conjunto) é morta | teste 11 |
| 6. `validar.js` ou `npm test` vermelhos | **não disparou**: `validar.js` na cópia, antes e depois (com as três entradas de histórico), saída **idêntica byte a byte** (`diff` sem saída; `PASSOU: 10048 documentos, 10246 IDs, 218 em fontes-tNNN/, 18 aviso(s)` nos dois); `npm test` antes `tests 621, pass 611, fail 0, skipped 10`, depois `tests 633, pass 623, fail 0, skipped 10` (+12 = os testes novos); catraca `PASSOU: 35 ancoras de nivel 3 intactas em 4 arquivos`; `npm run research:preflight` `exit=0` | §5 |

## 4. Prova de que o teste novo reprova sem o conserto

**Como foi feito.** O teste novo, `oportunidades-arquivada.test.js`, roda contra a cópia **sem** a mudança (os cinco arquivos executáveis e o schema restaurados do bundle,
`sha256` conferido: `oportunidades.js` `4c1524ce1b6b…`, `validar.js` `69e3f66a94f4…`, `despertar.js` `4222bedba52e…`, `retrospectiva.js` `d0051bcf4622…`, schema `3e730e33f2ad…`) e contra a cópia **com** a mudança. Não se usou `git stash`.

```
# sem o conserto (tabelas/novo-teste-sem-conserto.txt)
node --test research/testes/oportunidades-arquivada.test.js   ->   ℹ tests 12   ℹ pass 0   ℹ fail 12
# com o conserto (tabelas/novo-teste-com-conserto.txt)
node --test research/testes/oportunidades-arquivada.test.js   ->   ℹ tests 12   ℹ pass 12   ℹ fail 0
```

O teste foi escrito para reprovar por **comportamento**, e a primeira asserção das provas da função nova diz por escrito que ela falta, em vez de lançar `TypeError`. As
asserções que caem sem o conserto, lidas de `tabelas/novo-teste-sem-conserto.txt`: `STATES de oportunidades.js tem de ter 'arquivada'`; `oportunidades.js tem de exportar arquivarOportunidade`
(os testes de aresta); `arquivar saiu 1: uso: oportunidades.js <criar|fila|listar|aceitar|encerrar|…` (a CLI cai no texto de uso); `arquivada com motivo escrito tem de passar no
validador` (o validador diz "estado de oportunidade invalido"); `o enum de estado do schema tem de listar arquivada: aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada`;
`a causa caida vem antes da viva` (`actual: 'T-961', expected: 'T-962'`: sem o conserto a presa à `arquivada` não sobe); `arquivada sai de 'nao aplicado' como recusada` (`actual: ['OP-001','OP-003']`).

**Matriz de mutações** (`codigo/mutacoes.js`, saída em `tabelas/mutacoes.txt`): com o conserto inteiro, o controle dá `exit=0`; depois reverte-se **um trecho por vez** e roda-se o teste. `grep -c NENHUM tabelas/mutacoes.txt` devolve 0 e `grep -c reprovam` devolve 19.

| mutação | testes que reprovam |
|---|---|
| M01 `STATES` sem `arquivada` | 2 |
| M02 fila sem a seção `Arquivadas` | 1 |
| M03 `arquivar` aceita também `aberta` | 1 |
| M04 `arquivar` aceita também `arquivada` (laço) | 2 |
| M05 `arquivar` sem checar o papel | 2 |
| M06 motivo mínimo 5 em vez de 20 | 2 |
| M07 `arquivar` não escreve `## Decisao` | 2 |
| M08 `arquivar` não grava histórico | 2 |
| M09 `arquivar` sobrescreve o texto que a seção já tinha | 1 |
| M10 CLI sem o comando `arquivar` | 1 |
| M11 `arquivar` não troca o estado | 3 |
| M12 `validar` sem `arquivada` em `OPPORTUNITY_STATES` | 4 |
| M13 `validar` sem o guarda de motivo em `arquivada` | 1 |
| M14 `validar` conta o comentário HTML como motivo | 1 |
| M15 `despertar` sem `arquivada` no conjunto de bloqueio caído | 1 |
| M16 `retrospectiva`: `por_classe` conta `arquivada` | 1 |
| M17 `retrospectiva`: `emitir` deduplica contra `arquivada` | 1 |
| M18 `retrospectiva`: "não aplicado" conta `arquivada` | 1 |
| M19 schema sem `arquivada` no enum | 1 |

(contagens lidas de `tabelas/mutacoes.txt`, que também nomeia os testes.) Limite: a matriz cobre os trechos que o conserto **escreveu**; uma lista de estado esquecida por completo (um ponto que ninguém enumerou) não é pega por ela, e é para isso que existe a varredura da §6.

## 5. Testes: comando e saída

Todos rodados na cópia, `cwd` na raiz dela. Antes = originais; depois = conserto, três entradas de histórico e a linha em `test/run.js`.

| comando | antes | depois |
|---|---|---|
| `node --test research/testes/oportunidades-saida-sem-desfecho.test.js` | `tests 3 pass 3 fail 0` | `tests 3 pass 3 fail 0` |
| `node --test research/testes/oportunidades-faixa-falhou-cancelada.test.js` | `tests 6 pass 6 fail 0` | `tests 6 pass 6 fail 0` |
| `node --test research/testes/planejar.test.js` | `tests 4 pass 4 fail 0` | `tests 4 pass 4 fail 0` |
| `node --test research/testes/painel.test.js` | `tests 36 pass 36 fail 0` | `tests 36 pass 36 fail 0` |
| `node --test research/testes/operacao.test.js` | `tests 201 pass 201 fail 0` | `tests 201 pass 201 fail 0` |
| `node --test research/testes/oportunidades-arquivada.test.js` | `tests 12 pass 0 fail 12` | `tests 12 pass 12 fail 0` |
| `npm test` | `tests 621 pass 611 fail 0 skipped 10`, exit 0 | `tests 633 pass 623 fail 0 skipped 10`, exit 0 |
| `node research/ferramentas/validar.js` | `PASSOU: 10048 documentos, 10246 IDs, 218 em fontes-tNNN/, 18 aviso(s)`, exit 0 | idêntico byte a byte (`diff validar-antes.txt validar-depois.txt` sem saída) |
| `node research/ferramentas/catraca-normativa.js conferir` | — | `[CATRACA] PASSOU: 35 ancoras de nivel 3 intactas em 4 arquivos` |
| `npm run research:preflight` | — | `exit=0`: `[RESEARCH] PASSOU … 18 aviso(s)`, `[SUPERFICIES] PASSOU`, `[GATE-QUORUM] PASSOU: 29 testes de quorum executados, 0 skip, 0 todo, 0 fail, 0 cancelled`, `ℹ tests 22 pass 22` |

Saídas brutas: `tabelas/suites-antes.txt`, `tabelas/suites-depois.txt`, `tabelas/npm-test-antes.txt`, `tabelas/npm-test-depois.txt`, `tabelas/validar-antes.txt`, `tabelas/validar-depois.txt`, `tabelas/catraca-depois.txt`,
`tabelas/preflight-depois.txt`. Os `skipped 10` são os mesmos antes e depois (nenhum teste novo pulado, e `GATE-QUORUM` confere 0 skip nos de quórum).

**Recusa de porta do `tarefas.js`, com a mensagem literal.** A primeira tentativa de `transition --status resultado_entregue` saiu com `[CODIGO_SEM_INTERFACE] medir-oportunidades.js: artefato outbox/codigo precisa exportar a interface reutilizavel.` (`tarefas.js` linhas 253-262 exigem, em todo `.js` de `outbox/codigo`, `module.exports` e a execução sob `if (require.main === module)`). Os cinco `.js` que não tinham isso (os quatro instrumentos `medir-*.js`/`mutacoes.js` e o teste novo) ganharam uma `main()` exportada e o `if (require.main === module)`, como `T-326` fez com os seus; o corpo não mudou. Reconferido depois do ajuste: `oportunidades-arquivada.test.js` 12 de 12 com o conserto e 0 de 12 sem ele (0 erros de símbolo ou carga), os instrumentos devolvem as mesmas saídas, a matriz de mutações dá de novo 19 de 19 e `npm test` dá de novo `tests 633 pass 623 fail 0 skipped 10`. Os números e os `sha256` desta seção e da §1 são os da versão final.

**Um deslize meu, declarado.** A primeira rodada de `npm test` na cópia deu `fail 4` (um de `T-242` e três de `T-326 escritor e leitor`). Não era o conserto: a cópia não tinha `lean/` nem `artigos/`,
que esses testes leem. Copiei os dois diretórios (`lean/` sem `.lake`) e a rodada seguinte deu `fail 0`; a rodada de baseline já foi feita na cópia completa. O primeiro `validar.js` do baseline também saiu com `exit=1`
("origem legada nao existe") pelo mesmo motivo, sem `fontes-legadas/`, e foi refeito depois de copiá-la; é a segunda saída que está em `tabelas/validar-antes.txt`.

## 6. O que a ferramenta faz com uma OP real, e as medições que o contrato pede

A `sonda` abaixo roda na árvore enxuta, com uma OP criada por `oportunidades.js criar`, aceita por `aceitar` e arquivada por `arquivar` (raiz descartável; nenhuma OP real tocada):

```
OP-001: aceita -> arquivada
secao '## Decisao' e historico escritos no mesmo ato em research/oportunidades/OP-001-….md e research/oportunidades/OP-001-….log.md
| 3 | 2026-12-09 | planejador | oportunidades.js arquivar | reclassificacao | o alvo foi removido; comando que prova: git log --diff-filter=D -- x.js | 92f98d0da192 |
## Decisão
**Arquivada pelo planejador em 2026-12-09.** o alvo foi removido; comando que prova: git log --diff-filter=D -- x.js
OP-001 [pesquisa/arquivada] T-327 sonda          (listar --estado arquivada)
[OPORTUNIDADES] OP-001: aresta arquivada -> arquivada nao existe em research/governanca/FLUXO.md secao 7; arquivar so sai de aceita.   (segundo arquivar, exit=1)
```

Medições sobre a cópia (`codigo/medir-oportunidades.js`; saída em `tabelas/medir-oportunidades.txt`; denominador: `OPs lidas = 1078`, `por estado = {"encerrada":558,"sem_desfecho":40,"aceita":224,"recusada":100,"aberta":153,"em_tarefa":3}`):

- `aceita` são **224** (`node research/ferramentas/oportunidades.js listar --estado aceita` devolveu `224 oportunidade(s) (estado=aceita)`; a contagem de `medir-oportunidades.js` bate). O número está em `DEC-016`.
- **Todas as 224 têm texto real em `## Decisão`** (`>=20 sem comentario=224`, `sem a secao=0`): é por isso que `arquivar` **preserva** o texto da seção e acrescenta o parágrafo depois dele. Sobrescrever a seção apagaria a decisão de aceite de 224 de 224 (mutação M09 é morta por teste).
- `aceita` citadas em algum `tarefa.md`: **41**; citadas em tarefa **viva**: **1** (`OP-566 <- T-189 (bloqueada)`). `arquivar` **não confere** isso (§8).
- `recusada`: 100, e **100** têm texto real na seção, **0** passam só pelo comentário do template.
- `destino: lab` por estado (`tabelas/destino-lab-por-estado.txt`, denominador 1078 arquivos `OP-*.md` sem `.log.md`, controle positivo `^estado: aceita` reencontrou 224): `aberta 23, aceita 3, em_tarefa 1, encerrada 11, recusada 1, sem_desfecho 1`.

## 7. Divergências do contrato, anomalias e erros meus

1. **O contrato diz que `aceitar` grava `## Decisao`; não grava.** Lendo `aceitarOportunidade` em `codigo/oportunidades.js` (o corpo é o do bundle), ela grava estado, `atualizado_em` e a linha do `.log.md`, e **não escreve a seção**. Para `arquivar` a seção é escrita no mesmo ato, e o texto que já estava nela é preservado. É leitura do código, não comando; o que a confirma é o teste 2, que parte de `aceita` com a seção do template e acha o parágrafo depois do ato.
2. **O guarda de `recusada` passa com a seção intocada.** `codigo/medir-recusada-placeholder.js` (`tabelas/medir-recusada-placeholder.txt`): `recusada com a secao ## Decisao so com o comentario do template: PASSA`; `arquivada` na mesma fixture: `REPROVA -> … estado 'arquivada' exige motivo escrito em '## Decisao' (comentario HTML do template nao conta)`. Efeito no acervo: 0 de 100 (§6). Não corrigi `recusada` (fora do escopo); está em `propostas.md`.
3. **O validador não cobra o rastro do ato para `arquivada`.** Diferente de `sem_desfecho`, uma OP posta em `arquivada` à mão, com a seção preenchida e só a entrada de criação no `.log.md`, passa: é exatamente a fixture do teste 9. O contrato pediu só o motivo escrito (como `recusada`); está escrito no schema, em `FLUXO.md` §7 e em `DEC-016`, e em `propostas.md`.
4. **Erro meu no evento de `contexto_pronto`.** O `--reason` da transição diz "28 fontes"; a conta certa é **23** (as 23 linhas de dados da tabela `Fontes incorporadas` em `bundle/prova-contexto.md`, contadas por `awk` sobre a seção; `totalBytes 762009` está certo). O evento é imutável; a correção é esta nota.
5. **`aferirFila` e o template.** O template de `createOpportunity` ainda diz, no comentário de `## Decisão`, "aceita | recusada" e `aferirFila` mantém a lista padrão `aberta, aceita, em_tarefa, sem_desfecho`: `arquivada` fica fora da aferição por omissão, como `recusada` e `encerrada` ("a decisão já foi tomada e reler não muda nada"). Só o comentário foi acrescentado; o comportamento não mudou.
6. **O teste novo fica fora de `TESTES_QUORUM`.** O `research:testes-quorum` filtra por nome (`T-196|DEC-014|T-313|T-314|T-317|o quorum conta`) e o teste novo não entra nessa lista, então `TESTES_QUORUM` da catraca não é tocada.

## 8. Pontos que enumeram estados de OP

**Como a lista foi feita.** `node research/ferramentas/busca-literal.js buscar --termo sem_desfecho --termo recusada --em research/ferramentas --em research/testes --em lib --em test --em server.js --em brain.js --controle sem_desfecho::research/ferramentas/oportunidades.js --controle recusada::research/ferramentas/validar.js --max-hits 5000` (saída bruta em `tabelas/busca-estados-de-op.txt`). Motor: `rg-harness`, `ripgrep 14.1.1 (rev 1ed812db0c)` (via `ARGV0=rg`; a própria ferramenta declara a rota como frágil). **Denominador:** `arquivos_varridos: 89`, `arquivos_ilegiveis: []`, `linhas_divergentes: 0`, `total_hits: 406`. **Controle positivo:** os dois termos foram reencontrados nos arquivos de controle. **Por que esses dois termos:** `sem_desfecho` é o estado que só entrou em listas por `T-170`, então toda enumeração completa de estados o cita; `recusada` pega as listas que o omitem de propósito (os pares terminais de `retrospectiva.js`). A varredura é literal: **uma lista escrita com outra grafia, ou construída em tempo de execução, não aparece** (limite declarado).

Arquivos com hit (21), e o que cada um é:

| arquivo (hits) | o que enumera | `arquivada` |
|---|---|---|
| `research/ferramentas/oportunidades.js` (38) | `STATES`, `renderQueue`, `aferirFila`, `ORIGENS_QUE_ENCERRAM`, `aceitarOportunidade`, `marcarSemDesfecho`, texto de uso | **mudou**: `STATES`, `renderQueue`, `arquivar`, uso. **NÃO mudou**: `ORIGENS_QUE_ENCERRAM` (`arquivada` é terminal e não encerra: `encerrar` de `arquivada` recusa com `arquivada -> encerrada nao existe`, teste 7); `aceitarOportunidade` (só sai de `aberta`; `arquivada -> aceita` recusa, teste 7); `marcarSemDesfecho` (só sai de `em_tarefa`); `aferirFila` (lista padrão, §7.5) |
| `research/ferramentas/validar.js` (13) | `OPPORTUNITY_STATES`, guardas de `recusada`, `sem_desfecho`, `encerrada`, Par 6 | **mudou**: `OPPORTUNITY_STATES` e o guarda novo. **NÃO mudou**: guardas de `sem_desfecho` e `encerrada` (cada um cobra o rastro do próprio ato); Par 6 (compara os três conjuntos por enumeração, não por literal: passou a exigir `arquivada` nos três sem edição, e o teste 10 prova que acusa se faltar em um) |
| `research/ferramentas/despertar.js` (109) | `ESTADOS_DE_BLOQUEIO_CAIDO`; ramos de `porqueDaBloqueada`; `paraLab` (`aberta` ou `aceita`); a maioria dos hits é `recusadas`, array de recusas, que não é estado de OP | **mudou**: `ESTADOS_DE_BLOQUEIO_CAIDO`. **NÃO mudou**: `porqueDaBloqueada` (a causa caída usa `${causa.estado}`, sem lista: o teste 11 lê `OP-9612 esta arquivada: o bloqueio caiu`); `paraLab` em ~1546 (`aberta`/`aceita` só: `arquivada` fica fora por omissão, que é o certo, uma OP arquivada não vai a curador) |
| `research/ferramentas/retrospectiva.js` (17) | os três pares terminais; bucket `aceitas` (`aceita` ou `em_tarefa`); `para_lab` (`!== "encerrada"`); situação de `sem_desfecho` | **mudou**: os três pares e a prosa de `renderizar`. **NÃO mudou**: o bucket `aceitas` (`arquivada` não é "aceita e alguém trabalhando"); as ramificações de `sem_desfecho`; **`para_lab` (~l.568)**: `!== "encerrada"` já conta `recusada`, e hoje há 1 `recusada` e 0 `arquivada` com `destino: lab` (`tabelas/destino-lab-por-estado.txt`); mexer ali mudaria também a semântica de `recusada`, o que o contrato não pediu. Fica registrado, sem proposta própria (efeito: uma OP `arquivada` com `destino: lab` entraria no contador `oportunidades.para_lab` da retrospectiva) |
| `research/ferramentas/tarefas.js` (2) | `ORIGENS_DE_EM_TAREFA` (`aberta`, `aceita`), `bloqueiosAbertos` (só `aberta` barra `BLOQUEIO_AINDA_ABERTO`) | **NÃO mudou**, medido por `codigo/medir-pontos-nao-alterados.js`: `create --oportunidade OP arquivada: recusa OPORTUNIDADE_FORA_DA_FILA: … arquivada -> em_tarefa nao existe …`; `bloqueiosAbertos com causa arquivada: 0; com causa aberta (controle): 1`. O comportamento é o certo (terminal, não prende) |
| `research/ferramentas/planejar.js` (8) | `triar`: `op.estado !== "aberta" && !== "aceita"` | **NÃO mudou**, travado em teste (7): `arquivada` cai em `nao e candidato`; o laço de recriação de `DEC-006` §2 segue fechado |
| `research/ferramentas/propor.js` (13) | `recusasCondicionaisSuperadas`: estado `aberta`, `aceita`, `em_tarefa`, `sem_desfecho` **não** libera a proposta recusada por aquele gate | **NÃO mudou, por leitura** (linha 207; não rodei fixture): `arquivada` não está na lista dos que não liberam, então **libera**, como `encerrada` e `recusada`. A razão: o gate (a OP que a proposta esperava) deixou de existir. É decisão de semântica que o crítico pode inverter, e a inversão é uma linha (acrescentar `arquivada` à lista) |
| `research/ferramentas/evidencia.js` (2) | comentário "são os seis canônicos" | **NÃO mudou**: é prosa em arquivo fora do escopo, agora velha (são sete). Em `propostas.md` |
| `research/ferramentas/painel/quadro.js` (6), `…/publico/formato.js` (3), `…/publico/painel.css` (2) | `ORDEM_OPORTUNIDADE`, `FAIXA`, comentário das faixas | **NÃO mudou**, fora do escopo e fixado por dois testes (`operacao.test.js`, `deepEqual` de `ORDEM_OPORTUNIDADE`; `painel.test.js` ~l.539). Efeito: `colunas()` (`quadro.js` ~l.165) põe estado desconhecido no fim, então `arquivada` aparece depois de `encerrada`, e `faixaDe()` devolve `neutro`. Latente: 0 OPs `arquivada` hoje. Em `propostas.md` |
| `research/ferramentas/montar-contexto.js` (1), `zeladoria.js` (1) | `recusar` e comentário sobre item recusado de zeladoria | não enumeram estado de OP |
| `research/testes/operacao.test.js` (116) | `ORDEM_OPORTUNIDADE`, laços de estados (explícitos) nos testes de `T-307`, `T-308`, `T-309`, `T-170`; muitos hits são `recusadas` | **NÃO mudou**: os laços listam estados explícitos e não enumeram "todos"; `201 de 201` passam antes e depois |
| `research/testes/oportunidades-saida-sem-desfecho.test.js` (32), `oportunidades-faixa-falhou-cancelada.test.js` (21), `painel.test.js` (3) | listas explícitas de estados | **NÃO mudaram**; passam antes e depois (§5). `planejar.test.js` não tem hit e foi rodado por tocar `triar` |
| `research/testes/frente-cientifica.test.js` (6), `montar-contexto.test.js` (11), `aresta-contexto-pronto-executando.test.js` (1), `sobrepor-nota.test.js` (1) | `recusada` como adjetivo de tentativa, reserva ou fonte recusada (lido nas linhas devolvidas) | não enumeram estado de OP; sem mudança |

`lib/`, `test/`, `server.js` e `brain.js` não têm hit. Esta última frase é afirmação de ausência: o denominador é `arquivos_varridos: 89` sob as seis raízes, com 0 ilegíveis, o motor é o `rg-harness` acima e o controle positivo reencontrou os dois termos.

## 9. O que `arquivar` **não** confere (limites do ato, declarados em `FLUXO.md` §7)

- **Tarefa viva que cita a OP.** `aceita` com tarefa viva já é, por construção, `em_tarefa`, mas a marca pode ter sido perdida (`T-309` mediu isso): 1 das 224 está citada em tarefa viva (`OP-566 <- T-189`, §6). O ato não olha.
- **Parecer bloqueante aberto na origem.** `aceitar` e `encerrar` olham (`pareceresBloqueantesDaOrigem`); `arquivar` **não**, de propósito: não afirma resolução nem aceite, e o motivo carrega a razão. É decisão minha, escrita no comentário da função, e o crítico pode reverter.
- **Que o `--motivo` diga a verdade.** O ato exige 20 caracteres e o papel declarado; não executa o comando que o motivo cita, e `--papel` é rótulo comparado como texto, que a ferramenta não autentica (como em `aceitar`).
- **Mão no campo.** O validador exige o motivo escrito; não exige o rastro do ato (§7.3).
- **Painel, `evidencia.js`, `AGENTS.md`** (§8, §7.6): descrevem seis estados ou nenhum.

## 10. O que ficou de fora

Nenhuma OP real foi arquivada (a etapa seguinte é tarefa própria do planejador, proposta em `propostas.md`). Não corri `oportunidades.js fila` na árvore real. Não editei o painel, `evidencia.js`, `AGENTS.md` (que diz "`DEC-001` a `DEC-015`" na §1 e é nível 3), nem o guarda de `recusada`. Não rodei teste nem validador na árvore real (a cópia é a prova), e a cópia é do disco de 2026-12-09, não de um commit.

## 11. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura: *estado terminal novo numa máquina de estados que cresceu por acréscimo precisa entrar em N pontos enumerados em código, teste e norma, e a única coerência garantida é onde existe um comparador (aqui o Par 6 de `validar.js`)*. Aqui os pontos foram achados por varredura literal do estado vizinho (`sem_desfecho`), e pelo menos 3 dos 21 arquivos com hit (`tarefas.js`, `planejar.js`, `propor.js`) acertam por omissão. Frentes candidatas: o estado `cancelada`/lab (`ORDEM_LAB` em `quadro.js`, `estado_lab`), a fila de zeladoria (`ORDEM_ZELADORIA`) e o estado de tarefa. Custo de testar: uma varredura de ~2 minutos mais um teste de paridade por máquina. Risco de falsa analogia: cada máquina tem a sua noção de terminal (`recusada` em OP não é `recusada` em proposta de tarefa) e o comparador do Par 6 existe só para oportunidade. Transferência gera hipótese, não prova.
