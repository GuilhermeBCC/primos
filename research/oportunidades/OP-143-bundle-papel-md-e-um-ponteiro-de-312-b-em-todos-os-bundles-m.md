---
id: OP-143
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-056 (agente-3, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-17
medido_em:
  - research/tarefas/T-056/bundle/contexto.md@a07a3c47c3e8
  - research/tarefas/T-056/bundle/instrucoes.md@24072c8bbfa8
  - research/tarefas/T-056/bundle/papel.md@87891b384a02
  - research/tarefas/T-056/manifesto-montagem.md@fde34dca4318
atualizado_em: 2026-08-26
---

# OP-143 — bundle/papel.md e um ponteiro de 312 B em todos os bundles, mas o papel do montador promete o arquivo do papel integral: em T-056 o papel real tem 7.484 B e so chega por arquivos/

## Oportunidade

O papel `montador-contexto`, secao 3, lista entre os componentes do bundle:
*"`papel.md` — o arquivo do papel que vai executar, **integral**"*. `montar-contexto.js`
escreve, sob esse nome, um cabecalho de 312 bytes cujo corpo inteiro e a frase
`Papel autorizado: <nome>`. O arquivo do papel nao esta ali, e nada no bundle diz onde esta.

Falseavel: se algum `bundle/papel.md` contiver o texto do papel, este achado morre.

## Por que vale

**Medido em 2026-08-17, sobre os 29 bundles publicados no repositorio.**

1. **Nenhum contem o papel.** Os 29 `bundle/papel.md` tem **312 bytes** (28 deles) ou **292**
   (`T-034`, papel `diretor`). O menor papel real do projeto tem 3.753 B (`curador`); o
   `agente-cientifico` de `T-056` tem **7.484 B**. A razao entre o prometido e o entregue, em
   `T-056`, e de **24 para 1**.

2. **Em 28 dos 29 o conteudo nao se perde — chega por outra porta.** `planContext` inclui
   `research/governanca/papeis/<papel>.md` na lista `NORMATIVE_PATHS` mais papel, entao o
   arquivo integral e congelado em `bundle/arquivos/research/governanca/papeis/<papel>.md` e
   entra em `contexto.md`. O defeito nesses 28 e de **nome e de localizacao**, nao de perda.

3. **Em 1 de 29 o papel nao esta em lugar nenhum do bundle.** `T-050` teve
   `manifesto-montagem.md` escrito a mao, e a tabela `Arquivos` dele lista somente fontes sob
   `obsidian/` — nenhum caminho normativo, nenhum papel:

   | medicao em `research/tarefas/T-050/bundle/` | valor |
   |---|--:|
   | `arquivos/research/` existe? | **nao** (so `arquivos/obsidian/`) |
   | ocorrencias de `agente-cientifico` em `contexto.md` | **0** |
   | `papel.md` declarando `papel: agente-cientifico` | **312 B** |

   O executor de `T-050` recebeu um componente chamado `papel.md` que **afirma** o papel e nao
   o entrega, e nao tinha como saber disso sem procurar fora do bundle — o que a mesma norma
   proibe. `T-050` esta hoje `bloqueada`.

**O dano e a falsa garantia.** O bundle e, por contrato, tudo que o executor tem: *"O executor
recebe isto e nada mais"*. Um componente que carrega o nome da norma e 4% do conteudo dela
produz as duas saidas ruins: quem confia devolve a tarefa por falta de papel — e a devolucao e
falha de montagem, nao dele —; quem nao confia vai procurar norma fora do bundle, que e
exatamente o que a secao 3 do papel proibe (*"nao procure norma fora dele"*).

## Custo estimado

Baixo, e ha duas saidas possiveis:

- **escrever o papel integral em `papel.md`** — uma linha em `mountContext`, que ja le o
  arquivo para congela-lo em `arquivos/`. Custo: duplicar de 3.753 a 7.484 B por bundle, contra
  um teto de 1.000.000;
- **ou manter o ponteiro e faze-lo apontar** — o corpo passa a citar o caminho congelado, e a
  secao 3 do papel muda de *"integral"* para *"o ponteiro para o papel congelado"*. Custo quase
  zero, e nao resolve `T-050`, onde nao ha para onde apontar.

A primeira e a unica que fecha o caso `T-050`, porque nela `papel.md` deixa de depender de o
plano ter incluido o caminho normativo.

## Critério de morte

Congelar um bundle novo e medir `bundle/papel.md`: se contiver o texto do papel declarado no
seu proprio campo `papel:`, o achado morre. Morre tambem se a leitura de que a secao 3 do papel
`montador-contexto` exige o conteudo — e nao um ponteiro — for refutada por outra norma.

## Busca de duplicata

Buscas: `grep -rl "papel.md" research/oportunidades/*.md` (1 arquivo, `OP-077`, que trata da
aresta de devolucao do `revisor-integrador` e nao do bundle) e `grep -rn "integral"` cruzado com
`papel` (0 ocorrencias). Conferidas por titulo as oportunidades da familia de montagem:

- `OP-043` (`instrucoes.md` truncado em 347 B) e `OP-046` (`section()` cortando na flag `m`) —
  mesmo sintoma de componente entregue menor que a fonte, mas causa e componente diferentes;
  ali o texto era perdido por regex, aqui `papel.md` nunca teve intencao de carrega-lo;
- `OP-141` (`montar-contexto.js` nao congela nada de `research/ferramentas/`) — outra fonte que
  o resolvedor nao alcanca; nao toca `papel.md`;
- `OP-117` (modulo ausente do bundle e das exclusoes) — ausencia nao declarada, familia
  proxima, artefato diferente;
- `OP-027` (bundle de `T-032` omitiu pareceres) — omissao de fonte cientifica, nao de norma.

Nenhuma cobre este eixo.

## Decisão

**Encerrada em 2026-08-26 pelo conserto integral.** `mountContext` resolve o papel vivo
(inclusive o sucessor de nome aposentado), autentica sua origem e grava o texto completo em
`bundle/papel.md`, com `fonte_papel` e `fonte_papel_sha256`. Isso independe de o manifesto
ter incluído manualmente o caminho normativo, fechando também o caso de `T-050` para bundles
novos.

A regressão comparou o papel fonte com `bundle/papel.md` e encontrou o texto integral. Na
medição descartável do papel diretor, o componente passou a **6.177 bytes** e o bundle inteiro
ficou em **530.709 de 1.000.000 bytes**.
