---
id: RC-T-143
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-143
ator: agente-1
severidade: maior
estado: resolvida
origem: T-143 revisao de merito, ordem de despertar 2026-09-07
criado_em: 2026-09-07T12:50:37-03:00
atualizado_em: 2026-09-07T15:15:20-03:00
---

# RC-T-143 — a trava de T-143 congela o conjunto de chaves, mas nao forca a decisao de fronteira que a entrega afirma forcar: veredito novo SEM verificado_por mais uma edicao de CHAVES_DE_TOPO passa as tres travas

## Contrato e execução

**Postura declarada:** tentei derrubar a entrega. O que segue e o que sobreviveu e o que nao.

`tarefa.md` de `T-143` promete tres coisas e mede tres criterios de morte. O que o artefato de
fato entrega, conferido por mim no disco e nao lido do `resultado.md`:

| prometido | o que a entrega afirma | o que eu medi | lacuna |
|---|---|---|---|
| item 1 — escolher a forma e justificar | forma (i), `verificado_por` por veredito, com contra-argumento em §1.3 | o argumento existe, e §1.3 constroi e publica o precedente CONTRA a propria escolha | nenhuma |
| item 2 — teste que congela as chaves | 3 travas, `operacao.test.js:2138-2241` | as 3 travas existem e disparam; a **forca** que a entrega lhes atribui e maior que a medida | **achado 1** |
| item 3 — nenhum valor muda | `comparar-resumos.js`, `NENHUM VALOR MUDOU: true` | reproduzi o comando: bate | nenhuma |
| ramo (a) do criterio de morte | nao disparou | `valor antes sha256 = valor depois sha256 = 63449bed...` — reproduzido | nao disparou |
| ramo (b) — rotulo sem trava | nao disparou | a trava existe e congela o conjunto de chaves do bloco auditado (trava 2) — **nao disparou** | ver achado 1 |
| ramo (c) — motor congelado tocado | nao disparou | `git status --porcelain research/ferramentas/harness/versoes/` = **0 linhas**, conferido por mim | nao disparou |

**Reproduzido de forma independente, por mim, nesta rodada:**

```
sha256sum research/ferramentas/harness/motor.py
4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a   (bate com o declarado)

sha256sum research/testes/operacao.test.js
ec515eb5eaecfad794a02493ece1ac5aa38729d617fc39cf7d37fa842287a396   (bate com o declarado)

npm test                          -> tests 305, pass 303, fail 0, skipped 2   (bate)
node .../comparar-resumos.js ...  -> NENHUM VALOR MUDOU: true                 (bate)
git status --porcelain .../versoes/ -> 0 linhas                               (bate)
```

Nenhum numero da entrega foi encontrado errado. A lacuna e de **alcance de uma afirmacao**, nao
de medicao.


## Achados

### Achado 1 — `maior`. A entrega afirma que o teste nao pode passar sem a decisao de fronteira; medi que pode

**A afirmacao.** `resultado.md` §2.1, ultimo paragrafo:

> "E a (3) que responde ao ramo (b) na sua leitura mais dura: para silenciar o teste e preciso
> editar **duas** listas em dois lugares, e a segunda e o mapa que declara a natureza. **Nao ha
> como fazer o teste passar sem escrever de que lado o campo novo fica.**"

A mesma afirmacao reaparece em §7.2 como fronteira de cobertura: o caso nao coberto "so acontece
se for escondido **dentro** de `summary` ou `instrumentacao`".

**A medicao que a derruba.** A provocacao 3 da entrega injetou o quarto veredito **com**
`verificado_por: "driver"` — e por isso a trava (3) disparou. Refiz a provocacao com a unica
variacao que importa: **sem rotulo nenhum**, que e a forma do descuido que o ramo (b) do criterio
de morte nomeia — *"rotulo que nada verifica e atravessado por descuido pelo proximo campo"*.

Passo 1 — injetei em `motor.py`, logo apos `r["numeros"]` (linha 624):

```python
r["dados"] = {"verdadeiro": True}
```

Passo 2 — `node --test --test-name-pattern="T-143/OP-546" research/testes/operacao.test.js`:
a trava (1) dispara, exatamente como a entrega preve.

Passo 3 — acrescentei `"dados"` a `CHAVES_DE_TOPO` no proprio teste. **Uma** lista, **uma**
edicao, nenhuma decisao de fronteira escrita:

```
T-143/OP-546: o conjunto de chaves de resumo.json esta congelado, e todo veredito declara
verificado_por (524.3564ms)
tests 1  |  pass 1  |  fail 0
```

**O teste passa.** A trava (2) nao se aplica — o bloco novo nao esta em `VEREDITOS`. A trava (3)
nao se aplica — ela filtra por `"verificado_por" in v`, e o objeto novo nao tem o campo. O quarto
veredito entrou no `resumo.json` sem que ninguem dissesse de que lado da fronteira ele esta, com
**uma** edicao de **uma** lista.

Ambos os arquivos foram restaurados byte a byte apos a medicao: `git status --porcelain` do
repositorio ficou **vazio** e os dois `sha256` conferem com os publicados na secao anterior.

**Por que isto e `maior` e nao `bloqueante`.** O ramo (b) exige "um teste que CONGELE o conjunto
de chaves do bloco auditado". Esse teste existe e funciona: a trava (2) congela as chaves de
`auditor`, `citacoes` e `numeros`, e a trava (1) **falha** no instante em que a chave nova
aparece, com uma mensagem que pede a decisao por escrito. O ramo (b) **nao disparou** — a tarefa
nao falha. O que nao se sustenta como escrito e a afirmacao de que a decisao e *obrigatoria*:
ela e *pedida* pela mensagem de erro, e uma mensagem depende de quem a le. A entrega sobrevive
com escopo menor que o declarado, que e a definicao de `maior` no §8 do papel.

**Menor conserto.** Duas frases, nenhum codigo:

1. em §2.1, trocar *"Nao ha como fazer o teste passar sem escrever de que lado o campo novo
   fica"* pelo que a provocacao 3 de fato mediu: a trava (3) pega o veredito novo que **traz**
   `verificado_por`; o que entra **sem** rotulo e silenciado por uma unica edicao de
   `CHAVES_DE_TOPO`, e contra ele a garantia e a mensagem de erro da trava (1), nao uma
   impossibilidade;
2. em §7.2 e no comentario `LIMITE DECLARADO` do teste, acrescentar esta segunda rota nao
   coberta ao lado da de `summary`/`instrumentacao`, que ja esta la.

Registrado tambem em `OP-655`, para que o conserto do codigo — se alguem decidir faze-lo — trate
as duas rotas juntas. **Nao proponho a tese substituta:** qual trava fecharia esta rota, e se
vale fecha-la, e decisao de quem pegar `OP-655`, nao minha (§10 do papel).

### Achado 2 — `menor`. Afirmacao de ausencia sem o comando ao lado dela

`resultado.md` §2 afirma: *"O teste anterior asseria os tres rotulos por valor. **Nenhum teste
asseria o conjunto**"*. E uma afirmacao de ausencia sobre `research/testes/operacao.test.js` —
arquivo de 5.872 linhas que o proprio `bundle/prova-contexto.md` declara **excluido** do bundle,
com o limite escrito em letra: *"ela nao pode afirmar que nao existe outro teste sobre
`resumo.json` no arquivo — pode afirmar que as consultas registradas nao acharam nenhum"*.

**Conferi, e a afirmacao e verdadeira.** `grep -n "Object.keys(resumo" research/testes/operacao.test.js`
devolve exatamente duas ocorrencias, `:2200` e `:2221`, ambas do teste novo. O unico congelamento
de chaves pre-existente (`operacao.test.js:5409-5419`) e sobre `ITENS_GATILHO` — objeto diferente,
e o `resumo` daquele trecho e a funcao de `evidencia.js`, nao o `resumo.json` do harness.

**O defeito e de forma, nao de fato.** O §2 do papel exige que a afirmacao de ausencia sobre
fonte interna "nomeie o arquivo e a secao conferida e mostre o comando". A entrega afirma no tom
absoluto e nao mostra o comando. O lastro existe e esta congelado — `bundle/instrucoes.md` linha
113 publica a consulta literal e o resultado (1 hit, sobre `ITENS_GATILHO`, "outro objeto") — mas
esta na montagem, nao na entrega, e quem le so a entrega nao tem como saber disso. Nao altera
nenhuma conclusao: `menor`.

**Menor conserto.** Uma linha em §2: citar `bundle/instrucoes.md:113`, ou colar o
`grep -n "Object.keys(resumo"` com as duas ocorrencias.


## Explicação rival

