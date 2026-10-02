---
id: montagem:T-106:23c072e4-a275-4f14-8bb4-40d2eaeb0c60
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-02
atualizado_em: 2026-10-02
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-106
papel: agente-cientifico
tarefa_sha256: 71b2babf78a5352a86d77796d9e85f6ab792bbc8b9e1d274d237a7b77f66b60c
tarefa_contrato_sha256: 3b6606e27b7dddf81d27f0aeda359a1ee1aac80688e6d99713c56cf52e79cf14
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-106, segunda volta (conserto da causa atribuida a falha, sem medicao nova)

## Instrucoes

SEGUNDA VOLTA de `T-106`. Montagem (etapa 0 do papel `agente-cientifico`) por `agente-2` em
2026-10-02 (evento `000012`). A primeira montagem, de `agente-1` em 2026-08-25, e o bundle
`bundle:12a3b0cc-100b-4919-ae44-1844323a8082` continuam no git (`git log --format='%h %ad' -1 --
research/tarefas/T-106/bundle research/tarefas/T-106/manifesto-montagem.md` devolve `7a8fb2e9
2026-08-24`; `git ls-files research/tarefas/T-106/bundle | wc -l` e `find ... -type f | wc -l`
devolvem 18 e 18). O bundle antigo foi retirado do disco antes do `build`, porque
`montar-contexto.js build` recusa diretorio nao vazio (`OUTPUT_EXISTS`), e movido para o
scratchpad do ator; o manifesto de 2026-08-25 (`sha256 e3d5669c...1ffb55`) foi substituido por
este e tem copia no mesmo scratchpad.

ESTA VOLTA NAO MEDE NADA. A medicao de 2026-08-25 foi reproduzida casa a casa por `RC-T-106`
(secao "O que nao caiu" e a tabela de nove linhas da secao "Contrato e execucao") e nao esta em
discussao. O que voltou e a CAUSA que a entrega atribui a falha, mais quatro achados `menor`.

### 1. CONTEXTO

Use somente o bundle, mais a propria `research/tarefas/T-106/outbox/`, que e a sua area de
trabalho e onde a entrega de 2026-08-25 ja esta. Nao pesquise o repositorio, nao abra caminho
externo, nao use rede. Se faltar fonte, devolva com ponto-alvo (papel, secao 9) — a falta e
falha desta montagem.

As copias de `outbox/resultado.md`, `outbox/propostas.md` e `outbox/tabelas/varredura_w.txt`
congeladas em `bundle/arquivos/` sao a FOTOGRAFIA DE ANTES (`sha256sum` e `wc -c -l` em
2026-10-02: `02f813fc...4f1d30`, 27.801 B, 485 linhas; `cb0b6cea...c40c8`, 6.178 B, 53 linhas;
`cd362226...aef12`, 5.256 B, 63 linhas). `git log --format='%h %ad' -- research/tarefas/T-106/outbox`
devolve dois commits, `a1a2c0f7` e `3f891c89`, ambos de 2026-08-24: a outbox nao foi tocada
desde a entrega. A edicao acontece no arquivo vivo da outbox; a fotografia serve para o revisor
comparar antes e depois.

### 2. ESCOPO — motivo verbatim do evento `000011` (diretor `agente-1`, 2026-10-02), e nada alem

> *"ESCOPO DA SEGUNDA VOLTA: aplicar o menor conserto de RC-T-106 (causa em RES secoes 3 e 10;
> achados 2-5), sem medicao nova, mantendo o criterio de morte como disparou e
> janelaRecenteDias: 2; NAO recalibrar W (OP-371 segue aceita, comentario de retrospectiva.js
> linhas 99-102). Desfecho esperado continua sendo falha por criterio de morte, julgada pelo
> fluxo e nao por este ato."*

`RC-T-106` (no bundle) traz o menor conserto redigido de cada achado. Ele vincula o DEFEITO
DEMONSTRADO, nao a redacao sugerida (papel, secao 9.1).

