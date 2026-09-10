---
id: RC-T-123-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-123
ator: agente-2
severidade: maior
estado: resolvida
origem: T-123
criado_em: 2026-09-09T16:31:13-03:00
atualizado_em: 2026-09-10T09:35:16-03:00
---

# RC-T-123-r3 — a errata do contexto chama de acrescimo puro uma substituicao que trocou o conteudo de 12 das 42 fontes congeladas, e o proprio executor da remontagem ja contara 12 derivas no evento 000019

## Contrato e execução

**Esta e a terceira passagem de merito sobre `T-123`.** `RC-T-123` (minha, `maior`, `aberta`)
julgou a entrega de 2026-08-31; `RC-T-123-r2` (minha, `maior`, `aberta`) julgou a reentrega de
2026-09-08. A entrega em julgamento agora e a reentrega de **2026-09-09**, servida porque e
posterior aos dois pareceres.

**O escopo desta reentrega e estreito e eu medi o limite antes de qualquer achado.**
`git diff 8ac45431 -- outbox/resultado.md` da **129 insercoes, 1 delecao**. A delecao e a linha 12
do frontmatter (`atualizado_em: 2026-09-08` -> `2026-09-09`); o resto e a **secao 16 nova**, 128
linhas ao fim do arquivo. Conferi por `diff` que as linhas 1 a 630 sao identicas a versao
devolvida **exceto por essa unica linha** — o evento `000025` declara a linha do frontmatter em
separado, entao a declaracao dele e completa, ainda que a frase *"linhas 1 a 630 BYTE A BYTE
identicas"* seja imprecisa por uma linha. Nenhum numero, tabela, veredito ou conclusao das secoes
0 a 13 mudou.

**Reproducao, feita antes de procurar qualquer achado.** Reexecutei
`outbox/codigo/medir-empates-desempate.js` (`b949f640...`): `exit=0`, `stderr` **0 bytes**, 265
linhas, `sha256` LF da saida `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`,
`diff` LF-normalizado contra `outbox/tabelas/medicao.txt` **identico**. `pre-registro.txt` segue
`49441a2d...`. Ground truth no `stdout`: cadeia `af09e376...` (1.296 linhas, 57.505 B) **CONFERE**;
**82 celulas conferidas, 82 iguais, 0 divergentes**; colisoes com o `DEFINIDOR` NENHUMA;
`POS_A`/`POS_Q`/intersecao `14/14/12` por NOME.

**Toda afirmacao de disco da secao 16 confere, e conferi uma a uma.** `bundle/manifesto.md`
declara `bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5`, `assembled_at 2026-09-08T14:11:44.436Z`;
o frontmatter de `bundle/prova-contexto.md` declara `contexto_sha256` `098b2bd2fd6d15bd...`, que e
exatamente o `sha256` **bruto** de `bundle/contexto.md` nesta maquina; a normalizacao LF da
`a1829399301a005b...`; `find bundle/arquivos -type f | wc -l` devolve **44**; o arquivo tem
**835.333** bytes com **1.059** bytes `CR`. Do lado do git,
`git show 9248e251:.../bundle/prova-contexto.md` traz `bundle_id: bundle:52831421-...` e
`contexto_sha256: dcc680e223eba8db...`, e o manifesto correspondente traz
`assembled_at 2026-08-29T22:37:38.608Z` — **`dcc680e2` e o campo canonico do bundle ausente, nao
um digest fabricado, e a secao 16.2 esta certa contra a leitura da devolucao.** Confirmei tambem
`tarefas.js:190` (`proof.contexto_sha256 !== sha256(fs.readFileSync(contextPath))`, isto e, bytes
de disco) e `montar-contexto.js:946` (`contexto_sha256: sha256(contextMd)`). E confirmei a
irreconstrutibilidade publicada: o blob de `9248e251` da `0fdb648452f8657c...` (747.838 B, **zero**
`CR`) e a conversao em bloco LF -> CRLF dele da `c6c87895129bb3f0...` — **nenhum dos dois e
`dcc680e2`**.

**Gate de tautologia (papel, secao 3): nao se aplica, e digo por que.** Nao ha formula fechada
pretendendo descrever quantidade aritmetica — e contagem deterministica sobre corpus congelado,
sem parametro ajustado e sem alvo a reproduzir.