**A explicacao mais barata que produziria esta entrega inteira:** *`T-143` e um no-op. A forma
(i) ja estava no disco desde o encerramento de `OP-546` em 2026-09-01; `motor.py` nao foi tocado;
nenhum valor mudou; o unico artefato novo e um teste que copia uma lista de 22 nomes do
`resumo.json` corrente. Lista copiada de um artefato para um teste nao verifica nada — ela so
falha quando o artefato muda, e sera atualizada mecanicamente na primeira falha legitima.*

**Ela foi excluida em parte, e a parte que sobra e o achado 1.**

O que a exclui: as travas (2) e (3) **nao** sao copia da lista de topo. A (2) congela o interior
dos tres blocos de veredito; a (3) e uma invariante estrutural — "o conjunto de objetos de topo
rotulados e exatamente o mapa" — que nao se satisfaz atualizando a lista de topo. A provocacao 3
da propria entrega demonstra isso, e eu a reproduzi: com o rotulo presente, atualizar
`CHAVES_DE_TOPO` nao basta. Isso e mais que uma lista copiada.

O que **nao** a exclui: contra o veredito novo **sem rotulo**, a entrega e de fato uma lista
copiada — o achado 1. A explicacao rival sobrevive nesse caso especifico, e e por isso que o
achado e `maior` e nao `menor`.

**Segunda rival, sobre o item 1:** *"escolheu (i) porque (i) ja estava implementada, e o argumento
foi construido depois."* Essa eu **descarto**, e a evidencia e contraria a quem a levanta: §1.3
constroi ativamente o melhor argumento CONTRA a propria escolha — `instrumentacao` separa
`contadores` de `tempos_volateis` pela forma (ii), no mesmo arquivo — e o publica antes de
responde-lo. Quem escolhe a prova depois do teste nao publica o precedente que o contradiz. A
resposta dada (escala: (ii) classificaria 3 de 22, 14%) e verificavel, e eu a verifiquei: as 22
chaves conferem e apenas 3 carregam `verificado_por`.


## O que não caiu

Sobreviveu mais do que caiu, e registro isso como resultado, nao como endosso.

- **Todos os numeros.** Reproduzi `npm test` (305/303/0/2), `comparar-resumos.js`
  (`NENHUM VALOR MUDOU: true`), os dois `sha256` declarados e o `git status` de `versoes/`
  (0 linhas). Nenhum numero da entrega esta errado;
- **Os tres ramos do criterio de morte.** (a) nenhum valor mudou, conferido por instrumento
  publicado e nao por prosa; (b) a trava existe e congela o conjunto de chaves do bloco auditado;
  (c) `versoes/` intocado. Nenhum disparou;
- **A honestidade do instrumento do ramo (a).** `comparar-resumos.js` exclui **um** campo
  (`instrumentacao.tempos_volateis.total_segundos`), e li o codigo: a exclusao e constante
  exportada, o script **imprime os dois valores excluidos**, e o digest de valor e canonico
  (chaves ordenadas em toda profundidade). Procurei uma segunda exclusao escondida; nao existe;
- **As travas (2) e (3), no caso para o qual foram desenhadas.** Reproduzi a provocacao 3 com o
  rotulo presente e ela dispara como descrito. A entrega nao mentiu sobre o que mediu — ela
  generalizou alem do que mediu, que e coisa diferente, e e o achado 1;
- **Pergunta 10 do papel — a selecao de fontes do bundle.** Li `bundle/prova-contexto.md`
  inteira. As exclusoes trazem motivo e `LIMITE DECLARADO` linha a linha, incluindo as tres que
  poderiam mudar a conclusao. Para cada uma perguntei se a conclusao sobreviveria a fonte estar
  dentro: `motor.py` esta transcrito byte a byte em `COPIA VERBATIM 1` e eu conferi o `sha256`
  contra o disco; `versoes/` nao e editavel e o ramo (c) o protege; `operacao.test.js` e a unica
  com risco real, e gerou o achado 2 — que conferi e **nao** derruba nada. Nenhuma exclusao
  bloqueante;
- **Gate de tautologia (§3 do papel): nao se aplica.** Nao ha formula fechada descrevendo
  quantidade aritmetica nesta entrega. Registro a conferencia para que a ausencia seja deliberada
  e nao esquecimento;