Onde cada achado mora hoje, localizado na montagem por `grep -n` sobre `outbox/resultado.md` e
`outbox/propostas.md` (os numeros de linha sao da fotografia de antes):

- **achado 1 (`bloqueante`, a causa).** Secao 3: titulo na linha 230 (*"a tarefa FALHA por
  falta de dado"*) e linha 250 (*"A tarefa falha por falta de dado."*). Secao 10: linhas 433-434
  (*"e por **falta de dado**"*) e 443 (*"esta amostra nao calibra"*). O terceiro lugar que o
  parecer nomeia — o comentario de `research/ferramentas/retrospectiva.js` — JA FOI consertado
  por outro ator; ver secao 4 abaixo;
- **achado 2 (`menor`).** Secao 8.1, linha 378: *"a simetrica da 5"*, com itemizacao
  `1 + 2 + 2 + 2`;
- **achado 3 (`menor`).** Linha `0,5` da tabela da secao 5 (linha 299: `3,2x | 3,2x | 10,4x`) e
  da tabela da secao 8.2 (linha 390: `3,2x | 2,5x`). A linha 269 (secao 4) ja traz a marca;
- **achado 4 (`menor`).** `outbox/propostas.md`, linha 47: `grep -n -o "\-\-classe [a-z-]*"`
  devolve `47:--classe plataforma`;
- **achado 5 (`menor`).** Secao 1.4 (linhas 89-106), item `C1`. ATENCAO: a secao 1.4 esta DENTRO
  da faixa autenticada; ver secao 5 abaixo. O proprio parecer oferece a saida: *"Uma linha na
  secao 1.4, ou nas limitacoes"* — so a segunda e possivel.

**Ocorrencias da mesma causa FORA das secoes 3 e 10, que a montagem achou e o escopo nao
nomeia.** `grep -n -i "falta de dado\|falta de$\|amostra nao calibra\|mata a amostra\|amostra e
pequena\|amostra fosse suficiente\|amostra ja declarada" outbox/resultado.md` devolve 14 linhas:
34, 116, 230, 247, 248, 250, 283, 285, 328, 413, 422, 433, 440 e 443. Separadas por natureza,
por leitura da montagem:

- 34, 116, 247 e 248 sao CITACAO VERBATIM do criterio de morte de `PROP-T-072` (o mesmo texto
  que `tarefa.md` hoje traz inteiro em `criterio_de_morte`). O rotulo *"falha por falta de
  dado"* e do CRITERIO, nao da entrega: nao se reescreve citacao, e 34 e 116 estao na faixa
  autenticada;
- 283, 285 (secao 4), 328 (titulo da anomalia 7.1), 413, 422 (secao 9), 440 e 443 (secao 10)
  sao voz da entrega. O escopo do diretor nomeia as secoes 3 e 10; o evento `000011` tambem
  cita 413 e 422 como residuo. Decida, ocorrencia por ocorrencia, se a frase AFIRMA a causa
  derrubada ou apenas DESCREVE o que foi feito em 2026-08-25 (as linhas 418-422 descrevem o que
  o comentario passou a dizer naquela data, e isso continua verdadeiro como registro datado), e
  declare na errata o que mudou e o que ficou, com o motivo. Nao deixe ocorrencia sem decisao
  escrita: o defeito que voltou e a entrega afirmar numa secao o que nega em outra.

### 3. ANTES DE EDITAR: MECA, NAO CONCORDE (papel, secoes 0.3 e 9.1)

O conserto do achado 1 troca *"falta de dado"* pela causa que `RC-T-106` diz estar medida:
*duas das sete janelas da grade sao mais curtas que a granularidade de lote do fluxo, e a grade
secundaria com 21 instantes confirma que amostrar mais denso nao as levanta*. Ele se apoia em
tres numeros, e `OP-375` (no bundle) traz o criterio de morte deles. Dois atores ja os
reproduziram rodando `replay.js` (`agente-1` no parecer, em 2026-08-24; `agente-3` no fecho do
parecer, em 2026-09-04, segundo a entrada 2 do `.log.md` do parecer, lida na montagem e nao
congelada). Isso NAO dispensa a sua conferencia: tres documentos repetindo a mesma afirmacao
nao sao tres evidencias, e a entrega vai citar o comando que VOCE rodou.

Confira os tres na tabela ja publicada, `outbox/tabelas/varredura_w.txt`, por comando seu, e
cite arquivo e linha:

1. grade primaria, top-1 movel: mediana de `n` igual a `18` em `W = 2d` e `28` em `W = 3d`, e
   abaixo de 10 so em `0,5d` e `1d`;
2. grade secundaria (21 instantes), top-1 movel: mediana de `n` igual a `3` em `W = 0,5d` e `6`
   em `W = 1d`, e os outros cinco `W` acima do piso (o parecer escreve `16/28/44/56/78`);
3. a serie `n(0,5d)` da grade secundaria: `3 / 7 / 6 / 7 / 8 / 9 / 6 / 3 / 6 / 3`, depois dez
   zeros contiguos, depois `15`.

A montagem LEU a tabela (por `cat`) e ela parece trazer os tres; a montagem NAO contou os
zeros por programa nem recalculou mediana nenhuma. Conte e recalcule.

**NAO rode `replay.js` de novo.** O escopo e *"sem medicao nova"*, o instrumento le a cadeia
de eventos VIVA do repositorio (fora do bundle) e a tabela publicada e a saida dele em
2026-08-25. Se voce concluir que a tabela nao basta para sustentar o conserto, devolva com
ponto-alvo; nao remeca.

**Se qualquer dos tres numeros nao estiver na tabela como descrito**, o criterio de morte de
`OP-375` disparou: NAO aplique o conserto da causa, registre a divergencia com o comando e
entregue assim. O revisor decide.

Para o achado 2, confira a soma na propria entrega (a itemizacao da linha 378) contra a tabela
de sete disparos que `RC-T-106` achado 2 publica. A tabela e medicao do PARECER, com
`media_horas_fechadas`; `varredura_w.txt` nao traz essa grandeza (`grep -c "fechadas"` nela
devolve 0 — rode e confirme). Diga de quem e o numero `7`: e do parecer e da itemizacao da
propria entrega, nao de medicao desta volta.

Para o achado 3, confira na tabela publicada quantos instantes tem `n >= 1` em `W = 0,5d` em
cada um dos tres tratamentos da grade primaria (coluna `n>=1`), antes de marcar.

### 4. O TERCEIRO LUGAR DO CONSERTO JA FOI FEITO, E NAO E SEU

`research/ferramentas/retrospectiva.js` NAO esta neste bundle e NAO pode ser editado nesta
volta. Medido na montagem em 2026-10-02: `sha256sum` devolve `aa593055...59e45e`, 83.241 B;
`grep -n "janelaRecenteDias: "` devolve `115:  janelaRecenteDias: 2,` (era a linha 78 em
2026-08-25, segundo a secao 9 da entrega). `sed -n 89,98p` imprime, verbatim:

```
  // CORRIGIDO 2026-09-01 (OP-375, RC-T-106 achado 1, bloqueante): a causa NAO e "falta de
  // dado" — isso e negado por tres medicoes da propria entrega (RES-T-106 §3 e §7.1,
  // reproduzidas por `agente-1` em RC-T-106). A causa medida e que duas das sete janelas da
  // grade (0,5d e 1d) sao mais curtas que a granularidade em LOTE do fluxo: a grade secundaria
  // com 21 instantes confirma que amostrar mais denso NAO levanta essas duas janelas (mesmos
  // dois `W`, medianas 3 e 6), e a serie de fechamentos de `n(0,5d)` tem dez instantes
  // consecutivos em zero seguidos de um salto para 15 — assinatura de lote, nao de amostra
  // curta. Esperar mais dados nao teria calibrado nada; o valor 2 permanece por ausencia de
  // razao medida para troca-lo, e nao por ter passado em validacao fora da amostra.
  // Medido em T-072 (dentro da amostra) e em T-106 (tentativa fora da amostra, RES-T-106).
```

A secao 9 da entrega descreve o comentario como ele ficou em 2026-08-25. Ela e registro datado
e continua correta SOBRE AQUELA DATA; o que falta e a nota de que o comentario foi reescrito
depois, por outro ator, em 2026-09-01 (`OP-375`, secao "Decisao"). Registre isso em errata
datada, citando esta transcricao como fonte (a montagem rodou o `sed`; voce esta LENDO a
transcricao, e escreve como leitura). Nao reescreva a secao 9 para parecer que o comentario
atual saiu desta tarefa.

A linha `100` do mesmo arquivo abre o bloco *"NAO RECALIBRAR W enquanto OP-371 nao estiver
encerrada"*. `grep -m1 "^estado:"` em `OP-371` devolve `estado: aceita` em 2026-10-02. Esta
volta NAO recalibra `W`.

### 5. O QUE NAO SE TOCA

- **a faixa autenticada do pre-registro: linhas 1 a 134 de `outbox/resultado.md`**, o que
  inclui o FRONT MATTER (linhas 1-10) e as secoes 0 e 1 inteiras. Medido na montagem:
  `head -n 134 outbox/resultado.md | head -c -1 | sha256sum` devolve
  `16b74c85676b7480a509c4ce261a56f961d01aa9381519c102718e6ded096ace`, igual ao pino da linha
  136 da entrega (a receita exclui a quebra de linha final da linha 134; com ela o digest e
  outro). Papel, secao 9.1: faixa autenticada nao se reescreve depois do resultado. Portanto:
  nao atualize `atualizado_em` no front matter, nao toque na secao 1.4, e publique ao final o
  mesmo comando com o mesmo digest. A data desta volta vai na errata, nao no front matter;
- **o achado 5 se conserta FORA da faixa**: uma linha nas limitacoes (secao 11) ou na errata,
  registrando o que o parecer mede — com o piso compartilhado, `C1` e `C3` so sao alcancaveis
  numa grade em que nenhum `W` reprove. O parecer chama isso de *"insumo direto para `T-107`"*;
  `grep -m1 estado_operacional research/tarefas/T-107/tarefa.md` devolve `concluida` em
  2026-10-02, e a montagem NAO leu `T-107` (fora do bundle). Nao afirme nada sobre o que
  `T-107` fez com o insumo;
- **as secoes de medicao** (2, 4 exceto a frase de causa, 5 exceto a marca do achado 3, 6, 7 e
  8 exceto o `5 -> 7` e a marca do achado 3) e as duas tabelas da outbox: `replay.js`
  (`sha256 dd7b0433...5497a`) e `varredura_w.txt` (`sha256 cd362226...aef12`). Nao regenere,
  nao sobrescreva. Reconfira os dois digests ao final e publique;
- **o veredito e o criterio.** `falhou` por criterio de morte pre-registrado continua sendo o
  estado de execucao; o criterio continua citado como foi escrito, inclusive o rotulo *"falha
  por falta de dado"* DENTRO das aspas. O que muda e a causa que a entrega afirma na propria
  voz. Deixe explicita a distincao entre o ROTULO do criterio e a CAUSA medida;
- **`janelaRecenteDias: 2`** e qualquer arquivo fora de `research/tarefas/T-106/outbox/`;
- **a ressalva do parecer contra a propria rival.** `RC-T-106`, secao "Explicacao rival":
  *"a rival tambem nao esta **provada**. Cinco dias de serie nao decidem se a granularidade de
  lote e propriedade estavel deste repositorio ou regime da ultima semana."* Nao troque um
  excesso por outro: o que a tabela sustenta e que, NESTA serie de 20 a 25/ago, duas janelas
  ficaram abaixo do piso com 5 e com 21 instantes e que os zeros sao contiguos. *"O fluxo fecha
  em lote"* como propriedade do repositorio e hipotese, e se escreve como hipotese;
- **o texto original nao some.** Registre na propria entrega, em errata datada (a data em que
  executar), o que cada trecho dizia e o que passou a dizer, com a origem (`RC-T-106` achado N,
  `OP-375`, evento `000011`). Registro historico datado se clarifica com nota;
- **`RC-T-072` e a secao 8.** A secao 8 escreve *"Enquanto o parecer bloqueante estiver
  aberto"* (linhas 404-405). `grep -m1 "^estado:"` em `RC-T-072` devolve `estado: resolvida` em
  2026-10-02, e `T-072` esta `bloqueada`. E frase datada de 2026-08-25, fora do escopo; se
  mencionar, e por nota datada, sem reabrir a medicao.

### 6. ACHADO 4 E `outbox/propostas.md`

As tres propostas de 2026-08-24 JA FORAM DECIDIDAS por `agente-1` (front matter:
`decidido_por: agente-1`, `decididas: 3`; decisoes fundamentadas em `RC-T-106`, secao "Decisao
sobre as propostas da outbox"): proposta 1 recusada, proposta 2 criada como `T-107`, proposta 3
encaminhada como `OP-373` com `--classe divergencia-nao-comparada`. `grep -m1 "^estado:"`
devolve `encerrada` para `OP-373` e `recusada` para `OP-374` em 2026-10-02; nenhuma das duas
esta no bundle.

O defeito demonstrado do achado 4 e: o comando da linha 47 nao executa, por `--classe
plataforma`. `grep -n "divergencia-nao-comparada" research/ferramentas/oportunidades.js`
devolve as linhas 26 (comentario) e 40 (lista de classes aceitas), medido na montagem; a montagem NAO executou o
comando da proposta nem a versao corrigida, e voce tambem nao deve executar — a oportunidade ja
existe (`OP-373`) e reexecutar criaria duplicata.

Conserte SEM criar bloco novo `### tarefa:` ou `### oportunidade:` e SEM alterar `decidido_por`
nem `decididas`: lendo `propor.js` (funcao `propostasPendentes`) e `tarefas.js` (entrada de `em_revisao`), a
porta `PROPOSTAS_PENDENTES` parece comparar o numero de blocos com o numero de decididas, e
um bloco a mais travaria a revisao — leitura da montagem, nao teste. O
bloco 3 e documento ja decidido: escolha entre trocar a classe na linha 47 ou anexar nota
datada dizendo que o comando nao executa e qual classe foi usada em `OP-373`, e diga na errata
qual escolheu e por que. A linha *"**recusada** 3 ... nao selecionada pelo revisor"* da decisao
e carimbo de `propor.js` (medido em `OP-374`, segundo o parecer) e nao e sua para editar; o
parecer ja registra a correcao.

Se for propor algo NOVO nesta volta (papel, secao 9.5), saiba que isso reabre a porta acima e
exige nova decisao do revisor. Nao reapresente as tres.

### 7. O QUE FICA SEM CONSERTO, E TEM DE SER DITO

A entrega da segunda volta declara, na secao de limitacoes ou na errata, o que esta volta NAO
fez:

- nao remediu nada e nao rodou `replay.js`;
- nao recalibrou `W` (`OP-371` `aceita`);
- nao leu nem tratou outros achados registrados contra o criterio `C` da secao 1.4 depois da
  entrega. `grep -l "T-106" research/oportunidades/*.md` (sem os `.log.md`) devolve 27 arquivos
  em 2026-10-02; pelo titulo e pela `origem`, `OP-450` (origem `T-113`, `aceita`: *"C2 da nota
  maxima a janela vazia: cobertura mediana 0,000 em W = 0,5d"*, que alcanca a linha 269 da
  secao 4) e `OP-488` (origem `T-116`, `aceita`: *"C1 admite janela com n = 0 em algum
  instante"*) medem defeitos do criterio pre-registrado. A montagem leu so titulo, origem e
  estado das duas; nenhuma esta no bundle e nenhuma esta no escopo do evento `000011`. Diga que
  existem e que nao foram tratadas; nao as conserte.

### 8. CRITERIO DE MORTE

O de `tarefa.md` segue literal e JA DISPAROU em 2026-08-25 (secao 3 da entrega; reproduzido por
`RC-T-106`). Esta volta nao o reavalia. Regra do bundle: criterio disparado se entrega em
`resultado_entregue`, declarando a medicao; a transicao terminal e do `revisor-critico`.

O criterio de morte DESTA VOLTA e o de `OP-375`, na secao 3 acima.

### 9. SAIDA

`outbox/resultado.md` (obrigatoria, editada no lugar, FORA das linhas 1-134);
`outbox/propostas.md` (so o que a secao 6 autoriza); `outbox/codigo/*.js` e
`outbox/tabelas/*.txt|csv|json` se voce escrever um conferidor para a secao 3 (opcionais,
autorizadas). Use nomes NOVOS para o que criar: nao sobrescreva `codigo/replay.js` nem
`tabelas/varredura_w.txt`. O caminho valido e `research/tarefas/T-106/outbox/`, NAO
`bundle/outbox/`.

Classificacao (papel, secao 8): o estado de execucao (`falhou`) e o rigor da MEDICAO (`R2`) sao
os de 2026-08-25 e nao mudam por esta volta. A justificativa de `R2` na secao 10 contem a frase
*"amostra ja declarada insuficiente"* (linha 440): e uma das ocorrencias da secao 2. Declare a
parte o que esta volta fez: conferencia de tres numeros numa tabela publicada e correcao de
prosa. Feche respondendo a pergunta de transferencia.

`bundle_id`: o front matter de `resultado.md` nao traz `bundle_id` (`grep -c bundle_id` devolve
0) e esta na faixa autenticada; declare na errata os dois bundles — o de 2026-08-25
(`bundle:12a3b0cc-100b-4919-ae44-1844323a8082`), sob o qual a medicao foi feita, e o desta
volta (em `bundle/manifesto.md`).

Todo numero novo nomeia o comando e a quantidade exata. Digest de artefato textual novo usa LF
(papel, secao 6).

### 10. PORTAO DE PRECEDENCIA (papel, secao 0.2)

Nao rodado nesta montagem, e declarado: esta volta nao afirma novidade cientifica, nao toca
claim de `REGISTRY` e reduz o que a entrega afirma. O portao da primeira montagem esta no
manifesto de 2026-08-25 (git `7a8fb2e9`) e nao foi reexecutado. Nenhuma afirmacao de ausencia
de precedente decorre desta montagem.

### 11. LEASE

A claim lease nasce com 5 min e a transicao para `executando` a renova por 4 h. Esta volta e
curta; ainda assim, reconfira o estado da tarefa antes de cada transicao: outro sistema pode
rodar em paralelo.

SENTINELA-T-106-VOLTA-2-INSTRUCOES-COMPLETAS

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | FOTOGRAFIA DE ANTES da entrega a consertar, 27.801 B, 485 linhas, intocada desde os commits de 2026-08-24. Secoes 3 e 10 sao o alvo do achado 1; 8.1 do achado 2; 5 e 8.2 do achado 3; linhas 1-134 sao a faixa autenticada (`16b74c85...096ace`) | montando_contexto |
| PROP-T-106 | research/tarefas/T-106/outbox/propostas.md | cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8 | FOTOGRAFIA DE ANTES das tres propostas ja decididas por `agente-1`; a linha 47 e o alvo do achado 4 | montando_contexto |
| T-106.outbox.varredura-w | research/tarefas/T-106/outbox/tabelas/varredura_w.txt | cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 | a saida publicada de `replay.js` em 2026-08-25, 5.256 B, 63 linhas: fonte dos tres numeros que o conserto da causa exige conferir (medianas 18 e 28; medianas 3 e 6 na grade de 21 instantes; a serie de `n(0,5d)` com os zeros contiguos) e da coluna `n>=1` do achado 3 | montando_contexto |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | o parecer que devolveu a tarefa: `bloqueante`, hoje `resolvida` (fechado por `agente-3` em 2026-09-04 sem que a outbox fosse corrigida, porque o residuo so e consertavel sob lease de execucao — entrada 2 do `.log.md`). Traz os cinco achados, o menor conserto de cada um, a ressalva contra a propria rival e a decisao sobre as tres propostas | |
| OP-375 | research/oportunidades/OP-375-t-106-atribui-a-falha-a-falta-de-dado-enquanto-a-grade-secun.md | d8303e172b8d43f489cf11c05cb32c9d2e304ef1c81c1a7127ccb5e50a9187ff | `aceita`, `papel_alvo: diretor`. Traz o criterio de morte do conserto da causa e a secao "Decisao", que registra quem corrigiu o comentario de `retrospectiva.js` em 2026-09-01 e por que a outbox ficou para esta volta | |

## Exclusoes

| caminho | motivo |
|---|---|
| bundle de 2026-08-25 (`bundle:12a3b0cc-100b-4919-ae44-1844323a8082`, 18 arquivos, 11 fontes) | retirado do disco antes do `build` por `OUTPUT_EXISTS` e movido para o scratchpad do ator; rastreado em git (`git ls-files research/tarefas/T-106/bundle` devolve 18 caminhos, ultimo commit `7a8fb2e9`). Foi o mundo da MEDICAO; esta volta nao mede |
| research/ferramentas/retrospectiva.js | o terceiro lugar do menor conserto do achado 1, ja corrigido por outro ator em 2026-09-01 e fora da area de escrita desta volta. As dez linhas que importam (89-98) estao transcritas verbatim na secao 4 das Instrucoes, com `sha256` do arquivo e o comando. Congelar o arquivo inteiro (83.241 B) arrastaria o fecho de `require` da ferramenta e convidaria a edita-lo |
| research/tarefas/T-106/outbox/codigo/replay.js | instrumento da medicao de 2026-08-25. O escopo do diretor e *"sem medicao nova"* e o instrumento le a cadeia de eventos viva, fora do bundle; inclui-lo convidaria a remedicao que o escopo proibe. Continua na outbox viva, pinado na secao 5 das Instrucoes |
| research/ferramentas/tarefas.js, research/projecoes/retrospectiva-2026-08-20.md e retrospectiva-2026-08-21.md, research/tarefas/T-072/outbox/resultado.md e propostas.md, research/tarefas/T-047/outbox/resultado.md, RC-T-072, OP-138, OP-225 | as outras fontes do bundle de 2026-08-25: insumo do replay, ancoras de ground truth e contexto da entrega-mae. Nenhuma e necessaria para trocar a causa nem para os achados 2 a 5; o criterio de morte integral, que em agosto so existia em `PROP-T-072`, hoje esta inteiro em `tarefa.md` (evento `000010`) |
| research/projecoes/retrospectiva-*.md (serie inteira presente no disco) | classe excluida em bloco: esta volta nao usa projecao nenhuma, nem como ancora nem como dado |
| research/revisoes/RC-T-106-*.log.md e research/oportunidades/OP-375-*.log.md | historicos companheiros. O fato que importa deles (por que `RC-T-106` esta `resolvida` sem a outbox corrigida) esta dito na finalidade da linha `RC-T-106` e na secao 3 das Instrucoes |
| research/oportunidades/OP-373-*.md e OP-374-*.md | `encerrada` e `recusada` por `grep -m1 "^estado:"`. Sao o destino da proposta 3 e o defeito do carimbo de `propor.js`; o que o executor precisa delas (a classe usada, e que a oportunidade ja existe) esta na secao 6 das Instrucoes e no proprio parecer |
| research/oportunidades/OP-371-*.md | `aceita`; trata do achado 1 de `RC-T-072` (forma da grandeza recente) e e a razao de `W` nao ser recalibrado. O estado esta citado na secao 4 das Instrucoes; o conteudo nao e insumo de conserto de prosa |
| research/oportunidades/OP-450-*.md e OP-488-*.md | `aceita` as duas; pelo titulo e pela `origem` (`T-113`, `T-116`) medem defeitos do criterio `C` pre-registrado na secao 1.4 de `RES-T-106`. Fora do escopo do evento `000011` e dentro da faixa autenticada; nomeadas na secao 7 das Instrucoes para que a entrega declare que nao foram tratadas. A montagem leu so titulo, origem e estado |
| as outras 22 oportunidades que `grep -l "T-106" research/oportunidades/*.md` devolve (27 arquivos nao-log no total; `OP-373`, `OP-374`, `OP-375`, `OP-450` e `OP-488` tratadas acima) | lidas por titulo e estado na montagem: `OP-368`, `OP-431`, `OP-443`, `OP-445`, `OP-447`, `OP-448`, `OP-449`, `OP-451`, `OP-452`, `OP-461`, `OP-489`, `OP-491`, `OP-495`, `OP-521`, `OP-524`, `OP-559`, `OP-564`, `OP-566`, `OP-633`, `OP-645`, `OP-740`, `OP-749`. Tratam de ferramenta do fluxo, de outras tarefas da linhagem ou citam `T-106` de passagem; `grep -m1 "^origem:"` nas 22 nao devolve `T-106` em nenhuma (as de origem `T-106` sao `OP-373`, `OP-374` e `OP-375`). Exclusao por titulo e leitura rasa: se alguma mudaria a conclusao, a pergunta 10 do revisor a alcanca por esta lista |
| research/oportunidades/OP-786-*.md e OP-803-*.md | vieram na ordem do despertar. `OP-786` (`papel_alvo declarado`, `recusada`) trata de `despertar.js` e nome de subator; `OP-803` (`cita ferramenta ou artefato desta ordem`, `aberta`) trata dos achados 2 e 3 de `RC-T-119` sem conserto em `RES-T-119`. Lidas inteiras; nenhuma toca `T-106`. `OP-803` e a mesma familia de defeito em outra tarefa (parecer resolvido com achados menores sem conserto), nao insumo |
| research/tarefas/T-107/, T-105/, T-072/ e as tarefas posteriores da linhagem que citam `RC-T-106` | `T-107` (`concluida`) nasceu da proposta 2 e recebeu o achado 5 como insumo; `T-105` e `T-072` estao `bloqueada`. Esta volta nao afirma nada sobre o que elas fizeram; a montagem leu so `estado_operacional` |
| nucleo legado (`fontes-legadas/brain/REGISTRY.md`, `.research/STATE.md`, `.research/RETRACTIONS.md`) e perfil normativo (`research/MANIFESTO.md`, taxonomia, schemas, protocolos) | esta volta nao afirma novidade cientifica nem toca claim; o objeto e parametro de ferramenta de fluxo. `grep -c "RC-T-106\|OP-375\|RES-T-106\|PROP-T-106" research/migracao/propriedade.md` devolve 0: nenhuma das entidades do bundle esta no manifesto de propriedade, todas do lado `research/` |
| research/tarefas/T-106/eventos/ e tentativas.jsonl | historico operacional. O motivo do evento `000011`, que define o escopo, esta citado verbatim na secao 2 das Instrucoes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
