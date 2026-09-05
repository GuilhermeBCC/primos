---
id: T-150-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-2
tarefa_id: T-150
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# T-150 — busca literal confiavel: o defeito reproduz, e ele e maior do que `OP-598` mediu

**Estado de execucao: `passou`. Rigor alcancado: R2** (hipotese falseavel pre-registrada,
medicao reprodutivel com artefato regeneravel, controle negativo presente — a mesma suite
rodada contra a implementacao de hoje). Nao e R3: a populacao de afirmacoes de ausencia
afetadas no acervo **nao** foi medida, e o limite esta declarado em §7.

`passou` significa **apenas** que a execucao satisfez o criterio pre-registrado. Nao promove
claim, nao integra, e nao decide se o conserto entra no fluxo — isso e do `revisor-critico`
e do `revisor-integrador`.

---

## 1. Hipotese, predicao e criterios — pre-registrados no bundle antes de medir

- **Hipotese:** se a busca literal do fluxo passar por um caminho unico que (a) recuse a
  combinacao de flags que aborta, (b) classifique a morte do processo em vez de compara-la a
  zero, e (c) exija controle positivo para devolver zero, entao o negativo falso silencioso de
  `OP-598` deixa de ser produzivel — **porque o dano nao vem do abort, vem de o zero ser
  indistinguivel de ausencia**.
- **Predicao:** a mesma suite de casos reprova contra o caminho de hoje e passa contra o novo.
- **Criterio de sucesso:** apoiada se a suite reprovar em >= 1 caso contra `hoje` e passar em
  todos contra o conserto, e se a busca por `Perron` no `paper_spectralsquarefree.tex` devolver
  >= 1 ocorrencia pelo caminho novo.
- **Criterio de morte (de `OP-598`, tres ramos):** nenhum disparou. Detalhe em §6.

---

## 2. O que foi medido — reproducao

Tudo em `outbox/tabelas/assinaturas-do-abort.txt`, regeneravel por
`node research/tarefas/T-150/outbox/codigo/gerar-assinaturas-do-abort.js`. Ambiente:
GNU grep 3.0 (2017), Git Bash sobre Windows, Node v26.7.0, `win32`. Maquina no momento da
medicao: 12 nucleos, `loadavg` 0,00/0,00/0,00, 12,22 GB livres de 23,71 GB — declarado porque
`§5` do papel manda, ainda que aqui nenhum numero seja de tempo.

**O defeito reproduz, e a causa e o par de flags, nao o arquivo.** Fixture: arquivo de uma
linha, ASCII puro, `hello Perron world`.

| comando | status | leitura |
|---|---:|---|
| `grep -c -i -F Perron t1.txt` | **1536** | aborta |
| `grep -c -icF Perron t1.txt` | **1536** | aborta |
| `grep -c -Fi Perron t1.txt` | **1536** | aborta |
| `grep -c -i -E Perron t1.txt` | 0 | devolve `1` |
| `grep -c -i perron t1.txt` | 0 | devolve `1` |
| `grep -c -F Perron t1.txt` | 0 | devolve `1` |

`-i` sozinho, `-F` sozinho e `-i -E` funcionam. So a conjuncao quebra, e quebra em toda
grafia. Isto **confirma** `OP-598` e **refuta** o diagnostico de
`T-053/bundle/instrucoes.md:274-275`, que atribuiu a causa ao arquivo
(`legacy/brain/REGISTRY.md`) — o fixture acima nao e aquele arquivo, nem se parece com ele.

---

## 3. ACHADO 1 — o abort tem TRES assinaturas, e a que passa por Node nao deixa rastro

Isto **nao** esta em `OP-598`, que documenta o defeito como `exit 134`. Medido:

| quem lanca o processo | status | signal | stderr | como se reconhece |
|---|---:|---|---|---|
| `bash` (shell do agente) | 134 | — | `Aborted` | `128 + 6`, convencao POSIX |
| `spawnSync` do Node | **1536** | `null` | **vazio** | `6 << 8`, convencao MSYS/Cygwin |
| sob pipe (`\| head`, `\| wc -l`) | **0** | — | `Aborted` no shell | **nao se reconhece** |

A linha do meio e a mais perigosa das duas visiveis: `signal` volta `null`, o **stderr fica
vazio**, e `1536` nao parece nada em particular. Como grep usa `exit 1` para "nao casou", uma
ferramenta em Node que traduza "status diferente de 0" em "nenhuma ocorrencia" engole o abort
inteiro — e Node e justamente a rota dos scripts do fluxo.

