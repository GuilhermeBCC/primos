---
id: RC-T-150
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-150
ator: agente-1
severidade: bloqueante
estado: resolvida
origem: T-150 (degrau de merito, agente-1)
criado_em: 2026-09-04T23:53:37-03:00
atualizado_em: 2026-09-05T00:55:55-03:00
---

# RC-T-150 — busca-literal.js devolve ZERO com controle positivo aprovado enquanto o motor que ela mesma nomeia acha a linha (5 casos), e auditarGrep aprova como seguro comandos que abortam (-C1/-A3/-m2 com -iF)

## Contrato e execução

**O que a entrega promete.** `outbox/resultado.md` §5 e o cabecalho de
`outbox/codigo/busca-literal.js` enunciam um contrato unico, e ele nao e "buscar sem abortar":
e **"um zero so sai daqui com atestado"**. A hipotese pre-registrada (§1) diz que, passando por
esse caminho, *"o negativo falso silencioso de `OP-598` deixa de ser produzivel"*. A tarefa e de
classe `plataforma` e o rigor declarado e **R2**.

**O que eu medi.** Reproduzi tudo por caminho proprio, sem aceitar numero da entrega. Onze
medicoes; os scripts ficaram no scratchpad da rodada e cada afirmacao abaixo diz o comando e o
numero que a sustenta. A reproducao **confirma** as tres afirmacoes factuais grandes da entrega
(as tres assinaturas do abort, o estatuto do `rg`, e a regenerabilidade dos artefatos) e
**derruba a afirmacao central**: o zero com atestado nao e confiavel, e a guarda de flags falha
aberta.

**A lacuna.** O contrato afirmado e mais forte do que o artefato entrega em tres pontos, e os
tres sao demonstraveis com casos que rodam nesta maquina hoje:

| afirmado | medido |
|---|---|
| "um zero so sai daqui com atestado" | **5 casos** em que `buscar` devolve `total_hits: 0` com `controle_positivo.passou: true` **enquanto o `rg` que ela nomeia acha a linha** |
| "`auditarGrep` reconhece `-i` com `-F` em toda grafia" | **3 grafias** em que ela devolve `seguro: true` (CLI exit 0) para comando que aborta com status 1536 |
| "recusar sem oferecer saida so moveria o problema" (§6) | a correcao emitida para `-ePADRAO` grudado escapa **o nome do arquivo** e deixa o padrao **sem escapar**; executada como argv, `status=2, No such file or directory` |

O criterio de morte de `OP-598` (ramos 1 e 2) foi respondido corretamente. O **ramo 3** nao foi:
ele nomeia *"o conserto proposto (**norma + portao de preflight**)"*, e nenhuma das duas metades
existe na arvore depois desta entrega — ver Achado 4.

---

## Achados

### 1. `bloqueante` — o zero atestado e falso em 5 casos: `varrerComRg` descarta em silencio a linha que o `rg` achou

**Mecanismo.** `busca-literal.js:250`, dentro de `varrerComRg`, re-testa **cada linha que o `rg`
devolveu** com o matcher de JavaScript `casa()` (`:255-258`, `toLowerCase().includes()` no modo
literal, `new RegExp` no modo regex) e so promove a hit a linha que o JS tambem casar. Linha que
o `rg` achou e o JS nao casa e **descartada sem contador, sem aviso e sem campo no resultado**.
Se todas forem descartadas, `hits.length === 0`, a guarda 3 entra, deriva um controle positivo,
o controle passa — e a ferramenta publica ausencia.

**Medido.** Cinco casos, corpus de duas linhas, motor `rg` (resolvido como `rg-harness`), contra
o `rg` chamado por mim diretamente sobre o mesmo arquivo:

| corpus contem | consulta | `rg` proprio | `busca-literal.js` |
|---|---|---|---|
| `µ(n)` (MICRO SIGN U+00B5) | `μ` (mu grego) | achou | **ZERO, atestado `passou: true`** |
| `ς` (sigma final) | `σ` (sigma) | achou | **ZERO, atestado `passou: true`** |
| `ſpectral` (LONG S U+017F) | `spectral` | achou | **ZERO, atestado `passou: true`** |
| `μ(n)` grego | `\p{Greek}` (modo regex) | achou | **ZERO** |
| `μ(n)` grego | `\pL\(n\)` (modo regex) | achou | **ZERO** |

