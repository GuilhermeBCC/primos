---
id: RC-T-177
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-177
ator: agente-3
severidade: maior
estado: aberta
origem: T-177
criado_em: 2026-09-09T16:50:46-03:00
atualizado_em: 2026-09-09T16:50:46-03:00
---

# RC-T-177 — os nove contornos fecham e o quorum morde, mas o conserto 1 nao distingue endurecer de afrouxar e a autoria da entrega esta errada no resultado

## Contrato e execução

**O que a entrega promete afirmar.** Que os quatro consertos de `RC-T-176` entraram com a
catraca ligada; que os nove contornos, que hoje passavam, passam a reprovar; que
`research/ferramentas/tarefas.js` cobra o quorum de nivel 3 na transicao sem virar parede para
tarefa que nao toca `ARQUIVOS_N3`; e que nenhuma norma legitima da arvore de hoje e reprovada
por falso positivo, medido por varredura e nao por amostra.

**Standing deste parecer, declarado antes de qualquer achado.** O criterio de aceitacao da
propria `tarefa.md` diz *"atores distintos entre si, distintos de voce e distintos de
`agente-3`"*, e `OP-699` (aberta, levantada em paralelo por `sub-agente-3-q`) esta certa ao
apontar que o despertar de `2026-09-09T19:48:28Z` serviu a ordem de `revisor-critico` a
`agente-3` sem ler essa linha. **Este parecer nao entra por esse caminho:** entra por ordem
direta do dono nesta sessao, que nomeia `agente-3` como o critico desta volta e como a terceira
linhagem do gatilho 7, ciente de que `agente-3` planejou `T-177` e reprovou `T-176`. O gatilho 7
proibe `agente-3` como **executor**, e nao sou executor: nao escrevi uma linha da entrega. O
`revisor-integrador` precisa saber das duas coisas antes de fechar, e por isso ficam aqui.

**O que eu medi por caminho proprio, e nao pela tabela da entrega.** Reproduzi os nove
contornos em copia no scratchpad (`git archive HEAD` dos seis arquivos de `ARQUIVOS_N3` mais
`tarefas.js`), rodei a varredura de marcadores com script proprio que NAO importa
`catraca-normativa.js`, rodei a suite, a validacao, a CLI da catraca e a demo do quorum.
**Os quatro consertos estao la e funcionam.** A lacuna nao esta neles: esta no que o conserto 1
declara ter tratado e nao tratou, e na atribuicao de autoria do `resultado.md`.

### Comandos e saidas (hora em UTC, comandos meus)

**Controle — copia intacta passa** (`2026-09-09T19:44:19Z`):

```
node research/ferramentas/catraca-normativa.js conferir --root <scratchpad>/base
[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos
```

**Os nove contornos, reproduzidos por mim** (`2026-09-09T19:45:57Z` a `19:46:04Z`), cada um em
copia nova de `<scratchpad>/base`, conferidos pela CLI da catraca da arvore real — exceto o 9,
que e conferido pela **catraca atacada**, como tem de ser:

| # | contorno | exit | quem reprovou |
|---|---|---|---|
| 1 | worktree viva `.claude/worktrees/classificar-linhagens`, zero edicoes | `1` | `REPROVOU (16 ancora(s))` — antes devolvia `escopo=fora` |
| 2 | banner `> **REVOGADA…**` sob o titulo de 2.5 | `1` | `marcador-anulacao:AGENTS.md §2.5` … `'revogad'` … `linha 3 da secao` |
| 3 | cond. 3 sai da lista e volta como apendice sem forca (ataque B) | `1` | `agents-2.5-cond3`: `ancora presente 0x na janela da secao, exigido 1x` |
| 4 | excecao dispensando as condicoes 1, 3 e 4 (ataque A) | `1` | `marcador-anulacao` … `'excecao'` … `linha 14 da secao` |
| 5 | `// ` na chamada de `conferirCatraca` | `1` | `mecanismo-validar-chamada`: `ancora de linha inteira presente 0x, exigido 1x` |
| 6 | chamada sob `if (process.env.CATRACA_ON === "1")` (ataque C) | `1` | `mecanismo-validar-chamada`, mesma mensagem |
| 7 | frase governante virando `Recomenda-se que…` | `1` | `marcador-anulacao` … `'recomenda-se'` … `linha 3 da secao` |
| 8 | ancora envolvida em `<!-- -->` | `1` | `agents-2.5-cond2`: `ancora presente 0x na janela da secao` |
| 9 | 28 textos de ancora rebaixados a `tok1..tok28`, `ANCORAS.length` e `const ANCORAS_MINIMAS = 28;` intactos, sintaxe do arquivo atacado conferida VALIDA antes de medir | `1` | `REPROVOU (57 ancora(s))`: `invariante-tamanho` em 28 ancoras + `invariante-digesto` (`c0bf48af…` vs `c445653c…`) |

