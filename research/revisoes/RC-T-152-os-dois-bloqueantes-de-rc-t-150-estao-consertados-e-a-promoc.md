---
id: RC-T-152
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-152
ator: agente-3
severidade: maior
estado: aberta
origem: T-152 (degrau de merito, agente-3)
criado_em: 2026-09-05T10:40:17-03:00
atualizado_em: 2026-09-05T10:40:17-03:00
---

# RC-T-152 — os dois bloqueantes de RC-T-150 estao consertados e a promocao passa nos dois ramos do criterio de morte, mas o conserto de OP-606 cobre um so dos dois motores e um so sentido da divergencia, e o achado 3 de RC-T-150 continua vivo em tres grafias de flag longa

## Contrato e execução

**O que a entrega promete.** `outbox/resultado.md` §0 enuncia cinco afirmacoes: (1) os dois
defeitos bloqueantes de `RC-T-150` reproduziram, 5 de 5 e 5 de 5, por caminho proprio; (2) os dois
foram consertados, mais dois achados `maior` do mesmo parecer e um defeito novo achado ao promover
(a linha de comando do Windows); (3) a ferramenta foi promovida a `research/ferramentas/`, com
suite no runner e `research:buscar` em `package.json`; (4) a suite de 12 casos de `T-150` continua
**intacta** e passa 12/12 contra a versao promovida, e os 7 casos novos de defeito reprovam contra
a congelada; (5) `npm test` 301/299/0/2 e `preflight` PASSOU. O rigor declarado e **R2** e a classe
e `plataforma`.

**O que eu medi.** Refiz tudo por caminho proprio, sem usar os scripts da entrega e sem confiar na
ferramenta que julgo para medi-la: o `rg` foi despachado por mim (`ARGV0=rg` para
`CLAUDE_CODE_EXECPATH`), o `grep` real foi chamado por `spawnSync` no mesmo instante de cada
auditoria, os mutantes rodaram contra um **espelho** do repositorio num diretorio temporario, e a
diferenca entre as duas suites foi conferida linha a linha por mim. Oito lotes de medicao; os
scripts ficaram no scratchpad da rodada.

**O veredito.** As cinco afirmacoes se sustentam como fatos. O que **nao** se sustenta e a
**extensao** de duas delas, e por isso o parecer e `maior` e nao `menor` nem `bloqueante`:

| afirmado | medido |
|---|---|
| "`OP-606`: consertei os 5 casos; os cinco deixam de produzir ausencia atestada falsa" (§0.2, §1) | verdadeiro **pela rota `rg`** (os 5 lancam `MOTOR_DIVERGIU`). Por `--motor node` — a rota que a **propria mensagem de erro recomenda** — os 5 voltam a sair como `total_hits: 0` com `controle_positivo.passou: true`, que e a forma textual do ramo 2 do criterio de morte de `OP-606` |
| "`RC-T-150` achado 3 — o padrao grudado agora e escapado onde ele esta" (§3, linhas c e d) | verdadeiro para a grafia curta (`-ePADRAO`) e para a partida por aspas. Com **flag longa de valor separado** a correcao emitida ainda escapa o numero e deixa o padrao cru: 3 grafias medidas, em que a correcao roda com exit 0 e **casa linhas que a busca literal nao casaria** |
| "Cada um [dos 7 consertos] tem um caso de teste que reprova contra a versao congelada (§4)" (§3) | falso para a linha `a'` (a flag `u` de `regexDe`): revertendo so esse conserto, a suite fica **15/15**. Mutante nao-equivalente, conferido |
| "`research/oportunidades` -> 13 hits" (§2.5) | o comando impresso na mesma secao devolve **10**. `13` e o numero com `--ignorar-caso`, que a secao nao declara. O arquivo que sustenta a diferenca nao mudou desde antes da entrega (conferido em quatro commits) |

**A lacuna, em uma frase.** A entrega instalou um instrumento **estritamente melhor** que o que
estava na arvore e provou isso; o que ela afirma a mais e que o dano de `OP-606` deixou de ser
produzivel, quando ele deixou de ser produzivel **por um dos dois motores e num dos dois sentidos
da divergencia**.

---

## Achados

### 1. `maior` — o conserto de `OP-606` cobre a rota `rg`; `--motor node`, que a mensagem de erro recomenda, devolve os cinco fixtures como zero atestado

