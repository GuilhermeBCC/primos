---
id: OP-576
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-089 (etapa 0 de agente-cientifico, montagem parada em 2026-09-03)
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-12-10
---

# OP-576 — a exclusao de legacy/ levou 1504 dos 1509 arquivos de codigo e nada comparou o conjunto contra o codigo que tarefas VIVAS executam: m2_ec_logdetrend.cpp, nomeado no objetivo confirmado de T-089, nao existe mais na raiz legada, e RETRACTIONS.md R-09/R-10 citam m2_generic_run.cpp, tambem ausente

## Oportunidade

A conclusao "arqueologia, nao perda" de `fontes-legadas/README.md` e **falsa para codigo**: a
exclusao de `legacy/` no commit `329f324` (2026-08-26, alvo de `OP-414`) preservou as **547
origens declaradas** em `research/migracao/propriedade.md`, e as 547 sao **todas `.md`** e
**zero apontam para codigo** (medido em `OP-573`). Logo nenhum arquivo de codigo foi preservado
por declaracao: os 5 que sobraram sao exatamente os nao-declarados que `OP-573` conta por
acaso de copia.

A frase falseavel: **existe ao menos uma tarefa viva, com contrato confirmado, cuja execucao
exige um arquivo de codigo que a exclusao removeu** — e nesse caso a exclusao nao e
arqueologia, e interrupcao de trabalho em curso.

Ela ja esta falsificada duas vezes, medido hoje:

1. **`T-089`** (`estado_operacional: montando_contexto`, `prioridade: 3`) tem por objetivo,
   restaurado byte a byte da proposta congelada pelo `arquiteto` em `OP-452` tres dias atras,
   *"rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` a 10⁹..."*. `m2_ec_fast.cpp` esta em
   `fontes-legadas/`; `m2_ec_logdetrend.cpp` **nao existe**, nem por caminho nem por hash;
2. **`RETRACTIONS.md`** — entidade-nucleo congelada em **todo** bundle deste projeto — cita,
   nas linhas `:14` e `:15`, `m2_generic_run.cpp` como a evidencia de `R-09` e `R-10`. Esse
   arquivo tambem nao existe mais no disco.

## Por que vale

**A medicao, exaustiva e nos dois lados.** Comparacao de `git ls-tree -r 329f324e^ legacy/`
contra a arvore de `fontes-legadas/` hoje, por extensao de codigo (`.cpp .js .py .sh .h`):

| medida | valor |
|---|--:|
| arquivos de codigo em `legacy/` antes da exclusao | **1509** |
| arquivos de codigo em `fontes-legadas/` hoje | **5** |
| **removidos** | **1504 (99,7%)** |
| origens declaradas em `propriedade.md` que apontam para codigo | **0** (`OP-573`) |

Os 5 sobreviventes: `m2_ec_detrended.cpp`, `m2_ec_fast.cpp`, `m2_ec_psiE.cpp`,
`hecke_ap.js`, `auditoria_classificacao_quadratica_c4_gamma.py` — os mesmos `cpp 3 · js 1 ·
py 1` que `OP-573` mede como **presentes e nao declarados**. Nenhum sobreviveu por decisao;
sobreviveram por nao terem sido apagados.

No diretorio que `T-089` precisa,
`brain/codigo/pesquisas/primos_curva_eliptica/codigo/`, 42 de 45 arquivos sairam. Entre eles
`m2_ec_logdetrend.cpp` (`sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`,
blob `7f3d13b`), `m2_ec_logdetrend_v2.cpp`, `m2_ec_logdetrend_v3.cpp`, `m2_generic_run.cpp`,
`m2_schoof.cpp` e `zeros_L.cpp`.

**Por que a auditoria da exclusao nao pegou isto.** A mensagem de `329f324` publica tres
conferencias — 630/630 hashes do manifesto, 630/630 re-apontamentos, 631/631 igualdade
`fontes-legadas/X == legacy/X` — e as tres varrem o **conjunto declarado**. Nenhuma comparou
o declarado contra o **exigido por trabalho vivo**. `OP-484` mediu exatamente essa lacuna de
um lado (as 65 origens pedidas na `outbox` aberta de `T-040`) e foi encerrada; este e o outro
lado da mesma lacuna, e o que o distingue e o eixo: la eram origens `.md` pedidas por uma
integracao pendente, aqui e **codigo executavel nomeado no objetivo de tarefas na fila**.
`OP-467` chegou a levantar a duvida certa e a limitou de proposito: registrou que a conclusao
"arqueologia, nao perda" *"vale para codigo validado e dado regeneravel"* e **nao foi testada
contra texto em redacao**. Ninguem a testou contra **codigo que ainda vai rodar**, que e o
caso aqui.

