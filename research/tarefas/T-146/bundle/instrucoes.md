---
id: bundle:ad1da1e3-2216-4ade-8379-e9de480ee2d7:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:ad1da1e3-2216-4ade-8379-e9de480ee2d7
---

# Instrucoes

ORIGEM: OP-564 (auditoria externa de 2026-09-01), aceita pelo planejador `sub-auditoria-planejador` e encaminhada para T-146. O texto integral da OP, inclusive a secao "Decisao" que corrige os numeros da medicao original, esta congelado em `research/oportunidades/OP-564-o-degrau-12-do-despertar-serve-tarefa-bloqueada-sem-olhar-se.md`.

OBJETIVO UNICO: fazer o degrau das bloqueadas de `research/ferramentas/despertar.js` (funcao `selecionar`, bloco que monta `bloqueadas` e serve `bloqueadas[0]` ao `diretor`, ~linhas 950-975 no fonte congelado) servir primeiro as tarefas `bloqueada` cuja oportunidade de bloqueio ja esta `encerrada` ou `recusada`, e dizer na ordem qual e a oportunidade e o estado dela.

EDICAO AUTORIZADA (e SOMENTE ela), no repositorio vivo, fora da outbox — precedente T-070, mesma classe e mesmo papel:
1. `research/ferramentas/despertar.js` — o degrau das bloqueadas;
2. `research/testes/operacao.test.js` — um ou mais testes de regressao nomeados com "OP-564".
Qualquer outro arquivo do repositorio e SOMENTE LEITURA. Em especial, NAO tocar: `research/governanca/FLUXO.md` (a POSICAO do degrau 12 na escada e norma, nao ferramenta — fora de escopo por declaracao da OP e do planejador), `research/governanca/DESPERTAR.md`, `research/ferramentas/tarefas.js` (o portao `BLOQUEIO_AINDA_ABERTO` de OP-418 e a direcao oposta e fica como esta), qualquer outra ferramenta, e a raiz legada.

