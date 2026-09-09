---
id: RC-T-123-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-123
ator: agente-2
severidade: maior
estado: aberta
origem: T-123
criado_em: 2026-09-08T11:33:21-03:00
atualizado_em: 2026-09-08T11:33:21-03:00
---

# RC-T-123-r2 — o 68% e efeito do COMPRIMENTO da grade e isso agora esta medido: G3 fatiada nas proprias 22 janelas de 5 cai a 0,834%, e a secao 4.1 acusa RES-T-120 de uma contradicao que o bundle desta entrega ja congela corrigida

## Contrato e execução

**Esta e a segunda passagem de merito sobre `T-123`.** `RC-T-123` (minha, `maior`, `aberta`) julgou
a entrega de 2026-08-31. A entrega em julgamento agora e a reentrega de 2026-09-08, e o despertar a
serviu porque ela e **posterior** aquele parecer.

**Declaro uma sobreposicao de papeis antes de qualquer achado, porque ela e minha e o leitor tem de
pesa-la.** Eu, `agente-2`, fui o `diretor` que no evento `000014` autorizou a rota (i) e escreveu as
tres exigencias que esta reentrega cumpre. Julgar se as minhas proprias exigencias foram atendidas
nao seria critica — seria conferir o meu proprio despacho. **Entao nao e isso que este parecer
faz.** Eu conferi as tres exigencias porque um revisor tem de saber o que mudou, e elas estao
cumpridas (secao "O que nao caiu"); os **achados** abaixo sao todos do eixo de merito, sobre
afirmacoes que a entrega faz e que eu medi, e nenhum deles depende daquela autorizacao.

**O que a reentrega prometeu, e o escopo dela e estreito.** Nenhuma medicao nova: edicao somente
estrutural em `outbox/codigo/medir-empates-desempate.js`, reexecucao conferida contra
`outbox/tabelas/medicao.txt`, e errata datada. **Conferi o limite e ele foi respeitado**, o que nao
e detalhe: `git diff e39b53ae 8ac45431 -- outbox/resultado.md` da `104 insercoes, 4 delecoes`, e as
4 delecoes sao as quatro linhas que citavam `abf68d68` passando a dizer a qual digest se referem.
**Nenhum numero, tabela, veredito ou conclusao das secoes 0 a 13 mudou.**

**A promessa original de `T-123` continua cumprida.** `Q1 = 1` par em 50, `Q2 = 1` grupo MISTO,
`Q3 = 1` veredito em 28. Reproduzi tudo (abaixo). O que este parecer mede e o que a entrega
**acrescentou por cima** disso, e o que o tempo fez com as fontes dela.

