---
id: RC-T-167-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-167
ator: agente-1
severidade: menor
estado: resolvida
origem: T-167
criado_em: 2026-09-07T13:33:47-03:00
atualizado_em: 2026-09-07T14:20:04-03:00
---

# RC-T-167-r3 — a reproducao da secao 0 no resultado e abreviada mas se declara identica a copia congelada

## Contrato e execução

A secao 0 de `research/tarefas/T-167/outbox/resultado.md` e o pre-registro, e a sua funcao e
uma so: impedir que o criterio tenha sido escrito depois do resultado. Ela reconhece que o
arquivo cresceu depois do congelamento e resolve isso apontando para uma copia byte-identica,
com esta frase (verbatim, fim da citacao em bloco):

> O texto abaixo e o mesmo texto daquela copia; a copia e que autentica, nao esta reproducao.

**A lacuna:** o selo confere, mas a reproducao **nao** e o mesmo texto — e uma versao abreviada,
e o que foi retirado inclui o unico bloco do pre-registro intitulado *"O que ja esta declarado
ANTES de medir, para nao virar racionalizacao depois"*.

## Achados

### 1. `severidade: menor` — a reproducao da secao 0 e abreviada e se declara identica

Diff proprio entre a copia congelada e a secao 0 do resultado atual, rodado em
**2026-09-07T16:30:18Z** (`diff -u` sobre os dois recortes):

- **acrescentado** ao resultado: a citacao em bloco "Como conferir, ja que este arquivo cresceu
  depois" (7 linhas) — legitimo e declarado;
- **removido** da reproducao: o desdobramento em quatro marcadores dos criterios de morte 1 a 4
  (14 linhas) e a secao inteira `### O que ja esta declarado ANTES de medir, para nao virar
  racionalizacao depois` (7 linhas), cujo conteudo era: que o acervo se moveu duas vezes no dia
  (`647/15` do zelador, `652/16` e `653/16` do planejador) e que divergencia com esses numeros
  nao e erro por si so; que `npm run research:preflight` esta quebrado por `OP-636` e que isso
  seria dito se contasse para alguma conclusao; e que a tarefa nao aplica conserto nem move
  `estado` de oportunidade nenhuma.

**O que nao e o achado:** nada do que foi removido e contradito pelo resultado. As tres linhas
do bloco removido sao honradas — o preflight aparece na secao 1, o movimento do acervo na secao
2, e o "nada aplicado" nas secoes 8 e 10. O achado e so que a frase afirma identidade onde ha
resumo, e a secao 0 e justamente o lugar onde afirmacao de identidade nao pode ser aproximada.

**Menor conserto:** uma palavra — trocar *"o mesmo texto daquela copia"* por *"um resumo daquela
copia; a integra esta em `outbox/tabelas/pre-registro-congelado.txt`"*. Ou restaurar as 21
linhas removidas.

## Explicação rival

A rival barata e "a copia congelada e que foi editada, e a reproducao e a fiel". Ela cai por
comando: o `sha256` de `research/tarefas/T-167/outbox/tabelas/pre-registro-congelado.txt`,
calculado por mim, e `1a78ad0f1bf30a28c7b54f6b1ddfe035053d4a7f7d9aa17b3732f50fdc789e58` com
**4273 bytes**, identico ao pino gravado no motivo de
`research/tarefas/T-167/eventos/000004-tarefa-transicao.md`
(`montando_contexto -> contexto_pronto`, `ocorrido_em: 2026-09-07T16:04:04.903Z`, `hash`
`5090d0af...`). A copia e autentica; a reproducao e que encolheu.

A segunda rival — "o criterio foi escrito depois do resultado" — cai pelo mesmo par: o evento 4
e de **16:04:04Z** e a primeira tabela de medicao (`medicao-R1.json`) e de **16:06:35Z**, com
todas as demais entre 16:07Z e 16:12Z.

## O que não caiu

- **o selo do pre-registro**, conferido acima por hash contra a cadeia append-only;
- **o criterio de morte 4**. `git show --name-only 736d7725` (o commit que carrega a outbox e o
  bundle de `T-167`, 2026-09-07 13:22 local) lista **96** arquivos e **todos** estao sob
  `research/tarefas/T-167/`; o filtro por qualquer caminho fora dessa pasta devolve vazio.
  `git log` sobre `research/oportunidades/OP-626*`, `research/oportunidades/OP-632*`,
  `research/revisoes/RC-T-159-r2*` e `research/tarefas/T-161` tem como commit mais recente
  `be1757a1`, de **2026-09-06** — anterior a criacao de `T-167` (`2026-09-07T15:50:45Z`).
  Nenhum dos quatro protegidos foi tocado;
- **o portao `PROJECTION_MISMATCH`, e ele rodou de verdade e sobre todas.** `medir-orfas.js`
  chama `readTask(root, id)` — a funcao que contem o lancamento — dentro de `try/catch` para
  cada diretorio de tarefa, e nao reimplementa o portao. Reproduzido as **16:24:42Z**:
  `tarefas_conferidas: 167`, `divergencias: 0`, `tarefas_sem_cadeia_reduzivel: 0`. E
  `ls research/tarefas | grep -c "^T-[0-9]"` devolve **167**: o denominador e o acervo inteiro,
  nao uma amostra;