O CONSERTO, ramo a ramo:
(1) Para cada tarefa `bloqueada`, ler a oportunidade do ultimo bloqueio (`ultimoBloqueio(root, id).payload.oportunidade`, `despertar.js:556`) e o `estado:` do front matter de `research/oportunidades/OP-NNN-*.md` (ignorando `.log.md`). A pasta de oportunidades e irma da raiz de tarefas: `congelamentoPesquisaAtivo` (`despertar.js:562`) resolve `path.join(path.dirname(path.resolve(PROJECT_ROOT, tarefasRoot)), "oportunidades")`. `tarefas.js` JA exporta `oportunidadeDoUltimoBloqueio(root, eventos)` (`tarefas.js:331-344`), que faz exatamente essa leitura (`{ id, estado, arquivo, bloqueio }`, `estado: null` quando a pasta ou o arquivo nao existe) — mas resolve `root` por `path.resolve(root)`, isto e, relativo ao cwd, e nao a `PROJECT_ROOT`. Reutilize o parser em vez de duplicar, passando a raiz ja resolvida contra `PROJECT_ROOT`, ou escreva o leitor local com a mesma convencao de `congelamentoPesquisaAtivo`; nao deixe duas convencoes de caminho no mesmo degrau.
(2) Ordenar: primeiro as cujo estado e `encerrada` ou `recusada` (bloqueio caiu), depois as demais (`aberta`, `aceita`, `em_tarefa`, ou estado desconhecido por OP ausente). Dentro de cada grupo, a mais antiga primeiro: menor `atualizado_em` (campo de `listTasks`, `tarefas.js:545`), desempate por menor id. Nunca mais `bloqueadas[0]` por ordem de diretorio.
(3) A ordem servida passa a carregar `oportunidade` (id), `estado_da_oportunidade` (string do front matter, ou `null`/"desconhecido" quando nao ha arquivo) e um `porque` que distinga os dois casos. Bloqueio caido: "OP-NNN esta encerrada: reabrir com `tarefas.js transition` para contexto_pendente, ou cancelar/decompor se a premissa mudou". Bloqueio vigente: "OP-NNN segue aberta/aceita/em_tarefa: decompor ou reescopar; sair exige `--superar-bloqueio true`". ATENCAO ao que `tarefas.js:1047-1073` de fato barra: `bloqueiosAbertos` so conta OP com `estado === "aberta"`; para `aceita`/`em_tarefa` a saida para `contexto_pendente` NAO exige `--superar-bloqueio`. Escreva o `porque` sem prometer ao diretor um portao que nao existe: diga que `--superar-bloqueio` e exigido quando a OP esta `aberta`, e que em `aceita`/`em_tarefa` a causa ainda nao caiu embora o portao nao barre.
(4) Manter INTACTOS: a exclusao de tarefa cujo ultimo bloqueio cita OP-378 (vai para `recusadas` com o motivo existente, nunca e servida) e a recusa do ator que produziu o bloqueio vigente (`bloqueio.payload.ator === ator` → `recusadas`, nao servida a ele). Os dois filtros vem ANTES da ordenacao; a ordenacao age so sobre o que sobrou.
(5) Teste de regressao em `research/testes/operacao.test.js`, nome contendo "OP-564", raiz temporaria (`temporaryRoot(t)`, linha 116, com `research/tarefas` e `research/oportunidades` irmas — o padrao do teste "OP-418", linha 1292; o teste "muro" da linha 1826 mostra como levar duas tarefas ate `bloqueada` e o que o despertar devolve nesse degrau). Caso A: duas tarefas bloqueadas, a primeira criada e bloqueada ANTES por OP com `estado: aberta`, a segunda por OP com `estado: encerrada`; `despertar({ root, ator })` com ator distinto dos bloqueadores serve a segunda, e a ordem traz `oportunidade`, `estado_da_oportunidade: "encerrada"` e `papel: "diretor"`. Caso B: a unica bloqueada cita OP-378 (`estado: aberta` na fixture, como no teste "OP-378" da linha 1320) e NAO e servida — asserte que a ordem, se houver, nao e essa tarefa e que `recusadas` a nomeia com o motivo de OP-378. Caso C (ramo e do criterio de morte): despertar com o ator que bloqueou a tarefa de OP encerrada NAO a recebe; `recusadas` a nomeia e a ordem, se houver, cai na outra. Observe o aviso do teste "muro": depois do degrau das bloqueadas, `selecionar` segue para degraus que leem `research/labs` e `research/oportunidades` a partir de `root` — na raiz temporaria eles encontram pastas vazias ou ausentes; nao dependa do que esses degraus devolvem, so do que o degrau das bloqueadas devolve ou deixa de devolver.

LINHA DE BASE, medida na montagem (2026-09-01, `listTasks` + `oportunidadeDoUltimoBloqueio` sobre `research/tarefas` e `research/oportunidades` reais, script de 20 linhas, nao congelado; o executor pode refazer a conta no fim, com a ferramenta consertada, sobre uma COPIA da fila — nunca sobre a fila real, porque `despertar` grava `tentativas.jsonl` na pasta da tarefa servida):

| tarefa | classe | atualizado_em | OP do ultimo bloqueio | estado da OP | ator do bloqueio |
|---|---|---|---|---|---|
| T-066 | pesquisa | 2026-08-25T15:32:24.670Z | OP-405 | encerrada | agente-2 |
| T-072 | pesquisa | 2026-08-25T17:11:57.231Z | OP-408 | aceita | agente-1 |
| T-076 | pesquisa | 2026-08-26T02:35:41.021Z | OP-420 | encerrada | agente-2 |
| T-077 | pesquisa | 2026-08-25T05:11:31.069Z | OP-383 | encerrada | agente-1 |
| T-078 | pesquisa | 2026-08-27T02:35:58.371Z | OP-486 | encerrada | sub-agente-2-c |
| T-080 | pesquisa | 2026-08-25T12:58:40.528Z | OP-396 | aceita | agente-3 |
| T-082 | pesquisa | 2026-08-26T03:13:05.466Z | OP-422 | encerrada | agente-1 |
| T-092 | pesquisa | 2026-08-26T08:53:46.203Z | OP-442 | encerrada | agente-3 |
| T-100 | pesquisa | 2026-08-26T09:28:34.770Z | OP-444 | encerrada | agente-2 |
| T-104 | pesquisa | 2026-08-26T06:32:00.626Z | OP-434 | encerrada | agente-2 |
| T-106 | plataforma | 2026-08-31T01:38:12.096Z | OP-375 | aceita | codex-root |
| T-112 | plataforma | 2026-08-26T10:54:46.571Z | OP-448 | encerrada | agente-3 |
| T-119 | plataforma | 2026-08-27T13:27:24.342Z | OP-508 | aceita | agente-2 |
| T-124 | pesquisa | 2026-08-31T21:10:37.223Z | OP-523 | encerrada | agente-1 |
| T-126 | migracao | 2026-09-01T13:09:56.141Z | OP-556 | encerrada | agente-1 |
| T-128 | plataforma | 2026-08-31T22:00:53.002Z | OP-530 | encerrada | agente-3 |
| T-133 | migracao | 2026-09-01T15:14:50.544Z | OP-541 | aceita | agente-3 |
| T-134 | pesquisa | 2026-09-01T12:20:11.415Z | OP-539 | aceita | agente-2 |
| T-135 | plataforma | 2026-09-01T12:27:06.074Z | OP-553 | encerrada | agente-2 |
| T-138 | plataforma | 2026-09-01T12:50:59.285Z | OP-554 | encerrada | agente-3 |
| T-139 | pesquisa | 2026-09-01T18:25:43.458Z | OP-560 | aceita | agente-2 |