`OP-598` propoe como portao *"falha se o status nao for 0"*. Isso pega a segunda forma por
acidente, mas nao a **classifica**, e nao diz nada sobre a terceira. Por isso o conserto
classifica o status (`sinalDe`) em vez de compara-lo.

A terceira linha merece leitura separada, porque foi ela que causou o dano: com `| wc -l`, o
agente **nao** recebe saida vazia — recebe **o algarismo `0`, com exit `0`**, que tem a forma
exata de uma contagem legitima. Foi este o comando de `T-120` (`grep -icF`, `OP-599`).

---

## 4. ACHADO 2 — a premissa da ordem sobre `rg` nao se sustenta como escrita

A ordem que abriu esta tarefa diz: *"que use `rg` (medido: existe e funciona aqui, ripgrep
14.1.1)"*. Metade e verdade, e a metade falsa muda o desenho. Medido (§4 da tabela):

| sonda | resultado |
|---|---|
| `rg --version` no shell interativo do agente | `ripgrep 14.1.1 (rev 83c373b274)` |
| `spawnSync("rg", ["--version"])` de Node | `ENOENT` |
| `bash -c 'which rg'` | `no rg in (PATH)` |
| `bash -c 'type rg'` | `type: rg: not found` |
| `Get-Command rg` em PowerShell | nao reconhecido |
| `spawnSync($CLAUDE_CODE_EXECPATH, ["--version"], {env:{ARGV0:"rg"}})` | status 0, `ripgrep 14.1.1` |

**Nao ha binario `rg` nesta maquina.** O que responde e uma funcao de shell injetada pelo
harness do agente, que despacha para o executavel do Claude Code por variavel de ambiente
`ARGV0`. Repare na quarta linha: um `bash` **nao interativo** lancado por `spawnSync` nao
carrega o perfil onde a funcao e definida — `rg` nao existe nem para um sub-shell de script.
Ele existe so no shell interativo do agente, por um caminho versionado
(`.../claude-code/2.1.260/claude.exe`) dentro de um pacote da Microsoft Store, que muda quando
o harness atualiza.

**Consequencia, e ela e de desenho:** trocar `grep` por `rg` sem rota de reserva troca um modo
de falha silencioso por outro. Por isso `resolverMotor` resolve em tres degraus declarados —
`rg` binario no PATH, `rg` do harness por `ARGV0`, varredor em Node puro — e **todo resultado
nomeia qual respondeu**. O terceiro degrau nao depende de nada externo e e o unico que nao
pode sumir. Nesta maquina, hoje, quem responde e `rg-harness`.

Isto **nao e obstaculo, e achado** (§7 do papel), e gera uma oportunidade: o unico consumidor
de `rg` no fluxo, `benchmark-busca-contexto.js:183`, chama `spawnSync("rg", ...)` por dentro de
`executar()`, que lanca quando o status nao e 0 nem 1 — com `ENOENT` o status volta `null` e a
funcao lanca. **Nao rodei o benchmark** (leva minutos e depende do Ollama): isto e leitura de
codigo somada a medicao da sonda, e esta declarado como tal, nao como execucao.

---

## 5. O que foi construido

Tudo em `outbox/`, com `sha256` normalizado `CRLF -> LF` (§6 do papel):

| artefato | bytes | sha256 (LF) |
|---|---:|---|
| `codigo/busca-literal.js` | 23411 | `0ebc499fad0fd45e6cd94b6cc62898f0cdddbf9c7c2c13736ccf2d8f9743320d` |
| `codigo/teste-busca-literal.js` | 13180 | `93e1a25c60782f9ff414f2dd8917b14c8ff4d84b695129862a24141b6b345a77` |
| `codigo/gerar-assinaturas-do-abort.js` | 8218 | `e5907f8ecb4243628bf66e54b63d378a6951d10a3abf6965a020ef62388c09d6` |
| `tabelas/assinaturas-do-abort.txt` | 4051 | `d77969444e9e55913f68295fe1ffb323b5c9a1cbdb4c9a81bf806efa45b1a2bc` |
| `tabelas/suite-hoje-vs-conserto.txt` | 2677 | `078251f4ef6a2aae287ab442da807d96891f3ae77a1c4cb64122b0b936ea3e79` |
| `tabelas/varredura-iF-no-bundle.json` | 23316 | `b0c36bc0eaa502c9df594ee276179d7205a53e6091bcc586d7e016b5d345b835` |
| `tabelas/motor-declarado.json` | 425 | `efcd1ede5971a69de1c312ba41710d94dd43a1efb2812d2a88bb7a71f8474339` |
| `propostas.md` | 8435 | `e6155db356cc45171d207e6c4522281e541ee419488aaf6727079778ca2972ee` |