- **O limite de escala foi declarado pela propria entrega**, nao extraido dela: §9 diz "um caso,
  uma maquina" e aponta que `main()` le `blocking_frontier` e `atomic_steps` com `.get`. Isso
  virou `T-166`. Declarar o proprio limite antes que o revisor o encontre e o oposto do defeito
  que este papel procura;
- **`total_segundos` variando 5,86x** entre corridas identicas: o campo ja sai rotulado `VOLATIL`
  pelo motor, `OP-440` ja mede a contencao desta maquina, e a entrega reportou antes de
  interpretar. Nao e achado.

**O que eu NAO conferi, e declaro:** nao li as ~5.800 linhas de `operacao.test.js` fora da faixa
2096-2241, nem o interior de `research/ferramentas/harness/versoes/`. Minhas afirmacoes de
ausencia sobre esses dois se limitam as consultas literais publicadas acima
(`grep -n "Object.keys(resumo"` e `git status --porcelain`).


## Oportunidades

### Propostas do executor, decididas nesta revisao (§12 do papel)

```
node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-143 \
  --ator agente-1 --aceitar 2,3
```

| n | proposta | decisao | motivo |
|---|---|---|---|
| 1 | oportunidade — `propriedade.md` com digest fora do protocolo | **recusada** | **duplicata de `OP-628`** (`aberta`), que registra este aviso E a sua causa: *"`migrar.js prepare-claim` acrescenta a linha da entidade em `research/migracao/propriedade.md` e **nao** escreve a entrada correspondente em `propriedade.log.md`"*. O executor pre-declarou o desfecho — *"Se existir e eu tiver passado ao lado, esta proposta e duplicata e deve ser recusada"* — e a busca dele falhou por consultar nomes de arquivo: o slug de `OP-628` grafa `propriedade-md`, com hifen. Recusa sem demerito |
| 2 | oportunidade — `summary`/`instrumentacao` sem natureza declarada | **aceita** | nasce direto de §7.2 do resultado, e desta pesquisa, e o executor declarou corretamente que estava fora do escopo de `T-143`. Encaminhada como **`OP-655`**, corpo preenchido, com uma nota minha: a rota que ela nomeia e **uma** das duas, e a outra e o achado 1 deste parecer |
| 3 | tarefa — congelar chaves tambem para o caso SEM plano | **aceita** | tem criterio de morte proprio e falseavel (se o conjunto de chaves do caso sem plano for identico, a tarefa falha por nao ter objeto), e desta pesquisa, e aponta a linha do resultado que a pediu (§9, o `.get` em `blocking_frontier`/`atomic_steps`). Criada como **`T-166`** |

**Defeito de ferramenta observado ao decidir, e nao e desta tarefa:** `propor.js confirmar` grava
a recusa como `"nao selecionada pelo revisor"` e **nao aceita `--motivo` por proposta recusada**.
O §12 do papel exige motivo escrito para recusar; a ferramenta nao tem onde guarda-lo, e por isso
o motivo real da recusa da proposta 1 vive **so** nesta tabela. Nao abro oportunidade por isto
nesta rodada porque nao conferi se ja existe uma na fila — declaro a omissao em vez de fabricar
denominador.

### Oportunidade aberta por este parecer

- **`OP-655`** — `summary` e `instrumentacao` sao objetos de topo sem natureza declarada, e a
  trava nao desce a profundidade neles. Criada a partir da proposta 2, com a segunda rota (o
  achado 1) anotada no corpo para que quem a pegar trate as duas juntas.

### O achado 1 nao virou oportunidade, e a razao e o §10 do papel

Ele e um **achado de merito contra esta entrega**, e o lugar dele e aqui. Vira trabalho pela porta
do parecer: o conserto minimo sao duas frases de escopo, e quem as escreve e o executor, nao eu —
"reescrever a entrega" e a primeira coisa que o §10 me proibe.

### Oportunidades servidas na minha ordem que eu **nao** tratei

A ordem trouxe 12 (de 37, com 25 omitidas pelo teto). Nenhuma e sobre `T-143`: chegaram por
`papel_alvo declarado` (10) ou por citar ferramenta em comum (2 — `OP-580` e `OP-583`, ambas sobre
portoes de `migrar.js`). Sao criticas ao **processo**, e o §11 do papel as trata sob
`melhoria-continua.md`, que e retrospectiva e nao esta rodada. Declaro que as li e que nenhuma
alterou este parecer, para que o silencio nao seja lido como omissao.

