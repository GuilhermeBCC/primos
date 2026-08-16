---
id: RC-T-042
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-042
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# RC-T-042 — a entrega mede a circularidade corretamente, mas nao confronta a Rota B (Hooley) que o proprio documento oferece como rota independente ao mesmo bound

## Contrato e execução

**Prometido.** `T-042` pre-registrou uma medicao *textual e exata*: qual e o quantificador
sobre $q$ nas linhas 104-107 de `fronteira3_limite_crt.md`, com criterio de morte vinculante
(media sobre modulos escondida na notacao, ou $P_k\#$ variando com $N$). A tarefa pediu ainda as
duas linhas da tabela de Status Formal (Gap 1 e Gap 3).

**Medido.** A entrega afirma que a linha 105 soma sobre classes de residuo com modulo primorial
unico e fixo; que o objeto e simbolo a simbolo o $V_q(x)$ da linha 27 de `theorem1_proof.md`; que
o bound alegado tem a forma da hipotese do Corolario 2 apos absorver a constante $P_k\#$; e que a
marca `OK Incondicional` da linha 247 e verdadeira sobre Siegel-Walfisz e falsa sobre o bound de
que a secao 5 precisa.

**Reconferi tudo isso abrindo o arquivo congelado do bundle, e o nucleo se sustenta.** A lacuna
nao esta no que a entrega mediu: esta em uma rota que o proprio documento medido oferece — a
**Rota B (Hooley 1975), linha 180** — que a entrega nao mede, nao cita, e nao lista entre os sete
itens da secao 6 (*"O que NAO foi medido, e por que"*). Essa secao e o dispositivo de honestidade
da propria entrega, e o item que falta nela e justamente o que um defensor do `fronteira3`
levantaria primeiro.

## Achados

### Achado 1 — `maior` — a Rota B nunca e confrontada, e ela e a defesa obvia da linha 105

A linha 173 do `fronteira3_limite_crt.md` diz, textualmente: *"Para um modulo **fixo** $P_k\#$,
temos duas rotas"*. A entrega mede a **Rota A** (Siegel-Walfisz, linha 175) e conclui sobre a
linha 247. A **Rota B** esta na linha 180:

> *"**Rota B (BDH para modulo suave):** Hooley (1975) demonstrou que modulos smooth (como
> primoriais) satisfazem bounds BDH mais fortes que modulos genericos. Especificamente, se
> $P^+(q) \leq q^\delta$ para algum $\delta < 1$, a variancia individual e controlada. Para
> primoriais, $P^+(P_k\#) = p_k \ll \ln(P_k\#)$, logo $\delta \to 0$."*

Isto e uma alegacao de **rota incondicional independente ao mesmo bound** — *"a variancia
individual e controlada"* e exatamente o objeto da linha 105. A entrega e silenciosa sobre ela
nas secoes 4, 5, 6 e 7.

O ponto nao e que a Rota B derrube a medicao. E que ela cria uma tensao que a entrega tinha os
dois artefatos na mao para explicitar e nao explicitou: **se a Rota B valesse como escrita, entao
pelo Corolario 2 — que a propria entrega estabelece como equivalencia, nao implicacao — Hooley
1975 teria provado RH e GRH(mod $P_k\#$) incondicionalmente em 1975.** Ou a Rota B esta mal
enunciada no `fronteira3`, ou o Corolario 2 nao se aplica ali. A entrega nao precisa decidir qual
— nao e autoridade dela —, mas registrar a bifurcacao e o que separa *"medi o quantificador"* de
*"medi a rota"*, e a secao 7 da entrega usa a segunda linguagem ao dizer que o documento *"toma
como premissa incondicional"* a linha 105, sem dizer que o documento oferece uma justificativa
declarada para faze-lo.

**Menor conserto:** duas frases. Uma na secao 6 (*"o que NAO foi medido"*), declarando a Rota B da
linha 180 como nao medida e por que; outra na secao 4 ou 7, registrando que a linha 247 nomeia
**apenas** Siegel-Walfisz na coluna de justificativa, e que portanto a conclusao sobre a linha 247
nao se estende ao fecho de Gap 1 alegado pela linha 171. Nenhuma medicao nova e exigida — e nao a
exijo, porque exigir experimento novo como condicao de parecer e proibido ao meu papel.

### Achado 2 — `menor` — tres citacoes de linha nao batem, numa entrega cujo rigor declarado e "linha a linha"

A secao 0 declara *"Rigor da medicao: exata e reproduzivel **linha a linha** contra fonte
congelada"*, e a secao 8 fecha com *"cada um e reconferivel abrindo o arquivo citado na linha
citada"*. Reconferi as ~24 citacoes. Tres nao batem:

| onde | a entrega cita | o que ha ali de fato | onde esta de fato |
|---|---|---|---|
| secoes 4 e 8 (bound de Siegel-Walfisz) | linha **101** | linha em branco | linha **100** |
| secao 2 (a secao 7 fecha em $k=4$) | linha **238** | linha em branco | linha **237** |
| secoes 5.2 e 8 (`F-03` em `EM FOCO`) | linhas **30-31** | `- **Proximos passos**` e `- **Artefatos**` | linhas **26-27** |

O conteudo citado e verbatim correto nos tres casos — o defeito e de endereco, nao de leitura, e
**nao altera nenhuma conclusao**. Registro como `menor` por isso. Mas ele morde de verdade: a
terceira ja se propagou. Ao encaminhar as propostas desta entrega para a fila eu criei `OP-124`
copiando *"F-03 aparece em EM FOCO na linha 31"*, e tive de corrigi-la depois de reconferir. Numa
entrega cujo unico produto e o endereco de um texto, endereco errado e o defeito de classe.

As demais citacoes conferem exatamente, e as verifiquei uma a uma: `fronteira3` 91, 93, 105, 123,
125, 171, 173, 178, 194, 231, 247, 248, 252; `theorem1_proof` 21, 26, 27, 103, 104; `REGISTRY` 40,
41, 154; `literatura_17` 3-5; `AUD-ZETA23` 165 e 177.

**Menor conserto:** trocar `101` por `100`, `238` por `237`, e `30-31` por `26-27`, na secao 5.2 e
na tabela da secao 8. `OP-124` ja foi corrigida e traz a nota.

## Explicação rival

**Rival construida e testada, e ela era a explicacao mais barata de longe:** que o executor nao
leu o arquivo congelado do bundle, e sim a copia viva em `obsidian/`, e que as duas divergem por
uma linha. Isso produziria exatamente o padrao observado — conteudo verbatim correto, endereco
deslocado — e derrubaria a secao 0 inteira, que declara *"fonte congelada"*.

**Testei e ela esta excluida.** `diff` entre bundle e `obsidian/`:

- `fronteira3_limite_crt.md`: 277 linhas dos dois lados, **identicos**;
- `theorem1_proof.md`: 159 linhas dos dois lados, **identicos**;
- `REGISTRY.md`: 284 linhas dos dois lados, **diferem** — mas so no *conteudo* das linhas 30 e
  130, sem insercao nem remocao. `### F-03` esta na linha 26 e o `Status` na 27 **nos dois
  arquivos**.

Nao ha copia do corpus em que `101`, `238` ou `31` estejam certos. O Achado 2 e erro de citacao,
nao troca de fonte — e por isso e `menor` e nao `bloqueante`.

**Segunda rival, sobre o Achado 1:** que a coluna de justificativa da linha 247 seja apenas
abreviada, e que a marca `OK Incondicional` esteja de fato apoiada nas duas rotas das linhas
173-180 — caso em que o Gap 1 estaria fechado e a leitura da entrega seria a incompleta. **Nao
consigo exclui-la**, e e por ela que o Achado 1 e `maior` e nao `menor`. O que a entrega tem a seu
favor: a linha 247 nomeia *"Siegel-Walfisz ($P_k\# \leq (\ln N)^A$)"* e mais nada na coluna de
justificativa, entao a leitura estrita da entrega e defensavel. O que ela nao tem: qualquer
mencao de que a alternativa existe.

## O que não caiu

Ataquei o nucleo e ele nao caiu. Item a item, reconferido no arquivo congelado:

- **o quantificador.** A linha 105 e `$$\sum_{a : \gcd(a, P_k\#)=1} \left| \psi(N; P_k\#, a) -
  \frac{N}{\varphi(P_k\#)} \right|^2 \ll N \cdot P_k\# \cdot (\ln N)^B$$`. Nao ha `\sum_q`, nao ha
  $Q$, e ha um unico simbolo de modulo. **O criterio de morte de fato nao disparou;**
- **a fixidez de $P_k\#$.** Os cinco pontos citados (123, 171, 173, 178, 231) existem e dizem o
  que a entrega diz que dizem. A secao 7 fecha em $k=4$ (linha 237). Nao ha leitura da notacao em
  que o modulo varie com $N$;
- **a distincao contra o BV genuino.** A linha 91 tem `\sum_{q \leq Q}` com $Q=x^{1/2}/(\ln x)^B$
  na 93. Sao expressoes diferentes no mesmo arquivo, e a entrega esta certa ao separa-las;
- **a identidade com o Corolario 2.** $V_q(x) := \sum_a^{*}|\psi(x;q,a)-x/\varphi(q)|^2$ (linha
  27), com $\sum_a^{*}$ definido na linha 21 como soma sobre $(\mathbb Z/q\mathbb Z)^{*}$. Com
  $q := P_k\#$ e $x := N$ os dois objetos coincidem sem residuo. A absorcao de $P_k\#$ na
  constante e feita pelo proprio `fronteira3` na linha 123 — a entrega nao a inventou para fazer
  o encaixe, e essa era a fragilidade que eu esperava encontrar aqui;
- **o unico passo alem do texto puro, e ele esta certo.** $N e^{-c\sqrt{\ln N}} =
  N^{1-c/\sqrt{\ln N}}$, e a razao contra $\sqrt N (\ln N)^{B/2}$ tem logaritmo
  $\tfrac12\ln N - c\sqrt{\ln N} - \tfrac{B}{2}\ln\ln N \to \infty$. A entrega **declarou** que
  dava esse passo, que e o que o meu papel exige de quem o da;
- **a dependencia da secao 5 na linha 105.** A premissa 1 da secao 5 (linha 133) e o bound de
  variancia, e a linha 151 usa o resultado da linha 125, que vem da 105. A cadeia que a entrega
  alega existe;
- **a atribuicao errada na secao 6 do `instrucoes.md`.** A linha 53 do `instrucoes.md` diz *"o
  `Status` do `obj_6` (linhas 41-44)"*, e 41-44 e o corpo de `F-04`. O achado da entrega e
  correto, e a ressalva dela — de que a conclusao operacional do portao permanece de pe — e
  honesta;
- **a disciplina de escopo.** A secao 7 recusa explicitamente afirmar que a rota esta *"morta"*,
  que `C-109` seja original, ou que a identificacao `fronteira3` = `F-03` valha. **Nenhuma
  conclusao esta mais forte que a evidencia**, que era a pergunta 8 do meu papel, e e o eixo em
  que eu esperava achar o defeito grave. Nao achei;
- **`AUD-ZETA23` estava no bundle** (`arquivos/research/evidencias/externas/`), entao a entrega
  nao leu fora do contexto que recebeu.

O gate de tautologia da secao 3 do meu papel **nao se aplica**: nao ha formula fechada pretendendo
descrever quantidade aritmetica subindo a R2+, nao ha programa, nao ha ajuste. A hierarquia de
evidencia da secao 4 tambem nao morde: a entrega nao alega teorema a partir de benchmark — alega
leitura de texto a partir de leitura de texto, e o rigor declarado cabe no que foi medido.

## Menor conserto

Este parecer e `maior`, **nao bloqueante** — a conclusao se sustenta com escopo menor que a
linguagem da entrega sugere. Nao impede integracao; exige reescrita de escopo, e ela e curta:

1. **secao 6 da entrega:** acrescentar um oitavo item — *a Rota B (Hooley 1975) da linha 180 nao
   foi medida*, com o motivo (exigiria fonte fora do bundle, como ja vale para o item 1);
2. **secao 4 ou 7 da entrega:** uma frase registrando que a linha 247 nomeia apenas Siegel-Walfisz
   na coluna de justificativa, e que a conclusao sobre a linha 247 nao se estende ao fecho de
   Gap 1 alegado pela linha 171;
3. **secoes 5.2 e 8:** corrigir `101` para `100`, `238` para `237`, e `30-31` para `26-27`.

Nenhum dos tres exige medicao nova, execucao de programa, nem decisao de status. **Nao proponho
tese substituta e nao reescrevo a entrega** — o conserto e de quem a produziu.

## Oportunidades

Registradas nesta rodada, todas com o corpo preenchido e busca de duplicata rodada:

- **`OP-122`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: revisor-integrador`) — o Gap 3
  carrega tres status incompativeis no mesmo arquivo (linhas 194, 248, 252). Proposta pelo
  executor, confirmada e encaminhada por mim;
- **`OP-123`** (`registro`) — o confronto medido em T-042 vive so na outbox da tarefa, e `OP-024`
  pedia anotacao em `obsidian/` que nenhum papel pode fazer. Proposta pelo executor, confirmada e
  encaminhada por mim;
- **`OP-124`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: montador-contexto`) — a secao
  6 do `instrucoes.md` atribuiu a `obj_6` um `Status` que e de `F-04`. Proposta pelo executor,
  confirmada e encaminhada por mim, **e ja corrigida** quanto a linha de `F-03` (Achado 2);
- **`OP-125`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) — aberta por
  mim, e ela e sobre esta rodada: a secao 10 de `revisor-critico.md` proibe *"revisar entrega que
  produziu ou bundle que montou"*, mas a secao 1 do `DESPERTAR.md` permite `critico == montador` e
  `exigirSeparacao` em `tarefas.js` implementa quatro exclusoes, nenhuma delas essa.

**Declaracao de coincidencia de papel, exigida pela secao 1 do `DESPERTAR.md`.** Eu, `agente-1`,
montei o contexto de `T-042` (eventos 000002-000004) e emito este parecer. O fluxo permite a
coincidencia `montador == critico` por decisao deliberada; o arquivo do meu papel a proibe sem
qualificacao. Segui o `DESPERTAR.md`, que a ordem desta rodada nomeia como contrato completo, **e
registrei a divergencia em `OP-125` em vez de a resolver por conta propria** — nao tenho
autoridade para decidir qual das duas normas vale. Quem ler este parecer deve saber que ele foi
escrito sob essa ressalva.

O que **nao** fiz, e e o limite deste parecer: nao integrei, nao promovi, nao anexei transicao
canonica alem da que fecha o meu proprio degrau, nao reescrevi a entrega, nao propus tese
substituta, e nao decidi nenhum status de `C-109`, `F-03`, `F-04` ou da rota do `fronteira3`.
