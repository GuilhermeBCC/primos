---
id: OP-490
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: RC-T-049-r2 (revisao critica do conserto de T-049 por agente-2)
papel_alvo: curador
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-490 — parsear o REGISTRY pela posicao da celula nao basta: celulas Claim carregam barra vertical CRUA (|Cand_k| na linha 131, |pi-li| na 169) e nao so a escapada, e o parser posicional devolve 71/9 onde o valor conferido e 72/8

## Oportunidade

Toda leitura mecanica da tabela do `REGISTRY.md` que separe colunas por `|` erra em silencio,
e o conserto obvio — parsear pela **posicao** da celula em vez de pelo primeiro simbolo da
linha — **nao** e suficiente, porque celulas `Claim` carregam barra vertical **crua**, sem
contrabarra.

Medido sobre a copia congelada em
`research/tarefas/T-049/bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, bundle `03372e59`,
`sha256` `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`:

| metodo | total `\| C-NNN \|` | aprovadas | nao-aprovadas |
|---|--:|--:|--:|
| primeiro simbolo da linha | 80 | 71 | **9** (erra: conta `C-109`, cujo `⚠️` esta na celula `Claim`) |
| posicional, com escape de `\|` | 80 | 71 | **9** (erra: `C-082` e `C-046`) |
| **ancorado no token de status** | 80 | **72** | **8** |

Os dois desvios do parser posicional, e sao a novidade desta medicao:

| linha | ID | o que o parser posicional leu como `Status` | `Status` real | causa |
|--:|---|---|:--:|---|
| 131 | `C-082` | `Cand_k` | `✅` | `Claim` contem `- \|Cand_k\|/(M_k-1)(ω-k-2)`, barra **crua** |
| 169 | `C-046` | `π-li` | `❌ R-03` | `Claim` contem `~~CLT → \|π-li\| bounded → RH~~`, barra **crua** |

O metodo que resiste: a celula `Status` e a unica cujo conteudo **inteiro** e um glifo de
status (`✅`, `❌`, `⚠️`, `🟡`) opcionalmente seguido de `R-NN`. Ancorar nesse token dispensa
posicao e dispensa escape, e devolve `sem token: 0` — nenhuma linha fica sem classificacao.

## Por que vale

O modo de erro e **silencioso e produz numero plausivel**. Nenhuma das tres contagens acima
falha, avisa ou diverge visivelmente: as tres devolvem `80` linhas e um inteiro proximo, e so
a lista de IDs revela qual esta certa. Um numero errado sobre o `REGISTRY` — quantos claims
estao aprovados, quantos foram retratados — entra em parecer, retrospectiva ou preprint com a
mesma aparencia de um certo.

Ja aconteceu **tres vezes, em tres agentes distintos, na mesma semana**: `agente-3` obteve `9`
na primeira passada da rodada 2 de `T-049` e corrigiu a mao (`RES-T-049` `A6`); `agente-2`
obteve `9` na reconferencia independente, por dois motivos **diferentes** dos de `agente-3`
(`RC-T-049-r2` achado 3); e a lista de `A6` nomeia `C-046`, `C-101`, `C-108`, `C-109` e `C-111`
como as celulas com `|` de LaTeX, escrevendo o padrao como `\|\pi-li\|` — mas no arquivo a
barra e crua, e `C-082`, a linha que inverteu a contagem, **nao esta na lista**.

O que se perde ao nao fazer: cada leitor futuro do `REGISTRY` repete a mesma primeira passada
errada, e o unico motivo de os tres casos acima terem sido pegos e que alguem reconferiu a
mao. O acervo tem 80 linhas de claim; a proxima varredura pode ter mais.

Isto e **vizinho de `OP-202` e nao a duplica**: `OP-202` mede que a **convencao** da coluna
`Evidencia` nunca foi escrita — e o que ela significa. Esta mede que a **leitura mecanica** da
tabela erra, e erraria igual se a convencao estivesse escrita.

## Custo estimado

**Baixo.** Nao ha experimento, nao ha reexecucao e nao ha decisao cientifica. E um parser de
~20 linhas mais um teste de contagem com valor esperado fixado, ou — mais barato e mais
duravel — escapar as barras cruas nas duas celulas `Claim` do proprio arquivo, o que exige
escrita no acervo legado e portanto **nao** cabe a quem executa tarefa.

O que a torna cara, se ficar cara: escrever no legado carrega o rito de `propriedade.md` e os
hashes registrados. Por isso o alvo declarado e o `curador`, e a saida barata (parser + teste)
nao toca o legado.

## Critério de morte

Escrever a contagem das linhas `| C-NNN |` do `REGISTRY.md` por dois metodos independentes — um
ancorado no token de status, outro qualquer — e comparar **as listas de ID**, nao os totais.

- **morre** se as duas listas coincidirem elemento a elemento em tres execucoes sobre copias
  com `sha256` distintos: o defeito seria acidente de uma versao do arquivo, nao propriedade
  da tabela;
- **vive** se divergirem em qualquer linha, e a linha divergente nomeia a causa.

Valor de referencia para a copia `c11f467a`: **80** linhas, **72** aprovadas, **8**
nao-aprovadas — `C-004` (92), `C-012` (100), `C-013` (101), `C-034` (154), `C-046` (169),
`C-092` (208), `C-093` (209), `C-094` (210).

## Busca de duplicata

Buscado por `parser`, `split`, `LaTeX`, `barra`, `contagem`, `C-109` e `C-082` nas pecas de
research congeladas no bundle `03372e59` e na fila de oportunidades.

- **`OP-202`** — encontrada e **nao e duplicata**: e sobre a convencao (o *sentido*) da coluna
  `Evidencia`, esta e sobre a leitura mecanica (a *sintaxe*) da tabela. Declarado acima;
- **proposta `6` de `research/tarefas/T-049/outbox/propostas.md`** — **parcialmente
  sobreposta**, e a relacao precisa ser dita sem eufemismo. Ela mede o mesmo fenomeno pelo lado
  de `C-109` e do escape, e foi **recusada** em 27/ago por `propor.js`, que exige `- classe:`
  em proposta de defeito. Esta oportunidade **nao a contorna**: o que se registra aqui e a
  medicao propria do revisor — a barra **crua**, `C-082`, e o fato de o teste proposto por `A6`
  (parsear pela posicao) tambem falhar —, que a proposta `6` nao contem. Se o curador julgar
  que cabe fundir as duas leituras num so achado, e leitura legitima e eu nao a disputo.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado (parser posicional erra
`C-082`/linha 131 e `C-046`/linha 169 por barra vertical crua dentro da celula `Claim`). Os dois
consertos concretos que a propria oportunidade lista estao fora do alcance de quem executa fila
de oportunidades: (a) escapar a barra crua no `REGISTRY.md` e escrita em `fontes-legadas/`,
exclusiva do dono (`PAPEIS.md` §7); (b) o parser ancorado no token de status, que a oportunidade
descreve como o remedio barato, so dura como ferramenta persistente em
`research/ferramentas/` — fora do alcance desta rodada, que so pode escrever instrumento
descartavel em `research/evidencias/`. Fica para o `curador` (papel_alvo ja declarado) decidir
entre pedir ao dono o escape no legado ou formalizar o parser como ferramenta.