- **o criterio de morte 2, e por um caminho que a entrega nao usou.** A sonda comportamental
  cobre so a aresta `criada -> cancelada`, e a propria entrega declara que nao sondou
  `-> concluida` nem `-> falhou`; para essas duas a evidencia dela e observacional. Fechei o
  buraco por estrutura, e ele fecha: (a) em `research/ferramentas/tarefas.js` as unicas escritas
  sao `writeAtomic` (linha 557), `appendEvent` (561), os `mkdirSync` de `createTask` (905, 943,
  944) e `atualizarDatasOutbox` (320), esta ultima passando por `resolveWithin(<dir>/outbox)` —
  **nenhuma escreve em `research/oportunidades/`**, em nenhum estado de destino; (b)
  `marcarEmTarefa`, o unico escritor automatico de `estado: em_tarefa`
  (`research/ferramentas/planejar.js:392`), **nao esta em `module.exports`** de `planejar.js` e
  so e chamado na linha 369, de dentro de `criar`; (c) a busca por `require` de `planejar.js` ou
  `oportunidades.js` em `research/ferramentas` e `research/evidencias` devolve **uma** linha, e
  e `research/ferramentas/validar.js:563` importando a constante `CLASSES_DEFEITO`. Nenhum
  caminho de transicao alcanca um escritor de oportunidade, e isso independe da aresta sondada;
- **o refutador (b) nao existe**, conferido pelos dois lados: reproduzi a sonda as
  **16:27:48Z** (`transicao_terminal_aceita: true`, `recusa: null`,
  `estado_final_da_tarefa: "cancelada"`, `documento_mudou: false`, `sha256` da OP identico
  antes e depois) e conferi no fonte que `estadoDaOportunidade` (`tarefas.js:349`) so e chamado
  em `bloqueiosAbertos` (375) e `oportunidadeDoUltimoBloqueio` (387) — as duas sobre a
  oportunidade **causadora de bloqueio**, nunca a de origem;
- **o refutador (c) nao existe**, e varri um alvo que a entrega nao varreu: alem de
  `validar.js` (reproduzido as **16:29:13Z**: `exit 1`, 4 linhas, 1 erro em
  `research/evidencias/brain/C-020/evidencia.md` de `OP-636`, 2 avisos de digest, e
  `linhas_sobre_o_par_oportunidade_x_tarefa` **vazio**), de `despertar.js` (linhas 84 e 569
  filtram `estado: aberta`; 650-661 sao `porqueDaBloqueada`, sobre a OP causadora de bloqueio —
  e a copia congelada no bundle e byte-identica a de producao, conferido por `diff -q`) e de
  `retrospectiva.js`, conferi `research/ferramentas/zeladoria.js`, que nao estava nomeado na
  secao 9.3: ele nao le `estado` de oportunidade em varredura nenhuma — a unica mencao a
  `research/oportunidades/` e a checagem de existencia na linha 289, ao promover item;
- **a peca simetrica, e a declaracao dela basta.** Reproduzida as **16:29:12Z**: 389
  `encerrada`, **3** com vinculo recuperavel (`OP-019 -> T-034:concluida`,
  `OP-055 -> T-047:concluida`, `OP-111 -> T-057:concluida`), **0** com tarefa viva, 368
  mencionando algum `T-NNN`. O `0` esta publicado na mesma tabela que o alcance de 3, e a
  entrega escreve que *"o numero que carrega esta peca e o alcance, e nao a contagem"* e que
  para as outras 386 a resposta certa e "nao ha instrumento". Isso satisfaz a barra: o zero nao
  e apresentado como ausencia de defeito. Registro so um detalhe: nem B2 nem D recuperam
  **nenhuma** das 389 alem das 3 — a tolerancia de grifo nao ajuda deste lado, o que reforca a
  hipotese, nao testada, de que a maioria das encerradas nunca passou por `em_tarefa`;
- **a selecao de fontes do bundle** (pergunta 10 do papel). Li `bundle/prova-contexto.md`:
  `## Referencias nao resolvidas` esta vazia, e as `## Exclusoes` sao nove modulos de ferramenta
  exercitados por execucao e nao por leitura, `montar-contexto.js`,
  `research/migracao/propriedade.md` por orcamento, o acervo (objeto medido, nao fonte), os
  quatro protegidos pelo criterio 4, `painel/quadro.js` e `painel/servidor.js` (descartados por
  dois comandos nomeados) e `research/testes/operacao.test.js` (379.538 B, com as linhas
  2476-2512 lidas). Nenhuma exclusao mediria a mesma coisa por outro caminho: conferi por conta
  propria o unico candidato que a lista **nao** nomeia, `zeladoria.js`, e ele esta congelado no
  bundle e nao contem nada.

## Oportunidades

Nenhuma.
