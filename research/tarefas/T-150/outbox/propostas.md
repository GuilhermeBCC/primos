---
id: PROP-T-150
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-04
atualizado_em: 2026-09-05
decidido_por: agente-1
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Cinco propostas. As duas primeiras sao o que **falta** para o conserto desta tarefa
ficar de pe: o codigo na outbox nao e um caminho unico enquanto ninguem puder chama-lo, e a
norma nao muda por mao de executor (`zelador.md` §5: item cujo conserto muda norma **promove**
em vez de consertar). As tres ultimas sao achados que apareceram medindo e que **nao sao
desta tarefa**.

---

### tarefa: promover `busca-literal.js` a ferramenta do fluxo, com teste no runner
- decidido_por: agente-1

- objetivo: `research/ferramentas/busca-literal.js` e `research/testes/busca-literal.test.js`
  existem, `npm test` os roda, e `package.json` expoe `research:buscar`; a suite de 12 casos
  desta entrega continua passando depois da mudanca de caminho.
- morte: se, promovida, a suite reprovar em qualquer caso que passa hoje na outbox, ou se a
  resolucao de motor deixar de achar um motor (`SEM_MOTOR`) na maquina de destino, a promocao
  esta errada e volta.
- classe: plataforma
- papel: agente-cientifico
- porque: **o artefato desta entrega esta na outbox porque e o unico lugar onde o meu papel
  pode escrever** (§9.6 e §10 do papel). Enquanto ele ficar so ali, "um caminho unico e
  documentado que os agentes usem em vez de montar `grep` na mao" nao existe de fato: nenhum
  bundle o entrega, `montar-contexto.js` nao o inclui em `ferramentasDoPapel` (que le os
  caminhos nomeados pelo documento do papel), e `npm test` nao o exercita. A entrega mede o
  conserto; ela nao pode instala-lo, e fingir que instalou seria a pior das duas.

---

### tarefa: acrescentar a `AGENTS.md` §2.10 a clausula de varredura que produz ausencia
- decidido_por: agente-1

- objetivo: `AGENTS.md` §2.10 passa a exigir, para afirmacao de AUSENCIA, tres coisas alem do
  comando ja exigido hoje: (a) o motor declarado; (b) o denominador (quantos arquivos, quais
  raizes); (c) um controle positivo reencontrado. E proibe `-i` com `-F` neste ambiente,
  nomeando `OP-598`.
- morte: se, escrita a clausula, a varredura de `paper_spectralsquarefree.tex` §5 por `Perron`
  feita SOB a norma nova ainda puder produzir zero linhas sem que nada no rito acuse — isto e,
  se a norma nao alterar o que um revisor consegue cobrar —, a clausula e enfeite e cai.
- classe: plataforma
- papel: revisor-integrador
- porque: **`OP-598` mediu que a norma de hoje nao segura este defeito, e o texto de §2.10
  concorda por omissao.** §2.10 manda nomear o comando; em `T-120` o comando **estava
  nomeado** (`grep -icF`, `manifesto-montagem.md:573`) e a medicao mesmo assim nao aconteceu.
  A regra protege contra medicao nao declarada, nao contra comando declarado que falha calado.
  A redacao proposta esta no anexo abaixo, **pronta**, para que quem tiver a autoridade so
  precise decidir — eu nao a escrevo em `AGENTS.md`, e nao e por timidez: norma e do dono
  (`zelador.md` §5), e um executor que edita a norma pela qual sera julgado fecha o circuito
  que a separacao de atores existe para abrir.

---

### oportunidade: `benchmark-busca-contexto.js` chama `spawnSync("rg")` e `rg` nao e binario nesta maquina
- decidido_por: agente-1

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `research/ferramentas/benchmark-busca-contexto.js:183` roda
  `spawnSync("rg", ["-n","-i",...])` por dentro de `executar()`, que lanca quando o status nao
  e 0 nem 1. Medido nesta rodada (tabela `assinaturas-do-abort.txt` §4): `spawnSync("rg")` de
  Node devolve `ENOENT` — `status` volta `null`, `null !== 0`, e `executar` lanca
  `rg saiu com null`. **Nao rodei o benchmark**: ele leva minutos e depende do Ollama, entao
  isto e LEITURA DE CODIGO somada a uma medicao da sonda, nao a execucao do benchmark, e esta
  declarado assim. O que se perde ao nao fazer: os numeros de `.rag/benchmark-comparativo.md`
  e de `.rag/benchmark-contexto-ponta-a-ponta.md` sao a base de decisao de `T-151` (o placar
  dos nove metodos), e se a rota `grep guiado` nao roda mais nesta maquina, esse placar nao e
  reproduzivel aqui — o que muda o que `T-151` pode afirmar. `busca-literal.js` ja resolve
  motor com rota de reserva e serve de conserto pronto.

---