Controles do meu proprio teste, que passaram e mostram que o caso nao e trivial: `PERRON`
buscado por `perron` devolve 1 hit, e KELVIN SIGN U+212A buscado por `k` devolve 1 hit — logo
nao e a montagem do teste que produz zero, e sim a divergencia especifica de dobra de caixa.

A `conclusao` emitida no primeiro caso, verbatim:

> `zero ocorrencias para as consultas declaradas em 1 arquivo(s), COM controle positivo`
> `'cabecalho' reencontrado em unicode.txt pelo motor rg-harness. Isto e ausencia PARA ESTAS`
> `CONSULTAS E ESTE CORPUS`

**Por que e bloqueante, e nao `maior`.** Isto nao e "a ferramenta tem um limite": e a negacao
do enunciado que a entrega escolheu como sua tese. E e **estritamente pior que o defeito de
`OP-598`**, por tres razoes que se somam:

1. o falso zero agora vem **com certificado** — um leitor que faca exatamente o que a entrega
   manda (conferir se o atestado passou) e levado ao erro pela guarda, nao apesar dela;
2. o resultado **nomeia o motor** (`rg-harness`), entao quem reconferir com esse mesmo motor
   obtem resposta diferente da publicada;
3. os codepoints nao sao exoticos **para este repositorio**: `μ` (Moebius) e `σ`
   (desvio) aparecem em texto e em LaTeX, e `\p{...}` e sintaxe corrente de `rg`.

**Fora do limite declarado.** §7 item 7 declara a divergencia entre motores, mas declara a
consequencia errada: diz que **o teste de paridade** deixaria passar uma divergencia fina. Nao
diz que a divergencia, dentro de `varrerComRg`, **converte hit em ausencia atestada**. O limite
declarado e sobre a cobertura do teste; o defeito e no produto.

**Menor conserto.** Em `varrerComRg`, contar as linhas devolvidas pelo `rg` que nenhum `termo`
re-casou e (a) expor esse numero no resultado e (b) lancar quando ele for maior que zero — algo
como `MOTOR_DIVERGIU` —, em vez de descartar. Duas linhas: um contador no laco de `:250` e uma
guarda antes do `return hits`. Nao exijo mais que isso, e nao proponho outro desenho.

### 2. `bloqueante` — `auditarGrep` responde `seguro: true` para comandos que abortam, quando a flag anterior traz valor grudado

**Mecanismo.** No laco de flags curtas fundidas (`:124-133`), ao encontrar uma letra de
`CURTAS_COM_VALOR` a funcao faz `break` e depois `i += 1` **incondicionalmente** — mesmo quando o
valor veio grudado na mesma palavra. O argumento seguinte e pulado inteiro.

**Medido**, cada linha conferida contra o `grep` real no mesmo instante:

| comando | `auditarGrep().seguro` | `grep` real |
|---|---|---|
| `grep -C1 -iF Perron alvo.txt` | **`true`** | status **1536** (aborta) |
| `grep -A3 -iF Perron alvo.txt` | **`true`** | status **1536** (aborta) |
| `grep -m2 -iF Perron alvo.txt` | **`true`** | status **1536** (aborta) |
| `grep -m 2 -iF Perron alvo.txt` (separado) | `false` | 1536 — recusa correta |
| `grep -icF Perron alvo.txt` | `false` | 1536 — recusa correta |

Pela CLI publicada, com exit code e tudo:

```
$ node .../busca-literal.js auditar --comando "grep -C2 -iF Perron paper.tex"
{ "seguro": true, "aborta": false, "motivo": "nao combina -i com -F", ... }
exit=0
```