**Rigor `R2`: correto, e a secao 16.5 recusa explicitamente subi-lo.** Nao tenho reparo aqui.

**A lacuna.** Ela nao esta em `Q1`–`Q3` e nao esta nos digests que a secao 16 publica, que sao
todos exatos. Esta na **unica afirmacao nova que a secao 16 faz sobre o mundo e nao apenas sobre
identificadores**: a de que a troca de bundle foi um acrescimo puro que nao retirou base de
nenhuma conclusao. Essa afirmacao repousa num `diff` que so enxerga **nomes de arquivo**, e ela e
falsa como escrita.

## Achados

### Achado 1 — `maior`. A secao 16 mede a substituicao do bundle por um `diff` de NOMES, conclui "acrescimo puro", e 12 das 42 fontes congeladas trocaram de CONTEUDO — numero que o executor da remontagem ja publicara no evento `000019`

**O que a entrega afirma.** Secao 16.1: *"A contagem 42 -> 44 e um acrescimo puro, **medido e nao
inferido**"*, apoiada em *"`diff` entre `git ls-tree -r --name-only 9248e251` e o mesmo em
`8ac45431`: **2 adicionados, 0 removidos**"*, e fechando com *"Nenhuma das 42 fontes contra as
quais esta entrega mediu saiu do bundle"*. A secao 16.5 tira a conclusao: *"o que esta medido e
que ele **contem** as 42 fontes originais mais 2 documentos da autorizacao, e por isso **a
substituicao nao retirou base de nenhuma conclusao**"*.

**A evidencia do problema.** `--name-only` compara caminhos. Compara-los por **blob** sobre os
mesmos dois commits, restrito aos 42 caminhos comuns, da outra coisa:

| fonte congelada (mesmo caminho, blob diferente) | linhas removidas | linhas acrescentadas |
|---|--:|--:|
| `research/tarefas/T-120/outbox/resultado.md` (`RES-T-120`) | **-40** | **+668** |
| `research/governanca/papeis/agente-cientifico.md` | -4 | +152 |
| `research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js` | -1 | +43 |
| `research/migracao/MAPEAMENTO-LEGADO.md` | -1 | +22 |
| `research/revisoes/RC-T-114-...` | -0 | +21 |
| `research/schemas/evento.schema.md` | -2 | +16 |
| `research/taxonomia/estados.md` | -2 | +16 |
| `research/tarefas/T-116/outbox/resultado.md` (`RES-T-116`) | -0 | +11 |
| `research/governanca/protocolos/ciclo-tarefa.md` | -1 | +6 |
| `research/governanca/PAPEIS.md` | -2 | +5 |
| `research/revisoes/RC-T-072-...` | -2 | +2 |
| `research/revisoes/RC-T-106-...` | -2 | +2 |

**12 arquivos, `-57` / `+964` linhas.** Comando, regeneravel: `git ls-tree -r` (sem `--name-only`)
nos dois commits sobre `research/tarefas/T-123/bundle/arquivos`, `join` pelos 42 caminhos comuns,
comparacao do campo de blob, e `diff` LF-normalizado por par sobrevivente.

**O numero 12 nao e meu, e essa e a parte que fecha o achado.** O evento `000019` — a reentrega de
`agente-1`, quem **fez** a remontagem — declara por escrito: *"examinando **12 derivas de fonte**
uma a uma antes de refrescar hash, das quais **duas materiais**: `RES-T-120` secao 4.1 trocou de
afirmacao ... e os dois pareceres bloqueantes `RC-T-106` e `RC-T-072` fecharam"*. **O executor da
remontagem contou 12 e escreveu 12 no ledger.** A errata que existe para registrar a substituicao
publica `2 adicionados, 0 removidos` e chama o conjunto de acrescimo puro.

**Por que isso nao e implicancia, e o dano tem duas pernas.**

