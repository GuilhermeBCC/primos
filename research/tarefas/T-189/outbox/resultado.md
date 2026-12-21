---
id: RES-T-189
tipo_documento: evidencia.resultado_experimental
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-189
criado_em: 2026-12-21
atualizado_em: 2026-12-21
---

# T-189 — resultado: contadores independentes do parecer e do diretor, `porque` condicional e filtros herdados (OP-581, achados 1 a 4, sobre o `despertar.js` vivo)

Executor: `sub-wf1221-4` (etapa 0 e execucao, papel `agente-cientifico`). Bundle remontado depois do reescopo do diretor
(evento 000013): `totalBytes` 894331 de 1000000 (`bundle/prova-contexto.md`). Tarefa de **plataforma** e **instrumento**: nenhum claim,
nenhum delta sobre o estado da arte. Estado de execucao: **passou** o criterio pre-registrado; `passou` nao e mérito. Parecer é do
`revisor-critico`, conformidade e promocao do `revisor-integrador`.

A copia antiga de `outbox/codigo/despertar.js` (2012 linhas, anterior a T-331) **foi removida desta outbox** e **nao se instala**: sobrescreveria o
freio de T-331 (OP-853, premissa caida). Os arquivos antigos desta outbox seguem no Git (`git log -- research/tarefas/T-189/outbox`).

## 1. Pre-registro e criterio de morte

`outbox/tabelas/preregistro.txt`, escrito antes de editar o codigo e de escrever os testes (bases: `despertar.js` sha256 `66594d99...`, `operacao.test.js` `bf05d40e...`,
`FLUXO.md` `020e768d...`, por `sha256sum`). Baseline: `node --test research/testes/operacao.test.js` -> `tests 206, pass 206, fail 0`.

| predicao | antes (despertar.js base, restaurado do bundle) | depois |
|---|---|---|
| P-a1 diretores nao consomem o freio do parecer; a linha do parecer leva `chave_tentativa` e nao leva `bloqueio` | falha (o critico recebeu ordem de diretor) | passa |
| P-a2 (controle) criticos nao consomem a faixa 13; a faixa 13 cede pelo freio proprio | passa (a assinatura de T-331 ja separava esse sentido) | passa |
| P-a3 fechado o parecer, a faixa 8 serve o diretor depois de dois criticos | falha (`ordem.tarefa` null: a tarefa ficava orfa) | passa |
| P-c1/c2 a ordem so promete "a causa cai" quando cai (`fechar_derruba_a_causa`, `paredes_apos_fechar`); controle com OP encerrada mantem a frase | falha | passa |
| P-d1/d2 OP-378 nao e servida ao critico; quem produziu o bloqueio e nao e autor nao recebe; o autor recebe; executor da entrega segue recusado | falha | passa |

`outbox/tabelas/execucao-antes.txt`: `tests 211, pass 207, fail 4` (os 4 testes novos que nao sao controle). `outbox/tabelas/execucao-depois.txt`:
`tests 211, pass 211, fail 0`. Comando: `node --test research/testes/operacao.test.js --test-name-pattern "^T-189"` (o filtro de nome do `node --test` roda
o arquivo inteiro, por isso `tests 211`; as linhas `T-189` estao nos dois arquivos). "Antes" = o `despertar.js` do bundle posto no lugar do vivo por minutos e restaurado
(sha256 `66594d99...` ao entrar, `0092bc44...` ao sair, igual ao do conserto).

**Mutante**: com a excecao do autor removida (`&& !(autorDoParecer && autorDoParecer === ator)` apagado de `filtroDoBloqueio`), o teste de (d) falha em
"o autor do parecer fecha o proprio parecer"; restaurado, passa. O teste nao e decorativo para a excecao.

## 2. O que mudou (diff: `outbox/tabelas/diff-vivos.txt`, `git diff a2cdc030 -- <os tres arquivos>`)

`research/ferramentas/despertar.js`:

- **(a)** `CHAVE_TENTATIVA_PARECER = "bloqueada:parecer"`. A ordem de `servirParecerQueTrava` traz `chave_tentativa` e `despertar` grava a linha de tentativa com
  `chave_tentativa` (e **sem** `bloqueio`); `estado_atual` continua `"bloqueada"` (os agentes e o laco de reserva leem esse campo como estado da tarefa). Escolha que
  simplifica o desenho previsto no objetivo: como o `estado` da linha **nao muda**, `tentativasDaVisitaCorrente` nao precisou separar estado-base de chave
  (a ressalva da tarefa sobre "encerrar a visita a cada linha de estado diferente" nao se aplica). `atoresQueBateram(dir, estado, chave = null)` conta so as linhas da chave
  pedida; `freioDoParecer` e `pareceresQueTravam` pedem a chave do parecer; a faixa 8 pede `null` (linhas sem chave); a faixa 13 ja contava por assinatura.
- **(c)** `paredesAposFechar(causa, parecer)` espelha `causaDoBloqueio.caiu` com este parecer tirado da conta. Lista vazia -> a frase antiga fica; nao vazia -> a ordem diz que fechar
  NAO derruba a causa e nomeia a parede. Campos novos: `fechar_derruba_a_causa`, `paredes_apos_fechar`, `chave_tentativa`.
- **(d)** `filtroDoBloqueio` (extraido de `bloqueadasElegiveis`, comportamento da faixa 8/13 intacto) e lido por `pareceresQueTravam`: OP-378 recusa a tarefa; quem produziu
  o bloqueio vigente nao recebe o parecer. **Decisao escrita:** o **autor do parecer fica excecao**, porque `FLUXO.md` §3 ja diz "quem escreveu o parecer pode fecha-lo" e o bloqueio pelo rito
  e tipicamente do proprio critico-autor; sem a excecao o filtro barraria o unico ator que a norma autoriza. O filtro de OP-378 nao tem excecao.

`research/testes/operacao.test.js`: cinco testes `T-189 (a|c|d)` (sem arquivo novo, para nao tocar `test/run.js`). `research/governanca/FLUXO.md` §3 e `FLUXO.log.md` (entrada 36): ver §4.

## 3. Medicoes de fechamento

- `npm test` (`outbox/tabelas/npm-test.txt`): `tests 659, pass 651, fail 0, skipped 8` (os 8 pulados sao anteriores; [relato: T-331/outbox/resultado.md §3 registra 654 testes, 646 pass, 8 skipped; leitura do arquivo], mais os 5 novos).
- `node research/ferramentas/validar.js`: `[RESEARCH] PASSOU: 10240 documentos`, 24 avisos de "mudou fora do protocolo" em arquivos que nao sao meus.
- Tabela de `FLUXO.md` x array `PRIORIDADE`: `node research/tarefas/T-189/outbox/codigo/conferir-fluxo-prioridade.js` -> `ok: true` (`outbox/tabelas/conferencia-fluxo-prioridade.txt`).
- OP-853: `node --test research/testes/operacao.test.js --test-name-pattern Z-056` passa no vivo (a linha `✔ Z-056: armado o freio da faixa 7...`); a premissa de OP-853 (instalar a copia da outbox) caiu com o reescopo.

## 4. Anomalias e limites (reportados antes de interpretar)

1. **Norma de nivel 2.** `FLUXO.md` §3 mudou (entrada 36 do historico, assinada so por mim). O rito de tres rotulos (`FLUXO.md` §14) **nao foi cumprido**; so o executor assina.
2. **Teto "por pasta e por degrau" (OP-850).** Escrevi em `FLUXO.md` §3 que o teto vale por pasta e por degrau (ate 2 no degrau 7 e mais 2 no 13). E uma leitura, nao encerramento de OP-850: a
   letra do criterio de T-147 ("mais de ATORES_ANTES_DE_ESCALAR vezes seguidas") e o teste de independencia nao cabem juntos, e o segundo prevaleceu. Quem decide OP-850 pode reverter a leitura.
3. **Linhas herdadas (OP-851).** Linhas `bloqueada` sem `chave_tentativa` gravadas por ordens de parecer antes de T-189 passam a contar no orcamento da faixa 8 (nao na 13, que exige `bloqueio`) e deixam de contar no
   do parecer. Nao medi a fila viva depois da instalacao; leitura do codigo, nao comando.