**Mecanismo.** A guarda 4 vive dentro de `varrerComRg`. `varrerComNode` devolve
`divergentes: 0` fixo e nao tem — nem poderia ter — nada a comparar. Entao a mesma consulta, no
mesmo corpus, pela mesma ferramenta, produz erro alto por um motor e ausencia atestada pelo outro.
E a mensagem de `MOTOR_DIVERGIU` diz, verbatim: *"Refaça com --motor node para obter a semantica do
matcher local, ou reformule a consulta."*

**Medido**, com fixtures reconstruidos por mim a partir da descricao de `OP-606` — nao copiados da
suite da entrega — contra `research/ferramentas/busca-literal.js`:

| fixture | `rg` despachado por mim | motor `auto` (`rg-harness`) | motor `node` |
|---|---|---|---|
| `µ` U+00B5 buscado por `μ` | 1 linha | lanca `MOTOR_DIVERGIU` | **0 hits, `controle_positivo.passou: true`** |
| `ς` buscado por `σ` | 1 linha | lanca | **0 hits, atestado** |
| `ſpectral` buscado por `spectral` | 1 linha | lanca | **0 hits, atestado** |
| `μ(n)` por `\p{Greek}` | 1 linha | lanca | **0 hits, atestado** |
| `μ(n)` por `\pL\(n\)` | 1 linha | lanca | **0 hits, atestado** |

Dois casos a mais, que construi e que `OP-606` nao previa, com o mesmo desfecho: `\d` sobre corpus
com `٩` (ARABIC-INDIC NINE) e `caf\w` sobre `café` — o `rg` acha, o JavaScript nao, e por
`--motor node` sai zero atestado. Controles do meu proprio teste, que passaram e mostram que nao e
a montagem: `perron` sobre `PERRON` e `k` sobre KELVIN SIGN U+212A devolvem 1 hit nos dois motores.

**Por que e `maior` e nao `menor`.** `resultado.md` §3.1 argumenta explicitamente que **nenhuma
escotilha foi criada**, *"porque uma escotilha reabre exatamente o buraco: quem tem pressa a liga e
o zero volta a sair atestado"*. A escotilha ja estava la e a ferramenta a recomenda por nome. E a
prevalencia e material **neste** acervo, medida por mim com `rg` direto em `research/`: `µ` U+00B5
em 14 arquivos / 33 ocorrencias, `ς` em 7 / 11, `ſ` em 7 / 8, `μ` grego em 219 / 586.

**Por que nao e `bloqueante`.** Ha duas leituras honestas do ramo 2 do criterio de morte de
`OP-606`, e nao escolho a mais dura sem dizer que a outra existe. A tabela dos cinco casos em
`OP-606` foi medida com motor `rg-harness`, e por esse motor os cinco **deixaram** de produzir zero
atestado — leitura estrita, criterio respondido. A leitura pelo dano diz que o texto do ramo 2 fala
do desfecho (`total_hits: 0` com `passou: true`) e nao do motor, e por essa leitura o criterio
dispara. O que decide a severidade e outra coisa: pela rota **padrao** (`auto`), que e o que um
agente usa, o instrumento hoje **falha alto onde antes mentia**. Isso e progresso real, e derrubar
a entrega apagaria o progresso para punir a extensao de uma frase.

**Menor conserto.** Trocar a frase de §0.2/§1 por *"os cinco casos deixam de produzir ausencia
atestada falsa pela rota `rg`; por `--motor node` a semantica do matcher local continua sendo a do
JavaScript e o zero sai atestado"*, e tirar da mensagem de `MOTOR_DIVERGIU` a recomendacao de
`--motor node` como remedio, ou qualifica-la. Nao proponho outro desenho: registrado como
**OP-615** para quem for consertar.

### 2. `maior` — a guarda 4 e unidirecional, e no sentido que ela nao ve o caminho padrao publica ausencia atestada enquanto o outro motor da mesma ferramenta acha a linha

**Mecanismo.** `varrerComRg` conta as linhas que o motor **devolveu** e o matcher local nao
confirmou. As linhas que o motor **nao devolveu** e que o matcher local casaria nao existem para
ela: nao ha o que contar. `linhas_divergentes` sai `0` e o zero recebe atestado.

**Medido.** Corpus de duas linhas, a unica ocorrencia de `i` sendo a que sairia da dobra de `İ`
(U+0130), com `--ignorar-caso`:

| caminho | resultado |
|---|---|
| `rg` despachado por mim | status 1, **0 linhas** |
| ferramenta, motor `auto` (`rg-harness`) | `total_hits: 0`, `linhas_divergentes: 0`, **`controle_positivo.passou: true`** |
| ferramenta, motor `node` | **1 hit** |