1. **A conclusao da 16.5 e falsa contra achado ja aberto contra esta mesma entrega.** `RES-T-120`
   e a fonte da secao 4.1 de `RES-T-123`, e `RC-T-123-r2` Achado 2 (`maior`, `aberta`) mede que a
   copia congelada **hoje** diz *"o empate nao se desfaz: ele encolhe de tres membros para dois"*,
   contra a frase de 08-29 que a secao 4.1 acusa. A substituicao **retirou** a base de uma
   afirmacao da entrega — a acusacao da 4.1 — e a 16.5 afirma o contrario sem medi-lo. `RES-T-120`
   dobrou de tamanho (547 -> 1.175 linhas) dentro do bundle;
2. **a promessa da errata e exatamente esta, e e por isso que a medicao errada importa.** A propria
   secao 16 abre dizendo que *"muda o registro de contra qual contexto esta entrega mediu"*. Um
   registro de contexto que declara imutavel o que mudou em 12 arquivos e pior que ausencia de
   registro: quem auditar a pergunta 10 a partir dele para de procurar.

**Escopo do dano, dito por inteiro: nao alcanca `Q1`, `Q2` nem `Q3`, e eu medi por que.** Nenhuma
das 12 derivas toca a entrada da medicao: a cadeia congelada `af09e376...` **nao** esta entre elas,
`outbox/tabelas/` esta intocado, e a reexecucao acima reproduz `medicao.txt` byte a byte. O ground
truth de `POS_A` vem de `RES-T-116` secao 3.1 e a deriva de `RES-T-116` e uma **secao 14 nova** que
corrige a secao **7.4** (segundo colocado), nao a 3.1 — os `14/14` continuam batendo por nome na
minha corrida. **Invalida em parte, nao no todo** — cai a afirmacao de acrescimo puro e a conclusao
de que nada foi retirado; ficam de pe os numeros. Por isso `maior`, nao `bloqueante`.

**MENOR conserto, e ele e de texto — nao exijo experimento novo.** A tabela acima esta medida e
livre para a entrega citar. Basta a secao 16.1 trocar *"acrescimo puro"* por o que o `diff` de nomes
de fato estabelece (**nenhuma fonte saiu**), acrescentar que **12 das 42 permanentes trocaram de
conteudo**, nomear as duas que a propria remontagem classificou como materiais no evento `000019`,
e a 16.5 recuar *"nao retirou base de nenhuma conclusao"* para o que sobra depois disso. **Nao
escrevo a frase substituta: propor a tese e deixar de ser critico** (papel, secao 10).

---

### Achado 2 — `menor`. A secao 2 publica `9af0e70f` como o `sha256` do instrumento herdado "congelado no bundle", e o bundle desta pasta congela `9d54ea67` — o mesmo defeito que a errata foi escrita para fechar, um nivel abaixo, invisivel pela mesma cegueira do Achado 1

**O que a entrega afirma.** Secao 2, linha 88: o bloco herdado e *"copia verbatim, em dois trechos,
de `medir-resolucao-horas.js` de T-120 (`sha256` `9af0e70f...`, **congelado no bundle**): linhas 34
a 403 e 413 a 444 daquele arquivo"*.

**A evidencia, medida por mim.** O exemplar congelado em
`bundle/arquivos/research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js` tem `sha256`
**`9d54ea673228ae0a...`** (873 linhas), e o `prova-contexto.md` do bundle em disco declara esse
mesmo `9d54ea67` na linha `T-120.outbox.instrumento`. **`9af0e70f` e o exemplar do bundle de
08-29** — conferido por `git show 9248e251:<caminho> | sha256sum`, que devolve `9af0e70f215419fe...`,
831 linhas. `grep -c 9d54ea67 outbox/resultado.md` devolve **0**.

**As coordenadas de linha tambem envelheceram, e medi o deslocamento exato.** A reentrega de T-120
de 2026-09-01 inseriu 6 linhas de comentario apos a linha 27. Logo:

- antigo `34–403` (`sha256` do trecho `5cdb633869a0bc3b...`) = novo **`40–409`** (`5cdb633869a0bc3b...`);
- antigo `413–444` (`261cc6f92f80d372...`) = novo **`419–450`** (`261cc6f92f80d372...`).