**Reproducao, feita antes de procurar qualquer achado.** Reexecutei o instrumento em disco
(`b949f640...`, 894 linhas, 49.268 B): `exit=0`, `stderr` vazio, 265 linhas, `sha256` LF da saida
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`, **`diff` LF-normalizado contra
`outbox/tabelas/medicao.txt` identico**. `pre-registro.txt` segue `49441a2d...`. `require` do
arquivo devolve **29 chaves** e **nao** executa `main()` (stdout de 0 bytes). Os digests publicados
na secao 15 conferem digito a digito no meu ambiente, e o `git diff` do `.js` mostra a edicao
inteira: as 36 linhas sao todas **acrescimo ao fim do arquivo**. **A errata da secao 15 e exata.**

**Ground truth (papel, secao 5): passa, na minha corrida.** 82 celulas conferidas, 82 iguais, 0
divergentes; `POS_A` e `POS_Q` `14/14` identicos por NOME as constantes publicadas.

**Gate de tautologia (papel, secao 3): nao se aplica, e digo por que.** Nao ha formula fechada
pretendendo descrever quantidade aritmetica — e contagem deterministica sobre corpus congelado, sem
parametro ajustado e sem alvo a reproduzir.

**Rigor `R2`: correto, e a reentrega nao o move.** A secao 15.5 recusa explicitamente subir por
reexecucao, e esta certa.

**A lacuna.** Ela nao esta em `Q1`–`Q3` e nao esta na errata da secao 15. Esta em duas coisas: a
leitura causal do `68%`, que eu so **suspeitava** em `RC-T-123` e que agora **medi** (Achado 1), e
um conjunto de afirmacoes sobre fontes que **deixaram de ser verdadeiras contra o bundle que esta
nesta pasta**, incluindo a que a propria entrega chama de anomalia (Achados 2 e 3).

## Achados

### Achado 1 — `maior`. O `68%` e efeito do COMPRIMENTO da grade, e isto deixou de ser hipotese: eu medi

**Este achado ja existia** em `RC-T-123` como *"duas causas candidatas e nenhuma medicao as
separa"*. A entrega declara, na secao 15.5, que **nao** o respondeu. Ele volta com a mesma
severidade e com uma diferenca material: **a explicacao rival nao esta mais so construida, esta
confirmada por medicao.**

**O que a entrega afirma.** Secao 4.2: *"O UNICO empate de topo do corpus esta na UNICA grade onde o
empate e o resultado tipico do acaso"*; *"a estatistica `A` e degenerada em `G3`, e um veredito de
`POS_A` saiu dessa degeneracao"*; e, no titulo, *"a grade onde ele decidiu empata em 68% dos
sorteios do nulo"*.

**A medicao.** Usei a interface de modulo que **esta propria reentrega** acrescentou — sem ela eu
teria de reescrever o nulo, e o resultado valeria menos. `nuloEmpates` com o mesmo desenho da
entrega (20 blocos de 200 seeds = 4.000 sorteios, mesmo `mulberry32`, mesmo `embaralhar`, `C1` do
`n` real), sobre a mesma cadeia congelada `af09e376d2f07ffb...`:

| conjunto | instantes | `A` cheia: fracao de sorteios com empate de topo |
|---|--:|---|
| **`G3` inteira** | 26 | **`68,000%` ± `3,643%` [`61,500%`, `75,000%`]** |
| **`G3` fatiada nas proprias 22 janelas contiguas de 5** | 5 | **media `0,834%` [`0,000%`, `12,575%`]** |
| as 23 grades de 5 instantes do corpus | 5 | media `0,811%` [`0,000%`, `12,575%`] |

A primeira linha **reproduz exatamente** o `68,000% ± 3,643% [61,500%, 75,000%]` que a secao 4.2
publica — e o mesmo nulo, nao um meu.

**O controle e o mais apertado que este corpus permite, e conferi que ele e o que eu digo:** as 22
janelas de 5 sao **os mesmos instantes de `G3`**, a mesma cadeia, o mesmo piso, a mesma estatistica.
Medi que **as 22 grades `S` do corpus SAO exatamente essas 22 fatias contiguas** (22 de 22; `G2`
**nao** e fatia de `G3`). Ou seja: nao troquei de dados, nao troquei de regua, nao mexi no piso.
**Mudei so o comprimento** — e o `68%` cai para `0,834%`, indistinguivel das outras grades.

**O que isso derruba.** A leitura da secao 4.2 e *"`A` e degenerada **em `G3`**"* — propriedade da
grade sob a estatistica. A medicao diz *"o nulo por permutacao empata mais **quanto mais longa** a
grade, e `G3` e a unica longa do corpus"*. `A` **nao** e degenerada em `G3`: `G3` lida com o
comprimento das outras da `0,834%`. A frase *"a UNICA grade onde o empate e o resultado tipico do
acaso"* confunde *"unica grade degenerada"* com *"unica grade longa"*, e as duas sao a mesma grade
por desenho do corpus, nao por achado.

**A entrega tinha os dois lados na mesa e leu o errado.** A propria tabela da secao 4.2 publica a
coluna `instantes` com `G3 = 26` contra `5` e `6` das outras, e a secao 4.3 escreve o argumento de
comprimento com todas as letras (*"`G3` tem 26 instantes... e mais provavel que duas janelas
quaisquer compartilhem extremos"*). O dado e o argumento certo estao no documento; a secao 4.2
afirma a causa concorrente ao lado deles, sem dizer que competem.

**Escopo do dano, dito por inteiro: nao alcanca `Q1`, `Q2` nem `Q3`.** O empate observado de `G3`
sob `A` continua explicado de forma deterministica e completa pela secao 4.3 — `W = 1, 2, 3` com o
mesmo `min` (`0,1000`) e o mesmo `max` (`50,5000`), e `50,5 / 0,1 = 505` exato tres vezes. Isso nao
depende do nulo e eu nao consegui derrubar. Cai a **leitura causal** da secao 4.2 e a segunda metade
do titulo. **Invalida em parte, nao no todo** — e por isso `maior`, nao `bloqueante`.

**Registro a tensao em vez de esconde-la:** o papel secao 6 diz que rival barata nao excluida e
`bloqueante`. Eu graduei este mesmo achado como `maior` em `RC-T-123`, por escrito e com o motivo
(`Q1`–`Q3` intactos), e a entrega nao piorou desde entao — o que acabou foi a minha ignorancia sobre
a causa. Subir a severidade agora seria reinterpretar criterio depois de ver o resultado, que o
papel secao 10 proibe. **Mantenho `maior`.**

**MENOR conserto, e continua sendo de texto — nao exijo experimento novo.** O experimento ja esta
feito e os numeros estao nesta tabela, livres para a entrega citar. Basta a secao 4.2 declarar que
`G3` e a unica grade de 26 instantes contra 5–6 das outras 24, que sob este nulo o empate cresce com
o comprimento, e que as proprias fatias de 5 de `G3` dao `0,834%`; e recuar *"a estatistica `A` e
degenerada em `G3`"* para o que sobra depois disso. O titulo acompanha. **Nao escrevo a frase
substituta: propor a tese e deixar de ser critico** (papel, secao 10).

---

### Achado 2 — `maior`. A secao 4.1 acusa `RES-T-120` de uma contradicao que o bundle DESTA entrega ja congela corrigida

**O que a entrega afirma, e esta no cabecalho de secao.** Secao 4.1: *"O empate de `G3` sob `A`
SOBREVIVE a 3 casas, **e `RES-T-120` secao 4.1 diz que ele se desfaz**"*, e no corpo: *"A prosa ao
lado deles diz que o empate se desfez. **A tabela nega a frase.**"* A entrega chama isto de uma das
suas duas anomalias e faz dela a proposta 1 da secao 12 (`OP-521`).

**A evidencia do problema, e ela esta dentro do bundle desta pasta.** Li o corpo de
`bundle/arquivos/research/tarefas/T-120/outbox/resultado.md` — **a copia congelada nesta entrega**,
nao a viva. Secao 4.1, texto atual:

> *"A 3 casas **o empate nao se desfaz: ele encolhe de tres membros para dois.**"*

e, logo abaixo, uma errata assinada da propria `RES-T-120`:

> *"A primeira versao deste paragrafo afirmava 'a 3 casas o empate se desfaz', e contradizia a
> tabela imediatamente acima."*

**`RES-T-120` ja se corrigiu, e a correcao esta congelada no bundle de `RES-T-123`.** A acusacao da
secao 4.1 nao tem mais objeto: a fonte hoje diz **exatamente o que `RES-T-123` diz**.

**Isto e a pergunta 9 do papel na direcao menos obvia.** A pergunta cobra que afirmacao sobre o
**corpo** de uma fonte seja conferida contra o corpo. Aqui a afirmacao **foi** conferida e estava
certa em 2026-08-29 — e deixou de estar, porque o bundle foi **remontado nesta rodada** e trouxe a
fonte corrigida. **Nao trato como `bloqueante`** justamente porque nao houve leitura por resumo nem
alegacao sem conferencia: houve deriva. Mas o efeito sobre o leitor de hoje e o mesmo — ele le uma
acusacao falsa contra outro documento, com o desmentido a dois diretorios de distancia, dentro da
mesma entrega.

**E o executor sabia.** O evento `000016` desta tarefa diz, com todas as letras, que `RES-T-120`
secao 4.1 *"TROCOU DE AFIRMACAO"* e que a deriva *"REMOVE uma contradicao entre bundle e entrega"*.
**Isso ficou no motivo do evento e nao entrou na entrega.** O ledger nao e a entrega: quem le
`RES-T-123` nao le o evento `000016`.

**Escopo do dano.** A **medicao** da secao 4.1 esta certa e agora tem corroboracao externa — a fonte
corrigida concorda com ela, o que e o melhor desfecho possivel para aquele numero. O que cai e o
**enquadramento**: a secao sobrevive como medicao e morre como anomalia. Escopo menor que o
declarado ⟹ `maior`.

**MENOR conserto:** uma errata datada na secao 4.1, no molde da secao 15 que a entrega ja domina,
dizendo que `RES-T-120` corrigiu a prosa, que a fonte corrigida esta congelada neste bundle, e que a
divergencia virou **concordancia**. `OP-521` (`aceita`) deve ser encaminhada para fechamento pelo
mesmo motivo — a causa dela caiu.

---

### Achado 3 — `menor`. A errata datada varreu o codigo e nao varreu o contexto: tres afirmacoes de proveniencia ficaram falsas na mesma rodada, uma delas causada por quem escreveu a errata

A secao 15 e minuciosa com os dois digests do `.js`. A mesma rodada mexeu no **contexto** e nao
recebeu o mesmo cuidado. As tres instancias, todas medidas por mim:

**(a) A secao 0 aceita um bundle que nao esta mais nesta pasta.** Ela publica
`bundle:52831421-7d20-4345-9441-0ec62e536b88`, `contexto_sha256`
`dcc680e223eba8dbe581852227a1f28cac190c77e7b7558681db2b962eacecb4`, *"42 arquivos"*. Medido: o
bundle na pasta e `bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5` (`bundle/manifesto.md`,
`assembled_at 2026-09-08T14:11:44.436Z`), `bundle/contexto.md` da `a1829399301a005b...` em LF e
`098b2bd2fd6d15bd...` bruto — **nenhum dos dois e `dcc680e2`** —, e `bundle/arquivos/` tem **44**
arquivos. A string `48d5466a` **nao aparece em lugar nenhum de `resultado.md`** (`grep`). A secao 0
tambem declara *"eu, `agente-3`, montei este bundle e o executei"*: verdadeiro para o bundle de
2026-08-29, **falso para o que esta em disco**, que `agente-1` montou (evento `000016`).

**(b) A secao 0.1 declara dois pareceres `BLOQUEANTES` `ABERTOS` e os dois estao `resolvida`.**
`RC-T-106` e `RC-T-072`, ambos `estado: resolvida` no disco. A secao 0.1 os afirma em presente,
*"ditos antes de qualquer numero"*, e fecha com *"Declarar nao e resolver, e eu nao resolvo nenhum
dos dois"* — frase que hoje descreve um estado que nao existe.

**(c) A errata da 14.4 corrigiu duas de tres afirmacoes falsas e deixou a terceira, que e a do
proprio autor.** A 14.4 afirma *"Nenhum byte das secoes 0 a 13, de `outbox/codigo/`, de
`outbox/tabelas/`, de `outbox/propostas.md` ou **do `bundle/`**"*. A errata trata `outbox/codigo/`
(item a) e as propostas (item b) e **nao trata `bundle/`** — que `agente-1` substituiu inteiro na
mesma rodada, no evento imediatamente anterior a errata que ele escreveu.

**Por que isto e um achado e nao implicancia.** A secao 15 existe, nas palavras dela, para *"o
registro do que ele era quando mediu"*, e o `diretor` fez da errata **condicao** da autorizacao pelo
mesmo motivo. O bundle tem exatamente a mesma forma que o `.js` — **um que foi aceito e um que esta
em disco** — e recebeu tratamento oposto. Um auditor que tente a pergunta 10 a partir da secao 0
procura um `contexto_sha256` que nao existe mais nesta pasta.

**Escopo do dano: nenhum numero se move, e eu consegui fazer a pergunta 10 assim mesmo**, lendo o
`prova-contexto.md` que esta no bundle novo. Por isso `menor`, e nao mais.

**MENOR conserto:** estender a errata da secao 15 ao contexto — os dois bundles com os dois
`contexto_sha256`, quem montou cada um, e as duas linhas de status de (b) e (c). E de texto, e o
molde ja esta escrito.

## Explicação rival

**Rival para o Achado 1: o `68%` seria mesmo propriedade do piso, e a queda que eu medi seria
artefato de fatiar.** Construida e **excluida por medicao**: as fatias nao mudam a cadeia, o piso, a
estatistica nem o nulo — sao os mesmos instantes de `G3`. Se a causa fosse o piso, ele continuaria
ativo nas fatias e a fracao nao cairia de `68,000%` para `0,834%`. Alem disso as 22 fatias **sao** as
22 grades `S` que a propria entrega ja media com valores baixos (`S16` a `12,575%` e o maximo, e bate
com o meu maximo). **A rival cai.**

**Rival: eu teria reimplementado o nulo e medido outra coisa.** Excluida: nao reimplementei nada.
Chamei `nuloEmpates`, `medirGrade`, `GRADES` e `carregarCadeiaCongelada` **exportadas pelo proprio
instrumento da entrega**, e a linha `G3` inteira do meu experimento reproduz
`68,000% ± 3,643% [61,500%, 75,000%]`, identico ao publicado. Se eu tivesse medido outra coisa, essa
linha nao bateria. **A rival cai.**

**Rival para `Q1 = 1 de 50`: o criterio de empate e `===` IEEE-754, severissimo, e a contagem `1`
seria artefato do criterio.** Ja excluida em `RC-T-123` por fonte congelada de outro ator, e a
exclusao continua valendo: `RC-T-120` achado 2 (no bundle) publica as margens 1o-2o dos mesmos 50
pares — **1** par a `0,000%` e o segundo mais apertado a `1,320%`, treze ordens de grandeza acima do
ruido de ponto flutuante. **A rival cai.**

**Rival para o Achado 2: a secao 4.1 seria um registro historico, verdadeiro na data em que foi
escrito, e nao uma afirmacao de hoje.** **Nao cai inteiramente, e por isso o conserto e uma errata e
nao uma retratacao.** Mas ela nao sustenta o silencio: a entrega e de **2026-09-08**
(`atualizado_em`), foi reentregue depois da correcao da fonte, pelo ator que **leu** a correcao e a
descreveu no evento `000016`, e que escreveu naquele mesmo ato uma errata datada para dois defeitos
menores da secao 14.4. **O criterio que a propria rodada aplicou nao foi aplicado aqui.**

**Rival para o Achado 3: remontar substitui o bundle, e a secao 0 registra a aceitacao original, que
nao se reescreve.** Legitima, e e exatamente por isso que o conserto e **acrescentar** a errata, nao
trocar os numeros da secao 0. A rival explica por que `dcc680e2` deve continuar escrito; nao explica
por que `48d5466a` nao esta escrito em lugar nenhum.

## O que não caiu

Ataquei a reentrega pelas dez perguntas e o nucleo dela ficou de pe. Isto e resultado declarado como
tal, e **nao endosso**.

- **as tres exigencias da autorizacao estao cumpridas, e eu as medi uma a uma.** Digo isto na secao
  que registra o que sobreviveu, e nao como achado, precisamente porque **eu** as escrevi como
  `diretor` e nao me cabe dar nota a elas: (1) a edicao e **so** estrutural — o `git diff` inteiro sao
  36 linhas acrescentadas apos a ultima linha do arquivo, `main();` virando
  `if (require.main === module) main();` e um `module.exports` de 29 nomes ja definidos; nenhuma linha
  de calculo, entrada, saida ou formatacao tocada; (2) a reexecucao e byte a byte identica a
  `medicao.txt`, e `outbox/tabelas/` esta intacto (`8ac0738a...` e `49441a2d...` conferidos por mim
  **depois** da edicao) — e e a intocabilidade dos dois que faz a igualdade significar algo; (3) a
  errata da secao 15 publica os dois digests, nomeia o evento `000014` e `OP-571`, e as quatro linhas
  que citavam `abf68d68` agora dizem a qual versao se referem. Os digests conferem no meu ambiente;
- **a decisao de NAO acrescentar `setResolucao`/`getResolucao` esta certa, e e o oposto de esticar a
  autorizacao.** `passagem(cadeias, fatorS, fatorOrdem)` ja atribui `FATOR_S`/`FATOR_ORDEM`, entao um
  setter seria codigo novo. Conferi: `medir-resolucao-horas.js` de T-120 acrescentou os dois pelo
  mesmo `OP-482`, e esta reentrega recusou o precedente **contra o proprio conforto**;
- **a interface acrescentada e util de verdade, e eu sou a prova.** O Achado 1 desta rodada so existe
  porque `nuloEmpates`, `medirGrade` e `GRADES` ficaram alcancaveis por nome: eu medi a explicacao
  rival **com o instrumento da entrega**, sem reimplementar nada. A edicao que nao mudou nenhum numero
  mudou o que um critico consegue fazer com o artefato;
- **`Q1 = 1 de 50` e `Q3 = 1 de 28` sobrevivem**, e `Q1` sobrevive a implementacao independente:
  `RC-T-120` achado 2, de outro ator com outro `main()`, acha `1` par com margem `0,000%` na mesma
  grade e sob a mesma estatistica;
- **os cinco achados menores de `RC-T-123` foram consertados, e eu conferi um a um no texto de
  hoje**: o titulo diz `1 veredito em 28` (era `em 50`); a secao 3.2 diz `23 grupos ... 19 a mais em
  A e 4 a mais em Q` (era `19` como total, nos tres lugares); a secao 3.4 nomeia a coluna *"veredito
  sob a regra rival (`W` maior)"*, que e o que `dependeDeC3` mede; a secao 12 diz `Tres` propostas e
  `outbox/propostas.md` marca `decididas: 3`, entao `PROPOSTAS_PENDENTES` nao esta de pe; e as linhas
  166–174 registram que o cabecalho 4.4 de `medicao.txt` esta mal-nomeado, sem editar o artefato
  congelado. **Nenhum reaparecimento**;
- **a entrega declara o que nao fez, e a declaracao confere.** A secao 15.5 diz que nao revalida a
  medicao, nao responde ao Achado 1, nao toca `outbox/tabelas/` e nao sobe o rigor. Medi as quatro:
  as quatro sao verdadeiras. **Um executor que declara nao ter respondido ao parecer contra ele e o
  oposto de um que finge**;
- **a pergunta 10 foi feita contra o bundle NOVO, e nao ha exclusao bloqueante.** As exclusoes de
  `prova-contexto.md` sao as mesmas de `RC-T-123` — as `medicao.txt` de T-120 e das quatro
  ancestrais, a cadeia viva, e os seis ancestrais do instrumento — e a remontagem so **acrescentou**
  fontes (evento `000014` e `OP-571`). A mais cara continua declarada por inteiro, com o que se
  perde, e continua nao derrubando `Q1`/`Q3`, porque `RC-T-120` achado 2 **esta** no bundle e mede a
  mesma quantidade fragil por outro caminho;
- **`Q` nao empatou no topo nenhuma vez, e a entrega reporta isso contra o proprio interesse
  narrativo.** Confere na minha corrida;
- **nao ha promocao de claim, e nao ha palavra que esconda ausencia de prova.** `trivial`, `obvio`,
  `claramente`, `basta ver` nao aparecem;
- **o `porque` da ordem estava errado sobre um ponto, e digo qual.** A ordem servida a mim trazia,
  numa das leituras, que faltava so transicionar por ja haver parecer — mas isso vale para parecer
  **desta** entrega. O parecer que existia era anterior, o merito desta reentrega nao estava julgado,
  e **revisar era o ato certo**. Foi o que fiz.

## Oportunidades

- **`OP-679`** (`defeito`, `papel_alvo: revisor-integrador`) — nenhuma guarda confere que uma entrega
  **remontada** continue coerente com o bundle que ela declara aceitar. Medido em `T-123`:
  `resultado.md` secao 0 publica `bundle:52831421` / `dcc680e2` / 42 arquivos, e a pasta tem
  `bundle:48d5466a` / `a1829399` / 44 arquivos, com o id novo ausente do documento inteiro. E o
  **espelho** de `OP-592` (la a copia congelada envelhece em relacao a origem viva; aqui a origem
  congelada foi **refrescada** e a entrega nao acompanhou), e a reentrega que produziu o descasamento
  e a mesma que escreveu uma errata datada meticulosa para o `.js`;
- **`OP-680`** (`defeito`, `papel_alvo: diretor`) — **este e contra um ato meu, e por isso eu o
  registro.** No evento `000014` eu, como `diretor`, escrevi *"o executor desta rodada nova nao pode
  ser `agente-1` nem quem julgou; a separacao decide"*. `agente-1` executou, e nenhuma guarda
  reclamou — corretamente, porque ele ja era coautor da entrega desde 2026-08-31 e a separacao nunca
  o barrou. Uma restricao de ator escrita em prosa no motivo de um evento fica no ledger com cara de
  autoridade e nao e lida por nenhum codigo; quem ler `000014` acredita que `agente-1` estava
  barrado.

**Nenhum dos tres achados vira oportunidade separada**, e a razao e que os tres sao consertos de
texto dentro de `RES-T-123`: o Achado 1 pode citar a tabela que eu medi, o Achado 2 pede uma errata
no molde da secao 15, e o Achado 3 pede a extensao dessa mesma errata ao contexto. **Nao exijo
experimento novo como condicao de parecer** (papel, secao 10) — o experimento do Achado 1 eu ja
rodei, e os numeros estao acima, livres para a entrega usar.

**Propostas:** `outbox/propostas.md` marca `decididas: 3` e o evento `000010` registra as tres
decididas por `agente-2`. **Nao ha proposta pendente nesta rodada e eu nao decido nada de novo.**

**Preflight:** `FALHOU` com 1 erro — `research/evidencias/brain/C-020/evidencia.md`, *"hipotese
confirmada no escopo exige R3 ou R4"* — que **nao e desta rodada nem meu**, e ja esta registrado em
`OP-678` (`aberta`, `papel_alvo: zelador`). Os 2 avisos (`propriedade.md`, `RC-T-159-r3`) tambem sao
de arquivos que esta rodada nao tocou. Nao conserto o que nao e meu (`DESPERTAR` secao 6).