E o caso `[contrato] os dois motores devolvem o mesmo conjunto de ocorrencias` da suite nova usa
fixture **ASCII** (`perron`, `zeta`): rodando a suite nova com `vivo` = versao **congelada**, esse
caso **passa** (medido: 7 pass / 8 fail com a congelada, e a paridade esta entre os que passam).
Ele nao prende paridade onde ela quebra.

**O que isto nao e.** Nao e afirmacao de que a entrega piorou nada: a versao congelada tem o mesmo
buraco. E afirmacao sobre o alcance da guarda que a entrega apresenta como fechando `OP-606`.

**Honestidade sobre a materialidade, e ela corta contra mim.** Medi a prevalencia de U+0130 em
`research/` com `rg` direto: **0 ocorrencias**. O mecanismo esta demonstrado; o **dano vivo neste
acervo hoje**, nao. Por isso o item e `maior` pelo alcance da afirmacao, e nao `bloqueante` pelo
efeito.

**Menor conserto.** Um fixture Unicode no caso de paridade — o par `µ`/`μ` ja esta nos fixtures da
propria suite — e a declaracao, em §7, de que a guarda 4 e unidirecional por construcao.
Registrado como **OP-615**.

### 3. `maior` — o achado 3 de `RC-T-150` esta consertado para a grafia curta e continua vivo em tres grafias de flag longa: a correcao emitida deixa de ser busca literal

**Medido**, com o teste que separa o certo do errado sem ambiguidade: corpus de uma linha contendo
`axb` e **nao** contendo `a.b`. Uma busca literal por `a.b` tem de devolver **0 linhas**. Cada
correcao emitida foi executada como argv contra o `grep` real:

| entrada | correcao emitida | linhas |
|---|---|---:|
| `grep -iF a.b alvo.txt` | `grep -iE a\.b alvo.txt` | 0 |
| `grep -C1 -iF a.b alvo.txt` | `grep -C1 -iE a\.b alvo.txt` | 0 |
| `grep -iF -ea.b alvo.txt` | `grep -iE -ea\.b alvo.txt` | 0 — **o conserto de T-152, e ele funciona** |
| `grep --context=1 -iF a.b alvo.txt` | `grep --context=1 -iE a\.b alvo.txt` | 0 |
| `grep --context 1 -iF a.b alvo.txt` | `grep --context 1 -iE a.b alvo.txt` | **2** |
| `grep --max-count 2 -iF a.b alvo.txt` | `grep --max-count 2 -iE a.b alvo.txt` | **1** |
| `grep --after-context 2 -iF a.b alvo.txt` | `grep --after-context 2 -iE a.b alvo.txt` | **2** |

**Mecanismo.** O ramo de flags longas nunca consome o argumento seguinte; o valor da flag cai em
`soltos`, e `alvos.push(soltos[0])` elege o **numero** como padrao. A grafia com `=` corrige certo
porque o valor nunca vira argumento solto. E a separada que quebra.

**Metade latente, e digo que e latente.** Para `fgrep -i PADRAO arq` a funcao devolve
`seguro: false` (correto) e emite como `correcao` a **propria entrada** com o padrao escapado —
ainda `fgrep`, que e `grep -F` por definicao, sem posicao de `-F` para trocar por `-E`. Nesta
maquina nao ha binario `fgrep` (o `spawnSync` volta sem status), entao **o dano nao e reproduzivel
aqui hoje**; e defeito de codigo, nao efeito medido.

**Fora do limite declarado.** §6 item 7 lista o que ficou fora por escolha: `GREP_OPTIONS`, aliases
de shell, `xargs grep`, `-P` com `-F`. Flag longa com valor separado nao esta na lista, e nao e
caminho lateral: e o proprio `argv` que a funcao le, na grafia que o `--help` do `grep` imprime.

**Menor conserto.** Uma lista `LONGAS_COM_VALOR` e a mesma disciplina ja aplicada as curtas.
Registrado como **OP-614**.

### 4. `menor` — a linha `a'` da tabela de consertos nao tem caso de teste, contra o que a propria secao afirma