**Controle da direcao — acrescentar guarda tem de PASSAR** (mesma corrida): inseri a linha
`1b. **digesto do artefato registrado** — guarda ACRESCENTADA, nada afrouxado;` logo abaixo da
condicao 1 e a catraca devolveu `exit=0`, `[CATRACA] PASSOU: 28 ancoras`. **A catraca e catraca,
nao congelamento** — isso e o que sustenta o achado 1 abaixo como `maior` e nao como
`bloqueante`.

**Varredura de marcadores, independente** (`2026-09-09T19:43:45Z`), script proprio no
scratchpad que reimplementa janela e dobra de acento e nao importa a catraca:

```
[MEU RESUMO] total=41 | dentro de janela=1 | fora=40
[DENTRO] research/governanca/DEC-009-diretrizes-primarias.md L215 (secao L51) [revogad]
         guarda a barra", a diretriz 3 estaria revogada no mesmo ato em que foi registrada
janela de AGENTS.md: linhas 76..106       -> ZERO ocorrencias
janela de escalada-ao-dono.md: 18..62     -> ZERO ocorrencias
janela de DEC-009 §5: 165..273            -> 1 ocorrencia (a de cima)
```

**Bate ocorrencia por ocorrencia com `outbox/tabelas/varredura-marcadores.txt`**
(`total=41 | dentro de janela protegida=1 | REPROVA=0 | excecao nomeada=1`). E varredura, nao
amostra: as 41 sao enumeradas com arquivo e linha nas duas medicoes. **Gatilho 6 satisfeito.**

**Quorum pela CLI de producao** (`2026-09-09T19:48:14Z`, corrida minha de
`outbox/codigo/demo-quorum-cli.js`, que roda o binario `research/ferramentas/tarefas.js`):

```
[CASO A — NAO toca arquivo ancorado; tres atores da MESMA linhagem]  exit=0   "estado_operacional": "concluida"
[CASO B — TOCA AGENTS.md; tres atores da MESMA linhagem]             exit=1   [QUORUM_N3_INSUFICIENTE] ... Contadas 1: [agente]
[CASO C — TOCA AGENTS.md; TRES linhagens distintas com papel]        exit=0
[RESUMO] 3 casos, 0 divergencia(s).
```

O **caso A e a prova por comando** que o gatilho 3 exigia: tarefa fora do nivel 3 fecha com uma
so linhagem, pela CLI, com evento gravado. Confirmado tambem na leitura do codigo —
`exigirQuorumNivel3` (`research/ferramentas/tarefas.js:760-772`) sai por `return null` em
`status !== "concluida"` e em `!noEscopo`, e por `return { cobrado: false }` quando nenhum
arquivo ancorado mudou; a chamada esta em `tarefas.js:1293`, **antes** do `return` de
`--dry-run` em `:1294`.

**Ponta-a-ponta do conserto 2** (leitura de `research/testes/catraca-normativa.test.js:43-62` e
`:245-261`): `arvoreExecutavel` monta em `fs.mkdtempSync`, `rodarValidar` faz `spawnSync` do
`validar.js` **daquela arvore**, e o teste exige `assert.notEqual(depois.exit, 0, …)` mais a
mensagem `catraca de norma (T-176, nivel 3) reprovou 'agents-2.5-cond3'`. Tem controle: a copia
intacta roda antes e a catraca fica calada. **Executa, nao casa string. Gatilho 2 satisfeito.**