Os dois digests de `assinaturas-do-abort.txt` e do gerador mudaram uma vez depois da primeira
escrita, e registro por que: a tabela **nao regenerava identica**, porque o PID que o controle
de tarefas do bash imprime junto de `Aborted` e o nome do diretorio temporario entram na saida
e mudam a cada corrida. Um artefato dito regeneravel cujo `sha256` publicado nao reproduz nao
serve de pino. Ambos passaram a ser mascarados (`<pid>`, `<tmp>`, `line <n>`), a mascara esta
declarada no cabecalho do proprio artefato, e duas corridas seguidas agora dao o mesmo digest
(`d779694…`). Nada mais foi alterado.

### `busca-literal.js` — o caminho unico

Modulo **e** CLI, dependencia zero. Tres guardas, e cada uma fecha um buraco diferente:

1. **`auditarGrep(argv)`** — funcao PURA sobre uma linha de comando, que **nao executa nada**:
   um agente pode conferir um comando **antes** de roda-lo. Reconhece `-i` com `-F` em toda
   grafia (separada, fundida, invertida, longa, intercalada com flags que consomem argumento)
   e devolve a **correcao**: `-F` vira `-E` com o padrao escapado por
   `escaparRegex`, o que preserva a semantica literal — regex com todo metacaractere escapado
   casa exatamente a cadeia original. Recusa sem corrigir quando os padroes vem de arquivo
   (`-f`, `--file`), porque ali a correcao nao seria inequivoca;
2. **`conferirProcesso(r)`** — **classifica** o status por `sinalDe(status, signal)`, que
   conhece as duas codificacoes de sinal (POSIX `128+N` e MSYS `N<<8`) e lanca
   `BUSCA_ABORTOU`. Nada aqui roda sob pipe: o processo e invocado direto e o status e lido do
   proprio processo, entao a mascara do pipeline nao existe;
3. **`buscar(...)`** — **zero so sai com atestado**. Quando nao ha ocorrencia, a ferramenta
   reexecuta um controle positivo (declarado por `--controle TERMO::ARQUIVO`, ou **derivado**
   do proprio corpus: a palavra mais longa da primeira linha legivel) e recusa o zero se ele
   nao reaparecer. Recusa tambem zero sobre corpus com arquivo que nao decodifica como UTF-8,
   a menos que o chamador assuma o limite por escrito. A `conclusao` sai redigida com o
   denominador: *"zero ocorrencias para as consultas declaradas em N arquivo(s), COM controle
   positivo X reencontrado em Y pelo motor Z — isto e ausencia PARA ESTAS CONSULTAS E ESTE
   CORPUS"*.

A guarda 3 e a que responde ao dano de verdade. As guardas 1 e 2 impedem **este** abort; a 3
impede a **classe**: qualquer zero que nasca de instrumento desligado, seja por flag, por
binario ausente, por corpus vazio ou por arquivo ilegivel.

### Como o lado semantico se pluga (restricao de `OP-602`)

`.rag/benchmark-contexto-ponta-a-ponta.md` mede que o vencedor entre nove metodos e o hibrido
`RAG + grep local` — 6/6 tarefas respondiveis e 13/13 fatos-oraculo, contra 1/6 e 4/13 do RAG
sozinho — porque o RAG e melhor em **localizar** arquivo (hit@1 0,667 contra 0,333 do grep
guiado, `.rag/benchmark-comparativo.md`) e pior em **extrair** fato. Por isso `buscar` aceita
**`arquivos`**, uma lista explicita de candidatos, alem de **`raizes`**: o estagio semantico de
`T-151` localiza e passa a lista, este estagio extrai e atesta. A composicao e uma chamada.

**Isto e desenho, nao medicao, e a distincao importa.** O codigo do lado semantico
(`rag-piloto.js`, `rag-orquestrador-local.js`) foi excluido do bundle de proposito — e objeto
de `T-151` — e esta declarado em `Exclusoes` com a consequencia escrita: eu **nao** conferi
que a assinatura casa. Os numeros do placar sao medicao de terceiro, transcrita do ANEXO B,
nao reconferida aqui.