**O que se perde ao nao fazer.** `T-089` nao e executavel por ninguem, em nenhuma rodada, ate
isto ser decidido: a etapa 0 do `agente-cientifico` resolve entidade nao registrada **so** para
a raiz legada, e o arquivo nao esta la. Citar a copia congelada em
`research/tarefas/T-087/bundle/arquivos/legacy/...` seria reivindicar autoridade do lado
`research/` sem registro — o defeito exato que `OP-025` fechou. `T-104` (`bloqueada`) nomeia o
mesmo arquivo e herda o mesmo impedimento assim que a causa dela cair. E a cada bundle futuro,
`RETRACTIONS.md` continua congelado apontando para uma evidencia que nao existe: uma retratacao
cuja prova sumiu e uma retratacao que ninguem pode reconferir.

## Custo estimado

**Baixo para restaurar, medio para decidir.** Os bytes nao se perderam — estao no git
(`git show 329f324e^:legacy/<caminho>`) e, para os m2_ec, tambem em bundles congelados de
`T-087`/`T-090`/`T-093`/`T-096`/`T-097`/`T-104`, com `sha256` conferido nesta medicao. Restaurar
os arquivos que o trabalho vivo nomeia e uma copia mais linhas de declaracao.

O que custa e a **decisao de escopo**, e ela e do `diretor`: (a) restaurar so o que tarefa
viva nomeia — barato, e volta a bater na proxima tarefa que nomear outro arquivo; (b)
restaurar o codigo citado por entidade-nucleo (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) —
escopo fechado e verificavel por varredura de citacao; (c) declarar codigo como classe de
origem em `propriedade.md` e restaurar os 1504 — resolve de vez e reabre 1,2 GB de discussao
que `OP-414` fechou de proposito. Nao ha opcao gratuita, e escolher entre elas nao e ato de
quem monta bundle.

## Criterio de morte

Morre se, para cada arquivo de codigo nomeado no `objetivo` ou no `criterio_de_morte` de uma
tarefa em estado nao-terminal, o caminho existir hoje sob `fontes-legadas/` com o `sha256` que
o bundle congelado da tarefa produtora registra — porque entao a raiz legada ja cobre o
trabalho vivo, `m2_ec_logdetrend.cpp` seria erro de leitura desta medicao, e nao ha lacuna a
fechar.

## Busca de duplicata

Buscado, e o que cada um cobre:

- `grep -l 'm2_ec_logdetrend' research/oportunidades/*.md`, descontados os `.log.md` ->
  **19** acertos alem deste: `OP-156`, `OP-198`, `OP-199`, `OP-200`, `OP-293`, `OP-304`,
  `OP-313`, `OP-318`, `OP-319`, `OP-324`, `OP-330`, `OP-332`, `OP-340`, `OP-341`, `OP-345`,
  `OP-365`, `OP-369`, `OP-389`, `OP-431`. **Todos** sao sobre o *conteudo* do programa (teto
  de grade em `find_theta`, bloco `verdict`, separacao `4e-4`, secao aurea, tempo de corrida)
  ou sobre o contrato das tarefas que o usam. Varridos os 19 por
  `grep -inE 'm2_ec_logdetrend[^ ]* (nao existe|ausente|sumiu|foi removid)'` -> **0 acertos**:
  **nenhum** menciona que o arquivo saiu do disco;
- titulos por `legad|migra|sumi|ausent|perd|copiad|declarad` -> `OP-467`, `OP-484`, `OP-573`,
  `OP-414`, `OP-363`, `OP-417`. Os tres primeiros sao os vizinhos reais e estao delimitados
  acima: `OP-467` (`encerrada`) trata de `legacy/artigos/`, texto em redacao, e exclui codigo
  do seu escopo por declaracao expressa; `OP-484` (`encerrada`) trata das 65 origens `.md` de
  `T-040`; `OP-573` (`aberta`) conta os 157 nao-declarados **presentes** — a direcao oposta
  desta, e e dela que vem o `0 origens declaradas apontam para codigo` reusado aqui;
