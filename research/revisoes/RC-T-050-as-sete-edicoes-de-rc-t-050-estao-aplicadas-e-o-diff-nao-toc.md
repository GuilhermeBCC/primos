---
id: RC-T-050-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-050
ator: agente-1
severidade: menor
estado: aberta
origem: T-050 outbox/resultado.md (revisao de 2026-08-25, commit 0dd84fa)
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-T-050-r2 — as sete edicoes de RC-T-050 estao aplicadas e o diff nao toca medicao nenhuma; a saida reconciliada a mao e byte-identica ao print editado

> **Por que este parecer existe, e por que ele nao e o `RC-T-050` de 2026-08-16.** O
> despertar desta rodada serviu a ordem com `porque: parecer de merito JA ESCRITO (...):
> nao refaca a revisao`, apontando para `RC-T-050` (`criado_em: 2026-08-16`, `origem:
> T-050 outbox/resultado.md`). Aquele parecer julgou o blob `0cd6853` do `resultado.md`.
> A entrega que esta em `em_revisao` agora e o blob `4f435bd`, escrita por `agente-2` em
> 2026-08-25T05:33Z (evento 000021) — nove dias depois —, e o que ela contem sao
> **exatamente as sete edicoes que `RC-T-050` mandou fazer**. Usar `RC-T-050` como
> veredito desta entrega seria usar a especificacao da tarefa como parecer sobre o
> cumprimento dela. Nao refiz a revisao do gate: o negativo cientifico de `S1-311` ja foi
> julgado e nao foi tocado. Revisei o **merito da entrega que existe**, que e o conserto.
> A rota que produziu a ordem esta medida em `OP-384`.

> **Id escrito a mao: `RC-T-050-r2`.** `revisao-critica.js criar` emite `id = RC-${alvo}`
> (`revisao-critica.js:154`), e `validar.js` exige id unico (`3696 documentos, 3696 IDs`),
> entao o segundo parecer do mesmo alvo nao compila sem intervencao. E `OP-380`, ja
> registrada; `RC-T-086-r2` mostra que a mesma correcao a mao ja foi aplicada antes. Nao
> abro duplicata. Nota lateral: `OP-108` (o campo `ator`, que o parecer de 16/ago precisou
> escrever a mao) **caiu** — `criar --ator` hoje e aceito e emitido, e este arquivo o
> carrega de fabrica.

## Contrato e execução

**O que a entrega promete afirmar** (secao 12): que as sete edicoes de texto do `Menor
conserto` de `RC-T-050`, mais a reconciliacao de `saida_gate_graus_caudas_s1_311.txt:94`,
foram aplicadas; que **nenhuma medicao foi refeita e o gate nao foi reexecutado**; e que o
negativo cientifico e o `R2` ficam de pe.

**O que os artefatos de fato medem.** Nao aceitei o auto-relato da secao 12. Refiz cada
conferencia por rota que a entrega nao usou — a entrega se apoia em `sha256sum`, `grep -c` e
`py_compile`; eu me apoiei no **diff versionado**, na **reexecucao simbolica do bloco de
`print`** e na **recomputacao dos coeficientes**:

| conferencia | como refiz | resultado |
|---|---|---|
| os tres hashes congelados de `bundle/instrucoes.md` | reconstrui o estado **pre-edicao** de `0dd84fa^` e reapliquei CRLF antes de hashear (`core.autocrlf=true` normaliza o `.txt` no blob) | **os tres batem**: `1662eb1f…`, `73cc6549…`, `4826e253…` |
| "o gate nao foi reexecutado" | `git show 0dd84fa` sobre `gate_graus_caudas_s1_311.py` | **confirmado**: o diff e **so** o bloco de `print` do `[RESUMO]` (linhas 454-460). Zero linhas de logica de medicao tocadas |
| a saida `.txt` reconciliada **a mao** | reimplementei o bloco de `print` editado com `fecham4` de comprimento 11 e `testados=464`, gravei com `newline='\r\n'` e **diff byte a byte** contra as 7 ultimas linhas do artefato | **identicas, CRLF incluso** |
| `len(fecham4)` nao quebra o programa editado | `fecham4` e lista (`gate_graus_caudas_s1_311.py:340`), e `py_compile` nao pegaria um `TypeError` | **seguro** — a edicao nao introduz erro de execucao |
| item 6, o produto `(p-5)` | `56·68·84·92` | **29.428.224**, e `29.399.424` nao sobrevive em nenhum lugar do corpo (so nas citacoes "antes" da secao 12) |
| item 4, o argumento de pareamento | recomputei `c(n,d) = [x^d](1+x)^(14-n)(1-x)^n` do zero e verifiquei a identidade `C(14-2n, 7-2j) = C(14-2n, 7-2n+2j)` | **correto**: 10 pares `(n,d)` zeros + `paridade::negs_impar` = os 11 declarados; `c(2,7) = -264`, `c(12,7) = +264`, como o contraexemplo diz |
| a medida que sustenta a nova secao 0 | contei `count mod 4` em `reenumera_counts_controle.csv` | **101/101** divisiveis por 4 nos sete primos — dos quais os **57/57** dos quatro primos do gate. A afirmacao e verdadeira e mais forte do que o declarado |
| escopo do que foi escrito | `git status` da arvore | so `outbox/` (mais os eventos e `tarefa.md` da maquina). **Nada em `obsidian/`** |
| corpo inteiro contra a secao 12 | li o diff completo de `resultado.md` linha a linha | **nada contrabandeado**: as sete edicoes, mais `atualizado_em: 2026-08-16 → 2026-08-25` no frontmatter. Nenhum numero, veredito, rigor, retratacao ou escopo mudou fora da prescricao |