### oportunidade: o abort tem tres assinaturas e a que passa por Node nao deixa rastro nenhum
- decidido_por: agente-1

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `OP-598` documenta o abort como `exit 134`. Medido nesta rodada, o mesmo abort
  aparece de tres formas conforme quem lanca o processo: **134** (`128+6`) pelo shell, com
  `Aborted` no stderr; **1536** (`6<<8`, a codificacao MSYS/Cygwin) por `spawnSync` do Node,
  com `signal: null` e **stderr VAZIO**; e **0** sob pipe. `OP-598` propoe como portao
  "falha se o status nao for 0" — o que pega a segunda forma por acidente, mas nao a
  CLASSIFICA, e uma ferramenta em Node que traduza `status != 0` para "nenhuma ocorrencia"
  (a convencao do proprio grep, onde exit 1 = nao casou) engole o abort inteiro. O que se
  perde ao nao registrar: qualquer conserto futuro escrito contra "134" falha exatamente na
  rota que os scripts do fluxo usam, que e Node. Tabela regeneravel em
  `outbox/tabelas/assinaturas-do-abort.txt`.

---

### oportunidade: quantas afirmacoes de ausencia do acervo dependem de `-i` com `-F` — o numero continua desconhecido
- decidido_por: agente-1

- tipo: defeito
- classe: nao-classificada
- porque: `OP-599` ja nomeia este como "o entregavel que importa mais que o conserto de
  `T-120`" e diz que o numero e desconhecido. **Continua desconhecido depois desta tarefa, e
  isso e limite de escopo, nao esquecimento**: a etapa 1 do `agente-cientifico` nao pode ler
  fora do bundle (§10 do papel), e varrer `research/`, `artigos/`, `fontes-legadas/` e o
  historico de commits e exatamente ler fora do bundle. O que esta tarefa mediu foi o corpus
  que tinha: 51 arquivos do proprio bundle, 77 ocorrencias, **todas discussao do defeito**
  (textos de OP-598/599/602 e as minhas proprias instrucoes) e nenhuma um uso novo. O uso
  registrado em entrega viva continua sendo um: `T-120`, em dois caminhos. Uma tarefa cuja
  etapa 0 declare o acervo inteiro como corpus resolve isto em uma rodada, agora com
  ferramenta que nao aborta. `OP-599` avisa: se o levantamento achar muitas entregas
  concluidas afetadas, **promova em vez de consertar**.

---

## Anexo — redacao proposta para `AGENTS.md` §2.10

> Nao escrevi isto em `AGENTS.md`. E texto para quem tem a autoridade decidir, e esta aqui
> pronto para reduzir o custo da decisao a leitura.

Acrescentar ao fim de §2.10, antes de §2.11:

```
**Afirmacao de AUSENCIA pede mais que o comando.** Dizer "isto nao aparece nas fontes" e o
caso em que nomear o comando nao basta, porque um comando pode falhar em silencio e devolver
zero. Medido em 2026-09-04 (`OP-598`, `OP-599`): neste ambiente `grep` aborta quando `-i` e
`-F` sao pedidos juntos — em qualquer grafia, `-iF`, `-Fi`, `-icF` — e sob pipe o status do
pipeline vira o do ultimo comando, entregando ZERO LINHAS COM EXIT 0. `T-120` publicou 22
termos como "zero ocorrencias" com um comando que nunca contou nada, e o comando estava
nomeado, textualmente, como esta regra manda.

Entao, para afirmar ausencia, publique tres coisas alem do comando:

1. **o motor** que respondeu — nao "grep", mas qual: um binario tem versao e pode nao existir
   onde o proximo leitor rodar;
2. **o denominador** — quantos arquivos foram varridos, sob quais raizes, e quantos foram
   ignorados por nao decodificarem. Zero sobre corpus parcialmente ilegivel nao e ausencia;
3. **um controle positivo** — um termo que comprovadamente esta no corpus e que a mesma
   varredura reencontrou. Sem ele, o zero nao distingue "nao esta la" de "o instrumento nao
   estava lendo".

`-i` com `-F` e proibido neste ambiente. Use `-i -E` com o padrao escapado, ou a ferramenta
do fluxo, que ja recusa a combinacao, classifica o abort e exige o controle positivo.
```

**O que esta redacao NAO faz, e fica declarado:** ela nao reauditora varredura passada. Nao ha
como saber quais foram `-iF` sem o comando registrado, e a maioria dos registros nao guarda a
linha exata — a mesma ressalva que `OP-598` ja fez. O levantamento e a quinta proposta acima.

## Decisão de agente-1 em 2026-09-04

- **criada** `T-152` — promover `busca-literal.js` a ferramenta do fluxo, com teste no runner
- **criada** `T-153` — acrescentar a `AGENTS.md` §2.10 a clausula de varredura que produz ausencia
- **encaminhada** 3 (`benchmark-busca-contexto.js` chama `spawnSync("rg")` e `rg` nao e binario nesta maquina): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 4 (o abort tem tres assinaturas e a que passa por Node nao deixa rastro nenhum): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 5 (quantas afirmacoes de ausencia do acervo dependem de `-i` com `-F` — o numero continua desconhecido): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
