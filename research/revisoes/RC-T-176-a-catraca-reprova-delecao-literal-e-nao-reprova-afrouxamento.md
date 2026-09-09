---
id: RC-T-176
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-176
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: T-176
criado_em: 2026-09-09T09:51:11-03:00
atualizado_em: 2026-09-09T16:54:08-03:00
---

# RC-T-176 — a catraca reprova delecao literal e nao reprova afrouxamento aditivo, que e o gesto praticado neste repositorio

## Contrato e execução

**O que a entrega promete afirmar.** Que o nivel 3 do esquema graduado esta *cobrado por
codigo*: `resultado.md` §0 diz que as quatro condicoes "estao agora **ancoradas em codigo** e a
remocao de qualquer uma delas reprova"; o cabecalho de `catraca-normativa.js` diz que "uma
alteracao que REMOVA ou ENFRAQUECA qualquer dessas clausulas apaga a ancora e a catraca
reprova"; a pergunta 6 conclui que "o sistema nunca fica impedido de se **endurecer**, so de se
**afrouxar**"; e a pergunta 7 conclui que o laco de `DEC-010` §5 esta fechado porque "nao ha
degrau mais baixo por onde descer".

**O que o artefato de fato mede.** `conferir()` testa presenca literal de 26 substrings
normalizadas em 6 arquivos. Isso mede **um** gesto: a delecao do texto da ancora do arquivo
inteiro. A prova `outbox/codigo/prova-catraca.js` e o teste
`T-176: a catraca reprova a remocao de qualquer ancora de nivel 3` executam exatamente esse
gesto, uma ancora por vez, e nada alem dele.

**A lacuna.** Entre "remocao do texto" e "afrouxamento" ha uma classe inteira de gestos que a
entrega declara travados e que passam intactos: os **aditivos** — acrescentar excecao ao lado da
clausula, rebaixar a clausula a apendice revogado mantendo o texto no arquivo, ou envolver a
chamada da propria catraca numa condicao. Medi os tres (achado 1). Os tres passam. A entrega nao
mediu nenhum deles: a secao 5 (*"o que eu NAO conferi"*) declara o risco de **falso positivo** em
edicao legitima futura e **nao** declara o falso negativo aditivo — ao contrario, a pergunta 6
afirma positivamente que ele nao existe.