Leitura: 21 em `bloqueada`; 14 esperam OP `encerrada` (confere com a Decisao do planejador, que corrigiu o 13 da OP para 14); 7 esperam OP `aceita`; ZERO esperam OP `aberta`; ZERO tem OP-378 como ultimo bloqueio (OP-378 encerrou em 2026-08-26 e a tarefa que a OP-564 atribuia a ela, T-104, esta atras de OP-434). Com a ordenacao do conserto, a primeira servida seria T-077 (OP-383 encerrada, atualizado_em mais antigo entre as 14); hoje o degrau serve T-066, a primeira por ordem de diretorio. Nao ha, hoje, tarefa no grupo "OP aberta" — o caso A do teste e a unica forma de exercitar o ramo (a) do criterio de morte, e e por isso que ele e obrigatorio.

PORTAO DE PRECEDENCIA (papel, 0.2): nao se aplica — tarefa de classe `plataforma`, nao afirma novidade cientifica nem toca claim. A busca de duplicata da OP-564 (12 OPs vizinhas; OP-418 e a direcao oposta, encerrada) e a contestacao do planejador estao no arquivo congelado da OP.

O QUE NAO FAZER: nao promover claim, nao classificar, nao escrever na raiz legada, nao mudar `FLUXO.md`, nao mudar o portao de OP-418 em `tarefas.js`, nao transicionar nem despertar tarefa real da fila para "testar" (`despertar` grava `tentativas.jsonl`), nao mexer em `research/ferramentas/planejar.js` (estava com modificacao nao commitada de outro agente no instante da montagem: Z-033 da zeladoria).

CRITERIO DE MORTE (herdado intacto de OP-564): a tarefa FALHA se (a) com duas tarefas `bloqueada`, uma por OP `aberta` e outra por OP `encerrada`, o despertar servir a de OP aberta primeiro; (b) a ordem servida nao carregar o id e o estado da oportunidade do bloqueio; (c) uma tarefa bloqueada por OP-378 passar a ser servida; (d) `npm test` ou `node research/ferramentas/validar.js` regredirem; (e) o filtro de ator deixar de valer. Cada ramo e medido pelos casos A, A, B, a suite inteira mais validar.js, e C, respectivamente.

CRITERIO DE ACEITACAO: `outbox/resultado.md` declara, com o comando ao lado de cada numero: o resultado de cada um dos cinco ramos; as linhas `ℹ pass`/`ℹ fail` de `npm test` e a linha final de `validar.js`; o diff conceitual de cada arquivo editado (o que o degrau fazia, o que passa a fazer); o que NAO foi medido (por exemplo: efeito real sobre as 14 tarefas — o conserto muda a ORDEM e o TEXTO servidos ao diretor, nao move tarefa nenhuma; se isso basta e pergunta da OP e do planejador, nao desta entrega). Numero sem comando e nao verificado.

SENTINELA-T-146-INSTRUCOES-COMPLETAS

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