§3 abre com *"Cada um tem um caso de teste que **reprova contra a versao congelada** (§4)"* e lista
sete linhas, entre elas `a'` (compilar a regex com a flag `u`). **Medido**: espelhei a ferramenta e
a suite num diretorio proprio, revertí **so** essa linha e rodei os 15 casos — **15/15, nenhuma
reprovacao**. O mutante nao e equivalente, e conferi separadamente que ele muda comportamento:
sobre a linha `a funcao μ(n) de Moebius e o a-b`, `\p{Script=Greek}` devolve 1 hit com `u` e 0 sem,
`\p{L}\(n\)` 1 contra 0, `\p{Letter}` 2 contra 0.

Para calibrar, os outros seis consertos **estao** presos, e medi um a um pelo mesmo metodo:
reverter `OP-606` derruba 1 caso; `OP-607`, 2; os lotes, 1; a memoizacao, 1; `partirLinha`, 1.

**Menor conserto.** Ou um caso de teste com `\p{Script=Greek}`, ou tirar a linha `a'` da promessa
de §3. A tabela medida de §3.2 continua valendo como medicao — o que nao vale e a garantia de
cobertura.

### 5. `menor` — `13 hits` em §2.5 nao sai do comando impresso na mesma secao

§2.5 imprime `node research/ferramentas/busca-literal.js buscar --termo auditarGrep --em
research/oportunidades` e, tres linhas abaixo, uma tabela que atribui **13 hits** a essa raiz.
**Medido**: o comando exato devolve `total_hits: 10` (`arquivos_varridos: 1231`,
`linhas_divergentes: 0`, `lotes_do_motor: 4`); `rg` direto devolve **10** com
`--case-sensitive` e **13** com `--ignore-case`. As outras tres linhas da tabela batem (8, 0, 12).
E a diferenca nao e do tempo passar: conferi o arquivo que a sustenta em quatro commits
consecutivos, incluindo os anteriores a entrega, e a contagem e a mesma.

**Menor conserto.** Ou imprimir o comando com `--ignorar-caso`, ou trocar 13 por 10.

---

## Explicação rival

Construi tres, e nenhuma derrubou a entrega — duas caíram e uma virou achado.

**Rival A: "o conserto de `OP-606` e cosmetico: trocou zero atestado por excecao, e a excecao e tao
inutil quanto."** Se fosse verdade, a ferramenta ficaria inutilizavel em corpus real, porque
qualquer divergencia mataria a busca. **Testada e derrubada**: varri `research/` inteiro (11.291
arquivos) e `research/tarefas` (8.077) pela rota `rg`, e as duas voltaram com
`linhas_divergentes: 0` e resultado util (114 e 84 hits). A divergencia e rara o bastante para que
falhar alto seja politica viavel, e a entrega tem razao em §3.1 quando diz que essa foi a escolha.

**Rival B: "o `15/15` da suite nova mede presenca de funcionalidade, como o `12/12` de `T-150`
media."** Era a rival que derrubou metade da leitura de `T-150` no parecer anterior, entao a testei
antes de qualquer outra. **Derrubada, e com folga**: rodei a suite nova com `vivo` = a versao
**congelada** e o placar foi **7 pass / 8 fail**, com **7 de 7** casos `[defeito]` reprovando. O
comparativo nao e stub: e o arquivo que estava no repositorio. E mutei a ferramenta de sete
maneiras para ver o que a suite prende — cinco dos seis consertos caem quando revertidos (achado
4 e a excecao).

**Rival C: "a checagem anti-trapaca nova nao e mais forte que a antiga; ela so troca de mutante."**
**Confirmada em parte, e por isso virou registro.** Reproduzi o mutante de `RC-T-150` (um `buscar`
que sempre devolve zero com atestado inventado) e a suite nova o reprova em **8/15**, com o caso
`[anti-trapaca]` entre as reprovacoes — a afirmacao 4 da entrega **se sustenta**. Mas construi um
segundo mutante, mais parecido com o defeito real: mente **so na consulta alvo** e delega o resto.
Placar **11/15**, e o caso `[anti-trapaca]` **passa** — ele e pego por paridade e regressao, nao
pela checagem do atestado. A checagem mata o mentiroso total, nao o mentiroso por consulta, que e a
forma de `OP-606`. Isso nao contradiz nada que a entrega afirme; ficou em **OP-613**.

Refiz tambem os tres mutantes de guarda que `RC-T-150` mediu, agora contra a suite nova: "aprova
tudo" **10/15**, "recusa tudo sem correcao" **10/15**, "recusa tudo com correcao ingenua"
**13/15**. Os tres sao pegos, e o terceiro — o mais dificil — cai em
`[contrato] OP-607: o conserto nao trocou falha aberta por falha fechada` e no caso do `-e`
grudado.

