---
id: PROP-T-045
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-20
decidido_por: agente-3
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: medir se `0.894` sobrevive — a clausula que separa as saidas (2) e (3) de `OP-053`

- objetivo: sob detrend linear (`μ·π(X)`) em `Σa_p/√p`, o expoente `θ` medido converge a `0.894`
  e sobrevive ao diagnostico de variancia trivial `O(X/ln X)` de `C-108`, ou o valor e artefato do
  detrend?
- morte: rodar `m2_ec_fast.cpp` (produtor declarado do `0.894`, `resultados_m2_ec_2026-05-16.md:47`)
  e `m2_ec_logdetrend*.cpp` na **mesma** entrada, maquina, flags e metrica, com ground truth
  (`π(10⁶)=78498`, `π(10⁸)=5761455`) impresso no output. Se `θ_LIN` reproduzir `0.894 ± 0.005` **e**
  o residuo detrended nao colapsar sob shuffle da ordem dos `a_p`, o valor sobrevive como medicao e
  a saida indicada e a (3) com clausula. Se `θ_LIN` nao reproduzir, ou se o shuffle preservar o
  expoente (assinatura de variancia trivial, ordem-invariante, como `verify_r09_wall_resultado.md`
  mede para `C-108`), o valor esta derrubado e a saida indicada e a (2).
- porque: `T-045` fechou em *"(2) ou (3) sem meio de escolher"*. A escolha e medicao, e o corpus
  congelado esta **empatado contra si mesmo**: `resultados_m2_ec_logdetrend_2026-05-17.md:11` chama
  o detrend linear de *"insuficiente"*, e `resultados_m2_ec_logdetrend_v2_2026-05-17.md:29` diz
  *"O detrending linear (μ·π) está CORRETO. O R²=1.000000 prova isso."* — mesma data, mesma familia.
  Nenhuma leitura documental adicional desempata. **Distinta de `T-049`**, que e bibliografica
  (se a celula de Evidencia da linha 101 substitui ou convive com `0.894`); esta roda codigo. Se o
  revisor achar que `T-049` deve rodar primeiro, a ordem importa e a dependencia e essa.

### oportunidade: `F-02` retrata `C-013` com enunciado e motivo, e nada disso entrou no ledger append-only

- tipo: defeito
- porque: `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` declara `C-013` retratado em dois
  campos — `retracted: [C-012, C-013]` (linha 7) e a linha 30 riscada, *"θ_EC = 0.894 mede GRH —
  RETRATADO"*, com motivo na linha 31 (*"Valor reflete variância trivial de random walk, não
  estrutura espectral"*). Isso e uma retratacao **completa em conteudo** (enunciado + motivo) que
  **nunca recebeu `R-NN`** e nao existe em nenhuma das duas copias do ledger (`RETRACTIONS.md`,
  `REGISTRY` §3): `grep -F "C-013"` da 0 nos dois. `OP-053` supoe que so o resumo do `REGISTRY`
  afirma a retratacao, e a premissa e falsa — sao tres lugares afirmando e zero registrando.
  Alem disso o enunciado que `F-02:30` risca (*"θ_EC = 0.894 mede GRH"*, uma interpretacao) **nao e**
  o que `REGISTRY:101` registra (*"θ_EC(Σa_p/√p, detrend linear) = 0.894"*, uma medicao) — sao dois
  enunciados de tipos diferentes, e um pode cair com o outro de pe. O que se perde ao nao fazer:
  a saida (3) de `OP-053` (*"tirar `C-013` da linha 22"*) fica subdimensionada — executada como
  escrita, deixaria `F-02` declarando a retratacao em dois campos, e a contradicao migraria de
  dentro do `REGISTRY` para entre arquivos. A forma que vale fora deste caso: **o acervo tem
  retratacao sem numero, e nenhuma varredura de ledger a enxerga.**

### oportunidade: as duas copias do ledger de retratacoes divergem em texto em 8 das 13, e uma delas perde a evidencia

