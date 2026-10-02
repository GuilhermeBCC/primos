---
id: bundle:5fa1f6ba-1e10-47d5-935b-ae434ad3088a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5fa1f6ba-1e10-47d5-935b-ae434ad3088a
---

# Instrucoes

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



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