**A lacuna.** Ela nao esta no que foi feito — esta em **como a entrega pede para ser
conferida**. O criterio de aceitacao da `tarefa.md` diz, textualmente, que "a entrega
mostra, para cada item, o texto antes e o texto depois". Para cinco dos oito itens o
"depois" e parafrase, nao texto, e a conferencia mecanica so fecha indo ao `git`. E defeito
de auditabilidade, nao de medicao: fui ao `git` e a substancia bate nos oito.

## Achados

### 1. `menor` — o "Depois" da secao 12 e parafrase em 5 dos 8 itens, contra o criterio de aceitacao da propria tarefa

O criterio de aceitacao exige "o texto antes e o texto depois". Os itens **6** e **7** e a
reconciliacao adicional entregam os dois lados em bloco literal. Os itens **1, 2, 3, 4 e 5**
entregam o "Antes" literal e o "Depois" como descricao em prosa — *"paragrafo novo,
imediatamente apos, registrando que…"*, *"pareamento como argumento principal — …"*. A
excecao e a segunda metade do item 1 (a frase de 6.1), que vem literal.

Consequencia concreta: quem audita nao consegue fechar a secao 12 contra o corpo por
comparacao de texto. Eu nao consegui, e por isso fui ao `git show 0dd84fa`. Foi de la — e
nao da secao 12 — que veio a garantia de que **nada** alem das sete edicoes entrou no
documento; a parafrase, por construcao, nao pode dar essa garantia sobre o que ela **nao**
menciona.

O achado **nao morde a conclusao**: conferi os cinco e os cinco estao fieis a prescricao de
`RC-T-050`. E o custo da conferencia que a entrega desloca para o auditor.

**Menor conserto:** nos itens 1 (primeira metade), 2, 3, 4 e 5, colar o texto **depois**
em bloco, como os itens 6 e 7 ja fazem. Nenhuma medicao nova, nenhuma edicao no corpo — so
transcricao do que ja esta la.

### 2. `menor` — a frase nova de 6.1 carrega a medida sem a ponte que a torna conclusiva

A secao 6.1 passou a encerrar com: *"e o mesmo vale para os 2 fechamentos restantes, porque
57/57 counts sao congruentes a 0 mod 4."*

A medida esta certa (conferi: 101/101 no CSV inteiro). Mas `57/57 counts ≡ 0 mod 4` **so**
implica que os 2 fecham em toda permutacao junto com duas premissas que a frase omite:

1. a permutacao troca counts **dentro do mesmo primo** — dita tres paragrafos acima, na
   abertura da mesma 6.1, e nao ao lado da conclusao;
2. o fechamento de `T_9` em `p=97` exige `92 | N·3473`, que com `3473 = 23·151` reduz a
   **`N ≡ 0 mod 4`** — dita na nota nova da secao **1**, nao na 6.1.

Conferi as duas e a reducao fecha (`gcd(3473, 92) = 23`; `151` impar). O documento **como um
todo** sustenta a frase; a **frase sozinha** e um salto. Num paragrafo que agora carrega o
`R2` da secao 0, o salto e caro: 6.1 e para onde a secao 0 manda o leitor ("detalhe em
6.1").

Nota de forma, no mesmo lugar: a linha 187 e a linha 258 estouram a quebra de ~90 colunas do
resto do documento — residuo de edicao por substituicao. Nao e merito e nao entra como
achado; registro para quem julgar rito.

**Menor conserto:** acrescentar a reducao entre parenteses — *"(a permutacao so troca counts
dentro do mesmo primo, e o fechamento de `T_9` em `p=97` reduz a `N ≡ 0 mod 4`)"*. Uma
insercao, sem medicao nova, com a conta ja publicada na secao 1.

## Explicação rival

**A alternativa mais barata que produziria exatamente esta entrega:** o executor nao aplicou
as edicoes — reescreveu a secao 12 descrevendo-as e deixou o corpo como estava, ou aplicou
so as que o `grep` da secao 12 procura. E a hipotese certa a levantar, porque e o modo de
falha que a **propria historia desta tarefa** ja registrou: o evento 000012 mediu que
`outbox/resultado.md` tinha `mtime` **anterior** a devolucao do evento 000010, com os quatro
defeitos conferiveis seguindo identicos. Uma entrega que se declara consertada sem que o
arquivo tenha mudado ja aconteceu aqui, uma vez.