---

## 6. A suite, e por que ela vale: reprova contra o codigo de hoje

`node research/tarefas/T-150/outbox/codigo/teste-busca-literal.js`. Saida integral em
`outbox/tabelas/suite-hoje-vs-conserto.txt`. **Doze casos, duas implementacoes, um so conjunto
de asserçoes:**

- **`hoje`** — o que o fluxo de fato fazia: montar `grep` na mao, rodar **sob pipe**, ler
  stdout, e tratar status diferente de zero como "nenhuma ocorrencia". Nao e espantalho: e a
  transcricao do comando que `T-148` rodou (`grep -n -i -F -e Perron "$F" | head -20`) e do
  que `T-120` publicou (`grep -icF`);
- **`conserto`** — `busca-literal.js`.

```
 0/12  hoje (grep montado a mao, sob pipe)
12/12  conserto (busca-literal.js)
```

| caso | hoje | conserto |
|---|---|---|
| `regressao-perron` | FALHA — 0 ocorrencias | PASSA — 1 ocorrencia, motor `rg-harness` |
| `zero-vem-com-atestado` | FALHA — zero SEM atestado nenhum | PASSA — zero com controle `documentclass` |
| `resultado-nomeia-o-motor` | FALHA — nao nomeia motor | PASSA — `motor=rg-harness` |
| `abort-falha-alto` | FALHA — devolveu 0 linhas para processo que abortou | PASSA — lancou `BUSCA_ABORTOU` (status bruto 1536) |
| `guarda-flags-separada` \| `-fundida` \| `-invertida` \| `-longa` \| `-intercalada` | FALHA (5x) — nao existe guarda | PASSA (5x) — recusada e corrigida |
| `correcao-roda-e-conta-certo` | FALHA — nao existe guarda | PASSA — `status=0 contagem=1 (esperado 1)` |
| `guarda-nao-e-falso-positivo` | FALHA — nao existe guarda | PASSA — `grep -i -E` aceito |
| `paridade-entre-motores` | FALHA — nao ha conceito de motor | PASSA — `node=15` e `rg=15` hits identicos |

Dois casos existem para que a suite nao possa passar por trapaca:
`guarda-nao-e-falso-positivo` reprovaria uma guarda que recusasse tudo, e
`correcao-roda-e-conta-certo` **executa** a correcao emitida e confere a contagem contra o
numero contado em Node sobre os bytes conferidos — recusar sem oferecer saida so moveria o
problema.

O caso `abort-falha-alto` tem uma porta de premissa: se `grep -c -i -F` **nao** morrer nesta
maquina, ele reporta `PREMISSA CAIU` e reprova as duas implementacoes, em vez de passar em
silencio. E o criterio de morte 1 dentro do teste.

### Criterio de morte de `OP-598` — nenhum dos tres ramos disparou

1. **`grep -c -i -F 'Perron'` devolver `1` com exit `0`** — nao ocorreu. Status 1536 por Node,
   134 pelo shell, sem saida. A premissa fica de pe;
2. **nenhum comando registrado no acervo usar `-i` com `-F`** — nao ocorreu. Ha ao menos um uso
   registrado em entrega viva: `T-120`, em dois caminhos (`manifesto-montagem.md:573` e
   `bundle/instrucoes.md:564`), publicando *"Termos buscados um a um com `grep -icF`, todos com
   ZERO ocorrencias nos tres arquivos"*, conforme transcrito verbatim em `OP-599`, que esta no
   bundle. **O numero total continua desconhecido** — §7;
3. **o conserto nao impedir a reproducao do erro original** — nao ocorreu. E o caso
   `regressao-perron`: o corpus e o `paper_spectralsquarefree.tex` reconstruido do ANEXO A do
   bundle, conferido contra o `sha256` pinado na montagem
   (`625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0`, **confere**) antes de
   qualquer medicao. A busca de `perron` sem distincao de caixa devolve **1** ocorrencia pelo
   caminho novo e **0** pelo caminho de hoje. O `1` nao e numero copiado: e contado em Node
   sobre os mesmos bytes conferidos, e a suite compara os dois.

---

## 7. O que NAO foi medido, e o limite do que afirmo

Esta secao e a mais importante do documento, e esta antes da conclusao de proposito.

