---
id: RES-T-189
tipo_documento: evidencia.resultado_experimental
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-189
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# T-189 — resultado: freio no degrau 13, contador do parecer separado, `porque` condicional e filtros herdados (OP-581, achados 1 a 4)

Executor: `agente-3` (etapa 0 e execucao). Bundle `bundle:9e30d092-20e7-43c5-a159-012e40d7c786`,
`totalBytes` 988976 (saida de `montar-contexto.js build`, repetida em `bundle/prova-contexto.md` linha 107), 55 fontes conferidas por `sha256sum -c`
(55 OK). Tudo abaixo foi lido ou executado sobre o bundle; nada do repositorio vivo foi alterado.

**Estado de execucao: `passou`** para o que foi pre-registrado como mensuravel nesta execucao
(`outbox/tabelas/preregistro.txt`, escrito antes de qualquer teste; sha256 no motivo da entrega).
**Nao** e conserto instalado: `tarefa.md` nao autoriza escrita em `research/ferramentas/`, entao o
conserto e entregue como copia (`outbox/codigo/despertar.js`) e diff (`outbox/tabelas/despertar.diff.txt`).
Rigor alcancado: R2 (testes regeneraveis com controle antes/depois e um mutante).

## 1. O que mudou em `despertar.js` (diff completo em `outbox/tabelas/despertar.diff.txt`)

| item do objetivo | mudanca |
|---|---|
| (a) chave propria do degrau 7 | `CHAVE_TENTATIVA_PARECER = "bloqueada:parecer"`. A ordem de `servirParecerQueTrava` ganha `chave_tentativa`, e `despertar` grava a tentativa com `ordem.chave_tentativa \|\| ordem.estado_atual`. `freioDoParecer` e `pareceresQueTravam` leem a chave nova. |
| (a), detalhe que o objetivo nao previa | `tentativasDaVisitaCorrente` passou a separar **visita** (estado-base, o que vem antes de `:`) de **chave** (a string inteira). Sem isso, cada linha `bloqueada:parecer` encerraria a visita de `bloqueada` e vice-versa: os dois freios se zerariam um ao outro — "uma silenciar a outra", que o teste adicional do diretor proibe. |
| (b) freio do degrau 13 | `bloqueadas[0]` virou `.find()` com `atoresQueBateram(dir, "bloqueada") < ATORES_ANTES_DE_ESCALAR`; a pasta freada sai com recusa nomeada e a candidata seguinte e avaliada. |
| (c) `porque` condicional | `paredesAposFechar(causa, parecer)` lista o que fica de pe depois de fechar este parecer (OP do ultimo bloqueio nao fechada, causa anterior viva, outro parecer bloqueante, bloqueio sem OP). Vazia → a frase antiga ("fechado o parecer, a causa cai..."); nao vazia → a ordem diz que fechar NAO reabre e nomeia as paredes. Campos novos: `fechar_reabre`, `paredes_apos_fechar`. |
| (d) filtros herdados | Os dois filtros sairam de `bloqueadasElegiveis` para `filtroDoBloqueio` e sao lidos tambem por `pareceresQueTravam`: OP-378 recusa a tarefa; "quem produziu o bloqueio" recusa o parecer **salvo se o ator for o autor do parecer** — desvio declarado na secao 4. |
| recusa que mentia (OP-581 achado 2, segunda mentira) | A recusa da faixa de bloqueio caido dizia "continua servivel no degrau de bloqueio"; o degrau 13 filtra `!b.causa.caiu`, entao nao continuava. O texto agora diz que a tarefa fica nomeada em `recusadas` ate alguem move-la. O comentario Z-042 com a mesma afirmacao foi corrigido. |

`estado_atual` da ordem do parecer continua `"bloqueada"` (o objetivo sugeria, como exemplo,
trocar o proprio `estado_atual`). Escolha: o campo e lido pelos agentes como o estado da tarefa
(`DESPERTAR.md` §2) e por `ESTADOS_DE_VEREDITO.has(ordem.estado_atual)` no laco de reserva; um
valor que nao e estado mentiria ali. A chave propria vive em `chave_tentativa`.