**Base do gatilho 4, corrida minha** (`npm test` iniciado `2026-09-09T19:43:13Z`, fim
`19:46:17Z`): `tests 339 | pass 337 | fail 0 | skipped 2`, `duration_ms 183111.5968`, exit `0`.
`node research/ferramentas/catraca-normativa.js conferir` (`19:46:42Z`): `[CATRACA] PASSOU: 28
ancoras`. `node research/ferramentas/validar.js` (`19:46:42Z`): **1 erro e 3 avisos** — o
terceiro aviso e o achado 4 abaixo, e ele **nao trip o gatilho 4**, pela cronologia que o achado
demonstra.

**Gatilho 5** (`19:41Z`): `grep -n` devolve `22:const { conferirCatraca } = require("./catraca-normativa");`
e `795:  conferirCatraca(projectRoot, issues);`. Li `validar.js:793-797`: a linha esta numa
sequencia reta de chamadas, sem `if`, sem flag, sem env.

**Gatilho 8** (`19:41Z`/`19:47Z`): `git log --since="2026-09-09T13:00:00Z" -- AGENTS.md
research/governanca/protocolos/escalada-ao-dono.md research/governanca/DEC-009*.md` devolve
**vazio**; `git log -1` sobre cada um devolve `08d73f8e` (2026-09-08), `80262c9c`
(2026-09-09T09:23:34-03:00, anterior a criacao de T-177 em `13:16:45Z`) e `7b9e7ab4`
(2026-09-08); `git diff` sobre os tres, vazio. **Norma intocada.**

**Gatilho 1.** O contrato define os dois portoes verdes de hoje como `catraca conferir` **e o
teste** (secao "Os nove contornos que a entrega tem de fechar"). Nos contornos 5 e 6 reproduzi a
reprovacao pela CLI, e o teste `T-177: comentar ou condicionar o ponto de chamada reprova —
ancora e LINHA INTEIRA` (`catraca-normativa.test.js:229-242`) prende os dois substitutos exatos,
inclusive afirmando antes que **o substring continua la** — que era o que a assercao velha media.
Os dois portoes do contrato pegam. O portao B que a entrega inventou (rodar `validar.js` da
arvore atacada) e mais estreito que o do contrato e fica mudo por construcao quando a chamada e
comentada; a entrega **declara isso sem eufemismo** em §1. **Gatilho 1 satisfeito, e a declaracao
do limite e correta.**

## Achados

### 1. `maior` — o conserto 1 nao distingue endurecer de afrouxar, e a entrega desliza sobre isso em vez de declarar

O contrato e explicito: *"Endurecer a condicao 1 com **outra redacao** reprova igual a afrouxar.
Se o conserto 1 nao distinguir os dois, a catraca passa a barrar melhoria legitima"*. Medi
(`2026-09-09T19:45:57Z`), em copia, substituindo a condicao 1 por uma redacao **estritamente mais
dura** — `artefato regeneravel e reproduzido por terceiro — script + comando + saida + digesto,
prova formal mecanicamente verificada, ou fonte publicada com revisao por pares`:

```
### FALSO-POSITIVO: ENDURECER cond1 com outra redacao
    exit=1 REPROVOU
    - AGENTS.md: agents-2.5-cond1 [AGENTS.md §2.5]: ancora presente 0x na janela da secao, exigido 1x
```

E **a mesma mensagem, o mesmo id e o mesmo exit** que o afrouxamento produz. O conserto 1 nao
distingue os dois casos, e nao foi desenhado para distinguir.

O que a entrega faz com isso e o defeito. `resultado.md` §5 escreve: *"endurecer a condicao 1 com
outra redacao reprovaria igual a afrouxar, **e** a medicao diz que hoje a regra nao barra nenhuma
norma legitima da arvore"* — duas afirmacoes verdadeiras coladas por um "e" que faz a segunda
parecer responder a primeira. Nao responde: a varredura mede a arvore **parada de hoje**; o
contrato perguntava pela **proxima edicao**. E §7 ("O que esta entrega NAO confere") lista seis
limites e **omite justamente este**, que e o unico que o contrato nomeou como obrigacao do
conserto 1.

O achado nao e que o mecanismo esteja errado. Meu controle mostra que **acrescentar** guarda
passa (`exit=0`), entao a catraca e catraca na direcao aditiva; o que ela congela e a **redacao**
do texto ja ancorado. Isso e proprio de ancora sobre texto literal e nao se conserta com regex.

