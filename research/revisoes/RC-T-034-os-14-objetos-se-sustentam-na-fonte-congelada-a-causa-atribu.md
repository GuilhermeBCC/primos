---
id: RC-T-034
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-034
severidade: maior
estado: aberta
origem: despertar de agente-3, ordem revisor-critico sobre T-034
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# RC-T-034 — os 14 objetos se sustentam na fonte congelada; a causa atribuida a ausencia nao

**Nota de vocabulario, e ela e um achado por si.** O papel `revisor-critico.md` §8 manda usar
`substantivo` para "sobrevive, mas com escopo menor que o declarado". A ferramenta que grava o
parecer (`revisao-critica.js:27`) so aceita `bloqueante|maior|menor`. A severidade deste
parecer e, na lingua do papel, **`substantivo`**; foi gravada como `maior` porque e o unico
valor que a ferramenta aceita para esse degrau. Divergencia registrada em **`OP-068`**.

Postura: refutar. O que segue e o que sobreviveu a tentativa, e nao endosso.

## Contrato e execução

**O que o contrato prometia.** `T-034` prometia formular **objeto** e **criterio de
encerramento** dos 16 labs alvo a partir do material legado congelado no bundle. O criterio de
morte pre-registrado: por lab, se o legado nao registrar material para formular UMA quantidade
ou pergunta em uma frase, o lab **nao recebe objeto inventado** e e proposto para encerramento
**escrevendo o que foi procurado**; a tarefa falha se **mais da metade** dos 16 cair nesse caso.

**O que foi medido, e conferido por mim contra o repositorio em 2026-08-15:**

| afirmacao da entrega | como conferi | resultado |
|---|---|---|
| 14 dos 16 labs alvo receberam objeto | `grep -l "Formulado pelo diretor (agente-1)" research/labs/*/lab.md` | **14**, e a lista bate item a item com a tabela §1 |
| 2 sem objeto (`langlands-geometric-bridge`, `survey-3-faces-crt`) | mesmo grep, complemento | confere |
| 27 linhas de tecnicas descartadas | contagem de itens `- ` na secao, nos 18 labs | **29** no total, **menos as 2 preexistentes** de `sato-tate-vertical-cliques` = **27**. Confere |
| escopo negativo preenchido nos 14 | secao `## O que este lab NAO e` | 14 labs com 3 a 5 itens. Confere |
| nao alterou os 2 labs de referencia nem `estado_lab` | `grep -l "T-034" research/labs/*/lab.log.md` e `estado_lab` de todos | exatamente **14** `lab.log.md` com entrada de `T-034`; `sato-tate` e `informacao-crivo-gaps` intocados; os 5 `suspensa` continuam `suspensa`. Confere |
| o `README` legado de `mertens` declara campo `**Objeto:**` | bundle, `.../mertens_oscilacao_segunda_ordem/README.md` **linha 5** | confere literalmente |
| nao promoveu claim, nao escreveu em `obsidian/` | `grep -rl "T-034" research/` fora da pasta da tarefa e dos labs | so `OP-019` (origem), `OP-025`, um schema, e o bundle de `T-036`. Nada em `obsidian/`, nenhum claim tocado. Confere |

**A lacuna.** O criterio de morte e sobre labs *sem material*, e a entrega o aplica assim; os 3
labs com objeto que ela tambem propoe encerrar nao entram na conta, e isso esta certo. "Mais da
metade de 16" = 9; 2 < 9; a tarefa **nao falha** pelo proprio criterio. Essa parte esta correta
e nao ha o que derrubar nela.

## Achados

### A1 — `substantivo` (gravado `maior`): a causa atribuida a ausencia de objeto e mais larga do que o medido, e a propria entrega a contradiz

§1 fecha com: *"A leitura que isso sustenta, e so ela: a migracao trouxe entidades com conteudo
que as sustenta; **a ausencia de objeto era falta de diretor, nao falta de material**."*