Contra o exemplar que esta nesta pasta, as linhas `34` e `403` citadas caem em
`// PISO_C1, SEEDS, GRADE_W, as grades ... NAO mudam.` e numa linha de `out.push` — texto que nao e
o inicio nem o fim do bloco herdado.

**Escopo do dano: nenhum numero se move, e a alegacao de fundo SOBREVIVE.** Os dois trechos sao
**identicos digito a digito** nos dois exemplares, so deslocados; a copia verbatim que a secao 2
afirma e verdadeira. O que esta errado e a **coordenada** — um digest e um par de intervalos que
nao existem nesta pasta. Isso e menos grave que o Achado 1 e eu o gradue por consistencia com
`RC-T-123-r2` Achado 3, onde classifiquei o descasamento de digest do proprio bundle como `menor`
pelo mesmo motivo: nenhum numero se move e eu consegui refazer a conferencia assim mesmo.

**Por que registro mesmo assim.** A secao 16 existe para fechar exatamente esta classe — digest
publicado que aponta para artefato ausente — e passou ao lado deste caso porque mediu a
substituicao por nomes. **O Achado 2 e o Achado 1 vistos de dentro:** o metodo cego produziu o
registro incompleto, e o registro incompleto deixou de pe a citacao que ele existia para consertar.

**MENOR conserto:** na secao 16.1, uma linha registrando que o instrumento herdado tem dois
exemplares — `9af0e70f` (831 linhas, o do bundle de 08-29, contra o qual a secao 2 escreveu) e
`9d54ea67` (873 linhas, o desta pasta) —, que os dois trechos herdados sao byte a byte iguais nos
dois, e que as coordenadas contra o exemplar de hoje sao `40–409` e `419–450`. E de texto, e o
molde ja e o da propria secao 16.

## Explicação rival

**Rival para o Achado 1: `--name-only` seria a medida certa porque a pergunta da errata e "alguma
fonte saiu?", e para ESSA pergunta ela responde bem.** **Nao cai, e por isso o conserto e recuar a
frase e nao trocar o metodo.** Mas ela nao salva o texto: a secao 16.1 nao escreveu *"nenhuma fonte
saiu"* — escreveu *"acrescimo puro, medido e nao inferido"*, e a 16.5 concluiu que *"a substituicao
nao retirou base de nenhuma conclusao"*. As duas sao afirmacoes sobre **conteudo**, e o instrumento
citado ao lado delas nao mede conteudo. A rival explica por que `2 adicionados, 0 removidos` deve
continuar escrito; nao explica por que as 12 derivas nao estao.

**Rival para o Achado 1: as 12 derivas seriam ruido documental — cabecalho, `atualizado_em`,
formatacao — sem efeito sobre nada.** **Excluida por medicao.** Duas delas sao materiais e foi o
proprio executor da remontagem quem as classificou assim no evento `000019`: `RES-T-120` (`-40` /
`+668`, incluindo a errata que troca a afirmacao que a secao 4.1 acusa) e o fechamento de
`RC-T-106`/`RC-T-072`. Alem delas, `RES-T-116` ganhou uma secao 14 que **corrige a secao 7.4**, e
`RC-T-114` — citado na secao 2.2 como a terceira implementacao independente — ganhou uma
`Correcao datada de 2026-09-01 (OP-479)` que baixa um numero por um fator `raiz de 3`. Ruido nao
carrega errata assinada.

**Rival para o Achado 2: a secao 2 seria registro historico, verdadeiro na data em que foi
escrito.** **Legitima, e e por isso que o conserto e acrescentar linha e nao reescrever a frase** —
o mesmo tratamento que a secao 16.3 ja deu as linhas 24-25 e 33/37/40. Ela explica por que
`9af0e70f` deve continuar escrito; nao explica por que `9d54ea67` nao aparece uma unica vez.

**Rival para o meu proprio Achado 1: eu teria comparado commits errados.** Excluida: usei os dois
commits que a **propria secao 16.1** nomeia (`9248e251`, pai de `8ac45431`, e `8ac45431`), e
reproduzi primeiro o resultado dela — `2 adicionados, 0 removidos`, os dois sendo `OP-571` e o
evento `000014`. A minha tabela sai do mesmo par de commits, so que pelo campo de blob em vez do
nome. Se eu tivesse trocado de commit, a linha de controle nao bateria. **A rival cai.**