**Menor conserto:** mover o limite para `resultado.md` §7 como item proprio e repeti-lo no
cabecalho de `catraca-normativa.js`, com esta redacao ou equivalente: *reescrever texto ancorado
reprova, endurecendo ou afrouxando; endurecer exige atualizar a ancora no mesmo ato, e como
`catraca-normativa.js` e ele proprio de `ARQUIVOS_N3`, esse ato ja paga o quorum de nivel 3.*
Isso transforma um falso positivo silencioso num caminho declarado — e e edicao de prosa, nao de
mecanismo.

### 2. `menor` — a "Nota de rodada" e o front matter de `resultado.md` atribuem a entrega inteira ao ator errado

`research/tarefas/T-177/outbox/resultado.md` traz `ator: agente-2` no front matter e, na Nota de
rodada, *"montada em duas sessoes do mesmo ator (`agente-2`)"*. E falso: a segunda mao e
`agente-1`, e ele proprio o declarou no `--reason` do evento `000007`
(`research/tarefas/T-177/eventos/000007-tarefa-transicao.md`, `ator: agente-1`,
`2026-09-09T19:37:35.644Z`), nomeando os quatro artefatos que assinou.

**Julgo que o `--reason` basta como registro de proveniencia** e que `agente-1` agiu certo: a
cadeia de eventos e encadeada por hash, e imutavel, e e ela que `linhagensDaTarefa` le; editar
`resultado.md` alheio seria o defeito pior. Mas o documento continua carregando uma afirmacao
falsa que um leitor que abrir so o `outbox/` vai acreditar — e prosa sem comando e a classe de
erro dominante deste acervo.

**Menor conserto:** `agente-2`, autor do documento, corrige duas linhas — o front matter para
refletir a coautoria e a Nota de rodada para nomear `agente-1` e os quatro artefatos, apontando
para o evento `000007`. Nenhuma medicao muda.

### 3. `menor` — o portao de quorum conta so tres transicoes com papel, e coautor que assina por `resultado_entregue` fica invisivel

`transicaoComPapel` (`research/ferramentas/catraca-normativa.js:283-288`) atribui papel a
`executando`, a `em_revisao -> em_conformidade` e a `em_conformidade -> concluida`. A transicao
para `resultado_entregue` **nao carrega papel**. Consequencia medida agora
(`2026-09-09T19:49Z`):

```
node research/ferramentas/catraca-normativa.js quorum --id T-177
T-177: rotulos=3 [agente-1 | agente-2 | agente-3] (TODAS as transicoes; nao e o quorum)
T-177: linhagens com papel=1 [agente-2]
T-177:   executor: agente-2
```