1. **Quantas afirmacoes de ausencia do acervo dependem de `-i` com `-F`: desconhecido.**
   `OP-599` ja dizia que este e "o entregavel que importa mais que o conserto de `T-120`", e
   ele **continua desconhecido depois desta tarefa**. Nao e esquecimento: a etapa 1 do
   `agente-cientifico` nao le fora do bundle (§10 do papel), e varrer `research/`, `artigos/`,
   `fontes-legadas/` e o historico de commits e exatamente isso. O que varri foi o corpus que
   eu tinha: **51 arquivos do proprio bundle, 77 ocorrencias** da familia `-iF`
   (`outbox/tabelas/varredura-iF-no-bundle.json`, motor `rg-harness`) — e **todas as 77 sao
   discussao do defeito**: textos de `OP-598`, `OP-599`, `OP-602` e as minhas proprias
   instrucoes de montagem. Nenhuma e um uso novo. Proposto como tarefa;
2. **Nao reauditei varredura passada nenhuma.** Mesma ressalva de `OP-598`: sem o comando
   registrado nao ha como saber quais foram `-iF`, e a maioria dos registros nao guarda a linha
   exata. As 22 linhas de `T-120` continuam sendo o unico caso com o comando escrito;
3. **Nao executei `benchmark-busca-contexto.js`.** A afirmacao de que ele quebra com `ENOENT`
   e **leitura de codigo** mais medicao da sonda `spawnSync("rg")`, nao execucao do benchmark.
   Escrita como leitura, por §2.10;
4. **Nao conferi a interface do lado semantico.** O codigo de `rag-piloto.js` esta fora do
   bundle por exclusao declarada. O que digo em §5 sobre a composicao e desenho; a afirmacao de
   que a assinatura casa **nao esta feita**;
5. **Nao medi tempo.** Nenhum numero aqui e de desempenho, e a comparacao entre `rg-harness` e
   o varredor Node e de **resultado** (paridade de 15 hits), nao de velocidade. O varredor Node
   e presumivelmente mais lento; nao medi, e nao afirmo;
6. **Nao afirmo nada sobre qualidade de ranking do RAG.** Os benchmarks de reindexacao e de
   profundidade ficaram fora do bundle por exclusao declarada;
7. **A paridade entre motores foi medida em UM corpus** (um `.tex` de 34.621 B, dois termos,
   15 hits). Nao e prova de equivalencia geral: `rg` usa dobra de caixa Unicode e o varredor
   Node usa `toLowerCase()` de JavaScript, que divergem em alfabetos que este corpus nao
   exercita (turco `i`/`I`, sigma final grego, e outros). O caso existe para pegar divergencia
   grosseira, e uma divergencia fina passaria. Declarado, nao consertado;
8. **A ferramenta nao esta instalada.** Ela vive na `outbox/`, que e o unico lugar onde meu
   papel pode escrever. "Um caminho unico que os agentes usem" so existe de fato depois da
   promocao, que e do revisor — proposta 1;
9. **A norma nao foi mudada, e nao podia ser.** `AGENTS.md` §2.10 e do dono (`zelador.md` §5).
   A redacao proposta esta pronta no anexo de `propostas.md`, para que a decisao custe leitura.

**Anomalia que nao silencio (§7 do papel):** o corpus do bundle deu 77 ocorrencias da familia
`-iF` e **nenhuma** delas e um uso novo — todas sao texto sobre o defeito. Isso e o esperado
para um bundle montado em torno de `OP-598`, mas registro porque a leitura apressada desse 77
seria "77 usos perigosos no acervo", e ela e falsa. O denominador aqui e o bundle, nao o
acervo.

---

## 7.5 Errata datada — uma linha do manifesto foi elidida DEPOIS do congelamento

Declaro porque foi depois, nao antes.

`npm run research:preflight` reprovou com
`research/tarefas/T-150/manifesto-montagem.md: Wikilink nao resolvido '[[ -x $_cc_bin ]]'`. A
causa e minha e e do ANEXO F: ao transcrever o corpo da funcao de shell `rg`, o teste bash de
duplo colchete colide com a sintaxe de wikilink do repositorio.

O que fiz, e o que **nao** fiz:

- elidi a linha **somente** em `manifesto-montagem.md`, com marca visivel e nota de errata
  inserida antes do proprio ANEXO F;