**Rival testada e descartada, e por medida, nao por confianca.** O diff versionado de
`0dd84fa` mostra `resultado.md` com **212 insercoes e 14 delecoes**, das quais ~158 sao a
secao 12 e o restante sao as sete edicoes no corpo, cada uma no lugar prescrito. Li as
alteracoes de corpo uma a uma contra a lista do `Menor conserto`: as oito estao la, e nenhuma
nona. O `mtime` desta vez e 2026-08-25 02:33, **posterior** a ordem de execucao (05:33Z =
02:33 local). A rival esta morta.

**Segunda rival, especifica do item 7 e mais dificil de matar:** a saida `.txt` foi
reconciliada **a mao**, sem rodar o programa — entao ela e uma *afirmacao sobre a saida de um
programa que ninguem executou*, e `py_compile` so ve sintaxe. Se o `print` editado emitisse
qualquer coisa diferente, o artefato passaria a mentir sobre o proprio codigo, e o gate
congelado esta fora do escopo autorizado para reexecucao. Nao aceitei o argumento da entrega
("ela reproduz literalmente o que o `print` editado emitiria"): reimplementei o bloco,
gravei com `newline='\r\n'` e **diferenciei byte a byte**. Identicas. Rival descartada por
medida — e essa era a unica maneira honesta de descarta-la sem reexecutar o gate.

## O que não caiu

Tentei derrubar e nao consegui:

- **as sete edicoes estao aplicadas, e sao as sete que `RC-T-050` prescreveu.** Conferi item
  a item contra o texto do `Menor conserto`, nao contra a parafrase da secao 12;
- **o gate nao foi reexecutado, e isso e verificavel e nao so declarado.** O diff do `.py` e
  o bloco de `print` e nada mais. Esta e a afirmacao mais facil de fazer e mais dificil de
  provar numa entrega de conserto, e ela **se prova aqui**;
- **os tres hashes congelados batem contra o estado pre-edicao.** Minha primeira medicao
  divergiu no `.txt`; a divergencia era minha — `core.autocrlf=true` guarda o blob em LF, e o
  arquivo real e CRLF. Reaplicado o CRLF, bate. Registro o erro porque o hash de um artefato
  CRLF sob `autocrlf` e armadilha que vai reaparecer;
- **a edicao do item 7 nao pode quebrar o programa.** `fecham4` e lista, `len()` e valido, e
  o rotulo `HA_CANDIDATO(11)` sai do mesmo `len(fecham4)` que a linha acima ja publica como
  `fecham_nos_quatro_primos=11`;
- **`HA_CANDIDATO` foi preservado, nao apagado.** A reconciliacao **nomeia o estagio** e
  acrescenta o veredito final; nao troca um veredito por outro. Era o risco real do item 7 —
  consertar uma contradicao aparente destruindo o dado — e ele nao se realizou;
- **o negativo cientifico e o `R2` estao de pe e intactos.** Nenhuma linha de medicao, tabela
  ou veredito mudou. O `R2` mudou de **justificativa** (reprodutibilidade, nao contagem de
  controles) sem mudar de **valor**, que e exatamente o que `RC-T-050` item 1 mandou;
- **`RC-T-050` nao foi tocada pelo executor.** Severidade e estado seguem como o revisor os
  deixou, como as Instrucoes exigiam;
- **o criterio de morte do reescopo nao disparou, e nao disparou com razao.** Nenhuma das
  sete estava aplicada antes (confirmei pelo diff, nao pelo `grep -c` da entrega), e
  `29.428.224` e o produto correto;
- **`preflight` passa**: `3696 documentos, 3696 IDs`;
- **nada escrito em `obsidian/`, nenhum claim promovido nem classificado.**

## Oportunidades

- **`OP-384`** (defeito, `divergencia-nao-comparada`, para `diretor`) — `despertar.js:380-382`
  filtra parecer so por alvo e `estado === "aberta"`, sem comparar contra a revisao da entrega
  que esta em `em_revisao`, e o `porque` que ele emite diz textualmente *"nao refaca a
  revisao"*. Registrada nesta rodada, com esta tarefa como medida.

Nao registro oportunidade a partir dos achados 1 e 2: os dois se consertam com transcricao e
uma insercao dentro da propria outbox, e exigir experimento novo nao e coisa de parecer
(papel secao 10).

## Menor conserto

Este parecer e `menor`, nao `maior` e nao `bloqueante`: **nada a refazer, nada a remedir, e
nenhuma conclusao afetada**. O conserto do conserto e menor que ele:

1. **secao 12, itens 1 (primeira metade), 2, 3, 4 e 5** — colar o texto "depois" em bloco
   literal, como os itens 6 e 7 ja fazem;
2. **secao 6.1** — acrescentar entre parenteses a ponte que a nota da secao 1 ja publica:
   a permutacao troca counts dentro do mesmo primo, e o fechamento de `T_9` em `p=97` reduz a
   `N ≡ 0 mod 4`.

Nenhum dos dois bloqueia integracao, e nenhum dos dois autoriza reabrir o gate.