`PRIORIDADE` nao mudou. `node --check outbox/codigo/despertar.js`: sem erro.

## 2. Hipotese, predicoes e o que foi medido

Pre-registro integral em `outbox/tabelas/preregistro.txt`. Teste: `outbox/codigo/despertar-freio-t189.test.js`
(7 testes, P1–P6). Ambiente: copia de `research/ferramentas` do bundle num diretorio do
scratchpad, com **stubs** para os cinco modulos excluidos do bundle (`catraca-normativa.js`
com `noEscopo() = false`, `evidencia.js`, `retrospectiva.js`, `oportunidades.js`,
`montar-contexto.js` com `sha256` real e `lerAllowlist` que lanca). `TMP`/`TEMP` apontados ao
scratchpad. Comando, por variante: `node --test research/testes/despertar-freio-t189.test.js`.
Saidas resumidas em `outbox/tabelas/execucao-testes.txt`.

| predicao | antes (congelado) | depois (outbox) | o que a falha "antes" mostra |
|---|---|---|---|
| P1 degrau 15 alcancado, sem repetir pasta+degrau > 2x | ✖ | ✔ | 40 rodadas: `T-9101#7` x2 e depois `T-9101#13` x38 — a anatomia de Z-047 (T-080 35 rodadas) reproduzida em fixture |
| P2a parecer 2x nao consome o degrau 13 | ✖ | ✔ | sem freio no 13, o quinto diretor ainda recebe a pasta |
| P2b degrau 13 2x nao consome o parecer | ✖ | ✔ | o parecer novo nao chega ao critico: as linhas `bloqueada` do diretor ja armaram o freio do parecer |
| P3 sem orfa depois de fechar o parecer | ✖ | ✔ | recusa literal: "c1, c2 receberam a faixa de bloqueio caido ... e continua servivel no degrau de bloqueio" — c1/c2 eram criticos, e a tarefa nao era servida em lugar nenhum |
| P4 `porque` condicional | ✖ | ✔ | com OP aberta a ordem prometia "fechado o parecer, a causa cai" |
| P5 filtros herdados | ✖ | ✔ | tarefa congelada por OP-378 servida no degrau 7 |
| P6 separacao do degrau 7 (criterio (a) de OP-566) | ✔ | ✔ | — (ver abaixo) |

Placar: antes 1 pass / 6 fail; depois 7 pass / 0 fail.

**P6 passa contra o codigo de hoje, e isso e esperado, nao achado escondido:** o filtro de
executores ja existe; o criterio "cada teste novo tem de falhar contra o codigo de hoje" nao e
atingivel para uma guarda que ja esta la. Para mostrar que o teste nao e decorativo: um mutante
da versao consertada com o filtro desligado (`if (false && executores.includes(ator))`) faz P6
falhar ("quem executou nao fecha parecer contra a propria entrega"). Primeira versao do teste
usava o executor como bloqueador e **passava contra o mutante** — o filtro novo de (d) tambem o
barrava; a fixture agora usa bloqueador distinto (medido, nao suposto).

**P5 contra o codigo de hoje** falha na primeira assercao (OP-378); as assercoes do bloqueador e
do autor nao foram exercitadas isoladamente contra o congelado.

**Tabela de `FLUXO.md` x `PRIORIDADE`**, por `outbox/codigo/conferir-fluxo-prioridade.js`
contra o `FLUXO.md` do bundle: as 10 linhas de estado da tabela batem na ordem com o array, em
ambas as versoes, e os degraus 7 e 8 ficam imediatamente antes de `contexto_pronto` (linha 9)
— `ok: true`, saida em `outbox/tabelas/conferencia-fluxo-prioridade.txt`.

**Regressao no teste modelo do bundle** (`frente-cientifica.test.js`, 14 testes) no mesmo
harness: 6 pass / 8 fail **nas duas versoes, mesmo conjunto**. As 8 falhas sao do harness: 6
chamam o `lerAllowlist` do stub (modulo excluido) e 2 exigem `git show` de um commit. Isso nao
e evidencia de ausencia de regressao nesses 8; e evidencia de que o conserto nao mudou o
resultado de nenhum dos 14 neste ambiente.

