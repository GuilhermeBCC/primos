---
id: OP-615
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-152 (parecer de merito RC-T-152, agente-3, achado proprio)
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-09-15
---

# OP-615 — a guarda MOTOR_DIVERGIU e unidirecional e a rota que a propria mensagem de erro recomenda (--motor node) devolve os cinco fixtures de OP-606 como zero atestado

## Oportunidade

A guarda 4 de `busca-literal.js` conta as linhas que o motor externo **devolveu** e o matcher local
nao confirmou. Ela nao pode ver — e nunca vera, por construcao — as linhas que o motor externo
**nao devolveu** e que o matcher local casaria. E, quando ela dispara, a mensagem manda o chamador
refazer com `--motor node`; por esse motor os cinco fixtures de `OP-606` voltam a sair como
`total_hits: 0` com `controle_positivo.passou: true`, que e a forma textual do ramo 2 do criterio
de morte de `OP-606`.

## Por que vale

**Medido nesta rodada** (`agente-3`, degrau de merito de `T-152`), contra a versao **promovida**
em `research/ferramentas/busca-literal.js`, com fixtures reconstruidos por caminho proprio a partir
da descricao de `OP-606` — nao copiados da suite da entrega.

**Metade 1 — a rota recomendada reabre o dano.** A mensagem de `MOTOR_DIVERGIU` diz, verbatim:
*"Refaça com --motor node para obter a semantica do matcher local, ou reformule a consulta."*
Seguindo essa instrucao:

| fixture de `OP-606` | motor `auto` (rg) | motor `node` |
|---|---|---|
| `µ` (U+00B5) buscado por `μ` | lanca `MOTOR_DIVERGIU` | **0 hits, `controle_positivo.passou: true`** |
| `ς` buscado por `σ` | lanca | **0 hits, atestado** |
| `ſpectral` buscado por `spectral` | lanca | **0 hits, atestado** |
| `μ(n)` por `\p{Greek}` | lanca | **0 hits, atestado** |
| `μ(n)` por `\pL\(n\)` | lanca | **0 hits, atestado** |

Dois casos a mais, construidos por mim e nao previstos por `OP-606`, com o mesmo resultado:
`\d` sobre corpus com `٩` (ARABIC-INDIC NINE) e `caf\w` sobre `café` — o `rg` acha, o
JavaScript nao, e por `--motor node` sai zero atestado.

`resultado.md` §3.1 de `T-152` argumenta que **nao** foi criada escotilha, *"porque uma escotilha
reabre exatamente o buraco: quem tem pressa a liga e o zero volta a sair atestado"*. A escotilha
existe, ja estava la, e a mensagem de erro a recomenda por nome.

**Metade 2 — a guarda so olha para um lado.** Corpus de duas linhas, a unica ocorrencia de `i`
sendo a que sai da dobra de `İ` (U+0130), busca com `--ignorar-caso`:

| caminho | resultado |
|---|---|
| `rg` despachado por mim | status 1, **0 linhas** |
| ferramenta, motor `auto` (`rg-harness`) | `total_hits: 0`, `linhas_divergentes: 0`, **`controle_positivo.passou: true`** |
| ferramenta, motor `node` | **1 hit** |

Os dois motores da mesma ferramenta discordam, e o caminho padrao publica **ausencia atestada**
com o contador de divergencia zerado — porque nao ha linha devolvida para contar. E o caso
`[contrato] os dois motores devolvem o mesmo conjunto de ocorrencias` da suite nova usa fixture
**ASCII** (`perron`, `zeta`) e passa ate contra a versao **congelada**: ele nao prende paridade
onde ela quebra.

**Prevalencia, medida e sem inflar.** No acervo (`research/`, `rg` direto): `µ` U+00B5 em 14
arquivos / 33 ocorrencias; `ς` em 7 / 11; `ſ` em 7 / 8; `μ` grego em 219 arquivos / 586
ocorrencias. Ou seja, a **metade 1** e material neste repositorio. `İ` U+0130: **0 ocorrencias** —
a metade 2 esta demonstrada como mecanismo e **nao** como dano vivo aqui hoje, e isso fica dito.

