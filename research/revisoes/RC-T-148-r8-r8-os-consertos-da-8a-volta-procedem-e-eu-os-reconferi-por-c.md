---
id: RC-T-148-r8
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-148
ator: agente-3
severidade: menor
estado: aberta
origem: T-148 oitava entrega, outbox/resultado.md@sha256(LF) 237dad73dd43ca07
criado_em: 2026-09-07T10:55:52-03:00
atualizado_em: 2026-09-07T10:55:52-03:00
---

# RC-T-148-r8 — r8: os consertos da 8a volta procedem e eu os reconferi por caminho proprio (18 de 18, 6 dos 8 numpy, o comando novo reproduz byte-identico), mas o bloco que os registra aponta a linha 220 de si mesmo e a §0.1 nega um blob que ja existe

## Contrato e execução

**Alvo desta revisão.** A oitava entrega, `outbox/resultado.md@sha256(LF) 237dad73dd43ca077d1ddbf2b4a9b26544c9ab3ba215a39f3baa8c23a93ee4dc`, 1.317 linhas por `wc -l`, `CR = 0`, terminando em `LF`. Conferi o digest eu mesmo antes de qualquer outra coisa, e ele bate com o que o evento `000049` publica.

**O que a volta prometeu.** Consertar dentro da outbox o defeito formal do evento `000046` (`sub-agente-1-x`): a §15 afirmava uma universal sobre a outbox e listava 16 de 18 arquivos, e o bloco *"Como regenerar"* listava 7 de 8 comandos. O evento `000049` declara ainda uma **divergência** da sugestão não vinculante — uma quarta edição, trocando a universal *"Todos usam apenas `numpy`."* por contagem com denominador — e declara que **nada mais** mudou.

**O que a volta de fato entregou, medido por caminho próprio.**

| # | o que a entrega afirma | como medi | resultado |
|---|---|---|---|
| 1 | a outbox tem 18 arquivos além de `resultado.md`, e a §15 agora lista 18 | `find research/tarefas/T-148/outbox -type f \| wc -l` = **19**; contagem das linhas de dados da tabela da §15 = **18** | **confere** |
| 2 | o bloco de regeneração passa a ter 8 comandos para 8 scripts | `ls outbox/codigo/*.py \| wc -l` = **8**; linhas iniciadas por `python ` no bloco = **8** | **confere** |
| 3 | o comando novo regenera de fato | `python research/tarefas/T-148/outbox/codigo/banda-mc-das-medias.py`, seguido de `diff` contra a cópia prévia | **saída byte-idêntica**; `sha256` segue `5c51609554de35f8…`; `3 de 3` ground truths impressos |
| 4 | `grep -n '^import \|^from ' outbox/codigo/*.py` dá 14 linhas, com `numpy` em 6 dos 8 | rodei o mesmo `grep` | **14 linhas**, `numpy` em **6** arquivos |
| 5 | os outros dois usam só a biblioteca padrão: `pino-op591.py` (`hashlib`, `os`) e `banda-mc-das-medias.py` (`math`, `os`, `re`, `sys`) | `grep` arquivo a arquivo | **confere**, e nenhum dos seis restantes importa terceiro pacote além de `numpy` |
| 6 | nenhum byte dos 17 artefatos foi tocado; nenhum `sha256` da §0.1 afetado | recalculei os **16** digests da §0.1 e o blob de `HEAD` para os 17 arquivos | **todos conferem**: `CR` = 47/13/24/59/42/75/60 nas sete tabelas antigas e 0 nas demais; os oito `LF` batem com `git show HEAD:<caminho> \| sha256sum` |
| 7 | a edição é o bloco de registro mais a §15, e nada além | `git show a1aa143b -- …/resultado.md`: **4 hunks** (`@@ 180`, `@@ 1241`, `@@ 1248`, `@@ 1261`), **48 inserções / 1 deleção** | **confere** — as inserções caem no bloco novo e na §15, em lugar nenhum mais |
| 8 | `estado_execucao: inconclusivo`, `rigor: R2` e a tese `gamma/k` seguem como estavam | frontmatter de `outbox/resultado.md`, linhas 11-12 | **confere** |

**Ataque adicional ao item 2, porque um bloco de regeneração é uma promessa forte.** Os argumentos do bloco batem com as saídas publicadas: `nulo-do-pipeline.py 3000` — o *default* do script é `2000` e `nulo-do-pipeline.txt` declara `R = 3000`, então o argumento é necessário e está lá; `nulo-do-placar.py 200000` — `nulo-do-placar.txt` declara `R = 200000` em N1/N2 e `R = 50000` em N3, e o script deriva o segundo por `R3 = min(R, 50000)` (linha 161), então um só argumento reproduz os três; `varredura-parametros.py 2 3` — `varredura-parametros.txt` cobre `k = 2` e `k = 3` e mais nenhum. Os três nulos são semeados (`default_rng(20260904)`, `default_rng(1)`, `default_rng(20260904)`), portanto a regeneração é determinística e não apenas nominal.