## 3. O que NAO foi medido (declarado no pre-registro, antes de medir)

- **Simulacao sobre a fila REAL.** A fila viva esta fora do bundle; P1 e fila sintetica (4
  bloqueadas de causa viva, uma com parecer, um lab sem tarefa viva). O criterio de morte de
  T-147 pede a fila real numa copia descartavel — fica para quem instalar.
- **`npm test` e `validar.js` verdes no repositorio vivo**, e a suite completa
  (`operacao.test.js`, 418158 B por `wc -c` na etapa 0, fora do bundle por teto). Fica para quem instalar.
- Comportamento dos modulos stubados: o quorum de nivel 3 (`catraca-normativa`) esteve desligado
  em todos os testes.

## 4. Desvios e anomalias (reportados antes de interpretar)

1. **Excecao do autor em (d).** O objetivo pede herdar "ator que produziu o bloqueio vigente".
   `FLUXO.md` (degrau 7, "a autorizacao explicita") diz que o autor do parecer pode fecha-lo, e o
   caso comum de bloqueio pelo rito e o critico-autor bloqueando. Herdar sem excecao barraria o
   unico ator que a norma autoriza. Implementei a excecao e a declarei como proposta de registro;
   remove-la e apagar uma condicao.
2. **Tensao no criterio de morte.** Com contadores independentes, a mesma pasta e servida ate
   `2 x ATORES_ANTES_DE_ESCALAR` = 4 vezes seguidas (dois no degrau 7, dois no 13) — medido em P1
   (`T-9101#7 T-9101#7 T-9101#13 T-9101#13`). A letra do criterio de T-147 diz "mesma pasta mais
   de ATORES_ANTES_DE_ESCALAR vezes"; o teste adicional do diretor exige independencia. As duas
   juntas nao cabem; P1 afirma <= 2 por pasta+degrau e <= 4 por pasta, e a tensao foi proposta como
   oportunidade.
3. **Faixa 8 continua sem saida depois do proprio freio.** Tarefa de causa caida servida a dois
   diretores sai da faixa 8, e o degrau 13 nao a pega (so causa viva). Antes isso era escondido por
   uma frase falsa; agora a recusa diz o que acontece. Nao mudei o roteamento: nao esta em (a)-(d).
4. **Linhas antigas.** `tentativas.jsonl` vivos ja tem linhas `bloqueada` gravadas por ordens do
   degrau 7; depois de instalar, elas contam para o diretor. Proposta registrada.

## 5. Instalacao proposta (para o integrador; nada disto foi feito)

1. `outbox/codigo/despertar.js` → `research/ferramentas/despertar.js` (o diff mostra o que muda; a base e o sha256 `fd6d43d6...` congelado — se o vivo andou, reaplicar o diff);
2. `outbox/codigo/despertar-freio-t189.test.js` → `research/testes/despertar-freio-t189.test.js`;
3. em `test/run.js`, no array `ARQUIVOS`, a linha `"research/testes/despertar-freio-t189.test.js",` depois de `"research/testes/frente-cientifica.test.js",`;
4. rodar `npm test`, `validar.js`, e a simulacao sobre copia da fila real (secao 3).

## 6. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: *dois freios que leem o mesmo contador por coincidencia de nome se consomem
mutuamente; separar a chave nao basta se a fronteira de "visita" for a chave — ela tem de ser o
estado*. Frentes candidatas: qualquer outro par de degraus que compartilhe `estado_atual` sem
transicionar (hoje, lendo o bundle, a faixa da frente bloqueada de `servirEtapaDaFrente` grava
tentativa como `bloqueada` e serve via `servirBloqueada`, sem freio). Custo de testar: uma
fixture igual a P2. Risco de falsa analogia: baixo para o mecanismo, mas a frente tem prioridade
por decisao do dono (`DEC-008`) e talvez nao deva ter freio — decisao de norma, nao de codigo.