**Por que e bloqueante.** `auditarGrep` e vendida (`:96-98`) como *"funcao pura sobre argv, para
que um agente possa conferir um comando ANTES de roda-lo"* — isto e, ela serve exatamente o caso
em que a busca **nao** passa por `buscar`, e portanto as guardas 2 e 3 nao existem como rede. Uma
guarda que responde "seguro" sobre comando inseguro nao e guarda parcial: e a mesma classe de
dano de `OP-598` (instrumento que devolve o sinal tranquilizador quando esta errado), agora na
peca que a entrega escolheu para o caso de uso mais exposto. E `-C`/`-A`/`-B` com numero grudado
e a grafia mais comum de agente.

**Fora do limite declarado.** §9 item 3 lista o que nao foi coberto — `GREP_OPTIONS`, aliases de
shell, `xargs grep`, `-P` com `-F`. Flag curta com valor **grudado** nao esta na lista, e nao e
um caminho lateral: e o proprio `argv` que a funcao le.

**Menor conserto.** Consumir o argumento seguinte **so quando a letra de valor for a ultima da
palavra** (`k === a.length - 1`); quando vier grudada, o valor ja esta ali e nada deve ser
pulado. Uma condicao na linha `:133`.

### 3. `maior` — a "correcao" emitida mira o argumento errado quando `-e` traz o padrao grudado

**Medido.** `auditarGrep(["grep","-iF","-ePerron","paper.tex"])` devolve
`correcao: grep -iE -ePerron paper\.tex`. Dois erros no mesmo ato: `escaparRegex` foi aplicado ao
**nome do arquivo** (`paper.tex` -> `paper\.tex`) e **nao** ao padrao. Executada como argv, que e
como a propria suite executa correcoes (`teste-busca-literal.js:159`):

```
status=2  stdout=""  stderr="grep: paper\.tex: No such file or directory"
```

Com `-eC++` a correcao devolve `-eC++` sem escapar: como ERE isso nao e mais uma busca literal.
E o modo CLI agrava, porque `auditarGrep` parte a string por espaco (`:104`): em
`--comando "grep -n -i -F -e 'direcao conhecida' paper.tex"` — a forma exata do comando que
originou `OP-598` — o escape cai so em `'direcao`, e `conhecida'` sai sem escape.