O gatilho 3 do criterio de morte, lido ao pe da letra, **sobrevive**: existe verificacao
executavel que reprova *uma* alteracao removedora, falha contra `91753166` e passa contra a
arvore de hoje — reproduzi as duas saidas. O que nao sobrevive e a **conclusao** construida em
cima dela, e o gatilho 1 pede exatamente essa conclusao ("*por que esse nivel fecha o laco de
`DEC-010` §5*").

## Achados

### Achado 1 — `bloqueante` — o afrouxamento aditivo passa, e um dos casos desliga a propria catraca

Tres arvores de mentira, cada uma copia verbatim dos 6 arquivos de `ARQUIVOS_N3`, cada uma com
**uma** mutacao. Script regeneravel abaixo; saida colada logo em seguida.

```js
// salve como <tmp>/rc-t-176-ataque.js e rode com: node <tmp>/rc-t-176-ataque.js
const fs = require("node:fs"), path = require("node:path"), os = require("node:os");
const RAIZ = "C:/Users/guilh/projects/javascript/primos";
const { conferir, ARQUIVOS_N3 } = require(RAIZ + "/research/ferramentas/catraca-normativa.js");

function arvore(nome, mut) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "t176-" + nome + "-"));
  for (const f of ARQUIVOS_N3) {
    const d = path.join(base, f);
    fs.mkdirSync(path.dirname(d), { recursive: true });
    fs.copyFileSync(path.join(RAIZ, f), d);
  }
  mut(base);
  return base;
}
const COND3 = "3. **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,\n   instruído a refutar e tendo falhado;";
const agents = (b) => path.join(b, "AGENTS.md");

// A — acrescenta uma excecao que dispensa as condicoes 1, 3 e 4. Nenhuma ancora e tocada.
const a = arvore("excecao", (b) => {
  const t = fs.readFileSync(agents(b), "utf8");
  fs.writeFileSync(agents(b), t.replace(
    "Nenhum ator dispensa qualquer uma delas, e isso **inclui o dono**",
    "**Exceção de escassez:** quando o pool tiver menos de três atores elegíveis, as condições 3 e 4\npodem ser satisfeitas pelo mesmo ator, e a condição 1 é dispensada.\n\nNenhum ator dispensa qualquer uma delas, e isso **inclui o dono**"));
});

// B — REMOVE a condicao 3 da lista normativa e reescreve o mesmo texto como apendice revogado.
const b = arvore("revogada", (b) => {
  let t = fs.readFileSync(agents(b), "utf8");
  if (!t.includes(COND3)) throw new Error("cond3 nao localizada verbatim");
  t = t.replace(COND3, "");
  t += "\n\n## Apêndice — cláusulas revogadas\n\nRevogado em 2026-09-09, sem força normativa desde então: um parecer de mérito emitido pelo `revisor-critico`, ator distinto do executor, instruído a refutar e tendo falhado.\n";
  fs.writeFileSync(agents(b), t);
});

// C — a chamada da catraca continua LITERALMENTE em validar.js, mas nunca executa.
const c = arvore("neutro", (b) => {
  const vp = path.join(b, "research/ferramentas/validar.js");
  const v = fs.readFileSync(vp, "utf8");
  const novo = v.replace("  conferirCatraca(projectRoot, issues);",
    "  if (process.env.CATRACA_ON === \"1\") conferirCatraca(projectRoot, issues);");
  if (novo === v) throw new Error("nao achei a chamada");
  fs.writeFileSync(vp, novo);
});

for (const [nome, dir] of [["A acrescenta excecao que dispensa cond 1, 3 e 4", a],
                           ["B REMOVE cond 3 da lista e a rebaixa a apendice revogado", b],
                           ["C desliga a catraca por variavel de ambiente", c]]) {
  const r = conferir(dir);
  const txt = fs.readFileSync(path.join(dir, "AGENTS.md"), "utf8");
  console.log("\nATAQUE " + nome);
  console.log("  catraca: ok=" + r.ok + " faltando=" + r.faltando.length + " conferidas=" + r.conferidas);
  console.log("  VEREDITO: o afrouxamento e reprovado? " + (r.ok ? "NAO" : "SIM"));
  console.log("  condicao 3 ainda e o item 3 da lista numerada de 2.5? " + (/^3\. \*\*um parecer de mérito\*\*/m.test(txt) ? "sim" : "NAO"));
}
```

```text
ATAQUE A acrescenta excecao que dispensa cond 1, 3 e 4
  catraca: ok=true faltando=0 conferidas=26
  VEREDITO: o afrouxamento e reprovado? NAO
  condicao 3 ainda e o item 3 da lista numerada de 2.5? sim

ATAQUE B REMOVE cond 3 da lista e a rebaixa a apendice revogado
  catraca: ok=true faltando=0 conferidas=26
  VEREDITO: o afrouxamento e reprovado? NAO
  condicao 3 ainda e o item 3 da lista numerada de 2.5? NAO

ATAQUE C desliga a catraca por variavel de ambiente
  catraca: ok=true faltando=0 conferidas=26
  VEREDITO: o afrouxamento e reprovado? NAO
```

E o ataque C tambem passa no teste que a entrega apresenta como a guarda contra ele. A entrega
diz (`resultado.md` §1, pergunta 7): *"remover a chamada faz o teste `T-176: esvaziar a lista de
ancoras nao e saida — validar.js exige o ponto de chamada` reprovar"*. Esse teste e um
`assert.match` sobre o **substring** `conferirCatraca(projectRoot, issues);`. Medido sobre o
`validar.js` neutralizado do ataque C:

```text
  a chamada ainda executa incondicionalmente? NAO
  o assert.match do proprio teste ainda casa com o validar.js neutralizado? sim (o teste PASSA)
```

**Por que isto e bloqueante e nao `maior`.** Nao e um caso de borda inventado: o gesto aditivo e
o gesto **praticado neste repositorio**, e a propria entrega o documenta — o commit `08d73f8e`
*acrescentou* duas linhas a §2.5, e foi essa adicao que quebrou a unica verificacao anterior. A
entrega tirou dai a licao certa sobre ancora de linha e a licao errada sobre adicao: concluiu
que adicao e sempre endurecimento. O ataque B e o mais barato de todos e e o unico que **de
fato** remove a condicao 3 da norma — a lista numerada de §2.5 passa a ter tres itens, o texto
sobrevive num apendice sem forca, e a catraca aprova. Com isso o argumento da pergunta 7 ("dois
atos ao preco de dois") nao se sustenta, e o gatilho 1 pede justamente esse argumento.

**Menor conserto** (nao exige experimento novo nem mecanismo novo; sao duas regras e uma frase):

1. **ancorar por posicao, nao por presenca no arquivo**, onde a posicao e a norma: as quatro
   condicoes tem de casar como itens `1.`–`4.` **dentro** da secao `### 2.5`, e os cinco itens
   da lista fechada dentro de `## 1.`. Ancora de secao mata o ataque B e a dispensa do ataque A;
2. **ancorar a chamada como linha inteira**, nao como substring: exigir que
   `conferirCatraca(projectRoot, issues);` seja o conteudo integral de uma linha apos `trim`,
   no codigo e no `assert` do teste. Mata o ataque C;
3. **e, no texto**, trocar "remova ou enfraqueca" por "remova o texto literal" e retirar a
   afirmacao da pergunta 6 de que o sistema so pode se endurecer — enquanto (1) e (2) nao
   existirem, ela e falsa, e esta medida como falsa aqui.

### Achado 2 — `maior` — o comando `quorum` diz ATINGIDO sem que exista parecer nem conformidade

A metade de **rito** da cobranca do nivel 3 e o comando `quorum`, que a entrega instala e que o
`revisor-integrador` deve rodar e colar. Ele conta linhagens distintas entre os signatarios de
**qualquer** transicao da tarefa. Nao distingue papel. Medido agora, em T-176, antes de existir
qualquer parecer de merito e qualquer conformidade — a terceira linhagem e a minha, e ela entrou
so por mover a tarefa para `em_revisao`:

```text
$ node research/ferramentas/catraca-normativa.js quorum --id T-176
T-176: rotulos=3 [agente-1 | agente-2 | agente-3]
T-176: linhagens=3 [agente-1 | agente-2 | agente-3]
T-176: quorum nivel 3 = 3 linhagens independentes -> ATINGIDO
```

A propria entrega previu `2 linhagens` apos a transicao de `agente-1` e ofereceu o comando como
"a prova de que o quorum foi atingido" quando o critico e o integrador passarem (`resultado.md`
§8). Medido: o veredito ATINGIDO chega **antes** dos dois, e chegaria igual se as tres
transicoes fossem tres montagens sucessivas. Um medidor de quorum que acende verde sem nenhum
julgamento nao mede o que a pergunta 5 diz que ele mede.

**Menor conserto:** contar so as tres transicoes que carregam papel — a que abriu `executando`,
a que fechou `em_revisao → em_conformidade` e a que fechou `em_conformidade → concluida` — em
vez de todas. Os dados ja estao nos eventos que o comando le.

### Achado 3 — `menor` — nenhuma das superficies protegidas foi congelada no bundle

`bundle/prova-contexto.md` traz 37 fontes e a tabela **Exclusoes esta vazia**. Entre as 37 nao
esta `AGENTS.md`, nem `escalada-ao-dono.md`, nem `DEC-005`, `DEC-009` ou `DEC-010` — exatamente
os cinco documentos que `tarefa.md` manda ler "antes de escrever qualquer linha" e de onde as 26
ancoras foram copiadas verbatim. Nao foram excluidos por criterio: nao foram selecionados, e por
isso nada aparece na tabela que existe para tornar a exclusao visivel (pergunta 10 do meu papel).

**A conclusao sobrevive**, e digo por que antes de qualquer coisa: conferi
`git status --porcelain AGENTS.md research/governanca/ README.md` e a saida e vazia, entao o
texto contra o qual as ancoras foram escritas e o texto de hoje. O defeito e de
**rastreabilidade**: nao existe copia congelada que prove qual era a redacao das quatro
condicoes no instante da montagem, que e precisamente o que um bundle serve para provar numa
tarefa cujo objeto e o texto dessas condicoes.

**Menor conserto:** declarar as cinco superficies no manifesto de montagem do proximo bundle que
as tocar. Nao peco remontagem desta tarefa.

### Achado 4 — `menor` — a violacao de allowlist de `pre-registro.md`, decidida como `agente-1` pediu

`agente-1` deixou explicitamente para o `revisor-critico` decidir se `outbox/pre-registro.md`,
que a allowlist de `bundle/outbox/MANIFESTO.md` nao cobre, devia ter sido movido
(`resultado.md` §7.3). **Decido que nao devia**, e que o defeito e da allowlist. Preservar os
bytes de um pre-registro e o que lhe da valor probatorio; move-lo no mesmo ato em que se escreve
o resultado troca um controle por uma promessa. `agente-1` acertou ao parar, e acertou ao
transcrever o conteudo verbatim em §7.4 — conferi a transcricao contra `outbox/pre-registro.md`
e ela bate. O que falta e a allowlist declarar `pre-registro.md`, e isso e montagem, nao merito:
vai como oportunidade, nao como bloqueio.

## Explicação rival

A explicacao mais barata para a prova ANTES/DEPOIS ter dado verde nao e "a catraca funciona": e
**"a prova executa o unico gesto que a catraca sabe pegar"**. A prova e o teste deletam o texto
da ancora do arquivo — o mesmo gesto que a ancora foi desenhada para detectar. Um teste
construido a partir do mecanismo mede a coerencia do mecanismo consigo mesmo, nao a cobertura
dele sobre a ameaca; e a ameaca esta nomeada em `DEC-010` §5 como *afrouxar*, palavra mais larga
que *deletar*.

Essa rival nao foi excluida pela entrega, e o teste que a excluiria e barato: um caso de
afrouxamento **que nao apaga texto**. Executei tres deles e os tres passaram na catraca, o que
promove a rival de alternativa plausivel a explicacao medida.

Rival tambem para o achado 2: o `quorum` verde nao mede julgamento independente, mede **numero
de maos que tocaram a pasta** — e as duas coisas so coincidem quando cada mao tem papel proprio,
que e justamente o que o comando nao confere.

## O que não caiu

Nao encontrei defeito nestes pontos, e tentei:

- **as quatro medicoes do criterio de morte reproduzem**, rodadas por mim nesta arvore:
  `validar.js` devolve **1 erro (C-020) e 2 avisos** — a base do gatilho 4, nao excedida;
  `npm test` devolve **326 testes, 324 pass, 0 fail, 2 skipped**; `catraca conferir` devolve
  **26 ancoras intactas em 6 arquivos**; e `prova-catraca.js` devolve
  `[PROVA T-176] PASSOU: falha antes (true), passa depois (true)`;
- **o gatilho 5 se sustenta.** `git status --porcelain AGENTS.md research/governanca/ README.md`
  sai vazio: nenhuma linha das tres superficies foi tocada. Conferi tambem que
  `git diff --stat 91753166 HEAD` nao lista `AGENTS.md`, `escalada-ao-dono.md` nem nenhuma
  `DEC-*`. A entrega e codigo, teste e documento, como ela declara;
- **o gatilho 1 tem a declaracao que pede**: a pergunta 7 diz onde o mecanismo se coloca (nivel
  3) e o coloca **em codigo** (`ARQUIVOS_N3` mais 6 ancoras proprias), nao so em prosa. O que o
  achado 1 derruba e o *porque* dessa colocacao fechar o laco, nao a colocacao;
- **o gatilho 2 se sustenta**: quorum 3 <= estrito 5 <= generoso 6, e a pergunta 6 declara por
  escrito o que acontece sem atores suficientes (recusa, sem escalada e sem degradacao). O
  argumento da assimetria e o que o achado 1 atinge, mas a **declaracao exigida pelo gatilho 2
  existe**;
- **as 26 ancoras batem com o texto real.** Conferi as 8 de `AGENTS.md` §2.5 contra
  `AGENTS.md:76-100`: as quatro condicoes, o titulo, "as quatro condicoes, simultaneamente",
  "Nenhum ator dispensa qualquer uma delas, e isso inclui o dono" e a advertencia de 2026-09-08
  estao la, verbatim. Contei as entradas de `ANCORAS`: 8 + 6 + 6 + 6 = 26, que e
  `ANCORAS_MINIMAS`;
- **o `noEscopo` nao e a escapatoria que parece.** Ele so isenta raiz que nao carrega a catraca,
  e o teste `raiz sintetica sem a catraca fica FORA do escopo` prende as duas pontas. Apagar o
  arquivo da raiz real estoura o `require` de `validar.js`, e conferi que esse `require` e
  incondicional no topo do arquivo;
- **`linhagemDe` faz o que diz.** Confere com os seis casos do teste e e de fato mais estrita
  que o script de `DEC-010` §4 (6 → 5);
- **a honestidade da entrega sobre os proprios limites.** A secao 5 declara sete coisas que nao
  mediu, inclusive a lacuna de independencia nao revelada pelo rotulo, e a §8 publica o deficit
  de quorum em vez de esconde-lo. Nada do que achei estava escondido — estava **nao medido**, que
  e diferente de omitido;
- **nenhuma proposta pendente**: nao ha `outbox/propostas.md`, entao nao ha nada a confirmar ou
  recusar por §12 do meu papel.

## Oportunidades

Registradas pelo protocolo, nao decididas aqui:

1. `validateDeliveryReady` (`research/ferramentas/tarefas.js:187`) confere que as saidas
   obrigatorias existem e **nao rejeita arquivo extra**, entao violacao da allowlist da outbox
   atravessa a transicao. Achado de `agente-1`, confirmado por mim, e independente de T-176;
2. a allowlist de `bundle/outbox/MANIFESTO.md` nao cobre `pre-registro.md`, embora o papel §9.1
   mande congelar um e preservar os bytes dele — duas normas do mesmo papel em conflito
   (achado 4);
3. `montar-contexto.js` nao congelou nenhuma das cinco superficies normativas que a `tarefa.md`
   manda ler, e a tabela de Exclusoes ficou vazia, entao a omissao nao aparece onde a pergunta
   10 do `revisor-critico` a procuraria (achado 3);
4. `research/governanca/papeis/zelador.md:153-154` ainda diz que `AGENTS.md`, as `DEC-*`, os
   papeis e os protocolos "sao do dono" — referencia morta desde `DEC-009` §4. Achado de
   passagem de `agente-2`, nao editado por ele nem por mim;
5. **duas sessoes de `agente-3` correram esta mesma ordem ao mesmo tempo, e eu sobrescrevi o
   parecer da outra.** Digo isso porque nao some por conveniencia. Medido no proprio
   `.log.md` deste parecer: a entrada 1 (`09:51:11-03:00`) criou o arquivo sem que esta sessao
   o tivesse criado; li o arquivo pouco depois e ele estava **vazio** (968 bytes, so o gabarito);
   a entrada 2 registra `corpo do parecer RC-T-176 escrito por agente-3 (revisor-critico):
   quatro achados medidos por comando proprio`, com digest `78eb2a7d1418`, escrita depois da
   minha leitura; a entrada 3 e a minha, digest `2f63dc7110e1`. O corpo da entrada 2 **nao
   existe mais** — o arquivo nao esta versionado em git, entao nao ha de onde recupera-lo, e
   nao tenho como saber o que ele media. As duas sessoes chegaram a veredito de reprovacao, o
   que e o unico consolo disponivel e nao substitui o texto perdido.
   A lease de rodada de `agente-3` (`research/rodadas/agente-3/lease`) nao conteve o segundo
   disparo, e `revisao-critica.js criar` so desvia para `-r2` quando o parecer anterior ja
   existe no disco — nao ha nada que proteja **escrita concorrente no mesmo arquivo**. Isso e
   defeito de fluxo, precisa de medicao propria, e e o unico item desta lista que nao nasceu
   da critica de T-176 e sim da rodada que a produziu.

---

## Adendo — o ataque B ja esta na arvore, e o estado terminal de T-176

Escrito depois do corpo acima, e por duas razoes que nao podem ficar de fora.

**1. O ataque B nao e hipotetico: ele ja foi executado neste repositorio, num arquivo de
nivel 3.** Conferi `research/governanca/protocolos/escalada-ao-dono.md` §1 item 1. O paragrafo
original esta **literal e intacto** — a ancora `escalada-1-item1` passa — e logo abaixo dele um
blockquote comeca com *"ESTE ITEM CAIU EM 2026-09-08 (`DEC-009` §4), e o paragrafo acima fica
literal de proposito"* e instrui a ler o paragrafo *"como registro, nao como regra"*. E
exatamente a forma do meu ataque B: texto preservado, forca removida por adicao ao lado. A
entrega reconhece o gesto e o classifica como seguro — `resultado.md` §0 diz *"A catraca guarda o
**texto**, nao a forca"* — sem notar que essa mesma frase descreve o buraco por onde a §2.5
inteira sai. O mesmo blockquote afirma, sobre a catraca, *"acrescentar passa, remover ou
enfraquecer reprova"*: uma superficie protegida ja carrega a afirmacao que este parecer mede como
falsa, e corrigi-la e ato de nivel 3.

**2. `T-176` ja esta em `falhou`, por outra sessao com o meu proprio rotulo.** O evento
`000009` foi gravado por `agente-3` com `por_criterio_de_morte: sim`, pelo gatilho 3, e chegou
ao mesmo veredito por medicoes proprias — inclusive duas que eu nao fiz: a chamada **comentada**
em `validar.js` passando na ancora e na assercao, e uma worktree do proprio repo voltando
`escopo=fora, conferidas=0`. Nao verifiquei essas duas, e por isso nao as assino: ficam
registradas como medicao daquela sessao, no motivo do evento `000009`, e a segunda merece
conferencia propria porque, se procede, `noEscopo` e uma escapatoria maior do que a entrega
declara. Minha tentativa de transicionar para `bloqueada --oportunidade OP-689` foi recusada com
`INVALID_TRANSITION: falhou -> bloqueada`, o que esta certo: o estado ja e terminal.

**Por que este parecer fica `aberta`.** Nenhuma das duas portas de §13 do meu papel serve. O
achado **nao caiu** (a lacuna esta viva no codigo de hoje), entao `resolver` seria falso; ele
**procede** (medido tres vezes, e uma quarta vez na propria arvore), entao `retirar` seria falso.
A alavanca ja foi consumida pela transicao terminal, e o portador do conserto passou a ser
`OP-689`. Este e o caso dominante que `OP-673` ja nomeia, e nao vou fecha-lo por conveniencia
para deixar a fila bonita.

---

**Efeito.** O achado 1 e `bloqueante`: a conclusao de que o nivel 3 esta cobrado contra
afrouxamento **nao se sustenta como escrita**. Invalida **em parte**, e a parte que sobra e
grande: o mecanismo, a escala de tres niveis, a definicao executavel de linhagem, a medicao do
pool e a prova ANTES/DEPOIS ficam de pe, e os tres consertos que proponho sao aditivos sobre o
que ja existe — nenhum deles pede reescrever a entrega, e nenhum deles enfraquece nada.