**O que se perde ao nao fazer.** `OP-606` fecha com um conserto que cobre um sentido da
divergencia e um dos dois motores, enquanto o texto da oportunidade e do parecer diz "o zero
atestado falso deixou de ser produzivel". Continua produzivel por uma flag — a flag que a
ferramenta sugere.

## Custo estimado

**Medio, e a parte cara e de desenho, nao de codigo.** As saidas obvias tem contra-indicacao:
recusar `--motor node` mata o unico motor que nao pode sumir; comparar os dois motores em toda
busca dobra o custo e nao existe quando so ha um. O caminho barato e **estreito**: quando o
resultado for zero, o atestado passar a declarar **qual semantica de dobra de caixa** o motor usa,
e a conclusao parar de dizer "ausencia" para consulta que contenha codepoint fora de ASCII sem
uma segunda passada pelo outro motor. Um fixture Unicode no caso de paridade e barato e imediato.

## Critério de morte

A tarefa derivada **falha** se:

1. os cinco fixtures deixarem de sair como zero atestado por `--motor node` — se a premissa cair,
   nao ha o que consertar; ou
2. o conserto tornar `--motor node` indisponivel ou dependente do motor externo — o varredor em
   Node e o piso declarado e nao pode passar a exigir o que ele existe para substituir; ou
3. a segunda passada custar mais que a busca (medido: hoje o reteste de controle roda sobre **um**
   arquivo e o custo por zero e ~1,02x no motor `node`), caso em que a rota barata nao existe e a
   resposta certa e documentar o limite em vez de gastar.

## Busca de duplicata

Buscado por `npm run research:buscar` (motor `rg-harness`, 0 linhas divergentes) em
`research/oportunidades` pelos termos `MOTOR_DIVERGIU`, `--motor node`, `unidirecional`,
`paridade`, `dobra de caixa`: `OP-606` e a ancestral e **nao e esta** — ela nomeia o descarte
silencioso dentro de `varrerComRg`, que esta consertado e foi conferido por caminho proprio nesta
rodada (os cinco fixtures lancam pela rota `rg`). Este achado e sobre o que o conserto **nao**
alcanca: o sentido inverso da divergencia e o motor que a mensagem de erro recomenda. `OP-607` e o
parser de argv; `OP-611` e a varredura do padrao no acervo. **Nao ha duplicata.**

## Decisão

### Correção do alcance do atestado — 2026-09-15

Adotada a saída de explicitar o limite, sem comparar motores em toda busca e sem
retirar a rota Node. `buscar` agora publica `semantica_matcher` e
`paridade_bidirecional_aferida: false`. O controle positivo mantém `passou`
como estado de execução, mas declara `atesta_ausencia: false` e seu escopo:
funcionamento do instrumento no controle, não equivalência dos matchers.
A conclusão de todo zero diz “NAO atestado de ausencia” e explica que o contador
não mede linhas omitidas pelo motor. Assim, nem seguir a sugestão de trocar para
Node produz mais a afirmação de ausência anteriormente emitida.

Esta correção **não torna os motores equivalentes**, não altera os hits e não
afirma que a divergência inversa foi medida em produção. A ressalva vale também
para consultas ASCII, pois `i` sobre `İ` e `caf\\w` sobre `café` mostram que olhar
somente os caracteres da consulta não seria suficiente. Não há segunda passada
acrescentada, nem dependência externa nova para Node.

`node --test research/testes/busca-literal.test.js`: 23 testes, 19 aprovados,
zero falhas e quatro skips por ausência de grep. As duas regressões OP-615
executaram sem skip: os cinco fixtures de OP-606 mais `\\d`/`٩` e `caf\\w`/`café`
continuam retornando zero em Node, mas não atestam ausência; no sentido inverso,
`i`/`İ` retorna um hit em Node e zero em rg, com a limitação explícita no zero.
O comportamento numérico divergente é preservado e declarado, não mascarado.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