- **nao toquei no bundle.** `bundle/instrucoes.md` linha 839 mantem os bytes originais, e
  `validar.js:397` exclui `bundle/` da checagem de wikilink **de proposito** — bundle e copia
  congelada e nao se reescreve. Preservar os bytes na faixa autenticada e corrigir fora dela e
  o que `§9.1` do papel manda;
- nenhuma fonte entrou ou saiu do bundle, e o `sha256` do ANEXO A — o corpus de regressao
  pinado antes de qualquer medicao — nao mudou. A suite o reconfere a cada rodada.

Digests (`sha256` normalizado `CRLF -> LF`):

| arquivo | antes | depois |
|---|---|---|
| `manifesto-montagem.md` | `8e2665d53abaf0811563d24a961e646752a629de5499f528090f1fc3491244f5` | `679d02a42ef12a63d9fbe15fe868a38b01f522b05f18922be5c0fababc60591e` |
| `bundle/instrucoes.md` | `310b0ac9486831bd6a0028b6aa29309ee49474e4645fdb5b7c2ffb6d874a0e52` | intocado |

**Consequencia honesta:** o manifesto deixou de reproduzir byte a byte o `instrucoes.md` do
bundle. Quem for regenerar encontra essa diferenca de uma linha, e ela esta explicada nos dois
arquivos. Preferi isso a reconstruir o bundle depois de ver o resultado, que seria refazer a
etapa 0 ja sabendo a resposta.

---

## 8. Transferencia — a estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura e: *um instrumento cujo modo de falha produz o mesmo output que o
resultado negativo legitimo, num canal onde ninguem confere se o instrumento estava ligado.*
O conserto generico nao e consertar o instrumento — e **exigir controle positivo junto do
negativo**, para que "nao achei" e "nao procurei" parem de ter a mesma forma.

Frentes candidatas neste repositorio:

- **o portao de precedencia** (`portao-precedencia.js`, etapa 0 do papel) — ja exige controle
  positivo, e por isso e o precedente, nao a vitima. Foi de la que tirei o desenho;
- **qualquer contagem que produza zero por parser, janela ou amostra.** O papel ja manda, em
  §0.3, que a montagem "preserve o denominador" quando obtem zero por lista ou parser; nao ha
  ferramenta que o cobre;
- **`validar.js` e o preflight** — um portao que passa porque nao encontrou o que checar e
  indistinguivel de um portao que passa porque esta tudo certo. Nao medi se e o caso; e
  hipotese.

**Custo real de testar:** baixo para o primeiro (a funcao ja existe e esta exportada), medio
para o segundo. **Risco de falsa analogia:** alto e concreto — nem todo zero e afirmacao de
ausencia. Um contador que devolve zero porque o fenomeno nao ocorreu no intervalo nao precisa
de controle positivo, e exigi-lo ali seria cerimonia. A analogia vale onde o zero e usado como
**evidencia de que algo nao existe**, nao onde ele e so o valor medido. Transferencia gera
hipotese, nao prova.

---

## 9. Para o revisor — o que atacar primeiro

Nao facilito a revisao escondendo onde ela morde:

1. **A guarda 3 pode ser cerimonia cara.** O controle derivado reexecuta a busca a cada zero.
   Se um chamador varre 10.000 arquivos e recebe zero, paga uma segunda passada. Nao medi esse
   custo — ver §7 item 5;
2. **O controle DERIVADO e mais fraco que o declarado.** Ele prova que o motor le **o primeiro
   arquivo legivel**, nao o corpus inteiro. Um corpus em que o arquivo 4.000 esta corrompido de
   um jeito que o UTF-8 aceita passaria. O `--controle` explicito e a rota forte, e a derivacao
   e um piso, nao um teto — esta escrito no codigo, mas repito aqui porque e o ponto mais
   atacavel do desenho;
3. **`auditarGrep` e um parser de linha de comando, e parsers de linha de comando erram.**
   Cobri cinco grafias no teste. Nao cobri: `GREP_OPTIONS` no ambiente, aliases de shell,
   `xargs grep`, e `-P` junto de `-F`. Cada um desses e um caminho pelo qual o `-i` e o `-F`
   podem se encontrar sem passar pelo `argv` que eu leio;
4. **Meu proprio criterio de morte 2 foi respondido com denominador do bundle, nao do acervo.**
   Eu diria que isso e limite de papel, nao escolha; mas quem revisa pode legitimamente ler
   como escopo cortado para caber, e a resposta a essa acusacao esta em §7 item 1, nao aqui.