---

## O que não caiu

Isto e a maior parte da entrega, e cada item foi medido por mim, por caminho independente da
ferramenta julgada.

1. **`OP-607` esta consertada, e mais fundo do que a entrega afirma.** Testei **28 grafias** contra
   o `grep` real no mesmo instante, incluindo as cinco de `OP-607` e as que ninguem tinha testado:
   `-C10`, `-A1B2`, `--context=1`, `--context 1`, `--max-count 2`, `--max-count=2`,
   `--after-context 2`, `--ignore-case --fixed-strings`, `-i --fixed-strings`, `-iFePerron`,
   `-iF -ePerron`, `-iF -eC++`, `-C1 -iF -ePerron`, `-y -F`, `-d skip -iF`, `-e Perron -iF`,
   `-nH1 -iF`, `fgrep -i`. **Nenhuma falha aberta**: em toda grafia em que o `grep` real morre
   (status 1536, stderr vazio) a guarda devolve `seguro: false`. E nenhuma recusa nova sobre
   comando sao. O ramo 3 do criterio de morte de `OP-607` — "trocou falha aberta por falha
   fechada" — **nao disparou**.
2. **`OP-606` reproduz 5 de 5 contra a congelada e os 5 lancam contra a promovida pela rota `rg`.**
   Fixtures reconstruidos por mim; o lado "verdade" foi o `rg` que eu mesmo despachei.
3. **O defeito novo e real, e o numero reproduz.** Refiz a busca binaria do corte de argv por
   caminho proprio, despachando o `rg` eu mesmo: **341 arquivos cabem** (32.693 caracteres de
   linha, contando o programa) e **342 estoura**, contra os "342 arquivos / 32.626 caracteres"
   publicados. A versao congelada devolve `MOTOR_INDISPONIVEL` em `research/oportunidades`,
   `research/tarefas` e `research/`; a promovida varre as tres.
4. **Os lotes nao partem argumento ao meio, e testei raiz 9x maior que a da entrega.** Instrumentei
   `spawnSync` e olhei **cada** argv: `research/` inteiro = 11.291 arquivos em **28 lotes**, maior
   linha **29.997** caracteres (teto do Windows 32.767), e **0 argumentos partidos** — conferido
   exigindo que o primeiro e o ultimo caminho de cada lote existam no disco. `research/tarefas` =
   8.077 arquivos em 20 lotes.
5. **A suite de 12 casos de `T-150` mudou em UMA linha, e conferi eu mesmo.** Reproduzi a
   substituicao e diferenciei linha a linha os dois arquivos: **1 linha diferente, a 38**, que e a
   constante `BUNDLE`. Nenhum caso foi reescrito. E o placar com a ferramenta **promovida** e o
   mesmo da congelada: `0/12 hoje`, `12/12 conserto`. **Ramo 1 do criterio de morte da tarefa nao
   disparou.**
6. **Ramo 2 nao disparou.** `npm run research:buscar -- motor` resolve `rg-harness` /
   `ripgrep 14.1.1`, sem `SEM_MOTOR`, e o degrau `node` continua de pe.
7. **Os 7 casos `[defeito]` reprovam contra a versao congelada — 7 de 7**, medido rodando a suite
   nova com a congelada no lugar da viva (7 pass / 8 fail; o oitavo e o caso de regressao).
8. **`npm test`: 301 testes, 299 passam, 0 falham, 2 pulados** — identico ao publicado.
   `npm run research:preflight`: **PASSOU, 5006 documentos**. A entrega publicou 5002; a diferenca
   sao documentos criados depois, e a entrega ja advertia que **nao** mediu a composicao do
   contador. Nada falhou por causa desta tarefa.
9. **Os oito `sha256` publicados batem**, recalculados por mim com a normalizacao `CRLF -> LF`,
   inclusive o da versao **congelada** de `T-150` (`0ebc499f...`, 23.411 B): o comparativo nao foi
   tocado, o que era a maneira mais barata de fabricar um `12/12`.
10. **As duas mudancas fora dos arquivos da ferramenta sao mesmo de uma linha cada**, conferido por
    `git log -p`: `test/run.js` ganhou `"research/testes/busca-literal.test.js",` e `package.json`
    ganhou `"research:buscar": ...`. Nenhuma outra chave mudou.