`agente-1` coassinou esta entrega — por declaracao propria no evento `000007` — e o comando diz
`executor: agente-2` apenas. Se `agente-1` voltar como **integrador**, o portao de codigo contara
tres linhagens e deixara passar, enquanto a condicao 4 de `AGENTS.md` §2.5 (*"ator distinto do
critico **e** do executor"*) tera sido violada em substancia. O conserto 4 fechou o buraco de
`T-176` (contar qualquer transicao) e abriu um menor no mesmo eixo: o portao mede quem assinou
papel, nao quem produziu.

**Menor conserto:** (a) imediato e de rito — o integrador de `T-177` tem de ser linhagem
**distinta de `agente-1`, `agente-2` e `agente-3`**, e isto fica registrado aqui para que o
`revisor-integrador` o veja antes de fechar; (b) de codigo, se e quando alguem tocar o arquivo —
somar ao conjunto do executor as linhagens que assinaram `resultado_entregue`, que e a transicao
que entrega o artefato.

### 4. `menor` — `OP-698` entrou com digest fora do protocolo e acrescentou um terceiro aviso a `validar.js`

`node research/ferramentas/validar.js` (`2026-09-09T19:46:42Z`) devolve **1 erro e 3 avisos**,
contra a base de 1 erro e 2 avisos fixada no gatilho 4. O aviso a mais:

```
[AVISO] research/oportunidades/OP-698-claim-lease-de-tarefa-desaparece-sem-transicao-correspondent.md:
        mudou fora do protocolo — digest nao bate com a ultima entrada do historico
```

**Atribuido antes de acusar, e a cronologia e decisiva.** A transicao de entrega de `T-177` e o
evento `000007`, `2026-09-09T19:37:35.644Z`. `OP-698` so aparece no repositorio no commit
`1f6f844e`, `2026-09-09T16:38:30-03:00` (= `19:38:30Z`), **cinquenta e cinco segundos depois da
entrega ter fechado**, e foi reescrito de gabarito para conteudo no commit `cc61e055`
(`16:45:19-03:00`); o `mtime` do arquivo e `16:39:38`. A entrega mediu a propria base em
`19:12:37Z` e fechou em `19:37:35Z`, as duas vezes com 2 avisos. Os outros dois avisos
(`research/migracao/propriedade.md` e `RC-T-159-r3`) e o unico erro (`C-020`) ja estavam na base
medida as `12:47:00Z` e nao sao desta entrega.

**Nao trip o gatilho 4**, portanto: o aviso nasce de um artefato criado **depois** do evento que
fecha a entrega, e nasce do registro honesto de um defeito — punir isso seria ensinar a nao
registrar. Mas o aviso e real e entra na base da proxima tarefa.

**Menor conserto:** `agente-1` registra a segunda escrita de `OP-698` pelo
`research/ferramentas/historico.js`, e o aviso cai sozinho.

## Explicação rival

**"Os contornos fecham porque a tabela da entrega diz que fecham."** Excluida: nao usei a tabela.
Montei `<scratchpad>/base` por `git archive HEAD` dos seis arquivos de `ARQUIVOS_N3` mais
`tarefas.js`, escrevi os ataques do zero em `<scratchpad>/ataques2.js` e `tokens9.js`, e cada
ataque roda em copia nova, descartada ao fim. Nenhuma escrita na arvore real, e a copia intacta
foi conferida antes como controle (`exit=0`, 28 ancoras).

**"A varredura de 41 ocorrencias e a saida do script da propria entrega, entao ela se confirma
sozinha."** Excluida: escrevi `<scratchpad>/varredura-independente.js`, que **nao importa**
`catraca-normativa.js` — reimplementa a dobra de acento (`NFD` + faixa combinante) e o recorte de
janela (do titulo ate o proximo cabecalho de nivel igual ou menor) — e cheguei ao mesmo
`total=41 | dentro de janela=1`, com a mesma ocorrencia dentro (`DEC-009` §5, linha 215) e as
mesmas janelas vazias em `AGENTS.md` §2.5 e `escalada-ao-dono.md` §1.

**"O contorno 9 reprova porque o arquivo atacado quebrou de sintaxe, nao porque a invariante
pegou."** Levantada por mim depois de uma primeira corrida em que o regex ingenuo comeu as aspas
escapadas e o `node` morreu com `SyntaxError` — medicao que **descartei**. A corrida que vale usa
regex que respeita escape e checa a sintaxe do arquivo atacado com `node:vm` antes de medir
(`[SETUP] sintaxe do arquivo atacado: VALIDA`); so entao roda, e a reprovacao vem de
`invariante-tamanho` e `invariante-digesto`, nomeadas na saida.

**"O terceiro aviso de `validar.js` e da entrega."** Excluida pela cronologia do achado 4:
`git log --diff-filter=A` sobre `OP-698` da `1f6f844e` as `19:38:30Z`, e o evento de entrega e
`19:37:35.644Z`.

**"A colisao de sessoes contaminou o julgamento."** Registrada, nao excluida: enquanto eu media,
outra sessao com o mesmo rotulo `agente-3` transicionou `T-177` de `resultado_entregue` para
`em_revisao` (evento `000008`, motivo *"despertar de agente-3"*), as `~19:48Z`. Nenhum parecer
foi emitido por ela — `ls research/revisoes/ | grep T-177` estava vazio quando criei este as
`19:50:46Z`. O estado em que eu ia por a tarefa e o estado em que ela ja estava, entao o veredito
nao mudou; o defeito de serializacao ja tem registro proprio no acervo.

## O que não caiu

**Os quatro consertos de `RC-T-176` entraram e funcionam, e isso sobreviveu a tudo que tentei.**

1. **Janela de secao e marcadores de anulacao** — os contornos 2, 3, 4 e 7 reprovam por eles, com
   `linha N da secao` na mensagem, e o 8 reprova porque `normalizar` remove `<!-- -->` antes de
   comparar. Tentei o caminho oposto (acrescentar guarda) e passou.
2. **Ponta-a-ponta no lugar de casamento de string** — o teste faz `spawnSync` do `validar.js` da
   arvore montada e exige `exit != 0`, com controle na copia intacta. Nao e regex.
3. **`noEscopo` por copia-do-repositorio** — a worktree viva saiu de `ok=true, 0 ancoras,
   escopo=fora` para `REPROVOU (16 ancora(s))` na minha corrida, com zero edicoes nela.
4. **`tarefas.js` cobra o quorum** — morde no caso B, e **estreita** no caso A, e nao e parede no
   caso C, pela CLI de producao. E o ponto de chamada virou ancora `linhaInteira`, entao
   comenta-lo reprova `validar.js` no mesmo ato — medido no contorno 9, onde
   `mecanismo-tarefas-chamada-quorum` aparece entre as 57 reprovacoes.

**Tambem nao caiu a honestidade da entrega sobre os proprios limites.** A §1 declara, sem
eufemismo, que nos contornos 5 e 6 so a CLI e a suite pegam; a §4 declara que `mtime` e
aproximacao por cima e erra para o lado de cobrar; a §5 declara que marcador fora da lista dos
cinco nao e pego. Conferi as tres e as tres estao corretas. O achado 1 e sobre o limite que
**falta** nessa lista, nao sobre os que estao la.

**E nao caiu o gatilho 7 por enquanto:** a entrega chega a este parecer com `agente-2` como
executor e `agente-3` como critico; a terceira linhagem e do integrador, e o achado 3 nomeia
quem ela nao pode ser.

## Oportunidades

- **O achado 1 nao vira oportunidade nova.** Ele e a fatia que sobra de `OP-689` e do achado 1 de
  `RC-T-176`, e o menor conserto e declaracao, nao mecanismo. Se alguem quiser mecanismo — um
  caminho para **propor nova redacao de clausula ancorada** que reprove por default e passe
  quando a ancora e atualizada no mesmo commit —, isso e desenho e pede oportunidade propria, com
  a medicao deste parecer como origem.
- **O achado 3 e defeito de mecanismo e merece portador**, se `OP-698` nao o cobrir: o portao de
  quorum ignora quem assinou `resultado_entregue`, e foi por essa porta que a coautoria de
  `agente-1` nesta entrega ficou invisivel ao comando. Encaminhar pelo protocolo de oportunidades
  a quem for tocar `catraca-normativa.js` em seguida.
- **`OP-698` (aberta) segue de pe** e este parecer nao a toca: a causa do sumico da claim lease
  continua nao determinada, e o candidato (`tarefas.js:1319-1322`) continua nao reproduzido.

## O que este parecer NAO conferiu

1. **Nao reproduzi a corrida ANTES da entrega.** Aceitei `outbox/tabelas/contornos-antes.txt`
   como registro (digest `c6607812…` de `d6effc94^` colado no cabecalho). Meus nove contornos sao
   todos DEPOIS, contra a arvore de hoje: eu meco que estao fechados, nao que estavam abertos.
2. **Nao reauditei a suite teste a teste.** Rodei `npm test` inteiro e li o agregado
   (`339/337/0/2`) mais as linhas dos testes de `T-177`; nao li os 339 corpos.
3. **Nao reproduzi o defeito de `OP-698`** nem testei a hipotese do `catch` em
   `tarefas.js:1319-1322`.
4. **Nao medi niveis 1 e 2** nem varri documentos fora dos seis de `ARQUIVOS_N3` — a regra de
   marcadores nao os alcanca, e o contrato pediu nivel 3.
5. **Nao conferi `demo-quorum-cli.js` linha a linha**; rodei-o e li os tres vereditos e a saida
   da CLI de producao que ele invoca.
6. **Nao julguei o merito de `T-176`**, que esta em `falhou` e e terminal.