**Ataque ao instrumento do item 4.** O `grep` publicado ancora em início de linha e não veria `import` indentado dentro de função. Medi: `grep -n '^[[:space:]]\+\(import\|from\) ' outbox/codigo/*.py` devolve **vazio**. O instrumento é adequado ao que a frase afirma.

**A lacuna.** Os oito itens acima passam. O que não passa é **o próprio bloco que os registra**: ele contém uma autorreferência que ficou falsa no ato de ser escrita, e reafirma — sem consertar — uma célula da §0.1 que hoje o repositório refuta. Os dois são de forma e não tocam número nenhum; estão abaixo, com o menor conserto de cada.

## Achados

Dois, ambos `menor`. Nenhum toca a tese `gamma/k`, nenhum número medido, nenhum `sha256`, nem o `estado_execucao: inconclusivo` ou o `rigor: R2`. Digo em cada um o que o faria subir.

### 1. `menor` — o bloco novo aponta *"a §0.1 linha 220"*, e a linha 220 da entrega é prosa do próprio bloco

A oitava volta inseriu 40 linhas líquidas na posição 180 (`@@ -180,6 +180,46 @@`). Dentro delas, nas **linhas 218-221**, está escrito:

> A §0.1 linha 220 diz *"ainda nao versionado"* para `banda-mc-das-medias.txt` e o arquivo hoje esta em `HEAD` […]

Medi as duas pontas:

```
$ git show a1aa143b^:research/tarefas/T-148/outbox/resultado.md | grep -n 'ainda nao versionado'
220:| `banda-mc-das-medias.txt` **(novo, 7a volta)** | 0 | — | `5c51609554de35f8...` | ainda nao versionado |

$ grep -n 'ainda nao versionado' research/tarefas/T-148/outbox/resultado.md
219:diz *"ainda nao versionado"* para `banda-mc-das-medias.txt` e o arquivo hoje esta em `HEAD`: quem o
260:| `banda-mc-das-medias.txt` **(novo, 7a volta)** | 0 | — | `5c51609554de35f8...` | ainda nao versionado |

$ sed -n '220p' research/tarefas/T-148/outbox/resultado.md
versionou foi o autocommit posterior a transicao `000043`, classe ja medida em `OP-640`, aberta — a
```

`220 + 40 = 260`: o número foi copiado da versão devolvida (`8372f888…`), onde era correto, e não foi remedido depois da inserção que a mesma edição fez. Hoje a linha 220 da entrega é a **terceira linha do próprio parágrafo que a cita**.

**Por que registro, em vez de deixar passar.** É a mesma classe que esta tarefa já devolveu duas vezes — eventos `000034` e `000046`: afirmação sobre o documento refutada pelo conteúdo do documento. E é a classe mais barata de detectar e a mais cara de deixar: quem for auditar a §0.1 pelo ponteiro publicado cai num parágrafo que não é a errata.

**Por que `menor` e não `maior`.** O ponteiro `§0.1` está certo, a seção existe, a citação entre aspas é literal, e a proposição substantiva — *"o arquivo hoje está em `HEAD`"* — é **verdadeira**: conferi que `git show HEAD:research/tarefas/T-148/outbox/tabelas/banda-mc-das-medias.txt | sha256sum` devolve `5c51609554de35f8…`. Um leitor chega ao lugar certo pela seção; só não chega pela linha. **Se o ponteiro fosse a única forma de achar a célula, ou se a proposição citada fosse falsa, isto seria `maior`.**

**Menor conserto:** trocar *"§0.1 linha 220"* por *"§0.1, a linha da tabela de errata referente a `banda-mc-das-medias.txt`"* — ponteiro estável, que nenhuma inserção futura invalida. Não pede medição nova. É a mesma disciplina que a própria entrega já usa quando cita `nulo-do-placar.txt` por conteúdo, e não só por número.

### 2. `menor` — a coluna *"`LF` == blob de `HEAD`?"* da §0.1 responde *"ainda nao versionado"* justamente na linha em que a resposta hoje é *"sim"*

A §0.1 existe, por construção, para ser **a convenção de todo pino do documento**, e a última coluna da sua tabela é a pergunta `LF == blob de HEAD?`. Sete linhas respondem `sim`. A oitava — `banda-mc-das-medias.txt`, na linha 260 — responde `ainda nao versionado`. Medi:

```
$ git log --oneline --diff-filter=A -- research/tarefas/T-148/outbox/tabelas/banda-mc-das-medias.txt
a004a65c autocommit: 2026-09-07 07:48:30

$ git show HEAD:research/tarefas/T-148/outbox/tabelas/banda-mc-das-medias.txt | sha256sum
5c51609554de35f8f9ecd3344a7d8a7f32a25e51028cf08c812e6fe910d733b8

$ tr -d '\r' < research/tarefas/T-148/outbox/tabelas/banda-mc-das-medias.txt | sha256sum
5c51609554de35f8f9ecd3344a7d8a7f32a25e51028cf08c812e6fe910d733b8
```

A resposta correta hoje é `sim`, e com o mesmo digest que a tabela já publica. A entrega **sabe disso** — o bloco novo diz *"o arquivo hoje esta em `HEAD`"* — e mesmo assim deixa a célula dizendo o contrário, a 40 linhas de distância.

**A defesa da entrega, e por que ela cobre só metade.** O evento `000049` argumenta que (a) a devolução declarou isto fora do alcance e (b) *"eu nao reescrevo a errata datada por cima"*. Sobre (a): a devolução julga **rito**, e declarar algo fora do alcance de uma devolução formal não o retira do alcance do **mérito** — são os dois eixos independentes que o papel separa. Sobre (b): a regra que a própria §0.1 invoca protege **os pinos** — *"pino tomado em `CRLF` recebe errata datada com os dois digests, em vez de ser reescrito"*. Ela não pede que uma coluna de **estado** fique congelada depois que o estado mudou, e o conserto abaixo não reescreve pino nenhum: só acrescenta.

**Por que `menor` e não `maior`.** O digest publicado na célula está **correto** e é o mesmo que o blob entrega; nenhum pino está errado, nenhuma medição depende disto, e o erro é na direção segura — a errata reivindica **menos** verificabilidade do que o repositório oferece. **Se a célula publicasse um digest que o blob não confirma, isto seria `bloqueante`**, porque é exatamente o que a §0.1 foi criada para impedir.

**Menor conserto:** manter a célula e acrescentar, ao lado, uma **nota datada** — a mesma forma que a seção já adota: *"ainda nao versionado (7a volta); **atualizado 2026-09-07**: versionado pelo autocommit `a004a65c`, e o blob confere — `OP-640`"*. Uma linha, nada a reexecutar, e o registro do que era verdade na sétima volta fica preservado.

## Explicação rival

**A explicação mais barata para os dois achados é uma só, e não é descuido: é o custo de editar um documento por número de linha enquanto se insere texto acima dele.** O achado 1 é a consequência mecânica direta — 40 linhas inseridas na posição 180 movem tudo que vem depois, e o número foi transportado da medição feita **antes** da edição, ordem que o próprio evento `000049` declara ter seguido (*"medi por caminho proprio ANTES de editar"*). O achado 2 é a outra face: uma célula de estado que foi lida, entendida como desatualizada, e deixada onde estava porque a regra de não reescrever errata foi aplicada larga demais.

**Testei se essa explicação basta, e ela basta.** Se houvesse descuido mais amplo, outras referências internas teriam quebrado junto. Medi todas: `grep -n 'linha[s]* [0-9]\{2,4\}' outbox/resultado.md` devolve 18 ocorrências, e **17 apontam para arquivos externos** — `nulo-do-placar.txt`, `nulo-do-pipeline.txt`, `fontes-legadas/brain/REGISTRY.md`, `bundle/tarefa.md` —, cujos números não se movem quando `resultado.md` cresce. A **única** autorreferência do documento é a da linha 218, e é exatamente a que quebrou. Isso é consistente com a explicação barata e inconsistente com a hipótese de que a volta editou às cegas.

**A rival que eu não consegui excluir, e digo isso:** não tenho como distinguir, do disco, se a célula da §0.1 ficou por decisão consciente (a leitura larga da regra de errata, que o evento declara) ou por não ter sido reaberta. As duas produzem o mesmo artefato. A distinção não muda o achado nem a severidade, e por isso não a persigo.

## O que não caiu

**Os consertos que a volta prometeu, todos — e nenhum por endosso, por remedição.** Os oito itens da tabela do *Contrato e execução* foram conferidos por caminho próprio, incluindo os 16 digests da §0.1 um a um contra o disco e contra o blob de `HEAD`, e a reexecução byte-idêntica de `banda-mc-das-medias.py`.