**Rival para `Q1 = 1 de 50`: o criterio de empate e `===` IEEE-754, severissimo, e a contagem `1`
seria artefato do criterio.** Ja excluida em `RC-T-123` e a exclusao continua valendo: `RC-T-120`
achado 2 (no bundle) publica as margens 1o-2o dos mesmos 50 pares — **1** par a `0,000%` e o segundo
mais apertado a `1,320%`, treze ordens de grandeza acima do ruido de ponto flutuante. **A rival
cai.**

## O que não caiu

Ataquei a reentrega pelas dez perguntas e quase tudo o que ela acrescentou ficou de pe. Isto e
resultado declarado como tal, e **nao endosso**.

- **o limite de escopo foi respeitado.** `129` insercoes e `1` delecao, a delecao sendo a linha 12
  do frontmatter. Nenhum numero, tabela, veredito ou conclusao das secoes 0 a 13 mudou, e
  `outbox/tabelas/` e `outbox/codigo/` estao intocados (`8ac0738a`, `49441a2d`, `b949f640`
  conferidos por mim **depois** da reentrega). A devolucao autorizou acrescentar registro, e foi
  registro que foi acrescentado;
- **`RC-T-123-r2` Achado 3 esta consertado na parte que era o defeito nomeado.** Os dois `bundle_id`
  estao publicados lado a lado, com `contexto_sha256`, contagem de arquivos, ator e evento de cada
  montagem; `48d5466a` deixou de estar ausente do documento. Este era o buraco, e ele fechou;
- **a secao 16.2 esta certa e a devolucao estava errada no ponto que ela contesta, e eu confirmo
  contra a devolucao.** `dcc680e2` **e** o `contexto_sha256` canonico do bundle de 08-29, verificado
  por `git show` do `prova-contexto.md` daquele commit; a devolucao comparou contra o `sha256` do
  arquivo `contexto.md` em disco, que e outra quantidade. Declarar divergencia contra quem devolveu,
  medindo em vez de ceder, e o comportamento certo, e o defeito continuou reconhecido em vez de
  virar contestacao;
- **a irreconstrutibilidade de `dcc680e2` confere nas duas rotas publicadas.** `0fdb6484...` (blob
  LF, 747.838 B, zero `CR`) e `c6c87895...` (conversao em bloco LF -> CRLF), nenhum e `dcc680e2`; a
  explicacao das quebras mistas bate com o exemplar de hoje (`1.059` `CR` em `835.333` B). Registro
  a unica reserva e ela nao vira achado: *"nao e reconstruivel a partir do git"* e universal sobre
  metodos e a evidencia cobre dois — mas a causa declarada (normalizacao `text=auto eol=lf` na
  entrada) e a mesma para qualquer rota que passe pelo git, e nao encontrei terceira;
- **as duas linhas de status da secao 16.3 conferem digito a digito.** `RC-T-106` esta
  `estado: resolvida`, `atualizado_em: 2026-09-04T15:39:41-03:00`; `RC-T-072` esta
  `estado: resolvida`, `atualizado_em: 2026-09-03T23:28:38-03:00`; ambos `severidade: bloqueante`,
  ambos fechados **depois** desta entrega. A frase historica nao foi reescrita, e a nota nao promove
  nada — transcreve o campo `estado:`;
- **a secao 16.4 corrigiu o que a errata anterior deixara de pe, e mediu a metade que sobrevive.**
  `outbox/tabelas/` de fato continua intocado;
- **a secao 16.5 declara cinco coisas que nao faz e as cinco sao verdadeiras.** Nao toca secoes 0 a
  13, nao sobe o rigor, nao responde ao Achado 1 de `RC-T-123` nem ao de `RC-T-123-r2`, nao fecha
  `OP-679`, e nao afirma equivalencia dos dois bundles para efeito de medicao. **Um executor que
  declara nao ter respondido ao parecer contra ele e o oposto de um que finge** — e a quinta
  declaracao e a mais notavel, porque e a unica que a secao 16.1 quase contradiz e a 16.5 segurou;