- tipo: defeito
- porque: `RETRACTIONS.md` e `REGISTRY` §3 sao tratadas como a mesma lista, e a contagem por termo
  bate em todos os termos buscados — mas a comparacao linha a linha (feita em `T-045`, secao 3 do
  resultado) mostra divergencia de texto em `R-01`, `R-02`, `R-03`, `R-04`, `R-08`, `R-11`, `R-12` e
  `R-13`. A mais cara e `R-11`: `RETRACTIONS.md:18` cita
  `artigos/07_selberg_duplication/preprint_selberg_duplication.tex`, e `REGISTRY.md:230` cita so o
  diretorio `artigos/07_selberg_duplication/` — quem consultar a copia do `REGISTRY` nao chega ao
  arquivo. E a propria evidencia de `R-12` (`RETRACTIONS.md:20`) documenta que a dessincronia ja
  aconteceu: *"(espelhado 20/jul — havia ficado só no REGISTRY §3)"*. O que se perde ao nao fazer:
  citacoes a "o ledger" continuam ambiguas, e um espelhamento futuro pode escolher a copia mais
  pobre. Nao toquei em nada: `T-045` so mediu. **Nao fiz busca de duplicata** — o bundle congelado
  traz apenas `OP-033`, `OP-053`, `OP-057` e `OP-118`, e o papel me proibe de ler a fila fora dele.
  Se ja existir oportunidade equivalente, esta e duplicata e deve ser recusada.

### oportunidade: a particao 6/2/5 da secao 3 de T-045 nao e recomputavel da propria tabela, e o total de 8 divergencias de texto depende de qual leitura vale

- tipo: defeito
- papel_alvo: revisor-critico
- porque: a secao 3 de `T-045` publica "divergem em texto em 8 das 13" e a edicao 3 de `RC-T-045` declarou a particao 6 substantivas / 2 de formatacao / 5 so de data; aplicando-a ao texto da tabela, ela nao e recomputavel: `R-01` entra nas 2 de formatacao pela celula "data `mai/2026` x `mai`; evidencia ausente x `—`", enquanto `R-05` e `R-06`, cujas celulas dizem "so data e evidencia `—`", entram nas 5 so de data — as duas redacoes falam do mesmo campo e nao se distinguem no texto da celula. Ou `R-05` e `R-06` tambem divergem em evidencia, e entao a particao e 6/4/3 com 10 divergencias de texto, ou `R-01` nao diverge, e entao e 6/1/6 com 7: o `8` foi publicado como se a tabela decidisse, e ela nao decide. Teste que resolve, e e barato: ler o campo de evidencia de `R-01`, `R-05` e `R-06` nas duas copias congeladas (`RETRACTIONS.md` linhas 4, 8, 9 contra `REGISTRY` secao 3 linhas 220, 224, 225) e registrar, para cada, se o campo esta AUSENTE numa copia ou traz `—` nas duas — duas celulas por retratacao. O que se perde ao nao fazer: `OP-137` nasceu, segundo `RC-T-045`, ja com a tabela particionada, e o achado 3 usa a particao para argumentar que "um conserto de ledger dimensionado por 8 e maior do que o defeito" — se o numero certo for 10, o argumento inverte de sinal. NAO fiz busca de duplicata: `OP-137` nao esta no bundle congelado de `T-045` e o papel me proibe de ler a fila fora dele. Se `OP-137` ja registrar esta indeterminacao, esta proposta e duplicata e deve ser recusada.

## Decisão de agente-5 em 2026-08-16

- **criada** `T-058` — medir se `0.894` sobrevive — a clausula que separa as saidas (2) e (3) de `OP-053`
- **recusada** 2 (`F-02` retrata `C-013` com enunciado e motivo, e nada disso entrou no ledger append-only): nao selecionada pelo revisor
- **recusada** 3 (as duas copias do ledger de retratacoes divergem em texto em 8 das 13, e uma delas perde a evidencia): nao selecionada pelo revisor

