---
id: OP-519
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: ordem do dono em 2026-08-31: registrar o que foi mudado e por que, sem abrir tarefa
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-519 — registro das mudancas feitas fora do ciclo de tarefa na sessao de 21 a 31 de agosto: 3 atos no REGISTRY canonico, 9 ferramentas, 1 modulo novo e 4 suites de teste, nenhum com parecer

## Oportunidade

Registro, não pedido de trabalho. Entre 21 e 31/ago o arquiteto executou, **por ordem direta
do dono e fora do ciclo de tarefa**, as mudanças listadas abaixo. Nenhuma passou por
`montar-contexto → executar → parecer → conformidade`, e portanto **nenhuma tem parecer de
mérito**: quem decidiu, executou e conferiu foi o mesmo ator.

Este documento existe porque código não tem companheiro `.log.md` — `historico.js` recusa alvo
que não seja `.md`, por desenho, já que git é o log do código. Não há log central. `registro`
é a superfície que o projeto usa para *"isto aconteceu e alguém precisa saber"*, e é a mais
estreita que serve: não pede tarefa, não pede conserto, não vira fila de trabalho.

**Lista declarada pelo próprio autor**, não derivada do git: a pipeline commitou em paralelo
durante toda a sessão e separar autoria por commit não é confiável aqui.

## Por que vale

**O que mais pesa não é ferramenta — é registro científico.** Três atos sobre
`legacy/brain/REGISTRY.md`, a superfície canônica:

| ato | o quê | fechou |
|---|---|---|
| 1 | célula `Evidência` de `C-020` deixou de ser a frase *"3 frentes unificadas"* e passou a nomear `np_cm_transition.cpp`, comando e saída | `RC-C-020` |
| 2 | enunciado de `C-043` deixou de ser `R_crivo = -0.034` e passou a `R_crivo(x) < 0 … L = -0,0289`, R2, com a exclusão declarada | `RC-C-043` |
| 3 | **`C-097` foi dividido**: fica com a equivalência, e a barreira espectral nasceu como **`C-112`** (`no_go`, `depende_de C-097`) | `RC-C-097` |

Os três seguiram o *menor conserto* escrito no respectivo parecer, e cada parecer carrega a
enação por escrito. Ainda assim: **a barra de `AGENTS.md` §2.5 existe para que ato sobre o
registro tenha um segundo par de olhos, e não teve.** Documentar bem não substitui revisar.

Junto, e pela mesma rota: `legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp`
teve a linha de conclusão corrigida (imprimia *"AMBOS contradizem"*, falso para o ajuste de 9
pontos) — recompilado e reexecutado, reproduz `+0,0341` e `-0,028887`.

## Custo estimado

**As ferramentas, e o que cada mudança fez.** Todas fora do ciclo:

| arquivo | o quê, e por quê |
|---|---|
| `lib/legado.js` | **novo.** Resolve a raiz do legado num lugar só. O rename `obsidian/` → `legacy/` (425706c) alcançou `montar-contexto.js` e não alcançou as três abaixo |
| `migrar.js`, `projetar.js`, `auditar-escala.js` | abortavam com `ENOENT`; `index.md` estava congelado desde 15/ago e o shadow read não rodava |
| `revisao-critica.js` | ganhou `resolver` e `retirar`. Sabia abrir a porta e não sabia fechá-la: 46 de 47 pareceres abertos, o único resolvido fora editado à mão |
| `tarefas.js` | a mensagem do portão 5 passou a nomear o comando novo |
| `recertificar.js` | passou a recarimbar também o `legado_registry_sha256` dos dossiês, não só o ledger — 82 ficavam com digest velho a cada edição no `REGISTRY` |
| `montar-contexto.js` | o extrator de wikilink testava `research|obsidian` e **não** `legacy`: link para `legacy/…` sumia do bundle em silêncio |
| `retrospectiva.js` | ganhou `## Não aplicado` e `## Encerrados` (exigidas por `melhoria-continua.md` §4 e ausentes), e o balde de fallback virou `sem-classe-declarada` para não colidir com a classe `nao-classificada` |
| `planejar.js`, `propor.js`, `projetar-espinha.js` | texto de instrução gravado em tarefa/projeção ainda mandava não escrever em `obsidian/` |
| `brain.js`, `server.js` | `BRAIN_DIR` apontava para diretório inexistente: o backend lia o grafo de lugar nenhum |
| 4 suítes de teste | fixtures apontando para `obsidian/`; contagens fixas de claim atualizadas de 79/71 para 80/72 pela divisão de `C-097` |
| `package.json`, `.gitignore`, `.gitattributes` | 13 scripts `legado:*`, a suíte `test` e 3 padrões de ignore, todos quebrados pelo rename |
| `.claude/settings.json` | **4 regras `deny` e 6 `ask` protegiam caminhos inexistentes** — a constituição dos labs ficou dias sem guarda de escrita |
| `AGENTS.md` §2.4, `DEC-001`, `DEC-004`, `DESPERTAR.md`, `PAPEIS.md`, `escalada-ao-dono.md`, `cabecalho.schema.md`, 4 papéis, 18 `lab.md` | norma que nomeava diretório inexistente não proíbe nem autoriza nada. **Estes têm `.log.md` e já estão registrados lá** |

**Também fora do ciclo, sobre o fluxo:** 5 pareceres bloqueantes resolvidos (`RC-C-020`,
`RC-C-043`, `RC-C-097`, `RC-T-038`, `RC-T-033`); `OP-020` reaberta com o critério de morte
reescrito; **`OP-378` encerrada** e as 13 tarefas congeladas por ela devolvidas a
`contexto_pendente`; 6 tarefas destravadas de `bloqueada` em 21/ago.

**A única coisa que passou pelo caminho certo foi `T-095`** — e foi a que saiu melhor:
pré-registro escrito antes de rodar, quatro ramos de morte, gate de tautologia disparando e
descartando as duas candidatas que fecharam, controle positivo executado. `concluida`, R2.

## Critério de morte

Não tem, e é de propósito: registro não é hipótese. Se alguém quiser **converter isto em
trabalho**, o objeto natural é um parecer de mérito sobre os três atos no `REGISTRY` — por ator
que não seja o arquiteto — e aí o critério de morte é daquela tarefa, não deste documento.

## Busca de duplicata

`OP-317` cobre o defeito de caminho e está `encerrada`; `OP-321` cobre as três divergências de
dossiê que o shadow read achou; `OP-343` cobre a métrica de atividade de lab. Nenhuma delas
registra **que as mudanças foram feitas fora do ciclo** — é isso que só existe aqui.

## Decisão

**Encerrada em 2026-08-31 como registro consumado, sem abrir tarefa.** O objeto desta OP era
persistir quais mudanças ocorreram fora do ciclo, por que ocorreram e qual limitação ficou:
ausência de parecer de mérito nos três atos do `REGISTRY`. Essas informações já estão no
corpo e no histórico companheiro; não existe implementação, hipótese ou critério de morte a
executar.

O encerramento não aprova retrospectivamente os atos nem substitui revisão. Se um ator
distinto revisar os três atos, isso terá objeto, critérios e artefatos próprios. Manter este
registro `aberta` faria uma anotação deliberadamente não acionável disputar a fila com
defeitos que possuem conserto.