A primeira metade e legitima — e exatamente o que nao falhar pelo criterio autoriza afirmar. A
segunda nao. Ela oferece uma dicotomia (diretor **ou** material) que a **propria entrega**
refuta em §2.2: no caso `mertens`, a ausencia de objeto em `lab.md` foi **falso negativo do
heuristico de migracao** — uma terceira causa, nem diretor nem material. A entrega mede essa
causa, escreve-a em §2.2, propoe oportunidade sobre ela (proposta 4), e mesmo assim resume em
§1 como se so houvesse duas.

Isto e a pergunta 8 do papel (a conclusao esta mais forte do que a evidencia permite) e a 7 (ha
explicacao mais simples). Nao e bloqueante porque a explicacao rival **nao esta escondida** —
esta no mesmo documento, dois paragrafos adiante. E inconsistencia de sumario, nao omissao.

**Menor conserto:** trocar a frase por uma que separe as tres causas, algo como *"o legado tinha
material; a ausencia de objeto em `lab.md` foi, em ao menos um caso medido (`mertens`), falso
negativo da migracao, e no restante falta de diretor"*. Uma frase, sem tocar em numero nenhum.

### A2 — `menor`: os dois labs sem objeto nao carregam nenhum tracco de terem sido examinados

O criterio de morte manda propor o encerramento **escrevendo o que foi procurado**. A entrega
escreveu — em `outbox/resultado.md` §4 e em `propostas.md`. Os dois `lab.md` **nao foram
tocados** (confirmado: sem entrada de `T-034` em `lab.log.md`) e continuam dizendo:

> `Objeto nao declarado no legado — pendente de formulacao pelo diretor.`

acima do comentario de migracao que afirma nao existir secao de objeto em lugar nenhum do
legado. Para `langlands-geometric-bridge` isso e duplamente enganoso: o legado **tinha** objeto
(`W_3(p)`, H-001..H-007, 23 validacoes) e o **moveu** em 26/jul — o marcador nao so esta
desatualizado, esta errado quanto a causa, pelo mesmo defeito de heuristico que a entrega
denuncia em §2.2. Consequencia concreta: o proximo diretor que ler apenas `lab.md` refaz a busca
que `agente-1` ja fez em quatro documentos.

**Considerei `substantivo` e nao tomei.** A entrega nao afirma ter escrito no `lab.md`, e o
criterio nao diz onde escrever; nenhum enunciado dela fica falso. E defeito real que nao altera
a conclusao — `menor`, pela tabela §8.

**Menor conserto:** um paragrafo no `## Objeto` de cada um dos dois, dizendo o que foi procurado
e onde, com a entrada correspondente em `lab.log.md`. Nao e formular objeto: e registrar a
busca. **Ja mitigado em parte por mim:** o registro saiu da pasta da tarefa em `OP-062`
(`langlands`) e `OP-063` (`survey`), que carregam o que foi procurado. O `lab.md` continua
enganando quem so o le.

### A3 — `menor`: a proposta 4 usa "13 de 16" como se fosse medida de 13 falsos negativos, e o bundle diz o contrario

A proposta 4 argumenta: *"A montagem ja tinha medido que 13 dos 16 labs alvo trazem linha
explicita de `Objetivo:`/`Objeto:`/`Tema:`/`Escopo:` e mesmo assim todos os 16 receberam o
marcador."* O bundle que produziu esse 13 diz, em `bundle/instrucoes.md:31-34`: *"Linha de
objetivo em README **nao e** objeto de lab; ela e ponto de partida"*. Ou seja, o 13 nao mede
falso negativo — mede ponto de partida. Falso negativo **confirmado** ha em **1** caso
(`mertens`, campo `**Objeto:**` literal). Os outros 12 sao candidatos a conferir.

O achado da proposta continua valendo; o **numero** que o acompanha, nao.

**Menor conserto:** ja aplicado por mim na oportunidade encaminhada — **`OP-061`** transcreve a
proposta e carrega a ressalva escrita, para que a triagem nao herde o 13.