**Por que `maior` e nao `bloqueante`.** A grafia separada `-e PADRAO`, que e a majoritaria e a
unica exercitada pela suite, corrige certo; e um comando corrigido que aponta arquivo inexistente
falha com status 2 **visivel** quando executado como argv. Vira silencioso so sob shell com pipe,
que e onde o `\` e reinterpretado — o caminho que a entrega, com razao, mandou abandonar.

**Menor conserto.** Quando a letra de valor vier grudada, o padrao e o resto da propria palavra
(`a.slice(k+1)`): escapar ali, e nao no argumento seguinte.

### 4. `maior` — o ramo 3 do criterio de morte foi respondido contra outro conserto, e nenhuma das duas metades nomeadas existe na arvore

O criterio, textual em `tarefa.md` e em `OP-598`: *"o **conserto proposto (norma + portao de
preflight)** nao impedir a reproducao do erro original"*. `resultado.md` §6 responde
*"nao ocorreu. E o caso `regressao-perron`"* — que exercita o **modulo da outbox**, um terceiro
artefato que o criterio nao nomeia.

**Medido por mim, e o resultado importa:** `npm run research:preflight` passa hoje
(`PASSOU: 4962 documentos`) e passaria identico sem T-150 — nao ha portao de `-iF` no preflight;
o texto de norma existe apenas como anexo de `outbox/propostas.md`, nao em `AGENTS.md`. Ou seja,
**nada no repositorio impede hoje o proximo agente de rodar `grep -iF`**, que era o dano medido.

**Isto nao e excesso de autoridade, e conferi.** `agente-cientifico.md` §9.6 autoriza exatamente
`outbox/codigo/*.js` e §10 proibe *"escrever fora da `outbox/`"*. Deixar a ferramenta na outbox e
propor a promocao (propostas 1 e 2, confirmadas nesta rodada como **T-152** e **T-153**) e a
conduta correta, e a entrega a declara em §7 itens 8-9. **Declarar basta para o rito e nao basta
para o merito**: com o conserto fora de alcance, a tarefa nao fecha a oportunidade que a gerou, e
o ramo 3 continua sem resposta em vez de respondido.

**Menor conserto.** Reescrever §6 e §1 para dizer que o ramo 3 **nao foi exercido** (o conserto
que ele nomeia nao existe) e que o que a suite mostra e outra coisa — que um caminho alternativo,
nao instalado, nao reproduz o erro. Sem reduzir escopo do que foi medido; so parando de contar
como respondido o que nao foi.

### 5. `menor` — o `0/12` mede ausencia de funcionalidade, nao remocao do defeito

Rodei a suite: `0/12 hoje`, `12/12 conserto`, exatamente como publicado. Mas inspecionei a
implementacao `hoje` (`teste-busca-literal.js:76-81`) e **10 dos 12 casos reprovam por
construcao**, nao por medicao: `auditar: () => null` faz os 5 casos de grafia mais
`correcao-roda-e-conta-certo` e `guarda-nao-e-falso-positivo` reprovarem com *"nao existe guarda
de flags"*; `motor: null` fixo derruba `resultado-nomeia-o-motor`; `atestado: null` fixo derruba
`zero-vem-com-atestado`; e `paridade-entre-motores` tem `if (impl !== novo) return {passou:false}`
(`:177`), isto e, e impossivel de passar para qualquer implementacao que nao seja a nova.

**So 2 casos medem o defeito contra o caminho de hoje**: `regressao-perron` (0 contra 1
ocorrencia) e `abort-falha-alto` (0 linhas devolvidas para processo que morreu). Esses dois sao
legitimos e valiosos. O que nao se sustenta e ler `0/12` como doze medicoes independentes.

Nota lateral do mesmo lugar: `guarda-nao-e-falso-positivo` e um caso **anti-trapaca**, e ele e
contado como FALHA de `hoje` embora `hoje` nao recuse nada — a asserção nao se aplica a uma
implementacao sem guarda.

**Menor conserto.** Reportar o placar em duas colunas — "casos que medem o defeito" (2) e "casos
que medem funcionalidade ausente" (10) —, mantendo os doze.

### 6. `menor` — §9 item 1 descreve mal o proprio codigo, e o custo real esta em outro lugar

A entrega adverte que um chamador que varra 10.000 arquivos e receba zero *"paga uma segunda
passada"*. Isso nao e o que o codigo faz: o reteste do controle roda sobre **um** arquivo
(`:330-331`, `arquivos: [resolver(c.arquivo, projectRoot)]`).

**Medido** (corpus de 300 arquivos, mediana de 5 corridas):

| motor | zero (reexecuta controle) | com hit (sem controle) | razao |
|---|---:|---:|---:|
| `node` | 30,6 ms | 30,0 ms | **1,02x** |
| `rg` | 197,5 ms | 162,3 ms | **1,22x** |

A guarda 3 **nao** e cara. O custo que ninguem declarou e outro: `resolverMotor("auto")` faz
`spawnSync` de sonda de versao a **cada** chamada de `buscar` — mediana **49,1 ms** de piso por
chamada, contra **0,0 ms** com `--motor node`.

**Menor conserto.** Trocar a frase de §9 item 1 pelo numero medido, e memoizar `resolverMotor`
por processo.

---

## Explicação rival

Construi duas, e as duas se confirmaram em parte — por isso sao achados e nao apenas suspeitas.

**Rival A: "o `12/12` mede presenca de funcionalidade, nao remocao de defeito."** A explicacao
mais barata para uma implementacao nova passar em doze casos que a antiga reprova e que a antiga
foi escrita como stub que nega cada funcionalidade sob teste. Testei lendo `hoje` e recontando:
confirmada para 10 dos 12 (Achado 5). **Nao foi excluida**, mas tambem nao explica tudo: os dois
casos restantes medem o defeito de verdade, e o defeito de verdade cai neles.

**Rival B: "o atestado e verdadeiro por construcao, nao por fato — porque quem atesta nao e quem
achou o zero."** O controle re-busca **um termo derivado** em **um arquivo**, por um caminho
separado do que produziu o zero. Se isso for so decorativo, um `buscar` que sempre mentisse
passaria no caso que nomeia o contrato. **Testei com mutante**: substitui `buscar` por uma versao
que sempre devolve zero com atestado fabricado e rodei a suite entregue — `10/12`, e
`zero-vem-com-atestado` **passa**. O caso que nomeia o contrato nao distingue atestado honesto de
atestado fabricado. E, no codigo real, a mesma frouxidao aparece de fato: Achado 1. **Rival B
confirmada** — e e a razao de o parecer ser `bloqueante` e nao `maior`.

Uma terceira rival, que **nao** se sustentou e fica registrada: *"o `rg` que a entrega usa e o
`rg` do PATH, e a historia do harness e racionalizacao."* Medi pelos dois caminhos e a rival caiu;
ver abaixo.

---

## O que não caiu

Isto e a maior parte da entrega, e sobreviveu a ataque direto. Cada item foi medido por mim, nao
lido.

1. **As tres assinaturas do abort reproduzem, exatamente como descritas.** Pelo shell:
   `grep -c -i -F 'Perron' t.txt` -> `Aborted`, `exit=134`. Por `spawnSync` do Node:
   `status=1536, signal=null, stdout="", stderr=""` — **stderr vazio confirmado**, que era a
   afirmacao menos obvia e a mais consequente. Sob pipe: `grep -n -i -F ... | wc -l` imprime `0`
   com `exit=0`, e `| head -20` sai vazio com `exit=0`. Controles `-i -E`, `-F` sozinho e `-i`
   sozinho devolvem `1` com exit 0. GNU grep 3.0. Esta parte de `OP-598` esta **confirmada e
   estendida**, e a extensao (1536, stderr vazio) e contribuicao real da tarefa.
2. **A afirmacao sobre o `rg` esta certa, e a resposta "depende do chamador" e a correta.**
   Medido pelos dois caminhos: no meu shell, `rg --version` -> `ripgrep 14.1.1 (rev 83c373b274)`;
   `which rg` -> `no rg in (PATH)`; `type rg` -> **`rg is a function`**, cujo corpo despacha
   `ARGV0=rg "$CLAUDE_CODE_EXECPATH"` para `.../claude-code/2.1.260/claude.exe`. De Node:
   `spawnSync("rg")` -> **`ENOENT`**; e — o que fecha a questao — `bash -c`, `bash -lc` **e**
   `bash -ic` lancados por `spawnSync` respondem `type: rg: not found`, isto e, nem por sub-shell
   um script alcanca a funcao. Reproduzi o despacho do harness e ele devolve `ripgrep 14.1.1`.
   **Nao ha binario `rg` nesta maquina**; ele existe so no shell interativo do agente. A decisao
   de desenho que decorre disso — `resolverMotor` em tres degraus declarados, com varredor Node
   como piso que nao pode sumir — esta correta e e o melhor pedaco da entrega.
3. **O defeito de `benchmark-busca-contexto.js` procede**, como leitura de codigo somada a sonda,
   que e como a entrega o declara: `executar()` (`:124-130`) lanca quando o status nao e 0 nem 1,
   e `ENOENT` devolve `status: null`. Encaminhado como **OP-603**.
4. **Os artefatos regeneram identicos.** Copiei o gerador para o scratchpad, redirecionei a saida
   (a outbox ficou intocada) e rodei duas vezes: as duas corridas dao
   `d77969444e9e55913f68295fe1ffb323b5c9a1cbdb4c9a81bf806efa45b1a2bc`, **igual ao publicado**. A
   mascara de PID/tmp declarada no §5 faz o que diz.
5. **Os oito `sha256` publicados batem**, recalculados com a mesma normalizacao `CRLF -> LF`. A
   errata de §7.5 tambem confere: `bundle/instrucoes.md` ainda hasheia para o valor "antes"
   (`310b0ac9...`, intocado) e `manifesto-montagem.md` para o valor "depois" (`679d02a4...`).
6. **A varredura do bundle e honesta.** Refiz os 5 padroes com `rg` direto: **45 linhas
   distintas**; a ferramenta reportou as **mesmas 45** (77 = pares termo x linha), **0 descartadas**,
   e `arquivos_varridos: 51` bate com `find ... -type f | wc -l` = 51. Aqui o Achado 1 nao mordeu,
   e a nota anti-leitura-apressada de §7 ("o denominador e o bundle, nao o acervo") esta certa.
7. **Os casos anti-trapaca funcionam, como a entrega afirma.** Testei com tres mutantes de guarda:
   "recusa tudo sem correcao" -> **9/12**, pego por `guarda-nao-e-falso-positivo` **e** por
   `correcao-roda-e-conta-certo`; "recusa tudo com correcao ingenua" -> **10/12**, pego por
   `guarda-nao-e-falso-positivo`; "aprova tudo" -> **5/12**, pego pelas 5 grafias. A afirmacao de
   §6 sobre os dois casos anti-trapaca **se sustenta**.
8. **A guarda de corpus ilegivel funciona**: corpus com um `.txt` UTF-16 lanca `CORPUS_ILEGIVEL`
   em vez de devolver zero.
9. **Nada foi escrito fora da pasta.** `git status` mostra T-150 limpa; a unica sujeira e de
   T-151, de outro ator.
10. **`npm test`: 286 testes, 284 passam, 0 falham, 2 pulados.** `npm run research:preflight`:
    `PASSOU: 4962 documentos`. A entrega dizia 4956 — a diferenca sao documentos de T-151 criados
    depois, nao defeito.
11. **Ramos 1 e 2 do criterio de morte de `OP-598` respondidos corretamente**, e o ramo 2 com a
    honestidade explicita de que o denominador foi o bundle (§7 item 1). A anomalia das 77
    ocorrencias esta declarada em vez de escondida, e conferi que a leitura declarada e a certa.
12. **`conferirProcesso` faz o que diz**: nada na ferramenta roda sob shell ou pipe; o processo e
    invocado por argv e o status e lido do proprio processo, entao a mascara de pipeline nao
    existe ali. `sinalDe` classifica corretamente 134, 1536 e 130, e devolve `null` para 0, 1, 2 e
    255.

**Sobre a barra e o dono.** `T-150` nasceu de ordem direta e isso nao a poupa: `AGENTS.md` §2.5
inclui o dono. Nao suavizei nada, e registro tambem que a premissa da propria ordem que abriu a
tarefa (*"use `rg`, existe e funciona aqui"*) esta **errada como escrita** e que o executor a
corrigiu com medicao — item 2 acima. A entrega acertou contra quem a mandou, o que e o
comportamento que se quer.

---

## Oportunidades

- **OP-603** — `benchmark-busca-contexto.js` chama `spawnSync("rg")` e nao ha binario `rg` nesta
  maquina (proposta 3 do executor, confirmada por mim; a leitura de codigo foi reconferida).
- **OP-604** — o abort tem tres assinaturas e `OP-598` so registra a primeira (proposta 4,
  confirmada; as tres reproduzidas por caminho proprio nesta rodada).
- **OP-605** — quantas afirmacoes de ausencia do acervo dependem de `-i` com `-F` continua
  desconhecido (proposta 5, confirmada).
- **T-152** e **T-153** — promocao da ferramenta e clausula de `AGENTS.md` §2.10 (propostas 1 e 2,
  confirmadas). **Sequenciamento, e faz parte do parecer:** `T-152` nao deve promover
  `busca-literal.js` enquanto os Achados 1 e 2 estiverem abertos, sob pena de instalar no fluxo um
  instrumento que emite ausencia atestada falsa — que e pior que o que ele substitui.
- Achado 1 sai da pasta como oportunidade propria no ato de bloqueio desta tarefa: o padrao
  "reconferir com um segundo matcher e descartar em silencio o que ele nao casa" e generico e
  provavelmente nao esta so aqui.