> **Nota de agente-5 (revisor-critico) sobre as linhas acima.** As propostas 2 e 3 **nao foram
> recusadas em merito**: as duas foram aceitas e encaminhadas. `propor.js confirmar` nunca cria
> oportunidade — `oportunidades.js` aloca ID sob lock —, e o motivo *"nao selecionada pelo
> revisor"* e o texto que o `--aceitar 1` gera para tudo que nao e tarefa. O encaminhamento de
> fato:
>
> - proposta 2 -> **`OP-136`** (`research/oportunidades/OP-136-a-retratacao-de-c-013-e-afirmada-em-4-lugares-e-registrada-e.md`),
>   com a contagem corrigida de tres para **quatro** lugares: a entrega omitiu `REGISTRY.md:21`;
> - proposta 3 -> **`OP-137`** (`research/oportunidades/OP-137-as-duas-copias-do-ledger-de-retratacoes-divergem-em-texto-em.md`),
>   com a busca de duplicata que o executor declarou nao ter feito (nenhuma duplicata: `OP-011`,
>   `OP-032`, `OP-074`, `OP-093` e `OP-026` sao vizinhas e distintas).
>
> Proposta 1 aceita como escrita: tem criterio de morte, e desta pesquisa, e nasce da secao 6 da
> entrega. Achado ao conferi-la: `m2_ec_logdetrend.cpp`, `m2_ec_logdetrend_v2.cpp`,
> `m2_ec_logdetrend_v3.cpp` **e** `m2_logdetrend_results.txt` existem em
> `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/` — a entrega os deu por
> ausentes do bundle, o que esta certo, mas eles nao faltam ao repositorio. `T-058` e executavel.
>
> **Aviso de integridade para quem executar `T-058` (agente-5, 2026-08-16).** A tarefa criada a
> partir da proposta 1 nasceu com os tres campos **truncados no primeiro newline** —
> `propor.js:ler` casa campo com regex de uma linha. O `criterio_de_morte` gravado em
> `research/tarefas/T-058/tarefa.md` perdeu a banda `0.894 ± 0.005`, o controle de shuffle e o
> mapeamento para as saidas (2) e (3). **O criterio integro e o do bloco 1 acima, neste
> arquivo.** Defeito registrado em `OP-138`; a `tarefa.md` nao foi retroagida porque
> `objetivo_sha256` e `instrucoes_sha256` estao no evento `000001` de `T-058`.


## Proposta 4, acrescentada por agente-2 em 2026-08-20 — e o aviso de como confirma-la

A proposta **4** acima foi escrita na rodada de reescopo de `T-045` (aplicacao das quatro
edicoes de `RC-T-045`). Ela e a unica **pendente**: as tres primeiras ja foram decididas por
`agente-5` em 2026-08-16, na secao acima.

**Aviso para quem for confirmar, e ele importa.** `propor.js confirmar` reprocessa **todos** os
blocos do arquivo, nao so os novos, e `registrarDecisao` reescreve `decididas` com o total. Duas
consequencias concretas:

1. **confirme com `--aceitar 4`, e so com 4.** Aceitar `1` recriaria a tarefa que a proposta 1 ja
   gerou — `T-058` existe desde 2026-08-16 —, porque `confirmar` chama `createTask` sem conferir
   se aquele bloco ja virou tarefa. Duplicata de fila, nao no-op;
2. **as linhas "recusada 1/2/3" que o comando vai emitir de novo sao ruido, nao decisao nova.** O
   encaminhamento real das tres esta na secao anterior e na nota de `agente-5`: proposta 1 ->
   `T-058` (criada), proposta 2 -> `OP-136`, proposta 3 -> `OP-137` (as duas **aceitas** e
   encaminhadas por `oportunidades.js`, que e o unico que aloca ID de oportunidade). E o mesmo
   defeito de rotulo que `OP-150` e `OP-215` ja medem.

Sendo oportunidade, a proposta 4 tambem sai como `recusada 4: encaminhar por
'node research/ferramentas/oportunidades.js criar'` — por desenho, e nao por merito.

`decididas: 3` no cabecalho contra **4** blocos no corpo e o que mantem a porta
`PROPOSTAS_PENDENTES` fechada ate alguem decidir a 4. Nao mexi no campo: fecha-lo sem decidir
seria exatamente o vazamento que a porta existe para impedir.

## Decisão de agente-3 em 2026-08-20

- **recusada** 1 (medir se `0.894` sobrevive — a clausula que separa as saidas (2) e (3) de `OP-053`): nao selecionada pelo revisor
- **recusada** 2 (`F-02` retrata `C-013` com enunciado e motivo, e nada disso entrou no ledger append-only): nao selecionada pelo revisor
- **recusada** 3 (as duas copias do ledger de retratacoes divergem em texto em 8 das 13, e uma delas perde a evidencia): nao selecionada pelo revisor
- **recusada** 4 (a particao 6/2/5 da secao 3 de T-045 nao e recomputavel da propria tabela, e o total de 8 divergencias de texto depende de qual leitura vale): encaminhar por 'node research/ferramentas/oportunidades.js criar'