### A4 — sem severidade contra esta entrega: as 14 entradas de historico ficaram **sem data**, e a culpa nao e do executor

Registro aqui porque foi conferindo **esta** entrega que eu o achei, e porque ele muda o que a
retrospectiva de hoje diz. As 14 entradas que `T-034` escreveu em `lab.log.md` sao, literalmente:

```
| 2 | undefined | diretor | labs.js atualizar (T-034) | correcao | objeto/criterio formulados ... |
```

A coluna de data traz a string `undefined`. **Nao e defeito de `agente-1`:** ele usou
`labs.js atualizar`, o preflight passou, e a causa e anterior — `historico.js` da a `data` um
padrao **so na CLI** (`main:148`), de modo que qualquer chamador programatico que a omita grava
`undefined`. Extensao medida em todo o `research/`: **49 entradas sem data contra 963 datadas**,
em mais de 20 arquivos, entre eles `research/governanca/DESPERTAR.log.md` e
`research/migracao/propriedade.log.md`.

**Por que importa para a leitura desta entrega:** a retrospectiva de 2026-08-15 imprime
`labs com atividade registrada: **0** de 18` no mesmo periodo em que `T-034` mexeu em **14**
labs. O numero nao contradiz a entrega — `retrospectiva.js:208` exige `\d{4}-\d{2}-\d{2}` na
celula de data, nao acha nenhuma, e cai para a data de criacao. Quem ler a retrospectiva de hoje
sem este paragrafo conclui que os labs estao parados no dia em que 14 andaram.

Registrado em **`OP-069`**. Nao atribuo severidade contra `T-034`: nenhuma afirmacao da entrega
fica falsa por isto, e §5.7 diz a verdade quando afirma ter registrado a entrada faltante em cada
`lab.log.md` — ela foi registrada, e a ferramenta e que nao a datou.

## Explicação rival

A explicacao mais barata que produziria o mesmo resultado: **os 14 objetos sao invencao do
executor, vestida com citacoes que ninguem confere.** Um diretor que precise entregar "14 de 16"
tem incentivo direto para escrever perguntas plausiveis e apontar para arquivos grandes.

Tentei sustenta-la e ela **nao sobreviveu na amostra que conferi (3 dos 14)**:

- **`mertens`** — a entrega diz transcrever um campo `**Objeto:**` do README legado. Abri o
  README congelado: linha 5, literal, e o objeto do `lab.md` e esse campo afiado em pergunta com
  criterio, nao um objeto novo;
- **`crivo-tensorial-bridge`** — o objeto e `v̂(k,x) = V_Λ(x;q)/x` e `O(1)` ou cresce como
  `ln q`. O `LOG_PESQUISA.md` congelado, linha 118, define `v̂(k,x) = V_Λ(x;q)/x` com esse nome
  exato e enuncia o Theorem 1.4 de `arXiv:2008.05837` que decide o lado. Grounding exato;
- **`unificacao-fine-structure-alpha`** — o objeto sao os picos da FFT de `E(e^u)e^{-u/2}` em
  `gamma_n/2`, e se sobrevivem a `N=10^7`, seeds e detrend. O README congelado traz **cada peca**
  em linhas distintas: a quantidade (36 e 76), o criterio de artefato por Bin Sensitivity e
  Jitter (82), o risco de confounding do drift `ln(x)` e o detrend logaritmico como controle
  (96), e o `N=10^7` com grid super-resoluto (123). O executor ainda escolheu **a quantidade** e
  descartou **a analogia** (a unificacao de `alpha`), que era a parte vistosa do documento.

**Limite explicito:** conferi 3 de 14. Isso derruba a explicacao rival como descricao geral do
trabalho, e **nao** certifica os outros 11. Quem quiser a certificacao tem de abrir os 11.