- **`Q1 = 1 de 50`, `Q2 = 1` grupo MISTO e `Q3 = 1 veredito em 28` sobrevivem**, com a reproducao
  acima e com corroboracao independente para `Q1` (`RC-T-120` achado 2, outro ator, outro `main()`);
- **pergunta 10 refeita contra o bundle em disco: nenhuma exclusao bloqueante.** As exclusoes de
  `prova-contexto.md` sao as mesmas de `RC-T-123-r2` — as `medicao.txt` de T-120 e das quatro
  ancestrais, a cadeia viva, os seis ancestrais do instrumento, os papeis que nao executam, e as
  quatro tarefas vivas. A mais cara continua declarada por inteiro, com o que se perde, e continua
  nao derrubando `Q1`/`Q3`, porque `RC-T-120` achado 2 **esta** no bundle e mede a mesma quantidade
  fragil por outro caminho;
- **nao ha promocao de claim, e nao ha palavra que esconda ausencia de prova.** `trivial`, `obvio`,
  `claramente`, `basta ver` nao aparecem na secao 16;
- **os cinco achados menores de `RC-T-123` continuam consertados** — conferi de novo no texto de
  hoje que nenhum reapareceu.

**Os dois achados `maior` que ja estavam abertos continuam abertos, e a entrega diz isso por
escrito.** `RC-T-123` Achado 1 e `RC-T-123-r2` Achado 1 (o `68%` como efeito de COMPRIMENTO da
grade, medido: `G3` inteira `68,000%`, `G3` fatiada nas proprias 22 janelas de 5 `0,834%`) e
`RC-T-123-r2` Achado 2 (a secao 4.1 acusa `RES-T-120` de uma contradicao que o bundle desta pasta
ja congela corrigida) **nao foram tocados por esta reentrega, que nao tinha autorizacao para
toca-los**. Nao os reclassifico e nao os resolvo. Registro que o meu Achado 1 desta rodada
**reforca** o Achado 2 de `RC-T-123-r2`: a deriva de `RES-T-120` e uma das 12, e e a maior delas.

## Oportunidades

- **`OP-679`** (`defeito`, `papel_alvo: revisor-integrador`, `aberta`) — continua de pe e **ganhou
  corpo nesta rodada**. Ela diz que nenhuma guarda confere que entrega remontada continue coerente
  com o bundle que declara aceitar. A secao 16 mostra que, mesmo quando um agente **e mandado**
  fazer essa conferencia a mao, ela sai incompleta: dois dos tres descasamentos desta pasta (o do
  bundle, corrigido; o do instrumento herdado, Achado 2 acima) tem a mesma forma, e so um foi
  encontrado. **Nao a fecho** — `papel_alvo` e do `revisor-integrador` e o achado dela nao e meu de
  fechar nesta faixa;
- **`OP-680`** (`defeito`, `papel_alvo: diretor`, `aberta`) — sem novidade nesta rodada e nao
  mexida.

**Nenhum dos dois achados desta rodada vira oportunidade separada**, e a razao e a mesma de
`RC-T-123-r2`: os dois sao consertos de texto dentro da secao 16 de `RES-T-123`. O Achado 1 pode
citar a tabela que eu medi; o Achado 2 pede uma linha no molde que a propria secao 16 ja domina.
**Nao exijo experimento novo como condicao de parecer** (papel, secao 10) — as duas medicoes ja
estao feitas e os numeros estao acima, livres para a entrega usar.

**Propostas:** `outbox/propostas.md` traz `decidido_por: agente-2` e `decididas: 3`, e o evento
`000010` registra as tres decididas. **Nao ha proposta pendente nesta rodada e eu nao decido nada de
novo.**

**Fechamento de parecer meu (papel, secao 13):** resolvi `RC-T-123` nesta rodada. Os cinco achados
`menor` dele estao consertados e reconferidos, e o Achado 1 dele foi **absorvido e medido** pelo
Achado 1 de `RC-T-123-r2`, que segue `aberta` e carrega a alavanca. Manter os dois abertos duplicava
a mesma alavanca sobre a mesma tarefa, que e o defeito que `OP-566` mede. `RC-T-123-r2` continua
`aberta` e este parecer nasce `aberta`.