4. **`ator_montagem_em_curso` sem efeito (OP-852 ponto 5, nao e escopo).** Ao montar o controle do executor, o executor "em montagem" **nao** foi recusado no degrau do parecer: o campo so existe em `montando_contexto` e a
   tarefa esta `bloqueada`. O controle passou a usar `ator_entrega` (entrega + `em_revisao` + `bloqueada`). E a medicao do ponto 5 de OP-852; nao mexi.
5. **Recusa da faixa 8 ainda diz "continua servivel no degrau de bloqueio"** (frase de `despertar.js`, faixa de causa caida), falsa porque o degrau 13 filtra `!caiu`. Ja registrado no achado lateral de T-331 (`T-331/outbox/propostas.md`);
   fora de (a), (c), (d), nao alterei.
6. **Nao medido:** simulacao de 82 rodadas sobre copia da fila real (o criterio de T-147/OP-581); os testes sao fixtures sinteticas. O freio de T-331 ja cobre o degrau 13 em fixture; a fila real nao foi simulada aqui.
   O fixture dos testes le `research/labs` do repositorio real (a ordem de lab aparece em mensagens de falha), sem efeito nas asercoes.

## 5. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: dois freios que leem o mesmo contador por coincidencia de estado se consomem; separa-se por um campo da linha, nao pelo estado, quando o estado e lido como estado da tarefa por terceiros.
Frente candidata: `servirEtapaDaFrente` (`DEC-008`) grava tentativa `bloqueada` pela mesma chave sem freio proprio. Custo de testar: uma fixture igual a `T-189 (a)`. Risco de falsa analogia: a frente tem prioridade
por decisao do dono e talvez nao deva ter freio (decisao de norma).

## 6. Reentrega (devolucao 000021, executor sub-wf1221-7)

Defeito demonstrado por `RC-T-189-r2` achado 1 e lido por mim no codigo (`grep -n "atoresQueBateram" research/ferramentas/despertar.js`): a ordem da faixa 13 gravava `bloqueio` e nao `chave_tentativa`, e o freio da faixa 8
(`atoresQueBateram(dir, "bloqueada")`, chave `null`) contava toda linha sem chave. Dois diretores na causa viva esgotavam o orcamento da faixa 8 da mesma pasta. A sugestao do devolvente (chave propria para a 13) foi seguida.

Conserto: `CHAVE_TENTATIVA_CAUSA_VIVA = "bloqueada:causa-viva"`; a linha de tentativa de ordem `bloqueada` com `bloqueio_caiu === false` leva essa chave alem da assinatura. O freio da faixa 13
segue lendo a assinatura (aceita tambem as linhas de `T-331` sem chave); a assinatura de uma ordem da faixa 8 (causa caida, OP terminal) nao coincide com a de uma da faixa 13, entao nao ha consumo cruzado nesse sentido.
Teste novo `T-189 (a): par faixa 13 x faixa 8` (dois diretores na faixa 13, o terceiro cede pelo freio da 13, a OP encerra e um quarto diretor e servido pela faixa 8). Mutante: com a chave desligada o teste falha
em "a linha da faixa 13 leva chave propria"; a falha do lado da faixa 8 em si nao foi reproduzida por mim (a asserção anterior para antes), so pelo critico.
`FLUXO.md` §3 corrigido (paragrafo dos contadores) e entrada 37 do `FLUXO.log.md`. Residuo declarado: linhas de `T-331` sem chave seguem contando no orcamento da faixa 8 (OP-851).

Medicoes: `node --test research/testes/operacao.test.js --test-name-pattern "^T-189"` (`tabelas/execucao-depois.txt`); `npm test` `tests 660, pass 652, fail 0, skipped 8` (`tabelas/npm-test.txt`);
`node research/ferramentas/validar.js`: `PASSOU: 10249 documentos`; `conferir-fluxo-prioridade.js`: `ok: true`. `diff-vivos.txt` regenerado (`git diff a2cdc030`).
Rito de nivel 2 (FLUXO §14): rotulos ja nas transicoes: sub-wf1221-4, -5, -6, e agora -7 (executor). Os tres rotulos distintos de papel sao cobrados por `tarefas.js` na conclusao.