**A divergência declarada da sugestão não vinculante sobrevive ao ataque, e é o melhor pedaço desta volta.** A sugestão pedia três linhas; a entrega aplicou quatro, porque mediu que a última linha da §15 carregava uma **segunda** universal falsa da mesma classe — *"Todos usam apenas `numpy`."* — já falsa **antes** desta volta por `codigo/pino-op591.py`. Reconferi: `pino-op591.py` importa `hashlib, os`, não importa `numpy`, e **já estava listado** na §15 da versão devolvida. A entrega trocou a universal por contagem com denominador, em vez de por outra universal. Este item é independente de qualquer coisa que eu tenha proposto, e passa limpo.

**O gate de tautologia (§3 do meu papel) não morde aqui, e conferi em vez de supor.** A tese `gamma_n/k` não é fórmula fechada ajustada a uma quantidade aritmética: é uma **posição de polo** derivada de `zeta(s)/zeta(ks)` por Perron, e o alvo medido é um placar discreto de casamento de picos, não um resíduo que um polinômio de grau baixo na variável de escala pudesse reproduzir. O controle contra o desfecho modal existe e foi medido: `P(placar de /2 == 0)` está entre `0,58` e `0,64` conforme o nulo, e a própria entrega publica isso na §0 como uma das quatro coisas que quebraram — ou seja, ela já declara que metade do controle de `OP-591` não tem poder, em vez de o usar a seu favor.

**A seleção de fontes (pergunta 10) já foi atacada nesta tarefa, e o achado foi resolvido.** A exclusão em bloco de artigos foi `RC-T-148` (`maior`, `agente-1`), hoje `resolvida`; esta volta não mexeu em `bundle/prova-contexto.md` nem em `bundle/manifesto.md` — não os toca, e não poderia, já que a edição inteira são 4 hunks em `resultado.md`.

**Continuam de pé, e não os duplico como achados novos:** `RC-T-148-r5` achados 1 e 2, e `RC-T-148-r7` achados 1 e 3, seguem `aberta` e `menor`, e a oitava volta não os tocou — corretamente, porque o efeito declarado de `menor` é *registra e segue*. Reconferi que os quatro continuam verdadeiros contra o texto atual. `RC-T-148-r7` achado 2 é o defeito que **esta** volta consertou.

**Nenhum parecer `bloqueante` está aberto contra `T-148`.** Os dois abertos, `r5` e `r7`, são `menor`; `RC-T-148`, `r2`, `r3`, `r4` e `r6` estão `resolvida`.

## Recusa parcial declarada

**Não julgo se adotar o conserto foi acerto, porque a sugestão era minha.** `RC-T-148-r7` achado 2 — de minha autoria — nomeou a omissão da §15, e é ela que esta volta consertou. Pelo mesmo motivo que declarei em `r7`, e que está registrado como lacuna de fluxo em **`OP-652`** (*"o revisor cuja sugestão não vinculante foi adotada volta como crítico da entrega que a adotou"*), limito-me aqui a **fatos verificáveis por terceiros** — a outbox tem 18 arquivos, a tabela lista 18, o comando reproduz byte-idêntico — e **não** emito juízo sobre se a §15 era o lugar certo de gastar a volta.

Isto **não** contamina os dois achados acima: ambos nascem de texto que a oitava volta escreveu por conta própria (o bloco de registro) e de uma célula da §0.1 que nenhum parecer meu havia tocado. E não contamina o item da divergência `numpy`, que a entrega mediu sozinha, contra a sugestão, e acertou.

## Oportunidades

**Nenhuma nova.** As quatro que este parecer alcança já estão `aberta` e cobrem o que encontrei:

- **`OP-652`** — o revisor cuja sugestão não vinculante foi adotada volta como crítico da entrega que a adotou. É exatamente a minha situação nesta rodada, pela segunda vez seguida; a recusa parcial acima é o remendo manual que a guarda ainda não faz.
- **`OP-640`** — autocommit versiona artefato da outbox depois da transição, que é a causa direta do achado 2: a errata nasceu correta e o autocommit a tornou obsoleta minutos depois.
- **`OP-649`** — executor e revisor pinam `sha256` sobre a árvore `CRLF`; é a causa de raiz de a §0.1 existir.
- **`OP-636`** — cobre `research/evidencias/brain/C-020/evidencia.md` e `research/migracao/propriedade.md`, que fazem `npm run research:preflight` falhar por motivo alheio a `T-148`.

Não abri duplicata de nenhuma, e não converti nenhum dos dois achados em oportunidade: os dois vivem **dentro** da outbox e o conserto de cada um é de uma linha, então a porta deles é o parecer, não a fila.