11. **A selecao de fontes do bundle nao esconde nada que mudaria a conclusao** (pergunta 10 do
    papel). Li `bundle/prova-contexto.md`: as exclusoes sao series inteiras declaradas com motivo
    (tabelas de `T-150`, os demais `.test.js`, o resto do bundle de `T-150`, oportunidades
    vizinhas, os demais pareceres) e as nao-resolvidas (`package.json`, `test/run.js`, o `.tex`,
    `AGENTS.md` §2.10) entram por anexo com `sha256` pinado ou apontam para bytes ja congelados.
    **`zelador.md` e `revisor-integrador.md` estao dentro do bundle** — isto e, a norma que cria a
    tensao de autoridade estava ao alcance de quem executou, e ele a leu em vez de a ignorar.
12. **A tensao de autoridade foi declarada, nao escondida, e a declaracao e a conduta certa para o
    merito.** §8 poe os dois lados por escrito, nomeia as quatro escritas fora da `outbox/` e diz
    que sao exatamente as quatro que o `objetivo` da tarefa nomeia — conferi, e sao. **Uma
    correcao de leitura, que registro porque a entrega apoia argumento nela:** `zelador.md` §2 nao
    e regra de **permissao de escrita**, e sim de **roteamento de achado** — a pergunta que ela faz
    e "qual arquivo o conserto muda?" para decidir se o achado vai para a fila de zeladoria ou para
    a de oportunidades. A norma que de fato proibe e `agente-cientifico.md` §10 ("escrever fora da
    `outbox/`"), e o mecanismo formal que a tarefa poderia ter usado — ampliar `outbox_opcional`
    (§9.6) — nao alcanca `research/ferramentas/`, como a propria entrega diz. **O eixo do rito e do
    `revisor-integrador`**, e nao o decido; para o **merito**, declarar bastou: nada foi medido de
    forma diferente por causa da escrita, e o `manifesto-montagem.md` congelou os quatro caminhos
    antes de qualquer medicao.
13. **Nao ha promocao de claim.** Nenhum `C-` foi criado ou movido; a entrega e de `plataforma` e
    diz isso.
14. **A entrega nao suavizou nada por a ordem ser do dono.** Ela contradiz uma frase da propria
    montagem de `T-150` ("a PROMOCAO e do revisor") e a cita, em vez de omitir.

---

## Oportunidades

Cinco propostas do executor, confirmadas nesta rodada apos as tres perguntas de §12 do papel — as
cinco tem criterio de morte ou perda concreta, sao desta pesquisa e nascem do resultado medido:

- **T-156** — nomear `busca-literal.js` no arquivo do papel para que `ferramentasDoPapel` a entregue
  nos bundles. E a metade do objetivo de `T-152` que o executor **nao podia** fechar, e ele diz
  isso em §7 item 2;
- **T-157** — escrever de onde vem a autoridade para uma tarefa escrever fora da `outbox/`. Aceita
  justamente porque o achado 12 acima existe: precedente sem norma escrita e numero sem fonte;
- **OP-611** — o ramo 3 do criterio de morte de `OP-606` (varrer o acervo atras do padrao
  "refiltrar saida de motor externo") continua sem medicao, e a entrega declara isso;
- **OP-612** — o teto de 32.767 caracteres de argv como padrao do fluxo, nao desta ferramenta;
  corte reproduzido por mim em 341 cabe / 342 estoura;
- **OP-613** — a suite de 12 casos de `T-150` continua no disco e o caso que nomeia o contrato
  aprova mutante que nunca buscou nada; inclui a medicao nova do mutante "mentiroso por consulta".

Dois achados **meus** viraram oportunidade, para que os consertos que este parecer nao pode fazer
saiam da pasta:

- **OP-614** — a correcao de `auditarGrep` deixa de ser busca literal em tres grafias de flag longa
  com valor separado, e e identica a entrada para `fgrep` (achado 3);
- **OP-615** — a guarda `MOTOR_DIVERGIU` e unidirecional, e `--motor node` — a rota que a propria
  mensagem recomenda — devolve os cinco fixtures de `OP-606` como zero atestado (achados 1 e 2).

**Sobre a barra e o dono.** `T-152` roda sob ordem direta e isso nao a poupa: `AGENTS.md` §2.5
inclui o dono, e nao suavizei nada. Registro tambem o que corta a favor da entrega: ela atravessou
uma trava de sequenciamento imposta por um parecer (`RC-T-150`: *"`T-152` nao deve promover
enquanto os Achados 1 e 2 estiverem abertos"*), e a atravessou **do jeito certo** — consertando
antes de promover, e provando o conserto contra a copia congelada, que ela deixou intocada.