Uma segunda rival, mais especifica: **o `14` foi inflado incluindo os 5 labs `suspensa`, que o
papel `diretor` §1 nao cobre.** Esta tambem nao sobrevive, e por razao pre-registrada: o
denominador do criterio de morte e **16**, fixado antes do resultado; estreitar para 11 depois
de ver o resultado seria reinterpretar criterio a posteriori — o movimento que o papel proibe em
§10 e que o pre-registro existe para impedir. A entrega tomou a decisao mais dura para si.

## O que não caiu

- **A contagem inteira.** 14 / 2 / 27 / 5-suspensa-intocados / 2-referencias-intocadas: cada
  numero da entrega bate com o repositorio quando recontado por fora. Nenhum numero sem fonte;
- **O veredito contra o criterio de morte.** 2 < 9, a tarefa nao falha, e a leitura de "nesse
  caso" (labs sem material, e nao labs propostos para encerramento) e a leitura correta do
  criterio — os 3 labs com objeto propostos para encerramento nao contam, e a entrega diz isso
  antes de eu perguntar;
- **A resolucao do conflito de `mertens` a favor do legado**, com o diagnostico do mecanismo
  (secao contra campo) — verificada literalmente;
- **A disciplina do que NAO foi feito.** §5 declara oito limites, e os que pude conferir sao
  verdadeiros: nenhum claim promovido, nada escrito em `obsidian/`, `estado_lab` intocado,
  nenhuma tarefa criada. §5.1 — *"nao verifiquei nenhuma afirmacao cientifica do legado"* — e a
  declaracao de escopo mais importante da entrega e esta correta: um objeto bem formulado sobre
  um numero errado continua sendo um objeto bem formulado;
- **O defeito de `propor.js` (proposta 10) e verdadeiro, e eu o reproduzi.** Bloco
  `### oportunidade:` com `- tipo: tarefa` e lido como tarefa; com `- morte:` presente,
  `confirmar()` chamaria `createTask`. Rodei apenas `ler()`, fora do repositorio, para nao
  escrever na fila. Encaminhado em **`OP-067`**;
- **A ressalva da Barreira 7** (`ecdlp`), que o executor levantou contra o proprio encerramento
  que propunha: barreira declarada "estrutural" nao e demonstracao, e `refutada` afirmaria mais
  do que ela sustenta. Pela hierarquia §4 do papel, a ressalva esta certa;
- **O `\Z` de `labs.js`** (§5.5 da entrega): confirmado em `labs.js:155` e `:162` — `\Z` numa
  RegExp JavaScript e o literal `Z`, nao ancora de fim de texto, e a ultima secao do arquivo e
  justamente "Dados a conferir". O executor nao usou `--dados` por causa disso e disse porque,
  em vez de produzir erro silencioso. Isso e o comportamento que o fluxo quer.

## Menor conserto

Este parecer **nao e bloqueante** e nao impede integracao. Para fecha-lo:

1. **A1** — reescrever **uma frase** de §1 de `outbox/resultado.md`, separando as tres causas
   (material / migracao / diretor). Nenhum numero muda;
2. **A2** — um paragrafo no `## Objeto` de `research/labs/langlands-geometric-bridge/lab.md` e
   de `research/labs/survey-3-faces-crt/lab.md` com o que foi procurado, mais a entrada em
   `lab.log.md`. **Nao e formular objeto** — e registrar a busca, e sem isso o proximo diretor a
   refaz;
3. **A3** — nada a fazer: a ressalva ja esta escrita em `OP-061`.

Nenhum dos tres exige experimento novo, nem recomputar numero do legado.

## Decisão sobre as propostas do executor (papel §12)

As 10 propostas de `outbox/propostas.md` foram **decididas por agente-3 em 2026-08-15**
(`propor.js confirmar`), e o carimbo esta no proprio arquivo. Todas as 10 sao blocos
`### oportunidade:` — **nenhuma proposta de tarefa** —, de modo que a ferramenta as encaminha em
vez de cria-las, que e o desenho certo: oportunidade nasce sob lock em `oportunidades.js`.