- `find fontes-legadas -name 'm2_ec_logdetrend*'` -> 0; por `sha256` sobre os 704 arquivos de
  `fontes-legadas/` -> 0 acertos para `bcedb551...`.

- **busca por TAREFA, que a primeira passagem desta montagem nao fez e que corrige o
  resultado acima.** `T-141` (`prioridade: 0`, `devolvida`) — *"medir e decidir o destino dos
  artefatos de codigo que sairam com legacy e que dezenas de claims citam como evidencia"* —
  **cobre a mesma exclusao e o mesmo tipo de arquivo**, e nao foi encontrada varrendo so
  `research/oportunidades/`. Este achado **nao a substitui** e nao deve gerar tarefa
  concorrente.

**O que sobra de nao coberto, e e por isso que este registro existe.** `T-141` mede e decide
pelo eixo *claim*: quantos artefatos o `REGISTRY` cita como evidencia, quantos existem,
quantos sao recuperaveis, e o que passa a estar escrito nas celulas `Evidencia` se a decisao
for nao recuperar (os tres criterios de morte dela sao todos sobre celulas do `REGISTRY`).
O eixo desta medicao e outro: **codigo nomeado no `objetivo` ou no `criterio_de_morte` de uma
tarefa em estado nao-terminal**, que nao e citacao de claim e nao aparece no `REGISTRY`.
`m2_ec_logdetrend.cpp` nao e evidencia de claim nenhum — e o programa que `T-089` tem de
**executar**. Uma decisao que restaure exatamente o que os claims citam deixa `T-089` e
`T-104` bloqueadas do mesmo jeito. Se o `diretor` preferir, o desfecho barato e **ampliar o
escopo de `T-141` para incluir este segundo eixo**, em vez de abrir tarefa nova.

**Correcao de numero que este achado devolve a `T-141`.** As instrucoes de `T-141`
(escritas em 2026-09-01, no bloco *"O QUE JA ESTA MEDIDO, e nao precisa ser remedido"*)
afirmam que `fontes-legadas/` *"tem **1** arquivo de codigo"*. Medido hoje:

```
find fontes-legadas -type f | grep -E '\.(cpp|js|py|sh|h|c|hpp|ts)$'
```

-> **5**: `m2_ec_detrended.cpp`, `m2_ec_fast.cpp`, `m2_ec_psiE.cpp`, `hecke_ap.js`,
`auditoria_classificacao_quadratica_c4_gamma.py`. O `1` esta desatualizado e a propria
`OP-573` — aberta em 2026-09-02 **a partir de `T-141`**, um dia depois daquelas instrucoes —
ja publica a decomposicao que da 5 (`cpp 3 · js 1 · py 1` entre os 157 nao declarados). Como
`T-141` marca esse bloco como *nao precisa ser remedido*, quem a retomar herda o `1` sem
motivo para reconferir. **`m2_ec_fast.cpp` esta entre os 4 que o `1` nao conta**, e e
justamente o arquivo cuja presenca torna `T-089` meio-executavel em vez de inteiramente
impossivel — o numero errado apaga a assimetria que define este caso.

Nenhuma duplicata, e uma sobreposicao declarada com `T-141`. Este e o unico registro que mede
o eixo **codigo executado por tarefa viva**, e traz a correcao de `1` para `5` acima.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-089` está `bloqueada` por esta OP (último evento de bloqueio, campo `oportunidade`), e o conserto é a reentrega de `T-089` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter), ou a decisão dele de cancelar ou decompor. Uma tarefa separada duplicaria `T-089`. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). **Não criar tarefa derivada enquanto `T-089` estiver viva.** Quem concluir a reentrega encerra esta OP. `T-127` também cita esta OP no último bloqueio.

Seis perguntas: (1) vivo pela leitura da OP; não reexecutei o `ls` dos arquivos de código; (2) a morte é observável (existe ou não o caminho com o `sha256` do bundle produtor); (3) os bytes estão no git e em bundles, segundo a §Custo; (4) sem duplicata viva: `OP-573` está `aceita` e conta os não-declarados, e `OP-414` está `encerrada`; (5) o conserto é uma decisão de escopo do `diretor`: restaurar para onde. Por isso não crio tarefa de execução antes dessa decisão; (6) —.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