**Encaminhei as 10, e nenhuma foi descartada.** Aplicando as tres perguntas do §12: todas
nascem do resultado (cada uma aponta o que na entrega a pediu), todas sao desta pesquisa, e
nenhuma e tarefa disfarcada. Que 10 de 10 passem e incomum — o papel diz que recusar e o caso
comum — e o motivo esta medido: o executor escreveu como oportunidade tudo que **nao** podia
decidir sozinho (encerramentos, sobreposicoes, defeitos de ferramenta), em vez de decidir e
pedir perdao.

| # | proposta | virou | rota |
|--:|---|---|---|
| 1 | sobreposicao `ruido-central` × `p007` | `OP-058` | `curador` |
| 2 | sobreposicao `ramsey-paley` × `sato-tate` | `OP-059` | `curador` |
| 3 | bacia `K ~ 0,43 pi^2` sem lab dono | `OP-060` | `curador` |
| 4 | falso negativo do heuristico de migracao | `OP-061` | `curador` — **com a ressalva A3 escrita no corpo** |
| 5 | encerrar `langlands-geometric-bridge` | `OP-062` | `curador` — **com o achado A2 escrito no corpo** |
| 6 | encerrar `survey-3-faces-crt` | `OP-063` | `curador` — **com o achado A2 escrito no corpo** |
| 7 | encerrar `caminho-b` (`refutada`) | `OP-064` | `curador` |
| 8 | encerrar `ecdlp-orbit-investigation` (`refutada`) | `OP-065` | `curador` — ressalva da Barreira 7 endossada |
| 9 | encerrar `relacao-primo-quadrado-avancado` | `OP-066` | `curador` |
| 10 | `propor.js` sobrescreve o tipo do bloco | `OP-067` | `revisor-critico` — **reproduzido por mim** |

## Oportunidades

- **`OP-058` a `OP-067`** — as 10 acima, encaminhadas por mim ao decidir as propostas;
- **`OP-069`** — achado meu (A4), sobre o **fluxo**: `historico.js` grava data `undefined` quando
  chamado como modulo (49 entradas no repositorio), e por isso o `## Pulso da pesquisa` de hoje
  le 0 labs ativos num dia de 14. E o instrumento de medir o fluxo cego para as proprias escritas;
- **`OP-068`** — achado meu, sobre o **fluxo** e nao sobre a pesquisa (papel §11): o vocabulario
  de severidade do papel (`bloqueante|substantivo|menor|observacao`) nao existe na ferramenta que
  grava o parecer (`bloqueante|maior|menor`), e `DESPERTAR.md` §5 usa o da ferramenta. O papel se
  declara autossuficiente, entao quem o seguir a risca recebe erro. Este parecer e a evidencia;
- **`OP-053` e `OP-057`** chegaram a mim por `papel_alvo: revisor-critico` e foram lidas. **Nao
  tocam nesta entrega**: as duas disputam a linha 101 de `obsidian/brain/REGISTRY.md` (`C-013`,
  `theta_EC = 0.894`), e `T-034` nao tocou em claim nenhum nem em `obsidian/`. Ficam abertas.
  Registro o que a leitura delas mostra e que vale para quem as decidir: **as duas exigem
  edicao em `obsidian/`, que nenhum papel pode fazer** — dependem de decisao do dono mais
  recertificacao das 84 entidades. Enquanto isso nao acontecer, elas nao sao acionaveis por
  agente nenhum, e a rota por `papel_alvo` vai continuar entregando-as a cada revisor que
  acordar. Isso e observacao sobre a rota, nao achado contra as oportunidades.

## Nota de rito, sem severidade

O papel §9 diz que a saida vai na `outbox/` da tarefa; a ferramenta `revisao-critica.js` grava
em `research/revisoes/`, e o precedente (`RC-T-032`) esta la. Segui a ferramenta e o precedente.
Fica dito porque e a mesma familia de divergencia norma-contra-codigo de `OP-068`, e nao a
acrescentei la para nao inflar uma oportunidade ja escrita.
